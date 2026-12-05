import { text, type Ctx, type Gen } from "../../core/port.ts";
import { pyFixed } from "../../core/py.ts";
import { LANDS } from "./lands.ts";

const f0 = (x: number) => pyFixed(x, 0), f1 = (x: number) => pyFixed(x, 1), f2 = (x: number) => pyFixed(x, 2);
const len = (s: string) => [...s].length;
// names and sizes are typed by whoever runs this: they go into the SVG as text, never as markup
const esc = (s: unknown) => String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]!);

/** Machine: on the left a device panel like an old control panel (etched group boxes with their names on the
 *  frame line, the themes as radio buttons, this computer's name and screen in sunken fields, the machines in a
 *  banded table with this one's row selected); on the right the corner bracket boxes, one in the accent with a
 *  tag. Every length is in u, the picture's height over 1920. */
function machineWall({ p, params }: Ctx, W: number, H: number): string {
  const host: string = params.host, row: string = params.row ?? host;
  const screen: string = params.screen ?? `${W} × ${H}`;
  const fleet: [string, string][] = params.fleet ?? [[row, "This computer"]];
  const themes: [string, boolean][] = [[p.title, true], ...(params.otherThemes as string[]).map((t): [string, boolean] => [t, false])];
  const u = H / 1920, w = p.wall;
  const sw = Math.max(1.0, 1.5 * u);
  const o = [`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`,
    `<defs><pattern id="scan" width="${f2(4 * u)}" height="${f2(4 * u)}" patternUnits="userSpaceOnUse">`
    + `<rect width="${f2(4 * u)}" height="${f2(u)}" fill="${p.ink}" opacity="0.035"/></pattern></defs>`,
    `<rect width="${W}" height="${H}" fill="${w.face}"/>`];
  const fs = 24 * u;
  const sans = `font-family="IBM Plex Sans" font-size="${f1(fs)}"`;
  const mono = `font-family="IBM Plex Mono" font-size="${f1(fs)}"`;

  const label = (x: number, y: number, t: string, fill: string, font = sans, extra = "") =>
    o.push(`<text x="${f1(x)}" y="${f1(y)}" ${font} fill="${fill}"${extra}>${esc(t)}</text>`);

  function etched(x: number, y: number, bw: number, bh: number, name: string) {
    // an etched line is a dark line with a light one 1.5px below and right of it
    for (const [d, c] of [[sw, w.etch_lt], [0, w.etch_dk]] as [number, string][])
      o.push(`<rect x="${f1(x + d)}" y="${f1(y + d)}" width="${f1(bw)}" height="${f1(bh)}" fill="none" `
        + `stroke="${c}" stroke-width="${f2(sw)}"/>`);
    const lw = len(name) * fs * 0.56 + 16 * u;
    o.push(`<rect x="${f1(x + 18 * u)}" y="${f1(y - fs * 0.6)}" width="${f1(lw)}" height="${f1(fs * 1.2)}" `
      + `fill="${w.face}"/>`);
    label(x + 26 * u, y + fs * 0.35, name, w.label);
  }

  function sunken(x: number, y: number, bw: number, bh: number, fill: string) {
    o.push(`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(bw)}" height="${f1(bh)}" fill="${fill}"/>`);
    o.push(`<path d="M${f1(x)} ${f1(y + bh)}V${f1(y)}H${f1(x + bw)}" fill="none" stroke="${w.etch_dk}" `
      + `stroke-width="${f2(sw)}"/>`);
    o.push(`<path d="M${f1(x + bw)} ${f1(y)}V${f1(y + bh)}H${f1(x)}" fill="none" stroke="${w.etch_lt}" `
      + `stroke-width="${f2(sw)}"/>`);
  }

  function radio(cx: number, cy: number, name: string, on: boolean) {
    const r = 11 * u;
    o.push(`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="${w.field}" stroke="${w.etch_dk}" `
      + `stroke-width="${f2(sw)}"/>`);
    // the light half of the ring, bottom right, so the button reads as pressed into the panel
    const a = r + sw / 2;
    o.push(`<path d="M${f1(cx + a * 0.707)} ${f1(cy - a * 0.707)}A${f1(a)} ${f1(a)} 0 0 1 `
      + `${f1(cx - a * 0.707)} ${f1(cy + a * 0.707)}" fill="none" stroke="${w.label}" stroke-opacity="0.7" `
      + `stroke-width="${f2(sw)}"/>`);
    if (on) o.push(`<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(5 * u)}" fill="${p.accent}"/>`);
    label(cx + 24 * u, cy + fs * 0.35, name, on ? w.text : w.label);
  }

  // wide enough for a long machine name; on a 3:2 screen it still ends before the tagged box (1155u)
  const x0 = 120 * u, gw = 940 * u;
  // Theme: the themes there are, this one chosen; two to a column
  let y = 190 * u;
  etched(x0, y, gw, 190 * u, "Theme");
  themes.forEach(([t, on], i) => radio(x0 + (48 + 360 * Math.floor(i / 2)) * u, y + (72 + 64 * (i % 2)) * u, t, on));
  // This computer: name and screen in sunken fields
  y = 480 * u;
  etched(x0, y, gw, 190 * u, "This computer");
  ([["Host", row], ["Screen", screen]] as [string, string][]).forEach(([k, v], i) => {
    const fy = y + (44 + 66 * i) * u;
    label(x0 + 36 * u, fy + 31 * u, k, w.label);
    sunken(x0 + 180 * u, fy, 560 * u, 44 * u, w.field);
    label(x0 + 196 * u, fy + 31 * u, v, w.text, mono);
  });
  // Machines: a banded table, this computer's row selected (darker, its number in the accent)
  y = 770 * u;
  const rh = 56 * u;
  const th = rh * (fleet.length + 1);
  etched(x0, y, gw, th + 72 * u, "Machines");
  const tx = x0 + 30 * u, tw = gw - 60 * u, ty = y + 40 * u;
  const cols = [0, 76 * u, 540 * u];
  o.push(`<rect x="${f1(tx)}" y="${f1(ty)}" width="${f1(tw)}" height="${f1(rh)}" fill="${w.head}"/>`);
  ["Seq", "Host", "Role"].forEach((t, i) => label(tx + cols[i] + 14 * u, ty + 37 * u, t, w.text, sans, ' font-weight="600"'));
  fleet.forEach(([name, role], i) => {
    const ry = ty + rh * (i + 1), on = name === row;
    const fill = on ? w.sel : i % 2 === 0 ? w.band : w.band2;
    o.push(`<rect x="${f1(tx)}" y="${f1(ry)}" width="${f1(tw)}" height="${f1(rh)}" fill="${fill}"/>`);
    const tc = on ? p.ink : w.text;
    label(tx + cols[0] + 14 * u, ry + 37 * u, String(i + 1), on ? p.accent : w.label, mono);
    label(tx + cols[1] + 14 * u, ry + 37 * u, name, tc, mono);
    label(tx + cols[2] + 14 * u, ry + 37 * u, role, tc, sans);
  });
  sunken(tx, ty, tw, th, "none");

  function box(cx: number, cy: number, s: number, col: string, tag?: string) {
    const x = cx - s / 2, y = cy - s / 2, a = s * 0.13, t = Math.max(2.0, 3 * u);
    o.push(`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(s)}" height="${f1(s)}" fill="none" stroke="${col}" `
      + `stroke-opacity="0.6" stroke-width="${f2(1.4 * u)}" stroke-dasharray="${f1(7 * u)} ${f1(7 * u)}"/>`);
    for (const [sx, sy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const px = x + sx * s, py = y + sy * s;
      o.push(`<rect x="${f1(px - sx * a)}" y="${f1(py - sy * t)}" width="${f1(a)}" height="${f1(t)}" fill="${col}"/>`);
      o.push(`<rect x="${f1(px - sx * t)}" y="${f1(py - sy * a)}" width="${f1(t)}" height="${f1(a)}" fill="${col}"/>`);
    }
    const k = 10 * u;
    for (const [mx, my, mw, mh] of [[cx - t / 4, y, t / 2, k], [cx - t / 4, y + s - k, t / 2, k],
      [x, cy - t / 4, k, t / 2], [x + s - k, cy - t / 4, k, t / 2]])
      o.push(`<rect x="${f1(mx)}" y="${f1(my)}" width="${f1(mw)}" height="${f1(mh)}" fill="${col}"/>`);
    if (tag) {
      const lw = (len(tag) * 0.78 + 1.4) * fs, lh = fs * 1.7;
      const lx = x + s + 12 * u, ly = y;
      o.push(`<rect x="${f1(lx)}" y="${f1(ly)}" width="${f1(lw)}" height="${f1(lh)}" fill="${col}"/>`);
      o.push(`<text x="${f1(lx + lw / 2)}" y="${f1(ly + lh * 0.69)}" text-anchor="middle" `
        + `font-family="Jost" font-weight="600" font-size="${f1(fs)}" letter-spacing="${f1(fs * 0.16)}" `
        + `fill="${p.on_accent}">${esc(tag)}</text>`);
    }
  }

  box(W * 0.66, H * 0.40, 500 * u, p.ink);
  box(W * 0.46, H * 0.60, 340 * u, p.accent, params.tag);
  box(W * 0.84, H * 0.68, 180 * u, p.ink);
  // status strip: large letters over a white band with small dark letters
  const sx = 120 * u, sy = H - 270 * u, hs = 52 * u;
  o.push(`<text x="${f1(sx)}" y="${f1(sy)}" font-family="Jost" font-weight="600" font-size="${f1(hs)}" `
    + `letter-spacing="${f1(hs * 0.14)}" fill="${p.ink}">${esc(host)}</text>`);
  const bw = 400 * u, bh = 34 * u, bfs = 17 * u;
  o.push(`<rect x="${f1(sx)}" y="${f1(sy + 22 * u)}" width="${f1(bw)}" height="${f1(bh)}" fill="${p.ink}"/>`);
  o.push(`<text x="${f1(sx + 14 * u)}" y="${f1(sy + 22 * u + bh * 0.68)}" font-family="IBM Plex Mono" `
    + `font-weight="600" font-size="${f1(bfs)}" letter-spacing="${f1(bfs * 0.13)}" `
    + `fill="${p.on_accent}">SYSTEM ONLINE</text>`);
  o.push(`<rect width="${W}" height="${H}" fill="url(#scan)"/>`);
  o.push("</svg>");
  return o.join("\n") + "\n";
}

/** Samaritan: a map (soft-edged land with street grids, a survey grid with a cross at every crossing) and a
 *  name tag in the accent for every node. */
function samaritanWall({ p, params }: Ctx, W: number, H: number): string {
  const hosts: [string, number, number][] = params.hosts ?? [[params.host, 0.44, 0.46]];
  const u = H / 1920, TAU = 2 * Math.PI;
  const o = [`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`, "<defs>",
    `<pattern id="scan" width="${f2(4 * u)}" height="${f2(4 * u)}" patternUnits="userSpaceOnUse">`
    + `<rect width="${f2(4 * u)}" height="${f2(u)}" fill="#000000" opacity="0.22"/></pattern>`,
    '<radialGradient id="vig" cx="50%" cy="50%" r="72%"><stop offset="55%" stop-color="#000000" '
    + 'stop-opacity="0"/><stop offset="100%" stop-color="#000000" stop-opacity="0.7"/></radialGradient>'];
  // Land: a handful of soft-edged shapes; each gets a street grid at its own angle.
  const lands = LANDS.map((land, i) => {
    const cx = land.x * W, cy = land.y * H, r = land.r * H, ph = land.phases;
    const pts: string[] = [];
    for (let k = 0; k < 72; k++) {
      const a = TAU * k / 72;
      const rr = r * (1 + 0.16 * Math.sin(2 * a + ph[0]) + 0.11 * Math.sin(3 * a + ph[1])
        + 0.07 * Math.sin(5 * a + ph[2]) + 0.04 * Math.sin(9 * a + ph[3]));
      pts.push(`${f0(cx + rr * Math.cos(a) * 1.25)},${f0(cy + rr * Math.sin(a))}`);
    }
    o.push(`<clipPath id="land${i}"><polygon points="${pts.join(" ")}"/></clipPath>`);
    return { i, cx, cy, r, pts: pts.join(" "), ang: land.angle, step: land.step * u };
  });
  o.push("</defs>");
  o.push(`<rect width="${W}" height="${H}" fill="${p.bg}"/>`);
  for (const { i, cx, cy, r, pts, ang, step } of lands) {
    o.push(`<polygon points="${pts}" fill="${p.surface3}" stroke="${p.ink}" stroke-opacity="0.16" `
      + `stroke-width="${f2(1.2 * u)}"/>`);
    const g = [`<g clip-path="url(#land${i})"><g transform="rotate(${f1(ang)} ${f0(cx)} ${f0(cy)})" stroke="${p.ink}">`];
    const n = Math.trunc(2.2 * r / step), span = 1.9 * r;
    for (let k = -n; k <= n; k++) {
      const [op, sw] = k % 6 === 0 ? ["0.26", 1.5 * u] as const : ["0.085", u] as const;
      const d = k * step;
      g.push(`<path d="M${f0(cx - span)} ${f1(cy + d)}H${f0(cx + span)}M${f1(cx + d * 1.3)} ${f0(cy - span)}`
        + `V${f0(cy + span)}" stroke-opacity="${op}" stroke-width="${f2(sw)}" fill="none"/>`);
    }
    g.push("</g></g>");
    o.push(g.join(""));
  }
  // Survey grid with a cross at every crossing.
  const gs = 240 * u;
  const grid: string[] = [], cross: string[] = [];
  for (let x = gs / 2; x < W; x += gs) {
    grid.push(`M${f0(x)} 0V${H}`);
    for (let y = gs / 2; y < H; y += gs)
      cross.push(`M${f1(x - 9 * u)} ${f1(y)}h${f1(18 * u)}M${f1(x)} ${f1(y - 9 * u)}v${f1(18 * u)}`);
  }
  for (let y = gs / 2; y < H; y += gs) grid.push(`M0 ${f0(y)}H${W}`);
  o.push(`<path d="${grid.join("")}" stroke="${p.ink}" stroke-opacity="0.07" stroke-width="${f2(u)}" fill="none"/>`);
  o.push(`<path d="${cross.join("")}" stroke="${p.ink}" stroke-opacity="0.42" stroke-width="${f2(1.4 * u)}" fill="none"/>`);
  // Name tags in the accent, one per node.
  const fs = 25 * u;
  for (const [name, fx, fy] of hosts) {
    const lw = (len(name) * 0.6 + 1.3) * fs * 1.12, lh = fs * 1.55;
    const lx = fx * W, ly = fy * H;
    o.push(`<rect x="${f1(lx)}" y="${f1(ly)}" width="${f1(lw)}" height="${f1(lh)}" fill="${p.accent}"/>`);
    o.push(`<text x="${f1(lx + lw / 2)}" y="${f1(ly + lh * 0.71)}" text-anchor="middle" `
      + `font-family="IBM Plex Mono" font-weight="600" font-size="${f1(fs)}" `
      + `letter-spacing="${f1(fs * 0.12)}" fill="${p.on_accent}">${esc(name)}</text>`);
    o.push(`<rect x="${f1(lx)}" y="${f1(ly + lh + 9 * u)}" width="${f1(lw * 1.5)}" height="${f2(1.6 * u)}" `
      + `fill="${p.ink}" opacity="0.55"/>`);
  }
  o.push(`<rect width="${W}" height="${H}" fill="url(#scan)"/>`);
  o.push(`<rect width="${W}" height="${H}" fill="url(#vig)"/>`);
  o.push("</svg>");
  return o.join("\n") + "\n";
}

export const gen: Gen = {
  id: "wallpaper",
  // width, height: the picture's size in pixels. host: the big name. row: this computer's name in the machine
  // table (host when null). screen: the size text (width × height when null). fleet: the machine table's rows,
  // [name, role] each (one row for this computer when null). hosts: Samaritan's nodes, [name, x, y] with x and y
  // as fractions of the picture (one node named host when null). tag: the word on the accent box of the Machine wallpaper.
  // otherThemes: the themes its list names after its own.
  params: { width: 3840, height: 2160, host: "This computer", row: null, screen: null, fleet: null, hosts: null, tag: "LOCAL", otherThemes: ["Samaritan"] },
  files(ctx) {
    const W = Math.round(Number(ctx.params.width)), H = Math.round(Number(ctx.params.height));
    return [text(`${ctx.p.id}.svg`, ctx.theme === "machine" ? machineWall(ctx, W, H) : samaritanWall(ctx, W, H))];
  },
};
