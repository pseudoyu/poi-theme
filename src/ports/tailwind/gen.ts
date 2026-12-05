// A Tailwind CSS 4 preset: the theme's roles as utilities (bg-poi-bg, text-poi-text, border-poi-edge),
// each pointing at the custom property, so one class follows all three looks.
import type { Gen } from "../../core/port.ts";
import { text } from "../../core/port.ts";
import { webVars } from "../../core/tokens.ts";
import { tokensCss } from "../css/gen.ts";

const ROLE: Record<string, string> = {
  "desk": "desk", "color-bg": "bg", "color-face": "face", "color-surface": "surface", "color-surface-2": "surface-2",
  "color-fill": "fill", "color-fill-strong": "fill-strong", "color-text": "text", "color-text-secondary": "text-2",
  "color-text-muted": "text-3", "edge-hi": "edge-hi", "edge-lo": "edge-lo", "edge-k": "edge", "color-sel": "accent",
  "color-on-sel": "on-accent", "color-mark": "mark", "color-link": "link", "color-danger": "danger", "color-ok": "ok",
  "color-warn": "warn", "color-term": "term", "color-term-text": "term-text", "color-term-dim": "term-dim",
};

export const gen: Gen = {
  id: "tailwind",
  themes: ["machine"],
  files() {
    const have = webVars("machine", "light");
    const lines = Object.entries(ROLE).filter(([v]) => v in have).map(([v, name]) => `  --color-poi-${name}: var(--${v});`);
    const theme = `@theme inline {\n${lines.join("\n")}\n  --font-poi: var(--font-body);\n  --font-poi-mono: var(--font-mono);\n  --radius-poi: 0px;\n}\n`;
    return [text("poi.css", "/* POI for Tailwind CSS 4: @import \"tailwindcss\"; @import \"poi-theme/tailwind\"; */\n" + tokensCss() + "\n" + theme)];
  },
};
