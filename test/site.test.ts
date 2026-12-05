// The built site: three languages of every page, links that lead somewhere, colours only from the tokens,
// a policy that matches the one inline script, and nothing the project must not say.
import { test, before } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as os from "node:os";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { build, contrastRows, LOOK_JS } from "../site/build.ts";
import { S } from "../site/i18n.ts";
import { allColors, ansi, THEMES } from "../src/core/tokens.ts";
import { LANGS, PORTS, ROOT_LANG, langPath } from "../src/ports/manifest.ts";
import { NPX, PKG, REPO, SITE } from "../src/design.ts";
import { BANNED } from "./banned.ts";

const out = fs.mkdtempSync(path.join(os.tmpdir(), "poi-site-"));
const files: string[] = [];
const read = (rel: string) => fs.readFileSync(path.join(out, rel), "utf8");
const has = (rel: string) => fs.existsSync(path.join(out, rel)) && fs.statSync(path.join(out, rel)).isFile();
const dirOf = (lang: string) => (lang === ROOT_LANG ? "" : lang + "/");
const isText = (f: string) => /\.(html|md|txt|css|js|json|svg)$/.test(f) || f === "_headers";
let pages: string[] = [];

before(() => {
  const r = build(out);
  const walk = (d: string) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const full = path.join(d, e.name); if (e.isDirectory()) walk(full); else files.push(path.relative(out, full)); } };
  walk(out);
  pages = files.filter((f) => f.endsWith(".html"));
  assert.equal(r.files, files.length);
});

/** The file a path on the site is answered from, as the assets and the Worker would. */
function resolve(p: string): boolean {
  if (p === "/mcp" || p === "/wallpaper.svg" || /^\/preview\/(palette|terminal|ime)\.svg$/.test(p)) return true;
  if (p.endsWith("/")) return has(p.slice(1) + "index.html");
  return has(p.slice(1)) || has(p.slice(1) + ".html");
}

test("every page exists in the three languages", () => {
  for (const lang of LANGS) {
    for (const name of ["index.html", "agents.html", "404.html", ...PORTS.flatMap((p) => [`ports/${p.id}.html`, `ports/${p.id}.md`])]) assert.ok(has(dirOf(lang) + name), dirOf(lang) + name);
  }
  assert.equal(pages.length, LANGS.length * (3 + PORTS.length));
  const tag = { zh: "zh-Hans", en: "en", ja: "ja" };
  for (const f of pages) {
    const lang = LANGS.find((l) => f.startsWith(l + "/")) ?? ROOT_LANG;
    const html = read(f);
    assert.ok(html.startsWith(`<!doctype html>\n<html lang="${tag[lang]}"`), f);
    // a heading that differs by theme is written once per theme, and the stylesheet shows one of them
    assert.equal(html.match(/<h1(?![^>]*only-s)[ >]/g)?.length, 1, `${f}: one h1`);
    assert.match(html, /<title>[^<]+<\/title>/, f);
    assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/, f);
  }
});

test("the three languages say different things, and each page links to itself in the other two", () => {
  for (const name of ["index.html", "agents.html", "ports/ghostty.html", "ports/rime-squirrel.html"]) {
    const [zh, en, ja] = LANGS.map((l) => read(dirOf(l) + name));
    const h1 = (s: string) => /<h1[^>]*>([\s\S]*?)<\/h1>/.exec(s)![1];
    if (!name.startsWith("ports/")) assert.equal(new Set([h1(zh), h1(en), h1(ja)]).size, 3, name);
    const p = "/" + name.replace(/index\.html$|\.html$/, "");
    for (const html of [zh, en, ja]) for (const l of LANGS) assert.ok(html.includes(`href="${langPath(l)}${p}"`) || html.includes(`href="${langPath(l)}${p.replace(/\/$/, "")}"`), `${name} links to ${l}`);
  }
  assert.match(read("zh/index.html"), /[一-鿿]{4}/);
  assert.match(read("ja/index.html"), /[぀-ヿ]{3}/);
  assert.doesNotMatch(read("index.html").replace(/<div class="ime[\s\S]*?<\/div><\/div>/g, "").replace(/lang="(zh-Hans|ja)"[^>]*>[^<]*/g, "").replace(/>(中文|日本語)</g, "><"), /[぀-ヿ一-鿿]/);
});

test("the site opens in English, with Chinese and Japanese one click away", () => {
  assert.equal(ROOT_LANG, "en");
  const home = read("index.html");
  assert.ok(home.startsWith('<!doctype html>\n<html lang="en"'));
  assert.ok(!has("en/index.html"), "English is at the root only");
  // the switch names English first, then the other two, and marks the page's own language
  assert.deepEqual([...home.matchAll(/<nav class="langs"[^>]*>([\s\S]*?)<\/nav>/g)].flatMap((m) => [...m[1].matchAll(/href="([^"]*)" hreflang="([^"]*)"/g)].map((a) => a.slice(1))), [["/", "en"], ["/zh/", "zh-Hans"], ["/ja/", "ja"]]);
  assert.match(read("zh/index.html"), /<a class="nav on" href="\/zh\/" hreflang="zh-Hans" lang="zh-Hans" aria-current="true">中文<\/a>/);
  assert.ok(home.includes(`<link rel="canonical" href="${SITE}/">`) && home.includes(`<link rel="alternate" hreflang="x-default" href="${SITE}/">`) && home.includes(`<link rel="alternate" hreflang="zh-Hans" href="${SITE}/zh/">`));
  assert.ok(read("zh/ports/ghostty.html").includes(`<link rel="canonical" href="${SITE}/zh/ports/ghostty">`));
  assert.ok(read("llms.txt").includes(`(${SITE}/ports/ghostty.md)`) && !read("llms.txt").includes(`${SITE}/en/`));
  assert.ok(read("sitemap.txt").split("\n").includes(`${SITE}/zh/ports/ghostty`));
});

test("the bar lays its links out flat with a short language switch, and only a phone folds them into the menu", () => {
  for (const f of pages) {
    const html = read(f), navs = /<nav class="navs"[^>]*>([\s\S]*?)<\/nav>/.exec(html)![1], langs = /<nav class="langs"[^>]*>([\s\S]*?)<\/nav>/.exec(html)![1];
    assert.equal(navs.match(/<a /g)!.length, 6, f);
    assert.ok(navs.endsWith(`<a class="nav" href="${REPO}">GitHub</a>`), f);
    assert.deepEqual([...langs.matchAll(/>([^<]+)<\/a>/g)].map((m) => m[1]), ["EN", "中文", "日本語"], f);
    assert.match(langs, / title="English">EN</, f);
    // the menu a phone gets has the same links, with the languages by their full names
    const menu = /<div class="menu-items">([\s\S]*?)<\/div>/.exec(html)![1];
    assert.ok(menu.startsWith(navs) && menu.includes(">English</a>") && menu.match(/<a /g)!.length === 9, f);
  }
  const css = fs.readFileSync(fileURLToPath(new URL("../site/site.css", import.meta.url)), "utf8");
  const folds = [...css.matchAll(/@media \(max-width: (\d+)px\) \{((?:[^{}]|\{[^{}]*\})*)\}/g)].filter((m) => /\.bar \.navs[^{]*\{ display: none; \}/.test(m[2])).map((m) => +m[1]);
  assert.deepEqual(folds, [720]);
  assert.doesNotMatch(read("client.js"), /max-width/);
});

test("the bar stays at the top while the page scrolls under it", () => {
  const css = fs.readFileSync(fileURLToPath(new URL("../site/site.css", import.meta.url)), "utf8"), all = css + read("poi.css");
  const bar = /\n\.bar \{ position: sticky; top: 0; z-index: (\d+); \}/.exec(css);
  assert.ok(bar, "the bar is sticky");
  // it is above everything on the page but the skip link; its menu opens inside it, so nothing clips that
  const layers = [...all.matchAll(/([^{}\n]+)\{[^{}]*z-index: (\d+)/g)].map((m) => [m[1].trim(), +m[2]] as const).filter(([sel]) => sel !== ".bar" && !sel.startsWith(".menu-items"));
  assert.ok(layers.length >= 2);
  for (const [sel, z] of layers) assert.ok(sel.startsWith(".skip") ? z > +bar[1] : z < +bar[1], `${sel} at ${z}, the bar at ${bar[1]}`);
  for (const sel of ["html", "body", ".bar"]) assert.doesNotMatch(all, new RegExp(`(^|\\n|, )${sel.replace(".", "\\.")}( \\{|, )[^{}]*overflow`), `${sel} must not clip or scroll: the bar would stop sticking`);
  // a heading the bar's links lead to stops under the bar, not behind it: on a desk and on a phone
  const desk = +/\n\.bar \{ min-height: (\d+)px/.exec(all)![1], phone = +/\n  \.bar \{ height: (\d+)px/.exec(css)![1];
  const pads = [...css.matchAll(/html \{ scroll-padding-top: (\d+)px; \}/g)].map((m) => +m[1]);
  assert.equal(pads.length, 2);
  assert.ok(pads[0] >= desk + 8 && pads[1] >= phone + 8, `${pads} for bars of ${desk} and ${phone}`);
  // the phone's menu is never taller than what is left of the screen under the bar
  const menu = /\n\.menu-items \{[^}]*max-height: calc\(100dvh - (\d+)px\); overflow-y: auto;/.exec(css);
  assert.ok(menu && +menu[1] >= phone, "the menu scrolls inside itself");
});

test("every link and file a page asks for is there", () => {
  for (const f of pages) {
    const html = read(f), ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
    for (const m of html.matchAll(/ (?:href|src|action)="([^"]+)"/g)) {
      const u = m[1].replace(/&amp;/g, "&");
      if (u.startsWith("#")) { assert.ok(ids.has(u.slice(1)), `${f}: no #${u.slice(1)} on the page`); continue; }
      if (/^https?:/.test(u)) { assert.ok(u.startsWith(REPO) || u.startsWith(SITE), `${f}: ${u} leaves the project`); continue; }
      assert.ok(u.startsWith("/"), `${f}: ${u} is not rooted`);
      const [p, hash] = u.split("?")[0].split("#");
      assert.ok(resolve(p), `${f}: ${u} leads nowhere`);
      if (hash && p.endsWith("/")) assert.match(read(p.slice(1) + "index.html"), new RegExp(` id="${hash}"`), `${f}: ${u}`);
    }
  }
  for (const line of read("sitemap.txt").trim().split("\n")) assert.ok(resolve(line.slice(SITE.length) || "/"), line);
  const llms = read("llms.txt");
  for (const m of llms.matchAll(/\]\((https:[^)]+)\)/g)) assert.ok(resolve(m[1].slice(SITE.length)), m[1]);
  assert.equal(llms.match(/^- \[/gm)?.length, PORTS.length);
});

test("pages use only the theme's colours, and the stylesheet and script name none", () => {
  const known = new Set<string>();
  for (const th of THEMES) { for (const h of Object.values(allColors(th))) known.add(h.toLowerCase()); for (const h of ansi(th)) known.add(h.toLowerCase()); }
  for (const f of pages) {
    const html = read(f).replace(/<pre class="code[^"]*"[\s\S]*?<\/pre>/g, "");
    for (const m of html.matchAll(/#[0-9a-fA-F]{6}\b/g)) assert.ok(known.has(m[0].toLowerCase()), `${f}: ${m[0]} is not in the tokens`);
  }
  assert.doesNotMatch(read("site.css"), /#[0-9a-fA-F]{3,8}\b|rgba?\(/);
  assert.doesNotMatch(read("client.js"), /#[0-9a-fA-F]{6}\b/);
});

test("text reaches 4.5:1 on every surface the site shows", () => {
  for (const th of THEMES) for (const row of contrastRows(th)) assert.ok(row, th);
});

test("the policy allows exactly the one inline script, and pages load nothing from elsewhere", () => {
  const hash = createHash("sha256").update(LOOK_JS).digest("base64");
  assert.ok(read("_headers").includes(`script-src 'self' 'sha256-${hash}'`));
  for (const f of pages) {
    const html = read(f), inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    assert.deepEqual(inline, [LOOK_JS], f);
    assert.doesNotMatch(html, / on[a-z]+="/, `${f}: an inline handler`);
    assert.doesNotMatch(html, /(?:src|href)="\/\//, f);
    for (const m of html.matchAll(/<(?:script|img|link rel="(?:stylesheet|icon|preload)")[^>]+(?:src|href)="(https?:[^"]+)"/g)) assert.fail(`${f} loads ${m[1]}`);
  }
});

test("only buttons are tabs", () => {
  // the script takes a click inside anything that carries data-tab as a click on that tab
  for (const f of pages) for (const m of read(f).matchAll(/<(\w+)[^>]* data-tab="/g)) assert.equal(m[1], "button", f);
  assert.match(read("index.html"), /<button[^>]* data-tab="fcitx5"/);
});

test("every command shown is the package's own", () => {
  let n = 0;
  for (const f of pages) for (const m of read(f).matchAll(/<span class="c">((?:npx|claude mcp add poi --) [^<]+)<\/span>/g)) {
    n++;
    assert.ok(m[1].startsWith(NPX + " ") || m[1].startsWith("npx skills add ") || m[1].startsWith(`claude mcp add poi -- ${NPX.replace("npx ", "npx -y ")} mcp`), `${f}: ${m[1]}`);
  }
  assert.ok(n > PORTS.length);
  for (const f of files.filter((x) => x.endsWith(".md") || x === "llms.txt")) for (const m of read(f).matchAll(/\b(?:npx(?: -y)?|npm install) (?!skills )([\w:@\/-]+)/g)) assert.equal(m[1], PKG, `${f}: ${m[0]}`);
});

test("every text is in three languages and is used", () => {
  const src = fs.readFileSync(fileURLToPath(new URL("../site/build.ts", import.meta.url)), "utf8");
  for (const [key, v] of Object.entries(S)) {
    assert.equal(v.length, 3, key);
    for (const s of v) assert.ok(s.trim(), `${key} has an empty text`);
    assert.ok(src.includes(`"${key}"`) || src.includes(`S.${key}`), `${key} is not used`);
  }
});

test("each port's downloads are the generator's files, and the plain files are there", () => {
  for (const f of ["llms.txt", "poi.css", "tokens.css", "tokens/machine.json", "tokens/samaritan.json", "wall/machine.svg", "favicon.svg", "robots.txt", "_headers", "site.css", "client.js"]) assert.ok(has(f), f);
  assert.ok(has("files/ghostty/machine/poi-machine"));
  assert.ok(has("files/rime-squirrel/samaritan/squirrel.custom.yaml"));
  assert.equal(files.filter((f) => f.startsWith("fonts/")).length, 6);
});

test("nothing the project must not say is in the site", () => {
  for (const f of files.filter(isText)) assert.doesNotMatch(read(f), BANNED, f);
});
