import type { Pal } from "../../core/tokens.ts";

// The Zed and Alma themes are a base theme (base.json in each folder) with every colour swapped for its
// counterpart in the palette. This is the base theme's own palette: its colour, then the palette name that
// takes its place.
const BASE: Record<string, string> = {
  "#0b0c0e": "bg", "#0e0f12": "bg1", "#121316": "panel", "#16171a": "surface", "#1e2024": "surface2",
  "#26282d": "surface3", "#3a3c42": "faint", "#4a4d54": "faint2", "#6c7079": "comment", "#8a8d94": "mute",
  "#bcbcbc": "ink2", "#d4d4d4": "fg", "#e8e8e8": "ink", "#f2f2f2": "ink", "#7a0e18": "accent_dim",
  "#e0242b": "accent", "#c8102e": "red", "#ff2e3b": "red_b", "#ff5c64": "accent_hi", "#ff6b73": "accent_hi",
  "#6f9e72": "green", "#93c497": "green_b", "#c9a43a": "yellow", "#e6c35c": "warn", "#5276a8": "blue",
  "#7a9dd0": "blue_b", "#8c5f8f": "magenta", "#b385b5": "magenta_b", "#5e9ea0": "cyan", "#88c3c5": "cyan_b",
  "#d9822b": "special",
};

/** Every #rrggbb or #rrggbbaa in the text that the base palette knows becomes the palette's colour; the alpha
 *  stays, and a colour the base palette does not know is left as it is. */
export function swap(source: string, p: Pal): string {
  return source.replace(/#[0-9a-fA-F]{6}(?:[0-9a-fA-F]{2})?\b/g, (m) => {
    const h = m.toLowerCase(), key = BASE[h.slice(0, 7)];
    return key ? p[key] + h.slice(7) : m;
  });
}
