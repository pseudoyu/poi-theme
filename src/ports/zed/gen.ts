import { text, type Gen } from "../../core/port.ts";
import type { Pal } from "../../core/tokens.ts";
import { jsonDumps } from "../../core/py.ts";
import base from "./base.json" with { type: "json" };
import { swap } from "./swap.ts";

function theme(p: Pal): string {
  const d = JSON.parse(swap(JSON.stringify(base), p));
  d.name = p.title;
  const t = d.themes[0];
  t.name = p.title;
  for (const k of ["keyword", "tag"]) t.style.syntax[k].color = p.keyword;
  return jsonDumps(d, { indent: 2 }) + "\n";
}

export const gen: Gen = {
  id: "zed",
  files({ p }) {
    // <id>.json goes in ~/.config/zed/themes; theme-name holds the name Zed's "theme" setting takes for it.
    return [text(`${p.id}.json`, theme(p)), text("theme-name", p.title + "\n")];
  },
};
