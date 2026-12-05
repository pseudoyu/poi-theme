---
name: poi-port
description: Write a POI theme port for an app that has none yet - a generator, its test and its entry in the list of ports - in the poi-theme repository. Use when someone wants POI colours in a new terminal, editor, app or desktop component, or asks how to contribute a port.
---

# A new port

A port is a generator (tokens in, files out), a test, and one entry in the list of ports. The site page, the
plain-text page, the installer steps and the MCP answers are all written from that entry.

Work in a checkout of `https://github.com/pseudoyu/poi-theme`. Node 22.18 or newer runs the TypeScript as it
is; there is no build step while you work.

## 1. The generator: `src/ports/<id>/gen.ts`

```ts
import { text, type Ctx, type Gen } from "../../core/port.ts";

function theme({ p }: Ctx): string {
  return `# POI ${p.title}\nbackground = ${p.bg}\nforeground = ${p.ink}\ncursor = ${p.accent}\n`;
}
export const gen: Gen = { id: "myapp", files: (ctx) => [text(`${ctx.p.id}.conf`, theme(ctx))] };
```

- Pure: `files(ctx)` returns `{ path, data }[]`. No `node:` imports, no file reads, no `Buffer`: the same
  code runs in a browser and in a Worker. Data the app's format needs lives in a `.ts` file beside it.
- `ctx.p` is the palette of the theme asked for: read `src/core/tokens.ts` (`palette`) for its keys, and
  `src/ports/ghostty/gen.ts` for a finished example. `p.id` is `poi-machine` or `poi-samaritan`, `p.title`
  `Machine` or `Samaritan`.
- Never write a hex that is in the palette as a literal. A colour the app needs and the palette lacks is a
  question about the tokens, not a new literal.
- Map by role, then check the three rules: the accent only on the thing in focus (cursor, selection, the
  active tab), red only for errors in Machine, no rounded or blurred parts where the app lets you choose.
- Something the reader may want different (a size, a name) is `params` with a default.
- Register it: add `gen` to `LIST` in `src/ports/gens-new.ts`.

## 2. The test: `test/<id>.test.ts`

With `node:test`. At least: both themes return files; two runs return the same bytes; every colour written
is in the theme (`allColors(theme)`); text on its background reaches 4.5:1 (`contrast` from
`src/core/color.ts`); and the file parses in the app's own format (JSON, TOML, the app's `--check` flag when
it is installed). `test/new.test.ts` has these checks for several ports.

```sh
node --test test/<id>.test.ts
```

## 3. The entry: `src/ports/manifest.ts`

Add one object to `PORTS`: `id`, `group`, `name`, `os`, `how`, `gens`, `puts` (where each file goes, and any
single line the app's config needs), and the texts `lead`, `then`, `know`, each in Chinese, English and
Japanese. Set `unverified: true` and a `seen` row with the state `"checked"` until you have looked at the
theme in the real app; say in `know` what you could not check.

An installer step may only place a file, add or replace one line, or add a marked block. It never runs a
command. What the app needs after that (a reload, a settings page) goes in `then`, for the person to do.

## 4. Check the whole thing

```sh
node scripts/gen.ts                      # rewrites themes/, so the new files show in the diff
node --test test/                        # every test, the site and the installer included
node dist/cli.mjs install <id> --home "$(mktemp -d)" --dry-run   # after `node scripts/bundle.ts`
node site/build.ts && npx wrangler dev   # the port's page at /ports/<id>
```

Open the page and the app. A port is done when the app has been seen wearing it, in both themes, and the
`seen` row says where.

## Names and pictures

The project is an unofficial homage and uses no footage, logos, names or lines from any show. A port's
files, comments and drawings follow that: describe colours and shapes in plain words.
