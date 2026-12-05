// Small pictures of a theme, drawn from its tokens: the palette, a terminal, the candidate window.
import { ansi, palette, surfaces, ROLES, type ThemeKey } from "../core/tokens.ts";
import { contrast } from "../core/color.ts";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const MONO = "'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace";
const doc = (w: number, h: number, body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="${MONO}">${body}</svg>\n`;

/** Every surface's eight roles as swatches, then the terminal's 16 colours. */
export function paletteSvg(theme: ThemeKey): string {
  const p = palette(theme), s = surfaces(theme), names = Object.keys(s), a = ansi(theme);
  const cw = 104, lw = 120, rh = 64, w = lw + cw * ROLES.length + 32, h = 56 + rh * names.length + 72;
  let body = `<rect width="${w}" height="${h}" fill="${p.bg}"/><text x="16" y="30" font-size="13" font-weight="600" fill="${p.accent}" letter-spacing="2">POI ${esc(p.title.toUpperCase())}</text>`;
  ROLES.forEach((r, i) => { body += `<text x="${lw + 16 + i * cw}" y="30" font-size="11" fill="${p.mute}">${r}</text>`; });
  names.forEach((name, row) => {
    const y = 44 + row * rh;
    body += `<text x="16" y="${y + 24}" font-size="12" fill="${p.fg}">${esc(name)}</text>`;
    ROLES.forEach((r, i) => {
      const c = s[name][r], on = contrast(c, "#000000") > contrast(c, "#ffffff") ? "#000000" : "#ffffff";
      body += `<rect x="${lw + 16 + i * cw}" y="${y}" width="${cw - 8}" height="40" fill="${c}" stroke="${p.faint}"/><text x="${lw + 22 + i * cw}" y="${y + 25}" font-size="11" fill="${on}">${c}</text>`;
    });
  });
  const y = 52 + names.length * rh;
  body += `<text x="16" y="${y + 22}" font-size="12" fill="${p.fg}">ansi 0-15</text>`;
  a.forEach((c, i) => { body += `<rect x="${lw + 16 + i * ((cw * ROLES.length - 8) / 16)}" y="${y}" width="${(cw * ROLES.length - 8) / 16}" height="32" fill="${c}"/>`; });
  return doc(w, h, body);
}

/** A terminal window with a few lines in the theme's colours. */
export function terminalSvg(theme: ThemeKey): string {
  const p = palette(theme), a = ansi(theme), w = 640, h = 300;
  const bg = p.term_bg ?? p.bg, fg = p.term_fg ?? p.fg, dim = p.term_dim ?? p.mute;
  const rows: [string, string][][] = [
    [[">#", p.accent], [" git status --short", fg]],
    [[" A", a[10]], ["  ports/rime-weasel/gen.ts", fg]],
    [[" M", a[3]], ["  tokens/" + theme + ".json", fg]],
    [[" D", a[9]], ["  ports/ghostty/old-theme", fg]],
    [[">#", p.accent], [" poi-theme doctor", fg]],
    [[">#  ghostty:" + "-".repeat(12) + "  ", dim], ["Done", a[10]]],
    [[">#  rime-squirrel:" + "-".repeat(6) + "  ", dim], ["Done", a[10]]],
    [[">#", p.accent], [" ", fg]],
  ];
  let body = `<rect width="${w}" height="${h}" fill="${bg}"/><rect width="${w}" height="24" fill="${p.bg}"/><text x="10" y="16" font-size="11" font-weight="600" fill="${p.accent}">Terminal</text>`;
  rows.forEach((row, i) => {
    body += `<text x="14" y="${52 + i * 22}" font-size="13" xml:space="preserve">` + row.map(([txt, c]) => `<tspan fill="${c}">${esc(txt)}</tspan>`).join("") + "</text>";
  });
  body += `<rect x="38" y="${52 + 7 * 22 - 12}" width="8" height="15" fill="${p.accent}"/>`;
  a.forEach((c, i) => { body += `<rect x="${i * (w / 16)}" y="${h - 14}" width="${w / 16}" height="14" fill="${c}"/>`; });
  return doc(w, h, body);
}

/** The Rime candidate window as the three front ends draw it from the theme. */
export function imeSvg(theme: ThemeKey): string {
  const p = palette(theme), w = 420, h = 110, cands = ["主题", "主体", "祝", "主", "住"];
  let body = `<rect width="${w}" height="${h}" fill="${p.bg}"/><rect x="20" y="20" width="${w - 40}" height="70" fill="${p.panel}" stroke="${p.faint}" stroke-width="2"/><text x="32" y="42" font-size="13" fill="${p.accent}">zhu ti</text>`;
  let x = 28;
  cands.forEach((c, i) => {
    const cw = 30 + c.length * 18;
    if (i === 0) body += `<rect x="${x}" y="52" width="${cw}" height="30" fill="${p.accent}"/>`;
    body += `<text x="${x + 8}" y="73" font-size="12" fill="${i === 0 ? p.on_accent : p.mute}">${i + 1}</text><text x="${x + 22}" y="73" font-size="16" font-family="'PingFang SC', 'Noto Sans CJK SC', 'Microsoft YaHei', sans-serif" fill="${i === 0 ? p.on_accent : p.hi ?? p.fg}">${c}</text>`;
    x += cw + 4;
  });
  return doc(w, h, body);
}
