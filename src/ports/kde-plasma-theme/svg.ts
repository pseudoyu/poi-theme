// The drawing helpers of the Plasma desktop theme: 1px bevel lines and frames cut into Plasma's nine tiles.
import { PyFloat, pyFloat } from "../../core/py.ts";
import { mix } from "../kde-colors/gen.ts";
import type { Pal } from "../../core/tokens.ts";

/** A plain number is written as an integer; a PyFloat the way a float is written (44.0, 1.5). */
export type Num = number | PyFloat;
/** x, y, width, height and the fill attributes of one rectangle. */
export type Shape = [Num, Num, Num, Num, string];

const val = (n: Num) => (typeof n === "number" ? n : n.value);
const isFloat = (n: Num) => typeof n !== "number";
const show = (x: number, float: boolean) => (float ? pyFloat(x) : String(x));

/** The 1px lines that make things look raised or sunken: hi lights the top and left of something raised,
 *  hi2 the bottom and right of something sunken, lo is the dark side; face is the raised surface. */
export function bevel(p: Pal) {
  return { hi: p.faint2, hi2: mix(p.surface2, p.faint, 0.5), lo: "#000000", face: p.surface2 };
}

/** Four 1px lines: top and left with the fill tl, bottom and right with br. */
export function ring(x: number, y: number, w: number, h: number, tl: string, br: string): Shape[] {
  return [[x, y, w, 1, tl], [x, y, 1, h, tl], [x, y + h - 1, w, 1, br], [x + w - 1, y, 1, h, br]];
}

/** The part of a shape's extent that falls inside a tile, as [start, length], or null when none does.
 *  On a tie the shape's own edge is kept, and with it whether it is written as a float. */
function span(origin: number, at: Num, len: Num, tile: number, size: number): [string, string] | null {
  const lo = origin + val(at), hi = origin + val(at) + val(len);
  const [a, af] = tile > lo ? [tile, false] : [lo, isFloat(at)];
  const [b, bf] = tile + size < hi ? [tile + size, false] : [hi, isFloat(at) || isFloat(len)];
  return b > a ? [show(a, af), show(b - a, af || bf)] : null;
}

/** A Plasma frame's nine tiles (<prefix>-topleft … <prefix>-center, or bare names without a prefix), cut
 *  from one drawing: the shapes lie over a square of 2T + C placed at ox, oy. */
export function nine(prefix: string, shapes: Shape[], ox = 0, oy = 0, T = 6, C = 32): string[] {
  const out: string[] = [];
  for (const [rn, ty, th] of [["top", oy, T], ["", oy + T, C], ["bottom", oy + T + C, T]] as [string, number, number][]) {
    for (const [cn, tx, tw] of [["left", ox, T], ["", ox + T, C], ["right", ox + T + C, T]] as [string, number, number][]) {
      let body = `<rect x="${tx}" y="${ty}" width="${tw}" height="${th}" fill="#000000" fill-opacity="0"/>`;
      for (const [x, y, w, h, attr] of shapes) {
        const sx = span(ox, x, w, tx, tw), sy = span(oy, y, h, ty, th);
        if (sx && sy) body += `<rect x="${sx[0]}" y="${sy[0]}" width="${sx[1]}" height="${sy[1]}" ${attr}/>`;
      }
      out.push(`<g id="${prefix ? prefix + "-" : ""}${rn + cn || "center"}">${body}</g>`);
    }
  }
  return out;
}

/** Content margins of a frame: Plasma reads each from the height (top, bottom) or width (left, right). */
export function hints(prefix: string, x: number, y: number, top: number, bottom: number, left: number, right: number): string[] {
  const pre = prefix ? prefix + "-" : "";
  return [`<rect id="${pre}hint-top-margin" x="${x}" y="${y}" width="2" height="${top}" fill="#ff00ff"/>`,
    `<rect id="${pre}hint-bottom-margin" x="${x + 4}" y="${y}" width="2" height="${bottom}" fill="#ff00ff"/>`,
    `<rect id="${pre}hint-left-margin" x="${x + 8}" y="${y}" width="${left}" height="2" fill="#ff00ff"/>`,
    `<rect id="${pre}hint-right-margin" x="${x + 8}" y="${y + 4}" width="${right}" height="2" fill="#ff00ff"/>`];
}

export function svgDoc(p: Pal, w: number, h: number, parts: string[]): string {
  const style = `.ColorScheme-Text{color:${p.ink};}.ColorScheme-Background{color:${p.panel};}` +
    `.ColorScheme-Highlight{color:${p.accent};}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">\n` +
    `<defs><style id="current-color-scheme" type="text/css">${style}</style></defs>\n` + parts.join("\n") + "\n</svg>\n";
}
