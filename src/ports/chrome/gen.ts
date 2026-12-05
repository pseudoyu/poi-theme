import { text, type Gen } from "../../core/port.ts";
import type { Pal } from "../../core/tokens.ts";
import { rgbTriple as c } from "../../core/color.ts";
import { jsonDumps } from "../../core/py.ts";

// A Chrome theme is an unpacked extension: a folder holding this manifest.json, loaded from chrome://extensions.
function manifest(p: Pal): string {
  return jsonDumps({
    manifest_version: 3, version: "1.0", name: p.title,
    description: `Chrome colours for the ${p.title} terminal and desktop theme.`,
    theme: { colors: {
      frame: c(p.bg), frame_inactive: c(p.panel), frame_incognito: c(p.bg),
      toolbar: c(p.panel), toolbar_text: c(p.ink), toolbar_button_icon: c(p.ink2),
      tab_text: c(p.ink), tab_background_text: c(p.mute),
      tab_background_text_inactive: c(p.dimmer),
      bookmark_text: c(p.ink2), omnibox_background: c(p.bg), omnibox_text: c(p.ink),
      ntp_background: c(p.bg), ntp_text: c(p.ink), ntp_link: c(p.accent),
      button_background: c(p.surface2),
    }, tints: { buttons: [-1, -1, -1] } },
  }, { indent: 2 }) + "\n";
}

export const gen: Gen = {
  id: "chrome",
  files({ p }) { return [text("manifest.json", manifest(p))]; },
};
