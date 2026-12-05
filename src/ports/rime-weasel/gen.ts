// Rime's candidate window on Windows (Weasel): weasel.custom.yaml, a patch that adds one colour scheme, selects
// it for light and dark, and squares the window. Copy it into %APPDATA%\Rime and redeploy.
import { text, type Gen } from "../../core/port.ts";
import { bgr } from "../../core/color.ts";
import { SCHEME_COLORS, schemeKey } from "../rime-squirrel/gen.ts";

// Weasel's colour keys, in the order they are written. The colours are the ones the Squirrel scheme gives the
// same parts; one key has another name there.
const KEYS = ["text_color", "candidate_text_color", "label_color", "comment_text_color", "back_color",
  "border_color", "hilited_text_color", "hilited_back_color", "hilited_candidate_text_color",
  "hilited_candidate_back_color", "hilited_label_color", "hilited_comment_text_color"];
const SQUIRREL_NAME: Record<string, string> = { hilited_label_color: "hilited_candidate_label_color" };
const squirrel = new Map(SCHEME_COLORS);

/** Weasel's colour keys and the palette colour each takes. */
export const WEASEL_COLORS: [string, string][] = KEYS.map((k) => [k, squirrel.get(SQUIRREL_NAME[k] ?? k)!]);

export const gen: Gen = {
  id: "rime-weasel",
  files({ p }) {
    const key = schemeKey(p);
    return [text("weasel.custom.yaml", `# Weasel custom settings: POI ${p.title}, the same colours as the Squirrel scheme on macOS.
# Not yet seen on a real Windows desktop: the key names are the ones in Weasel's own weasel.yaml, and the
# result has not been looked at. Weasel writes colours as 0xBBGGRR.
patch:
  style/color_scheme: ${key}
  style/color_scheme_dark: ${key}
  # square, with a one-pixel line round the window
  style/layout/border_width: 1
  style/layout/corner_radius: 0
  style/layout/round_corner: 0

  preset_color_schemes/${key}:
    name: ${p.title}
    author: pseudoyu
${WEASEL_COLORS.map(([k, c]) => `    ${k}: ${bgr(p[c])}   # ${p[c]}\n`).join("")}`)];
  },
};
