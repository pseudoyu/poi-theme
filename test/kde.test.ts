// The kde section's generators with the public defaults: each returns files, the same on a second run, and
// nothing private is in a path or a file.
import { test } from "node:test";
import assert from "node:assert/strict";
import { LIST } from "../src/ports/gens-kde.ts";
import { palette, THEMES } from "../src/core/tokens.ts";
import { schemeYaml } from "../src/ports/rime-squirrel/gen.ts";
import { bgr } from "../src/core/color.ts";
import { BANNED } from "./banned.ts";


for (const g of LIST) for (const theme of g.themes ?? THEMES) {
  test(`${g.id} ${theme}`, () => {
    const run = () => g.files({ theme, p: palette(theme), params: { ...(g.params ?? {}) } });
    const files = run();
    assert.ok(files.length > 0);
    assert.deepEqual(run(), files);
    assert.equal(new Set(files.map((f) => f.path)).size, files.length);
    for (const f of files) {
      assert.equal(typeof f.data, "string");
      assert.ok((f.data as string).length > 0, f.path);
      assert.doesNotMatch(f.path, BANNED);
      assert.doesNotMatch(f.data as string, BANNED, f.path);
    }
  });
}

test("the public marks are the box, for both themes: no triangle, no side ticks", () => {
  const files = (id: string, theme: "machine" | "samaritan") => {
    const g = LIST.find((x) => x.id === id)!;
    return g.files({ theme, p: palette(theme), params: { ...(g.params ?? {}) } });
  };
  for (const theme of THEMES) {
    const p = palette(theme);
    const svgs = files("kde-boot", theme).filter((f) => f.path.endsWith(".svg"));
    assert.equal(svgs.length, 10);
    for (const f of svgs) {
      assert.doesNotMatch(f.data as string, /polygon|clipPath|<path/, f.path);
      // only axis-aligned rectangles (and the band's text): 8 corner bars, then the progress squares
      assert.equal((f.data as string).split("\n").filter((l) => l.startsWith("<rect") && l.includes('height="5"') !== l.includes('width="5"')).length, 8, f.path);
    }
    const frame0 = svgs.find((f) => f.path === "frame-0.svg")!.data as string;
    assert.ok(frame0.includes(`fill="${p.ink}"`) && !frame0.includes(`fill="${p.accent}"`));
    assert.ok((svgs.find((f) => f.path === "frame-6.svg")!.data as string).includes(`fill="${p.accent}"`));
    const qml = files("kde-splash", theme).find((f) => f.path.endsWith("Splash.qml"))!.data as string;
    assert.doesNotMatch(qml, /Canvas|lineTo|triangle|tick/);
    assert.equal(qml.split("\n").filter((l) => l.includes("color: root.frame }")).length, 8);
    assert.doesNotMatch(files("kde-splash", theme).map((f) => f.data).join(""), /triangle/);
  }
});

test("schemeYaml is the colour scheme block of the Squirrel patch", () => {
  const p = palette("machine");
  const block = schemeYaml(p);
  assert.match(block, /^  preset_color_schemes\/poi_machine:\n    name: Machine\n    author: /);
  assert.ok(block.includes(`    hilited_candidate_back_color: ${bgr(p.accent)}   # ${p.accent}\n`));
  assert.equal(block.split("\n").filter((l) => /_color: 0x[0-9A-F]{6} {3}# #[0-9a-f]{6}$/.test(l)).length, 12);
  const squirrel = LIST.find((g) => g.id === "rime-squirrel")!;
  const whole = squirrel.files({ theme: "machine", p, params: { ...squirrel.params } })[0].data as string;
  assert.ok(whole.includes("  style/color_scheme: poi_machine\n"));
  for (const line of block.split("\n")) assert.ok(whole.includes(line), line);
});
