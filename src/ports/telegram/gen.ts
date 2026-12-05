// Telegram Desktop: its night theme with every colour moved onto ours.
// A .tdesktop-theme is a zip of the palette (colors.tdesktop-theme) and the chat background. The base is
// Telegram's own night palette (night-palette.ts); each of its colours is placed by family and lightness:
// greys and blue-greys on our neutrals, its blues on the accent (dark tints for fills that carry light text),
// reds and greens on ours. Then the places where the accent is a fill get the text that is readable on it.
// Per-person and file-type colours keep Telegram's own.
import type { Ctx, Gen } from "../../core/port.ts";
import type { Pal } from "../../core/tokens.ts";
import { contrast, lum } from "../../core/color.ts";
import { pyRound, rgbToHls } from "../../core/py.ts";
import { NIGHT } from "./night-palette.ts";
import { png, zip } from "./pack.ts";

const KEEP = ["historyPeer", "msgFile1", "msgFile2", "msgFile3", "msgFile4", "mediaviewFile", "youtubePlayIconBg"];
const BLACK = "#000000";
type Stop = [number, string];

const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function mix(a: string, b: string, t: number): string {
  const x = channels(a), y = channels(b);
  return "#" + x.map((v, i) => pyRound(v * (1 - t) + y[i] * t).toString(16).padStart(2, "0")).join("");
}

function ramp(stops: Stop[], x: number): string {
  for (let i = 0; i + 1 < stops.length; i++) {
    const [x0, c0] = stops[i], [x1, c1] = stops[i + 1];
    if (x <= x1) return mix(c0, c1, Math.max(0.0, (x - x0) / (x1 - x0)));
  }
  return stops[stops.length - 1][1];
}

export function telegramPalette(p: Pal): Record<string, string> {
  const rows: Record<string, string> = {};
  for (const line of NIGHT.split("\n")) {
    const m = /^(\w+): ([^;]+);/.exec(line);
    if (m) rows[m[1]] = m[2];
  }
  const flat = (k: string): string => (rows[k].startsWith("#") ? rows[k] : flat(rows[k]));
  const a: string = p.accent, on: string = p.on_accent, ink: string = p.ink, bg: string = p.bg;
  const textA: string = contrast(a, bg) >= 7 ? a : p.accent_hi; // the accent as small text
  // Our neutrals are darker and closer together than the night theme's, so its steps are spread a little:
  // the chat is bg, the lists and bars panel, and its mid greys land one step lighter to stay readable.
  const neutral: Stop[] = [[0.0, BLACK], [0.09, bg], [0.13, p.panel], [0.15, p.surface], [0.17, p.surface2],
    [0.20, mix(p.surface2, p.surface3, 0.5)], [0.23, p.surface3],
    [0.29, mix(p.surface3, p.faint, 0.5)], [0.33, p.faint], [0.37, p.faint2],
    [0.41, p.dimmer], [0.47, p.comment], [0.52, p.mute], [0.66, mix(p.mute, p.ink2, 0.5)],
    [0.80, p.ink2], [0.90, p.fg], [1.0, ink]];
  const blue: Stop[] = [[0.0, BLACK], [0.10, BLACK], [0.29, p.accent_dim], [0.46, mix(p.accent_dim, a, 0.3)],
    [0.49, a], [0.60, textA], [0.72, textA], [0.83, mix(textA, ink, 0.5)], [0.92, ink], [1.0, ink]];

  const place = (k: string): string => {
    const v = flat(k).toLowerCase();
    const c = v.slice(0, 7), alpha = v.slice(7);
    if (KEEP.some((name) => k.startsWith(name))) return v;
    const [r, g, b] = channels(c).map((x) => x / 255);
    const [h0, l, s] = rgbToHls(r, g, b), h = h0 * 360;
    if (s < 0.12 || (190 <= h && h <= 230 && s <= 0.45 && l < 0.75)) return ramp(neutral, l) + alpha;
    if (190 <= h && h <= 230) return ramp(blue, l) + alpha;
    if ((h <= 12 || h >= 345) && s >= 0.3) return (l < 0.5 ? p.red : p.red_b) + alpha;
    if (90 <= h && h <= 150) return (l < 0.5 ? p.green : p.green_b) + alpha;
    return v;
  };
  const out: Record<string, string> = {};
  for (const k of Object.keys(rows)) out[k] = place(k);
  const darkOn = lum(on) < 0.5; // dark text on a light accent
  const over = darkOn ? mix(a, ink, 0.15) : mix(a, BLACK, 0.12);
  const press = darkOn ? mix(a, on, 0.15) : mix(a, BLACK, 0.22);
  const softOn = mix(on, a, darkOn ? 0.3 : 0.12); // second-rank text on the accent
  const muted: string = darkOn ? p.mute : p.faint2; // a muted badge under the same badge text
  Object.assign(out, {
    // the accent as a fill, with the text that goes on it
    windowBgActive: a, windowFgActive: on, windowActiveTextFg: textA,
    activeButtonBg: a, activeButtonBgOver: over, activeButtonBgRipple: press,
    activeButtonFg: on, activeButtonFgOver: on,
    activeButtonSecondaryFg: softOn, activeButtonSecondaryFgOver: softOn,
    // the open chat's row in the list: the selection colour, as in the desktop's lists
    dialogsBgActive: a, dialogsRippleBgActive: press, dialogsForwardBg: a, dialogsForwardFg: on,
    dialogsNameFgActive: on, dialogsChatIconFgActive: on, dialogsDateFgActive: on,
    dialogsTextFgActive: on, dialogsTextFgServiceActive: on, dialogsDraftFgActive: on,
    dialogsVerifiedIconBgActive: on, dialogsVerifiedIconFgActive: a, dialogsSendingIconFgActive: on + "99",
    dialogsSentIconFgActive: on, dialogsOnlineBadgeFgActive: on,
    dialogsUnreadBgActive: on, dialogsUnreadBgMutedActive: softOn, dialogsUnreadFgActive: a,
    // badges and counters
    dialogsUnreadBg: a, dialogsUnreadBgOver: a, dialogsUnreadFg: on, dialogsUnreadFgOver: on,
    dialogsUnreadBgMuted: muted, dialogsUnreadBgMutedOver: muted,
    sideBarBadgeBg: a, sideBarBadgeBgMuted: muted, sideBarBadgeFg: on,
    trayCounterBg: a, trayCounterFg: on, profileVerifiedCheckBg: a, profileVerifiedCheckFg: on,
    // others' messages a step above the lists, own messages a tint, a selected message the dark accent;
    // all keep light text
    msgInBg: p.surface2, msgOutBg: mix(p.accent_row, p.accent_dim, 0.35), msgInBgSelected: p.accent_dim, msgOutBgSelected: p.accent_dim,
    msgServiceBgSelected: p.accent_dim, notificationsBoxScreenBg: p.accent_dim,
    // file circles
    msgFileInBg: a, msgFileInBgOver: over, msgFileInBgSelected: over,
    msgFileOutBg: a, msgFileOutBgOver: over, msgFileOutBgSelected: over,
    historyFileInIconFg: on, historyFileInIconFgSelected: on, historyFileInRadialFg: on,
    historyFileInRadialFgSelected: on, historyFileOutIconFg: on, historyFileOutIconFgSelected: on,
    historyFileOutRadialFg: on, historyFileOutRadialFgSelected: on,
    // calls: the bar is the accent, answering is green
    callBarBg: a, callBarFg: on, callBarMuteRipple: press,
    callAnswerBg: p.green, callAnswerRipple: p.green_b, callAnswerBgOuter: p.green + "26",
    // quiet surfaces where the night theme has a blue block or (menu hover) plain white
    mainMenuCoverBg: p.surface2, mainMenuCoverFg: ink, mainMenuCloudBg: p.surface3,
    menuBgOver: p.surface2,
    titleButtonCloseBgOver: p.red, titleButtonCloseBgActiveOver: p.red,
  });
  return out;
}

/** The palette as Telegram reads it: comment lines, then one "name: value;" row per colour. */
export function colorsFile({ p, params }: Ctx): string {
  const head: string[] = params.header;
  return head.map((l) => "// " + l.replaceAll("{title}", p.title).replaceAll("{about}", p.about) + "\n").join("")
    + Object.entries(telegramPalette(p)).map(([k, v]) => `${k}: ${v};\n`).join("");
}

export const gen: Gen = {
  id: "telegram",
  // header: the comment lines the palette opens with ({title} and {about} are the theme's)
  params: { header: ["POI {title} for Telegram Desktop: {about}", "Recoloured from Telegram Desktop's night palette."] },
  files(ctx) {
    const { p } = ctx;
    const data = zip([
      { name: "colors.tdesktop-theme", data: new TextEncoder().encode(colorsFile(ctx)) },
      { name: "background.png", data: png(1, 1, p.bg) },
    ]);
    return [{ path: `${p.id}.tdesktop-theme`, data }];
  },
};
