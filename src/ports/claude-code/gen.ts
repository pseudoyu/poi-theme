import { text, type Gen } from "../../core/port.ts";
import type { Pal } from "../../core/tokens.ts";
import { jsonDumps } from "../../core/py.ts";

function theme(p: Pal): string {
  const a = p.claude_ansi;
  if (a) {
    // The same output is drawn by terminals with different backgrounds, so text names ANSI colours and each
    // terminal uses its own palette; only the bands are fixed colours, readable under light and dark text.
    const y = "ansi:yellowBright", w = "ansi:whiteBright", k = "ansi:blackBright";
    return jsonDumps({
      name: p.title,
      base: "dark-ansi",
      overrides: {
        text: w, inverseText: "ansi:black", inactive: k, inactiveShimmer: "ansi:white",
        subtle: k, promptBorder: "ansi:white", promptBorderShimmer: w,
        userMessageBackground: a.band, userMessageBackgroundHover: a.band2,
        composerSidebarBackground: a.band, selectionBg: a.band2,
        bashMessageBackgroundColor: a.band, bashBorder: y,
        permission: y, permissionShimmer: y,
        suggestion: "ansi:greenBright", remember: "ansi:blueBright",
        autoAccept: "ansi:magentaBright", autoAcceptShimmer: "ansi:magentaBright",
        skill: "ansi:cyanBright", merged: "ansi:magentaBright", effortUltra: "ansi:redBright",
        planMode: "ansi:cyanBright", background: "ansi:cyan", ide: "ansi:blueBright",
        claudeBlue_FOR_SYSTEM_SPINNER: y, claudeBlueShimmer_FOR_SYSTEM_SPINNER: y,
        success: "ansi:green", error: "ansi:redBright", warning: "ansi:yellow",
        warningShimmer: y, rate_limit_fill: y, rate_limit_empty: k,
        claude: y, claudeShimmer: w, clawd_body: y, // spinner words and logo, red in the ANSI base
      },
    }, { indent: 2 }) + "\n";
  }
  return jsonDumps({
    name: p.title,
    base: "dark",
    overrides: {
      text: p.ink, inverseText: p.bg, inactive: p.mute, inactiveShimmer: p.ink2,
      subtle: p.faint2, promptBorder: p.frame, promptBorderShimmer: p.frame_hi,
      userMessageBackground: p.surface2, userMessageBackgroundHover: p.surface3,
      composerSidebarBackground: p.panel, selectionBg: p.accent_dim,
      bashMessageBackgroundColor: p.bash_bg, bashBorder: p.accent,
      permission: p.accent, permissionShimmer: p.accent_hi,
      suggestion: p.green_b, remember: p.blue_b,
      autoAccept: p.magenta_b, autoAcceptShimmer: p.mag_hi,
      skill: p.cyan_b, merged: p.magenta_b, effortUltra: p.red_b, planMode: p.cyan_b,
      background: p.cyan, ide: p.blue_b,
      claudeBlue_FOR_SYSTEM_SPINNER: p.accent, claudeBlueShimmer_FOR_SYSTEM_SPINNER: p.accent_hi,
      success: p.green, error: p.red_b, warning: p.warn, warningShimmer: p.warn_hi,
      rate_limit_fill: p.accent, rate_limit_empty: p.surface3,
    },
  }, { indent: 2 }) + "\n";
}

export const gen: Gen = {
  id: "claude-code",
  files({ p }) {
    // <id>.json goes in ~/.claude/themes; theme-name holds the value Claude Code's "theme" setting takes for it.
    return [text(`${p.id}.json`, theme(p)), text("theme-name", `custom:${p.id}\n`)];
  },
};
