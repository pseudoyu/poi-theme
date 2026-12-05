// Boot and shutdown on Linux: a Plymouth theme and the picture a kernel image shows first. The pictures
// repeat the login splash at the same size and place: a 640x640 frame for a 1920-high screen, the mark in its
// middle. They are SVG sources; an installer renders them to PNG (and BMP for the kernel image).
import { text, type Gen, type GenFile } from "../../core/port.ts";
import { pyFixed, pyFloat, pyRound } from "../../core/py.ts";
import { rgbTriple } from "../../core/color.ts";
import type { Pal } from "../../core/tokens.ts";

const S = 640, c = S / 2;
const F = pyFloat;
// the text on the band where the palette's own background is not near-black enough to read as black
const BAND_INK = "#0a0a0a";

/** The box of corner brackets, with a tick on each side when ticks is set, and six progress squares under it;
 *  n squares are lit. Corners are in the text colour and turn to the accent when done. Returns the lines and
 *  the y under the mark. */
function boxMark(p: Pal, n: number, band: string | null, ticks: boolean): [string[], number] {
  const o: string[] = [];
  const side = 384;                                // the splash: height * 0.2
  const arm = pyRound(side * 0.16), t = 5;         // corner arms; the splash's 2px line is too thin at boot
  const col = n >= 6 || band ? p.accent : p.ink;
  const x0 = c - side / 2, y0 = c - side / 2;
  for (const sx of [0, 1]) for (const sy of [0, 1]) {
    const px = x0 + sx * side, py = y0 + sy * side;
    o.push(`<rect x="${F(px - sx * arm)}" y="${F(py - sy * t)}" width="${arm}" height="${t}" fill="${col}"/>`);
    o.push(`<rect x="${F(px - sx * t)}" y="${F(py - sy * arm)}" width="${t}" height="${arm}" fill="${col}"/>`);
  }
  const k = pyRound(arm / 3);
  if (ticks) for (const [x, y, w, h] of [[c - t / 2, y0, t, k], [c - t / 2, y0 + side - k, t, k], [x0, c - t / 2, k, t], [x0 + side - k, c - t / 2, k, t]])
    o.push(`<rect x="${F(x)}" y="${F(y)}" width="${w}" height="${h}" fill="${col}"/>`);
  const below = y0 + side + pyRound(side * 0.22);
  if (!band) {
    const cell = pyRound(side * 0.035), gap = pyRound(side * 0.04);
    const x = c - (6 * cell + 5 * gap) / 2;
    for (let i = 0; i < 6; i++)
      o.push(`<rect x="${F(x + i * (cell + gap))}" y="${F(below)}" width="${cell}" height="${cell}" fill="${i < n ? col : p.faint}"/>`);
  }
  return [o, below];
}

/** A triangle pointing down, in the faint colour, filled with the accent from the top by n sixths (all of it
 *  over a band). Returns the lines and the y under the mark. */
function triangleMark(p: Pal, n: number, band: string | null): [string[], number] {
  const side = pyRound(1920 * 0.16);               // the splash: height * 0.16
  const h = pyRound(side * 0.87);
  const x0 = c - side / 2, y0 = c - h / 2;
  const tri = `${F(x0)},${F(y0)} ${F(x0 + side)},${F(y0)} ${F(c)},${F(y0 + h)}`;
  const frac = band ? 1 : n / 6;
  return [[`<clipPath id="t"><polygon points="${tri}"/></clipPath>`,
    `<polygon points="${tri}" fill="${p.faint}"/>`,
    `<rect x="${F(x0)}" y="${F(y0)}" width="${side}" height="${pyFixed(h * frac, 1)}" fill="${p.accent}" clip-path="url(#t)"/>`],
  y0 + h + 60];
}

export interface MarkOptions { mark?: "box" | "triangle"; ticks?: boolean }

/** Frame n of 0..6 (start-up progress), or the mark with a band of text under it (shutdown, restart). */
export function bootFrame(p: Pal, n: number, band: string | null = null, opt: MarkOptions = {}): string {
  const o = [`<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">`];
  const [mark, below] = opt.mark === "triangle" ? triangleMark(p, n, band) : boxMark(p, n, band, opt.ticks === true);
  o.push(...mark);
  if (band) {
    const fs = 17, bh = 34;
    const bw = pyRound((band.length * 0.6 + 0.13 * band.length) * fs + 28);
    o.push(`<rect x="${F(c - bw / 2)}" y="${F(below)}" width="${bw}" height="${bh}" fill="${p.ink}"/>`);
    o.push(`<text x="${F(c)}" y="${pyFixed(below + bh * 0.68, 1)}" text-anchor="middle" font-family="IBM Plex Mono" ` +
      `font-weight="600" font-size="${fs}" letter-spacing="${pyFixed(fs * 0.13, 1)}" ` +
      `fill="${p.key === "machine" ? p.bg : BAND_INK}">${band}</text>`);
  }
  o.push("</svg>");
  return o.join("\n") + "\n";
}

function plymouthScript(p: Pal): string {
  const f3 = (hex: string) => rgbTriple(hex).map((v) => pyFixed(v / 255, 3)).join(", ");
  const bg = f3(p.bg), ink = f3(p.ink);
  return `// ${p.title}: boot and shutdown screen for Plymouth.
// The same mark as the login splash, drawn from pictures made for a 1920-high screen and scaled to this one:
// frame-0 to frame-6 while starting (filled by the boot progress), down.png and restart.png when stopping.
W = Window.GetWidth();
H = Window.GetHeight();
k = H / 1920;
Window.SetBackgroundTopColor(${bg});
Window.SetBackgroundBottomColor(${bg});

fun load(name) {
  i = Image(name);
  return i.Scale(Math.Int(i.GetWidth() * k), Math.Int(i.GetHeight() * k));
}

frames[0] = load("frame-0.png");
frames[1] = load("frame-1.png");
frames[2] = load("frame-2.png");
frames[3] = load("frame-3.png");
frames[4] = load("frame-4.png");
frames[5] = load("frame-5.png");
frames[6] = load("frame-6.png");

mark = Sprite();
fun show(image) {
  mark.SetImage(image);
  mark.SetPosition(Math.Int((W - image.GetWidth()) / 2), Math.Int((H - image.GetHeight()) / 2), 1);
}

mode = Plymouth.GetMode();
global.lit = 0;
if (mode == "shutdown")
  show(load("down.png"));
else if (mode == "reboot")
  show(load("restart.png"));
else if (mode == "boot")
  show(frames[0]);
else
  show(frames[6]);

fun progress(duration, done) {
  if (mode != "boot")
    return;
  n = Math.Int(done * 6);
  if (n > 6)
    n = 6;
  if (n > global.lit) {
    global.lit = n;
    show(frames[n]);
  }
}
Plymouth.SetBootProgressFunction(progress);

// Messages and the password prompt (a disk passphrase, if one is ever set): plain text under the mark.
fun line(text, row) {
  image = Image.Text(text, ${ink});
  sprite = Sprite(image);
  sprite.SetPosition(Math.Int((W - image.GetWidth()) / 2), Math.Int(H / 2 + (340 + row * 40) * k), 2);
  return sprite;
}
fun message(text) {
  global.said = line(text, 0);
}
Plymouth.SetMessageFunction(message);

fun password(prompt, bullets) {
  global.said = line(prompt, 0);
  stars = "";
  for (i = 0; i < bullets && i < 32; i++)
    stars = stars + "*";
  global.typed = line(stars, 1);
}
Plymouth.SetDisplayPasswordFunction(password);

fun normal() {
  if (global.said)
    global.said.SetOpacity(0);
  if (global.typed)
    global.typed.SetOpacity(0);
}
Plymouth.SetDisplayNormalFunction(normal);
`;
}

export const gen: Gen = {
  id: "kde-boot",
  // mark: "box" (corner brackets) or "triangle"; ticks: the box also gets a tick at the middle of each side
  params: { mark: "box", ticks: false },
  files({ p, params }) {
    const out: GenFile[] = [], opt: MarkOptions = { mark: params.mark, ticks: params.ticks };
    for (let n = 0; n < 7; n++) out.push(text(`frame-${n}.svg`, bootFrame(p, n, null, opt)));
    out.push(text("down.svg", bootFrame(p, 0, "SYSTEM SHUTDOWN", opt)), text("restart.svg", bootFrame(p, 0, "SYSTEM RESTART", opt)));
    // The kernel image's own picture, shown at the screen's real pixels before Plymouth starts: frame 0 on a
    // 1200x640 field, wide and tall enough to cover the firmware's logo.
    const frame0 = bootFrame(p, 0, null, opt);
    const f0 = frame0.slice(frame0.indexOf("\n") + 1, frame0.lastIndexOf("</svg>"));
    out.push(text("kernel-splash.svg",
      `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="640" viewBox="0 0 1200 640">\n` +
      `<rect width="1200" height="640" fill="${p.bg}"/>\n<g transform="translate(280 0)">\n${f0}</g>\n</svg>\n`));
    out.push(text(`${p.id}.script`, plymouthScript(p)));
    out.push(text(`${p.id}.plymouth`, `[Plymouth Theme]
Name=${p.title}
Description=${p.title}: the login splash's mark while starting, with a band of text when stopping
ModuleName=script

[script]
ImageDir=/usr/share/plymouth/themes/${p.id}
ScriptFile=/usr/share/plymouth/themes/${p.id}/${p.id}.script
`));
    return out;
  },
};
