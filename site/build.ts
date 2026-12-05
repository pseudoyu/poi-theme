// Builds the site into site/dist: every page in Chinese, English and Japanese, and the plain files
// (tokens, CSS, each port as Markdown, each port's generated files). Pages are written from the same
// token files and port list the installer and the MCP server read, so they cannot drift from them.
import { createHash } from "node:crypto";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { S } from "./i18n.ts";
import { DESIGN, NPX, REPO, SITE, VERSION } from "../src/design.ts";
import { ROLES, THEMES, ansi, meta, surfaces, tokens, webVars, type ThemeKey } from "../src/core/tokens.ts";
import { contrast } from "../src/core/color.ts";
import { run } from "../src/ports/gens.ts";
import { GROUPS, HOW, LANGS, OS_NAME, PORT, PORTS, ROOT_LANG, SEEN, langPath, portName, say, type L, type Lang, type Port } from "../src/ports/manifest.ts";
import { changes, fill, portFiles } from "../src/install/plan.ts";
import { installCommand, mainOs, portMarkdown } from "../src/ports/page.ts";
import { TOOLS, wallpaperSvg } from "../src/mcp/server.ts";

const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.dirname(HERE);
const HTML_LANG: Record<Lang, string> = { zh: "zh-Hans", en: "en", ja: "ja" };
const LANG_NAME: Record<Lang, string> = { zh: "中文", en: "English", ja: "日本語" };
/** The same, as short as the switch in the bar can take. */
const LANG_SHORT: Record<Lang, string> = { ...LANG_NAME, en: "EN" };
/** The script in every page's head: picks the look before the first paint. Its hash goes in the CSP. */
export const LOOK_JS = `(function(){var d=document.documentElement,l=null;try{l=localStorage.getItem("poi-look")}catch(e){}if(l!=="classic"&&l!=="screen"&&l!=="samaritan")l=matchMedia("(prefers-color-scheme: dark)").matches?"screen":"classic";d.setAttribute("data-look",l);d.setAttribute("data-appearance",l==="classic"?"light":"dark");if(l==="samaritan")d.setAttribute("data-theme","samaritan")})()`;

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const T = (key: string, lang: Lang): string => { const v = S[key]; if (!v) throw new Error(`no text "${key}"`); return esc(say(v, lang)); };
const href = (lang: Lang, p: string) => langPath(lang) + p;
/** The language switch: the one the site opens in first. */
const SWITCH = [ROOT_LANG, ...LANGS.filter((l) => l !== ROOT_LANG)];
const title = (th: ThemeKey) => meta(th).title;

/** One element when both themes say the same, else one per theme: CSS shows the one for the look in use. */
function per(tag: string, cls: string, fn: (th: ThemeKey) => string): string {
  const m = fn("machine"), s = fn("samaritan"), c = (extra: string) => { const v = (cls + " " + extra).trim(); return v ? ` class="${v}"` : ""; };
  if (m === s) return `<${tag}${c("")}>${m}</${tag}>`;
  return `<${tag}${c("only-m")}>${m}</${tag}><${tag}${c("only-s")}>${s}</${tag}>`;
}
const pair = (tag: string, cls: string, km: string, ks: string, lang: Lang) => per(tag, cls, (th) => T(th === "machine" ? km : ks, lang));

const cmd = (c: string, lang: Lang, cls = "", prompt = "$") =>
  `<div class="cmd ${cls}"><code>${prompt ? `<span class="p">${prompt}</span>` : ""}<span class="c">${esc(c)}</span></code><button class="btn${cls.includes("big") ? " primary" : ""}" type="button" data-copy data-done="${T("copied", lang)}">${T("copy", lang)}</button></div>`;
const ime = (cls = "") =>
  `<div class="ime ${cls}" lang="zh-Hans" aria-hidden="true"><div class="pre">zhu ti</div><div class="cands"><span class="on"><i>1</i>主题</span><span><i>2</i>主体</span><span><i>3</i>祝</span><span><i>4</i>主</span><span><i>5</i>住</span></div></div>`;
const report = (names: string[]) =>
  names.map((n) => `<span class="p">&gt;#</span>  ${n}:<span class="d">${"-".repeat(Math.max(2, 26 - n.length))}</span>  <span class="ok">Done</span>`).join("\n");
const lookCell = (lang: Lang) =>
  `<span class="cell"><span class="only-classic">Machine · ${T("classic", lang)}</span><span class="only-screen">Machine · ${T("dark", lang)}</span><span class="only-samaritan">Samaritan</span></span>`;
/** The daily number: a second way to see and change the look. Filled in by client.js. */
const egg = (lang: Lang) =>
  `<button class="cell egg" id="egg" type="button" title="${T("eggTitle", lang)}" hidden>${T("eggNo", lang)} <b>0000</b> <span class="only-classic">${T("eggIrrelevant", lang)}</span><span class="only-screen">${T("eggRelevant", lang)}</span><span class="only-samaritan">${T("eggThreat", lang)}</span></button>`;

/** Comments and keys of a YAML or INI text, marked for .code. */
function hl(src: string): string {
  return src.replace(/\n+$/, "").split("\n").map((line) => {
    const at = line.search(/(^|\s)#/), code = at < 0 ? line : line.slice(0, at), note = at < 0 ? "" : line.slice(at);
    const m = /^(\s*)([\w/.-]+)(:)(.*)$/.exec(code) ?? /^()([\w/ ]+)(=)(.*)$/.exec(code);
    const body = m ? `${m[1]}<span class="k">${esc(m[2])}</span>${m[3]}${esc(m[4])}` : /^\[.*\]$/.test(code) ? `<span class="k">${esc(code)}</span>` : esc(code);
    return body + (note ? `<span class="c">${esc(note)}</span>` : "");
  }).join("\n");
}

function bar(lang: Lang, p: string, active: string): string {
  const home = href(lang, "/");
  const nav: [string, string, string][] = [["palette", "navPalette", home + "#palette"], ["ports", "navPorts", home + "#ports"], ["input", "navInput", home + "#input"], ["wallpaper", "navWallpaper", home + "#wallpaper"], ["agents", "navAgents", href(lang, "/agents")]];
  const navs = nav.map(([id, k, h]) => `<a class="nav${id === active ? " on" : ""}" href="${h}">${T(k, lang)}</a>`).join("") + `<a class="nav" href="${REPO}">GitHub</a>`;
  const langs = (names: Record<Lang, string>) => SWITCH.map((l) => `<a class="nav${l === lang ? " on" : ""}" href="${href(l, p)}" hreflang="${HTML_LANG[l]}" lang="${HTML_LANG[l]}"${l === lang ? ' aria-current="true"' : ""}${names[l] === LANG_NAME[l] ? "" : ` title="${LANG_NAME[l]}"`}>${names[l]}</a>`).join("");
  const looks = ([["classic", "lookClassic"], ["screen", "lookScreen"], ["samaritan", "lookSamaritan"]] as const).map(([l, k]) => `<button type="button" data-look="${l}">${T(k, lang)}</button>`).join("");
  return `<header class="bar"><a class="brand" href="${home}"><i></i>POI</a><nav class="navs" aria-label="${T("menu", lang)}">${navs}</nav><span class="grow"></span>` +
    `<span class="cell wide"><b>${THEMES.length}</b> ${T("themes", lang)}</span><span class="cell wide"><b>${PORTS.length}</b> ${T("ports", lang)}</span>` +
    `<span class="looks" role="group" aria-label="${T("lookLabel", lang)}">${looks}</span>` +
    `<nav class="langs" aria-label="${T("langLabel", lang)}">${langs(LANG_SHORT)}</nav>` +
    `<details class="menu"><summary class="nav">${T("menu", lang)}</summary><div class="menu-items">${navs}${langs(LANG_NAME)}</div></details></header>`;
}

interface Page { lang: Lang; path: string; title: string; desc: string; active: string; meta: string; metaRight: string; body: string; status: string; noindex?: boolean }
function page(o: Page): string {
  const alt = LANGS.map((l) => `<link rel="alternate" hreflang="${HTML_LANG[l]}" href="${SITE}${href(l, o.path)}">`).join("") + `<link rel="alternate" hreflang="x-default" href="${SITE}${o.path}">`;
  return `<!doctype html>
<html lang="${HTML_LANG[o.lang]}" data-look="classic" data-appearance="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<meta name="theme-color" content="${webVars("machine", "light").desk}">
${o.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${href(o.lang, o.path)}">${alt}`}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/ibm-plex-sans-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/ibm-plex-mono-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/poi.css">
<link rel="stylesheet" href="/site.css">
<script>${LOOK_JS}</script>
<script src="/client.js" defer></script>
</head>
<body>
<a class="btn skip" href="#main">${T("skip", o.lang)}</a>
${bar(o.lang, o.path, o.active)}
<main class="win" id="main">
<div class="wbar"><span>POI</span><span class="meta">${o.meta}</span><span class="grow"></span><span class="meta">${o.metaRight}</span></div>
${o.body}
<div class="status"><span class="cell">v${VERSION}</span>${lookCell(o.lang)}${egg(o.lang)}<span class="cell grow">${o.status}</span><span class="cell">MIT</span></div>
</main>
</body>
</html>
`;
}

// ---- home ----
const SURFACE_TEXT: Record<string, [string, string]> = { screen: ["sfScreen", "sfScreenD"], window: ["sfWindow", "sfWindowD"], terminal: ["sfTerminal", "sfTerminalD"], data: ["sfData", "sfDataD"], log: ["sfLog", "sfLogD"] };

function swatches(th: ThemeKey, lang: Lang): string {
  const s = surfaces(th);
  let out = `<div class="swrow hdrow"><span></span>${ROLES.map((r) => `<span class="hd">${r}</span>`).join("")}</div>`;
  for (const [name, roles] of Object.entries(s)) {
    const [k, d] = SURFACE_TEXT[name];
    out += `<div class="swrow"><div class="who"><b>${T(k, lang)}</b><span>${T(th === "samaritan" ? "sfScreenS" : d, lang)}</span></div>` +
      ROLES.map((r) => `<div class="sw"><i style="background:${roles[r]}"></i><span class="rl">${r}</span><code>${roles[r]}</code></div>`).join("") + "</div>";
  }
  return out;
}

/** Text against its background on each surface, worked out from the tokens as the page is built. */
export function contrastRows(th: ThemeKey): [surface: string, pair: string, ratio: number][] {
  const s = surfaces(th), r = (surface: string, a: string, b: string) => Math.round(contrast(s[surface][a], s[surface][b]) * 10) / 10;
  const rows: [string, string, number][] = th === "machine"
    ? [["window", "ctText", r("window", "tx", "bg")], ["window", "ctMuted", r("window", "tx-3", "bg")], ["terminal", "ctText", r("terminal", "tx", "bg")], ["terminal", "ctMuted", r("terminal", "tx-3", "bg")],
       ["screen", "ctText", r("screen", "tx", "bg")], ["data", "ctText", r("data", "tx", "bg")], ["log", "ctText", r("log", "tx", "bg")], ["screen", "ctOnAccent", r("screen", "on-accent", "accent")]]
    : [["screen", "ctText", r("screen", "tx", "bg")], ["screen", "ctMuted", r("screen", "tx-3", "bg")], ["screen", "ctOnAccent", r("screen", "on-accent", "accent")], ["screen", "ctAccent", r("screen", "accent", "bg")]];
  for (const [surface, pairKey, ratio] of rows) if (pairKey !== "ctAccent" && ratio < 4.5) throw new Error(`contrast: ${th} ${surface} ${pairKey} is ${ratio}, under 4.5`);
  return rows;
}

function portRows(lang: Lang): string {
  let out = `<div class="tr head"><span>${T("colPort", lang)}</span><span>${T("colId", lang)}</span><span>${T("colOs", lang)}</span><span>${T("colHow", lang)}</span><span></span></div>`;
  for (const [g, name] of GROUPS) {
    out += `<div class="tr band"><span>${esc(say(name, lang))}</span></div>`;
    for (const p of PORTS.filter((x) => x.group === g)) {
      out += `<a class="tr" href="${href(lang, "/ports/" + p.id)}" data-os="${p.os.join(" ")}"><span class="nm">${esc(portName(p, lang))}</span><span class="id">${p.id}</span><span class="sec os">${p.os.map((o) => OS_NAME[o]).join(", ")}</span><span class="sec how">${esc(say(HOW[p.how], lang))}</span><span class="tg">${p.unverified ? `<span class="tag quiet">${T("unverified", lang)}</span>` : ""}</span></a>`;
    }
  }
  return out;
}

/** The part of a generated Rime file the installer adds, or the head of fcitx5's theme file. */
function inputCode(fe: string, th: ThemeKey, lang: Lang): string {
  const id = meta(th).id;
  if (fe === "fcitx5") {
    const conf = String(run("fcitx5", th).find((f) => f.path === "theme.conf")!.data).split("\n").filter((l) => !l.startsWith("#")).slice(0, 13).join("\n");
    return hl(`# ~/.config/fcitx5/conf/classicui.conf\nTheme=${id}\n\n# ~/.local/share/fcitx5/themes/${id}/theme.conf\n${conf}`);
  }
  const gen = fe === "squirrel" ? "rime-squirrel" : "rime-weasel", file = `${fe}.custom.yaml`;
  const yaml = String(run(gen, th).find((f) => f.path === file)!.data);
  return hl(`# ${file}, ${say(S.yamlNote, lang)}\n` + yaml.slice(yaml.indexOf("patch:")).replace(/\n\n+/g, "\n"));
}

function inputSteps(id: string, lang: Lang): string {
  const p = PORT[id];
  const what = per("p", "", (th) => changes(id, th, mainOs(id), lang).map(([where, w]) => `<span class="mono">${esc(where)}</span> ${esc(w)}`).join("<br>"));
  return `<li><b>${T("stInstall", lang)}</b>${what}${cmd(`${NPX} install rime`, lang, "sm")}</li>` +
    `<li><b>${T("stRedeploy", lang)}</b>${(p.then ?? []).map((s) => per("p", "", (th) => esc(fill(say(s, lang), th)))).join("")}</li>` +
    `<li><b>${T("stUndo", lang)}</b><p>${T("stUndoP", lang)}</p>${cmd(`${NPX} uninstall rime`, lang, "sm")}</li>`;
}

function home(lang: Lang): string {
  const fes: [string, string, string][] = [["squirrel", "rime-squirrel", T("squirrel", lang)], ["fcitx5", "fcitx5", "fcitx5"], ["weasel", "rime-weasel", T("weasel", lang)]];
  const sizes = ["1920 × 1080", "2560 × 1440", "3840 × 2160", "2560 × 1600", "3024 × 1964", "3456 × 2234", "5120 × 2880"];
  const scene = (th: ThemeKey) => `<span class="p">&gt;#</span> poi-theme apply ${th}\n${report(["ghostty", "neovim", "claude-code", "rime-squirrel", "zed", "btop"])}\n<span class="p">&gt;#</span> <span class="caret"></span>`;
  const body = `
<section class="hero sect">
  <div>
    <span class="lbl">${T("kicker", lang)}<span class="only-s"> · Samaritan</span></span>
    ${pair("h1", "", "h1m", "h1s", lang)}
    ${pair("p", "lead", "leadm", "leads", lang)}
    ${cmd(`${NPX} install`, lang, "big")}
    <p class="cost">${T("cost", lang)}</p>
    <p class="more"><a class="a" href="#ports">${T("more", lang)}</a></p>
  </div>
  <div class="scene">
    <div class="wbar back"><span>${T("terminal", lang)}</span><span class="grow"></span><span class="meta">zsh</span></div>
    ${per("pre", "term", scene)}
    <div class="under">${ime()}<span class="lbl cap">${T("sceneCap", lang)}</span></div>
  </div>
</section>

<section class="sect" id="palette">
  <span class="lbl">${T("navPalette", lang)}</span>
  ${pair("h2", "", "palHm", "palHs", lang)}
  ${pair("p", "lead", "palPm", "palPs", lang)}
  ${per("div", "swatches", (th) => swatches(th, lang))}
  <div class="ansi"><span class="lbl">${T("ansi", lang)}</span>${per("div", "strip", (th) => ansi(th).map((c) => `<i style="background:${c}"></i>`).join(""))}</div>
  <div class="sig"><span class="lbl">${T("signals", lang)}</span>${["danger", "ok", "warn", "link"].map((s) => `<span><i style="background:var(--color-${s})"></i>${s}</span>`).join("")}</div>
  <div class="two">
    <div class="group"><h3>${T("rules", lang)}</h3>
      <div class="rule"><div>${pair("b", "", "r1m", "r1s", lang)}<p>${T("r1p", lang)}</p></div>
        <div class="tbl demo" aria-hidden="true"><div class="tr"><span>ghostty</span><span class="muted">${T("done", lang)}</span></div><div class="tr sel"><span>rime-squirrel</span><span>${T("done", lang)}</span></div><div class="tr"><span>zed</span><span class="muted">${T("done", lang)}</span></div></div></div>
      <div class="rule"><div>${pair("b", "", "r2m", "r2s", lang)}${pair("p", "", "r2pm", "r2ps", lang)}</div>
        <div class="tbl demo" aria-hidden="true"><div class="tr"><span>kde-boot</span><span class="bad">${T("failed", lang)}</span></div><div class="tr"><span>macos</span><span class="good">${T("done", lang)}</span></div></div></div>
      <div class="rule"><div>${pair("b", "", "r3m", "r3s", lang)}${pair("p", "", "r3pm", "r3ps", lang)}</div>
        <div class="demo3" aria-hidden="true"><div class="field">machine</div><span class="btn">${T("apply", lang)}</span></div></div>
    </div>
    <div class="group"><h3>${T("contrast", lang)}</h3>
      ${per("div", "tbl ct", (th) => `<div class="tr head"><span>${T("ctSurface", lang)}</span><span>${T("ctPair", lang)}</span><span class="num">${T("ctRatio", lang)}</span></div>` +
        contrastRows(th).map(([s, k, r]) => `<div class="tr"><span>${T(SURFACE_TEXT[s][0], lang)}</span><span class="sec">${T(k, lang)}</span><span class="num">${r.toFixed(1)}</span></div>`).join(""))}
    </div>
  </div>
</section>

<section class="sect" id="ports">
  <span class="lbl">${T("navPorts", lang)}</span>
  <h2>${T("portsH", lang)}</h2>
  <p class="lead">${T("portsP", lang)}</p>
  <div class="ports-head">${cmd(`${NPX} install <id>`, lang)}<span class="muted or">${T("portsOr", lang)}</span></div>
  <div class="seg filter" role="group" aria-label="${T("filterLabel", lang)}" hidden><button type="button" class="on" data-os-filter="">${T("all", lang)}</button>${(["macos", "linux", "windows", "web"] as const).map((o) => `<button type="button" data-os-filter="${o}">${OS_NAME[o]}</button>`).join("")}</div>
  <div class="tbl plist" id="plist">${portRows(lang)}</div>
</section>

<section class="sect" id="input" data-shown="squirrel">
  <span class="lbl">${T("navInput", lang)}</span>
  <h2>${T("inputH", lang)}</h2>
  <p class="lead">${T("inputP", lang)}</p>
  <div class="imegrid">
    <div>
      <div class="seg" role="group" aria-label="${T("frontend", lang)}">${fes.map(([fe, , name], i) => `<button type="button"${i ? "" : ' class="on"'} data-tab="${fe}">${name}</button>`).join("")}</div>
      <div class="sunken stage"><div class="line">${T("typing", lang)} <u>zhu ti</u></div>${ime()}</div>
      ${fes.map(([fe], i) => `<div data-pane="${fe}"${i ? " hidden" : ""}>${per("pre", "code", (th) => inputCode(fe, th, lang))}</div>`).join("")}
    </div>
    <div>${fes.map(([fe, id], i) => `<ol class="steps" data-pane="${fe}"${i ? " hidden" : ""}>${inputSteps(id, lang)}</ol>`).join("")}</div>
  </div>
</section>

<section class="sect" id="wallpaper">
  <span class="lbl">${T("navWallpaper", lang)}</span>
  <h2>${T("wallH", lang)}</h2>
  ${pair("p", "lead", "wallPm", "wallPs", lang)}
  <div class="wall">
    <form class="form" id="wform" action="/wallpaper.svg" method="get" data-screen="${T("sfScreen", lang)}" data-custom="${T("wCustom", lang)}">
      <span class="sec">${T("wTheme", lang)}</span><div class="seg" role="group" aria-label="${T("wTheme", lang)}">${THEMES.map((th, i) => `<label><input type="radio" name="theme" value="${th}"${i ? "" : " checked"}>${title(th)}</label>`).join("")}</div>
      <label class="sec" for="whost">${T("wHost", lang)}</label><input class="field" id="whost" name="host" maxlength="40" value="${T("wHostDefault", lang)}" autocomplete="off">
      <label class="sec" for="wsize" id="wsize-l" hidden>${T("wSize", lang)}</label><select class="field" id="wsize" hidden>${sizes.map((s) => `<option${s === "3840 × 2160" ? " selected" : ""}>${s}</option>`).join("")}</select>
      <span class="sec wh-l">${T("wSize", lang)}</span><div class="wh"><input class="field" type="number" name="width" min="640" max="7680" value="3840" aria-label="width"><span class="muted">×</span><input class="field" type="number" name="height" min="360" max="4320" value="2160" aria-label="height"></div>
      <div class="acts"><button class="btn primary" type="submit">${T("wSvg", lang)}</button><button class="btn" type="button" id="wpng" hidden>${T("wPng", lang)}</button></div>
    </form>
    <div>
      <img id="wimg" src="/wall/machine.svg" width="1920" height="1080" alt="${T("wAlt", lang)}">
      ${pair("p", "note", "wallNm", "wallNs", lang)}
      <p class="note">${T("wPngNote", lang)}</p>
    </div>
  </div>
</section>

<section class="sect" id="agents">
  <span class="lbl">${T("navAgents", lang)}</span>
  <h2>${T("agH", lang)}</h2>
  <p class="lead">${T("agP", lang)}</p>
  <div class="ag">
    <div class="group"><h3>${T("skills", lang)}</h3>
      ${cmd("npx skills add pseudoyu/poi-theme", lang, "sm")}
      <dl class="dl">${SKILLS.map(([n, k]) => `<dt>${n}</dt><dd>${T(k, lang)}</dd>`).join("")}</dl>
    </div>
    <div class="group"><h3>${T("mcp", lang)}</h3>
      ${cmd(`claude mcp add --transport http poi ${SITE}/mcp`, lang, "sm")}
      <dl class="dl">${TOOL_TEXT.filter(([n]) => ["get_tokens", "get_port", "preview", "check_colors"].includes(n)).map(([n, k]) => `<dt>${n}</dt><dd>${T(k, lang)}</dd>`).join("")}</dl>
    </div>
  </div>
  <div class="files"><span class="sec">${T("plainFor", lang)}</span>${["/llms.txt", "/tokens/machine.json", "/tokens/samaritan.json", "/poi.css"].map((f) => `<a class="a mono" href="${f}">${f}</a>`).join("")}<a class="a" href="${href(lang, "/agents")}">${T("agentsAll", lang)}</a></div>
</section>
${foot(lang)}`;
  return page({ lang, path: "/", title: say(S.title, lang), desc: say(S.desc, lang), active: "", meta: "README", metaRight: `v${VERSION}`, body,
    status: `<span class="mono only-m">tokens/machine.json</span><span class="mono only-s">tokens/samaritan.json</span>` });
}

const SKILLS: [string, string][] = [["poi-theme", "skTheme"], ["poi-ui", "skUi"], ["poi-wallpaper", "skWall"], ["poi-port", "skPort"]];
const TOOL_TEXT: [string, string][] = [["list_themes", "tListThemes"], ["get_tokens", "tGetTokens"], ["list_ports", "tListPorts"], ["get_port", "tGetPort"], ["preview", "tPreview"], ["check_colors", "tCheck"]];

const foot = (lang: Lang) => `
<section class="sect">
  <div class="foot">
    <div><p>${T("foot1", lang)}</p><p>${T("foot2", lang)}</p></div>
    <nav><a class="a" href="${REPO}">${T("github", lang)}</a><a class="a" href="${REPO}/blob/main/skills/poi-port/SKILL.md">${T("writePort", lang)}</a></nav>
  </div>
</section>`;

// ---- a port's page ----
function preview(p: Port, lang: Lang): string {
  const name = esc(portName(p, lang)), note = `<span class="meta">${T("pvNote", lang)}</span>`;
  if (p.id === "wallpaper") return per("div", "pv", (th) => `<img class="shot" src="/wall/${th}.svg" width="1920" height="1080" alt="${T("wAlt", lang)}">`);
  if (p.group === "input") return `<div class="sunken stage pv"><span class="lbl cap">${name}</span>${ime(p.id === "rime-squirrel" ? "" : "thin")}</div>`;
  if (p.id === "fonts") return `<div class="sunken stage pv specimen"><span class="lbl cap">IBM Plex Sans</span><p class="s1">Palette of Interest 0123456789</p><span class="lbl cap">IBM Plex Mono</span><p class="s2">&gt;# tokens/machine.json 0O 1lI</p></div>`;
  if (p.group === "terminal" || p.group === "editors") {
    return `<div class="pv" aria-hidden="true"><div class="wbar back"><span>${name}</span><span class="grow"></span>${note}</div>` +
      `<pre class="term"><span class="p">&gt;#</span> git status --short\n <span class="ok">A</span>  src/ports/rime-weasel/gen.ts\n <span class="p">M</span>  tokens/machine.json\n<span class="p">&gt;#</span> poi-theme doctor\n${report(["ghostty", "neovim", "rime-squirrel"])}\n<span class="p">&gt;#</span> <span class="caret"></span></pre>` +
      per("div", "strip under-term", (th) => ansi(th).map((c) => `<i style="background:${c}"></i>`).join("")) + "</div>";
  }
  if (p.group === "web" || p.id === "alma") {
    return `<div class="pv kit" aria-hidden="true"><div class="wbar back"><span>${name}</span><span class="grow"></span>${note}</div><div class="kitbody">` +
      `<div class="tbl demo"><div class="tr head"><span>${T("colPort", lang)}</span><span>${T("colState", lang)}</span></div><div class="tr"><span>ghostty</span><span class="good">${T("done", lang)}</span></div><div class="tr sel"><span>rime-squirrel</span><span>${T("done", lang)}</span></div><div class="tr"><span>kde-boot</span><span class="bad">${T("failed", lang)}</span></div></div>` +
      `<div class="demo3"><div class="field">machine</div><span class="btn">${T("copy", lang)}</span><span class="btn primary">${T("apply", lang)}</span></div>` +
      `<div class="demo3"><span class="seg"><span class="on">Machine</span><span>Samaritan</span></span><span class="tag">POI</span><span class="tag quiet">v${VERSION}</span><span class="kbd">⌘</span><span class="kbd">K</span></div></div></div>`;
  }
  // desktop and apps: a small desk with a terminal behind and the window in front
  return `<div class="pv desk" aria-hidden="true"><div class="panel"><b>POI</b><span>1 term</span><span>2 web</span><span class="grow"></span><span>${T("pvNote", lang)}</span></div>` +
    `<div class="w w1"><div class="wbar back"><span>${T("terminal", lang)}</span></div><pre class="term">${report(["colours", "panel", "borders"])}</pre></div>` +
    `<div class="w w2 cmk"><div class="wbar"><span>${name}</span></div><div class="body"><div class="tbl"><div class="tr sel"><span>POI Machine</span><span>✓</span></div><div class="tr"><span>POI Samaritan</span><span></span></div></div><div class="acts"><span class="btn sm">${T("copy", lang)}</span><span class="btn sm primary">${T("apply", lang)}</span></div></div></div></div>`;
}

function steps(p: Port, lang: Lang): string {
  const c = installCommand(p.id), text = (s: L) => per("p", "", (th) => esc(fill(say(s, lang), th)));
  if (!c) return `<ol class="steps plain">${(p.then ?? []).map((s) => `<li>${text(s)}</li>`).join("")}</ol>`;
  return `<ol class="steps"><li><b>${T("stRun", lang)}</b><p>${T("stRunP", lang)}</p>${per("div", "", (th) => cmd(c + (th === "samaritan" ? " --theme samaritan" : ""), lang, "sm"))}</li>` +
    (p.then?.length ? `<li><b>${T("stThen", lang)}</b>${p.then.map(text).join("")}</li>` : "") +
    `<li><b>${T("stUndo", lang)}</b><p>${T("stUndoAll", lang)}</p>${cmd(c.replace(" install ", " uninstall "), lang, "sm")}</li></ol>`;
}

function changesTable(p: Port, lang: Lang): string {
  return per("div", "tbl files", (th) => {
    const rows = changes(p.id, th, mainOs(p.id), lang);
    if (!rows.length && th === "machine") throw new Error(`${p.id} installs by command and changes nothing`);
    if (!rows.length) return `<div class="tr"><span class="sec">${T("nothingS", lang)}</span></div>`;
    return `<div class="tr head"><span>${T("colFile", lang)}</span><span>${T("colWritten", lang)}</span></div>` + rows.map(([where, what]) => `<div class="tr"><span class="f">${esc(where)}</span><span class="sec">${esc(what)}</span></div>`).join("");
  });
}

function filesList(p: Port, lang: Lang, max: number): string {
  return per("ul", "flist", (th) => {
    const files = portFiles(p, th);
    if (!files.length) return `<li class="sec">${T("nothingS", lang)}</li>`;
    return files.slice(0, max).map((f) => `<li><a class="a" href="/files/${p.id}/${th}/${encodeURI(f.path)}">${esc(f.path)}</a></li>`).join("") +
      (files.length > max ? `<li class="muted">${T("moreFiles", lang).replace("{n}", String(files.length - max)).replaceAll("{id}", p.id)}</li>` : "");
  });
}

function portPage(p: Port, lang: Lang): string {
  const i = PORTS.indexOf(p), prev = PORTS[i - 1], next = PORTS[i + 1], c = installCommand(p.id), all = href(lang, "/") + "#ports";
  const counts = THEMES.map((th) => `${title(th)} ${portFiles(p, th).length}`).join(" · ");
  const facts: [string, string][] = [
    ["fName", p.how === "rime" ? `<span class="mono">rime</span> · ${T("rimeAlias", lang)}` : `<span class="mono">${p.id}</span>`],
    ["fOs", p.os.map((o) => OS_NAME[o]).join(", ")],
    ["fHow", esc(say(HOW[p.how], lang)) + (p.unverified ? ` <span class="tag quiet">${T("unverified", lang)}</span>` : "")],
    ...(c ? [["fFollows", T("fFollowsV", lang)] as [string, string]] : []),
    ...(p.gens.length ? [["fFiles", counts] as [string, string]] : []),
  ];
  const body = `
<section class="sect">
  <div class="top">
    <div>
      <div class="crumb"><a href="${all}">${T("crumbPorts", lang)}</a><span>/</span><span>${esc(say(GROUPS.find(([g]) => g === p.group)![1], lang))}</span></div>
      <h1>${esc(portName(p, lang))}</h1>
      ${per("p", "lead", (th) => esc(fill(say(p.lead, lang), th)))}
      <dl class="facts">${facts.map(([k, v]) => `<dt>${T(k, lang)}</dt><dd>${v}</dd>`).join("")}</dl>
    </div>
    ${preview(p, lang)}
  </div>
</section>
<section class="sect">
  <div class="cols">
    <div><h2>${T(c ? "hInstall" : "hSteps", lang)}</h2>${steps(p, lang)}</div>
    <div>${c ? `<h2>${T("hChanges", lang)}</h2>${changesTable(p, lang)}` : ""}${p.gens.length ? `<h2${c ? ' class="h2b"' : ""}>${T("hFiles", lang)}</h2>${filesList(p, lang, c ? 6 : 12)}` : ""}</div>
  </div>
</section>
<section class="sect">
  <div class="cols">
    <div>${p.know?.length ? `<h2>${T("hKnow", lang)}</h2><ul class="know">${p.know.map((s) => per("li", "", (th) => esc(fill(say(s, lang), th)))).join("")}</ul>` : ""}</div>
    <div><h2>${T("hSeen", lang)}</h2><div class="tbl seen"><div class="tr head"><span>${T("colOn", lang)}</span><span>${T("colSystem", lang)}</span><span>${T("colState", lang)}</span></div>${p.seen.map(([on, system, state]) => `<div class="tr"><span>${esc(on)}</span><span class="sec">${esc(system)}</span><span class="muted">${esc(say(SEEN[state], lang))}</span></div>`).join("")}</div></div>
  </div>
</section>
<section class="sect"><div class="next"><a class="a" href="${prev ? href(lang, "/ports/" + prev.id) : all}">← ${prev ? esc(portName(prev, lang)) : T("allPorts", lang)}</a><a class="a" href="${next ? href(lang, "/ports/" + next.id) : all}">${next ? esc(portName(next, lang)) : T("allPorts", lang)} →</a></div></section>`;
  return page({ lang, path: "/ports/" + p.id, title: `${portName(p, lang)} · POI`, desc: fill(say(p.lead, lang), "machine"), active: "ports", meta: T("crumbPorts", lang), metaRight: p.id, body,
    status: `<a class="a mono" href="${href(lang, "/ports/" + p.id)}.md">${T("plainText", lang)}</a> · ${T("genFrom", lang)}` });
}

// ---- agents ----
function agents(lang: Lang): string {
  const row = (label: string, c: string, prompt = "$") => `<div class="row"><span>${label}</span>${cmd(c, lang, "sm", prompt)}</div>`;
  const plain: [string, string, string][] = [["/llms.txt", "/llms.txt", "pLlms"], ["/tokens/machine.json", "/tokens/machine.json", "pTokM"], ["/tokens/samaritan.json", "/tokens/samaritan.json", "pTokS"], ["/poi.css", "/poi.css", "pCss"], [href(lang, "/ports/ghostty.md"), href(lang, "/ports/ghostty.md"), "pMd"]];
  if (TOOL_TEXT.map(([n]) => n).join() !== TOOLS.map((x) => x.name).join()) throw new Error("the agents page and the MCP server list different tools");
  const body = `
<section class="sect">
  <div class="top">
    <div>
      <span class="lbl">${T("navAgents", lang)}</span>
      <h1>${T("agH", lang)}</h1>
      <p class="lead">${T("agLead", lang)}</p>
      <div class="ways">${[["skills", "waySkills"], ["mcp", "wayMcp"], ["plain", "wayPlain"]].map(([a, b]) => `<div><span>${T(a, lang)}</span><span>${T(b, lang)}</span></div>`).join("")}</div>
    </div>
    <div class="pv" aria-hidden="true">
      <div class="wbar back"><span>Claude Code</span><span class="grow"></span><span class="meta">${T("pvNote", lang)}</span></div>
<pre class="term"><span class="p">&gt;</span> ${T("demo1", lang)}

<span class="d">poi-ui</span>   ${T("demo2", lang)}
<span class="d">poi-ui</span>   ${T("demo3", lang)}
<span class="d">poi-ui</span>   check_colors: <span class="ok">${T("demo4", lang)}</span>
<span class="d">poi-ui</span>   ${T("demo5", lang)} <span class="ok">${T("demo6", lang)}</span>

${T("demo7", lang)}
<span class="p">&gt;</span> <span class="caret"></span></pre>
      <p class="capline">${T("demoCap", lang)}</p>
    </div>
  </div>
</section>
<section class="sect">
  <div class="cols agc">
    <div>
      <h2>${T("skills", lang)}</h2>
      <p class="lead">${T("skillsLead", lang)}</p>
      <div class="inst">${row("Claude Code", "/plugin marketplace add pseudoyu/poi-theme", "")}${row(T("others", lang), "npx skills add pseudoyu/poi-theme")}</div>
      <div class="tbl list"><div class="tr head"><span>${T("colSkill", lang)}</span><span>${T("colAsk", lang)}</span></div>${SKILLS.map(([n, k]) => `<div class="tr"><span class="n">${n}</span><span class="sec">${T(k, lang)}</span></div>`).join("")}</div>
    </div>
    <div>
      <h2>${T("mcp", lang)}</h2>
      <p class="lead">${T("mcpLead", lang)}</p>
      <div class="inst">${row(T("hosted", lang), `claude mcp add --transport http poi ${SITE}/mcp`)}${row(T("local", lang), `claude mcp add poi -- ${NPX.replace("npx ", "npx -y ")} mcp`)}</div>
      <div class="tbl list"><div class="tr head"><span>${T("colTool", lang)}</span><span>${T("colReturns", lang)}</span></div>${TOOL_TEXT.map(([n, k]) => `<div class="tr"><span class="n">${n}</span><span class="sec">${T(k, lang)}</span></div>`).join("")}</div>
      <ul class="know safe"><li>${T("safe1", lang)}</li><li>${T("safe2", lang)}</li></ul>
    </div>
  </div>
</section>
<section class="sect">
  <h2>${T("plain", lang)}</h2>
  <p class="lead">${T("plainLead", lang)}</p>
  <div class="tbl plain"><div class="tr head"><span>${T("colAddr", lang)}</span><span>${T("colWhat", lang)}</span></div>${plain.map(([label, to, k]) => `<a class="tr" href="${to}"><span class="n">${label}</span><span class="sec">${T(k, lang)}</span></a>`).join("")}</div>
</section>
${foot(lang)}`;
  return page({ lang, path: "/agents", title: `${say(S.agentsTitle, lang)} · POI`, desc: say(S.agLead, lang), active: "agents", meta: T("agentsTitle", lang), metaRight: T("agentsMeta", lang), body, status: `<span class="mono">skills/ · src/mcp/</span>` });
}

function notFound(lang: Lang): string {
  const words = say(S.nfWords, lang).split(" ");
  const body = `
<section class="sect nf">
  <span class="lbl">404</span>
  <h1>${T("nfTitle", lang)}</h1>
  <p class="nfw" aria-hidden="true">${words.map((w, i) => `<span style="--i:${i}">${esc(w)}</span>`).join(" ")}</p>
  <p class="more"><a class="a" href="${href(lang, "/")}">${T("nfBack", lang)}</a></p>
</section>`;
  return page({ lang, path: "/", title: `${say(S.nfTitle, lang)} · POI`, desc: say(S.nfTitle, lang), active: "", meta: "404", metaRight: "", body, status: "", noindex: true });
}

function llms(): string {
  return `# POI (Palette of Interest)

> One set of colour and shape tokens, written out for ${PORTS.length} tools: terminals, editors, the Rime candidate window, KDE and macOS, wallpapers and the web. Two themes, Machine and Samaritan.

${DESIGN.replace(/^# POI design\n+/, "")}
## Addresses

- Tokens (Design Tokens format): ${THEMES.map((th) => `${SITE}/tokens/${th}.json`).join(", ")}
- CSS: ${SITE}/tokens.css (custom properties), ${SITE}/poi.css (the same, with components)
- MCP server, read-only: ${SITE}/mcp (POST, JSON-RPC). Tools: ${TOOLS.map((x) => x.name).join(", ")}
- Pictures: ${SITE}/preview/palette.svg?theme=machine (also terminal, ime), ${SITE}/wallpaper.svg?theme=machine&width=3840&height=2160&host=Name
- A port's generated files: ${SITE}/files/<port>/<theme>/<path>
- Source, skills and the installer: ${REPO}

## Ports

${PORTS.map((p) => `- [${portName(p, "en")}](${SITE}${langPath("en")}/ports/${p.id}.md): ${fill(say(p.lead, "en"), "machine")}`).join("\n")}
`;
}

/** Builds everything into `out`. Returns what it wrote, for the summary line and the tests. */
export function build(out = path.join(HERE, "dist")): { pages: number; files: number } {
  fs.rmSync(out, { recursive: true, force: true });
  let pages = 0, files = 0;
  const write = (rel: string, data: string | Uint8Array) => { const to = path.join(out, rel); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, data); files++; };
  for (const lang of LANGS) {
    const dir = lang === ROOT_LANG ? "" : lang + "/";
    write(dir + "index.html", home(lang)); write(dir + "agents.html", agents(lang)); write(dir + "404.html", notFound(lang)); pages += 3;
    for (const p of PORTS) { write(`${dir}ports/${p.id}.html`, portPage(p, lang)); write(`${dir}ports/${p.id}.md`, portMarkdown(p.id, lang)); pages++; }
  }
  for (const th of THEMES) {
    write(`tokens/${th}.json`, JSON.stringify(tokens(th), null, 2) + "\n");
    write(`wall/${th}.svg`, wallpaperSvg(th, 1920, 1080));
    for (const p of PORTS) for (const f of portFiles(p, th)) write(`files/${p.id}/${th}/${f.path}`, f.data);
  }
  for (const f of run("css", "machine")) write(f.path, f.data);
  write("llms.txt", llms());
  write("site.css", fs.readFileSync(path.join(HERE, "site.css")));
  write("client.js", fs.readFileSync(path.join(HERE, "client.js")));
  const fonts = path.join(ROOT, "node_modules", "@fontsource");
  for (const [family, weights] of [["ibm-plex-sans", [400, 500, 600]], ["ibm-plex-mono", [400, 500, 600]]] as const) {
    for (const w of weights) { const name = `${family}-latin-${w}-normal.woff2`; write(`fonts/${name}`, fs.readFileSync(path.join(fonts, family, "files", name))); }
  }
  const v = webVars("machine", "light");
  write("favicon.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="${v.desk}"/><path fill="${v.mark}" d="M5 5h9v3H8v6H5zM27 5v9h-3V8h-6V5zM5 27v-9h3v6h6v3zM27 27h-9v-3h6v-6h3zM13 13h6v6h-6z"/></svg>\n`);
  write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.txt\n`);
  write("sitemap.txt", LANGS.flatMap((l) => [href(l, "/"), href(l, "/agents"), ...PORTS.map((p) => href(l, "/ports/" + p.id))]).map((u) => SITE + u).join("\n") + "\n");
  const hash = createHash("sha256").update(LOOK_JS).digest("base64");
  write("_headers", `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  Content-Security-Policy: default-src 'self'; script-src 'self' 'sha256-${hash}'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; base-uri 'none'; form-action 'self'; frame-ancestors 'none'\n\n/fonts/*\n  Cache-Control: public, max-age=31536000, immutable\n\n/tokens/*\n  Access-Control-Allow-Origin: *\n\n/poi.css\n  Access-Control-Allow-Origin: *\n\n/tokens.css\n  Access-Control-Allow-Origin: *\n`);
  return { pages, files };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const r = build();
  console.log(`site/dist: ${r.pages} pages in ${LANGS.length} languages, ${r.files} files`);
}
