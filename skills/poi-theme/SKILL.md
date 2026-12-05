---
name: poi-theme
description: Install the POI theme (Machine or Samaritan) on this computer, switch between the two, check it, or take it out again. Use when someone asks to theme their terminal, editor, Rime candidate window, KDE or macOS with POI, to switch POI theme, or to undo it.
---

# POI theme on this computer

POI is one set of colour tokens written out for 27 tools. The installer only places files and edits single
lines or marked blocks in config files. It runs no system command, keeps a `<name>.pre-poi` copy of any file
it replaces, and records what it did in `~/.local/state/poi/installed.json`, so `uninstall` is exact.

## Commands

```sh
npx github:pseudoyu/poi-theme list                      # every port, and which are installed here
npx github:pseudoyu/poi-theme install --dry-run         # what it would change for the tools it finds
npx github:pseudoyu/poi-theme install ghostty neovim    # install the named ports
npx github:pseudoyu/poi-theme install rime              # the Rime front end of this system
npx github:pseudoyu/poi-theme apply samaritan           # switch everything installed to the other theme
npx github:pseudoyu/poi-theme doctor                    # compare what was installed with what is on disk
npx github:pseudoyu/poi-theme uninstall [id ...]        # take ports out; with no id, all of them
npx github:pseudoyu/poi-theme files <id> -o <folder>    # only write a port's files, for the ports set by hand
```

`--theme machine|samaritan` picks the theme (machine). `--yes` answers every question with yes.

## How to do it

1. Run `list` and `install --dry-run`, and show the person which files and lines would change.
2. Install only the ports they agree to, by id. Without ids the installer asks about each tool it finds,
   which needs a terminal that can answer; from an agent, pass ids or `--yes`.
3. Each port prints a `then:` line when the tool needs something after the files are in place (reload the
   config, pick the theme in a settings page). Do it, or tell the person exactly that step. The installer
   does not do it.
4. Run `doctor`. Every line should end in `Done`. A `Check` line names the file that differs.
5. Say which ports are marked "not yet seen on a real desktop" (`list` and each port's page say so): those
   files are generated and format-checked only.

When `install` answers `Not installed`, it found something of its own name that it did not put there. Read
the message, show it to the person, and do not delete their file to make room.

A port's page, in plain text: `https://poi.pseudoyu.com/en/ports/<id>.md` (also `/ports/<id>.md` in Chinese
and `/ja/ports/<id>.md`). The whole list: `https://poi.pseudoyu.com/llms.txt`.
