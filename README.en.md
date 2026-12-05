# POI

[中文](README.md) · English · [日本語](README.ja.md)

One theme for the whole computer: a single set of colour and shape tokens, written out for 27 tools. Two
themes share it:

- **Machine**: black screens, beige windows, a navy terminal. Yellow marks the one thing in focus.
- **Samaritan**: near-black, off-white text, flat one-pixel lines. Red is the only accent.

The site, with every port's files and steps: <https://poi.pseudoyu.com/en/>

![The palette of Machine](https://poi.pseudoyu.com/preview/palette.svg?theme=machine)

## Install

```sh
npx github:pseudoyu/poi-theme install            # lists the tools it finds and asks about each
npx github:pseudoyu/poi-theme install ghostty    # one port
npx github:pseudoyu/poi-theme apply samaritan    # switch everything installed to the other theme
npx github:pseudoyu/poi-theme doctor             # compare what was installed with what is on disk
npx github:pseudoyu/poi-theme uninstall          # take it all out again
```

The installer only places files and edits single lines or marked blocks in config files. It runs no system
command. Before it touches a file you already have it keeps a `.pre-poi` copy beside it, and it records what
it did in `~/.local/state/poi/installed.json`, so `uninstall` puts things back exactly. `--dry-run` only says
what would change.

The package is not on npm yet, so the commands run from this repository; after that it is `npx poi-theme`.

## Ports

| Group | Ports |
|---|---|
| Terminal and command line | Ghostty, Windows Terminal, herdr, Claude Code, Starship, fastfetch, btop, Atuin, fzf |
| Editors | Neovim, Zed, VS Code |
| Input methods | Rime: Squirrel (macOS), fcitx5 (Linux), Weasel (Windows) |
| Desktop | KDE Plasma, boot screen, macOS, icon sets, wallpaper, fonts |
| Apps | Chrome, Telegram Desktop, Slack, Alma |
| Web | CSS variables and components, Tailwind preset |

Every file a port writes is in [`themes/`](themes), to read or copy. `npx github:pseudoyu/poi-theme list`
prints the ids.

Each port's page says whether it is in daily use or only generated and format-checked. In 0.1, Windows
Terminal, VS Code, Rime Weasel, Neovim, fastfetch, the boot screen, Telegram and the Tailwind preset are
generated and format-checked only, not yet seen in the real app. The installer is new: it has only been
tested in a temporary home folder.

## For agents

```sh
npx skills add pseudoyu/poi-theme                                   # four skills
claude mcp add --transport http poi https://poi.pseudoyu.com/mcp    # the read-only MCP server
```

In Claude Code, `/plugin marketplace add pseudoyu/poi-theme` and then `/plugin install poi@poi-theme` also works.

- Skills: `poi-theme` (install, switch, undo), `poi-ui` (web pages in this theme), `poi-wallpaper` (a wallpaper for a screen), `poi-port` (a port for a new app)
- MCP tools: `list_themes`, `get_tokens`, `list_ports`, `get_port`, `preview`, `check_colors`
- Plain files: [`/llms.txt`](https://poi.pseudoyu.com/llms.txt), [`/tokens/machine.json`](https://poi.pseudoyu.com/tokens/machine.json), [`/tokens/samaritan.json`](https://poi.pseudoyu.com/tokens/samaritan.json), [`/poi.css`](https://poi.pseudoyu.com/poi.css)

## On the web

```html
<link rel="stylesheet" href="https://poi.pseudoyu.com/poi.css">
<html data-appearance="light">   <!-- or dark, or data-theme="samaritan" -->
```

The three rules, the roles and the components are in [DESIGN.md](DESIGN.md).

## Developing

Needs Node 22.18 or newer (it runs the TypeScript as it is) and pnpm.

```sh
pnpm install
node --test test/         # every test
node scripts/gen.ts       # rewrites themes/ and DESIGN.md
node scripts/bundle.ts     # dist/cli.mjs and dist/index.mjs
node site/build.ts        # the site, into site/dist
pnpm dev                  # the site and /mcp, locally
```

After changing tokens or a generator, commit `themes/` and `dist/` with it; a test compares them. To write a
new port, read [`skills/poi-port/SKILL.md`](skills/poi-port/SKILL.md).

## Licence and name

MIT, except the Telegram folder, which is GPL-3.0. Other sources are in [NOTICE](NOTICE).

POI stands for Palette of Interest. It is an unofficial homage to how a certain machine saw the world; every
drawing is original, and it uses no footage, logos or names from any show.
