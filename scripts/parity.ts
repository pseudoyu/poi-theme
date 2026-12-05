// Proves the generators against the files a private setup has in daily use: for every entry of its map,
// the generator's output must be the same bytes as the file on disk.
//   POI_ALMA=<dir holding profile.json, map-*.json, scrub-*.json> POI_ALMA_ROOT=<dir the map's paths start at>
//   node scripts/parity.ts [gen id ...] [--list-missing <file with one expected path per line>]
// A map entry: { alma, gen, theme, file, params?, comments?: "#" | "//", unpack?: "zip" }.
//   profile-*.json: { "<gen id>": { param: value } }, the private values of a generator's parameters
//   comments: whole-line comments in that syntax are left out of the comparison on both sides
//   scrub-*.json: [[from, to], ...] replacements applied to the private file before comparing
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import { inflateRawSync } from "node:zlib";
import { GENS } from "../src/ports/gens.ts";
import { palette, type ThemeKey } from "../src/core/tokens.ts";

const dir = process.env.POI_ALMA, root = process.env.POI_ALMA_ROOT;
if (!dir || !root) { console.log("parity: skipped (POI_ALMA and POI_ALMA_ROOT are not set)"); process.exit(0); }
const args = process.argv.slice(2);
const li = args.indexOf("--list-missing");
const expectedList = li >= 0 ? readFileSync(args[li + 1], "utf8").split("\n").filter(Boolean) : null;
const only = new Set(args.filter((a, i) => !a.startsWith("--") && (li < 0 || i !== li + 1)));
const profile = JSON.parse(readFileSync(join(dir, "profile.json"), "utf8"));
const names = readdirSync(dir);
const load = (prefix: string) => names.filter((n) => n.startsWith(prefix) && n.endsWith(".json")).sort().flatMap((n) => JSON.parse(readFileSync(join(dir, n), "utf8")));
const map: any[] = load("map-"), scrubs: [string, string][] = load("scrub-");
// each section adds its generators' private parameters in profile-<section>.json: { "<gen id>": { ... } }
for (const n of names.filter((x) => x.startsWith("profile-") && x.endsWith(".json")).sort())
  for (const [g, v] of Object.entries<any>(JSON.parse(readFileSync(join(dir, n), "utf8")))) profile.params[g] = { ...(profile.params[g] ?? {}), ...v };

const strip = (s: string, mark: string) => s.split("\n").filter((l) => !l.trimStart().startsWith(mark)).join("\n");
function unzip(buf: Uint8Array): Record<string, Uint8Array> {
  const out: Record<string, Uint8Array> = {}, dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  let eocd = buf.length - 22; while (eocd >= 0 && dv.getUint32(eocd, true) !== 0x06054b50) eocd--;
  let at = dv.getUint32(eocd + 16, true);
  for (let n = dv.getUint16(eocd + 10, true); n > 0; n--) {
    const method = dv.getUint16(at + 10, true), csize = dv.getUint32(at + 20, true), nlen = dv.getUint16(at + 28, true);
    const elen = dv.getUint16(at + 30, true), clen = dv.getUint16(at + 32, true), local = dv.getUint32(at + 42, true);
    const name = new TextDecoder().decode(buf.subarray(at + 46, at + 46 + nlen));
    const start = local + 30 + dv.getUint16(local + 26, true) + dv.getUint16(local + 28, true);
    const data = buf.subarray(start, start + csize);
    out[name] = method === 0 ? data : inflateRawSync(data);
    at += 46 + nlen + elen + clen;
  }
  return out;
}
const same = (a: Uint8Array, b: Uint8Array) => a.length === b.length && a.every((v, i) => v === b[i]);

let ok = 0; const bad: string[] = [], cache = new Map<string, any[]>();
const covered = new Set<string>();
for (const e of map) {
  covered.add(e.alma);
  if (only.size && !only.has(e.gen)) continue;
  const g = GENS[e.gen];
  if (!g) { bad.push(`${e.alma}: no generator ${e.gen}`); continue; }
  const params = { ...(g.params ?? {}), ...(profile.params?.[e.gen] ?? {}), ...(e.params ?? {}) };
  const key = e.gen + "|" + e.theme + "|" + JSON.stringify(params);
  if (!cache.has(key)) cache.set(key, g.files({ theme: e.theme as ThemeKey, p: palette(e.theme, profile.naming[e.theme]), params }));
  const f = cache.get(key)!.find((x) => x.path === e.file);
  const path = join(root, e.alma);
  if (!f) { bad.push(`${e.alma}: ${e.gen} wrote no ${e.file} (it wrote ${cache.get(key)!.map((x) => x.path).slice(0, 8).join(", ")}…)`); continue; }
  if (!existsSync(path)) { bad.push(`${e.alma}: not on disk`); continue; }
  const theirs = readFileSync(path), ours = typeof f.data === "string" ? new TextEncoder().encode(f.data) : f.data;
  let equal: boolean, hint = "";
  if (e.unpack === "zip") {
    const a = unzip(theirs), b = unzip(ours);
    const namesA = Object.keys(a).sort().join(), namesB = Object.keys(b).sort().join();
    const diff = Object.keys(a).filter((n) => !b[n] || !(n.endsWith(".png") ? true : same(a[n], b[n])));
    equal = namesA === namesB && diff.length === 0; hint = equal ? "" : `names ${namesA} / ${namesB}; differs: ${diff.join(", ")}`;
  } else if (typeof f.data === "string") {
    let t = theirs.toString("utf8"), o = f.data;
    for (const [from, to] of scrubs) t = t.split(from).join(to);
    if (e.comments) { t = strip(t, e.comments); o = strip(o, e.comments); }
    equal = t === o;
    if (!equal) {
      const tl = t.split("\n"), ol = o.split("\n"); let i = 0; while (i < tl.length && tl[i] === ol[i]) i++;
      hint = `line ${i + 1}\n    theirs: ${JSON.stringify(tl[i]?.slice(0, 200))}\n    ours:   ${JSON.stringify(ol[i]?.slice(0, 200))}`;
    }
  } else { equal = same(theirs, ours); hint = equal ? "" : `${theirs.length} bytes against ${ours.length}`; }
  if (equal) ok++; else bad.push(`${e.alma}: ${hint}`);
}
for (const b of bad.slice(0, 40)) console.log("DIFF " + b);
console.log(`parity: ${ok} the same, ${bad.length} different, ${map.length} mapped`);
if (expectedList) {
  const missing = expectedList.filter((p) => !covered.has(p));
  console.log(`coverage: ${expectedList.length - missing.length} of ${expectedList.length} files mapped`);
  if (process.env.POI_PARITY_VERBOSE) for (const m of missing) console.log("UNMAPPED " + m);
}
process.exit(bad.length ? 1 : 0);
