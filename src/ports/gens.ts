// Every generator, by id. Each section keeps its own list so the sections can be worked on side by side.
import type { Gen } from "../core/port.ts";
import { gen as ghostty } from "./ghostty/gen.ts";
import { LIST as terminal } from "./gens-terminal.ts";
import { LIST as kde } from "./gens-kde.ts";
import { LIST as wall } from "./gens-wall.ts";
import { LIST as iconsLine } from "./gens-icons-line.ts";
import { LIST as iconsClassic } from "./gens-icons-classic.ts";
import { LIST as fresh } from "./gens-new.ts";
import { LIST as web } from "./gens-web.ts";

const LIST: Gen[] = [ghostty, ...terminal, ...kde, ...wall, ...iconsLine, ...iconsClassic, ...fresh, ...web];
export const GENS: Record<string, Gen> = Object.fromEntries(LIST.map((g) => [g.id, g]));

import type { GenFile } from "../core/port.ts";
import { palette, type Naming, type ThemeKey } from "../core/tokens.ts";

/** Generators whose one set of files carries both themes: asked for either theme, they answer the same. */
export const BOTH_IN_ONE = new Set(["windows-terminal", "vscode", "css", "tailwind"]);

/** Runs one generator for one theme. Empty when the generator has nothing for that theme. */
export function run(id: string, theme: ThemeKey, params: Record<string, any> = {}, naming: Partial<Naming> = {}): GenFile[] {
  const g = GENS[id];
  if (!g) throw new Error(`no generator ${id}`);
  if (g.themes && !g.themes.includes(theme)) {
    if (!BOTH_IN_ONE.has(id)) return [];
    theme = g.themes[0];
  }
  return g.files({ theme, p: palette(theme, naming), params: { ...(g.params ?? {}), ...params } });
}
