// The library: tokens, the generators, the list of ports, and what the installer would do.
export { THEMES, ROLES, SIGNALS, tokens, palette, surfaces, ansi, allColors, webVars, type ThemeKey } from "./core/tokens.ts";
export { contrast, normalizeHex } from "./core/color.ts";
export type { Gen, GenFile } from "./core/port.ts";
export { GENS, run } from "./ports/gens.ts";
export { PORT, PORTS, GROUPS, LANGS, portName, resolveId, type Lang, type Os } from "./ports/manifest.ts";
export { portFiles, plan, changes } from "./install/plan.ts";
export { portMarkdown } from "./ports/page.ts";
export { paletteSvg, terminalSvg, imeSvg } from "./preview/svg.ts";
export { checkColors, wallpaperSvg } from "./mcp/server.ts";
export { DESIGN, VERSION } from "./design.ts";
