// Slack: the string its custom theme box takes (Preferences, Appearance, Custom theme, Import): four colours
// for the navigation bar, the selected item, the presence dot and the notification badge. Slack works out
// the text colours itself, and keeps the theme in the account, one per workspace.
import { text, type Gen } from "../../core/port.ts";
import type { Pal } from "../../core/tokens.ts";

/** Navigation, selected item, presence, notification. */
export const sidebar = (p: Pal): string[] => [p.panel, p.accent, p.green_b, p.red];

export const gen: Gen = {
  id: "slack",
  files({ p }) {
    return [text("sidebar-theme.txt", sidebar(p).map((c) => c.toUpperCase()).join(",") + "\n")];
  },
};
