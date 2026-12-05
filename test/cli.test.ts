// The command line, run as a person would, against a temporary home folder.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { PORTS } from "../src/ports/manifest.ts";
import { VERSION } from "../src/design.ts";
import { tokens } from "../src/core/tokens.ts";

const CLI = fileURLToPath(new URL("../src/cli.ts", import.meta.url));
const poi = (...args: string[]) => { const r = spawnSync(process.execPath, [CLI, ...args], { encoding: "utf8" }); return { code: r.status, out: r.stdout, err: r.stderr }; };
const tmp = () => fs.mkdtempSync(path.join(os.tmpdir(), "poi-cli-"));
/** Every file under a folder with its bytes, the installer's own state aside. */
function snap(dir: string): Record<string, string> {
  const out: Record<string, string> = {};
  const walk = (d: string) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const full = path.join(d, e.name), rel = path.relative(dir, full); if (rel === path.join(".local", "state", "poi")) continue; if (e.isDirectory()) walk(full); else out[rel] = fs.readFileSync(full, "latin1"); } };
  walk(dir);
  return out;
}

test("help, version and list", () => {
  assert.equal(poi("--version").out.trim(), VERSION);
  assert.match(poi().out, /poi-theme install \[id \.\.\.\]/);
  const list = poi("list", "--home", tmp()).out.trim().split("\n");
  assert.equal(list.length, PORTS.length);
  assert.match(list[0], /^ghostty\s+Ghostty\s+macOS, Linux\s+One command/);
  const bad = poi("frobnicate");
  assert.equal(bad.code, 1);
  assert.match(bad.err, /no command frobnicate/);
});

test("install, doctor, apply and uninstall leave a home folder as it was", () => {
  const home = tmp();
  fs.mkdirSync(path.join(home, ".config/ghostty"), { recursive: true });
  fs.writeFileSync(path.join(home, ".config/ghostty/config"), "font-size = 14\ntheme = dracula\n");
  const before = snap(home), on = ["--home", home, "--os", "linux"];

  const dry = poi("install", "ghostty", "--dry-run", ...on);
  assert.match(dry.out, /^>#  ghostty:-+  Would install$/m);
  assert.deepEqual(snap(home), before, "a dry run changes nothing");

  const ins = poi("install", "ghostty", ...on);
  assert.equal(ins.code, 0, ins.out + ins.err);
  assert.match(ins.out, /^>#  ghostty:-+  Done$/m);
  assert.equal(fs.readFileSync(path.join(home, ".config/ghostty/config"), "utf8"), "font-size = 14\ntheme = poi-machine\n");
  assert.ok(fs.existsSync(path.join(home, ".config/ghostty/themes/poi-machine")));
  assert.match(poi("list", ...on).out, /^ghostty .*installed, machine$/m);
  assert.match(poi("doctor", ...on).out, /^>#  ghostty:-+  Done \(machine\)$/m);
  assert.deepEqual(snap(home), (poi("install", "ghostty", ...on), snap(home)), "a second install changes nothing");

  assert.match(poi("apply", "samaritan", ...on).out, /^>#  ghostty:-+  Done$/m);
  assert.equal(fs.readFileSync(path.join(home, ".config/ghostty/config"), "utf8"), "font-size = 14\ntheme = poi-samaritan\n");

  fs.writeFileSync(path.join(home, ".config/ghostty/themes/poi-samaritan"), "changed by hand\n");
  const doc = poi("doctor", ...on);
  assert.equal(doc.code, 1);
  assert.match(doc.out, /^>#  ghostty:-+  Check$/m);
  poi("apply", "samaritan", ...on);

  assert.match(poi("uninstall", ...on).out, /^>#  ghostty:-+  Removed$/m);
  assert.deepEqual(snap(home), before);
  assert.match(poi("uninstall", ...on).out, /Nothing is installed/);
});

test("a port for another system is skipped, an unknown one is refused", () => {
  const home = tmp();
  assert.match(poi("install", "kde-plasma", "--home", home, "--os", "macos").out, /Skipped: runs on Linux/);
  const r = poi("install", "nope", "--home", home);
  assert.equal(r.code, 1);
  assert.match(r.err, /no port nope/);
  assert.equal(poi("install", "ghostty", "--theme", "blue", "--home", home).code, 1);
  assert.deepEqual(snap(home), {});
});

test("files, tokens and wallpaper write what was asked for", () => {
  const dir = path.join(tmp(), "out");
  assert.match(poi("files", "zed", "-o", dir).out, /^\d+ files? in /);
  assert.ok(fs.readdirSync(dir).length > 0);
  assert.deepEqual(JSON.parse(poi("tokens", "samaritan").out), tokens("samaritan"));
  assert.match(poi("tokens", "machine", "--format", "css").out, /--color-text:/);
  assert.match(poi("tokens", "machine", "--format", "tailwind").out, /@theme/);
  assert.equal(poi("tokens", "machine", "--format", "xml").code, 1);
  const svg = path.join(dir, "w.svg");
  poi("wallpaper", "--theme", "samaritan", "--width", "1280", "--height", "720", "--host", "Test & <b>", "-o", svg);
  const pic = fs.readFileSync(svg, "utf8");
  assert.match(pic, /^<svg [^>]*width="1280"[^>]*height="720"/);
  assert.match(pic, /Test &amp; &lt;b&gt;/);
});
