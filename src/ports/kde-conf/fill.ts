import type { Pal } from "../../core/tokens.ts";

/** Puts the theme's names into a parameter's text: {id}, {key}, {scheme}, {title}. */
export function fill(template: string, p: Pal): string {
  return template.replace(/\{(id|key|scheme|title)\}/g, (_, k) => p[k]);
}
