// The MCP server: every tool and resource answers, wrong input gets a message, and it works over stdio.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { handle, TOOLS, checkColors } from "../src/mcp/server.ts";
import { allColors, THEMES, tokens } from "../src/core/tokens.ts";
import { PORTS } from "../src/ports/manifest.ts";
import { DESIGN, SITE } from "../src/design.ts";

const rpc = (method: string, params?: unknown, id: number | undefined = 1) => handle({ jsonrpc: "2.0", id, method, params });
const call = (name: string, args: Record<string, unknown> = {}) => rpc("tools/call", { name, arguments: args }).result;
const text = (r: any, i = 0): string => r.content[i].text;

test("initialize names the server and keeps a protocol version it knows", () => {
  const r = rpc("initialize", { protocolVersion: "2025-06-18" }).result;
  assert.equal(r.serverInfo.name, "poi");
  assert.equal(r.protocolVersion, "2025-06-18");
  assert.match(rpc("initialize", { protocolVersion: "1999-01-01" }).result.protocolVersion, /^\d{4}-\d{2}-\d{2}$/);
});

test("tools/list is the six tools, each with a schema", () => {
  const tools = rpc("tools/list").result.tools;
  assert.deepEqual(tools.map((t: any) => t.name), ["list_themes", "get_tokens", "list_ports", "get_port", "preview", "check_colors"]);
  for (const t of tools) assert.equal(t.inputSchema.type, "object", t.name);
  assert.equal(tools.length, TOOLS.length);
});

test("list_themes gives both themes with their surfaces", () => {
  const list = JSON.parse(text(call("list_themes")));
  assert.deepEqual(list.map((t: any) => t.key), THEMES);
  assert.deepEqual(Object.keys(list[0].surfaces), ["screen", "window", "terminal", "data", "log"]);
  assert.deepEqual(Object.keys(list[1].surfaces), ["screen"]);
});

test("get_tokens answers in each format, and one surface alone", () => {
  for (const theme of THEMES) {
    assert.deepEqual(JSON.parse(text(call("get_tokens", { theme }))), tokens(theme));
    assert.match(text(call("get_tokens", { theme, format: "css" })), /--color-text:/);
    assert.match(text(call("get_tokens", { theme, format: "tailwind" })), /@theme/);
    const s = JSON.parse(text(call("get_tokens", { theme, surface: "screen" })));
    assert.deepEqual(Object.keys(s.roles).slice(0, 8), ["bg", "bg-2", "line", "tx-3", "tx-2", "tx", "accent", "on-accent"]);
  }
  const bad = call("get_tokens", { theme: "machine", surface: "nowhere" });
  assert.equal(bad.isError, true);
  assert.match(text(bad), /surface must be one of/);
});

test("list_ports has every port, narrows by system, and gives a page in the language asked for", () => {
  const all = JSON.parse(text(call("list_ports")));
  assert.equal(all.length, PORTS.length);
  assert.equal(all.length, 27);
  const win = JSON.parse(text(call("list_ports", { os: "windows" })));
  assert.ok(win.length > 0 && win.length < all.length);
  assert.ok(win.every((p: any) => p.runs_on.includes("windows")));
  assert.equal(all[0].page, `${SITE}/ports/ghostty.md`);
  assert.equal(JSON.parse(text(call("list_ports", { lang: "zh" })))[0].page, `${SITE}/zh/ports/ghostty.md`);
  assert.equal(JSON.parse(text(call("list_ports", { lang: "ja" })))[0].page, `${SITE}/ja/ports/ghostty.md`);
});

test("get_port answers for every port in both themes, and hands out one file whole", () => {
  for (const p of PORTS) for (const theme of THEMES) {
    const r = call("get_port", { id: p.id, theme });
    assert.equal(r.isError, false, `${p.id} ${theme}`);
    const port = JSON.parse(text(r));
    assert.equal(port.id, p.id);
    for (const f of port.files) assert.ok(f.url.startsWith(`${SITE}/files/${p.id}/${theme}/`), f.url);
  }
  const g = JSON.parse(text(call("get_port", { id: "ghostty" })));
  assert.match(g.command, / install ghostty$/);
  assert.match(g.undo, / uninstall ghostty$/);
  assert.match(text(call("get_port", { id: "ghostty", file: g.files[0].path })), /^# POI Machine/);
  assert.equal(call("get_port", { id: "nope" }).isError, true);
  assert.equal(call("get_port", { id: "ghostty", file: "../../etc/passwd" }).isError, true);
});

test("preview returns the address and the picture", () => {
  for (const kind of ["palette", "terminal", "ime", "wallpaper"]) {
    const r = call("preview", { theme: "samaritan", kind, width: 1280, height: 720 });
    assert.ok(text(r).startsWith(SITE + "/"), kind);
    assert.match(text(r, 1), /^<svg /, kind);
  }
  assert.match(text(call("preview", { theme: "machine", kind: "wallpaper", width: 1280, height: 720 }), 1), /width="1280"/);
  assert.equal(call("preview", { theme: "machine", kind: "poster" }).isError, true);
});

test("check_colors finds what is outside the theme and the pairs that read badly", () => {
  const c = allColors("machine");
  const inside = Object.values(c)[0];
  const r = checkColors(`.a { color: #777777; background: #808080 } .b { color: ${inside} } .c { color: rgb(255, 0, 255) }`, "machine");
  assert.deepEqual(r.outside.map((o) => o.hex).sort(), ["#777777", "#808080", "#ff00ff"]);
  for (const o of r.outside) assert.match(o.nearest, /#[0-9a-f]{6}$/);
  assert.equal(r.pairs.length, 1);
  assert.equal(r.pairs[0].pass, false);
  assert.equal(checkColors(`.a { color: ${inside} }`, "machine").outside.length, 0);
  assert.equal(call("check_colors", { css: 12, theme: "machine" }).isError, true);
  assert.equal(call("check_colors", { css: "", theme: "blue" }).isError, true);
});

test("resources: the list, the design, tokens and a port's page", () => {
  const list = rpc("resources/list").result.resources;
  assert.equal(list.length, THEMES.length + 1 + PORTS.length);
  assert.equal(rpc("resources/read", { uri: "poi://design" }).result.contents[0].text, DESIGN);
  assert.ok(JSON.parse(rpc("resources/read", { uri: "poi://tokens/samaritan" }).result.contents[0].text));
  assert.match(rpc("resources/read", { uri: "poi://ports/zed" }).result.contents[0].text, /^# Zed/);
  assert.equal(rpc("resources/read", { uri: "poi://ports/nope" }).error.code, -32602);
  assert.equal(rpc("resources/read", { uri: "file:///etc/passwd" }).error.code, -32602);
});

test("what is not a call gets the right JSON-RPC answer", () => {
  assert.equal(handle({ jsonrpc: "2.0", method: "notifications/initialized" }), null);
  assert.equal(rpc("nope").error.code, -32601);
  assert.equal(rpc("tools/call", { name: "nope" }).error.code, -32602);
  assert.equal(handle({ id: 1, method: "ping" }).error.code, -32600);
  assert.equal(handle(null).error.code, -32600);
  assert.deepEqual(rpc("ping").result, {});
});

test("over stdio: a line in, a line out, nothing for a notification", () => {
  const input = [
    JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: { protocolVersion: "2025-06-18" } }),
    JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }),
    "not json",
    JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "list_themes", arguments: {} } }),
  ].join("\n") + "\n";
  const r = spawnSync(process.execPath, [fileURLToPath(new URL("../src/cli.ts", import.meta.url)), "mcp"], { input, encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
  const lines = r.stdout.trim().split("\n").map((l) => JSON.parse(l));
  assert.equal(lines.length, 3);
  assert.equal(lines[0].result.serverInfo.name, "poi");
  assert.equal(lines[1].error.code, -32700);
  assert.equal(lines[2].id, 2);
});
