import { test } from "node:test";
import assert from "node:assert/strict";
import { LIST } from "../src/ports/gens-wall.ts";
import { palette, THEMES } from "../src/core/tokens.ts";
import { BANNED } from "./banned.ts";

// what only a private machine table would hold
const run = (g: (typeof LIST)[number], theme: (typeof THEMES)[number], params: Record<string, any> = {}) =>
  g.files({ theme, p: palette(theme), params: { ...(g.params ?? {}), ...params } });
const str = (d: string | Uint8Array) => (typeof d === "string" ? d : new TextDecoder().decode(d));
const gen = (id: string) => LIST.find((g) => g.id === id)!;

/** Every tag closed in the order it was opened, one root, no stray "<" or ">" in the text between tags. */
function parses(svg: string): string[] {
  const stack: string[] = [], seen: string[] = [];
  let at = 0, roots = 0;
  for (const m of svg.matchAll(/<(\/?)([A-Za-z][\w-]*)((?:\s+[\w:-]+="[^"<]*")*)\s*(\/?)>/g)) {
    assert.doesNotMatch(svg.slice(at, m.index), /[<>]/, `stray bracket before offset ${m.index}`);
    at = m.index + m[0].length;
    if (m[1]) assert.equal(stack.pop(), m[2], `</${m[2]}> closes the wrong tag at offset ${m.index}`);
    else { if (!stack.length) roots++; seen.push(m[2]); if (!m[4]) stack.push(m[2]); }
  }
  assert.doesNotMatch(svg.slice(at), /[<>]/, "stray bracket at the end");
  assert.deepEqual(stack, [], "tags left open");
  assert.equal(roots, 1, "one root element");
  return seen;
}

test("wall: the two generators are registered", () => {
  assert.deepEqual(LIST.map((g) => g.id), ["wallpaper", "kde-aurorae"]);
});

for (const g of LIST) for (const theme of g.themes ?? THEMES) {
  test(`${g.id} ${theme}: writes files, the same twice, nothing private`, () => {
    const a = run(g, theme), b = run(g, theme);
    assert.ok(a.length > 0);
    assert.deepEqual(a, b);
    assert.equal(new Set(a.map((f) => f.path)).size, a.length, "a path written twice");
    for (const f of a) {
      assert.doesNotMatch(f.path, BANNED);
      assert.doesNotMatch(str(f.data), BANNED, f.path);
      assert.doesNotMatch(str(f.data), /NaN|undefined|Infinity|null/, f.path);
      if (f.path.endsWith(".svg")) parses(str(f.data));
    }
  });
}

for (const theme of THEMES) for (const [width, height] of [[1280, 720], [3024, 1964], [7680, 4320]]) {
  test(`wallpaper ${theme} at ${width}×${height}: an SVG of that size`, () => {
    const files = run(gen("wallpaper"), theme, { width, height });
    assert.deepEqual(files.map((f) => f.path), [`${palette(theme).id}.svg`]);
    const svg = str(files[0].data);
    assert.ok(svg.startsWith(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">\n`));
    assert.ok(svg.endsWith("</svg>\n"));
    assert.doesNotMatch(svg, /NaN|undefined|Infinity|null/);
    const tags = parses(svg);
    assert.ok(tags.includes("text") && tags.includes("rect"));
    // the last layers cover the whole picture
    assert.ok(svg.includes(`<rect width="${width}" height="${height}" fill="url(#scan)"/>`));
  });
}

test("wallpaper machine: the defaults name this computer, the theme and a one-row table", () => {
  const p = palette("machine"), svg = str(run(gen("wallpaper"), "machine")[0].data);
  const texts = [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
  assert.deepEqual(texts, ["Theme", p.title, "Samaritan", "This computer", "Host", "This computer", "Screen", "3840 × 2160",
    "Machines", "Seq", "Host", "Role", "1", "This computer", "This computer", "LOCAL", "This computer", "SYSTEM ONLINE"]);
  // the chosen theme is the one radio button with a dot in the accent
  assert.equal(svg.split(`fill="${p.accent}"/>`).length - 1 - 13, 1, "one dot besides the accent box's 13 rects");
});

test("wallpaper machine: host, row, screen, fleet, tag and the other themes are parameters", () => {
  const p = palette("machine");
  const svg = str(run(gen("wallpaper"), "machine", { width: 1920, height: 1080, host: "ALPHA", row: "Alpha box", screen: "a screen",
    fleet: [["Alpha box", "Desk"], ["Beta box", "Shelf"], ["Gamma box", "Attic"]], tag: "ROOT", otherThemes: ["One", "Two", "Three"] })[0].data);
  const texts = [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
  assert.deepEqual(texts, ["Theme", p.title, "One", "Two", "Three", "This computer", "Host", "Alpha box", "Screen", "a screen",
    "Machines", "Seq", "Host", "Role", "1", "Alpha box", "Desk", "2", "Beta box", "Shelf", "3", "Gamma box", "Attic", "ROOT", "ALPHA", "SYSTEM ONLINE"]);
  // only this computer's row is the selected one
  assert.equal(svg.split(`fill="${p.wall.sel}"/>`).length - 1, 1);
  parses(svg);
});

test("wallpaper samaritan: one node by default, as many as hosts names", () => {
  const g = gen("wallpaper"), p = palette("samaritan");
  const tags = (svg: string) => [...svg.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]);
  assert.deepEqual(tags(str(run(g, "samaritan")[0].data)), ["This computer"]);
  const svg = str(run(g, "samaritan", { hosts: [["NORTH", 0.2, 0.3], ["SOUTH", 0.6, 0.7]] })[0].data);
  assert.deepEqual(tags(svg), ["NORTH", "SOUTH"]);
  assert.equal(svg.split(`fill="${p.accent}"/>`).length - 1, 2);
  // five lands, each clipped to its own outline of 72 points
  const lands = [...svg.matchAll(/<clipPath id="land\d"><polygon points="([^"]*)"\/><\/clipPath>/g)];
  assert.equal(lands.length, 5);
  for (const m of lands) assert.equal(m[1].split(" ").length, 72);
});

test("wallpaper: a name with markup in it stays text", () => {
  for (const theme of THEMES) {
    const svg = str(run(gen("wallpaper"), theme, { host: 'A<b>&"c', tag: "<x>", screen: "1 < 2" })[0].data);
    parses(svg);
    assert.ok(svg.includes("A&lt;b&gt;&amp;\"c"));
    assert.doesNotMatch(svg, /<b>|<x>/);
  }
});

test("kde-aurorae: one folder per theme with the frame, four buttons, the metadata and the settings", () => {
  for (const theme of THEMES) {
    const p = palette(theme), files = run(gen("kde-aurorae"), theme);
    assert.deepEqual(files.map((f) => f.path).sort(), ["close.svg", "decoration.svg", "maximize.svg", "metadata.desktop", "minimize.svg",
      "restore.svg", `${p.id}rc`].map((n) => `${p.id}/${n}`).sort());
    const get = (n: string) => str(files.find((f) => f.path === `${p.id}/${n}`)!.data);
    // every element id KWin looks up: nine tiles for each window state, the strip of a maximized window
    const tiles = ["topleft", "top", "topright", "left", "center", "right", "bottomleft", "bottom", "bottomright"];
    const ids = [...get("decoration.svg").matchAll(/<g id="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(ids, [...tiles.map((t) => `decoration-${t}`), ...tiles.map((t) => `decoration-inactive-${t}`),
      "decoration-maximized-center", "decoration-maximized-inactive-center"]);
    // only the focused window carries the corner marks: two arms in each of its four corners
    assert.equal(get("decoration.svg").split(`fill="${p.accent}"/>`).length - 1, 8);
    for (const b of ["close", "maximize", "minimize", "restore"])
      assert.deepEqual([...get(`${b}.svg`).matchAll(/<g id="([^"]+)"/g)].map((m) => m[1]),
        ["active", "hover", "pressed", "deactivated", "inactive", "hover-inactive", "pressed-inactive"].map((s) => `${s}-center`));
    assert.match(get("metadata.desktop"), new RegExp(`^Name=${p.title}$`, "m"));
    assert.match(get("metadata.desktop"), new RegExp(`^X-KDE-PluginInfo-Name=${p.id}$`, "m"));
    // the settings agree with the drawing: the button's size is the button files' size
    const rc = get(`${p.id}rc`), size = get("close.svg").match(/<g id="active-center"[^>]*><rect x="0" y="0" width="(\d+)" height="(\d+)"/)!;
    assert.match(rc, new RegExp(`^ButtonWidth=${size[1]}$`, "m"));
    assert.match(rc, new RegExp(`^ButtonHeight=${size[2]}$`, "m"));
    assert.match(rc, /^ActiveTextColor=\d+,\d+,\d+$/m);
  }
});
