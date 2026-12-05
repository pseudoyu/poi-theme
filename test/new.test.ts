import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { LIST } from "../src/ports/gens-new.ts";
import { ansi, palette, THEMES, type ThemeKey } from "../src/core/tokens.ts";
import { bgr, contrast } from "../src/core/color.ts";
import { SLOTS } from "../src/ports/windows-terminal/gen.ts";
import { PAIRS } from "../src/ports/vscode/gen.ts";
import { WEASEL_COLORS } from "../src/ports/rime-weasel/gen.ts";
import { gen as squirrel } from "../src/ports/rime-squirrel/gen.ts";
import { groups, type Spec } from "../src/ports/neovim/gen.ts";
import { BANNED } from "./banned.ts";

const HEX = /^#[0-9a-f]{6}$/;
const AA = 4.5;
const gen = (id: string) => LIST.find((g) => g.id === id)!;
const run = (g: (typeof LIST)[number], theme: ThemeKey, params: Record<string, any> = {}) =>
  g.files({ theme, p: palette(theme), params: { ...(g.params ?? {}), ...params } });
const str = (d: string | Uint8Array) => (typeof d === "string" ? d : new TextDecoder().decode(d));
const file = (id: string, theme: ThemeKey, path: string) => str(run(gen(id), theme).find((f) => f.path === path)!.data);
const reads = (fg: string, bg: string, what: string, floor = AA) =>
  assert.ok(contrast(fg, bg) >= floor, `${what}: ${fg} on ${bg} is ${contrast(fg, bg).toFixed(2)}:1, under ${floor}`);

test("new: the five generators are registered", () => {
  assert.deepEqual(LIST.map((g) => g.id), ["windows-terminal", "vscode", "rime-weasel", "neovim", "slack"]);
});

for (const g of LIST) for (const theme of g.themes ?? THEMES) {
  test(`${g.id} ${theme}: writes files, the same twice, nothing private`, () => {
    const a = run(g, theme), b = run(g, theme);
    assert.ok(a.length > 0);
    assert.deepEqual(a, b);
    assert.equal(new Set(a.map((f) => f.path)).size, a.length, "a path written twice");
    for (const f of a) {
      assert.doesNotMatch(f.path, BANNED);
      assert.doesNotMatch(str(f.data), BANNED, f.path);
    }
  });
}

// ---- Windows Terminal ---------------------------------------------------------------------------------

test("windows-terminal: one fragment, both schemes, every colour a hex, text readable", () => {
  assert.deepEqual(gen("windows-terminal").themes, ["machine"]);
  const files = run(gen("windows-terminal"), "machine");
  assert.deepEqual(files.map((f) => f.path), ["poi.json"]);
  const doc = JSON.parse(str(files[0].data));
  assert.deepEqual(Object.keys(doc), ["schemes"]);
  assert.deepEqual(doc.schemes.map((s: any) => s.name), ["POI Machine", "POI Samaritan"]);
  const keys = ["name", "background", "foreground", "cursorColor", "selectionBackground", ...SLOTS,
    ...SLOTS.map((s) => "bright" + s[0].toUpperCase() + s.slice(1))];
  assert.equal(keys.at(-1), "brightWhite");
  for (const [i, theme] of THEMES.entries()) {
    const s = doc.schemes[i], p = palette(theme);
    assert.deepEqual(Object.keys(s), keys);
    for (const k of keys.slice(1)) assert.match(s[k], HEX, k);
    assert.deepEqual(keys.slice(5).map((k) => s[k]), ansi(theme));
    assert.equal(s.background, p.term_bg ?? p.bg);
    reads(s.foreground, s.background, `${theme} text`);
    reads(s.foreground, s.selectionBackground, `${theme} selected text`);
    reads(s.cursorColor, s.background, `${theme} cursor`, 3);
  }
});

// ---- VS Code ------------------------------------------------------------------------------------------

test("vscode: an extension folder whose package.json names both theme files", () => {
  assert.deepEqual(gen("vscode").themes, ["machine"]);
  const files = run(gen("vscode"), "machine");
  assert.deepEqual(files.map((f) => f.path),
    ["package.json", "themes/poi-machine-color-theme.json", "themes/poi-samaritan-color-theme.json"]);
  const pkg = JSON.parse(str(files[0].data));
  for (const k of ["name", "publisher", "version"]) assert.equal(typeof pkg[k], "string", k);
  assert.match(pkg.engines.vscode, /^\^\d+\.\d+\.\d+$/);
  assert.deepEqual(pkg.contributes.themes.map((t: any) => t.label), ["POI Machine", "POI Samaritan"]);
  for (const t of pkg.contributes.themes) {
    assert.equal(t.uiTheme, "vs-dark");
    const f = files.find((x) => "./" + x.path === t.path);
    assert.ok(f, t.path);
    assert.equal(JSON.parse(str(f.data)).name, t.label);
  }
});

for (const theme of THEMES) {
  const doc = () => JSON.parse(file("vscode", "machine", `themes/poi-${theme}-color-theme.json`));

  test(`vscode ${theme}: workbench colours are hex and every text pair reads`, () => {
    const d = doc(), c = d.colors as Record<string, string>;
    assert.equal(d.type, "dark");
    for (const [k, v] of Object.entries(c)) assert.match(v, /^#[0-9a-f]{6}([0-9a-f]{2})?$/, k);
    for (const part of ["editor.", "sideBar.", "activityBar.", "statusBar.", "tab.", "panel.", "list.", "input.", "terminal.ansi"])
      assert.ok(Object.keys(c).some((k) => k.startsWith(part)), `no ${part} colours`);
    assert.equal(Object.keys(c).filter((k) => k.startsWith("terminal.ansi")).length, 16);
    for (const [fg, bg] of PAIRS) {
      assert.match(c[fg] ?? "", HEX, fg);
      assert.match(c[bg] ?? "", HEX, bg);
      reads(c[fg], c[bg], `${fg} on ${bg}`);
    }
  });

  test(`vscode ${theme}: syntax colours read on the editor background`, () => {
    const d = doc();
    assert.ok(d.tokenColors.length >= 20);
    for (const r of d.tokenColors) {
      assert.ok(Array.isArray(r.scope) && r.scope.length > 0, r.name);
      assert.match(r.settings.foreground, HEX, r.name);
      reads(r.settings.foreground, d.colors["editor.background"], r.name);
    }
    const scopes = d.tokenColors.flatMap((r: any) => r.scope);
    assert.equal(new Set(scopes).size, scopes.length, "a scope given two colours");
    for (const s of ["comment", "keyword", "string", "constant.numeric", "entity.name.function", "entity.name.type",
      "entity.name.tag", "variable", "punctuation", "markup.heading"]) assert.ok(scopes.includes(s), s);
  });
}

test("vscode machine: the navy terminal surface, the accent only where something is selected or in focus", () => {
  const p = palette("machine"), c = JSON.parse(file("vscode", "machine", "themes/poi-machine-color-theme.json")).colors;
  assert.equal(c["editor.background"], p.term_bg);
  assert.equal(c["editor.foreground"], p.term_fg);
  assert.equal(c["editor.selectionBackground"], p.accent_dim);
  assert.equal(c.focusBorder, p.accent);
  assert.equal(c["editorCursor.foreground"], p.accent);
  // bright yellow of the terminal's 16 colours is the same hex as the accent; it is not a use of the accent
  const accented = Object.keys(c).filter((k) => c[k].startsWith(p.accent) && !k.startsWith("terminal.ansi"));
  for (const k of accented) assert.match(k, /focus|cursor|selection|selected|findMatchBorder|inputOption\.active/i, k);
});

// ---- Rime, Weasel -------------------------------------------------------------------------------------

const fromBgr = (v: string) => "#" + (v.slice(6, 8) + v.slice(4, 6) + v.slice(2, 4)).toLowerCase();
// a pair kept under 4.5:1 because the colours are Squirrel's: the red of the text being typed, on the window
const WEASEL_KEPT: Record<string, ThemeKey[]> = { hilited_text_color: ["samaritan"] };

for (const theme of THEMES) test(`rime-weasel ${theme}: a patch with Weasel's keys, Squirrel's colours, square and one pixel`, () => {
  const p = palette(theme), y = file("rime-weasel", theme, "weasel.custom.yaml"), key = p.id.replaceAll("-", "_");
  const lines = y.split("\n");
  assert.match(lines[0], /^# /);
  assert.match(y.slice(0, y.indexOf("patch:")), /Not yet seen on a real Windows desktop/);
  assert.doesNotMatch(y, /\t/);
  // YAML by shape: comments, blank lines, and "key: value" at an indent of 0, 2 or 4
  const body = lines.filter((l) => l.trim() && !l.trimStart().startsWith("#"));
  assert.equal(body[0], "patch:");
  for (const l of body) assert.match(l, /^(?: {2}| {4})?[A-Za-z_][\w/]*:(?: \S.*)?$/, l);
  assert.equal(new Set(body.map((l) => l.split(":")[0])).size, body.length, "a key written twice");
  for (const l of [`  style/color_scheme: ${key}`, `  style/color_scheme_dark: ${key}`, `  preset_color_schemes/${key}:`,
    "  style/layout/border_width: 1", "  style/layout/corner_radius: 0", "  style/layout/round_corner: 0"])
    assert.ok(body.includes(l), l);
  const got: Record<string, string> = {};
  for (const l of body) { const m = l.match(/^ {4}(\w+_color): (0x[0-9A-F]{6}) {3}# (#[0-9a-f]{6})$/); if (m) { got[m[1]] = m[2]; assert.equal(fromBgr(m[2]), m[3], m[1]); } }
  assert.equal(body.filter((l) => /_color:/.test(l)).length, Object.keys(got).length, "a colour not in 0xBBGGRR form");
  assert.deepEqual(Object.keys(got), ["text_color", "candidate_text_color", "label_color", "comment_text_color",
    "back_color", "border_color", "hilited_text_color", "hilited_back_color", "hilited_candidate_text_color",
    "hilited_candidate_back_color", "hilited_label_color", "hilited_comment_text_color"]);
  for (const [k, c] of WEASEL_COLORS) assert.equal(got[k], bgr(p[c]), k);
  // the same colours as the Squirrel file, key by key (one key has another name there)
  const sq = str(run(squirrel, theme)[0].data);
  for (const k of Object.keys(got)) {
    const m = sq.match(new RegExp(`^ {4}${k === "hilited_label_color" ? "hilited_candidate_label_color" : k}: (0x[0-9A-F]{6})`, "m"));
    assert.equal(got[k], m?.[1], `${k} differs from Squirrel's`);
  }
  for (const [fg, bg] of [["text_color", "back_color"], ["candidate_text_color", "back_color"], ["label_color", "back_color"],
    ["comment_text_color", "back_color"], ["hilited_text_color", "hilited_back_color"],
    ["hilited_candidate_text_color", "hilited_candidate_back_color"], ["hilited_label_color", "hilited_candidate_back_color"],
    ["hilited_comment_text_color", "hilited_candidate_back_color"]])
    reads(fromBgr(got[fg]), fromBgr(got[bg]), `${theme} ${fg}`, WEASEL_KEPT[fg]?.includes(theme) ? 3 : AA);
  reads(fromBgr(got.border_color), fromBgr(got.back_color), `${theme} border`, 1.5);
});

// ---- Neovim -------------------------------------------------------------------------------------------

// Pairs the colorscheme keeps under 4.5:1 because the hand-written theme it replaces has them so; each must
// still reach 3:1. Lines are not text.
const NVIM_KEPT = new Set(["Cursor", "FloatTitle", "Substitute", "StatusLineNC", "Folded", "LspInlayHint", "DiffDelete"]);
const NVIM_LINES = new Set(["FloatBorder", "BlinkCmpDocBorder"]);

for (const theme of THEMES) test(`neovim ${theme}: every group's text reads on the background set with it`, () => {
  const g = gen("neovim"), p = palette(theme), all = groups(p, g.params!);
  assert.deepEqual(run(g, theme).map((f) => f.path), [`colors/${p.id}.lua`]);
  let under = 0;
  for (const [name, s] of Object.entries(all)) {
    for (const k of ["fg", "bg", "sp"] as const) if (s[k] !== undefined && s[k] !== "NONE") assert.match(s[k]!, HEX, `${name}.${k}`);
    if (!s.fg || !s.bg || s.bg === "NONE" || NVIM_LINES.has(name)) continue;
    if (contrast(s.fg, s.bg) < AA) under++;
    reads(s.fg, s.bg, `${theme} ${name}`, NVIM_KEPT.has(name) ? 3 : AA);
  }
  assert.ok(under <= NVIM_KEPT.size);
});

const NVIM = spawnSync("nvim", ["--version"]).status === 0;
// Loads a colorscheme the way Neovim does and prints what it set. With a reference file (a Lua module whose
// load(name) sets highlight groups) it prints that file's groups too, read back the same way.
const NVIM_CHECK = `
local dir, id, ref, name = arg[1], arg[2], arg[3], arg[4]
local names, out = {}, {}
local set = vim.api.nvim_set_hl
vim.api.nvim_set_hl = function(ns, n, spec) names[#names + 1] = n; return set(ns, n, spec) end
local function read(list)
  local t = {}
  for _, n in ipairs(list) do t[n] = vim.api.nvim_get_hl(0, { name = n, link = false }) end
  return t
end
local function term()
  local t = {}
  for i = 0, 15 do t[i + 1] = vim.g["terminal_color_" .. i] or vim.NIL end
  return t
end
if ref then
  dofile(ref).load(name)
  out.ref_names, out.ref, out.ref_term = names, read(names), term()
  names = {}
  vim.cmd("hi clear")
  for i = 0, 15 do vim.g["terminal_color_" .. i] = nil end
end
vim.opt.runtimepath:prepend(dir)
vim.cmd.colorscheme(id)
out.colors_name, out.background = vim.g.colors_name, vim.o.background
out.names, out.gen, out.term = names, read(names), term()
if ref then out.gen_at_ref = read(out.ref_names) end
io.stdout:write(vim.json.encode(out))
`;

function nvim(theme: ThemeKey, ref?: string, broken = false): any {
  const dir = mkdtempSync(join(tmpdir(), "poi-new-"));
  try {
    for (const f of run(gen("neovim"), theme)) {
      mkdirSync(dirname(join(dir, f.path)), { recursive: true });
      writeFileSync(join(dir, f.path), str(f.data) + (broken ? "\nlocal = {\n" : ""));
    }
    writeFileSync(join(dir, "check.lua"), NVIM_CHECK);
    const args = ["-u", "NONE", "-i", "NONE", "-l", join(dir, "check.lua"), dir, palette(theme).id, ...(ref ? [ref, theme] : [])];
    return JSON.parse(execFileSync("nvim", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }));
  } finally { rmSync(dir, { recursive: true, force: true }); }
}
const hexOf = (n: number | undefined) => (n === undefined ? undefined : "#" + n.toString(16).padStart(6, "0"));

for (const theme of THEMES) test(`neovim ${theme}: Neovim loads it with :colorscheme and every group holds what was written`, { skip: !NVIM && "nvim is not installed" }, () => {
  const g = gen("neovim"), p = palette(theme), want = groups(p, g.params!), got = nvim(theme);
  assert.equal(got.colors_name, p.id);
  assert.equal(got.background, "dark");
  assert.deepEqual([...got.names].sort(), Object.keys(want).sort());
  for (const [name, s] of Object.entries<Spec>(want)) {
    const h = got.gen[name];
    for (const k of ["fg", "bg", "sp"] as const) assert.equal(hexOf(h[k]), s[k] === "NONE" ? undefined : s[k], `${name}.${k}`);
    for (const k of ["bold", "italic", "underline", "undercurl"] as const) assert.equal(h[k], s[k], `${name}.${k}`);
  }
  assert.deepEqual(got.term, ansi(theme));
});

test("neovim: a file with a Lua error fails the check", { skip: !NVIM && "nvim is not installed" }, () => {
  assert.throws(() => nvim("machine", undefined, true));
});

// Parity with a hand-written theme module, kept outside this repository: POI_NVIM_REF=<path to the .lua file>.
const REF = process.env.POI_NVIM_REF;
for (const theme of THEMES) test(`neovim ${theme}: every group the reference file sets gets the same colours`, { skip: (!NVIM && "nvim is not installed") || (!REF && "POI_NVIM_REF is not set") }, () => {
  const got = nvim(theme, REF);
  assert.ok(got.ref_names.length > 100, "the reference set few groups");
  for (const name of got.ref_names) assert.deepEqual(got.gen_at_ref[name], got.ref[name], name);
  assert.deepEqual([...got.names].sort(), [...got.ref_names].sort());
});

// ---- Slack --------------------------------------------------------------------------------------------

test("slack: four colours in the form the custom theme box takes", () => {
  assert.equal(file("slack", "machine", "sidebar-theme.txt"), "#101010,#F2E02A,#5EC98B,#D63A30\n");
  for (const theme of THEMES) {
    const s = file("slack", theme, "sidebar-theme.txt"), p = palette(theme);
    assert.match(s, /^#[0-9A-F]{6}(,#[0-9A-F]{6}){3}\n$/);
    const [nav, selected, presence, badge] = s.trim().toLowerCase().split(",");
    assert.deepEqual([nav, selected, presence, badge], [p.panel, p.accent, p.green_b, p.red]);
    // Slack picks the text colours itself; what is set here are marks, which must stand out from the bar
    for (const [what, c] of [["selected", selected], ["presence", presence], ["badge", badge]]) reads(c, nav, `${theme} ${what}`, 3);
  }
});
