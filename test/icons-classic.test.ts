import { test } from "node:test";
import assert from "node:assert/strict";
import { LIST } from "../src/ports/gens-icons-classic.ts";
import { APP_DRAWINGS } from "../src/ports/icons-classic/gen.ts";
import { palette, type ThemeKey } from "../src/core/tokens.ts";
import type { Gen, GenFile } from "../src/core/port.ts";
import { BANNED } from "./banned.ts";

const run = (g: Gen, theme: ThemeKey, params: Record<string, any> = {}): GenFile[] =>
  g.files({ theme, p: palette(theme), params: { ...(g.params ?? {}), ...params } });
const gen = LIST.find((g) => g.id === "icons-classic")!;

for (const g of LIST) for (const theme of g.themes ?? (["machine", "samaritan"] as ThemeKey[])) {
  test(`${g.id} ${theme}: writes files, twice the same, nothing private`, () => {
    const a = run(g, theme), b = run(g, theme);
    assert.ok(a.length > 0);
    assert.deepEqual(a, b);
    assert.equal(new Set(a.map((f) => f.path)).size, a.length, "a path is written once");
    for (const f of a) {
      assert.doesNotMatch(f.path, BANNED);
      assert.doesNotMatch(f.data as string, BANNED, f.path);
    }
  });
}

test("icons-classic: by default only system, places, status, actions and generic app icons", () => {
  const paths = run(gen, "machine").map((f) => f.path);
  assert.ok(paths.includes("poi-machine/index.theme"));
  assert.ok(paths.includes("poi-machine/places/scalable/folder.svg"));
  for (const p of paths) assert.doesNotMatch(p, /chrome|slack|telegram|wechat|thunderbird|spotify|1password|launcher\.svg/i);
  assert.equal(paths.filter((p) => p.includes("/apps/")).length, 54);
});

test("icons-classic: the app icons and the inherited themes follow the parameters", () => {
  const files = run(gen, "machine", { apps: { "my-mail": "envelope" }, base: "Adwaita" });
  const apps = files.filter((f) => f.path.includes("/apps/")).map((f) => f.path);
  assert.ok(apps.includes("poi-machine/apps/scalable/my-mail.svg"));
  assert.ok(!apps.includes("poi-machine/apps/scalable/org.kde.dolphin.svg"));
  const index = files.find((f) => f.path.endsWith("index.theme"))!.data as string;
  assert.match(index, /^Inherits=Adwaita,breeze-dark,hicolor$/m);
  assert.match(index, /the rest is Adwaita\.$/m);
  assert.throws(() => run(gen, "machine", { apps: { x: "no-such-drawing" } }), /no drawing/);
});

test("icons-classic: every drawing is well-formed and takes the palette's colours", () => {
  const apps = Object.fromEntries(Object.keys(APP_DRAWINGS).map((k) => ["app-" + k, k]));
  const p = palette("machine");
  // the title strip's text is the same yellow as the accent, so both are swapped
  const swapped = { ...p, accent: "#123456", classic: { ...p.classic, k: "#654321", title_tx: "#123457" } };
  const files = gen.files({ theme: "machine", p: swapped, params: { ...gen.params, apps } });
  for (const f of files.filter((x) => x.path.endsWith(".svg"))) {
    const s = f.data as string;
    assert.ok(s.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">\n<defs>'), f.path);
    assert.ok(s.endsWith("\n</svg>\n"), f.path);
    assert.doesNotMatch(s, /undefined|NaN|\[object/, f.path);
    for (const m of s.matchAll(/url\(#(g\d+)\)/g)) assert.ok(s.includes(`id="${m[1]}"`), f.path);
    assert.ok(!s.includes(p.accent) && !s.includes(p.classic.k), `${f.path} holds a palette colour as a literal`);
  }
});
