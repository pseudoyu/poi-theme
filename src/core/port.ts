import type { Pal, ThemeKey } from "./tokens.ts";

/** What a generator is handed: the theme's palette and this run's parameters. */
export interface Ctx { theme: ThemeKey; p: Pal; params: Record<string, any> }

/** One file a generator writes. `path` is relative to the generator's own folder for this theme. */
export interface GenFile { path: string; data: string | Uint8Array; mode?: number }

/** A generator: pure, no I/O, the same in Node, a browser and a Worker. */
export interface Gen {
  id: string;
  /** Defaults for ctx.params; a caller's values are laid over them. */
  params?: Record<string, any>;
  /** Themes it has files for; both when absent. */
  themes?: ThemeKey[];
  files(ctx: Ctx): GenFile[];
}

export const text = (path: string, data: string, mode?: number): GenFile => ({ path, data, mode });
