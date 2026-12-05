// KDE colour schemes (~/.local/share/color-schemes/<Scheme>.colors): what Qt and KDE apps draw with.
import { text, type Gen } from "../../core/port.ts";
import { rgb } from "../../core/color.ts";
import { pyRound } from "../../core/py.ts";
import type { Pal } from "../../core/tokens.ts";

type Rows = [string, string][];
type Group = [string, Rows];

/** A colour between a and b: t = 0 is a, t = 1 is b. */
export function mix(a: string, b: string, t: number): string {
  const ch = (i: number) => pyRound(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t);
  return "#" + [1, 3, 5].map((i) => ch(i).toString(16).padStart(2, "0")).join("");
}

/** The selection group: the accent with the palette's own text colours for it. */
function selection(p: Pal, alt: string, focus: string, hover: string): Rows {
  return [["BackgroundAlternate", alt], ["BackgroundNormal", p.accent], ["DecorationFocus", focus],
    ["DecorationHover", hover], ["ForegroundActive", p.on_accent], ["ForegroundInactive", p.sel_inactive],
    ["ForegroundLink", p.sel_link], ["ForegroundNegative", p.sel_neg], ["ForegroundNeutral", p.sel_neu],
    ["ForegroundNormal", p.on_accent], ["ForegroundPositive", p.sel_pos], ["ForegroundVisited", p.sel_vis]];
}

function darkGroups(p: Pal): Group[] {
  const grp = (bg: string, alt: string, fg: string): Rows => [["BackgroundAlternate", alt], ["BackgroundNormal", bg],
    ["DecorationFocus", p.accent], ["DecorationHover", p.hover], ["ForegroundActive", p.accent],
    ["ForegroundInactive", p.mute], ["ForegroundLink", p.blue_b], ["ForegroundNegative", p.red_b],
    ["ForegroundNeutral", p.warn], ["ForegroundNormal", fg], ["ForegroundPositive", p.green_b],
    ["ForegroundVisited", p.magenta_b]];
  return [
    ["Colors:Button", grp(p.surface2, p.surface3, p.ink)],
    ["Colors:Complementary", grp(p.bg, p.panel, p.ink)],
    ["Colors:Header", grp(p.bg, p.panel, p.ink)],
    ["Colors:Header][Inactive", grp(p.panel, p.surface, p.ink2)],
    ["Colors:Selection", selection(p, p.accent_dim, p.accent, p.hover)],
    ["Colors:Tooltip", grp(p.surface, p.panel, p.ink)],
    ["Colors:View", grp(p.bg, p.bg1, p.ink)],
    ["Colors:Window", grp(p.panel, p.surface, p.ink)],
  ];
}

function scheme(p: Pal, effects: string[], groups: Group[], contrast: number, wm: Rows): string {
  const out = [...effects];
  for (const [name, rows] of groups) out.push(`[${name}]`, ...rows.map(([k, v]) => `${k}=${rgb(v)}`), "");
  out.push("[General]", `ColorScheme=${p.scheme}`, `Name=${p.title}`, "shadeSortColumn=true", "",
    "[KDE]", `contrast=${contrast}`, "", "[WM]", ...wm.map(([k, v]) => `${k}=${rgb(v)}`), "");
  return out.join("\n");
}

/** The dark scheme: every surface from the palette's own dark steps. */
export function colorScheme(p: Pal): string {
  return scheme(p, ["[ColorEffects:Disabled]", "Color=56,56,56", "ColorAmount=0", "ColorEffect=0",
    "ContrastAmount=0.65", "ContrastEffect=1", "IntensityAmount=0.1", "IntensityEffect=2", "",
    "[ColorEffects:Inactive]", "ChangeSelectionColor=true", "Color=112,111,110", "ColorAmount=0.025",
    "ColorEffect=2", "ContrastAmount=0.1", "ContrastEffect=2", "Enable=false", "IntensityAmount=0",
    "IntensityEffect=0", ""], darkGroups(p), 2,
  [["activeBackground", p.bg], ["activeBlend", p.ink], ["activeForeground", p.ink],
    ["inactiveBackground", p.panel], ["inactiveBlend", p.mute], ["inactiveForeground", p.mute]]);
}

/** The apps' scheme where the palette has classic windows: beige windows and buttons, light fields and lists,
 *  the accent selection, dark links that read on the light fields, a dark title strip with accent text.
 *  Complementary (the lock screen and other dark areas) keeps the dark scheme. */
export function classicScheme(p: Pal): string {
  const c = p.classic;
  const grp = (bg: string, alt: string, fg: string): Rows => [["BackgroundAlternate", alt], ["BackgroundNormal", bg],
    ["DecorationFocus", c.title], ["DecorationHover", c.hover], ["ForegroundActive", c.link],
    ["ForegroundInactive", c.tx2], ["ForegroundLink", c.link], ["ForegroundNegative", c.neg],
    ["ForegroundNeutral", c.neu], ["ForegroundNormal", fg], ["ForegroundPositive", c.pos],
    ["ForegroundVisited", c.visited]];
  const dark = Object.fromEntries(darkGroups(p));
  return scheme(p, ["[ColorEffects:Disabled]", "Color=56,56,56", "ColorAmount=0", "ColorEffect=0",
    "ContrastAmount=0.55", "ContrastEffect=1", "IntensityAmount=0", "IntensityEffect=0", "",
    "[ColorEffects:Inactive]", "ChangeSelectionColor=false", "Enable=false", ""], [
    ["Colors:Button", grp(c.face, c.face2, c.tx)],
    ["Colors:Complementary", dark["Colors:Complementary"]],
    ["Colors:Header", grp(c.face, c.face2, c.tx)],
    ["Colors:Header][Inactive", grp(c.face, c.face2, c.tx2)],
    ["Colors:Selection", selection(p, mix(p.accent, c.face, 0.5), c.title, c.hover)],
    ["Colors:Tooltip", grp(c.field, c.face, c.tx)],
    ["Colors:View", grp(c.field, c.field2, c.tx)],
    ["Colors:Window", grp(c.face, c.face2, c.tx)],
  ], 4, [["activeBackground", c.title], ["activeBlend", c.title_tx], ["activeForeground", c.title_tx],
    ["inactiveBackground", c.title_off], ["inactiveBlend", c.title_off_tx], ["inactiveForeground", c.title_off_tx]]);
}

export const gen: Gen = {
  id: "kde-colors",
  files: ({ p }) => [text(`${p.scheme}.colors`, p.classic ? classicScheme(p) : colorScheme(p))],
};
