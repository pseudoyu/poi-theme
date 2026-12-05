#!/usr/bin/env node
// poi-theme: install, apply, uninstall, doctor, list, files, tokens, wallpaper, mcp.
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { createInterface } from "node:readline/promises";
import { VERSION, SITE } from "./design.ts";
import { THEMES, meta, tokens, type ThemeKey } from "./core/tokens.ts";
import { run } from "./ports/gens.ts";
import { HOW, OS_NAME, PORT, PORTS, portName, resolveId, say, type Os } from "./ports/manifest.ts";
import { fill, plan, portFiles } from "./install/plan.ts";
import { Installer, Refused } from "./install/engine.ts";
import { serveStdio } from "./mcp/stdio.ts";

const HELP = `poi-theme ${VERSION}: one theme for the whole computer. ${SITE}

  poi-theme list                         the ports, and which are installed here
  poi-theme install [id ...]             install ports; with no id, asks about each tool it finds
  poi-theme apply <machine|samaritan>    switch everything installed to the other theme
  poi-theme uninstall [id ...]           take ports out again; with no id, all of them
  poi-theme doctor                       compare what was installed with what is on disk
  poi-theme files <id> [-o <folder>]     write a port's files to a folder, for the ports installed by hand
  poi-theme tokens [theme] [--format json|css|tailwind]
  poi-theme wallpaper [--width N --height N --host NAME --fleet FILE] [-o FILE]
  poi-theme mcp                          the read-only MCP server "poi", over stdio

  --theme machine|samaritan   the theme (machine)
  --yes                       do not ask
  --dry-run                   say what would change, change nothing
  --home <folder>             work under this folder in place of your home folder
`;

const argv = process.argv.slice(2);
const flag = (name: string): string | undefined => { const i = argv.indexOf(name); if (i < 0) return undefined; const v = argv[i + 1]; argv.splice(i, 2); return v; };
const has = (name: string): boolean => { const i = argv.indexOf(name); if (i < 0) return false; argv.splice(i, 1); return true; };

const home = flag("--home") ?? os.homedir();
const thisOs: Os = (flag("--os") as Os | undefined) ?? (process.platform === "darwin" ? "macos" : process.platform === "win32" ? "windows" : "linux");
const themeArg = flag("--theme");
const yes = has("--yes") || has("-y"), dryRun = has("--dry-run");
const out = flag("-o") ?? flag("--out");
const [command, ...rest] = argv;

const die = (msg: string): never => { console.error(msg); process.exit(1); };
const themeOf = (v: string | undefined): ThemeKey => (v === undefined ? "machine" : THEMES.includes(v as ThemeKey) ? (v as ThemeKey) : die(`theme must be one of: ${THEMES.join(", ")}`));
const row = (name: string, state: string) => console.log(`>#  ${name}:${"-".repeat(Math.max(2, 26 - name.length))}  ${state}`);
const short = (p: string) => (p.startsWith(home) ? "~" + p.slice(home.length) : p);

/** Whether the tool a port is for seems to be on this computer: its config folder, or its command. */
const SIGNS: Record<string, string[]> = {
  ghostty: ["~/.config/ghostty"], herdr: ["~/.config/herdr"], "claude-code": ["~/.claude"], starship: ["$starship"], fastfetch: ["$fastfetch"],
  btop: ["~/.config/btop"], atuin: ["~/.config/atuin"], fzf: ["$fzf"], neovim: ["~/.config/nvim", "$nvim"], zed: ["~/.config/zed"],
  vscode: ["~/.vscode"], "rime-squirrel": ["~/Library/Rime"], fcitx5: ["~/.config/fcitx5"], "rime-weasel": ["~/AppData/Roaming/Rime"],
  "kde-plasma": ["$plasmashell"], icons: ["$plasmashell"], alma: ["~/.config/alma"], "windows-terminal": ["~/AppData/Local/Microsoft/Windows Terminal"],
};
function found(id: string): boolean {
  return (SIGNS[id] ?? []).some((s) => {
    if (s.startsWith("~/")) return fs.existsSync(path.join(home, s.slice(2)));
    return (process.env.PATH ?? "").split(path.delimiter).some((d) => d && fs.existsSync(path.join(d, s.slice(1))));
  });
}
const installable = () => PORTS.filter((p) => p.puts && p.os.includes(thisOs));
const idsOf = (list: string[]) => list.map((x) => { const id = resolveId(x, thisOs); if (!PORT[id]) die(`no port ${x}; poi-theme list has the ids`); return id; });

async function main() {
  const ins = new Installer({ home, dryRun });
  if (!command || command === "help" || command === "--help" || command === "-h") { console.log(HELP); return; }
  if (command === "--version" || command === "-v") { console.log(VERSION); return; }

  if (command === "list") {
    const st = ins.state();
    for (const p of PORTS) {
      const on = st.ports[p.id];
      console.log(`${p.id.padEnd(18)}${portName(p, "en").padEnd(30)}${p.os.map((o) => OS_NAME[o]).join(", ").padEnd(24)}${say(HOW[p.how], "en").padEnd(24)}${on ? "installed, " + on.theme : ""}`);
    }
    return;
  }

  if (command === "install") {
    const theme = themeOf(themeArg);
    let ids = idsOf(rest);
    if (!ids.length) {
      const here = installable().filter((p) => found(p.id));
      if (!here.length) { console.log("Found none of the tools the theme has a port for. Name one: poi-theme install <id>  (poi-theme list)"); return; }
      if (yes || dryRun) ids = here.map((p) => p.id);
      else {
        const rl = createInterface({ input: process.stdin, output: process.stdout });
        for (const p of here) { const a = (await rl.question(`${portName(p, "en")} (${p.id}): install? [Y/n] `)).trim().toLowerCase(); if (a === "" || a === "y" || a === "yes") ids.push(p.id); }
        rl.close();
      }
    }
    let failed = false;
    for (const id of ids) {
      const p = PORT[id];
      if (!p.puts) { row(id, "By hand"); for (const s of p.then ?? []) console.log("    " + fill(say(s, "en"), theme)); continue; }
      if (!p.os.includes(thisOs)) { row(id, `Skipped: runs on ${p.os.map((o) => OS_NAME[o]).join(", ")}`); continue; }
      const steps = plan(id, theme, thisOs);
      if (!steps.length) { row(id, "Nothing to install for " + meta(theme).title); for (const s of p.know ?? []) console.log("    " + fill(say(s, "en"), theme)); continue; }
      try {
        const r = ins.install(id, theme, steps);
        row(id, dryRun ? "Would install" : "Done");
        if (dryRun) for (const s of steps) console.log("    " + (s.do === "file" ? s.to : `${s.file} (${s.do})`));
        else for (const w of r.wrote.slice(0, 6)) console.log("    " + short(w));
        if (r.wrote.length > 6) console.log(`    … and ${r.wrote.length - 6} more`);
        for (const n of r.notes) console.log("    note: " + n);
        for (const s of p.then ?? []) console.log("    then: " + fill(say(s, "en"), theme));
      } catch (e) {
        failed = true;
        row(id, e instanceof Refused ? "Not installed" : "Failed");
        console.log("    " + (e as Error).message.replace(/\n/g, "\n    "));
      }
    }
    if (failed) process.exitCode = 1;
    return;
  }

  if (command === "apply") {
    const theme = themeOf(rest[0] ?? themeArg ?? die("apply needs a theme: machine or samaritan"));
    const st = ins.state(), ids = Object.keys(st.ports);
    if (!ids.length) { console.log("Nothing is installed yet. Start with: poi-theme install"); return; }
    for (const id of ids) {
      const steps = plan(id, theme, thisOs);
      try {
        if (!steps.length) { ins.uninstall(id); row(id, `Removed: no files for ${meta(theme).title}`); continue; }
        ins.install(id, theme, steps); row(id, "Done");
      } catch (e) { process.exitCode = 1; row(id, "Failed"); console.log("    " + (e as Error).message.replace(/\n/g, "\n    ")); }
    }
    return;
  }

  if (command === "uninstall") {
    const ids = rest.length ? idsOf(rest) : Object.keys(ins.state().ports);
    if (!ids.length) { console.log("Nothing is installed."); return; }
    for (const id of ids) {
      const r = ins.uninstall(id);
      row(id, r.ok ? (dryRun ? "Would remove" : "Removed") : "Not installed");
      for (const n of r.notes) if (r.ok) console.log("    note: " + short(n));
    }
    return;
  }

  if (command === "doctor") {
    const list = ins.doctor();
    if (!list.length) { console.log("Nothing is installed."); return; }
    for (const d of list) { row(d.port, d.problems.length ? "Check" : `Done (${d.theme})`); for (const p of d.problems) console.log("    " + short(p)); }
    if (list.some((d) => d.problems.length)) process.exitCode = 1;
    return;
  }

  if (command === "files") {
    const id = idsOf(rest.slice(0, 1))[0] ?? die("files needs a port id");
    const theme = themeOf(themeArg), files = portFiles(PORT[id], theme);
    if (!files.length) { console.log(`${id} has no files of its own.`); return; }
    const dir = path.resolve(out ?? `poi-${id}`);
    for (const f of files) { const to = path.join(dir, f.path); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, f.data); }
    console.log(`${files.length} file${files.length === 1 ? "" : "s"} in ${dir}`);
    for (const s of PORT[id].puts ? [] : PORT[id].then ?? []) console.log("  " + fill(say(s, "en"), theme));
    return;
  }

  if (command === "tokens") {
    const theme = themeOf(rest[0] ?? themeArg), format = flag("--format") ?? "json";
    if (format === "json") process.stdout.write(JSON.stringify(tokens(theme), null, 2) + "\n");
    else if (format === "css") process.stdout.write(String(run("css", theme).find((f) => f.path === "tokens.css")!.data));
    else if (format === "tailwind") process.stdout.write(String(run("tailwind", theme)[0].data));
    else die("format must be json, css or tailwind");
    return;
  }

  if (command === "wallpaper") {
    const theme = themeOf(themeArg), params: Record<string, any> = {};
    const w = flag("--width"), h = flag("--height"), host = flag("--host"), fleet = flag("--fleet");
    if (w) params.width = +w; if (h) params.height = +h; if (host) params.host = host;
    if (fleet) Object.assign(params, JSON.parse(fs.readFileSync(fleet, "utf8")));
    const svg = String(run("wallpaper", theme, params)[0].data);
    if (out) { fs.writeFileSync(out, svg); console.log(out); } else process.stdout.write(svg);
    return;
  }

  if (command === "mcp") { await serveStdio(); return; }
  die(`no command ${command}\n\n${HELP}`);
}

main().catch((e) => die(String(e?.message ?? e)));
