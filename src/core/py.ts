// The generator these ports were first written in was Python. Its outputs are in daily use, so a port is
// proven by writing the same bytes; these helpers reproduce the few places where Python and JavaScript
// disagree about numbers and JSON.

/** Python's round(x): halves go to the even neighbour. */
export function pyRound(x: number): number {
  const f = Math.floor(x), d = x - f;
  if (d < 0.5) return f;
  if (d > 0.5) return f + 1;
  return f % 2 === 0 ? f : f + 1;
}

/** Python's "%.<n>f" % x and f"{x:.<n>f}": correct rounding of the exact binary value, ties to even. */
export function pyFixed(x: number, n: number): string {
  if (!Number.isFinite(x)) return String(x);
  const neg = x < 0 || Object.is(x, -0);
  // BigInt arithmetic on the exact value of the double
  const buf = new DataView(new ArrayBuffer(8)); buf.setFloat64(0, Math.abs(x));
  const hi = buf.getUint32(0), lo = buf.getUint32(4);
  const exp = (hi >>> 20) & 0x7ff;
  let mant = (BigInt(hi & 0xfffff) << 32n) | BigInt(lo);
  let e: number;
  if (exp === 0) e = -1074; else { mant |= 1n << 52n; e = exp - 1075; }
  // value = mant * 2^e; scaled = value * 10^n, rounded half to even
  let num = mant * 10n ** BigInt(n), den = 1n;
  if (e >= 0) num <<= BigInt(e); else den <<= BigInt(-e);
  let q = num / den; const r = num % den;
  if (r * 2n > den || (r * 2n === den && (q & 1n) === 1n)) q += 1n;
  let s = q.toString();
  if (n > 0) { s = s.padStart(n + 1, "0"); s = s.slice(0, -n) + "." + s.slice(-n); }
  return (neg ? "-" : "") + s;
}

/** Python's repr of a float, as json.dumps and str() write it (1.0 stays "1.0"). */
export function pyFloat(x: number): string {
  if (Number.isInteger(x) && Math.abs(x) < 1e16) return x.toFixed(1);
  const s = String(x);
  return s.includes("e") ? s.replace(/e([+-])(\d)$/, "e$10$2") : s;
}

export interface DumpOptions { indent?: number; ensureAscii?: boolean; floats?: Set<string> }

/** json.dumps(obj, indent=..., ensure_ascii=...) with Python's separators. Numbers are written as integers
 *  unless they have a fraction; wrap a value in pyFloatValue() where Python held a float like 1.0. */
export function jsonDumps(value: unknown, opt: DumpOptions = {}): string {
  const ascii = opt.ensureAscii !== false, indent = opt.indent;
  const str = (s: string) => {
    let out = JSON.stringify(s);
    if (ascii) out = out.replace(/[\u007f-￿]/g, (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"));
    return out;
  };
  const walk = (v: unknown, depth: number): string => {
    if (v === null || v === undefined) return "null";
    if (v instanceof PyFloat) return pyFloat(v.value);
    if (typeof v === "string") return str(v);
    if (typeof v === "number") return Number.isInteger(v) ? String(v) : pyFloat(v);
    if (typeof v === "boolean") return v ? "true" : "false";
    const pad = indent === undefined ? "" : "\n" + " ".repeat(indent * (depth + 1));
    const end = indent === undefined ? "" : "\n" + " ".repeat(indent * depth);
    const sep = indent === undefined ? ", " : ",";
    if (Array.isArray(v)) return v.length ? "[" + v.map((x) => pad + walk(x, depth + 1)).join(sep) + end + "]" : "[]";
    const keys = Object.keys(v as object);
    if (!keys.length) return "{}";
    return "{" + keys.map((k) => pad + str(k) + ": " + walk((v as Record<string, unknown>)[k], depth + 1)).join(sep) + end + "}";
  };
  return walk(value, 0);
}

export class PyFloat { value: number; constructor(value: number) { this.value = value; } }
/** Marks a number that Python held as a float, so 1.0 is written "1.0" and not "1". */
export const pyFloatValue = (x: number) => new PyFloat(x);

/** colorsys.rgb_to_hls and hls_to_rgb, on 0..1 values. */
export function rgbToHls(r: number, g: number, b: number): [number, number, number] {
  const maxc = Math.max(r, g, b), minc = Math.min(r, g, b);
  const sumc = maxc + minc, rangec = maxc - minc, l = sumc / 2.0;
  if (minc === maxc) return [0.0, l, 0.0];
  const s = l <= 0.5 ? rangec / sumc : rangec / (2.0 - maxc - minc);
  const rc = (maxc - r) / rangec, gc = (maxc - g) / rangec, bc = (maxc - b) / rangec;
  let h = r === maxc ? bc - gc : g === maxc ? 2.0 + rc - bc : 4.0 + gc - rc;
  h = (((h / 6.0) % 1.0) + 1.0) % 1.0;
  return [h, l, s];
}

export function hlsToRgb(h: number, l: number, s: number): [number, number, number] {
  if (s === 0.0) return [l, l, l];
  const m2 = l <= 0.5 ? l * (1.0 + s) : l + s - l * s, m1 = 2.0 * l - m2;
  const v = (hue: number) => {
    hue = ((hue % 1.0) + 1.0) % 1.0;
    if (hue < 1 / 6) return m1 + (m2 - m1) * hue * 6.0;
    if (hue < 0.5) return m2;
    if (hue < 2 / 3) return m1 + (m2 - m1) * (2 / 3 - hue) * 6.0;
    return m1;
  };
  return [v(h + 1 / 3), v(h), v(h - 1 / 3)];
}
