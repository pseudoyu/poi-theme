// The Plasma desktop theme (~/.local/share/plasma/desktoptheme/<id>): square frames drawn as raised panels
// with 1px lines, corner brackets on popups; everything it does not carry falls back to Breeze.
import { text, type Gen, type GenFile } from "../../core/port.ts";
import { jsonDumps, pyFloatValue } from "../../core/py.ts";
import type { Pal } from "../../core/tokens.ts";
import { colorScheme } from "../kde-colors/gen.ts";
import { bevel, hints, nine, ring, svgDoc, type Shape } from "./svg.ts";

const INK = 'class="ColorScheme-Text" fill="currentColor"';
const HL = 'class="ColorScheme-Highlight" fill="currentColor"';
const BG = 'class="ColorScheme-Background" fill="currentColor"';
const fill = (hex: string) => `fill="${hex}"`;

/** A frame in nine tiles (6px, 4px content margins), square, no shadow. popup: popups, notifications and
 *  tooltips, in the colour scheme's window colour with a black outline, a light top and left line and an L in
 *  each corner. panel: the panels, in the raised face colour; Plasma draws only the sides that do not touch
 *  the screen edge, each as a black line with a light one inside it. */
export function frameSvg(p: Pal, kind: "popup" | "panel"): string {
  const T = 6, C = 32, S = 2 * T + C, bv = bevel(p), K = fill(bv.lo);
  let shapes: Shape[];
  if (kind === "popup") {
    shapes = [[0, 0, S, S, BG], ...ring(0, 0, S, S, K, K), ...ring(1, 1, S - 2, S - 2, fill(bv.hi), K)];
    for (const [x, y] of [[0, 0], [S - T, 0], [0, S - 2], [S - T, S - 2]]) shapes.push([x, y, T, 2, INK]);  // the arms along the top and bottom
    for (const [x, y] of [[0, 0], [S - 2, 0], [0, S - T], [S - 2, S - T]]) shapes.push([x, y, 2, T, INK]);  // and down the sides
  } else {
    shapes = [[0, 0, S, S, fill(bv.face)], ...ring(0, 0, S, S, K, K), ...ring(1, 1, S - 2, S - 2, fill(bv.hi2), fill(bv.hi2))];
  }
  const parts = nine("", shapes, 0, 0, T, C);
  // The same nine tiles again as the mask KWin uses for the window shape.
  const mx = 60;
  for (const [tid, x, y, w, h] of [["topleft", 0, 0, T, T], ["top", T, 0, C, T], ["topright", T + C, 0, T, T],
    ["left", 0, T, T, C], ["center", T, T, C, C], ["right", T + C, T, T, C], ["bottomleft", 0, T + C, T, T],
    ["bottom", T, T + C, C, T], ["bottomright", T + C, T + C, T, T]] as [string, number, number, number, number][])
    parts.push(`<rect id="mask-${tid}" x="${mx + x}" y="${y}" width="${w}" height="${h}" fill="#000000"/>`);
  // Content margins, as in Breeze; thick-* is the panel's own.
  for (const [side, x, y] of [["top", 20, 50], ["bottom", 26, 50], ["left", 32, 50], ["right", 38, 50]] as [string, number, number][]) {
    parts.push(`<rect id="hint-${side}-margin" x="${x}" y="${y}" width="4" height="4" fill="#ff00ff"/>`);
    const [w, h] = side === "top" || side === "bottom" ? [4, 8] : [8, 4];
    parts.push(`<rect id="thick-hint-${side}-margin" x="${x + 40}" y="${y}" width="${w}" height="${h}" fill="#800080"/>`);
  }
  parts.push(`<rect id="thick-center" x="110" y="50" width="${C}" height="${C}" ${kind === "popup" ? BG : fill(bv.face)}/>`);
  parts.push('<rect id="hint-tile-center" x="0" y="50" width="5" height="5" fill="#ff6600"/>');
  return svgDoc(p, 157, 90, parts);
}

/** widgets/plasmoidheading: the title strip at the top of a popup and the strip at its bottom, in the raised
 *  face colour, cut off from the content by a black line. It stays inside the popup's frame, so the frame's
 *  corners show. */
export function headingSvg(p: Pal): string {
  const S = 44, bv = bevel(p), face = fill(bv.face), K = fill(bv.lo), hi2 = fill(bv.hi2);
  const parts = nine("header", [[0, 0, S, S, face], [0, 0, S, 1, hi2], [0, S - 1, S, 1, K]]);
  parts.push(...nine("footer", [[0, 0, S, S, face], [0, 0, S, 1, K], [0, 1, S, 1, hi2]], S + 10));
  parts.push(...hints("", 0, S + 10, 4, 4, 6, 6));
  return svgDoc(p, 2 * S + 10, S + 20, parts);
}

/** widgets/button: push and tool buttons as raised squares that sink when pressed; a tool button is flat
 *  until the pointer is on it. Hover and keyboard focus draw a 1px outline. */
export function buttonSvg(p: Pal): string {
  const S = 44, bv = bevel(p), K = fill(bv.lo);
  const up: Shape[] = [[0, 0, S, S, fill(bv.face)], ...ring(0, 0, S, S, fill(bv.hi), K)];
  const down: Shape[] = [[0, 0, S, S, fill(p.bg1)], ...ring(0, 0, S, S, K, fill(bv.hi2))];
  const over = ring(0, 0, S, S, fill(p.mute), fill(p.mute)), focus = ring(0, 0, S, S, HL, HL);
  const states: [string, Shape[]][] = [["normal", up], ["pressed", down], ["hover", over], ["focus", focus],
    ["shadow", []], ["toolbutton-hover", up], ["toolbutton-pressed", down], ["toolbutton-focus", focus],
    ["mask-normal", [[0, 0, S, S, K]]]];
  const parts: string[] = [];
  states.forEach(([name, shapes], i) => {
    parts.push(...nine(name, shapes, 0, i * (S + 6)));
    if (!name.startsWith("mask")) parts.push(...hints(name, S + 10, i * (S + 6), 6, 6, 6, 6));
  });
  return svgDoc(p, S + 30, states.length * (S + 6), parts);
}

/** widgets/lineedit: text fields (search in the launcher, passwords) sunk into the surface. */
export function lineeditSvg(p: Pal): string {
  const S = 44, bv = bevel(p);
  const states: [string, Shape[]][] = [["base", [[0, 0, S, S, fill(p.bg)], ...ring(0, 0, S, S, fill(bv.lo), fill(bv.hi2))]],
    ["hover", ring(0, 0, S, S, fill(p.mute), fill(p.mute))], ["focus", ring(0, 0, S, S, HL, HL)],
    ["focusframe", ring(0, 0, S, S, HL, HL)]];
  const parts = ['<rect id="hint-focus-over-base" x="0" y="-10" width="4" height="4" fill="#00ff00"/>'];
  states.forEach(([name, shapes], i) => parts.push(...nine(name, shapes, 0, i * (S + 6)), ...hints(name, S + 10, i * (S + 6), 6, 6, 6, 6)));
  return svgDoc(p, S + 30, states.length * (S + 6), parts);
}

/** widgets/viewitem: the rows and tiles of lists in popups. Square: the pointer's row gets a faint fill and a
 *  1px line, the selected one the accent at low strength, an accent outline and an L in each corner. */
export function viewitemSvg(p: Pal): string {
  const S = 44;
  const picked = (strength: number): Shape[] => {
    const shapes: Shape[] = [[0, 0, S, S, `${HL} fill-opacity="${strength}"`], ...ring(0, 0, S, S, HL, HL)];
    for (const [x, y] of [[0, 0], [S - 6, 0], [0, S - 2], [S - 6, S - 2]]) shapes.push([x, y, 6, 2, HL]);
    for (const [x, y] of [[0, 0], [S - 2, 0], [0, S - 6], [S - 2, S - 6]]) shapes.push([x, y, 2, 6, HL]);
    return shapes;
  };
  const states: [string, Shape[]][] = [["normal", []],
    ["hover", [[0, 0, S, S, INK + ' fill-opacity="0.06"'], ...ring(0, 0, S, S, fill(p.mute), fill(p.mute))]],
    ["selected", picked(0.14)], ["selected+hover", picked(0.22)]];
  const parts: string[] = [];
  states.forEach(([name, shapes], i) => parts.push(...nine(name, shapes, 0, i * (S + 6)), ...hints(name, S + 10, i * (S + 6), 4, 4, 6, 6)));
  return svgDoc(p, S + 30, states.length * (S + 6), parts);
}

interface Look { fill?: string; lamp?: string; brackets?: string; block?: string; well?: boolean; raised?: boolean }

/** widgets/tasks: how a task bar marks its apps. With classic windows, like an old task bar: a pinned app
 *  that is not running is flat, a running one is a raised button, the focused one is pressed into a well with
 *  accent corner brackets; under the pointer, brackets in the text colour. Otherwise like lamps on a panel: a
 *  small square lamp in the top-left corner when running, and the focused app a block filled with the accent.
 *  Tiles are 14px; the margin hints keep the icon at its full size. */
export function tasksSvg(p: Pal): string {
  const T = 14, C = 20, IN = 4, ARM = 7, BI = 2, S = 2 * T + C, bv = bevel(p);
  const TH = pyFloatValue(1.5), far = pyFloatValue(S - IN - 1.5);   // the brackets' lines are 1.5px
  const K = fill(bv.lo), parts: string[] = [];

  const frame = (prefix: string, oy: number, look: Look) => {
    const shapes: Shape[] = [];
    // buttons 2px in from the tile's edge, so neighbours keep a gap between them
    if (look.raised) shapes.push([2, 2, S - 4, S - 4, fill(bv.face)], ...ring(2, 2, S - 4, S - 4, K, K),
      ...ring(3, 3, S - 6, S - 6, fill(bv.hi), fill(p.bg1)));
    if (look.well) shapes.push([2, 2, S - 4, S - 4, fill(p.bg)], ...ring(2, 2, S - 4, S - 4, fill(bv.lo), fill(bv.hi2)),
      ...ring(3, 3, S - 6, S - 6, fill(p.bg1), fill(p.bg)));
    if (look.fill) shapes.push([0, 0, S, S, look.fill]);
    if (look.block) shapes.push([BI, BI, S - 2 * BI, S - 2 * BI, look.block]);
    if (look.brackets) for (const left of [true, false]) for (const top of [true, false]) {
      const [hx, vx] = left ? [IN, IN] : [S - IN - ARM, far];
      const [hy, vy] = top ? [IN, IN] : [far, S - IN - ARM];
      shapes.push([hx, hy, ARM, TH, look.brackets], [vx, vy, TH, ARM, look.brackets]);
    }
    if (look.lamp) shapes.push([2, 2, 4, 4, look.lamp]);
    parts.push(...nine(prefix, shapes, 0, oy, T, C));
    ["top", "bottom", "left", "right"].forEach((side, i) =>
      parts.push(`<rect id="${prefix}-hint-${side}-margin" x="${60 + i * 6}" y="${oy}" width="4" height="4" fill="#ff00ff"/>`));
  };

  const H = S + 6;
  const run = INK + ' opacity="0.8"', dim = INK + ' opacity="0.35"', over = INK + ' opacity="0.9"';
  // Plasma looks for "<state>-hover" first ("launcher-hover" for a pin), then "hover", then the state.
  let states: [string, Look][];
  if (p.classic) {
    const att = HL + ' opacity="0.2"';
    states = [["normal", { raised: true }],
      ["focus", { well: true, brackets: HL }],
      ["hover", { raised: true, brackets: over }],
      ["attention", { raised: true, fill: att }],
      ["minimized", { raised: true }],
      ["progress", { raised: true, fill: HL + ' opacity="0.25"' }],
      ["launcher-hover", { raised: true }],
      ["normal-hover", { raised: true, brackets: over }],
      ["focus-hover", { well: true, brackets: HL, fill: INK + ' opacity="0.06"' }],
      ["minimized-hover", { raised: true, brackets: over }],
      ["attention-hover", { raised: true, fill: att, brackets: HL }]];
  } else {
    const white = fill(p.on_accent);
    const focus: Look = p.key === "samaritan" ? { block: HL, lamp: white } : { well: true, lamp: HL, brackets: HL };
    const focusHover: Look = p.key === "samaritan" ? { block: HL, lamp: white, brackets: INK }
      : { well: true, lamp: HL, brackets: HL, fill: INK + ' opacity="0.06"' };
    states = [["normal", { lamp: run }],
      ["focus", focus],
      ["hover", { brackets: over }],
      ["attention", { fill: HL + ' opacity="0.16"', lamp: HL }],
      ["minimized", { lamp: dim }],
      ["progress", { fill: HL + ' opacity="0.25"' }],
      ["launcher-hover", { brackets: over }],
      ["normal-hover", { lamp: run, brackets: over }],
      ["focus-hover", focusHover],
      ["minimized-hover", { lamp: dim, brackets: over }],
      ["attention-hover", { fill: HL + ' opacity="0.16"', lamp: HL, brackets: HL }]];
  }
  states.forEach(([name, look], n) => frame(name, n * H, look));
  return svgDoc(p, 90, states.length * H, parts);
}

export const gen: Gen = {
  id: "kde-plasma-theme",
  files({ p }) {
    const out: GenFile[] = [text("metadata.json", jsonDumps({
      KPlugin: { Authors: [{ Name: "pseudoyu" }], Category: "",
        Description: `${p.title}: square frames drawn as raised panels, corner brackets on popups; everything else is Breeze`,
        EnabledByDefault: true, Id: p.id, License: "GPL-3.0+", Name: p.title, Version: "1.0.0" },
      "X-Plasma-API": "5.0" }, { indent: 4 }) + "\n")];
    out.push(text("plasmarc", "[Settings]\nFallbackTheme=default\n[ContrastEffect]\nenabled=false\n" +
      "[AdaptativeTransparency]\nenabled=false\n[BlurBehindEffect]\nenabled=false\n"));
    // Where the apps take the classic scheme, panels, popups and the launcher keep the dark one, which a
    // Plasma theme carries in its own colors file.
    if (p.classic) out.push(text("colors", colorScheme(p)));
    const popup = frameSvg(p, "popup"), panel = frameSvg(p, "panel");
    // Plasma looks in translucent/, solid/ or opaque/ first, depending on the compositor; all carry the same.
    for (const sub of ["", "translucent/", "solid/", "opaque/"])
      out.push(text(sub + "dialogs/background.svg", popup), text(sub + "widgets/tooltip.svg", popup),
        text(sub + "widgets/panel-background.svg", panel));
    out.push(text("widgets/tasks.svg", tasksSvg(p)), text("widgets/plasmoidheading.svg", headingSvg(p)),
      text("widgets/button.svg", buttonSvg(p)), text("widgets/lineedit.svg", lineeditSvg(p)),
      text("widgets/viewitem.svg", viewitemSvg(p)));
    return out;
  },
};
