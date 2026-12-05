// Colour arithmetic shared by every port: relative luminance and contrast as WCAG 2 defines them.
export function lum(hex: string): number {
  const ch = (v: number) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
}

export function contrast(a: string, b: string): number {
  const [la, lb] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (la + 0.05) / (lb + 0.05);
}

/** "r,g,b" in decimal, the form KDE colour schemes and INI files use. */
export function rgb(hex: string): string {
  return [1, 3, 5].map((i) => String(parseInt(hex.slice(i, i + 2), 16))).join(",");
}

export function rgbTriple(hex: string): [number, number, number] {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
}

/** Rime writes colours blue first: #RRGGBB becomes 0xBBGGRR. */
export function bgr(hex: string): string {
  return "0x" + (hex.slice(5, 7) + hex.slice(3, 5) + hex.slice(1, 3)).toUpperCase();
}

/** Squared distance in sRGB, enough to name the nearest token of a stray colour. */
export function distance(a: string, b: string): number {
  const x = rgbTriple(a), y = rgbTriple(b);
  return (x[0] - y[0]) ** 2 + (x[1] - y[1]) ** 2 + (x[2] - y[2]) ** 2;
}

export function normalizeHex(input: string): string | null {
  let h = input.trim().toLowerCase();
  if (!/^#([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(h)) return null;
  if (h.length === 4 || h.length === 5) h = "#" + [...h.slice(1)].map((c) => c + c).join("");
  return h.slice(0, 7);
}
