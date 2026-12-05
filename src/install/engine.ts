// Puts a port's files on this computer and takes them off again. Node only.
//
// What it promises:
// - a file that was there before the first install is copied once to <name>.pre-poi before it is touched;
// - every write goes to a temporary file beside the target and is renamed over it, and a target that is a
//   symlink is written through (the link stays, the file it points at changes);
// - the plan for a port is saved to the state file before the first write, so an install that died halfway
//   can be run again or undone;
// - uninstall takes out exactly what install put in. Anything changed since (by hash) is left and named.
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";

export type Step =
  /** A generated file at a place of its own. */
  | { do: "file"; to: string; data: string | Uint8Array; mode?: number }
  /** One line in a config file the person owns. `match` finds the line it replaces (a RegExp source, multiline). */
  | { do: "line"; file: string; match: string; line: string; onlyIfExists?: boolean }
  /** A block of lines between two marker comments at the end of a config file. `clash` (a RegExp source) is
      something in the file that the block would collide with; when it is there the step is refused. */
  | { do: "block"; file: string; body: string; comment: string; clash?: string }
  /** Keys under `patch:` in a Rime .custom.yaml: `set` are single values, `scheme` the colour scheme's block. */
  | { do: "rime"; file: string; set: Record<string, string>; schemeKey: string; scheme: string };

/** What the state file remembers of one step, enough to undo it. */
export type Item =
  | { do: "file"; to: string; sha: string; had: boolean }
  | { do: "line"; file: string; line: string; previous: string | null; lead: boolean; created: boolean }
  | { do: "block"; file: string; comment: string; lead: boolean; created: boolean }
  | { do: "rime"; file: string; previous: Record<string, string | null>; schemeKey: string; created: boolean; addedPatch: string };

export interface PortState { theme: string; at: string; items: Item[]; done: boolean }
export interface State { version: 1; ports: Record<string, PortState> }
export interface Result { port: string; ok: boolean; wrote: string[]; notes: string[] }

export class Refused extends Error {}

const sha = (data: string | Uint8Array) => createHash("sha256").update(data).digest("hex");
const MARK = "poi-theme";

export class Installer {
  home: string;
  stateFile: string;
  dryRun: boolean;
  /** Test hook: throw after this many writes, as if the process had been killed. */
  dieAfter = Infinity;
  private writes = 0;

  constructor(opts: { home: string; stateFile?: string; dryRun?: boolean }) {
    this.home = opts.home;
    this.stateFile = opts.stateFile ?? path.join(opts.home, ".local", "state", "poi", "installed.json");
    this.dryRun = !!opts.dryRun;
  }

  /** "~/x" and "%NAME%/x" to a real path under this home. */
  resolve(p: string): string {
    if (p.startsWith("~/")) return path.join(this.home, p.slice(2));
    return p;
  }

  state(): State {
    try { return JSON.parse(fs.readFileSync(this.stateFile, "utf8")); } catch { return { version: 1, ports: {} }; }
  }
  private saveState(s: State) {
    if (this.dryRun) return;
    this.atomic(this.stateFile, JSON.stringify(s, null, 2) + "\n", undefined, false);
  }

  private read(file: string): string | null {
    try { return fs.readFileSync(file, "utf8"); } catch { return null; }
  }

  /** Writes through a symlink, by rename, never leaving half a file. */
  private atomic(file: string, data: string | Uint8Array, mode?: number, count = true) {
    if (this.dryRun) return;
    if (count && ++this.writes > this.dieAfter) throw new Error("killed (test)");
    let target = file;
    try { target = fs.realpathSync(file); } catch { /* not there yet */ }
    fs.mkdirSync(path.dirname(target), { recursive: true });
    const tmp = target + ".poi-tmp";
    fs.writeFileSync(tmp, data, mode === undefined ? {} : { mode });
    if (mode === undefined) { try { fs.chmodSync(tmp, fs.statSync(target).mode); } catch { /* new file */ } }
    fs.renameSync(tmp, target);
  }

  /** Copies a file to <name>.pre-poi the first time it is about to be changed. */
  private backup(file: string) {
    if (this.dryRun || !fs.existsSync(file)) return;
    const b = file + ".pre-poi";
    if (!fs.existsSync(b)) fs.copyFileSync(file, b);
  }
  /** After an undo: a backup the file is equal to again has done its job. */
  private dropBackup(file: string, notes: string[]) {
    const b = file + ".pre-poi";
    if (!fs.existsSync(b)) return;
    const now = fs.existsSync(file) ? fs.readFileSync(file) : null;
    if (now && now.equals(fs.readFileSync(b))) { if (!this.dryRun) fs.rmSync(b); }
    else notes.push(`${b} kept: ${path.basename(file)} is not what it was before the first install`);
  }

  install(port: string, theme: string, steps: Step[]): Result {
    const st = this.state(), old = st.ports[port];
    const res: Result = { port, ok: true, wrote: [], notes: [] };
    // a different theme, or files the port no longer writes: take the old install out first
    if (old && (old.theme !== theme || old.items.some((i) => i.do === "file" && !steps.some((s) => s.do === "file" && this.resolve(s.to) === i.to)))) {
      this.uninstall(port);
    }
    const before = this.state().ports[port];
    const items: Item[] = [];
    // refuse before anything is written
    for (const s of steps) {
      if (s.do === "block" && s.clash) {
        const cur = this.read(this.resolve(s.file));
        if (cur !== null && new RegExp(s.clash, "m").test(this.stripBlock(cur, s.comment).text)) throw new Refused(`${s.file} already has a section this port would add a second time; add these lines by hand:\n${s.body}`);
      }
      if (s.do === "rime") this.rimeCheck(this.read(this.resolve(s.file)), s);
    }
    // the plan, saved before the first write
    for (const s of steps) {
      const prev = before?.items.find((i) => i.do === s.do && ("to" in i ? i.to : i.file) === this.resolve("to" in s ? s.to : s.file)) as any;
      if (s.do === "file") {
        const to = this.resolve(s.to);
        items.push({ do: "file", to, sha: sha(s.data), had: prev ? prev.had : fs.existsSync(to) && sha(fs.readFileSync(to)) !== sha(s.data) });
      } else if (s.do === "line") {
        const file = this.resolve(s.file), cur = this.read(file);
        if (cur === null && s.onlyIfExists) { res.notes.push(`${s.file} is not there; when it is, add: ${s.line}`); continue; }
        if (prev) { items.push({ ...prev, line: s.line }); continue; }
        const re = new RegExp(s.match), was = cur === null ? undefined : cur.split("\n").find((l) => re.test(l));
        items.push({ do: "line", file, line: s.line, previous: was ?? null, lead: cur !== null && was === undefined && cur !== "" && !cur.endsWith("\n"), created: cur === null });
      } else if (s.do === "block") {
        const file = this.resolve(s.file), cur = this.read(file);
        if (prev) { items.push(prev); continue; }
        items.push({ do: "block", file, comment: s.comment, lead: cur !== null && cur !== "" && !cur.endsWith("\n"), created: cur === null });
      } else {
        const file = this.resolve(s.file), cur = this.read(file);
        if (prev) { items.push(prev); continue; }
        const previous: Record<string, string | null> = {};
        for (const k of Object.keys(s.set)) previous[k] = cur === null ? null : this.rimeGet(cur, k);
        items.push({ do: "rime", file, previous, schemeKey: s.schemeKey, created: cur === null, addedPatch: cur === null || /^patch:[ \t]*$/m.test(cur) ? "" : (cur === "" || cur.endsWith("\n") ? "" : "\n") + "patch:\n" });
      }
    }
    st.ports[port] = { theme, at: new Date().toISOString(), items, done: false };
    const fresh = this.state(); fresh.ports[port] = st.ports[port]; this.saveState(fresh);

    for (const s of steps) {
      if (s.do === "file") {
        const to = this.resolve(s.to), it = items.find((i) => i.do === "file" && i.to === to) as Extract<Item, { do: "file" }>;
        if (fs.existsSync(to) && sha(fs.readFileSync(to)) === it.sha) continue;
        if (it.had) this.backup(to);
        this.atomic(to, s.data, s.mode); res.wrote.push(to);
      } else if (s.do === "line") {
        const file = this.resolve(s.file), it = items.find((i) => i.do === "line" && i.file === file) as Extract<Item, { do: "line" }> | undefined;
        if (!it) continue;
        const cur = this.read(file) ?? "";
        const next = this.lineSet(cur, s.match, s.line, it);
        if (next !== cur || !fs.existsSync(file)) { if (!it.created) this.backup(file); this.atomic(file, next); res.wrote.push(file); }
      } else if (s.do === "block") {
        const file = this.resolve(s.file), it = items.find((i) => i.do === "block" && i.file === file) as Extract<Item, { do: "block" }>;
        const cur = this.read(file) ?? "";
        const bare = this.stripBlock(cur, s.comment, it.lead).text;
        const next = bare + (it.lead ? "\n" : "") + this.blockText(s.comment, s.body);
        if (next !== cur || !fs.existsSync(file)) { if (!it.created) this.backup(file); this.atomic(file, next); res.wrote.push(file); }
      } else {
        const file = this.resolve(s.file), it = items.find((i) => i.do === "rime" && i.file === file) as Extract<Item, { do: "rime" }>;
        const cur = this.read(file);
        const next = this.rimeSet(cur, s, it);
        if (next !== cur) { if (!it.created) this.backup(file); this.atomic(file, next); res.wrote.push(file); }
      }
    }
    const end = this.state(); if (end.ports[port]) { end.ports[port].done = true; this.saveState(end); }
    return res;
  }

  uninstall(port: string): Result {
    const st = this.state(), ps = st.ports[port];
    const res: Result = { port, ok: true, wrote: [], notes: [] };
    if (!ps) { res.ok = false; res.notes.push(`${port} is not installed`); return res; }
    for (const it of [...ps.items].reverse()) {
      if (it.do === "file") {
        if (!fs.existsSync(it.to)) continue;
        if (sha(fs.readFileSync(it.to)) !== it.sha) { res.notes.push(`${it.to} left: it was changed after the install`); continue; }
        const b = it.to + ".pre-poi";
        if (it.had && fs.existsSync(b)) { if (!this.dryRun) { this.atomic(it.to, fs.readFileSync(b), undefined, false); fs.rmSync(b); } }
        else if (!this.dryRun) { fs.rmSync(it.to); this.pruneDirs(path.dirname(it.to)); }
        res.wrote.push(it.to);
      } else {
        const cur = this.read(it.file);
        if (cur === null) continue;
        let next = cur;
        if (it.do === "line") next = this.lineUnset(cur, it);
        else if (it.do === "block") next = this.stripBlock(cur, it.comment, it.lead).text;
        else next = this.rimeUnset(cur, it);
        if (next !== cur) {
          if (it.created && next.trim() === "") { if (!this.dryRun) { fs.rmSync(it.file); this.pruneDirs(path.dirname(it.file)); } }
          else this.atomic(it.file, next, undefined, false);
          res.wrote.push(it.file);
        }
        this.dropBackup(it.file, res.notes);
      }
    }
    const end = this.state(); delete end.ports[port]; this.saveState(end);
    return res;
  }

  /** What is installed against what is on disk now. */
  doctor(): { port: string; theme: string; problems: string[] }[] {
    return Object.entries(this.state().ports).map(([port, ps]) => {
      const problems: string[] = [];
      if (!ps.done) problems.push("the last install did not finish; run it again");
      for (const it of ps.items) {
        if (it.do === "file") {
          if (!fs.existsSync(it.to)) problems.push(`${it.to} is gone`);
          else if (sha(fs.readFileSync(it.to)) !== it.sha) problems.push(`${it.to} was changed after the install`);
        } else {
          const cur = this.read(it.file);
          if (cur === null) problems.push(`${it.file} is gone`);
          else if (it.do === "line" && !cur.split("\n").includes(it.line)) problems.push(`${it.file} no longer has the line: ${it.line}`);
          else if (it.do !== "line" && !cur.includes(`>>> ${MARK}`)) problems.push(`${it.file} no longer has the block this port added`);
        }
      }
      return { port, theme: ps.theme, problems };
    });
  }

  /** Removes folders an uninstall left empty, up to the home folder. */
  private pruneDirs(dir: string) {
    while (dir.startsWith(this.home) && dir !== this.home) {
      try { fs.rmdirSync(dir); } catch { return; }
      dir = path.dirname(dir);
    }
  }

  // ---- one line ----
  private lineSet(cur: string, match: string, line: string, it: Extract<Item, { do: "line" }>): string {
    const lines = cur.split("\n");
    const mine = lines.indexOf(line);
    if (mine >= 0) return cur;
    const re = new RegExp(match);
    const at = lines.findIndex((l) => re.test(l));
    if (at >= 0) { lines[at] = line; return lines.join("\n"); }
    return cur + (it.lead ? "\n" : "") + line + "\n";
  }
  private lineUnset(cur: string, it: Extract<Item, { do: "line" }>): string {
    const lines = cur.split("\n"), at = lines.indexOf(it.line);
    if (at < 0) return cur;
    if (it.previous !== null) { lines[at] = it.previous; return lines.join("\n"); }
    lines.splice(at, 1);
    let out = lines.join("\n");
    if (it.lead && out.endsWith("\n")) out = out.slice(0, -1);
    return out;
  }

  // ---- a marked block ----
  private blockText(comment: string, body: string) {
    return `${comment} >>> ${MARK}\n${body.replace(/\n*$/, "")}\n${comment} <<< ${MARK}\n`;
  }
  private stripBlock(cur: string, comment: string, lead = false): { text: string; had: boolean } {
    const a = cur.indexOf(`${comment} >>> ${MARK}\n`), endMark = `${comment} <<< ${MARK}\n`;
    const b = cur.indexOf(endMark, a);
    if (a < 0 || b < 0) return { text: cur, had: false };
    let head = cur.slice(0, a);
    if (lead && head.endsWith("\n")) head = head.slice(0, -1);
    return { text: head + cur.slice(b + endMark.length), had: true };
  }

  // ---- Rime: keys under patch: ----
  // The file is edited as text so comments and order stay as they are. Only the plain shape is handled
  // (a block-style `patch:` map with `a/b: value` keys); anything else is refused with the lines to add by hand.
  private rimeCheck(cur: string | null, s: Extract<Step, { do: "rime" }>) {
    if (cur === null) return;
    const byHand = `add these under patch: by hand:\n${Object.entries(s.set).map(([k, v]) => `  ${k}: ${v}`).join("\n")}\n${s.scheme}`;
    if (/^patch:[ \t]*[^ \t\n#]/m.test(cur)) throw new Refused(`${s.file}: patch is written on one line; ${byHand}`);
    if (/^\t/m.test(cur)) throw new Refused(`${s.file}: indented with tabs; ${byHand}`);
    const bare = this.rimeStrip(cur);
    if (new RegExp(`^\\s+["']?${s.schemeKey.replace(/[/.]/g, "\\$&")}["']?:`, "m").test(bare)) throw new Refused(`${s.file}: already has ${s.schemeKey}, not added by this installer; ${byHand}`);
    if (/^\s+["']?(style|preset_color_schemes)["']?:\s*$/m.test(bare)) throw new Refused(`${s.file}: sets style or preset_color_schemes as a whole map; ${byHand}`);
  }
  private rimeKeyRe(key: string) {
    return new RegExp(`^(\\s+)(["']?)${key.replace(/[/.]/g, "\\$&")}\\2:[ \\t]*(.*)$`, "m");
  }
  private rimeGet(cur: string, key: string): string | null {
    const m = this.rimeKeyRe(key).exec(this.rimeStrip(cur));
    return m ? m[0] : null;
  }
  private rimeStrip(cur: string): string {
    const a = cur.search(new RegExp(`^[ ]*# >>> ${MARK}\\n`, "m"));
    if (a < 0) return cur;
    const endRe = new RegExp(`^[ ]*# <<< ${MARK}\\n`, "m"), rest = cur.slice(a), m = endRe.exec(rest);
    if (!m) return cur;
    return cur.slice(0, a) + rest.slice(m.index + m[0].length);
  }
  private rimeSet(cur: string | null, s: Extract<Step, { do: "rime" }>, it: Extract<Item, { do: "rime" }>): string {
    let text = cur === null ? "patch:\n" : this.rimeStrip(cur);
    if (!/^patch:[ \t]*$/m.test(text)) text += it.addedPatch || "patch:\n";
    // the map's own indent: that of its first key, two spaces when it has none
    const after = text.slice(text.search(/^patch:[ \t]*$/m)).split("\n").slice(1).find((l) => l.trim() && !l.trim().startsWith("#"));
    const pad = after && /^ +/.test(after) ? /^ +/.exec(after)![0] : "  ";
    const fresh: string[] = [];
    for (const [k, v] of Object.entries(s.set)) {
      const re = this.rimeKeyRe(k);
      if (it.previous[k] !== null && re.test(text)) text = text.replace(re, (_m, sp, q) => `${sp}${q}${k}${q}: ${v}`);
      else fresh.push(`${pad}${k}: ${v}`);
    }
    const scheme = s.scheme.replace(/\n*$/, "").split("\n").map((l) => pad + l).join("\n");
    const block = `${pad}# >>> ${MARK}\n${fresh.length ? fresh.join("\n") + "\n" : ""}${scheme}\n${pad}# <<< ${MARK}\n`;
    return text.replace(/^patch:[ \t]*$\n?/m, (m) => (m.endsWith("\n") ? m : m + "\n") + block);
  }
  private rimeUnset(cur: string, it: Extract<Item, { do: "rime" }>): string {
    let text = this.rimeStrip(cur);
    for (const [k, prev] of Object.entries(it.previous)) {
      if (prev === null) continue;
      text = text.replace(this.rimeKeyRe(k), () => prev);
    }
    if (it.addedPatch && text.endsWith(it.addedPatch)) text = text.slice(0, -it.addedPatch.length);
    if (it.created && text === "patch:\n") text = "";
    return text;
  }
}
