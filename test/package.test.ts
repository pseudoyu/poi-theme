// What is committed beside the source, and what npm gets: themes/ is what the source writes today, the bundle
// runs, the skills and the texts name commands that run, and no file says what the project must not say.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { bundles } from "../scripts/bundle.ts";
import { themeFiles } from "../scripts/gen.ts";
import { DESIGN, NPX, PKG, VERSION } from "../src/design.ts";
import { TOOLS } from "../src/mcp/server.ts";
import { BANNED } from "./banned.ts";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const read = (rel: string) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const pkg = JSON.parse(read("package.json"));
const SKILLS = ["poi-theme", "poi-ui", "poi-wallpaper", "poi-port"];

test("themes/ is what the generators write today", () => {
  const want = themeFiles(), have: string[] = [];
  const walk = (d: string) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const full = path.join(d, e.name); if (e.isDirectory()) walk(full); else have.push(path.relative(path.join(ROOT, "themes"), full)); } };
  walk(path.join(ROOT, "themes"));
  assert.deepEqual(have.sort(), [...want.keys()].sort(), "run node scripts/gen.ts");
  for (const [rel, data] of want) assert.ok(Buffer.from(data).equals(fs.readFileSync(path.join(ROOT, "themes", rel))), `themes/${rel} is stale: run node scripts/gen.ts`);
  assert.equal(read("DESIGN.md"), DESIGN);
});

// dist/ is not in the repository: the bundle is built here the way `prepack` builds it for npm, and run.
const built = bundles(), tmp = fs.mkdtempSync(path.join(os.tmpdir(), "poi-dist-"));
for (const b of built) { fs.mkdirSync(path.dirname(path.join(tmp, b.file)), { recursive: true }); fs.writeFileSync(path.join(tmp, b.file), b.text); }
const inBundle = (target: string) => built.some((b) => b.file === path.normalize(target));

test("the bundle of today's source runs, and publishing builds it first", async () => {
  assert.equal(execFileSync(process.execPath, [path.join(tmp, pkg.bin["poi-theme"]), "--version"], { encoding: "utf8" }).trim(), VERSION);
  const lib = await import(path.join(tmp, pkg.exports["."]));
  assert.equal(lib.VERSION, VERSION);
  assert.equal(lib.PORTS.length, 27);
  assert.ok(lib.run("ghostty", "machine").length > 0);
  assert.equal(pkg.scripts.prepack, pkg.scripts.bundle);
  assert.ok(pkg.files.includes("dist") && read(".gitignore").split("\n").includes("dist"));
});

test("package.json points at files that exist or that the bundle writes", () => {
  assert.equal(pkg.version, VERSION);
  assert.equal(pkg.name, "poi-theme");
  assert.equal(PKG, pkg.name);
  assert.ok(inBundle(pkg.bin["poi-theme"]) && inBundle(pkg.exports["."]));
  for (const [key, target] of Object.entries<string>(pkg.exports)) if (!target.includes("*") && !inBundle(target)) assert.ok(fs.existsSync(path.join(ROOT, target)), `${key} -> ${target}`);
  for (const f of pkg.files) if (f !== "dist") assert.ok(fs.existsSync(path.join(ROOT, f)), f);
});

test("the skills are the four the site names, each listed for the plugin", () => {
  assert.deepEqual(fs.readdirSync(path.join(ROOT, "skills")).sort(), [...SKILLS].sort());
  const market = JSON.parse(read(".claude-plugin/marketplace.json"));
  assert.deepEqual(market.plugins[0].skills, SKILLS.map((s) => `./skills/${s}`));
  for (const s of SKILLS) {
    const md = read(`skills/${s}/SKILL.md`), head = /^---\nname: (.+)\ndescription: (.+)\n---\n/.exec(md);
    assert.ok(head, `${s}: front matter`);
    assert.equal(head![1], s);
    assert.ok(head![2].length > 60 && head![2].length < 1024, `${s}: description`);
  }
  const ui = read("skills/poi-ui/SKILL.md");
  for (const t of ["check_colors", "get_tokens"]) assert.ok(TOOLS.some((x) => x.name === t) && ui.includes(t), t);
});

test("skills and READMEs show the package's own command", () => {
  for (const f of [...SKILLS.map((s) => `skills/${s}/SKILL.md`), "README.md", "README.zh-CN.md", "README.ja.md"]) {
    const text = read(f);
    for (const m of text.matchAll(/^(npx (?!skills |wrangler )\S+)/gm)) assert.equal(m[1], NPX, `${f}: ${m[0]}`);
    for (const m of text.matchAll(/npm install ([\w:@\/-]+)/g)) assert.equal(m[1], PKG, `${f}: ${m[0]}`);
  }
  assert.ok(read("README.md").includes(NPX + " install"));
});

test("README.md, the one GitHub and npm show, is English; each README switches to the other two", () => {
  const readmes = [["README.md", "English"], ["README.zh-CN.md", "中文"], ["README.ja.md", "日本語"]];
  assert.ok(!/\p{Script=Han}/u.test(read("README.md").split("\n").slice(3).join("\n")), "README.md has Chinese or Japanese text");
  for (const [f, self] of readmes) {
    const want = readmes.map(([g, name]) => (g === f ? self : `[${name}](${g})`)).join(" · ");
    assert.equal(read(f).split("\n")[2], want, f);
  }
  for (const [f] of readmes) assert.ok(f === "README.md" || pkg.files.includes(f), `package.json files: ${f}`);
});

test("no file in the repository says what the project must not say", () => {
  const list = execFileSync("git", ["ls-files", "-co", "--exclude-standard"], { cwd: ROOT, encoding: "utf8" }).trim().split("\n");
  assert.ok(list.length > 100);
  for (const f of list) {
    if (/\.(png|woff2?|ico|zip)$/.test(f) || !fs.existsSync(path.join(ROOT, f))) continue;
    assert.doesNotMatch(f, BANNED);
    assert.doesNotMatch(read(f), BANNED, f);
  }
});

test("the package installs nothing besides itself", () => {
  assert.equal(pkg.dependencies, undefined);
  for (const name of ["preinstall", "install", "postinstall"]) assert.equal(pkg.scripts[name], undefined, name);
});
