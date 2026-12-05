// The design in words: what DESIGN.md, /llms.txt and the MCP resource poi://design say.
export const VERSION = "0.1.0";
export const SITE = "https://poi.pseudoyu.com";
export const REPO = "https://github.com/pseudoyu/poi-theme";
/** What npm is asked for. The package is not on npm yet, so it comes from the repository; once it is
 * published this becomes "poi-theme". Every text that shows a command goes through `say` or uses these. */
export const PKG = "github:pseudoyu/poi-theme";
export const NPX = `npx ${PKG}`;

export const DESIGN = `# POI design

POI is one set of colour and shape tokens, written out for terminals, editors, the Rime candidate window,
KDE and macOS, wallpapers and the web. Two themes share it.

- **Machine**: black screens, beige windows, a navy terminal. Yellow marks the one thing in focus.
- **Samaritan**: near-black with a green-grey cast, off-white text, flat one-pixel lines. Red is the one accent.

## Three rules

1. **The accent is the one thing in focus.** A selected row, the window in front, the candidate about to be
   typed. Never decoration, never two things at once. Whatever has the pointer or the keyboard also gets
   four corner marks.
2. **Red is only for a threat** (Machine): something failed, something will be destroyed. Never for emphasis,
   and always with the word beside it. In Samaritan the accent is already red, so a failure is never colour
   alone: the word is always there, in the brighter red.
3. **Square corners, one-pixel edges.** In Machine a thing you can press is raised and a thing you type in is
   sunken, each drawn with a light and a dark one-pixel line. In Samaritan nothing is raised or sunken: a
   control is a one-pixel outline. No radius, no blur, no shadow unless something floats.

## Surfaces and roles

A tool draws on one surface and asks for a role, never for a hex.

Roles, the same eight on every surface: \`bg\`, \`bg-2\`, \`line\`, \`tx-3\`, \`tx-2\`, \`tx\`, \`accent\`, \`on-accent\`.
Signals, per surface: \`danger\`, \`ok\`, \`warn\`, \`link\`.

Machine has five surfaces: \`screen\` (desk, panels, status line), \`window\` (app windows, the web in light),
\`terminal\` (Ghostty, herdr, code), \`data\` (tables and monitors, olive), \`log\` (logs, dark text on green).
Samaritan has one: \`screen\`.

## On the web

\`tokens.css\` holds custom properties for three looks, chosen on \`<html>\`:

- \`data-appearance="light"\`: Machine as a beige raised window on a black desk
- \`data-appearance="dark"\`: Machine as a black screen with line frames
- \`data-theme="samaritan"\`: Samaritan

\`poi.css\` adds components: \`.win\` and \`.wbar\` (a window and its title strip), \`.bar\` (the status line),
\`.raised\` and \`.sunken\` (the two materials), \`.btn\`, \`.seg\`, \`.field\`, \`.cmd\` (a command to copy),
\`.tbl\` and \`.tr\` (a sunken list with a raised header), \`.group\` (an etched box), \`.term\`, \`.code\`,
\`.ime\` (the candidate window), \`.tag\`, \`.kbd\`, \`.status\`, and \`.cmk\` (four corner marks on the one
thing in focus).

Use the variables, never a copied hex. Text on its background reaches 4.5:1; the accent as a thin mark or
large text may sit lower, and is never the only carrier of meaning.

## Type and shape

IBM Plex Sans for the interface, IBM Plex Mono for labels, code and figures (tabular numbers), with the
system's Chinese and Japanese fonts behind them. Radius 0. Edges 1px. Corner marks 10px long, 2px wide.
Motion is short (120ms) and only where state changes.

## Names

"POI" stands for Palette of Interest. The project is an unofficial homage to how a certain machine saw the
world; every drawing is original, and it uses no footage, logos or names from any show.
`;
