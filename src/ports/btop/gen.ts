import { text, type Gen } from "../../core/port.ts";
import type { Pal } from "../../core/tokens.ts";

type Row = [string, string];
const lines = (rows: Row[]) => rows.map(([k, v]) => `theme[${k}]="${v}"\n`).join("");

function theme(p: Pal): string {
  if (p.data) {
    // A theme with a data window draws btop in it, khaki on dark olive; meters run khaki, amber, red.
    const d = p.data;
    const rows: Row[] = [["main_bg", d.bg], ["main_fg", d.fg], ["title", d.hi], ["hi_fg", d.yellow],
      ["selected_bg", d.sel], ["selected_fg", d.hi], ["inactive_fg", d.dim],
      ["graph_text", d.fg], ["meter_bg", d.meter], ["proc_misc", d.cyan],
      ["cpu_box", d.dim], ["mem_box", d.dim], ["net_box", d.dim], ["proc_box", d.dim],
      ["div_line", d.line]];
    const heat = [d.fg, d.yellow, d.red], flat = (c: string) => [c, c, c];
    const meters: [string, string[]][] = [["temp", heat], ["cpu", heat], ["free", flat(d.green)],
      ["cached", flat(d.blue)], ["available", flat(d.yellow)], ["used", heat],
      ["download", flat(d.blue)], ["upload", flat(d.magenta)], ["process", heat]];
    for (const [k, [a, b, c]] of meters) rows.push([k + "_start", a], [k + "_mid", b], [k + "_end", c]);
    return `# POI ${p.title} for btop: the data window's palette.\n` + lines(rows);
  }
  // Without one, every meter runs grey, then the warning colour (the accent when it is not red), then red.
  const lo = p.ink2, mid = p.key === "samaritan" ? p.warn : p.accent, hi = p.red_b;
  const rows: Row[] = [
    ["main_bg", p.term_bg ?? p.bg], ["main_fg", p.fg], ["title", p.ink], ["hi_fg", p.accent],
    ["selected_bg", p.accent_dim], ["selected_fg", "#ffffff"], ["inactive_fg", p.dimmer],
    ["graph_text", p.ink2], ["meter_bg", p.surface3], ["proc_misc", p.cyan_b],
    ["cpu_box", p.mute], ["mem_box", p.mute], ["net_box", p.mute], ["proc_box", p.mute],
    ["div_line", p.faint],
    ["temp_start", lo], ["temp_mid", mid], ["temp_end", hi],
    ["cpu_start", lo], ["cpu_mid", mid], ["cpu_end", hi],
    ["free_start", p.green], ["free_mid", p.green_b], ["free_end", p.green_b],
    ["cached_start", p.blue], ["cached_mid", p.blue_b], ["cached_end", p.blue_b],
    ["available_start", p.yellow], ["available_mid", p.warn], ["available_end", p.warn],
    ["used_start", lo], ["used_mid", mid], ["used_end", hi],
    ["download_start", p.blue], ["download_mid", p.blue_b], ["download_end", p.blue_b],
    ["upload_start", p.magenta], ["upload_mid", p.magenta_b], ["upload_end", p.magenta_b],
    ["process_start", lo], ["process_mid", mid], ["process_end", hi],
  ];
  return `# POI ${p.title} for btop: the same palette as the terminal theme.\n` + lines(rows);
}

export const gen: Gen = {
  id: "btop",
  files({ p }) { return [text(`${p.id}.theme`, theme(p))]; },
};
