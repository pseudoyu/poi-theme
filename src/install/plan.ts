// From a port's manifest entry to the steps the installer runs, and to the rows a page shows under
// "what it changes". Pure: the site and the MCP server use it too.
import type { Step } from "./engine.ts";
import { run } from "../ports/gens.ts";
import { meta, type ThemeKey } from "../core/tokens.ts";
import { PORT, type Lang, type Os, type Port, type Put } from "../ports/manifest.ts";

export interface PortFile { gen: string; path: string; data: string | Uint8Array; mode?: number }

const names = (theme: ThemeKey) => { const m = meta(theme); return { id: m.id, key: m.key, scheme: m.scheme, title: m.title }; };
/** Puts {id}, {key}, {scheme} and {title} into a text. */
export function fill(text: string, theme: ThemeKey): string {
  const n = names(theme) as Record<string, string>;
  return text.replace(/\{(id|key|scheme|title)\}/g, (_m, k) => n[k]);
}

/** Every file a port's generators write for a theme, as `files` and get_port hand them out. */
export function portFiles(port: Port, theme: ThemeKey, params: Record<string, Record<string, any>> = {}): PortFile[] {
  return port.gens.flatMap((gen) => run(gen, theme, params[gen] ?? {}).map((f) => ({ gen, path: port.gens.length > 1 ? `${gen}/${f.path}` : f.path, data: f.data, mode: f.mode })));
}

const applies = (put: Put, theme: ThemeKey, os: Os) =>
  (!put.on || put.on.includes(os)) && (put.put !== "files" || !put.themes || put.themes.includes(theme));

function filesOf(put: Extract<Put, { put: "files" }>, theme: ThemeKey, params: Record<string, Record<string, any>>) {
  const only = put.only ? new RegExp(fill(put.only, theme)) : null;
  return run(put.gen, theme, params[put.gen] ?? {}).filter((f) => !only || only.test(f.path))
    .map((f) => ({ ...f, to: fill(put.to, theme) + "/" + (put.strip && f.path.startsWith(put.strip) ? f.path.slice(put.strip.length) : f.path) }));
}
const text = (gen: string, from: string, theme: ThemeKey, params: Record<string, Record<string, any>>): string => {
  const f = run(gen, theme, params[gen] ?? {}).find((x) => x.path === fill(from, theme));
  if (!f) throw new Error(`${gen} writes no ${from}`);
  return String(f.data);
};

/** A generated Rime .custom.yaml, taken apart: the single values under patch, and the blocks. */
export function rimeParts(yaml: string): { set: Record<string, string>; schemeKey: string; scheme: string } {
  const lines = yaml.split("\n"), start = lines.findIndex((l) => /^patch:\s*$/.test(l));
  const set: Record<string, string> = {}, block: string[] = [];
  let schemeKey = "", inBlock = false;
  for (const l of lines.slice(start + 1)) {
    if (!l.trim()) continue;
    const top = /^ {2}(\S[^:]*):[ \t]*(.*)$/.exec(l);
    if (top && !l.startsWith("   ")) {
      const value = top[2].replace(/\s+#.*$/, "");
      if (value === "") { inBlock = true; if (!schemeKey) schemeKey = top[1]; block.push(l.slice(2)); }
      else { inBlock = false; set[top[1]] = value; }
    } else if (inBlock) block.push(l.slice(2));
  }
  return { set, schemeKey, scheme: block.join("\n") + "\n" };
}

/** The steps that install a port. Empty for a port that goes in by hand, from npm or by its own command. */
export function plan(id: string, theme: ThemeKey, os: Os, params: Record<string, Record<string, any>> = {}): Step[] {
  const port = PORT[id], steps: Step[] = [];
  for (const put of port.puts ?? []) {
    if (!applies(put, theme, os)) continue;
    if (put.put === "files") for (const f of filesOf(put, theme, params)) steps.push({ do: "file", to: f.to, data: f.data, mode: f.mode });
    else if (put.put === "line") steps.push({ do: "line", file: put.file, match: put.match, line: fill(put.line, theme), onlyIfExists: put.onlyIfExists });
    else if (put.put === "block") steps.push({ do: "block", file: put.file, comment: put.comment, clash: put.clash, body: text(put.gen, put.from, theme, params) });
    else if (put.put === "blocktext") steps.push({ do: "block", file: put.file, comment: put.comment, clash: put.clash, body: fill(put.body, theme) });
    else steps.push({ do: "rime", file: put.file, ...rimeParts(text(put.gen, put.from, theme, params)) });
  }
  return steps;
}

const WHAT = {
  file: ["新文件", "New file", "新規ファイル"],
  files: ["新增 {n} 个文件", "{n} new files", "新規ファイル {n} 個"],
  line: ["一行：{x}", "One line: {x}", "1 行: {x}"],
  block: ["末尾加一段，带起止标记，共 {n} 行", "A block at the end, between two marker comments, {n} lines", "末尾にブロックを追加（開始と終了の目印つき、{n} 行）"],
  rime: ["patch 下 {n} 项：配色方案本身，以及用哪一套", "{n} keys under patch: the colour scheme itself, and which scheme is in use", "patch の下に {n} 項目: 配色そのものと、どれを使うか"],
} as const;

/** "What it changes": one row per place, for a page or a plain-text answer. */
export function changes(id: string, theme: ThemeKey, os: Os, lang: Lang): [where: string, what: string][] {
  const port = PORT[id], li = ["zh", "en", "ja"].indexOf(lang), rows: [string, string][] = [];
  for (const put of port.puts ?? []) {
    if (!applies(put, theme, os)) continue;
    if (put.put === "files") {
      const fs = filesOf(put, theme, {});
      if (fs.length === 1) rows.push([fs[0].to, WHAT.file[li]]);
      else if (fs.length) rows.push([fill(put.to, theme) + "/", WHAT.files[li].replace("{n}", String(fs.length))]);
    } else if (put.put === "line") rows.push([put.file, WHAT.line[li].replace("{x}", fill(put.line, theme))]);
    else if (put.put === "block" || put.put === "blocktext") {
      const body = put.put === "block" ? text(put.gen, put.from, theme, {}) : fill(put.body, theme);
      rows.push([put.file, WHAT.block[li].replace("{n}", String(body.trimEnd().split("\n").length))]);
    } else {
      const parts = rimeParts(text(put.gen, put.from, theme, {}));
      rows.push([put.file, WHAT.rime[li].replace("{n}", String(Object.keys(parts.set).length + 1))]);
    }
  }
  return rows;
}
