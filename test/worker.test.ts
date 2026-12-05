// The Worker: /mcp, the wallpaper and the previews are answered here, everything else goes to the assets.
import { test } from "node:test";
import assert from "node:assert/strict";
import worker from "../site/worker.ts";

const B = "https://poi.example";
let asked: string[] = [];
const env = { ASSETS: { fetch: async (req: Request) => { asked.push(new URL(req.url).pathname); return new Response("asset", { status: 200 }); } } };
const get = (path: string, init?: RequestInit) => worker.fetch(new Request(B + path, init), env);
const post = (body: string) => get("/mcp", { method: "POST", headers: { "content-type": "application/json" }, body });

test("/mcp answers one message, a batch, and a notification", async () => {
  const one = await post(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "initialize", params: {} }));
  assert.equal(one.status, 200);
  assert.equal(one.headers.get("content-type"), "application/json");
  assert.equal(one.headers.get("access-control-allow-origin"), "*");
  assert.equal(((await one.json()) as any).result.serverInfo.name, "poi");
  const batch = await post(JSON.stringify([{ jsonrpc: "2.0", id: 1, method: "ping" }, { jsonrpc: "2.0", method: "notifications/initialized" }, { jsonrpc: "2.0", id: 2, method: "tools/list" }]));
  assert.deepEqual(((await batch.json()) as any[]).map((a) => a.id), [1, 2]);
  const note = await post(JSON.stringify({ jsonrpc: "2.0", method: "notifications/initialized" }));
  assert.equal(note.status, 202);
  assert.equal(await note.text(), "");
});

test("/mcp refuses what it cannot read", async () => {
  const g = await get("/mcp");
  assert.equal(g.status, 405);
  assert.equal(g.headers.get("allow"), "POST, OPTIONS");
  const o = await get("/mcp", { method: "OPTIONS" });
  assert.equal(o.status, 204);
  assert.match(o.headers.get("access-control-allow-headers")!, /mcp-protocol-version/);
  const bad = await post("{not json");
  assert.equal(bad.status, 400);
  assert.equal(((await bad.json()) as any).error.code, -32700);
  assert.equal((await post("[]")).status, 400);
  assert.equal((await post(JSON.stringify(Array(51).fill({ jsonrpc: "2.0", id: 1, method: "ping" })))).status, 400);
  assert.equal((await post(JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "check_colors", arguments: { theme: "machine", css: "x".repeat(300_001) } } }))).status, 413);
});

test("the wallpaper is drawn at the size asked for, and a name cannot carry markup", async () => {
  const r = await get("/wallpaper.svg?theme=samaritan&width=1280&height=720&host=" + encodeURIComponent('<script>alert(1)</script>"&'));
  assert.equal(r.status, 200);
  assert.equal(r.headers.get("content-type"), "image/svg+xml; charset=utf-8");
  assert.equal(r.headers.get("x-content-type-options"), "nosniff");
  assert.match(r.headers.get("content-security-policy")!, /default-src 'none'/);
  const svg = await r.text();
  assert.match(svg, /^<svg [^>]*width="1280"[^>]*height="720"/);
  assert.doesNotMatch(svg, /<script/i);
  const clamp = await (await get("/wallpaper.svg?width=99999&height=1")).text();
  assert.match(clamp, /^<svg [^>]*width="7680"[^>]*height="360"/);
  assert.match(await (await get("/wallpaper.svg?width=abc")).text(), /^<svg [^>]*width="3840"/);
  assert.equal((await get("/wallpaper.svg?theme=blue")).status, 400);
  assert.equal((await get("/wallpaper.svg", { method: "POST" })).status, 405);
});

test("the three previews answer in both themes", async () => {
  for (const kind of ["palette", "terminal", "ime"]) for (const theme of ["machine", "samaritan"]) {
    const r = await get(`/preview/${kind}.svg?theme=${theme}`);
    assert.equal(r.status, 200, `${kind} ${theme}`);
    assert.match(await r.text(), /^<svg /);
  }
  assert.equal((await get("/preview/palette.svg?theme=x")).status, 400);
});

test("everything else is left to the assets", async () => {
  asked = [];
  for (const p of ["/", "/zh/", "/ports/ghostty", "/preview/other.svg", "/mcp/", "/nope", "/english", "/en.txt"]) assert.equal(await (await get(p)).text(), "asset", p);
  assert.deepEqual(asked, ["/", "/zh/", "/ports/ghostty", "/preview/other.svg", "/mcp/", "/nope", "/english", "/en.txt"]);
});

test("the addresses English had under /en lead to the root, where it lives now", async () => {
  asked = [];
  for (const [from, to] of [["/en", "/"], ["/en/", "/"], ["/en/agents", "/agents"], ["/en/ports/ghostty.md", "/ports/ghostty.md"], ["/en/?a=1#x", "/?a=1"], ["/en//evil.example", "/evil.example"]]) {
    const r = await get(from);
    assert.equal(r.status, 301, from);
    assert.equal(r.headers.get("location"), B + to, from);
  }
  assert.deepEqual(asked, []);
});
