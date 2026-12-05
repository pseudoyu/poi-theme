// The window frame, as a KWin Aurorae theme, drawn as a raised panel the way old desktops did, with 1px lines
// only: an outline, a light line along the top and left and a dark one along the bottom and right, 1px of the
// frame's face, then the window's content set in a well (dark line top and left, light line bottom and right).
// The title strip sits in the face; its buttons are raised squares that go down when pressed. The focused
// window carries corner marks in the accent, drawn in the 6px padding around the window (KWin paints that area
// the way it paints shadows). The corner tiles are 20px wide so a mark's 14px arms fit; the part of a tile that
// lies over the window itself is never shown, and nothing is drawn there.
// A palette with a "classic" group gets the beige frame: a 24px black strip with accent text on the focused
// window and a grey-brown one on the others, beige buttons with dark glyphs. Without it the frame is dark with
// a 22px strip; in samaritan the focused window's strip is light with dark text.
import { text, type Gen, type GenFile } from "../../core/port.ts";
import { rgb } from "../../core/color.ts";
import { pyRound } from "../../core/py.ts";
import type { Pal } from "../../core/tokens.ts";

type Shape = [x: number, y: number, w: number, h: number, fill: string];
/** A button's lines: its face, the top and left line, the bottom and right one, a second line inside either,
 *  and how far the glyph moves when it is down. */
interface Bevel { face: string; tl: string; br: string; tl2?: string; br2?: string; dx?: number }
type State = [id: string, glyph: string, bevel: Bevel];
type Glyphs = Record<string, (c: string) => string>;
/** One window state's frame: the lines inside the outline, the corner marks ("" for none) and the strip. */
interface Frame { prefix: string; hi: string; lo: string; mark: string; strip: string }

const PAD = 6, CW = 20, BH = 20, M = 32, ARM = 14, B = 4;
// black and white as the drawing's own constants: the outline of the dark frame and a light button's top edge
const BLACK = "#000000", WHITE = "#ffffff";

const r = (x: number, y: number, w: number, h: number, c: string) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;

/** Four 1px lines: top and left in tl, bottom and right in br. */
const ring = (x: number, y: number, w: number, h: number, tl: string, br: string): Shape[] =>
  [[x, y, w, 1, tl], [x, y, 1, h, tl], [x, y + h - 1, w, 1, br], [x + w - 1, y, 1, h, br]];

/** The colour t of the way from a to b, each channel rounded the way Python rounds (halves to even). */
export function mix(a: string, b: string, t: number): string {
  return "#" + [1, 3, 5].map((i) => pyRound(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
    .toString(16).padStart(2, "0")).join("");
}

/** The light line at the bottom and right of something sunken, on the dark frame. */
const hi2 = (p: Pal) => mix(p.surface2, p.faint, 0.5);

/** decoration.svg: the nine tiles of the focused and the unfocused frame, and the strip of a maximized window. */
function decoration(TH: number, K: string, face: string, well: [string, string], frames: [Frame, Frame]): string {
  const T = TH + 6;   // the top edge: outline, light line, 1px of face, the strip, 2px of face, the well's line
  const W = 2 * CW + M, H = PAD + T + M + BH;

  function frame({ prefix, hi, lo, mark, strip }: Frame, ox: number): string[] {
    const x1 = ox + CW, x2 = ox + CW + M, y1 = PAD + T, y2 = PAD + T + M;
    const fl = ox + PAD, ft = PAD, w = W - 2 * PAD, h = H - 2 * PAD;   // the window's own outer edge
    const shapes: Shape[] = [...ring(fl, ft, w, h, K, K), ...ring(fl + 1, ft + 1, w - 2, h - 2, hi, lo),
      [fl + 2, ft + 2, w - 4, T - 3, face], [fl + 2, ft + T - 1, 1, h - T - 1, face],
      [fl + w - 3, ft + T - 1, 1, h - T - 1, face], [fl + 2, ft + h - 3, w - 4, 1, face],
      [fl + 3, ft + 3, w - 6, TH, strip],
      ...ring(fl + 3, ft + T - 1, w - 6, h - T - 2, well[0], well[1])];
    const o: string[] = [];

    function tile(tid: string, tx: number, ty: number, tw: number, th: number, extra = "") {
      let body = "";
      for (const [x, y, sw, sh, c] of shapes) {   // each shape, cut to this tile
        const xa = Math.max(x, tx), ya = Math.max(y, ty), xb = Math.min(x + sw, tx + tw), yb = Math.min(y + sh, ty + th);
        if (xb > xa && yb > ya) body += r(xa, ya, xb - xa, yb - ya, c);
      }
      o.push(`<g id="${prefix}-${tid}"><rect x="${tx}" y="${ty}" width="${tw}" height="${th}" fill="#000000" `
        + `fill-opacity="0"/>${body}${extra}</g>`);
    }

    function L(left: boolean, top: boolean): string {
      if (!mark) return "";
      const [hx, vx] = left ? [ox + 1, ox + 1] : [ox + W - 1 - ARM, ox + W - 3];
      const [hy, vy] = top ? [1, 1] : [H - 3, H - 1 - ARM];
      return r(hx, hy, ARM, 2, mark) + r(vx, vy, 2, ARM, mark);
    }

    tile("topleft", ox, 0, CW, y1, L(true, true));
    tile("top", x1, 0, M, y1);
    tile("topright", x2, 0, CW, y1, L(false, true));
    tile("left", ox, y1, CW, M);
    tile("center", x1, y1, M, M);
    tile("right", x2, y1, CW, M);
    tile("bottomleft", ox, y2, CW, BH, L(true, false));
    tile("bottom", x1, y2, M, BH);
    tile("bottomright", x2, y2, CW, BH, L(false, false));
    return o;
  }

  const parts = [...frame(frames[0], 0), ...frame(frames[1], W + 10)];
  // Maximized: only the strip, no frame and no marks. KWin draws just the centre tile.
  frames.forEach(({ strip }, i) => {
    const x = i * (M + 10), y = H + 10;
    parts.push(`<g id="decoration-maximized${i ? "-inactive" : ""}-center">${r(x, y, M, TH, strip)}${r(x, y + TH - 1, M, 1, K)}</g>`);
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${2 * W + 10}" height="${H + 10 + TH}" `
    + `viewBox="0 0 ${2 * W + 10} ${H + 10 + TH}">\n` + parts.join("\n") + "\n</svg>\n";
}

/** One file per button, one drawing per state, 24px apart. Pressed, the edges swap and the glyph moves 1px. */
function buttons(dir: string, BW: number, BHt: number, glyphs: Glyphs, states: State[]): GenFile[] {
  return Object.entries(glyphs).map(([name, glyph]) => {
    const o = states.map(([state, c, b], i) => {
      const dx = b.dx ?? 0;
      let body = r(0, 0, BW, BHt, b.face) + r(0, 0, BW, 1, b.tl) + r(0, 0, 1, BHt, b.tl)
        + r(0, BHt - 1, BW, 1, b.br) + r(BW - 1, 0, 1, BHt, b.br);
      if (b.br2) body += r(1, BHt - 2, BW - 2, 1, b.br2) + r(BW - 2, 1, 1, BHt - 2, b.br2);
      if (b.tl2) body += r(1, 1, BW - 2, 1, b.tl2) + r(1, 1, 1, BHt - 2, b.tl2);
      return `<g id="${state}-center" transform="translate(${i * 24} 0)">${body}`
        + `<g transform="translate(${dx} ${dx})">${glyph(c)}</g></g>`;
    });
    return text(`${dir}/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" width="${states.length * 24}" height="${BHt}" `
      + `viewBox="0 0 ${states.length * 24} ${BHt}">\n` + o.join("\n") + "\n</svg>\n");
  });
}

const metadata = (p: Pal) => `[Desktop Entry]
Name=${p.title}
X-KDE-PluginInfo-Author=pseudoyu
X-KDE-PluginInfo-EnabledByDefault=true
X-KDE-PluginInfo-License=GPL-3.0+
X-KDE-PluginInfo-Name=${p.id}
X-KDE-PluginInfo-Version=1.0.0
`;

interface Rc { what: string; active: string; inactive: string; TH: number; BW: number; BHt: number; spacing: number; spacer: number }

const rc = (p: Pal, v: Rc) => `# POI ${p.title}: the window frame${v.what}. Generated by poi-theme; the sizes go with decoration.svg.
[General]
ActiveTextColor=${rgb(v.active)}
InactiveTextColor=${rgb(v.inactive)}
Animation=0
LeftButtons=
RightButtons=IAX
Shadow=false
TitleAlignment=Left
TitleVerticalAlignment=Center
UseTextShadow=false

[Layout]
BorderBottom=${B}
BorderLeft=${B}
BorderRight=${B}
ButtonHeight=${v.BHt}
ButtonWidth=${v.BW}
ButtonMarginTop=1
ButtonSpacing=${v.spacing}
ExplicitButtonSpacer=${v.spacer}
PaddingBottom=${PAD}
PaddingLeft=${PAD}
PaddingRight=${PAD}
PaddingTop=${PAD}
TitleBorderLeft=0
TitleBorderRight=8
TitleEdgeTop=5
TitleEdgeBottom=5
TitleEdgeLeft=11
TitleEdgeRight=6
TitleEdgeTopMaximized=2
TitleEdgeBottomMaximized=2
TitleEdgeLeftMaximized=8
TitleEdgeRightMaximized=5
TitleHeight=${v.TH - 4}
`;

/** The dark frame: a 22px strip, raised 19x16 buttons. */
function dark(p: Pal): GenFile[] {
  const TH = 22, BW = 19, BHt = 16, K = BLACK, face = p.surface2;
  const light: string = p.key === "samaritan" ? p.ink : "";   // the focused window's strip, when it is not the dark one
  const glyphs: Glyphs = {
    minimize: (c) => `<rect x="5" y="10" width="9" height="2" fill="${c}"/>`,
    maximize: (c) => `<rect x="5.5" y="4.5" width="8" height="7" fill="none" stroke="${c}" stroke-width="1"/>`
      + `<rect x="5" y="4" width="9" height="2" fill="${c}"/>`,
    restore: (c) => `<rect x="5.5" y="6.5" width="6" height="5" fill="none" stroke="${c}" stroke-width="1"/>`
      + `<rect x="5" y="6" width="7" height="2" fill="${c}"/>`
      + `<path d="M8 4.5h6v5.5h-2" fill="none" stroke="${c}" stroke-width="1"/>`,
    close: (c) => `<path d="M6 4.5l7 7M13 4.5l-7 7" fill="none" stroke="${c}" stroke-width="1.5"/>`,
  };
  const up: Bevel = { face, tl: p.faint2, br: K };                    // on a dark strip
  const down: Bevel = { face: p.bg1, tl: K, br: hi2(p), dx: 1 };
  let on: State[];
  if (light) {   // the focused window's strip is light: light buttons, dark glyphs, the accent when pressed
    const onUp: Bevel = { face: mix(light, K, 0.14), tl: WHITE, br: p.faint2 };
    on = [["active", p.bg, onUp], ["hover", p.accent, onUp],
      ["pressed", p.on_accent, { face: p.accent, tl: p.accent_dim, br: p.accent_hi, dx: 1 }],
      ["deactivated", p.mute, onUp]];
  } else {
    on = [["active", p.ink, up], ["hover", p.accent, up], ["pressed", p.accent, down], ["deactivated", p.faint2, up]];
  }
  const states: State[] = [...on, ["inactive", p.mute, { ...up, tl: p.faint }], ["hover-inactive", p.accent, up],
    ["pressed-inactive", p.accent, down]];
  return [
    text(`${p.id}/decoration.svg`, decoration(TH, K, face, [K, hi2(p)], [
      { prefix: "decoration", hi: p.mute, lo: K, mark: p.accent, strip: light || p.surface3 },
      { prefix: "decoration-inactive", hi: p.faint2, lo: K, mark: "", strip: p.panel }])),
    ...buttons(p.id, BW, BHt, glyphs, states),
    text(`${p.id}/metadata.desktop`, metadata(p)),
    text(`${p.id}/${p.id}rc`, rc(p, { what: "", active: light ? p.bg : p.ink, inactive: p.mute, TH, BW, BHt, spacing: 3, spacer: 8 })),
  ];
}

/** The beige frame: a 24px strip, raised 20x18 buttons with a second line inside. */
function classic(p: Pal): GenFile[] {
  const c = p.classic, TH = 24, BW = 20, BHt = 18, K: string = c.k, face: string = c.face;
  const glyphs: Glyphs = {
    minimize: (g) => `<rect x="5" y="11" width="9" height="2" fill="${g}"/>`,
    maximize: (g) => `<rect x="5.5" y="4.5" width="9" height="8" fill="none" stroke="${g}" stroke-width="1"/>`
      + `<rect x="5" y="4" width="10" height="2" fill="${g}"/>`,
    restore: (g) => `<rect x="5.5" y="7.5" width="6" height="5" fill="none" stroke="${g}" stroke-width="1"/>`
      + `<rect x="5" y="7" width="7" height="2" fill="${g}"/>`
      + `<path d="M8 5.5h6v5h-2" fill="none" stroke="${g}" stroke-width="1"/>`
      + `<rect x="8" y="4" width="7" height="2" fill="${g}"/>`,
    close: (g) => `<path d="M6 5l7.5 7.5M13.5 5L6 12.5" fill="none" stroke="${g}" stroke-width="1.8"/>`,
  };
  const up: Bevel = { face, tl: c.hi, br: K, br2: c.lo };
  const over: Bevel = { face: c.hi, tl: WHITE, br: K, br2: c.lo };
  const down: Bevel = { face: c.face2, tl: K, br: c.hi, tl2: c.lo, dx: 1 };
  const states: State[] = [["active", c.tx, up], ["hover", c.tx, over], ["pressed", c.tx, down],
    ["deactivated", c.lo, up], ["inactive", c.tx2, up], ["hover-inactive", c.tx, over], ["pressed-inactive", c.tx, down]];
  return [
    text(`${p.id}/decoration.svg`, decoration(TH, K, face, [c.lo, c.hi], [
      { prefix: "decoration", hi: c.hi, lo: c.lo, mark: p.accent, strip: c.title },
      { prefix: "decoration-inactive", hi: c.hi, lo: c.lo, mark: "", strip: c.title_off }])),
    ...buttons(p.id, BW, BHt, glyphs, states),
    text(`${p.id}/metadata.desktop`, metadata(p)),
    text(`${p.id}/${p.id}rc`, rc(p, { what: " (beige, classic)", active: c.title_tx, inactive: c.title_off_tx, TH, BW, BHt, spacing: 2, spacer: 6 })),
  ];
}

export const gen: Gen = {
  id: "kde-aurorae",
  // one folder named after the theme, to put in ~/.local/share/aurorae/themes
  files: ({ p }) => (p.classic ? classic(p) : dark(p)),
};
