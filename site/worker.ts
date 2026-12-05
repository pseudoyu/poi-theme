// The Worker behind poi.pseudoyu.com. Pages and plain files are static assets; this answers the three
// things that are worked out per request: the MCP server, a wallpaper at a given size, and the previews.
// It also sends the addresses English had under /en to the root, where English lives now.
// It reads nothing about the caller and stores nothing.
import { THEMES, type ThemeKey } from "../src/core/tokens.ts";
import { handle, wallpaperSvg } from "../src/mcp/server.ts";
import { imeSvg, paletteSvg, terminalSvg } from "../src/preview/svg.ts";

interface Env { ASSETS: { fetch(req: Request): Promise<Response> } }

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "content-type, accept, authorization, mcp-protocol-version, mcp-session-id, last-event-id", "Access-Control-Max-Age": "86400" };
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...CORS } });
const svg = (body: string) => new Response(body, { headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=3600", "X-Content-Type-Options": "nosniff", "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'", "Access-Control-Allow-Origin": "*" } });
const text = (body: string, status: number, extra: Record<string, string> = {}) => new Response(body, { status, headers: { "Content-Type": "text/plain; charset=utf-8", ...extra } });
const themeOf = (v: string | null): ThemeKey | null => (v === null ? "machine" : THEMES.includes(v as ThemeKey) ? (v as ThemeKey) : null);

/** MCP over HTTP, stateless: one JSON-RPC message (or a batch) in a POST, the answer as JSON. */
async function mcp(req: Request): Promise<Response> {
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (req.method !== "POST") return text("This is an MCP server: POST JSON-RPC to it. Tools are listed at /llms.txt.\n", 405, { Allow: "POST, OPTIONS", ...CORS });
  const raw = await req.text();
  if (raw.length > 300_000) return json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Request too large" } }, 413);
  let msg: unknown;
  try { msg = JSON.parse(raw); } catch { return json({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }, 400); }
  if (Array.isArray(msg)) {
    if (!msg.length || msg.length > 50) return json({ jsonrpc: "2.0", id: null, error: { code: -32600, message: "Invalid Request" } }, 400);
    const answers = msg.map(handle).filter((a) => a !== null);
    return answers.length ? json(answers) : new Response(null, { status: 202, headers: CORS });
  }
  const answer = handle(msg);
  return answer === null ? new Response(null, { status: 202, headers: CORS }) : json(answer);
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url), q = url.searchParams;
    if (url.pathname === "/mcp") return mcp(req);
    if (/^\/en(\/|$)/.test(url.pathname)) return Response.redirect(url.origin + (url.pathname.slice(3).replace(/^\/+/, "/") || "/") + url.search, 301);
    const preview = /^\/preview\/(palette|terminal|ime)\.svg$/.exec(url.pathname);
    if (url.pathname === "/wallpaper.svg" || preview) {
      if (req.method !== "GET" && req.method !== "HEAD") return text("GET only\n", 405, { Allow: "GET, HEAD" });
      const th = themeOf(q.get("theme"));
      if (!th) return text(`theme must be one of: ${THEMES.join(", ")}\n`, 400);
      if (preview) return svg(preview[1] === "palette" ? paletteSvg(th) : preview[1] === "terminal" ? terminalSvg(th) : imeSvg(th));
      return svg(wallpaperSvg(th, Number(q.get("width") ?? 3840), Number(q.get("height") ?? 2160), q.get("host") ?? undefined));
    }
    return env.ASSETS.fetch(req);
  },
};
