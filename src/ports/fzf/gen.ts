import { text, type Gen } from "../../core/port.ts";

export const gen: Gen = {
  id: "fzf",
  files({ p }) {
    // One line of options, to be added to FZF_DEFAULT_OPTS.
    return [text("colors", `--color=bg:-1,gutter:-1,bg+:${p.surface2},fg:${p.fg},fg+:${p.ink},hl:${p.accent},`
      + `hl+:${p.accent},info:${p.dimmer},prompt:${p.accent},pointer:${p.accent},`
      + `marker:${p.green_b},spinner:${p.accent},header:${p.dimmer},border:${p.faint}\n`)];
  },
};
