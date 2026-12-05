// The MCP server "poi": read-only. It answers with tokens, a port's files and steps, small pictures and a
// colour check; it writes nothing anywhere. One function takes a JSON-RPC message and returns the answer,
// so the same code runs behind HTTP on the Worker and over stdio from the package.
import { DESIGN, SITE, VERSION } from "../design.ts";
import { THEMES, allColors, ansi, meta, surfaces, tokens, type ThemeKey } from "../core/tokens.ts";
import { contrast, distance, normalizeHex } from "../core/color.ts";
import { run } from "../ports/gens.ts";
import { GROUPS, HOW, LANGS, OS_NAME, PORT, PORTS, portName, say, type Lang, type Os } from "../ports/manifest.ts";
import { changes, fill, portFiles } from "../install/plan.ts";
import { installCommand, mainOs, portMarkdown } from "../ports/page.ts";
import { imeSvg, paletteSvg, terminalSvg } from "../preview/svg.ts";

const PROTOCOLS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const theme = { type: "string", enum: THEMES, description: "machine or samaritan" };
const lang = { type: "string", enum: LANGS, description: "zh, en or ja; en when absent" };

export const TOOLS = [
  { name: "list_themes", description: "The themes, what each is, and their surfaces with the eight roles and four signals of each.", inputSchema: { type: "object", properties: {}, additionalProperties: false } },
  { name: "get_tokens", description: "A theme's tokens as Design Tokens JSON, CSS custom properties or a Tailwind CSS 4 preset; with `surface`, only that surface's roles as JSON.", inputSchema: { type: "object", properties: { theme, format: { type: "string", enum: ["json", "css", "tailwind"] }, surface: { type: "string" } }, required: ["theme"], additionalProperties: false } },
  { name: "list_ports", description: "The ports (one per tool the theme is written for): id, name, group, where it runs and how it installs. `os` narrows the list.", inputSchema: { type: "object", properties: { os: { type: "string", enum: ["macos", "linux", "windows", "web"] }, lang }, additionalProperties: false } },
  { name: "get_port", description: "One port: its files for a theme (text inline, large sets as addresses), where each goes, the steps to install and to undo, and what to know. `file` returns one file's full content. This server writes nothing: your agent writes the files where the person can see it.", inputSchema: { type: "object", properties: { id: { type: "string" }, theme, os: { type: "string", enum: ["macos", "linux", "windows"] }, lang, file: { type: "string", description: "a path from the port's file list" } }, required: ["id"], additionalProperties: false } },
  { name: "preview", description: "A picture (SVG) of the palette, a terminal, the Rime candidate window or a wallpaper in a theme, with its address.", inputSchema: { type: "object", properties: { theme, kind: { type: "string", enum: ["palette", "terminal", "ime", "wallpaper"] }, width: { type: "integer", minimum: 640, maximum: 7680 }, height: { type: "integer", minimum: 360, maximum: 4320 }, host: { type: "string", maxLength: 40 } }, required: ["theme", "kind"], additionalProperties: false } },
  { name: "check_colors", description: "Checks CSS against a theme: every colour that is not in the theme, each with the nearest token, and the contrast of each rule's text on its background.", inputSchema: { type: "object", properties: { css: { type: "string", maxLength: 200000 }, theme }, required: ["css", "theme"], additionalProperties: false } },
] as const;

class Bad extends Error {}
const need = (cond: unknown, msg: string) => { if (!cond) throw new Bad(msg); };
const themeOf = (v: unknown): ThemeKey => { need(THEMES.includes(v as ThemeKey), `theme must be one of: ${THEMES.join(", ")}`); return v as ThemeKey; };
const langOf = (v: unknown): Lang => (LANGS.includes(v as Lang) ? (v as Lang) : "en");
const textOf = (data: string | Uint8Array): string | null => (typeof data === "string" ? data : null);

export function wallpaperSvg(th: ThemeKey, width = 3840, height = 2160, host?: string): string {
  const w = Math.min(7680, Math.max(640, Math.round(width) || 3840)), h = Math.min(4320, Math.max(360, Math.round(height) || 2160));
  const params: Record<string, any> = { width: w, height: h };
  if (host) params.host = host.slice(0, 40);
  return String(run("wallpaper", th, params)[0].data);
}

/** Colours in a CSS text that are outside the theme, and the contrast of each rule's own pair. */
export function checkColors(css: string, th: ThemeKey) {
  const known = allColors(th), byHex = new Map<string, string>();
  for (const [name, hex] of Object.entries(known)) if (!byHex.has(hex)) byHex.set(hex, name);
  for (const c of ansi(th)) if (!byHex.has(c)) byHex.set(c, "ansi");
  const hexOf = (raw: string): string | null => {
    const m = /^#([0-9a-f]{3,8})$/i.exec(raw.trim());
    if (m && [3, 4, 6, 8].includes(m[1].length)) return normalizeHex(raw.trim()).slice(0, 7);
    const r = /^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(raw.trim());
    return r ? "#" + [r[1], r[2], r[3]].map((n) => Math.min(255, +n).toString(16).padStart(2, "0")).join("") : null;
  };
  const found = new Map<string, number>();
  for (const m of css.matchAll(/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)/g)) { const h = hexOf(m[0]); if (h) found.set(h, (found.get(h) ?? 0) + 1); }
  const outside = [...found].filter(([h]) => !byHex.has(h)).map(([hex, uses]) => {
    let best = "", bestD = Infinity;
    for (const [k, name] of byHex) { const d = distance(hex, k); if (d < bestD) { bestD = d; best = `${name} ${k}`; } }
    return { hex, uses, nearest: best };
  });
  const pairs: { selector: string; text: string; background: string; ratio: number; pass: boolean }[] = [];
  for (const rule of css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const decl = (prop: string) => { const m = new RegExp(`(?:^|;)\\s*${prop}\\s*:\\s*([^;]+)`, "i").exec(rule[2]); return m ? hexOf(m[1].replace(/!important/, "")) : null; };
    const fg = decl("color"), bg = decl("background-color") ?? decl("background");
    if (fg && bg) { const ratio = Math.round(contrast(fg, bg) * 10) / 10; pairs.push({ selector: rule[1].trim().replace(/\s+/g, " "), text: fg, background: bg, ratio, pass: ratio >= 4.5 }); }
  }
  return { theme: th, colours: found.size, outside, pairs, summary: `${outside.length} outside the theme of ${found.size} colours; ${pairs.filter((p) => !p.pass).length} of ${pairs.length} pairs under 4.5:1` };
}

function call(name: string, a: Record<string, any>): { text: string; svg?: string } {
  if (name === "list_themes") {
    return { text: JSON.stringify(THEMES.map((t) => { const m = meta(t); return { key: t, id: m.id, title: m.title, about: m.about, surfaces: surfaces(t) }; }), null, 2) };
  }
  if (name === "get_tokens") {
    const th = themeOf(a.theme), format = a.format ?? "json";
    if (a.surface !== undefined) { const s = surfaces(th); need(s[a.surface], `surface must be one of: ${Object.keys(s).join(", ")}`); return { text: JSON.stringify({ theme: th, surface: a.surface, roles: s[a.surface] }, null, 2) }; }
    if (format === "json") return { text: JSON.stringify(tokens(th), null, 2) };
    need(format === "css" || format === "tailwind", "format must be json, css or tailwind");
    return { text: String(run(format, th).find((f) => f.path === (format === "css" ? "tokens.css" : "poi.css"))!.data) };
  }
  if (name === "list_ports") {
    const l = langOf(a.lang);
    need(a.os === undefined || a.os in OS_NAME, "os must be macos, linux, windows or web");
    return { text: JSON.stringify(PORTS.filter((p) => !a.os || p.os.includes(a.os)).map((p) => ({ id: p.id, name: portName(p, l), group: say(GROUPS.find(([g]) => g === p.group)![1], l), runs_on: p.os, install: say(HOW[p.how], l), unverified: !!p.unverified, page: `${SITE}${l === "zh" ? "" : "/" + l}/ports/${p.id}.md` })), null, 2) };
  }
  if (name === "get_port") {
    const p = PORT[a.id]; need(p, `no port ${a.id}; list_ports has the ids`);
    const th = themeOf(a.theme ?? "machine"), l = langOf(a.lang), os: Os = a.os ?? mainOs(p.id);
    need(["macos", "linux", "windows"].includes(os), "os must be macos, linux or windows");
    const files = portFiles(p, th);
    if (a.file !== undefined) {
      const f = files.find((x) => x.path === a.file); need(f, `no file ${a.file} in ${p.id}; get_port without file lists them`);
      const txt = textOf(f!.data);
      return { text: txt ?? `binary, ${f!.data.length} bytes: ${SITE}/files/${p.id}/${th}/${f!.path}` };
    }
    const inline = files.length <= 12;
    return { text: JSON.stringify({
      id: p.id, name: portName(p, l), theme: th, os, about: fill(say(p.lead, l), th), install: say(HOW[p.how], l),
      command: installCommand(p.id), undo: installCommand(p.id)?.replace(" install ", " uninstall ") ?? null,
      changes: changes(p.id, th, os, l).map(([where, what]) => ({ where, what })),
      steps: (p.then ?? []).map((s) => fill(say(s, l), th)), know: (p.know ?? []).map((s) => fill(say(s, l), th)),
      unverified: !!p.unverified,
      files: files.map((f) => { const txt = textOf(f.data); return { path: f.path, url: `${SITE}/files/${p.id}/${th}/${f.path}`, ...(inline && txt !== null && txt.length <= 20000 ? { content: txt } : { bytes: f.data.length }) }; }),
      note: inline ? undefined : "Many files: each has an address, or ask again with `file` for one file's content.",
    }, null, 2) };
  }
  if (name === "preview") {
    const th = themeOf(a.theme);
    need(["palette", "terminal", "ime", "wallpaper"].includes(a.kind), "kind must be palette, terminal, ime or wallpaper");
    const svg = a.kind === "palette" ? paletteSvg(th) : a.kind === "terminal" ? terminalSvg(th) : a.kind === "ime" ? imeSvg(th) : wallpaperSvg(th, a.width, a.height, a.host);
    const q = a.kind === "wallpaper" ? `/wallpaper.svg?theme=${th}&width=${a.width ?? 3840}&height=${a.height ?? 2160}${a.host ? "&host=" + encodeURIComponent(a.host) : ""}` : `/preview/${a.kind}.svg?theme=${th}`;
    return { text: SITE + q, svg };
  }
  if (name === "check_colors") {
    need(typeof a.css === "string", "css must be a string");
    return { text: JSON.stringify(checkColors(a.css, themeOf(a.theme)), null, 2) };
  }
  throw new Bad(`no tool ${name}`);
}

const RESOURCES = () => [
  ...THEMES.map((t) => ({ uri: `poi://tokens/${t}`, name: `${meta(t).title} tokens`, mimeType: "application/json" })),
  { uri: "poi://design", name: "The design in words", mimeType: "text/markdown" },
  ...PORTS.map((p) => ({ uri: `poi://ports/${p.id}`, name: `Port: ${portName(p, "en")}`, mimeType: "text/markdown" })),
];
function readResource(uri: string): { uri: string; mimeType: string; text: string } {
  const m = /^poi:\/\/(tokens|ports)\/([a-z0-9-]+)$/.exec(uri);
  if (uri === "poi://design") return { uri, mimeType: "text/markdown", text: DESIGN };
  if (m?.[1] === "tokens" && THEMES.includes(m[2] as ThemeKey)) return { uri, mimeType: "application/json", text: JSON.stringify(tokens(m[2] as ThemeKey), null, 2) };
  if (m?.[1] === "ports" && PORT[m[2]]) return { uri, mimeType: "text/markdown", text: portMarkdown(m[2], "en") };
  throw new Bad(`no resource ${uri}`);
}

/** One JSON-RPC message in, its answer out; null for a notification. */
export function handle(msg: any): any {
  if (!msg || msg.jsonrpc !== "2.0" || typeof msg.method !== "string") return { jsonrpc: "2.0", id: msg?.id ?? null, error: { code: -32600, message: "Invalid Request" } };
  if (msg.id === undefined) return null;
  const ok = (result: any) => ({ jsonrpc: "2.0", id: msg.id, result });
  const p = msg.params ?? {};
  try {
    switch (msg.method) {
      case "initialize":
        return ok({ protocolVersion: PROTOCOLS.includes(p.protocolVersion) ? p.protocolVersion : PROTOCOLS[0], capabilities: { tools: {}, resources: {} }, serverInfo: { name: "poi", title: "POI theme", version: VERSION },
          instructions: "POI is a theme for the whole computer. Read tokens and ports here; write files yourself, where the person can see and refuse it. Colours go by role, never by copied hex." });
      case "ping": return ok({});
      case "tools/list": return ok({ tools: TOOLS });
      case "tools/call": {
        try {
          const r = call(p.name, p.arguments ?? {});
          return ok({ content: [{ type: "text", text: r.text }, ...(r.svg ? [{ type: "text", text: r.svg }] : [])], isError: false });
        } catch (e) {
          if (e instanceof Bad && !/^no tool /.test(e.message)) return ok({ content: [{ type: "text", text: e.message }], isError: true });
          throw e;
        }
      }
      case "resources/list": return ok({ resources: RESOURCES() });
      case "resources/templates/list": return ok({ resourceTemplates: [{ uriTemplate: "poi://tokens/{theme}", name: "A theme's tokens", mimeType: "application/json" }, { uriTemplate: "poi://ports/{id}", name: "A port's page", mimeType: "text/markdown" }] });
      case "resources/read": return ok({ contents: [readResource(String(p.uri))] });
      case "prompts/list": return ok({ prompts: [] });
      default: return { jsonrpc: "2.0", id: msg.id, error: { code: -32601, message: `Method not found: ${msg.method}` } };
    }
  } catch (e) {
    if (e instanceof Bad) return { jsonrpc: "2.0", id: msg.id, error: { code: -32602, message: e.message } };
    return { jsonrpc: "2.0", id: msg.id, error: { code: -32603, message: "Internal error" } };
  }
}
