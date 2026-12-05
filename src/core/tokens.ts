// Reads the token files (Design Tokens format, 2025.10) and hands generators a flat palette.
import machine from "../../tokens/machine.json" with { type: "json" };
import samaritan from "../../tokens/samaritan.json" with { type: "json" };

export type ThemeKey = "machine" | "samaritan";
export const THEMES: ThemeKey[] = ["machine", "samaritan"];
/** The palette a generator reads: colour names to hex, groups as nested objects, plus the theme's names. */
export type Pal = Record<string, any>;
export interface Naming { id: string; title: string; scheme: string; about: string }

const DOCS: Record<ThemeKey, any> = { machine, samaritan };
const EXT = "com.pseudoyu.poi";

export function tokens(theme: ThemeKey): any { return DOCS[theme]; }

export function meta(theme: ThemeKey): Naming & { key: ThemeKey } {
  const m = DOCS[theme].$extensions[EXT];
  return { key: theme, id: m.id, title: m.title, scheme: m.scheme, about: m.about };
}

function hexOf(value: any): string {
  if (typeof value === "string") return value;
  const a = value.alpha;
  return a === undefined ? value.hex : value.hex + Math.round(a * 255).toString(16).padStart(2, "0");
}

/** Follows {a.b.c} aliases to the value they end at. */
export function resolve(theme: ThemeKey, path: string): any {
  let node: any = DOCS[theme];
  for (const part of path.split(".")) { node = node?.[part]; if (node === undefined) throw new Error(`no token ${path} in ${theme}`); }
  const v = node.$value;
  if (typeof v === "string" && /^\{[^}]+\}$/.test(v)) return resolve(theme, v.slice(1, -1));
  return v;
}

/** The flat palette: every colour by name, groups nested, and key, id, title, scheme, about. */
export function palette(theme: ThemeKey, naming: Partial<Naming> = {}): Pal {
  const doc = DOCS[theme], out: Pal = { ...meta(theme), ...naming };
  for (const [k, v] of Object.entries<any>(doc.color)) {
    if (k.startsWith("$")) continue;
    if (v.$value !== undefined) { out[k] = hexOf(v.$value); continue; }
    const group: Pal = {};
    for (const [kk, vv] of Object.entries<any>(v)) if (!kk.startsWith("$")) group[kk] = hexOf(vv.$value);
    out[k] = group;
  }
  // values a group carries that are not colours (herdr's panel takes the terminal's own background: "reset")
  for (const [path, value] of Object.entries<string>(doc.$extensions[EXT].strings ?? {})) {
    const [g, k] = path.split(".");
    out[g] = { ...(out[g] ?? {}), [k]: value };
    // keep the generator's own key order: the string comes first in its group
    out[g] = Object.fromEntries([[k, value], ...Object.entries(out[g]).filter(([x]) => x !== k)]);
  }
  return out;
}

export const ROLES = ["bg", "bg-2", "line", "tx-3", "tx-2", "tx", "accent", "on-accent"] as const;
export const SIGNALS = ["danger", "ok", "warn", "link"] as const;

/** Surface name to role name to hex. */
export function surfaces(theme: ThemeKey): Record<string, Record<string, string>> {
  const out: Record<string, Record<string, string>> = {};
  for (const [s, roles] of Object.entries<any>(DOCS[theme].surface)) {
    out[s] = {};
    for (const r of Object.keys(roles)) if (!r.startsWith("$")) out[s][r] = hexOf(resolve(theme, `surface.${s}.${r}`));
  }
  return out;
}

/** The terminal's 16 colours, 0 to 15. */
export function ansi(theme: ThemeKey): string[] {
  return Array.from({ length: 16 }, (_, i) => hexOf(resolve(theme, `ansi.${i}`)));
}

/** Every colour the theme holds, "group.name" to hex: what check_colors measures a stray colour against. */
export function allColors(theme: ThemeKey): Record<string, string> {
  const out: Record<string, string> = {};
  const walk = (node: any, path: string[]) => {
    for (const [k, v] of Object.entries<any>(node)) {
      if (k.startsWith("$") || typeof v !== "object" || v === null) continue;
      if (v.$value !== undefined) {
        const val = typeof v.$value === "string" && v.$value.startsWith("{") ? null : v.$value;
        if (val && typeof val === "object" && val.hex) out[[...path, k].join(".")] = hexOf(val).slice(0, 7);
      } else walk(v, [...path, k]);
    }
  };
  walk(DOCS[theme].color, ["color"]);
  for (const [look, group] of Object.entries<any>(DOCS[theme].web ?? {})) walk(group, ["web", look]);
  return out;
}

/** The web layer's custom properties for one look ("light", "dark"), name to CSS value. */
export function webVars(theme: ThemeKey, look: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries<any>(DOCS[theme].web?.[look] ?? {})) out[k] = typeof v.$value === "string" ? v.$value : hexOf(v.$value);
  return out;
}
