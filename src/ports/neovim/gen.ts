// Neovim: a self-contained colorscheme, colors/<id>.lua. Copy it to ~/.config/nvim/colors/ and run
// `:colorscheme <id>`. Normal has no background, so the terminal's own (and its translucency) shows through.
import { text, type Gen } from "../../core/port.ts";
import { ansi, type Pal } from "../../core/tokens.ts";

export interface Spec { fg?: string; bg?: string; sp?: string; bold?: true; italic?: true; underline?: true; undercurl?: true }

/** Every highlight group the colorscheme sets. diffAdd and diffDelete are the two backgrounds the palette
 *  has no colour for. */
export function groups(p: Pal, params: Record<string, any>): Record<string, Spec> {
  const none = "NONE";
  const panel = p.panel, surface = p.surface2, surface2 = p.surface3, selection = p.accent_dim;
  const fg = p.fg, bright = p.ink, dim = p.ink2, muted = p.mute, comment = p.comment;
  const accent = p.accent, accentFg = p.on_accent, orange = p.special, yellowB = p.warn;
  const kw = p.keyword; // the words that steer control flow
  return {
    // Editor
    Normal: { fg, bg: none },
    NormalNC: { fg, bg: none },
    NormalFloat: { fg, bg: panel },
    FloatBorder: { fg: surface2, bg: panel },
    FloatTitle: { fg: accent, bg: panel, bold: true },
    Cursor: { fg: panel, bg: accent },
    CursorLine: { bg: surface },
    CursorLineNr: { fg: accent, bold: true },
    LineNr: { fg: comment },
    SignColumn: { bg: none },
    FoldColumn: { fg: comment, bg: none },
    Folded: { fg: muted, bg: surface },
    ColorColumn: { bg: surface },
    VertSplit: { fg: surface2 },
    WinSeparator: { fg: surface2 },
    EndOfBuffer: { fg: panel },
    NonText: { fg: surface2 },
    Whitespace: { fg: surface2 },
    Visual: { bg: selection },
    Search: { fg: panel, bg: yellowB },
    IncSearch: { fg: accentFg, bg: accent },
    CurSearch: { fg: accentFg, bg: accent },
    Substitute: { fg: accentFg, bg: p.red },
    MatchParen: { fg: accent, bold: true, underline: true },
    Pmenu: { fg, bg: panel },
    PmenuSel: { fg: accentFg, bg: accent, bold: true },
    PmenuSbar: { bg: surface },
    PmenuThumb: { bg: surface2 },
    StatusLine: { fg: dim, bg: panel },
    StatusLineNC: { fg: comment, bg: panel },
    TabLine: { fg: dim, bg: surface },
    TabLineFill: { bg: none },
    TabLineSel: { fg: accentFg, bg: accent, bold: true },
    Title: { fg: accent, bold: true },
    Directory: { fg: p.blue_b },
    ErrorMsg: { fg: p.red_b },
    WarningMsg: { fg: accent, bold: true },
    MoreMsg: { fg: p.green_b },
    ModeMsg: { fg: bright, bold: true },
    Question: { fg: p.cyan_b },
    WildMenu: { fg: accentFg, bg: accent },
    SpellBad: { sp: p.red_b, undercurl: true },
    SpellCap: { sp: yellowB, undercurl: true },
    Bold: { bold: true },
    Italic: { italic: true },
    Underlined: { underline: true },
    // Syntax: mostly grey and white, the keyword colour for the words that steer control flow
    Comment: { fg: comment },
    Constant: { fg: yellowB },
    String: { fg: p.green_b },
    Character: { fg: p.green_b },
    Number: { fg: yellowB },
    Boolean: { fg: yellowB },
    Float: { fg: yellowB },
    Identifier: { fg },
    Function: { fg: p.blue_b },
    Statement: { fg: kw },
    Keyword: { fg: kw },
    Conditional: { fg: kw },
    Repeat: { fg: kw },
    Exception: { fg: kw },
    Operator: { fg: dim },
    PreProc: { fg: p.magenta_b },
    Include: { fg: kw },
    Type: { fg: p.cyan_b },
    StorageClass: { fg: kw },
    Structure: { fg: p.cyan_b },
    Special: { fg: orange },
    SpecialChar: { fg: orange },
    Delimiter: { fg: muted },
    Tag: { fg: kw },
    Todo: { fg: accentFg, bg: accent, bold: true },
    Error: { fg: p.red_b },
    // Treesitter
    "@variable": { fg },
    "@variable.builtin": { fg: p.magenta_b },
    "@variable.parameter": { fg: dim },
    "@variable.member": { fg },
    "@property": { fg },
    "@function.builtin": { fg: p.cyan_b },
    "@constructor": { fg: p.cyan_b },
    "@keyword.return": { fg: kw, bold: true },
    "@punctuation.bracket": { fg: muted },
    "@punctuation.delimiter": { fg: muted },
    "@tag": { fg: kw },
    "@tag.attribute": { fg: yellowB },
    "@tag.delimiter": { fg: muted },
    "@markup.heading": { fg: accent, bold: true },
    "@markup.link": { fg: p.blue_b, underline: true },
    "@markup.raw": { fg: p.green_b },
    "@markup.list": { fg: accent },
    // Diagnostics
    DiagnosticError: { fg: p.red_b },
    DiagnosticWarn: { fg: yellowB },
    DiagnosticInfo: { fg: p.blue_b },
    DiagnosticHint: { fg: p.cyan_b },
    DiagnosticOk: { fg: p.green_b },
    DiagnosticUnderlineError: { sp: p.red_b, underline: true },
    DiagnosticUnderlineWarn: { sp: yellowB, underline: true },
    DiagnosticUnderlineInfo: { sp: p.blue_b, underline: true },
    DiagnosticUnderlineHint: { sp: p.cyan_b, underline: true },
    LspInlayHint: { fg: comment, bg: surface },
    LspReferenceText: { bg: surface2 },
    LspReferenceRead: { bg: surface2 },
    LspReferenceWrite: { bg: surface2 },
    // Git and diffs
    DiffAdd: { bg: params.diffAdd },
    DiffChange: { bg: surface },
    DiffDelete: { fg: p.red, bg: params.diffDelete },
    DiffText: { bg: surface2 },
    Added: { fg: p.green_b },
    Changed: { fg: yellowB },
    Removed: { fg: p.red_b },
    GitSignsAdd: { fg: p.green },
    GitSignsChange: { fg: p.yellow },
    GitSignsDelete: { fg: p.red },
    MiniDiffSignAdd: { fg: p.green },
    MiniDiffSignChange: { fg: p.yellow },
    MiniDiffSignDelete: { fg: p.red },
    // Plugins
    SnacksIndent: { fg: surface },
    SnacksIndentScope: { fg: surface2 },
    SnacksPickerMatch: { fg: accent, bold: true },
    SnacksPickerDir: { fg: muted },
    BlinkCmpMenuSelection: { fg: accentFg, bg: accent },
    BlinkCmpLabelMatch: { fg: accent, bold: true },
    BlinkCmpDoc: { fg, bg: panel },
    BlinkCmpDocBorder: { fg: surface2, bg: panel },
    InclineNormal: { fg: bright, bg: surface },
    InclineNormalNC: { fg: muted, bg: panel },
    OilDir: { fg: p.blue_b },
  };
}

const KEYS = ["fg", "bg", "sp", "bold", "italic", "underline", "undercurl"] as const;
const luaKey = (name: string) => (/^[A-Za-z_]\w*$/.test(name) ? name : `["${name}"]`);
const luaSpec = (s: Spec) =>
  "{ " + KEYS.filter((k) => s[k] !== undefined).map((k) => `${k} = ${s[k] === true ? "true" : `"${s[k]}"`}`).join(", ") + " }";

function colorscheme(p: Pal, params: Record<string, any>): string {
  return `-- POI ${p.title}: ${p.about}
-- Generated by poi-theme from tokens/${p.key}.json. Put it in ~/.config/nvim/colors/, then: colorscheme ${p.id}
-- Normal has no background: the terminal's own shows through.
vim.cmd("hi clear")
vim.o.background = "dark"
vim.g.colors_name = "${p.id}"

local groups = {
${Object.entries(groups(p, params)).map(([name, s]) => `  ${luaKey(name)} = ${luaSpec(s)},\n`).join("")}}
for name, spec in pairs(groups) do
  vim.api.nvim_set_hl(0, name, spec)
end

-- Terminal buffers take the terminal theme's 16 colours.
local term = {
${ansi(p.key).map((c) => `  "${c}",\n`).join("")}}
for i, v in ipairs(term) do
  vim.g["terminal_color_" .. (i - 1)] = v
end
`;
}

export const gen: Gen = {
  id: "neovim",
  // diffAdd, diffDelete: the backgrounds of added and deleted lines in a diff, which the palette has no colour for
  params: { diffAdd: "#16301c", diffDelete: "#331014" },
  files({ p, params }) {
    return [text(`colors/${p.id}.lua`, colorscheme(p, params))];
  },
};
