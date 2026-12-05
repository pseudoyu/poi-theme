// The colour icons' drawings, in the manner of GNOME 2's Tango icons: gradient fills, a 1px dark outline that
// stays 1px at every size (vector-effect), a light inner edge. Drawn on a 48 grid.
// A colour the theme's palette holds is read from it (Icon.c); a colour that is only the drawing's own
// (a folder's manila, a leaf's green) is written here.
import type { Pal } from "../../core/tokens.ts";
import { pyFixed, pyFloat } from "../../core/py.ts";

/** The palette's colours these drawings share with the rest of the theme. */
function tones(p: Pal) {
  const c = p.classic;
  return {
    k: c.k, lo: c.lo, tx2: c.tx2, face: c.face, face2: c.face2, neg: c.neg,
    title: c.title, titleTx: c.title_tx, titleOff: c.title_off, titleOffTx: c.title_off_tx,
    accent: p.accent, red: p.red, greenB: p.green_b, bg: p.bg, ink: p.ink, surface2: p.surface2,
    mute: p.mute, comment: p.comment, screen: p.term_bg, screenTx: p.term_fg,
  };
}

/** One icon's gradients: lg and rg add a gradient to <defs> and return its url(). */
export class Icon {
  defs: string[] = [];
  c: ReturnType<typeof tones>;
  constructor(p: Pal) { this.c = tones(p); }

  lg(a: string, b: string, h = false): string {
    const gid = `g${this.defs.length}`;
    this.defs.push(`<linearGradient id="${gid}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}">` +
      `<stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`);
    return `url(#${gid})`;
  }

  rg(a: string, b: string): string {
    const gid = `g${this.defs.length}`;
    this.defs.push(`<radialGradient id="${gid}" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="${a}"/>` +
      `<stop offset="1" stop-color="${b}"/></radialGradient>`);
    return `url(#${gid})`;
  }
}

export type Draw = (i: Icon) => string;

/** Python's "{x:g}" for the sizes used here: six significant digits, no trailing zeros. */
const g = (x: number) => String(Number(x.toPrecision(6)));

/** Outlines without class="s" keep 1px at any size. */
export function thin(body: string): string {
  return body.replace(/<(path|rect|circle|ellipse)(?![^>]*class="s")/g, '<$1 vector-effect="non-scaling-stroke"');
}

const LIGHT = "#efeae0", DARK = "#1b1915", GREY = "#6e6a62";

/** A pictogram drawn twice, dark and wide under light and narrow, so it reads on any panel.
 *  Without a width it is 5, written "5.0" as the files in use have it. */
function od(d: string, w?: number, light = LIGHT, dark = DARK): string {
  return `<path class="s" d="${d}" fill="none" stroke="${dark}" stroke-width="${w === undefined ? "5.0" : w}" stroke-linecap="round" ` +
    `stroke-linejoin="round"/><path class="s" d="${d}" fill="none" stroke="${light}" ` +
    `stroke-width="${g((w ?? 5) - 2.4)}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

/** An emblem on a folder. */
function em(d: string, fill = false): string {
  return `<path class="s" d="${d}" fill="${fill ? "#5c4714" : "none"}" stroke="#5c4714" stroke-width="2.6" ` +
    'stroke-linecap="round" stroke-linejoin="round"/>';
}

const slash = (i: Icon) => od("M10 10l28 28", 5, i.c.red);

export function folder(i: Icon, mark = "", open = false): string {
  const b = i.lg("#d6bb62", "#a88a32"), f = i.lg("#f3e1a0", "#d2b25a");
  const front = open
    ? `<path d="M8.5 20.5h38l-5 20h-36z" fill="${f}" stroke="#6e5818"/><path d="M9.8 22.5h34.5" ` +
      'stroke="#fff8d8" stroke-opacity=".85"/>'
    : `<path d="M3.5 18.5h41l-2.5 22h-36z" fill="${f}" stroke="#6e5818"/><path d="M5.2 20.5h37.6" ` +
      'stroke="#fff8d8" stroke-opacity=".85"/>';
  return `<path d="M5.5 10.5h13l3 3.5h21v26h-37z" fill="${b}" stroke="#6e5818"/>` + front + mark;
}

export function paper(i: Icon, inner = ""): string {
  const pp = i.lg("#ffffff", "#e1d9c6");
  return `<path d="M10.5 4.5h19l8 8v31h-27z" fill="${pp}" stroke="#6e6450"/>` +
    '<path d="M29.5 4.5v8h8" fill="#efe8d8" stroke="#6e6450"/>' + inner;
}

export function screenbox(i: Icon, inner = ""): string {
  const b = i.lg("#e2dccd", "#a59d8a"), s = i.lg("#1f3a73", "#0a1633");
  return `<rect x="4.5" y="6.5" width="39" height="30" rx="2" fill="${b}" stroke="${i.c.k}"/>` +
    `<rect x="8.5" y="10.5" width="31" height="22" fill="${s}" stroke="#2a2620"/>` +
    '<path d="M5.5 7.5h37" stroke="#fff" stroke-opacity=".6"/>' +
    `<path d="M17 36.5h14l2 5h-18z" fill="#bdb5a2" stroke="${i.c.k}"/>` + inner;
}

export function keycap(i: Icon, label: string, size: number): string {
  const b = i.lg("#fbf8f0", "#c9bfa8");
  return `<rect x="5" y="6" width="38" height="36" rx="4" fill="${b}" stroke="${DARK}" stroke-width="1.6"/>` +
    `<path d="M8 9h32" stroke="#fff"/><text x="24" y="${g(24 + size * 0.38)}" text-anchor="middle" ` +
    `font-size="${size}" font-weight="600" fill="${DARK}" ` +
    `font-family="Noto Sans CJK SC, IBM Plex Sans, sans-serif">${label}</text>`;
}

const WIFI_ARCS = ["M8 21a23 23 0 0 1 32 0", "M13.5 27a15 15 0 0 1 21 0", "M19 33a7.5 7.5 0 0 1 10 0"];

/** level 1-4: the dot and up to three arcs lit; the rest grey. off: all grey and a red slash. */
export function wifi(i: Icon, level: number, lock = false, off = false): string {
  const lit = off ? 0 : level - 1;
  let body = "";
  [...WIFI_ARCS].reverse().forEach((d, n) => { body += n < lit ? od(d) : od(d, 5, GREY); });   // inner first
  body += `<circle cx="24" cy="39" r="3.5" fill="${off ? GREY : LIGHT}" stroke="${DARK}" stroke-width="1.6" class="s"/>`;
  if (off) body += slash(i);
  if (lock) {
    const k = i.lg("#f6dc7a", "#a8862a");
    body += '<path class="s" d="M34 35v-3a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="#5c4714" stroke-width="2"/>' +
      `<rect x="31.5" y="34.5" width="12" height="10" rx="1.5" fill="${k}" stroke="#5c4714"/>`;
  }
  return body;
}

export function vol(i: Icon, waves: number, muted = false): string {
  const b = i.lg("#fbf8f0", "#bdb5a2");
  let body = `<path d="M6.5 18.5h8l10-9v29l-10-9h-8z" fill="${b}" stroke="${DARK}" stroke-width="1.6" ` +
    'stroke-linejoin="round"/>';
  const arcs = ["M31 18a8.5 8.5 0 0 1 0 12", "M36.5 12.5a16 16 0 0 1 0 23"].slice(0, waves);
  if (arcs.length) body += od(arcs.join(""), 4.6);
  if (muted) body += od("M31 19l10 10M41 19l-10 10", 4.6, i.c.red);
  return body;
}

export function mic(i: Icon, muted = false): string {
  const b = i.lg("#e2dccd", i.c.lo);
  const body = `<rect x="17.5" y="5.5" width="13" height="24" rx="6.5" fill="${b}" stroke="${DARK}" stroke-width="1.6"/>` +
    od("M11 23a13 13 0 0 0 26 0M24 36v7", 4.6);
  return body + (muted ? slash(i) : "");
}

export function bell(i: Icon, dot = false, off = false): string {
  const b = off ? i.lg("#d9d6ce", "#8f8b80") : i.lg("#f8e08a", "#a8862a");
  let body = `<path d="M24 7.5c-7 0-11.5 5-11.5 12v8l-4.5 6h32l-4.5-6v-8c0-7-4.5-12-11.5-12z" fill="${b}" ` +
    `stroke="${DARK}" stroke-width="1.6" stroke-linejoin="round"/>` +
    `<circle cx="24" cy="38" r="4" fill="${off ? "#a9a59b" : "#d9b744"}" stroke="${DARK}" stroke-width="1.6"/>` +
    '<path d="M17 15a8 8 0 0 1 5-4" stroke="#fff" stroke-opacity=".8" fill="none"/>';
  if (dot) body += `<circle cx="37" cy="11" r="6" fill="${i.c.red}" stroke="${DARK}" stroke-width="1.6"/>`;
  return body + (off ? slash(i) : "");
}

export function bt(i: Icon, off = false): string {
  const gr = off ? i.rg("#e6e3dc", "#8f8b80") : i.rg("#a6cdee", "#24609a");
  return `<circle cx="24" cy="24" r="19" fill="${gr}" stroke="${off ? "#45423c" : "#123a61"}" stroke-width="1.6"/>` +
    '<path class="s" d="M17 17l14 14-7 6V11l7 6-14 14" fill="none" stroke="#fff" stroke-width="3" ' +
    'stroke-linejoin="round" stroke-linecap="round"/>' + (off ? slash(i) : "");
}

export function battery(i: Icon, level: number, charging = false, missing = false): string {
  const c = level <= 20 ? i.lg("#f3a39b", "#b8352b") : level <= 40 ? i.lg("#f6dc7a", "#c0901e") : i.lg("#9be0b2", "#2f8a55");
  let body = '<rect x="4" y="13" width="36" height="22" rx="2.5" fill="#2a2826" stroke="#0d0c0b" stroke-width="1.6"/>' +
    '<rect x="40" y="19" width="4.5" height="10" rx="1" fill="#55524a" stroke="#0d0c0b" stroke-width="1.6"/>';
  const w = Number(pyFixed(30 * level / 100, 1));
  if (w > 0 && !missing)
    body += `<rect x="7" y="16.5" width="${g(w)}" height="15" fill="${c}"/>` +
      `<path d="M7.5 18h${g(Math.max(w - 1, 0))}" stroke="#fff" stroke-opacity=".5"/>`;
  if (charging)
    body += `<path d="M25 13.5l-9 12h7l-3 9.5 11-13h-7.5z" fill="${i.c.accent}" stroke="${DARK}" stroke-width="1.4" ` +
      'stroke-linejoin="round" class="s"/>';
  return body + (missing ? slash(i) : "");
}

export function arrow(i: Icon, d: string, hl: string): string {
  const gr = i.lg("#b6df86", "#4f8a2a");
  return `<path d="${d}" fill="${gr}" stroke="#2a5212" stroke-linejoin="round"/>` +
    (hl ? `<path d="${hl}" stroke="#fff" stroke-opacity=".6"/>` : "");
}

export function home(i: Icon): string {
  const w = i.lg("#f4eddc", "#cdc1a3"), r = i.lg("#a8382c", "#6e1c14");
  return `<rect x="10.5" y="21.5" width="27" height="20" fill="${w}" stroke="${i.c.tx2}"/>` +
    `<path d="M5.5 24.5l18.5-17 18.5 17h-5l-13.5-12-13.5 12z" fill="${r}" stroke="#4a120c" stroke-linejoin="round"/>` +
    '<rect x="15.5" y="28.5" width="8" height="13" fill="#7a5532" stroke="#3b2814"/>' +
    `<rect x="28.5" y="27.5" width="6" height="6" fill="#bcd7ee" stroke="${i.c.tx2}"/>`;
}

export function trash(i: Icon, full = false): string {
  const b = i.lg("#d9d6ce", "#8f8b80"), l = i.lg("#eeebe4", "#a9a59b");
  let body = `<path d="M11.5 15.5h25l-2.5 27h-20z" fill="${b}" stroke="#45423c"/>` +
    `<path class="s" d="M18 20l1 18M24 20v18M30 20l-1 18" stroke="${GREY}" stroke-width="1.8"/>`;
  if (full) {
    const p2 = i.lg("#ffffff", "#ddd5c2");
    body += `<path d="M14.5 13.5l6-7 8 3 6-4 2 8z" fill="${p2}" stroke="#6e6450" stroke-linejoin="round"/>`;
    body += `<rect x="8.5" y="12.5" width="31" height="5" rx="1.5" fill="${l}" stroke="#45423c" transform="rotate(-6 24 15)"/>`;
  } else {
    body += `<rect x="8.5" y="9.5" width="31" height="6" rx="1.5" fill="${l}" stroke="#45423c"/>` +
      '<rect x="19.5" y="6.5" width="9" height="3" fill="#bdb9b0" stroke="#45423c"/>';
  }
  return body;
}

export function drive(i: Icon): string {
  const t = i.lg("#efe9dc", "#cfc8b6"), f = i.lg("#bdb5a2", "#8a8270");
  return `<path d="M8.5 16.5l6-6h19l6 6z" fill="${t}" stroke="${i.c.k}"/>` +
    `<rect x="8.5" y="16.5" width="31" height="22" fill="${f}" stroke="${i.c.k}"/>` +
    `<path class="s" d="M13 22h16M13 26h16M13 30h16" stroke="${i.c.tx2}" stroke-width="1.6"/>` +
    `<circle cx="34" cy="33" r="2" fill="${i.c.greenB}" stroke="#24704a"/>`;
}

export function search(i: Icon): string {
  const gr = i.rg("#f2f8fd", "#86b1d8");
  return '<path class="s" d="M30 30l11 11" stroke="#3b2814" stroke-width="7" stroke-linecap="round"/>' +
    '<path class="s" d="M30 30l11 11" stroke="#8a6a44" stroke-width="4" stroke-linecap="round"/>' +
    `<circle cx="20" cy="20" r="13" fill="${gr}" stroke="#2f3d4f" stroke-width="1.6"/>` +
    '<circle cx="20" cy="20" r="10" fill="none" stroke="#fff" stroke-opacity=".7"/>';
}

export function clock(i: Icon): string {
  const r = i.lg("#e2dccd", i.c.lo), f = i.rg("#ffffff", "#e1d9c6");
  const ticks = `<path class="s" d="M24 9.5v3M24 35.5v3M9.5 24h3M35.5 24h3" stroke="${i.c.tx2}" stroke-width="2"/>`;
  return `<circle cx="24" cy="24" r="19.5" fill="${r}" stroke="${i.c.k}"/>` +
    `<circle cx="24" cy="24" r="15.5" fill="${f}" stroke="#6e6450"/>` +
    '<path d="M12 15a14 14 0 0 1 10-6.4" stroke="#fff" stroke-opacity=".8" fill="none"/>' + ticks +
    `<path class="s" d="M24 24V13.5M24 24l7 4" stroke="${DARK}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<circle cx="24" cy="24" r="2" fill="${i.c.neg}" stroke="${DARK}"/>`;
}

export function net(i: Icon): string {
  const b = i.lg("#fbf8f0", "#bdb5a2");
  const box = (x: number, y: number) => `<rect x="${x}" y="${y}" width="13" height="10" rx="1" fill="${b}" stroke="${DARK}" stroke-width="1.6"/>`;
  return od("M24 16v8M10 31v-7h28v7", 4.6) + box(17.5, 6.5) + box(3.5, 30.5) + box(31.5, 30.5);
}

export function wired(i: Icon, off = false): string {
  const b = i.lg("#fbf8f0", "#bdb5a2");
  const pins = [17, 21, 25, 29].map((x) => `<rect x="${x}" y="19" width="2" height="4" fill="#d9b744"/>`).join("");
  return `<rect x="6.5" y="9.5" width="35" height="29" rx="2" fill="${b}" stroke="${DARK}" stroke-width="1.6"/>` +
    `<path d="M14.5 17.5h19v12h-4v3h-11v-3h-4z" fill="#2a2826" stroke="${DARK}" stroke-linejoin="round"/>` +
    pins + (off ? slash(i) : "");
}

export function plane(_i: Icon): string {
  const d = "M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5" +
    "c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z";
  return `<g transform="scale(2)"><path class="s" d="${d}" fill="${LIGHT}" stroke="${DARK}" stroke-width="1" ` +
    'stroke-linejoin="round"/></g>';
}

// ---- apps: each drawing is named for what it shows; the generator's `apps` parameter says which are written ----

export function launcher(i: Icon): string {
  const pl = i.lg("#262624", i.c.bg);
  return `<rect x="3.5" y="3.5" width="41" height="41" rx="3" fill="${pl}" stroke="#000"/>` +
    '<path d="M4.5 4.5h39" stroke="#fff" stroke-opacity=".25"/>' +
    `<path class="s" d="M11 18v-7h7M30 11h7v7M37 30v7h-7M18 37h-7v-7" fill="none" stroke="${i.c.accent}" stroke-width="3"/>` +
    `<rect x="20" y="20" width="8" height="8" fill="none" stroke="${i.c.ink}" stroke-width="1.2" class="s" ` +
    'stroke-dasharray="2 2"/>';
}

export function globe(i: Icon): string {
  const gr = i.rg("#bfe0fb", "#2c62a0"), l = i.lg("#9bd06a", "#4b8a28");
  return `<circle cx="24" cy="24" r="19.5" fill="${gr}" stroke="#1d3f66"/>` +
    '<path d="M12 13c4 1 6 3 5 6s-4 3-4 6 3 4 2 8c-3-1-7-6-8-11 0-3 2-7 5-9zM27 7c2 3 6 3 8 6s-1 6 2 9 4 2 5 2' +
    `c0 6-3 12-9 15 0-4 2-6 0-9s-6-2-7-6 2-6 0-9-4-2-4-5c2-2 3-3 5-3z" fill="${l}" stroke="#2f5a16"/>` +
    '<ellipse cx="18" cy="14" rx="9" ry="5" fill="#fff" fill-opacity=".35"/>';
}

export function robot(i: Icon): string {
  const h = i.lg("#ece6d8", "#b0a893");
  return `<path class="s" d="M24 13V7" stroke="${i.c.k}" stroke-width="2"/><circle cx="24" cy="6" r="3" fill="${i.c.accent}" stroke="#5c5300"/>` +
    `<rect x="8.5" y="13.5" width="31" height="25" rx="4" fill="${h}" stroke="${i.c.k}"/>` +
    '<path d="M10 15.5h28" stroke="#fff" stroke-opacity=".75"/>' +
    `<rect x="13.5" y="20.5" width="21" height="11" rx="2" fill="${i.c.screen}" stroke="#2a2620"/>` +
    `<rect x="17" y="24" width="4" height="4" fill="${i.c.accent}"/><rect x="27" y="24" width="4" height="4" fill="${i.c.accent}"/>` +
    `<rect x="4.5" y="22.5" width="4" height="9" fill="#9d9682" stroke="${i.c.k}"/>` +
    `<rect x="39.5" y="22.5" width="4" height="9" fill="#9d9682" stroke="${i.c.k}"/>`;
}

export function phone(i: Icon): string {
  const b = i.lg("#55554f", i.c.surface2), s = i.lg("#cfe3f4", "#6e9cc9");
  return `<rect x="13.5" y="3.5" width="21" height="41" rx="3.5" fill="${b}" stroke="#0b0b0a"/>` +
    `<rect x="16.5" y="8.5" width="15" height="28" fill="${s}" stroke="#0b0b0a"/>` +
    `<circle cx="24" cy="40.5" r="1.8" fill="${i.c.mute}"/><path d="M15 5h18" stroke="#fff" stroke-opacity=".3"/>`;
}

export function chat(i: Icon): string {
  const b = i.lg("#f7f3ea", "#cdc3ad");
  return '<path d="M9.5 6.5h29a4 4 0 0 1 4 4v18a4 4 0 0 1-4 4h-17l-9 8v-8h-3a4 4 0 0 1-4-4v-18a4 4 0 0 1 4-4z" ' +
    `fill="${b}" stroke="${i.c.tx2}"/><path d="M9 8.5h30" stroke="#fff"/>` +
    '<path class="s" d="M16 15h17M15 23h17M22 10.5l-2.5 17M29 10.5l-2.5 17" stroke="#5b2f5e" stroke-width="2.6" stroke-linecap="round"/>';
}

export function paperPlane(i: Icon): string {
  const gr = i.rg("#c6e6fa", "#2f7fb8");
  return `<circle cx="24" cy="24" r="19.5" fill="${gr}" stroke="#1d5580"/>` +
    '<path d="M11 23.5l23-9-4 20-7-5-3 5v-7l10-9-13 7.5z" fill="#fff" stroke="#1d5580" stroke-linejoin="round"/>';
}

export function bubbles(i: Icon): string {
  const a = i.lg("#b4e08a", "#4f9a2c"), b = i.lg("#e6f5d6", "#9fcf7a");
  return `<ellipse cx="19" cy="19" rx="15.5" ry="12.5" fill="${a}" stroke="#2f6418"/>` +
    '<path d="M10 29l-3 6 8-3.5z" fill="#6fb046" stroke="#2f6418"/>' +
    '<circle cx="14" cy="17" r="2" fill="#1f4410"/><circle cx="24" cy="17" r="2" fill="#1f4410"/>' +
    `<ellipse cx="31" cy="30" rx="12.5" ry="10" fill="${b}" stroke="#2f6418"/>` +
    '<path d="M38 38l3 5-7-3z" fill="#cbe8b0" stroke="#2f6418"/>' +
    '<circle cx="27" cy="29" r="1.6" fill="#2f6418"/><circle cx="35" cy="29" r="1.6" fill="#2f6418"/>';
}

export function envelope(i: Icon): string {
  const e = i.lg("#ffffff", "#d6cdb7");
  return `<rect x="4.5" y="11.5" width="39" height="27" rx="2" fill="${e}" stroke="${i.c.tx2}"/>` +
    `<path d="M5 12.5l19 15 19-15" fill="none" stroke="${i.c.tx2}"/><path d="M5 38l14-12M43 38L29 26" stroke="${i.c.lo}"/>` +
    '<rect x="34.5" y="14.5" width="6" height="7" fill="#1f2d55" stroke="#0f1830"/>';
}

export function headphones(i: Icon): string {
  const c = i.lg(i.c.greenB, "#24704a");
  return `<path class="s" d="M8 30v-6a16 16 0 0 1 32 0v6" fill="none" stroke="${DARK}" stroke-width="5"/>` +
    `<path class="s" d="M8 30v-6a16 16 0 0 1 32 0v6" fill="none" stroke="${i.c.comment}" stroke-width="2.4"/>` +
    `<rect x="4.5" y="27.5" width="10" height="15" rx="3" fill="${c}" stroke="#123d27"/>` +
    `<rect x="33.5" y="27.5" width="10" height="15" rx="3" fill="${c}" stroke="#123d27"/>`;
}

export function disc(i: Icon): string {
  const d = i.rg("#ffffff", "#a8a49a");
  return `<circle cx="24" cy="24" r="19.5" fill="${d}" stroke="#55524a"/>` +
    '<path class="s" d="M10 17a15 15 0 0 1 11-8" fill="none" stroke="#9ec3e6" stroke-width="2.4"/>' +
    `<path class="s" d="M38 31a15 15 0 0 1-11 8" fill="none" stroke="${i.c.accent}" stroke-width="2.4"/>` +
    '<circle cx="24" cy="24" r="6.5" fill="#d9d5cb" stroke="#55524a"/><circle cx="24" cy="24" r="2.5" fill="#fff" stroke="#55524a"/>';
}

export function cabinet(i: Icon): string {
  const b = i.lg("#e2dccd", "#a59d8a"), h = i.lg("#f3d36a", "#a8862a");
  return `<rect x="8.5" y="4.5" width="31" height="39" rx="1.5" fill="${b}" stroke="${i.c.k}"/>` +
    '<path d="M9.5 5.5h29" stroke="#fff" stroke-opacity=".7"/>' +
    '<rect x="11.5" y="8.5" width="25" height="15" fill="#cfc8b6" stroke="#6e6450"/>' +
    '<rect x="11.5" y="26.5" width="25" height="14" fill="#cfc8b6" stroke="#6e6450"/>' +
    `<rect x="19.5" y="12.5" width="9" height="4" rx="1" fill="${h}" stroke="#5c4714"/>` +
    `<rect x="19.5" y="30.5" width="9" height="4" rx="1" fill="${h}" stroke="#5c4714"/>` +
    `<rect x="16" y="18" width="16" height="3" fill="#fff" stroke="${i.c.lo}" stroke-width=".8"/>`;
}

export function key(i: Icon): string {
  const k = i.lg("#f6dc7a", "#a8862a");
  return `<path d="M22 26l16 16h5v-5l-3-3v-3h-3v-3h-3l-5-5" fill="${k}" stroke="#5c4714" stroke-linejoin="round"/>` +
    `<circle cx="16" cy="18" r="11.5" fill="${k}" stroke="#5c4714"/>` +
    '<circle cx="13" cy="15" r="3.5" fill="#fff" stroke="#5c4714"/>' +
    '<path d="M9 11a8 8 0 0 1 6-3" stroke="#fff" stroke-opacity=".8" fill="none"/>';
}

export function shield(i: Icon): string {
  const s = i.lg("#9bd06a", "#3c6e22");
  return `<path d="M24 4.5l16 6v12c0 10-7 17-16 21-9-4-16-11-16-21v-12z" fill="${s}" stroke="#24470f"/>` +
    '<path d="M10 12l14-5.3" stroke="#fff" stroke-opacity=".6"/>' +
    '<path class="s" d="M16 24l6 6 11-12" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>';
}

export function settings(i: Icon): string {
  const pl = i.lg("#ece6d8", "#b0a893"), k = i.lg("#fff", "#c8c0ab");
  const knob = (x: number, y: number) => `<rect x="${pyFloat(x - 3.5)}" y="${pyFloat(y - 5.5)}" width="7" height="11" rx="1" fill="${k}" stroke="${i.c.k}"/>`;
  return `<rect x="5.5" y="6.5" width="37" height="35" rx="3" fill="${pl}" stroke="${i.c.k}"/>` +
    '<path d="M7 8.5h34" stroke="#fff" stroke-opacity=".8"/>' +
    `<rect x="10" y="14" width="28" height="3" fill="${i.c.tx2}"/><rect x="10" y="23" width="28" height="3" fill="${i.c.tx2}"/>` +
    `<rect x="10" y="32" width="28" height="3" fill="${i.c.tx2}"/>` + knob(17, 15.5) + knob(30, 24.5) + knob(21, 33.5);
}

export function terminal(i: Icon): string {
  return screenbox(i, `<path class="s" d="M12 16l5 4-5 4" fill="none" stroke="${i.c.accent}" stroke-width="2.2" stroke-linecap="square"/>` +
    `<path class="s" d="M20 26h8" stroke="${i.c.screenTx}" stroke-width="2.2"/>`);
}

export function grid(i: Icon): string {
  const gr = i.lg("#fff", "#cfc6b2");
  return [[7.5, 7.5], [25.5, 7.5], [7.5, 25.5], [25.5, 25.5]]
    .map(([x, y]) => `<rect x="${x}" y="${y}" width="15" height="15" fill="${gr}" stroke="${i.c.k}"/>`).join("");
}

export function list(i: Icon): string {
  const gr = i.lg("#fff", "#cfc6b2");
  return [7.5, 20.5, 33.5]
    .map((y) => `<rect x="6.5" y="${y}" width="8" height="8" fill="${gr}" stroke="${i.c.k}"/>` + od(`M20 ${pyFloat(y + 4.5)}h20`, 4.6)).join("");
}

export function image(i: Icon): string {
  return paper(i, `<rect x="14.5" y="18.5" width="19" height="17" fill="${i.c.screen}" stroke="${i.c.tx2}"/>` +
    `<path class="s" d="M17 22v-2h2M29 20h2v2M31 32v2h-2M19 34h-2v-2" fill="none" stroke="${i.c.accent}" stroke-width="1.4"/>`);
}

// ---- System Settings' pages. KDE asks for names like preferences-desktop-color, which Tango lacks; KDE then
// shortens the name inside Tango (preferences-desktop) before it tries the next theme, so without these most
// pages showed the same generic picture.

export function palette(i: Icon): string {
  const w = i.lg("#efd6a4", "#b08446");
  const blob = (x: number, y: number, c: string) => `<circle cx="${x}" cy="${y}" r="4" fill="${c}" stroke="#3b2814"/>`;
  return '<path fill-rule="evenodd" d="M24 6.5c10.5 0 19 7 19 15.5 0 5.5-3.5 8.5-8 8.5-3.5 0-5.5 2-5 5 .5 3.5-2 6-6.5 6' +
    `C13 41.5 5 34 5 24S13 6.5 24 6.5zM11 31a3.5 3.5 0 1 0 7 0 3.5 3.5 0 1 0-7 0z" fill="${w}" stroke="#5a3c14"/>` +
    '<path d="M9 17a17 17 0 0 1 11-8.5" stroke="#fff" stroke-opacity=".7" fill="none"/>' +
    blob(12.5, 22, i.c.red) + blob(18.5, 13.5, i.c.accent) + blob(28.5, 12, "#4f9a2c") + blob(36.5, 18, "#2f6fb8");
}

/** Dark panel and popup over the desktop. */
export function plasma(i: Icon): string {
  return screenbox(i, `<rect x="8.5" y="10.5" width="31" height="4" fill="${i.c.title}"/>` +
    `<path class="s" d="M10 12.5h4" stroke="${i.c.titleTx}" stroke-width="1.6"/>` +
    `<rect x="11.5" y="16.5" width="14" height="12" fill="#1c1b19" stroke="${i.c.lo}"/>` +
    `<path class="s" d="M14 20h9M14 23.5h7" stroke="${i.c.titleOffTx}" stroke-width="1.4"/>`);
}

/** Four small colour icons. */
export function tiles(i: Icon): string {
  const at = [[6.5, 6.5], [25.5, 6.5], [6.5, 25.5], [25.5, 25.5]];
  const tints = [["#f3a39b", "#b8352b", "#6e1c14"], ["#f6dc7a", "#c0901e", "#5c4714"],
    ["#9be0b2", "#2f8a55", "#123d27"], ["#a6cdee", "#24609a", "#123a61"]];
  let out = "";
  at.forEach(([x, y], n) => {
    const [a, b, s] = tints[n];
    out += `<rect x="${x}" y="${y}" width="16" height="16" rx="3" fill="${i.lg(a, b)}" stroke="${s}"/>` +
      `<path d="M${g(x + 2)} ${g(y + 1.5)}h12" stroke="#fff" stroke-opacity=".6"/>`;
  });
  return out;
}

export function cursor(i: Icon): string {
  const w = i.lg("#ffffff", "#d9d1bd");
  return `<path d="M13.5 5.5v31l7.5-7 5.5 12.5 5.5-2.5-5.5-12.5h10.5z" fill="${w}" stroke="${DARK}" ` +
    'stroke-width="1.6" stroke-linejoin="round"/><path d="M15.5 11v19" stroke="#fff" stroke-opacity=".8"/>';
}

/** A beige classic window with the black and yellow title strip. */
export function window(i: Icon, inner = ""): string {
  const f = i.lg("#e2dccd", "#c4bba5");
  return `<rect x="5.5" y="8.5" width="37" height="31" fill="${f}" stroke="${i.c.k}"/>` +
    `<rect x="6.5" y="9.5" width="35" height="6" fill="${i.c.title}"/>` +
    `<path class="s" d="M8.5 12.5h12" stroke="${i.c.titleTx}" stroke-width="1.6"/>` +
    `<rect x="36" y="11" width="3.5" height="3" fill="${i.c.face}"/>` + inner;
}

export function windeco(i: Icon): string {
  return window(i, '<path class="s" d="M3 13V6h7M38 6h7v7M45 35v7h-7M10 42H3v-7" fill="none" stroke="#c9a800" ' +
    'stroke-width="2.2"/>');
}

export function appstyle(i: Icon): string {
  return window(i, `<rect x="10.5" y="20.5" width="14" height="7" fill="#efe9dc" stroke="${i.c.tx2}"/>` +
    '<path d="M11.5 21.5h12" stroke="#fff"/>' +
    `<rect x="29.5" y="20.5" width="7" height="7" fill="#fff" stroke="${i.c.tx2}"/>` +
    `<path class="s" d="M31 24l1.8 1.8 3-3.6" fill="none" stroke="${DARK}" stroke-width="1.6"/>` +
    `<rect x="10.5" y="31.5" width="26" height="3" fill="${i.c.accent}" stroke="#5c5300"/>`);
}

export function globaltheme(i: Icon): string {
  return screenbox(i, `<rect x="8.5" y="10.5" width="31" height="3" fill="${i.c.title}"/>` +
    `<rect x="15.5" y="16.5" width="18" height="13" fill="${i.c.face}" stroke="${i.c.title}"/>` +
    `<rect x="16" y="17" width="17" height="3" fill="${i.c.title}"/>` +
    `<path class="s" d="M17 18.5h6" stroke="${i.c.titleTx}" stroke-width="1.2"/>`);
}

export function splashscreen(i: Icon): string {
  const cells = [0, 1, 2, 3, 4, 5]
    .map((k) => `<rect x="${g(11.25 + k * 4.5)}" y="20" width="3" height="4" fill="${k < 4 ? i.c.accent : "#5a6a8a"}"/>`).join("");
  return screenbox(i, '<path class="s" d="M12 16v-2.5h2.5M33.5 13.5H36V16M36 26.5V29h-2.5M14.5 29H12v-2.5" ' +
    `fill="none" stroke="${i.c.accent}" stroke-width="1.4"/>` + cells);
}

/** Screen edges. */
export function corners(i: Icon): string {
  return screenbox(i, '<path class="s" d="M10 16v-4h4M34 12h4v4M38 27v4h-4M14 31h-4v-4" fill="none" ' +
    `stroke="${i.c.accent}" stroke-width="2"/>`);
}

/** Virtual desktops and activities. */
export function desktops(i: Icon): string {
  return screenbox(i, `<rect x="9" y="11" width="14.5" height="10.5" fill="${i.c.accent}" fill-opacity=".45"/>` +
    `<path class="s" d="M24 10.5v22M8.5 21.5h31" stroke="${i.c.face2}" stroke-width="1.4"/>`);
}

export function screens2(i: Icon): string {
  const b = i.lg("#e2dccd", "#a59d8a"), s = i.lg("#1f3a73", "#0a1633");
  const one = (x: number, y: number) => `<rect x="${x}" y="${y}" width="24" height="19" rx="1.5" fill="${b}" stroke="${i.c.k}"/>` +
    `<rect x="${x + 3}" y="${y + 3}" width="18" height="13" fill="${s}" stroke="#2a2620"/>`;
  return one(3.5, 6.5) + one(20.5, 17.5) + `<path d="M27.5 36.5h10l1.5 5h-13z" fill="#bdb5a2" stroke="${i.c.k}"/>`;
}

export function keyboard(i: Icon): string {
  const b = i.lg("#ece6d8", "#b0a893"), k = "#fbf8f0";
  const keys = [17.5, 23.5].flatMap((y) => [9.5, 15.5, 21.5, 27.5, 33.5]
    .map((x) => `<rect x="${x}" y="${y}" width="4" height="4" fill="${k}" stroke="${i.c.tx2}"/>`)).join("");
  return `<rect x="3.5" y="12.5" width="41" height="24" rx="2.5" fill="${b}" stroke="${i.c.k}"/>` +
    '<path d="M5 14.5h38" stroke="#fff" stroke-opacity=".8"/>' + keys +
    `<rect x="15.5" y="29.5" width="17" height="3.5" fill="${k}" stroke="${i.c.tx2}"/>`;
}

export function mouse(i: Icon): string {
  const b = i.lg("#fbf8f0", "#bdb5a2");
  return `<path class="s" d="M24 9.5C24 5.5 28 4 31.5 5.5" fill="none" stroke="${i.c.k}" stroke-width="1.6"/>` +
    `<rect x="12.5" y="9.5" width="23" height="33" rx="11.5" fill="${b}" stroke="${i.c.k}"/>` +
    `<path d="M12.5 22h23M24 9.5V22" stroke="${i.c.k}"/>` +
    `<rect x="22.5" y="13" width="3" height="6" rx="1.5" fill="${i.c.tx2}"/>` +
    '<path d="M15 27a9 9 0 0 1 2-3.5" stroke="#fff" stroke-opacity=".8" fill="none"/>';
}

export function touchpad(i: Icon): string {
  const b = i.lg("#d9d3c4", "#9d9682");
  return `<rect x="6.5" y="8.5" width="35" height="31" rx="3" fill="${b}" stroke="${i.c.k}"/>` +
    `<rect x="10.5" y="12.5" width="27" height="17" rx="1.5" fill="#efe9dc" stroke="${i.c.tx2}"/>` +
    `<rect x="10.5" y="31.5" width="13" height="5" fill="#efe9dc" stroke="${i.c.tx2}"/>` +
    `<rect x="24.5" y="31.5" width="13" height="5" fill="#efe9dc" stroke="${i.c.tx2}"/>`;
}

/** Effects and animations. */
export function star(i: Icon): string {
  const s = i.lg("#fbe98a", "#c9a21a");
  return '<path d="M24 4.5l5.6 12.4 13.4 1.4-10 9.1 2.9 13.2L24 33.9l-11.8 6.7 2.9-13.2-10-9.1 13.4-1.4z" ' +
    `fill="${s}" stroke="#6b5410" stroke-linejoin="round"/><path d="M23 10l-2.5 6" stroke="#fff" stroke-opacity=".8"/>`;
}

export function bubble(i: Icon): string {
  const b = i.lg("#ffffff", "#ddd5c2");
  return '<path d="M8.5 8.5h31a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3h-17l-9 8v-8h-5a3 3 0 0 1-3-3v-19a3 3 0 0 1 3-3z" ' +
    `fill="${b}" stroke="${i.c.tx2}"/>` +
    `<path class="s" d="M14 17h20M14 24h14" stroke="${i.c.lo}" stroke-width="2.2" stroke-linecap="round"/>`;
}

export function gamepad(i: Icon): string {
  const b = i.lg("#55554f", i.c.surface2);
  return '<path d="M14 14.5h20c5 0 8.5 4 9.5 10l1 7c.6 4-3.5 6.5-6.5 3.5l-5-5h-18l-5 5c-3 3-7.1.5-6.5-3.5l1-7' +
    `c1-6 4.5-10 9.5-10z" fill="${b}" stroke="#0b0b0a"/>` +
    `<path class="s" d="M14 20v7M10.5 23.5h7" stroke="${i.c.titleOffTx}" stroke-width="2.4"/>` +
    `<circle cx="32" cy="21" r="2" fill="${i.c.accent}"/><circle cx="36" cy="25" r="2" fill="${i.c.red}"/>`;
}

export function bolt(i: Icon): string {
  const y = i.lg("#fbe98a", "#c9a21a");
  return `<path d="M27.5 4.5l-16 22h10l-4 17 17-23h-10.5z" fill="${y}" stroke="#5c4714" stroke-linejoin="round"/>`;
}

export function user(i: Icon): string {
  const h = i.rg("#fde9cf", "#c99a6a"), b = i.lg("#7fa6d6", "#2f5a8a");
  return `<path d="M7.5 43.5c0-9 7-15 16.5-15s16.5 6 16.5 15z" fill="${b}" stroke="#1d3a5c"/>` +
    `<circle cx="24" cy="16" r="9.5" fill="${h}" stroke="#6e4a26"/>` +
    '<path d="M18 12a7 7 0 0 1 5-3.5" stroke="#fff" stroke-opacity=".8" fill="none"/>';
}

/** The window switcher. */
export function tabbox(i: Icon): string {
  const f = i.lg("#e2dccd", "#c4bba5");
  const win = (x: number, y: number, act: boolean) => `<rect x="${x}" y="${y}" width="26" height="21" fill="${f}" stroke="${i.c.k}"/>` +
    `<rect x="${x + 1}" y="${y + 1}" width="24" height="4.5" fill="${act ? i.c.title : i.c.titleOff}"/>`;
  return win(4.5, 7.5, false) + win(17.5, 19.5, true) + `<path class="s" d="M19.5 23h7" stroke="${i.c.titleTx}" stroke-width="1.4"/>`;
}

export const fileLines = (i: Icon) => `<path class="s" d="M15 20h18M15 25h18M15 30h18M15 35h11" stroke="${i.c.lo}" stroke-width="1.6"/>`;

const RING = '<circle class="s" cx="24" cy="30.5" r="6" fill="none" stroke="#5c4714" stroke-width="2.4"/>';
/** The emblem a folder carries, by the end of its name. */
export const MARKS: Record<string, string> = {
  "": "", "-documents": em("M15 27h18M15 32.5h12"), "-download": em("M24 24v11M19 30.5l5 5 5-5"),
  "-music": em("M22 34v-9l8-2v8") + '<circle cx="19.5" cy="34" r="2.8" fill="#5c4714"/><circle cx="27.5" cy="31" r="2.8" fill="#5c4714"/>',
  "-pictures": em("M14 36l6-6 4 4 3-3 6 5") + '<circle cx="30" cy="26" r="2.4" fill="#5c4714"/>',
  "-videos": em("M20.5 25v11l9-5.5z", true), "-development": em("M19 25.5l-4.5 5 4.5 5M29 25.5l4.5 5-4.5 5"),
  "-network": RING + em("M18 30.5h12M24 24.5c-2.5 3-2.5 9 0 12M24 24.5c2.5 3 2.5 9 0 12"),
  "-recent": RING + em("M24 27v3.5l2.5 1.5"),
};
