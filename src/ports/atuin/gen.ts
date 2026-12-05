import { text, type Ctx, type Gen } from "../../core/port.ts";

function theme({ p }: Ctx, name: string): string {
  // atuin's search (Ctrl-R) and stats: titles in ink, what matters in the accent, the rest in the greys.
  const rows: [string, string][] = [
    ["AlertInfo", p.green_b], ["AlertWarn", p.warn], ["AlertError", p.red_b],
    ["Annotation", p.term_dim ?? p.comment], ["Guidance", p.ink2], ["Important", p.accent], ["Title", p.ink],
    ["Muted", p.term_dim ?? p.dimmer], ["SyntaxCommand", p.ink], ["SyntaxFlag", p.cyan_b],
    ["SyntaxString", p.warn], ["SyntaxVariable", p.magenta_b], ["SyntaxOperator", p.mute],
    ["SyntaxComment", p.term_dim ?? p.comment],
  ];
  const head = `# POI ${p.title} for atuin. Put it in ~/.config/atuin/themes as ${name}.toml and name it in\n`
    + `# atuin's config: [theme] name = "${name}"\n`
    + `[theme]\nname = "${name}"\n\n[colors]\n`;
  return head + rows.map(([k, v]) => `${k} = "${v}"\n`).join("");
}

export const gen: Gen = {
  id: "atuin",
  // name: the theme's name inside the file, which atuin wants equal to the file's name; the theme's id when null
  params: { name: null },
  files(ctx) {
    const name: string = ctx.params.name ?? ctx.p.id;
    return [text(`${name}.toml`, theme(ctx, name))];
  },
};
