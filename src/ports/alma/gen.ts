import { text, type Ctx, type Gen } from "../../core/port.ts";
import type { Pal } from "../../core/tokens.ts";
import { jsonDumps } from "../../core/py.ts";
import base from "./base.json" with { type: "json" };
import { swap } from "../zed/swap.ts";

/** An object of strings on one line with no spaces, the way Alma's own theme files are written. */
const compact = (o: Record<string, string>) =>
  "{" + Object.entries(o).map(([k, v]) => jsonDumps(k) + ":" + jsonDumps(v)).join(",") + "}";

function dark(p: Pal): string {
  const d = JSON.parse(swap(JSON.stringify(base), p));
  d.name = p.id; d.displayName = p.title;
  d.base16.base0E = p.keyword; // keywords
  d.base30.pmenu_bg = p.accent;
  return [
    `{"name":${jsonDumps(d.name)},"displayName":${jsonDumps(d.displayName)},"type":"dark","basedOn":${jsonDumps(d.basedOn)},`,
    `"base30":${compact(d.base30)},`,
    `"base16":${compact(d.base16)}}`,
  ].join("\n") + "\n";
}

/** The light theme, laid over a plain light theme: the classic window colours. Dark buttons with accent text,
 *  accent highlights, the user's turn in the terminal's own colours. Code blocks and Alma's terminal (xterm:
 *  background, then red green yellow blue magenta cyan from the syntax colours, bright black from the comment
 *  colour) share the classic dark colours. */
function lightColors(p: Pal): Record<string, string> {
  const k = p.classic, c = { ...k, ...(p.alma ?? {}) };
  return {
    // card is also the floating sidebar (the thread list): the window's own face
    background: c.face, foreground: c.tx, card: c.face, cardForeground: c.tx,
    popover: c.field, popoverForeground: c.tx,
    primary: c.title, primaryForeground: c.title_tx,
    secondary: c.muted, secondaryForeground: c.tx, muted: c.muted, mutedForeground: c.tx2,
    accent: p.accent, accentForeground: p.on_accent,
    error: c.neg, destructive: c.neg, destructiveForeground: "#ffffff",
    border: c.lo, input: c.lo, ring: c.title,
    sidebar: c.face2, sidebarForeground: c.tx, sidebarPrimary: c.title,
    sidebarPrimaryForeground: c.title_tx, sidebarAccent: p.accent,
    sidebarAccentForeground: p.on_accent, sidebarBorder: c.lo, sidebarRing: c.title,
    chart1: k.link, chart2: k.pos, chart3: k.neg, chart4: k.neu, chart5: k.visited,
    chatUserBg: p.term_bg, chatUserForeground: p.term_fg,
    syntaxBg: c.field, syntaxFg: c.tx, syntaxComment: c.tx2,
    syntaxVariable: c.neg, syntaxConstant: c.neu, syntaxString: c.pos,
    syntaxRegex: c.cyan, syntaxFunction: c.link, syntaxKeyword: c.visited,
    syntaxClass: c.neu, syntaxTag: c.neg, syntaxAttribute: c.link,
    syntaxSelection: p.accent,
  };
}

/** A theme plugin for ~/.config/alma/plugins/poi-light, applied over a plain light theme. */
function plugin({ p, params }: Ctx) {
  const manifest = {
    id: "poi-light", name: "POI Light", version: "1.3.0",
    description: String(params.pluginDescription).replaceAll("{title}", p.title),
    author: "pseudoyu", main: "main.js", engines: { alma: ">=0.4.0" }, type: "theme",
    contributes: { themes: [{ id: "poi-light", label: "POI Light", type: "light", colors: lightColors(p) }] },
  };
  return [
    text("plugins/poi-light/manifest.json", jsonDumps(manifest, { indent: 2 }) + "\n"),
    text("plugins/poi-light/main.js", "// Colours only: the theme is in manifest.json.\n"
      + "export async function activate() {\n  return { dispose() {} };\n}\n"),
  ];
}

export const gen: Gen = {
  id: "alma",
  // pluginDescription: the light plugin's description in its manifest ({title} is the theme's title)
  params: { pluginDescription: "{title}'s beige classic windows." },
  files(ctx) {
    const { p } = ctx;
    // the dark theme for every palette; the light plugin only where the palette has classic windows
    return [text(`${p.id}.json`, dark(p)), ...(p.classic ? plugin(ctx) : [])];
  },
};
