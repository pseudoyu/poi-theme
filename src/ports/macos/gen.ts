// What a switcher script needs to put a theme on macOS: a file of key=value lines (accent, highlight,
// wallpaper, appearance, window border).
import { text, type Gen } from "../../core/port.ts";
import { fill } from "../kde-conf/fill.ts";

export const gen: Gen = {
  id: "macos",
  // wallpaper: where the theme's picture is; {id}, {key} are the theme's names
  params: { wallpaper: "$HOME/.local/share/wallpapers/{id}.png" },
  files({ p, params }) {
    const machine = p.key === "machine";
    return [text("macos", `# POI ${p.title} on macOS: what a switcher script applies.
# accent: 0 red, 1 orange, 2 yellow, 3 green, 4 blue, 5 purple, 6 pink, -1 graphite
accent=${machine ? 2 : 0}
highlight="${machine ? "1.000000 0.937255 0.690196 Yellow" : "1.000000 0.733333 0.721569 Red"}"
wallpaper="${fill(params.wallpaper, p)}"
# Dark appearance for the whole Mac: menu bar, Dock, system windows and the apps that follow it.
dark=true
# A square 2px line in the accent around the window in front (JankyBorders). Empty: none.
border=${p.accent.replace(/^#+/, "")}
`)];
  },
};
