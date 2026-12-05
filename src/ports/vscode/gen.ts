// VS Code: an extension folder holding both themes. Copy the folder to ~/.vscode/extensions/poi-theme/,
// restart, then pick "POI Machine" or "POI Samaritan" with Preferences: Color Theme.
// Machine sits on the navy terminal surface. The window is one flat colour told apart by one-pixel lines; the
// accent marks the selection, the focus border and the cursor.
import { text, type Gen } from "../../core/port.ts";
import { ansi, palette, THEMES, type Pal } from "../../core/tokens.ts";

/** The steps of the surface the editor sits on: the navy terminal's own where the theme has them. */
export function tones(p: Pal) {
  const h = p.herdr;
  return {
    bg: p.term_bg ?? p.bg, chip: h?.chip ?? p.bg1, row: h?.row ?? p.panel, hover: h?.hover ?? p.surface2,
    line: h?.line ?? p.faint, dim: p.term_dim ?? p.comment, mute: h?.mute ?? p.mute, tx: p.term_fg,
  };
}

const ANSI = ["Black", "Red", "Green", "Yellow", "Blue", "Magenta", "Cyan", "White"];

export function colors(p: Pal): Record<string, string> {
  const { bg, chip, row, hover, line, dim, mute, tx } = tones(p), c = ansi(p.key);
  return {
    focusBorder: p.accent, foreground: tx, disabledForeground: dim, descriptionForeground: mute,
    errorForeground: p.red_b, "icon.foreground": mute, "selection.background": p.accent_dim,
    "widget.border": line, "widget.shadow": bg, "scrollbar.shadow": bg,
    "textLink.foreground": p.blue_b, "textLink.activeForeground": p.blue_b,
    "textPreformat.foreground": p.special, "textBlockQuote.background": chip, "textBlockQuote.border": line,
    "textCodeBlock.background": chip,

    "editor.background": bg, "editor.foreground": tx,
    "editorCursor.foreground": p.accent, "editorCursor.background": p.on_accent,
    "editor.selectionBackground": p.accent_dim, "editor.inactiveSelectionBackground": p.accent_dim + "99",
    "editor.selectionHighlightBackground": p.accent_dim + "66",
    "editor.wordHighlightBackground": p.accent_dim + "40", "editor.wordHighlightStrongBackground": p.accent_dim + "66",
    "editor.findMatchBackground": p.accent_dim, "editor.findMatchBorder": p.accent,
    "editor.findMatchHighlightBackground": p.accent_dim + "99",
    "editor.lineHighlightBackground": chip,
    "editorLineNumber.foreground": dim, "editorLineNumber.activeForeground": p.ink,
    "editorIndentGuide.background1": line, "editorIndentGuide.activeBackground1": dim,
    "editorWhitespace.foreground": line, "editorRuler.foreground": line,
    "editorBracketMatch.background": row, "editorBracketMatch.border": mute,
    "editorGutter.background": bg, "editorGutter.addedBackground": p.green,
    "editorGutter.modifiedBackground": p.warn, "editorGutter.deletedBackground": p.red,
    "editorError.foreground": p.red_b, "editorWarning.foreground": p.warn, "editorInfo.foreground": p.blue_b,
    "editorHint.foreground": p.cyan_b,
    "editorWidget.background": chip, "editorWidget.foreground": tx, "editorWidget.border": line,
    "editorSuggestWidget.background": chip, "editorSuggestWidget.foreground": tx, "editorSuggestWidget.border": line,
    "editorSuggestWidget.selectedBackground": p.accent, "editorSuggestWidget.selectedForeground": p.on_accent,
    "editorSuggestWidget.highlightForeground": p.blue_b, "editorSuggestWidget.focusHighlightForeground": p.on_accent,
    "editorHoverWidget.background": chip, "editorHoverWidget.foreground": tx, "editorHoverWidget.border": line,
    "diffEditor.insertedTextBackground": p.green + "26", "diffEditor.removedTextBackground": p.red + "26",
    "peekView.border": line, "peekViewEditor.background": chip, "peekViewResult.background": bg,
    "peekViewTitle.background": bg,

    "editorGroup.border": line, "editorGroupHeader.tabsBackground": bg, "editorGroupHeader.tabsBorder": line,
    "tab.activeBackground": bg, "tab.activeForeground": tx, "tab.activeBorderTop": p.frame,
    "tab.inactiveBackground": bg, "tab.inactiveForeground": dim, "tab.border": line,
    "tab.hoverBackground": chip, "tab.hoverForeground": tx, "tab.unfocusedActiveForeground": mute,
    "breadcrumb.background": bg, "breadcrumb.foreground": dim, "breadcrumb.focusForeground": tx,
    "breadcrumb.activeSelectionForeground": tx,

    "sideBar.background": bg, "sideBar.foreground": tx, "sideBar.border": line, "sideBarTitle.foreground": mute,
    "sideBarSectionHeader.background": bg, "sideBarSectionHeader.foreground": mute,
    "sideBarSectionHeader.border": line,
    "activityBar.background": bg, "activityBar.foreground": tx, "activityBar.inactiveForeground": dim,
    "activityBar.border": line, "activityBar.activeBorder": p.frame,
    "activityBarBadge.background": line, "activityBarBadge.foreground": tx,
    "statusBar.background": bg, "statusBar.foreground": mute, "statusBar.border": line,
    "statusBar.noFolderBackground": bg, "statusBar.noFolderForeground": mute,
    "statusBar.debuggingBackground": p.warn, "statusBar.debuggingForeground": p.bg,
    "statusBarItem.hoverBackground": row, "statusBarItem.remoteBackground": row, "statusBarItem.remoteForeground": tx,
    "statusBarItem.errorBackground": bg, "statusBarItem.errorForeground": p.red_b,
    "statusBarItem.warningBackground": bg, "statusBarItem.warningForeground": p.warn,
    "titleBar.activeBackground": bg, "titleBar.activeForeground": tx, "titleBar.inactiveBackground": bg,
    "titleBar.inactiveForeground": dim, "titleBar.border": line,
    "panel.background": bg, "panel.border": line, "panelTitle.activeForeground": tx,
    "panelTitle.inactiveForeground": dim, "panelTitle.activeBorder": p.frame,

    "list.activeSelectionBackground": p.accent, "list.activeSelectionForeground": p.on_accent,
    "list.activeSelectionIconForeground": p.on_accent,
    "list.inactiveSelectionBackground": hover, "list.inactiveSelectionForeground": tx,
    "list.hoverBackground": row, "list.hoverForeground": tx,
    "list.focusBackground": p.accent, "list.focusForeground": p.on_accent, "list.focusOutline": p.accent,
    "list.highlightForeground": p.blue_b, "list.focusHighlightForeground": p.on_accent,
    "list.errorForeground": p.red_b, "list.warningForeground": p.warn, "list.dropBackground": p.accent_dim,
    "input.background": chip, "input.foreground": tx, "input.border": line, "input.placeholderForeground": dim,
    "inputOption.activeBorder": p.accent, "inputOption.activeBackground": p.accent_dim,
    "inputOption.activeForeground": tx,
    "inputValidation.errorBackground": chip, "inputValidation.errorForeground": tx,
    "inputValidation.errorBorder": p.red_b,
    "inputValidation.warningBackground": chip, "inputValidation.warningForeground": tx,
    "inputValidation.warningBorder": p.warn,
    "inputValidation.infoBackground": chip, "inputValidation.infoForeground": tx,
    "inputValidation.infoBorder": p.blue_b,
    "dropdown.background": chip, "dropdown.foreground": tx, "dropdown.border": line,
    "checkbox.background": chip, "checkbox.foreground": tx, "checkbox.border": line,
    "button.background": hover, "button.foreground": tx, "button.border": line, "button.hoverBackground": line,
    "button.secondaryBackground": row, "button.secondaryForeground": tx, "button.secondaryHoverBackground": hover,
    "badge.background": line, "badge.foreground": tx, "progressBar.background": p.frame,
    "scrollbarSlider.background": line + "80", "scrollbarSlider.hoverBackground": line + "cc",
    "scrollbarSlider.activeBackground": dim + "cc",
    "menu.background": chip, "menu.foreground": tx, "menu.border": line, "menu.separatorBackground": line,
    "menu.selectionBackground": p.accent, "menu.selectionForeground": p.on_accent,
    "menubar.selectionBackground": row, "menubar.selectionForeground": tx,
    "quickInput.background": chip, "quickInput.foreground": tx, "quickInputTitle.background": bg,
    "quickInputList.focusBackground": p.accent, "quickInputList.focusForeground": p.on_accent,
    "pickerGroup.border": line, "pickerGroup.foreground": mute,
    "notifications.background": chip, "notifications.foreground": tx, "notifications.border": line,
    "notificationCenterHeader.background": bg, "notificationCenterHeader.foreground": mute,
    "settings.headerForeground": tx, "settings.modifiedItemIndicator": p.warn,

    "gitDecoration.addedResourceForeground": p.green_b, "gitDecoration.untrackedResourceForeground": p.green_b,
    "gitDecoration.modifiedResourceForeground": p.warn, "gitDecoration.deletedResourceForeground": p.red_b,
    "gitDecoration.conflictingResourceForeground": p.magenta_b, "gitDecoration.ignoredResourceForeground": dim,

    "terminal.background": bg, "terminal.foreground": tx, "terminal.border": line,
    "terminal.selectionBackground": p.accent_dim,
    "terminalCursor.foreground": p.accent, "terminalCursor.background": p.on_accent,
    ...Object.fromEntries(ANSI.map((n, i) => [`terminal.ansi${n}`, c[i]])),
    ...Object.fromEntries(ANSI.map((n, i) => [`terminal.ansiBright${n}`, c[i + 8]])),
  };
}

/** Text key, background key: every pair of workbench colours that puts text on a background it also sets. */
export const PAIRS: [string, string][] = [
  ["foreground", "editor.background"], ["descriptionForeground", "editor.background"],
  ["disabledForeground", "editor.background"], ["errorForeground", "editor.background"],
  ["textLink.foreground", "editor.background"], ["textPreformat.foreground", "textCodeBlock.background"],
  ["editor.foreground", "editor.background"], ["editor.foreground", "editor.selectionBackground"],
  ["editor.foreground", "editor.lineHighlightBackground"], ["editor.foreground", "editor.findMatchBackground"],
  ["editorCursor.background", "editorCursor.foreground"],
  ["editorLineNumber.foreground", "editor.background"], ["editorLineNumber.foreground", "editor.lineHighlightBackground"],
  ["editorLineNumber.activeForeground", "editor.lineHighlightBackground"],
  ["editorWidget.foreground", "editorWidget.background"],
  ["editorSuggestWidget.foreground", "editorSuggestWidget.background"],
  ["editorSuggestWidget.highlightForeground", "editorSuggestWidget.background"],
  ["editorSuggestWidget.selectedForeground", "editorSuggestWidget.selectedBackground"],
  ["editorSuggestWidget.focusHighlightForeground", "editorSuggestWidget.selectedBackground"],
  ["editorHoverWidget.foreground", "editorHoverWidget.background"],
  ["editor.foreground", "peekViewEditor.background"],
  ["tab.activeForeground", "tab.activeBackground"], ["tab.inactiveForeground", "tab.inactiveBackground"],
  ["tab.hoverForeground", "tab.hoverBackground"], ["tab.inactiveForeground", "tab.hoverBackground"],
  ["tab.unfocusedActiveForeground", "tab.activeBackground"],
  ["breadcrumb.foreground", "breadcrumb.background"], ["breadcrumb.focusForeground", "breadcrumb.background"],
  ["sideBar.foreground", "sideBar.background"], ["sideBarTitle.foreground", "sideBar.background"],
  ["sideBarSectionHeader.foreground", "sideBarSectionHeader.background"],
  ["activityBar.foreground", "activityBar.background"], ["activityBar.inactiveForeground", "activityBar.background"],
  ["activityBarBadge.foreground", "activityBarBadge.background"],
  ["statusBar.foreground", "statusBar.background"], ["statusBar.noFolderForeground", "statusBar.noFolderBackground"],
  ["statusBar.debuggingForeground", "statusBar.debuggingBackground"],
  ["statusBar.foreground", "statusBarItem.hoverBackground"],
  ["statusBarItem.remoteForeground", "statusBarItem.remoteBackground"],
  ["statusBarItem.errorForeground", "statusBarItem.errorBackground"],
  ["statusBarItem.warningForeground", "statusBarItem.warningBackground"],
  ["titleBar.activeForeground", "titleBar.activeBackground"], ["titleBar.inactiveForeground", "titleBar.inactiveBackground"],
  ["panelTitle.activeForeground", "panel.background"], ["panelTitle.inactiveForeground", "panel.background"],
  ["list.activeSelectionForeground", "list.activeSelectionBackground"],
  ["list.inactiveSelectionForeground", "list.inactiveSelectionBackground"],
  ["list.hoverForeground", "list.hoverBackground"], ["list.focusForeground", "list.focusBackground"],
  ["list.focusHighlightForeground", "list.focusBackground"], ["list.highlightForeground", "sideBar.background"],
  ["list.errorForeground", "sideBar.background"], ["list.warningForeground", "sideBar.background"],
  ["input.foreground", "input.background"], ["input.placeholderForeground", "input.background"],
  ["inputOption.activeForeground", "inputOption.activeBackground"],
  ["inputValidation.errorForeground", "inputValidation.errorBackground"],
  ["inputValidation.warningForeground", "inputValidation.warningBackground"],
  ["inputValidation.infoForeground", "inputValidation.infoBackground"],
  ["dropdown.foreground", "dropdown.background"], ["checkbox.foreground", "checkbox.background"],
  ["button.foreground", "button.background"], ["button.foreground", "button.hoverBackground"],
  ["button.secondaryForeground", "button.secondaryBackground"],
  ["button.secondaryForeground", "button.secondaryHoverBackground"],
  ["badge.foreground", "badge.background"],
  ["menu.foreground", "menu.background"], ["menu.selectionForeground", "menu.selectionBackground"],
  ["menubar.selectionForeground", "menubar.selectionBackground"],
  ["quickInput.foreground", "quickInput.background"], ["quickInputList.focusForeground", "quickInputList.focusBackground"],
  ["pickerGroup.foreground", "quickInput.background"],
  ["notifications.foreground", "notifications.background"],
  ["notificationCenterHeader.foreground", "notificationCenterHeader.background"],
  ["settings.headerForeground", "editor.background"],
  ["gitDecoration.addedResourceForeground", "sideBar.background"],
  ["gitDecoration.untrackedResourceForeground", "sideBar.background"],
  ["gitDecoration.modifiedResourceForeground", "sideBar.background"],
  ["gitDecoration.deletedResourceForeground", "sideBar.background"],
  ["gitDecoration.conflictingResourceForeground", "sideBar.background"],
  ["gitDecoration.ignoredResourceForeground", "sideBar.background"],
  ["terminal.foreground", "terminal.background"], ["terminal.foreground", "terminal.selectionBackground"],
  ["terminalCursor.background", "terminalCursor.foreground"],
];

interface Rule { name: string; scope: string[]; settings: { foreground: string; fontStyle?: string } }

/** Syntax, by the roles the Zed theme gives it; the greys are the surface's own so they read on navy. */
export function tokenColors(p: Pal): Rule[] {
  const { dim, mute, tx } = tones(p);
  const rule = (name: string, foreground: string, scope: string[], fontStyle?: string): Rule =>
    ({ name, scope, settings: fontStyle === undefined ? { foreground } : { foreground, fontStyle } });
  return [
    rule("Comment", dim, ["comment", "punctuation.definition.comment"]),
    rule("Doc comment", mute, ["comment.block.documentation", "comment.line.documentation"]),
    rule("Variable, property", tx, ["variable", "variable.other.property", "variable.other.object.property",
      "support.type.property-name", "meta.object-literal.key", "meta.embedded", "source.groovy.embedded"]),
    rule("Special variable", p.magenta_b, ["variable.language"]),
    rule("Keyword", p.keyword, ["keyword", "storage", "storage.type", "storage.modifier", "keyword.operator.new",
      "keyword.operator.expression", "keyword.operator.logical.python"]),
    rule("Operator", p.ink2, ["keyword.operator"]),
    rule("Preprocessor", p.magenta_b, ["meta.preprocessor", "keyword.control.directive",
      "punctuation.definition.directive"]),
    rule("Tag", p.keyword, ["entity.name.tag"]),
    rule("Attribute", p.warn, ["entity.other.attribute-name"]),
    rule("Function", p.blue_b, ["entity.name.function", "support.function", "meta.function-call.generic"]),
    rule("Type, constructor, enum", p.cyan_b, ["entity.name.type", "entity.name.class", "entity.name.namespace",
      "entity.other.inherited-class", "support.type", "support.class"]),
    rule("Constant, number, boolean", p.warn, ["constant", "constant.numeric", "constant.language",
      "support.constant", "variable.other.constant", "variable.other.enummember"]),
    rule("Label", p.special, ["entity.name.label"]),
    rule("String", p.green_b, ["string", "markup.inline.raw", "markup.fenced_code.block", "markup.raw"]),
    rule("Escape, regular expression, symbol", p.special, ["constant.character.escape", "string.regexp",
      "constant.other.symbol", "constant.other.placeholder"]),
    rule("Punctuation", mute, ["punctuation", "meta.brace", "punctuation.definition.tag"]),
    rule("Special punctuation", p.special, ["punctuation.definition.template-expression",
      "punctuation.section.embedded"]),
    // headings and list markers: the keyword colour, which reads on both themes (Samaritan's accent red does not)
    rule("List marker", p.keyword, ["punctuation.definition.list.begin.markdown",
      "beginning.punctuation.definition.list"]),
    rule("Heading", p.keyword, ["markup.heading", "entity.name.section"], "bold"),
    rule("Emphasis", p.ink, ["markup.italic"], "italic"),
    rule("Strong", p.ink, ["markup.bold"], "bold"),
    rule("Link", p.blue_b, ["markup.underline.link", "string.other.link"]),
    rule("Inserted", p.green_b, ["markup.inserted"]),
    rule("Changed", p.warn, ["markup.changed"]),
    rule("Deleted", p.red_b, ["markup.deleted"]),
    rule("Invalid", p.red_b, ["invalid"]),
  ];
}

export function theme(p: Pal): string {
  return JSON.stringify({
    $schema: "vscode://schemas/color-theme", name: `POI ${p.title}`, type: "dark",
    colors: colors(p), tokenColors: tokenColors(p),
  }, null, 2) + "\n";
}

const themePath = (p: Pal) => `themes/${p.id}-color-theme.json`;

export const gen: Gen = {
  id: "vscode",
  // one folder carries both themes, so it is written once, for machine
  themes: ["machine"],
  files(ctx) {
    const pals = THEMES.map((t) => (t === ctx.theme ? ctx.p : palette(t)));
    const pkg = {
      name: "poi-theme", displayName: "POI", version: "0.1.0", publisher: "poi-theme",
      description: pals.map((p) => `POI ${p.title}: ${p.about}`).join(" "),
      license: "MIT", engines: { vscode: "^1.75.0" }, categories: ["Themes"],
      contributes: { themes: pals.map((p) => ({ label: `POI ${p.title}`, uiTheme: "vs-dark", path: "./" + themePath(p) })) },
    };
    return [text("package.json", JSON.stringify(pkg, null, 2) + "\n"), ...pals.map((p) => text(themePath(p), theme(p)))];
  },
};
