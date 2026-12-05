// Rime's candidate window on macOS (Squirrel): squirrel.custom.yaml, a patch that adds one colour scheme and
// selects it for light and dark. Link or copy it into ~/Library/Rime and redeploy.
import { text, type Gen } from "../../core/port.ts";
import { bgr } from "../../core/color.ts";
import type { Pal } from "../../core/tokens.ts";
import { fill } from "../kde-conf/fill.ts";

/** The colour keys of a Rime scheme and the palette colour each takes. */
export const SCHEME_COLORS: [string, string][] = [["back_color", "panel"], ["border_color", "faint"],
  ["text_color", "ink2"], ["hilited_text_color", "accent"], ["hilited_back_color", "panel"],
  ["candidate_text_color", "ink"], ["comment_text_color", "mute"], ["label_color", "mute"],
  ["hilited_candidate_back_color", "accent"], ["hilited_candidate_text_color", "on_accent"],
  ["hilited_candidate_label_color", "on_accent"], ["hilited_comment_text_color", "on_accent"]];

/** Squirrel's own layout: square, a thin line round the window, one row of candidates. */
export const SQUIRREL_STYLE = [
  "candidate_list_layout: linear",
  'candidate_format: "%c %@ "',
  "inline_preedit: true",
  "# square, with a thin line round the window",
  "corner_radius: 0",
  "hilited_corner_radius: 0",
  "border_height: 2",
  "border_width: 2",
  "shadow_size: 0",
  'font_face: "PingFangSC-Regular,HanaMinB"',
  "font_point: 16",
  'label_font_face: "IBMPlexMono-Regular"',
  "label_font_point: 12",
  'comment_font_face: "IBMPlexMono-Regular"',
  "comment_font_point: 13",
];

/** The name a scheme is stored under when none is given: the theme's id with underscores. */
export const schemeKey = (p: Pal): string => p.id.replaceAll("-", "_");

/** One colour scheme as it sits under `patch:` in a Rime custom file (Squirrel, Weasel): the
 *  preset_color_schemes/<key> line, its name and author, the front end's own style lines if any, then the
 *  colours, written blue first (0xBBGGRR) with the hex beside each. */
export function schemeYaml(p: Pal, opt: { key?: string; style?: string[] } = {}): string {
  const lines = [`name: ${p.title}`, "author: pseudoyu", ...(opt.style ?? []),
    ...SCHEME_COLORS.map(([k, c]) => `${k}: ${bgr(p[c])}   # ${p[c]}`)];
  return `  preset_color_schemes/${opt.key ?? schemeKey(p)}:\n` + lines.map((l) => `    ${l}\n`).join("");
}

export const gen: Gen = {
  id: "rime-squirrel",
  // schemeKey: the name the scheme is stored under ({id}, {key} are the theme's); null: the id with underscores
  params: { schemeKey: null },
  files({ p, params }) {
    const key = params.schemeKey ? fill(params.schemeKey, p) : schemeKey(p);
    return [text("squirrel.custom.yaml", `# Squirrel custom settings: POI ${p.title}, the same colours as the terminal themes.
# Squirrel writes colours as 0xBBGGRR.
patch:
  style/color_scheme: ${key}
  style/color_scheme_dark: ${key}

${schemeYaml(p, { key, style: SQUIRREL_STYLE })}`)];
  },
};
