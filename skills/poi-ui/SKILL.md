---
name: poi-ui
description: Build or restyle a web page with the POI theme. Use when someone asks for a page, component or app in the POI look (Machine or Samaritan), or to check that a page follows it. Colours come from roles, three rules decide where the accent goes, and contrast is checked before the work is called done.
---

# Web pages in POI

## Get the tokens

Pick one, in this order:

- A page with no build step: `<link rel="stylesheet" href="https://poi.pseudoyu.com/poi.css">` (variables and
  components) or `/tokens.css` (variables only).
- A project with npm: `npm install github:pseudoyu/poi-theme`, then `import "poi-theme/poi.css"`. With Tailwind
  CSS 4, `@import "poi-theme/tailwind";` after `@import "tailwindcss";` gives `bg-poi-bg`, `text-poi-text`,
  `border-poi-edge` and the rest.
- Anything else: `https://poi.pseudoyu.com/tokens/machine.json` and `/tokens/samaritan.json` (Design Tokens
  format), or the MCP tool `get_tokens`.

Read `https://poi.pseudoyu.com/llms.txt` once: it has the design in words and every address.

## Choose the look on `<html>`

- `data-appearance="light"`: Machine, a beige raised window on a black desk
- `data-appearance="dark"`: Machine, a black screen with line frames
- `data-theme="samaritan"`: Samaritan, near-black, off-white text, red accent

## The rules

1. **The accent is the one thing in focus**: the selected row, the window in front, the primary action.
   Never decoration, never two things at once. The element with the pointer or keyboard also gets four
   corner marks (`.cmk`).
2. **Red is only for a threat** in Machine: something failed or will be destroyed, always with the word
   beside it. In Samaritan the accent is already red, so a failure is never colour alone.
3. **Square corners, one-pixel edges.** Machine: what you press is raised, what you type in is sunken
   (`.raised`, `.sunken`). Samaritan: a one-pixel outline, nothing raised. No radius, no blur.

Write colours as variables (`var(--color-text)`), never as a copied hex: the variables change with the look.
Use the components `poi.css` already has before drawing new ones: `.win`, `.wbar`, `.bar`, `.btn`, `.seg`,
`.field`, `.cmd`, `.tbl` / `.tr`, `.group`, `.term`, `.code`, `.ime`, `.tag`, `.kbd`, `.status`.

Type: IBM Plex Sans for the interface, IBM Plex Mono for labels, code and figures, the system's Chinese and
Japanese fonts behind them. Motion is short (120ms) and only where state changes.

## Before saying it is done

Check the stylesheet for colours that are not in the theme, and for text pairs under 4.5:1. With the `poi`
MCP server connected, call `check_colors` with the CSS and the theme. Without it:

```sh
curl -s https://poi.pseudoyu.com/mcp -H 'content-type: application/json' -d '{"jsonrpc":"2.0","id":1,
  "method":"tools/call","params":{"name":"check_colors","arguments":{"theme":"machine","css":"<the css>"}}}'
```

Replace each colour it reports with the role it suggests, then look at the rendered page in all the looks
the page offers. Count the accents on one screen: more than one thing in the accent colour breaks rule 1.
