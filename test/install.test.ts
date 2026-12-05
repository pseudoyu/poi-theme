// The installer against a temporary home folder: twice gives the same bytes, a kill halfway can be run
// again, and uninstall leaves the folder as it was, byte for byte.
import { test } from "node:test";
import assert from "node:assert/strict";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { Installer, Refused, type Step } from "../src/install/engine.ts";

function home(files: Record<string, string> = {}): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "poi-home-"));
  for (const [p, data] of Object.entries(files)) { fs.mkdirSync(path.dirname(path.join(dir, p)), { recursive: true }); fs.writeFileSync(path.join(dir, p), data); }
  return dir;
}
/** Every file and link under a folder, with its bytes. The state folder is the installer's own. */
function snap(dir: string, keepState = false): Record<string, string> {
  const out: Record<string, string> = {};
  const walk = (d: string) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, e.name), rel = path.relative(dir, full);
      if (!keepState && rel.startsWith(path.join(".local", "state", "poi"))) continue;
      if (e.isSymbolicLink()) out[rel] = "-> " + fs.readlinkSync(full);
      else if (e.isDirectory()) walk(full);
      else out[rel] = fs.readFileSync(full, "latin1");
    }
  };
  walk(dir);
  // a folder holding only the state file's empty parents is not a difference
  return out;
}
const ghostty = (id: string): Step[] => [
  { do: "file", to: `~/.config/ghostty/themes/${id}`, data: `background = #0c1a3d\n# ${id}\n` },
  { do: "line", file: "~/.config/ghostty/config", match: "^theme\\s*=", line: `theme = ${id}` },
];
const SCHEME = 'preset_color_schemes/poi_machine:\n  name: "POI Machine"\n  back_color: 0x101010\n';
const rime = (): Step[] => [{ do: "rime", file: "~/Library/Rime/squirrel.custom.yaml", set: { "style/color_scheme": "poi_machine", "style/color_scheme_dark": "poi_machine" }, schemeKey: "preset_color_schemes/poi_machine", scheme: SCHEME }];

for (const [name, config] of Object.entries({
  "a config with a theme line": "font-size = 14\ntheme = dracula\nwindow-padding-x = 8\n",
  "a config with no theme line": "font-size = 14\n",
  "a config that does not end in a newline": "font-size = 14",
  "an empty config": "",
  "no config at all": null,
})) {
  test(`file and line: ${name}`, () => {
    const h = home(config === null ? {} : { ".config/ghostty/config": config });
    const before = snap(h), ins = new Installer({ home: h });
    ins.install("ghostty", "machine", ghostty("poi-machine"));
    const once = snap(h, true);
    assert.equal(fs.readFileSync(path.join(h, ".config/ghostty/config"), "utf8").split("\n").filter((l) => l.startsWith("theme")).join(), "theme = poi-machine");
    ins.install("ghostty", "machine", ghostty("poi-machine"));
    const twice = snap(h, true);
    for (const k of Object.keys(once)) if (!k.endsWith("installed.json")) assert.equal(twice[k], once[k], k);
    assert.deepEqual(Object.keys(twice), Object.keys(once));
    assert.deepEqual(ins.doctor()[0].problems, []);
    ins.uninstall("ghostty");
    assert.deepEqual(snap(h), before);
  });
}

test("switching theme removes the old theme's file and keeps one line", () => {
  const h = home({ ".config/ghostty/config": "theme = dracula\n" }), before = snap(h), ins = new Installer({ home: h });
  ins.install("ghostty", "machine", ghostty("poi-machine"));
  ins.install("ghostty", "samaritan", ghostty("poi-samaritan"));
  assert.equal(fs.existsSync(path.join(h, ".config/ghostty/themes/poi-machine")), false);
  assert.equal(fs.readFileSync(path.join(h, ".config/ghostty/config"), "utf8"), "theme = poi-samaritan\n");
  ins.uninstall("ghostty");
  assert.deepEqual(snap(h), before);
});

test("a file of the same name that was already there is backed up and put back", () => {
  const h = home({ ".config/ghostty/themes/poi-machine": "mine\n" }), before = snap(h), ins = new Installer({ home: h });
  ins.install("ghostty", "machine", ghostty("poi-machine"));
  assert.equal(fs.readFileSync(path.join(h, ".config/ghostty/themes/poi-machine.pre-poi"), "utf8"), "mine\n");
  ins.uninstall("ghostty");
  assert.deepEqual(snap(h), before);
});

test("killed halfway, then installed again, then uninstalled", () => {
  const steps: Step[] = [...ghostty("poi-machine"), { do: "file", to: "~/.config/ghostty/themes/poi-machine-data", data: "data\n" }];
  for (let die = 0; die < 3; die++) {
    const h = home({ ".config/ghostty/config": "theme = dracula\nfont-size = 14\n" }), before = snap(h);
    const dying = new Installer({ home: h }); dying.dieAfter = die;
    assert.throws(() => dying.install("ghostty", "machine", steps), /killed/);
    assert.equal(new Installer({ home: h }).doctor()[0].problems[0], "the last install did not finish; run it again");
    const whole = home({ ".config/ghostty/config": "theme = dracula\nfont-size = 14\n" });
    new Installer({ home: whole }).install("ghostty", "machine", steps);
    const again = new Installer({ home: h });
    again.install("ghostty", "machine", steps);
    assert.deepEqual(snap(h), snap(whole), `killed after ${die} writes`);
    again.uninstall("ghostty");
    assert.deepEqual(snap(h), before, `killed after ${die} writes, undone`);
  }
  // and undone straight after the kill, without a second install
  const h = home({ ".config/ghostty/config": "theme = dracula\n" }), before = snap(h);
  const dying = new Installer({ home: h }); dying.dieAfter = 1;
  assert.throws(() => dying.install("ghostty", "machine", steps));
  new Installer({ home: h }).uninstall("ghostty");
  assert.deepEqual(snap(h), before);
});

test("a config that is a symlink stays a symlink", () => {
  const h = home({ "repo/ghostty-config": "theme = dracula\n" });
  fs.mkdirSync(path.join(h, ".config/ghostty"), { recursive: true });
  fs.symlinkSync(path.join(h, "repo/ghostty-config"), path.join(h, ".config/ghostty/config"));
  const before = snap(h), ins = new Installer({ home: h });
  ins.install("ghostty", "machine", ghostty("poi-machine"));
  assert.equal(fs.lstatSync(path.join(h, ".config/ghostty/config")).isSymbolicLink(), true);
  assert.equal(fs.readFileSync(path.join(h, "repo/ghostty-config"), "utf8"), "theme = poi-machine\n");
  ins.uninstall("ghostty");
  assert.deepEqual(snap(h), before);
});

test("a file changed after the install is left and named", () => {
  const h = home(), ins = new Installer({ home: h });
  ins.install("ghostty", "machine", ghostty("poi-machine"));
  fs.appendFileSync(path.join(h, ".config/ghostty/themes/poi-machine"), "palette = 0=#000000\n");
  assert.match(ins.doctor()[0].problems.join(), /changed after the install/);
  const r = ins.uninstall("ghostty");
  assert.match(r.notes.join(), /left: it was changed/);
  assert.equal(fs.existsSync(path.join(h, ".config/ghostty/themes/poi-machine")), true);
});

test("block: added once, refused when the section is already there, removed whole", () => {
  const steps: Step[] = [{ do: "block", file: "~/.config/atuin/config.toml", comment: "#", body: '[theme]\nname = "poi-machine"', clash: "^\\[theme\\]" }];
  for (const cfg of ["style = \"compact\"\n", "style = \"compact\"", ""]) {
    const h = home({ ".config/atuin/config.toml": cfg }), before = snap(h), ins = new Installer({ home: h });
    ins.install("atuin", "machine", steps);
    const once = fs.readFileSync(path.join(h, ".config/atuin/config.toml"), "utf8");
    assert.match(once, /# >>> poi-theme\n\[theme\]\nname = "poi-machine"\n# <<< poi-theme\n$/);
    ins.install("atuin", "machine", steps);
    assert.equal(fs.readFileSync(path.join(h, ".config/atuin/config.toml"), "utf8"), once);
    ins.uninstall("atuin");
    assert.deepEqual(snap(h), before);
  }
  const h = home({ ".config/atuin/config.toml": "[theme]\nname = \"mine\"\n" }), before = snap(h, true);
  assert.throws(() => new Installer({ home: h }).install("atuin", "machine", steps), Refused);
  assert.deepEqual(snap(h, true), before);
});

for (const [name, yaml] of Object.entries({
  "no file": null,
  "other patches and a scheme already picked": '# my Squirrel settings\npatch:\n  style/font_point: 16\n  style/color_scheme: nord   # light\n  "style/color_scheme_dark": nord\n  app_options/com.apple.Terminal:\n    ascii_mode: true\n',
  "patches, no scheme picked": "patch:\n  style/horizontal: true\n",
  "four-space indent": "patch:\n    style/horizontal: true\n    style/color_scheme: nord\n",
  "a file with no patch map": "# nothing yet\n",
  "a file with no patch map and no last newline": "# nothing yet",
})) {
  test(`rime: ${name}`, () => {
    const h = home(yaml === null ? {} : { "Library/Rime/squirrel.custom.yaml": yaml }), before = snap(h), ins = new Installer({ home: h });
    ins.install("rime-squirrel", "machine", rime());
    const once = fs.readFileSync(path.join(h, "Library/Rime/squirrel.custom.yaml"), "utf8");
    // each key the installer sets is there exactly once, and what was there for other keys still is
    for (const k of ["style/color_scheme", "style/color_scheme_dark", "preset_color_schemes/poi_machine"]) {
      const hits = once.split("\n").filter((l) => new RegExp(`^\\s+"?${k}"?:`).test(l));
      assert.equal(hits.length, 1, `${k} in:\n${once}`);
      if (k.startsWith("style")) assert.match(hits[0], /poi_machine/);
    }
    if (yaml) for (const l of yaml.split("\n")) if (l.trim() && !/color_scheme/.test(l)) assert.ok(once.includes(l), l);
    assert.equal(once.split("\n").filter((l) => /^patch:/.test(l)).length, 1);
    ins.install("rime-squirrel", "machine", rime());
    assert.equal(fs.readFileSync(path.join(h, "Library/Rime/squirrel.custom.yaml"), "utf8"), once);
    ins.uninstall("rime-squirrel");
    assert.deepEqual(snap(h), before);
  });
}

test("rime: shapes it cannot edit safely are refused untouched", () => {
  for (const yaml of ["patch: { style/color_scheme: nord }\n", "patch:\n  style:\n    color_scheme: nord\n", "patch:\n  preset_color_schemes/poi_machine:\n    name: mine\n", "patch:\n\tstyle/color_scheme: nord\n"]) {
    const h = home({ "Library/Rime/squirrel.custom.yaml": yaml }), before = snap(h, true);
    assert.throws(() => new Installer({ home: h }).install("rime-squirrel", "machine", rime()), Refused, yaml);
    assert.deepEqual(snap(h, true), before);
  }
});

test("dry run writes nothing", () => {
  const h = home({ ".config/ghostty/config": "theme = dracula\n" }), before = snap(h, true);
  new Installer({ home: h, dryRun: true }).install("ghostty", "machine", ghostty("poi-machine"));
  assert.deepEqual(snap(h, true), before);
});
