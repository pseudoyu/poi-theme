import { text, type Ctx, type Gen } from "../../core/port.ts";

function theme({ p }: Ctx): string {
  // A theme without its own herdr group keeps the plain look: panels a step above the terminal's background.
  const h = p.herdr ?? { panel: p.panel, row: p.accent_row, chip: p.surface2, hover: p.accent_row,
    line: p.surface3, dim: p.dimmer, mute: p.mute };
  const under = h.panel === "reset" ? "the terminal's own background" : `a step above the terminal's ${p.bg}`;
  return `[theme]
# POI ${p.title} for herdr, the same palette as the terminal theme: ${p.about}
# "terminal" stays the base, so any token not listed below follows the terminal ANSI palette.
name = "terminal"

auto_switch = false
[theme.custom]
# Surfaces
panel_bg = "${h.panel}"       # tab bar, popups, modals    (${under})
sidebar_bg = "${h.panel}"     # sidebar
active_row_bg = "${h.row}"  # focused space / agent row
selection_bg = "${p.accent_dim}"   # navigate-mode cursor row   (Ghostty selection)
surface0 = "${h.chip}"       # unfocused tab chips
surface1 = "${h.hover}"       # hover / drag rows
surface_dim = "${h.line}"    # separators, scrollbar track
# Text
text = "${p.ink}"           # main text                  (ANSI bright white)
subtext0 = "${p.ink2}"       # dim labels                 (ANSI white)
overlay0 = "${h.dim}"       # muted text, unfocused pane borders (ANSI bright black)
overlay1 = "${h.mute}"       # secondary labels, scrollbar thumb
# Accents and agent states
accent = "${p.accent}"         # focused pane border, focused tab, key hints (cursor colour)
mauve = "${p.magenta_b}"          # branch names, resize mode  (ANSI bright magenta)
green = "${p.green_b}"          # idle                       (ANSI bright green)
yellow = "${p.yellow_b}"         # working                    (ANSI bright yellow)
red = "${p.red_b}"            # blocked                    (ANSI bright red)
blue = "${p.blue_b}"           # finished notification      (ANSI bright blue)
teal = "${p.cyan_b}"           # done / unseen              (ANSI bright cyan)
peach = "${p.warn}"          # interrupted / warning
`;
}

export const gen: Gen = {
  id: "herdr",
  files(ctx) { return [text("herdr.toml", theme(ctx))]; },
};
