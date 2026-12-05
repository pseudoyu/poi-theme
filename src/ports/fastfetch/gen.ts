import { text, type Ctx, type Gen } from "../../core/port.ts";
import { jsonDumps } from "../../core/py.ts";

const MODULES = ["Title", "Separator", "OS", "Host", "Kernel", "Uptime", "Packages", "Shell", "Display", "DE",
  "WM", "WMTheme", "Theme", "Icons", "Font", "Cursor", "Terminal", "TerminalFont", "CPU", "GPU",
  "Memory", "Swap", "Disk", "LocalIp", "Battery", "PowerAdapter", "Locale", "Break", "Colors"];

// The POI mark: four corners around a point. fastfetch colours a logo by its $1 and $2 marks: the corners
// are slot 1 (the theme's accent), the point is slot 2 (white).
export const LOGO = [
  "$1┏━━         ━━┓",
  "$1┃             ┃",
  "",
  "       $2●",
  "",
  "$1┃             ┃",
  "$1┗━━         ━━┛",
];

function config({ p, params }: Ctx, logo: string, lines: string[]): string {
  const first = p.key === "machine" ? "yellow" : "red";
  const what = lines.join("\n") === LOGO.join("\n") ? "four corners around a point as the logo" : "a logo of its own";
  const source = String(params.logoPath).replaceAll("{key}", p.key).replaceAll("{id}", p.id).replaceAll("{file}", logo);
  const body = {
    $schema: "https://github.com/fastfetch-cli/fastfetch/raw/dev/doc/json_schema.json",
    logo: { type: "file", source, color: { "1": first, "2": "white" }, padding: { top: 1, right: 3 } },
    display: { color: { keys: first, title: "white" } },
    modules: MODULES,
  };
  return `// POI ${p.title} for fastfetch: ${what}, keys in ${first}.\n` + jsonDumps(body, { indent: 2 }) + "\n";
}

export const gen: Gen = {
  id: "fastfetch",
  // logoPath: where the logo file will be on the computer, as the config names it
  //   ({file} is the logo's file name here, {id} the theme's id, {key} its key)
  // logo: the lines of the drawing, $1 and $2 opening its two colour slots; one list for every theme, or
  //   { <theme key>: lines } for a drawing per theme
  params: { logoPath: "~/.config/fastfetch/{file}", logo: LOGO },
  files(ctx) {
    const { p, params } = ctx, logo = `${p.id}-logo.txt`;
    const lines: string[] = Array.isArray(params.logo) ? params.logo : params.logo[p.key];
    return [text(`${p.id}.jsonc`, config(ctx, logo, lines)), text(logo, lines.map((l) => l + "\n").join(""))];
  },
};
