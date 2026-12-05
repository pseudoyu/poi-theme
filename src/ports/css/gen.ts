// CSS for the web: the custom properties of every look, and the components built on them.
// One file carries both themes, so it is written once (for machine) and reads Samaritan's tokens itself.
import type { Gen } from "../../core/port.ts";
import { text } from "../../core/port.ts";
import { webVars } from "../../core/tokens.ts";
import { COMPONENTS } from "./components.ts";

const block = (selector: string, vars: Record<string, string>, scheme: string) =>
  `${selector} {\n${Object.entries(vars).map(([k, v]) => `  --${k}: ${v};`).join("\n")}\n  color-scheme: ${scheme};\n}\n`;

/** tokens.css: three looks. Light is Machine as a beige window, dark is Machine as a black screen, and
    data-theme="samaritan" is Samaritan, which has one look. */
export function tokensCss(): string {
  return "/* POI: custom properties, generated from tokens/machine.json and tokens/samaritan.json. Do not edit. */\n" +
    block(':root, [data-appearance="light"]', webVars("machine", "light"), "light") + "\n" +
    block('[data-appearance="dark"]', webVars("machine", "dark"), "dark") + "\n" +
    block('[data-theme="samaritan"]', webVars("samaritan", "dark"), "dark");
}

export const gen: Gen = {
  id: "css",
  themes: ["machine"],
  files() {
    const tokens = tokensCss();
    return [
      text("tokens.css", tokens),
      text("poi.css", tokens + "\n/* Components */\n" + COMPONENTS),
    ];
  },
};
