import { test } from "node:test";
import assert from "node:assert/strict";
import { inflateSync, crc32 } from "node:zlib";
import { LIST } from "../src/ports/gens-terminal.ts";
import { palette, THEMES, type ThemeKey } from "../src/core/tokens.ts";
import type { Gen, GenFile } from "../src/core/port.ts";
import { crc32 as ourCrc32 } from "../src/ports/telegram/pack.ts";
import { BANNED } from "./banned.ts";

const IDS = ["herdr", "claude-code", "fzf", "atuin", "btop", "fastfetch", "starship", "zed", "alma", "chrome", "telegram"];

const run = (g: Gen, theme: ThemeKey): GenFile[] => g.files({ theme, p: palette(theme), params: { ...(g.params ?? {}) } });
// a zip here is stored, so its text members are readable in the bytes as they are
const asText = (f: GenFile) => (typeof f.data === "string" ? f.data : new TextDecoder("latin1").decode(f.data));
const gen = (id: string) => LIST.find((g) => g.id === id)!;

/** The members of a stored zip, read from its central directory. */
function unzip(buf: Uint8Array): Record<string, Uint8Array> {
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength), out: Record<string, Uint8Array> = {};
  const eocd = buf.length - 22;
  assert.equal(dv.getUint32(eocd, true), 0x06054b50, "end of central directory");
  let at = dv.getUint32(eocd + 16, true);
  for (let n = dv.getUint16(eocd + 10, true); n > 0; n--) {
    assert.equal(dv.getUint32(at, true), 0x02014b50, "central directory entry");
    assert.equal(dv.getUint16(at + 10, true), 0, "stored");
    const size = dv.getUint32(at + 20, true), nlen = dv.getUint16(at + 28, true), local = dv.getUint32(at + 42, true);
    const name = new TextDecoder().decode(buf.subarray(at + 46, at + 46 + nlen));
    assert.equal(dv.getUint32(local, true), 0x04034b50, "local header");
    const start = local + 30 + dv.getUint16(local + 26, true) + dv.getUint16(local + 28, true);
    out[name] = buf.subarray(start, start + size);
    assert.equal(dv.getUint32(at + 16, true), crc32(out[name]), `crc of ${name}`);
    at += 46 + nlen;
  }
  return out;
}

test("the terminal section registers its generators", () => {
  assert.deepEqual(LIST.map((g) => g.id), IDS);
});

for (const g of LIST) {
  for (const theme of THEMES) {
    test(`${g.id} ${theme}: files, twice the same, nothing private`, () => {
      const a = run(g, theme), b = run(g, theme);
      assert.ok(a.length > 0, "returns files");
      assert.deepEqual(a, b);
      assert.equal(new Set(a.map((f) => f.path)).size, a.length, "no path twice");
      for (const f of a) {
        assert.ok(f.data.length > 0, `${f.path} is empty`);
        assert.doesNotMatch(f.path, BANNED);
        assert.doesNotMatch(asText(f), BANNED, f.path);
      }
    });
  }
}

test("every colour a text file names is this theme's own", () => {
  // a colour of one theme showing up in the other's files would mean a literal slipped in
  for (const id of ["herdr", "fzf", "atuin", "btop"]) {
    const [m, s] = THEMES.map((t) => new Set(run(gen(id), t).flatMap((f) => asText(f).match(/#[0-9a-f]{6}/g) ?? [])));
    const own = (t: ThemeKey) => new Set(JSON.stringify(palette(t)).match(/#[0-9a-f]{6}/g));
    for (const c of m) assert.ok(own("machine").has(c) || c === "#ffffff", `${id} machine: ${c}`);
    for (const c of s) assert.ok(own("samaritan").has(c) || c === "#ffffff", `${id} samaritan: ${c}`);
  }
});

test("json outputs parse, and the recoloured themes keep none of the base theme's names", () => {
  for (const theme of THEMES) {
    const p = palette(theme);
    for (const id of ["claude-code", "zed", "alma", "chrome"]) {
      for (const f of run(gen(id), theme)) if (f.path.endsWith(".json")) JSON.parse(asText(f));
    }
    const zed = JSON.parse(asText(run(gen("zed"), theme)[0]));
    assert.equal(zed.name, p.title);
    assert.equal(zed.themes[0].name, p.title);
    assert.equal(zed.themes[0].style.syntax.keyword.color, p.keyword);
    const alma = JSON.parse(asText(run(gen("alma"), theme)[0]));
    assert.deepEqual([alma.name, alma.displayName, alma.base16.base0E], [p.id, p.title, p.keyword]);
    const fast = run(gen("fastfetch"), theme);
    const cfg = JSON.parse(asText(fast[0]).split("\n").slice(1).join("\n"));
    assert.ok(cfg.logo.source.endsWith("/" + fast[1].path), "the config names the logo file it comes with");
  }
});

test("fastfetch's own logo is four corners around a point, the same for both themes", () => {
  const drawing = [
    "$1┏━━         ━━┓",
    "$1┃             ┃",
    "",
    "       $2●",
    "",
    "$1┃             ┃",
    "$1┗━━         ━━┛",
  ];
  for (const theme of THEMES) {
    const [cfg, logo] = run(gen("fastfetch"), theme);
    assert.deepEqual(asText(logo).split("\n"), [...drawing, ""]);
    assert.match(asText(cfg).split("\n")[0], /four corners around a point/);
  }
  // a drawing per theme, by its key
  const [, mine] = gen("fastfetch").files({ theme: "samaritan", p: palette("samaritan"),
    params: { ...gen("fastfetch").params, logo: { machine: ["$1a"], samaritan: ["$1b", "$2c"] } } });
  assert.equal(asText(mine), "$1b\n$2c\n");
});

test("alma writes its light plugin only for a theme with classic windows", () => {
  const paths = (t: ThemeKey) => run(gen("alma"), t).map((f) => f.path);
  assert.deepEqual(paths("machine"), ["poi-machine.json", "plugins/poi-light/manifest.json", "plugins/poi-light/main.js"]);
  assert.deepEqual(paths("samaritan"), ["poi-samaritan.json"]);
});

test("atuin's theme name is its file name", () => {
  const [f] = gen("atuin").files({ theme: "machine", p: palette("machine"), params: { name: "mine" } });
  assert.equal(f.path, "mine.toml");
  assert.match(asText(f), /^name = "mine"$/m);
});

test("telegram: a stored zip holding the palette and a one-pixel PNG of the background", () => {
  assert.equal(ourCrc32(new TextEncoder().encode("123456789")), 0xcbf43926);
  for (const theme of THEMES) {
    const p = palette(theme), [f] = run(gen("telegram"), theme);
    assert.equal(f.path, `${p.id}.tdesktop-theme`);
    const members = unzip(f.data as Uint8Array);
    assert.deepEqual(Object.keys(members), ["colors.tdesktop-theme", "background.png"]);
    const rows = new TextDecoder().decode(members["colors.tdesktop-theme"]).split("\n").filter((l) => l && !l.startsWith("//"));
    // the night palette's 467 rows, plus the ones the generator sets that the night palette has not
    assert.ok(rows.length >= 467, `${rows.length} rows`);
    assert.equal(new Set(rows.map((r) => r.split(":")[0])).size, rows.length, "no name twice");
    for (const r of rows) assert.match(r, /^\w+: #[0-9a-f]{6}([0-9a-f]{2})?;$/);
    assert.ok(rows.includes(`windowBgActive: ${p.accent};`));
    // the PNG: signature, IHDR 1x1 8-bit RGB, an IDAT that inflates to a filter byte and the background, IEND
    const png = members["background.png"], dv = new DataView(png.buffer, png.byteOffset, png.byteLength);
    assert.deepEqual([...png.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const chunks: Record<string, Uint8Array> = {};
    for (let at = 8; at < png.length;) {
      const n = dv.getUint32(at), tag = new TextDecoder().decode(png.subarray(at + 4, at + 8));
      chunks[tag] = png.subarray(at + 8, at + 8 + n);
      assert.equal(dv.getUint32(at + 8 + n), crc32(png.subarray(at + 4, at + 8 + n)), `crc of ${tag}`);
      at += 12 + n;
    }
    assert.deepEqual(Object.keys(chunks), ["IHDR", "IDAT", "IEND"]);
    assert.deepEqual([...chunks.IHDR], [0, 0, 0, 1, 0, 0, 0, 1, 8, 2, 0, 0, 0]);
    const bg = [1, 3, 5].map((i) => parseInt(p.bg.slice(i, i + 2), 16));
    assert.deepEqual([...inflateSync(chunks.IDAT)], [0, ...bg]);
  }
});
