import { test } from "node:test";
import assert from "node:assert/strict";
import { LIST } from "../src/ports/gens-icons-line.ts";
import { palette, THEMES } from "../src/core/tokens.ts";
import { APPS, LAUNCHER } from "../src/ports/icons-line/gen.ts";
import { GLYPHS } from "../src/ports/icons-line/glyphs.ts";
import { BANNED } from "./banned.ts";

const run = (g: (typeof LIST)[number], theme: (typeof THEMES)[number], params: Record<string, any> = {}) =>
  g.files({ theme, p: palette(theme), params: { ...(g.params ?? {}), ...params } });
const str = (d: string | Uint8Array) => (typeof d === "string" ? d : new TextDecoder().decode(d));

for (const g of LIST) for (const theme of g.themes ?? THEMES) {
  test(`${g.id} ${theme}: writes files, the same twice, nothing private`, () => {
    const a = run(g, theme), b = run(g, theme);
    assert.ok(a.length > 0);
    assert.deepEqual(a, b);
    assert.equal(new Set(a.map((f) => f.path)).size, a.length, "a path written twice");
    for (const f of a) {
      assert.doesNotMatch(f.path, BANNED);
      assert.doesNotMatch(str(f.data), BANNED, f.path);
    }
  });
}

test("icons-line: the theme's folder, its index and one icon per app", () => {
  const g = LIST.find((x) => x.id === "icons-line")!;
  assert.deepEqual(g.themes, ["samaritan"]);
  const p = palette("samaritan"), files = run(g, "samaritan");
  const paths = files.map((f) => f.path);
  assert.ok(paths.every((x) => x.startsWith(p.id + "/")));
  const apps = paths.filter((x) => x.startsWith(`${p.id}/apps/scalable/`)).map((x) => x.split("/").pop()!.replace(/\.svg$/, ""));
  assert.deepEqual(apps.sort(), [...Object.keys(APPS), LAUNCHER].sort());
  const index = str(files.find((f) => f.path === `${p.id}/index.theme`)!.data);
  assert.match(index, new RegExp(`^Name=${p.title}$`, "m"));
  assert.match(index, /^Inherits=Flat-Remix-Red-Dark,breeze-dark,hicolor$/m);
  // every folder the index names holds icons, and every icon sits in one of them
  const dirs = index.match(/^Directories=(.*)$/m)![1].split(",");
  for (const d of dirs) assert.ok(paths.some((x) => x.startsWith(`${p.id}/${d}/`)), d);
  assert.ok(paths.every((x) => x === `${p.id}/index.theme` || dirs.some((d) => x.startsWith(`${p.id}/${d}/`))));
  // the glyphs take the palette's text colour
  for (const f of files.filter((x) => x.path.endsWith(".svg"))) assert.ok(str(f.data).includes(`color:${p.fg};`), f.path);
});

test("icons-line: base and apps are parameters", () => {
  const g = LIST.find((x) => x.id === "icons-line")!, p = palette("samaritan");
  const files = run(g, "samaritan", { base: "Papirus-Dark", apps: { "my-app": "bot" } });
  const index = str(files.find((f) => f.path === `${p.id}/index.theme`)!.data);
  assert.match(index, /^Inherits=Papirus-Dark,breeze-dark,hicolor$/m);
  assert.doesNotMatch(index, /Flat-Remix/);
  const apps = files.filter((f) => f.path.startsWith(`${p.id}/apps/`)).map((f) => f.path);
  assert.deepEqual(apps, [`${p.id}/apps/scalable/my-app.svg`, `${p.id}/apps/scalable/${LAUNCHER}.svg`]);
  assert.ok(str(files.find((f) => f.path.endsWith("/my-app.svg"))!.data).includes(GLYPHS.bot));
  assert.throws(() => run(g, "samaritan", { apps: { "my-app": "no-such-glyph" } }), /no glyph/);
});
