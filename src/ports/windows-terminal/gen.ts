// Windows Terminal: one JSON fragment holding both colour schemes. Windows Terminal reads every .json in
//   %LOCALAPPDATA%\Microsoft\Windows Terminal\Fragments\poi-theme\
// and lists the schemes by name under Settings, Color schemes; a profile takes one with "colorScheme".
import { text, type Gen } from "../../core/port.ts";
import { ansi, palette, THEMES, type Pal } from "../../core/tokens.ts";

/** Windows Terminal's names for the eight colours, in ANSI order; the bright ones are bright<Name>. */
export const SLOTS = ["black", "red", "green", "yellow", "blue", "purple", "cyan", "white"];
const bright = (s: string) => "bright" + s[0].toUpperCase() + s.slice(1);

export function scheme(p: Pal): Record<string, string> {
  const c = ansi(p.key);
  return {
    name: `POI ${p.title}`,
    background: p.term_bg ?? p.bg, foreground: p.term_fg, cursorColor: p.accent, selectionBackground: p.accent_dim,
    ...Object.fromEntries(SLOTS.map((s, i) => [s, c[i]])),
    ...Object.fromEntries(SLOTS.map((s, i) => [bright(s), c[i + 8]])),
  };
}

export const gen: Gen = {
  id: "windows-terminal",
  // one file carries both themes, so it is written once, for machine
  themes: ["machine"],
  files(ctx) {
    const schemes = THEMES.map((t) => scheme(t === ctx.theme ? ctx.p : palette(t)));
    return [text("poi.json", JSON.stringify({ schemes }, null, 2) + "\n")];
  },
};
