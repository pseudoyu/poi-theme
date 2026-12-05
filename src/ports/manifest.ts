// The 27 ports: what each is, which generators write its files, where the files go, and what to tell
// the person, in Chinese, English and Japanese. The site, the installer, the MCP server and the plain-text
// pages are all written from this one list.
import type { ThemeKey } from "../core/tokens.ts";
import { PKG } from "../design.ts";

export type Lang = "zh" | "en" | "ja";
export const LANGS: Lang[] = ["zh", "en", "ja"];
/** The language the site opens in, at its root; the other two live under /zh and /ja. */
export const ROOT_LANG: Lang = "en";
export const langPath = (lang: Lang): string => (lang === ROOT_LANG ? "" : "/" + lang);
/** One text in the three languages: Chinese, English, Japanese. */
export type L = [zh: string, en: string, ja: string];
export const say = (l: L, lang: Lang): string => l[LANGS.indexOf(lang)].replace(/\b(npx|npm install) poi-theme\b/g, `$1 ${PKG}`);

export type Os = "macos" | "linux" | "windows";
export type Group = "terminal" | "editors" | "input" | "desktop" | "apps" | "web";
/** How a port goes in: one command, the installer's `rime` name, its own command, from npm, or by hand. */
export type How = "cmd" | "rime" | "own" | "npm" | "hand";
/** Where it has been seen: the same files in daily use, generated and format-checked only, or this site. */
export type Seen = "daily" | "checked" | "site";

/** Where a generator's files go. {id} is the theme's id (poi-machine), {key} its key (machine). */
export type Put =
  | { put: "files"; gen: string; to: string; only?: string; strip?: string; on?: Os[]; themes?: ThemeKey[] }
  | { put: "line"; file: string; match: string; line: string; onlyIfExists?: boolean; on?: Os[] }
  | { put: "block"; file: string; gen: string; from: string; comment: string; clash: string; on?: Os[] }
  | { put: "blocktext"; file: string; body: string; comment: string; clash: string; on?: Os[] }
  | { put: "rime"; file: string; gen: string; from: string; on?: Os[] };

export interface Port {
  id: string;
  group: Group;
  name: L | string;
  os: (Os | "web")[];
  how: How;
  /** Generators whose files make up this port (what `files`, get_port and the downloads hand out). */
  gens: string[];
  puts?: Put[];
  /** Built and format-checked, never seen on a real desktop of that kind. */
  unverified?: boolean;
  lead: L;
  /** What the person does after the installer, or the steps of a by-hand port. */
  then?: L[];
  know?: L[];
  seen: [on: string, system: string, state: Seen][];
}

export const GROUPS: [Group, L][] = [
  ["terminal", ["终端和命令行", "Terminal and command line", "ターミナルとコマンドライン"]],
  ["editors", ["编辑器", "Editors", "エディタ"]],
  ["input", ["输入法", "Input methods", "入力メソッド"]],
  ["desktop", ["桌面", "Desktop", "デスクトップ"]],
  ["apps", ["应用", "Apps", "アプリ"]],
  ["web", ["网页", "Web", "Web"]],
];

const MAC = "macOS 27", ARCH = "Arch Linux, KDE Plasma 6";
const daily = (...on: string[]): Port["seen"] => on.map((o) => [o, o === "macOS" ? MAC : ARCH, "daily"]);

export const PORTS: Port[] = [
  // ---- terminal ----
  {
    id: "ghostty", group: "terminal", name: "Ghostty", os: ["macos", "linux"], how: "cmd", gens: ["ghostty"],
    puts: [
      { put: "files", gen: "ghostty", to: "~/.config/ghostty/themes", only: "^{id}" },
      { put: "line", file: "~/.config/ghostty/config", match: "^theme\\s*=", line: "theme = {id}" },
    ],
    lead: ["藏青底的终端：十六色、暖白的字、黄色的光标和选区。一个主题文件，配置里加一行。", "The navy terminal: sixteen colours, cream text, a yellow cursor and a yellow selection. One theme file and one line in your config.", "紺色のターミナル。16 色、クリーム色の文字、黄色のカーソルと選択範囲。テーマファイル 1 つと、設定に 1 行。"],
    then: [["重新载入 Ghostty 的配置：macOS 按 ⌘ ⇧ ,，Linux 按 Ctrl ⇧ ,。", "Reload Ghostty's config: ⌘ ⇧ , on macOS, Ctrl ⇧ , on Linux.", "Ghostty の設定を再読み込みします。macOS は ⌘ ⇧ ,、Linux は Ctrl ⇧ ,。"]],
    know: [
      ["你自己在配置里写的颜色优先于主题。", "Colours your own config sets win over the theme's.", "自分の設定に書いた色は、テーマより優先されます。"],
      ["用终端自己 16 色画的工具不需要单独的端：bat、delta、lazygit 都会跟着变。", "Tools that draw with the terminal's own 16 colours need no port: bat, delta and lazygit follow.", "ターミナルの 16 色で描くツールには専用のポートが要りません。bat、delta、lazygit はそのまま追従します。"],
      ["Machine 另带两份：{id}-data（橄榄底，看表格）和 {id}-log（绿底，看日志），用 ghostty --theme={id}-data 开。", "Machine brings two more: {id}-data (olive, for tables) and {id}-log (green, for logs). Open one with ghostty --theme={id}-data.", "Machine にはあと 2 つあります。{id}-data（オリーブ、表向け）と {id}-log（緑、ログ向け）。ghostty --theme={id}-data で開きます。"],
    ],
    seen: daily("macOS", "Linux"),
  },
  {
    id: "windows-terminal", group: "terminal", name: "Windows Terminal", os: ["windows"], how: "cmd", gens: ["windows-terminal"], unverified: true,
    puts: [{ put: "files", gen: "windows-terminal", to: "~/AppData/Local/Microsoft/Windows Terminal/Fragments/poi-theme" }],
    lead: ["两套配色方案放进一个片段文件，Windows Terminal 启动时自己读。", "Both colour schemes in one fragment file, which Windows Terminal reads when it starts.", "2 つの配色を 1 つのフラグメントファイルに入れます。Windows Terminal が起動時に読み込みます。"],
    then: [["重开 Windows Terminal，在「设置 → 配置文件 → 外观 → 配色方案」里选 POI Machine 或 POI Samaritan。", "Restart Windows Terminal, then pick POI Machine or POI Samaritan under Settings → Profiles → Appearance → Color scheme.", "Windows Terminal を再起動し、「設定 → プロファイル → 外観 → 配色」で POI Machine か POI Samaritan を選びます。"]],
    seen: [["Windows", "Windows 11", "checked"]],
  },
  {
    id: "herdr", group: "terminal", name: "herdr", os: ["macos", "linux"], how: "cmd", gens: ["herdr"],
    puts: [{ put: "block", file: "~/.config/herdr/config.toml", gen: "herdr", from: "herdr.toml", comment: "#", clash: "^\\[theme" }],
    lead: ["侧栏和标签栏不填色，用终端自己的底；当前标签和选中行是强调色。", "The sidebar and tab bar take the terminal's own background; the current tab and the selected row carry the accent.", "サイドバーとタブバーは塗らず、ターミナルの背景をそのまま使います。現在のタブと選択行だけがアクセント色です。"],
    then: [["运行 herdr server reload-config。", "Run herdr server reload-config.", "herdr server reload-config を実行します。"]],
    know: [["config.toml 里已经有 [theme] 的话，安装器不动它，会把要加的几行打印出来。", "If config.toml already has a [theme] section the installer leaves it alone and prints the lines to add.", "config.toml に [theme] が既にある場合、インストーラは触らず、追加する行を表示します。"]],
    seen: daily("macOS", "Linux"),
  },
  {
    id: "claude-code", group: "terminal", name: "Claude Code", os: ["macos", "linux", "windows"], how: "cmd", gens: ["claude-code"],
    puts: [{ put: "files", gen: "claude-code", to: "~/.claude/themes", only: "\\.json$" }],
    lead: ["一份自定义主题：文字颜色都写成终端的 16 色，所以在哪个终端里就是哪个终端的配色。", "A custom theme whose text colours are the terminal's own 16, so it looks right in whichever terminal it runs in.", "文字色をターミナルの 16 色で指定したカスタムテーマ。どのターミナルで動かしても、その配色に合います。"],
    then: [["在 Claude Code 里输入 /theme，选 custom:{id}。已经开着的会话要重开才换。", "Type /theme in Claude Code and pick custom:{id}. Sessions already open need a restart.", "Claude Code で /theme と入力し、custom:{id} を選びます。開いているセッションは再起動が必要です。"]],
    seen: daily("macOS", "Linux"),
  },
  {
    id: "starship", group: "terminal", name: "Starship", os: ["macos", "linux", "windows"], how: "cmd", gens: ["starship"],
    puts: [{ put: "files", gen: "starship", to: "~/.config/poi" }],
    lead: ["两行的提示符：白色的框和名字，提示符是强调色，命令失败才用红。", "A two-line prompt: white frame and names, the prompt mark in the accent, red only for a failed command.", "2 行のプロンプト。枠と名前は白、プロンプト記号はアクセント色、赤は失敗したコマンドだけ。"],
    then: [["它是一整份提示符配置，不只是颜色，所以不覆盖你的 starship.toml。要用它：在 shell 配置里加 export STARSHIP_CONFIG=~/.config/poi/starship.toml。", "It is a whole prompt, not only colours, so it does not replace your starship.toml. To use it, add export STARSHIP_CONFIG=~/.config/poi/starship.toml to your shell's startup file.", "色だけでなくプロンプト全体の設定なので、starship.toml は上書きしません。使うには、シェルの設定に export STARSHIP_CONFIG=~/.config/poi/starship.toml を追加します。"]],
    seen: daily("macOS", "Linux"),
  },
  {
    id: "fastfetch", group: "terminal", name: "fastfetch", os: ["macos", "linux"], how: "cmd", gens: ["fastfetch"],
    puts: [{ put: "files", gen: "fastfetch", to: "~/.config/fastfetch" }],
    lead: ["四个角围着一个点的标志，项目名用强调色。", "The mark, four corners around a point, as the logo, with keys in the accent.", "四隅と中心の点のマークをロゴに、項目名をアクセント色に。"],
    then: [["运行 fastfetch -c ~/.config/fastfetch/{id}.jsonc。想让它成为默认，把这个文件复制成 config.jsonc。", "Run fastfetch -c ~/.config/fastfetch/{id}.jsonc. To make it the default, copy that file to config.jsonc.", "fastfetch -c ~/.config/fastfetch/{id}.jsonc を実行します。既定にするには、このファイルを config.jsonc にコピーします。"]],
    know: [["公开版的标志是重新画的，和作者自己电脑上用的那份不同，还没有在终端里看过。", "The logo in this release is a new drawing, not the one on the author's own computers, and has not been looked at in a terminal yet.", "公開版のロゴは描き直したもので、作者の環境のものとは異なり、まだターミナルで確認していません。"]],
    seen: [["macOS", MAC, "checked"], ["Linux", ARCH, "checked"]],
  },
  {
    id: "btop", group: "terminal", name: "btop", os: ["macos", "linux"], how: "cmd", gens: ["btop"],
    puts: [
      { put: "files", gen: "btop", to: "~/.config/btop/themes" },
      { put: "line", file: "~/.config/btop/btop.conf", match: "^color_theme\\s*=", line: 'color_theme = "{id}"', onlyIfExists: true },
    ],
    lead: ["Machine 用数据窗那套颜色：橄榄底、卡其色的字；Samaritan 用它唯一的近黑。", "Machine uses the data surface, olive with khaki text; Samaritan uses its one near-black.", "Machine はデータ面の配色（オリーブにカーキの文字）、Samaritan は唯一の黒に近い面を使います。"],
    then: [["重开 btop。", "Restart btop.", "btop を再起動します。"]],
    know: [["btop.conf 里 theme_background = false 的话，btop 不画自己的底，看到的是终端的底色。", "With theme_background = false in btop.conf, btop draws no background of its own and you see the terminal's.", "btop.conf で theme_background = false にすると、btop は背景を描かず、ターミナルの背景が見えます。"]],
    seen: daily("macOS", "Linux"),
  },
  {
    id: "atuin", group: "terminal", name: "Atuin", os: ["macos", "linux"], how: "cmd", gens: ["atuin"],
    puts: [
      { put: "files", gen: "atuin", to: "~/.config/atuin/themes" },
      { put: "blocktext", file: "~/.config/atuin/config.toml", body: '[theme]\nname = "{id}"', comment: "#", clash: "^\\[theme\\]" },
    ],
    lead: ["历史搜索界面的颜色：选中的那条是强调色。", "The history search's colours: the selected entry carries the accent.", "履歴検索の配色。選択中の項目がアクセント色です。"],
    seen: daily("macOS", "Linux"),
  },
  {
    id: "fzf", group: "terminal", name: "fzf", os: ["macos", "linux", "windows"], how: "cmd", gens: ["fzf"],
    puts: [{ put: "files", gen: "fzf", to: "~/.config/poi", strip: "", only: "^colors$" }],
    lead: ["一行 --color 参数：匹配的字、提示符和指针是强调色。", "One --color option: matches, the prompt and the pointer in the accent.", "--color オプション 1 行。一致部分、プロンプト、ポインタがアクセント色です。"],
    then: [["在 shell 配置里加一行：export FZF_DEFAULT_OPTS=\"$FZF_DEFAULT_OPTS $(cat ~/.config/poi/colors)\"", "Add one line to your shell's startup file: export FZF_DEFAULT_OPTS=\"$FZF_DEFAULT_OPTS $(cat ~/.config/poi/colors)\"", "シェルの設定に 1 行追加します: export FZF_DEFAULT_OPTS=\"$FZF_DEFAULT_OPTS $(cat ~/.config/poi/colors)\""]],
    seen: daily("macOS", "Linux"),
  },
  // ---- editors ----
  {
    id: "neovim", group: "editors", name: "Neovim", os: ["macos", "linux", "windows"], how: "cmd", gens: ["neovim"],
    puts: [{ put: "files", gen: "neovim", to: "~/.config/nvim" }],
    lead: ["一份自带全部颜色的 colorscheme，不依赖插件。", "A colorscheme that carries all its colours and needs no plugin.", "すべての色を自前で持つ colorscheme。プラグインは不要です。"],
    then: [["在 Neovim 里运行 :colorscheme {id}，想长期用就写进 init.lua：vim.cmd.colorscheme(\"{id}\")", "Run :colorscheme {id} in Neovim; to keep it, put vim.cmd.colorscheme(\"{id}\") in init.lua.", "Neovim で :colorscheme {id} を実行します。常用するなら init.lua に vim.cmd.colorscheme(\"{id}\") を書きます。"]],
    know: [["每个高亮组的颜色和作者日常用的手写配置一致，这份生成的文件本身还没有日常用过。", "Every highlight group has the colours of the hand-written config the author uses daily; this generated file itself has not been in daily use yet.", "各ハイライトグループの色は、作者が日常使っている手書きの設定と同じです。この生成ファイル自体は、まだ日常では使っていません。"]],
    seen: [["macOS", MAC, "checked"], ["Linux", ARCH, "checked"]],
  },
  {
    id: "zed", group: "editors", name: "Zed", os: ["macos", "linux", "windows"], how: "cmd", gens: ["zed"],
    puts: [{ put: "files", gen: "zed", to: "~/.config/zed/themes", only: "\\.json$" }],
    lead: ["编辑器、面板和终端一起换，语法颜色取自终端的 16 色。", "Editor, panels and terminal together, with syntax colours drawn from the terminal's 16.", "エディタ、パネル、ターミナルをまとめて。構文の色はターミナルの 16 色から取ります。"],
    then: [["打开主题选择器（⌘ K ⌘ T，或 Ctrl K Ctrl T），选这套主题。", "Open the theme selector (⌘ K ⌘ T, or Ctrl K Ctrl T) and pick the theme.", "テーマセレクタ（⌘ K ⌘ T、または Ctrl K Ctrl T）を開き、このテーマを選びます。"]],
    seen: daily("macOS", "Linux"),
  },
  {
    id: "vscode", group: "editors", name: "VS Code", os: ["macos", "linux", "windows"], how: "cmd", gens: ["vscode"], unverified: true,
    puts: [{ put: "files", gen: "vscode", to: "~/.vscode/extensions/poi-theme" }],
    lead: ["一个不用打包的主题扩展：两套主题，工作台和语法颜色都有。", "A theme extension that needs no packaging: both themes, workbench and syntax colours.", "パッケージ化の要らないテーマ拡張。2 つのテーマ、ワークベンチと構文の色を含みます。"],
    then: [["重开 VS Code，在「首选项 → 主题 → 颜色主题」里选 POI Machine 或 POI Samaritan。", "Restart VS Code and pick POI Machine or POI Samaritan under Preferences → Theme → Color Theme.", "VS Code を再起動し、「基本設定 → テーマ → 配色テーマ」で POI Machine か POI Samaritan を選びます。"]],
    know: [["这个端是新写的：文件能解析，对比度过线，还没有在 VS Code 里打开过。", "This port is new: its files parse and its contrast passes, and it has not been opened in VS Code yet.", "このポートは新規です。ファイルは解析でき、コントラストも基準を満たしますが、VS Code ではまだ開いていません。"]],
    seen: [["VS Code", "—", "checked"]],
  },
  // ---- input ----
  {
    id: "rime-squirrel", group: "input", name: ["Rime · 鼠须管", "Rime · Squirrel", "Rime · Squirrel"], os: ["macos"], how: "rime", gens: ["rime-squirrel"],
    puts: [{ put: "rime", file: "~/Library/Rime/squirrel.custom.yaml", gen: "rime-squirrel", from: "squirrel.custom.yaml" }],
    lead: ["候选窗的配色方案，作为补丁写进 squirrel.custom.yaml，雾凇拼音和其它方案照常更新。", "The candidate window's colour scheme, added as a patch in squirrel.custom.yaml, so rime_ice and other schemas keep updating as they are.", "候補ウィンドウの配色を、squirrel.custom.yaml にパッチとして追加します。rime_ice などのスキーマはそのまま更新できます。"],
    then: [["重新部署：输入法菜单里点「重新部署」，或按 ⌃ ⌥ `。", "Redeploy: the input menu, then Deploy, or ⌃ ⌥ `.", "再デプロイします。入力メニューの「Deploy」、または ⌃ ⌥ `。"]],
    know: [
      ["雾凇拼音自带 squirrel.yaml，更新时会覆盖它。安装器不碰那个文件，只写旁边的 .custom.yaml。", "rime_ice ships its own squirrel.yaml and overwrites it when it updates. The installer never touches that file, only the .custom.yaml beside it.", "rime_ice は独自の squirrel.yaml を持ち、更新時に上書きします。インストーラはそのファイルには触れず、隣の .custom.yaml だけを書きます。"],
      ["你的 .custom.yaml 已经选了配色方案的话，只换那一项，原文件留一份 squirrel.custom.yaml.pre-poi。", "If your .custom.yaml already picks a colour scheme, only that choice is replaced, and the file as it was is kept as squirrel.custom.yaml.pre-poi.", ".custom.yaml で既に配色を選んでいる場合、その項目だけを置き換え、元のファイルは squirrel.custom.yaml.pre-poi として残します。"],
      ["Rime 的颜色先写蓝色，是 0xBBGGRR。要抄颜色请抄生成的文件，不要抄色板。", "Rime writes colours blue first, as 0xBBGGRR. Copy values from the generated file, not from the palette.", "Rime の色は青が先の 0xBBGGRR です。値はパレットではなく、生成されたファイルからコピーしてください。"],
    ],
    seen: daily("macOS"),
  },
  {
    id: "fcitx5", group: "input", name: "Rime · fcitx5", os: ["linux"], how: "rime", gens: ["fcitx5"],
    puts: [
      { put: "files", gen: "fcitx5", to: "~/.local/share/fcitx5/themes/{id}" },
      { put: "line", file: "~/.config/fcitx5/conf/classicui.conf", match: "^Theme=", line: "Theme={id}" },
    ],
    lead: ["fcitx5 经典界面的主题：一份 theme.conf 和四个小图。", "A theme for fcitx5's classic UI: one theme.conf and four small pictures.", "fcitx5 のクラシック UI 用テーマ。theme.conf 1 つと小さな画像 4 つ。"],
    then: [["运行 fcitx5 -r 重启输入法。", "Restart the input method with fcitx5 -r.", "fcitx5 -r で入力メソッドを再起動します。"]],
    know: [["classicui.conf 里开了 UseDarkTheme 的话，深色下用的是 DarkTheme 那一项，要一起改。", "If classicui.conf has UseDarkTheme on, the DarkTheme entry is the one used in dark mode; change that too.", "classicui.conf で UseDarkTheme が有効な場合、ダーク時は DarkTheme の項目が使われます。そちらも変更してください。"]],
    seen: daily("Linux"),
  },
  {
    id: "rime-weasel", group: "input", name: ["Rime · 小狼毫", "Rime · Weasel", "Rime · Weasel"], os: ["windows"], how: "rime", gens: ["rime-weasel"], unverified: true,
    puts: [{ put: "rime", file: "~/AppData/Roaming/Rime/weasel.custom.yaml", gen: "rime-weasel", from: "weasel.custom.yaml" }],
    lead: ["和鼠须管同一套颜色，写进 weasel.custom.yaml，直角、一像素的边。", "The same colours as Squirrel's, in weasel.custom.yaml, with square corners and a one-pixel border.", "Squirrel と同じ色を weasel.custom.yaml に。角は直角、枠は 1 ピクセルです。"],
    then: [["重新部署：开始菜单里的「小狼毫 → 重新部署」。", "Redeploy: Weasel → Deploy in the Start menu.", "再デプロイします。スタートメニューの「Weasel → Deploy」。"]],
    know: [["这个端是新写的，还没有在真实的 Windows 桌面上看过。", "This port is new and has not been seen on a real Windows desktop.", "このポートは新規で、実際の Windows デスクトップではまだ確認していません。"]],
    seen: [["Windows", "Windows 11", "checked"]],
  },
  // ---- desktop ----
  {
    id: "kde-plasma", group: "desktop", name: "KDE Plasma", os: ["linux"], how: "cmd", gens: ["kde-colors", "kde-plasma-theme", "kde-aurorae", "kde-splash", "kde-conf"],
    puts: [
      { put: "files", gen: "kde-colors", to: "~/.local/share/color-schemes" },
      { put: "files", gen: "kde-plasma-theme", to: "~/.local/share/plasma/desktoptheme/{id}" },
      { put: "files", gen: "kde-aurorae", to: "~/.local/share/aurorae/themes" },
      { put: "files", gen: "kde-splash", to: "~/.local/share/plasma/look-and-feel/poi.{key}.splash", only: "^splash/", strip: "splash/" },
    ],
    lead: ["配色方案、面板主题、带角标的窗口边框和登录后的启动画面。图标是单独的端，开机画面也是。", "Colour schemes, the panel theme, window borders with corner marks and the splash screen. Icons are a port of their own, and so is the boot screen.", "配色、パネルテーマ、角マーク付きのウィンドウ枠、スプラッシュ画面。アイコンと起動画面は別のポートです。"],
    then: [
      ["文件装好后，在「系统设置 → 颜色和主题」里依次选：颜色、Plasma 外观、窗口装饰、欢迎屏幕。", "With the files in place, pick each under System Settings → Colors & Themes: Colors, Plasma Style, Window Decorations, Splash Screen.", "ファイルを入れたら、「システム設定 → 色とテーマ」で順に選びます。色、Plasma スタイル、ウィンドウの飾り、スプラッシュ画面。"],
      ["或者用命令：plasma-apply-colorscheme {scheme}，plasma-apply-desktoptheme {id}。", "Or by command: plasma-apply-colorscheme {scheme}, then plasma-apply-desktoptheme {id}.", "コマンドでも可能です: plasma-apply-colorscheme {scheme}、続けて plasma-apply-desktoptheme {id}。"],
    ],
    know: [
      ["面板的位置不变，这个端只改它们怎么画。", "Your panels stay where they are. The port changes how they are drawn, not where they sit.", "パネルの位置は変わりません。変わるのは描き方だけです。"],
      ["这一版的安装器只放文件，不替你运行系统命令，所以要自己点一次或敲一次。", "In this version the installer only places files and runs no system command for you, so the picking is yours to do once.", "このバージョンのインストーラはファイルを置くだけで、システムコマンドは実行しません。選択は一度、自分で行います。"],
      ["Chrome 自己画标题栏，不吃窗口边框，除非在它的设置里开「使用系统标题栏和边框」。", "Chrome draws its own title bar and ignores the window borders unless you turn on \"Use system title bar and borders\" in its settings.", "Chrome は自前でタイトルバーを描くため、設定で「システムのタイトルバーと枠線を使用」を有効にしない限り、ウィンドウ枠は反映されません。"],
    ],
    seen: [["Plasma 6", "Arch Linux", "daily"]],
  },
  {
    id: "kde-boot", group: "desktop", name: ["开机画面", "Boot screen", "起動画面"], os: ["linux"], how: "hand", gens: ["kde-boot"],
    lead: ["Plymouth 的开机动画：四个角的框和六格进度。要 root，所以不随普通安装一起装。", "A Plymouth boot animation: the box of four corners and six progress squares. It needs root, so the plain install never includes it.", "Plymouth の起動アニメーション。四隅の枠と 6 つの進捗マス。root が必要なので、通常のインストールには含まれません。"],
    then: [
      ["把文件写到一个文件夹：npx poi-theme files kde-boot -o ~/poi-boot", "Write the files to a folder: npx poi-theme files kde-boot -o ~/poi-boot", "ファイルをフォルダに書き出します: npx poi-theme files kde-boot -o ~/poi-boot"],
      ["Plymouth 读 PNG：把每个 SVG 转一下，例如 rsvg-convert frame-0.svg -o frame-0.png。", "Plymouth reads PNG: convert each SVG, for example rsvg-convert frame-0.svg -o frame-0.png.", "Plymouth は PNG を読みます。各 SVG を変換します。例: rsvg-convert frame-0.svg -o frame-0.png"],
      ["用 root 把 .plymouth、.script 和这些 PNG 放进 /usr/share/plymouth/themes/{id}/，运行 plymouth-set-default-theme -R {id}。", "As root, put the .plymouth, the .script and the PNGs in /usr/share/plymouth/themes/{id}/, then run plymouth-set-default-theme -R {id}.", "root で .plymouth、.script と PNG を /usr/share/plymouth/themes/{id}/ に置き、plymouth-set-default-theme -R {id} を実行します。"],
    ],
    know: [
      ["-R 会重建 initramfs，大约一分钟。回原样：plymouth-set-default-theme -R 加你原来的主题名。", "-R rebuilds the initramfs, about a minute. To go back: plymouth-set-default-theme -R with the theme you had.", "-R は initramfs を再構築します（約 1 分）。元に戻すには、以前のテーマ名で plymouth-set-default-theme -R を実行します。"],
      ["公开版的图案是重新画的，还没有在真机上开机看过。", "The drawing in this release is new and has not been watched on a real boot.", "公開版の図柄は描き直したもので、実機の起動ではまだ確認していません。"],
    ],
    seen: [["Plymouth", "Arch Linux", "checked"]],
  },
  {
    id: "macos", group: "desktop", name: "macOS", os: ["macos"], how: "hand", gens: ["macos"],
    lead: ["强调色、选中文字的高亮色和深色外观，和主题对上。", "The accent colour, the text highlight colour and the dark appearance, matched to the theme.", "アクセントカラー、テキストの強調表示色、ダーク外観をテーマに合わせます。"],
    then: [
      ["看这套主题用哪些值：npx poi-theme files macos，打开里面的 macos 文件。", "See the values the theme uses: npx poi-theme files macos, then open the macos file inside.", "テーマが使う値を確認します: npx poi-theme files macos を実行し、中の macos ファイルを開きます。"],
      ["在「系统设置 → 外观」里选深色，强调色和高亮色选最接近的一项（Machine 是黄色，Samaritan 是红色）。", "Under System Settings → Appearance choose Dark, and the nearest accent and highlight (yellow for Machine, red for Samaritan).", "「システム設定 → 外観」でダークを選び、アクセントカラーと強調表示色は最も近いものを選びます（Machine は黄、Samaritan は赤）。"],
      ["要精确的高亮色：defaults write -g AppleHighlightColor -string 加文件里 highlight 的值，然后重开应用。", "For the exact highlight: defaults write -g AppleHighlightColor -string with the file's highlight value, then reopen your apps.", "正確な強調表示色にするには、defaults write -g AppleHighlightColor -string にファイルの highlight の値を指定し、アプリを開き直します。"],
    ],
    know: [["macOS 的窗口样式换不了，这个端只动系统让改的那几项。", "macOS does not let a theme restyle its windows; this port sets only what the system offers.", "macOS ではウィンドウの見た目は変えられません。このポートが扱うのは、システムが許す項目だけです。"]],
    seen: daily("macOS"),
  },
  {
    id: "icons", group: "desktop", name: ["图标", "Icon sets", "アイコン"], os: ["linux"], how: "cmd", gens: ["icons-classic", "icons-line"],
    puts: [
      { put: "files", gen: "icons-classic", to: "~/.local/share/icons", themes: ["machine"] },
      { put: "files", gen: "icons-line", to: "~/.local/share/icons", themes: ["samaritan"] },
    ],
    lead: ["Machine 是全彩的拟物图标，Samaritan 是单色线条图标；没有画到的图标用它们继承的那一套。", "Full-colour icons in the old raised manner for Machine, one-colour line icons for Samaritan; what neither draws comes from the set it inherits.", "Machine は立体的なフルカラー、Samaritan は単色の線画。描いていないアイコンは、継承元のセットから取ります。"],
    then: [["在「系统设置 → 颜色和主题 → 图标」里选它。", "Pick it under System Settings → Colors & Themes → Icons.", "「システム設定 → 色とテーマ → アイコン」で選びます。"]],
    know: [
      ["继承的是 Tango 和 Flat Remix，没装的话缺的图标会落到系统默认。", "They inherit Tango and Flat Remix; without those installed, missing icons fall back to the system default.", "Tango と Flat Remix を継承します。入っていない場合、足りないアイコンはシステム既定になります。"],
      ["线条图标的字形来自 Lucide（ISC 许可）。", "The line glyphs are from Lucide, under the ISC licence.", "線画のグリフは Lucide（ISC ライセンス）のものです。"],
    ],
    seen: [["Plasma 6", "Arch Linux", "daily"]],
  },
  {
    id: "wallpaper", group: "desktop", name: ["壁纸", "Wallpaper", "壁紙"], os: ["macos", "linux", "windows"], how: "own", gens: ["wallpaper"],
    lead: ["按你的屏幕尺寸现画的矢量壁纸，不是缩放的图片。", "A vector wallpaper drawn for your screen's size, not a picture scaled to fit.", "画面サイズに合わせてその場で描くベクター壁紙。拡大縮小した画像ではありません。"],
    then: [
      ["npx poi-theme wallpaper --width 3840 --height 2160 --host \"My Mac\" -o wallpaper.svg，或者在本站首页填尺寸直接下载。", "npx poi-theme wallpaper --width 3840 --height 2160 --host \"My Mac\" -o wallpaper.svg, or set the size on this site's front page and download it.", "npx poi-theme wallpaper --width 3840 --height 2160 --host \"My Mac\" -o wallpaper.svg を実行するか、このサイトのトップでサイズを入れてダウンロードします。"],
      ["macOS 的桌面图片不认 SVG：用首页的 PNG 按钮，或 rsvg-convert 转一下再设。", "macOS does not take an SVG as a desktop picture: use the PNG button on the front page, or convert it with rsvg-convert first.", "macOS はデスクトップピクチャに SVG を使えません。トップの PNG ボタンを使うか、rsvg-convert で変換してから設定します。"],
    ],
    know: [["开箱只画这一台电脑。表里的其它机器是你自己的，用 --fleet 给一个 JSON 文件。", "Out of the box it draws only this computer. The other rows are your own machines: pass a JSON file with --fleet.", "初期状態ではこのコンピュータだけを描きます。ほかの行は自分のマシンです。--fleet に JSON ファイルを渡します。"]],
    seen: [["macOS", MAC, "daily"], ["Linux", ARCH, "daily"]],
  },
  {
    id: "fonts", group: "desktop", name: ["字体", "Fonts", "フォント"], os: ["macos", "linux", "windows"], how: "hand", gens: [],
    lead: ["界面用 IBM Plex Sans，等宽用 IBM Plex Mono，壁纸上的大字用 Jost。都是开源字体，主题不附带字体文件。", "IBM Plex Sans for the interface, IBM Plex Mono for fixed width, Jost for the large words on the wallpaper. All open fonts; the theme ships no font files.", "UI は IBM Plex Sans、等幅は IBM Plex Mono、壁紙の大きな文字は Jost。いずれもオープンフォントで、テーマにフォントファイルは含みません。"],
    then: [
      ["macOS：brew install --cask font-ibm-plex-sans font-ibm-plex-mono font-jost", "macOS: brew install --cask font-ibm-plex-sans font-ibm-plex-mono font-jost", "macOS: brew install --cask font-ibm-plex-sans font-ibm-plex-mono font-jost"],
      ["Arch Linux：sudo pacman -S ttf-ibm-plex，Jost 从 Google Fonts 下载。", "Arch Linux: sudo pacman -S ttf-ibm-plex; Jost from Google Fonts.", "Arch Linux: sudo pacman -S ttf-ibm-plex。Jost は Google Fonts から入手します。"],
      ["Windows：从 IBM Plex 和 Jost 的发布页下载后安装。", "Windows: download IBM Plex and Jost from their release pages and install them.", "Windows: IBM Plex と Jost をそれぞれの配布ページからダウンロードしてインストールします。"],
    ],
    know: [["没装这些字体也能用：每个端都写了后备字体，中文和日文本来就用系统字体。", "Everything works without them: every port names fallbacks, and Chinese and Japanese text uses the system's fonts anyway.", "入れなくても使えます。各ポートは代替フォントを指定しており、中国語と日本語はもともとシステムフォントを使います。"]],
    seen: [["macOS", MAC, "daily"], ["Linux", ARCH, "daily"]],
  },
  // ---- apps ----
  {
    id: "chrome", group: "apps", name: "Chrome", os: ["macos", "linux", "windows"], how: "hand", gens: ["chrome"],
    lead: ["一个只有 manifest 的浏览器主题：标签栏、工具栏和新标签页的颜色。", "A browser theme that is one manifest: the colours of the tab strip, the toolbar and the new tab page.", "manifest だけのブラウザテーマ。タブバー、ツールバー、新しいタブページの色です。"],
    then: [
      ["把文件写到一个文件夹：npx poi-theme files chrome -o ~/poi-chrome", "Write the file to a folder: npx poi-theme files chrome -o ~/poi-chrome", "ファイルをフォルダに書き出します: npx poi-theme files chrome -o ~/poi-chrome"],
      ["打开 chrome://extensions，开「开发者模式」。", "Open chrome://extensions and turn on Developer mode.", "chrome://extensions を開き、「デベロッパー モード」を有効にします。"],
      ["点「加载已解压的扩展程序」，选那个文件夹。回原样：「设置 → 外观 → 重置为默认主题」。", "Choose Load unpacked and pick that folder. To go back: Settings → Appearance → Reset to default.", "「パッケージ化されていない拡張機能を読み込む」でそのフォルダを選びます。元に戻すには「設定 → デザイン → デフォルトに戻す」。"],
    ],
    seen: daily("macOS", "Linux"),
  },
  {
    id: "telegram", group: "apps", name: "Telegram Desktop", os: ["macos", "linux", "windows"], how: "hand", gens: ["telegram"],
    lead: ["一个 .tdesktop-theme 文件，由 Telegram 自带夜间主题的色表逐色换算而来。", "One .tdesktop-theme file, worked out colour by colour from Telegram's own night theme.", ".tdesktop-theme ファイル 1 つ。Telegram 標準の夜間テーマの色表から 1 色ずつ変換したものです。"],
    then: [
      ["把文件写出来：npx poi-theme files telegram -o ~/poi-telegram", "Write the file out: npx poi-theme files telegram -o ~/poi-telegram", "ファイルを書き出します: npx poi-theme files telegram -o ~/poi-telegram"],
      ["在 Telegram 里：「设置 → 聊天设置 → 从文件选择」，选这个文件，点「保留更改」。", "In Telegram: Settings → Chat Settings → Choose from file, pick the file, then Keep changes.", "Telegram で「設定 → チャット設定 → ファイルから選択」を開き、このファイルを選んで「変更を保持」を押します。"],
      ["它放在夜间那一格。「自动夜间模式」跟随系统时可能切回日间主题，关掉它再开夜间模式。", "It sits in the night slot. With auto-night mode following the system Telegram may switch back to the day theme; turn that off and switch night mode on.", "夜間スロットに入ります。自動夜間モードがシステムに従う設定だと昼のテーマに戻ることがあるので、オフにしてから夜間モードを有効にします。"],
    ],
    know: [
      ["Mac App Store 里那个原生 Telegram 不认这个格式，要用 Telegram Desktop。", "The native Telegram from the Mac App Store does not read this format; it needs Telegram Desktop.", "Mac App Store のネイティブ版 Telegram はこの形式を読めません。Telegram Desktop が必要です。"],
      ["只核对过文字和底色的对比度，没有在 Telegram 里逐屏看过。", "Only the contrast of text against background has been checked; it has not been looked through screen by screen in Telegram.", "確認したのは文字と背景のコントラストだけです。Telegram 上で画面ごとには見ていません。"],
      ["色表来自 Telegram Desktop，所以这一个文件夹是 GPL-3.0，仓库其余部分是 MIT。", "The base palette comes from Telegram Desktop, so this one folder is GPL-3.0 while the rest of the repository is MIT.", "基になる色表は Telegram Desktop 由来のため、このフォルダだけ GPL-3.0 で、リポジトリの残りは MIT です。"],
    ],
    seen: [["Telegram Desktop", "—", "checked"]],
  },
  {
    id: "slack", group: "apps", name: "Slack", os: ["macos", "linux", "windows"], how: "hand", gens: ["slack"],
    lead: ["四个颜色的一串字：导航、选中、在线、通知。", "A string of four colours: navigation, selection, presence, notifications.", "4 色を並べた文字列。ナビゲーション、選択、在席、通知。"],
    then: [
      ["看这串字：npx poi-theme files slack，或本页下面的文件。", "Get the string: npx poi-theme files slack, or the file below on this page.", "文字列を取得します: npx poi-theme files slack、またはこのページ下のファイル。"],
      ["在 Slack 里：「偏好设置 → 外观 → 自定义主题 → 导入」，贴进去。", "In Slack: Preferences → Appearance → Custom theme → Import, and paste it.", "Slack で「環境設定 → 外観 → カスタムテーマ → インポート」を開き、貼り付けます。"],
    ],
    know: [["Slack 的主题存在账号里，每个工作区一份，会同步到你所有的设备。", "Slack keeps the theme in your account, one per workspace, and syncs it to all your devices.", "Slack のテーマはアカウントに保存され、ワークスペースごとに 1 つ、すべてのデバイスに同期されます。"]],
    seen: daily("macOS", "Linux"),
  },
  {
    id: "alma", group: "apps", name: "Alma", os: ["macos", "linux"], how: "cmd", gens: ["alma"],
    puts: [{ put: "files", gen: "alma", to: "~/.config/alma", only: "^plugins/", themes: ["machine"] }],
    lead: ["Alma 的主题插件：Machine 的米色经典窗口。代码颜色都是在米色和近白上读得清的深色。", "A theme plugin for Alma: Machine's beige classic windows, with code colours dark enough to read on beige and near-white.", "Alma 用のテーマプラグイン。Machine のベージュのクラシックなウィンドウで、コードの色はベージュでも白に近い面でも読める濃さです。"],
    then: [["重开 Alma，在设置里选 POI Light。", "Restart Alma and pick POI Light in its settings.", "Alma を再起動し、設定で POI Light を選びます。"]],
    know: [
      ["Alma 的主进程只在启动时读一次插件主题，所以换了颜色要重开。", "Alma reads a plugin's theme once as it starts, so a change of colours needs a restart.", "Alma はプラグインのテーマを起動時に一度だけ読むため、色を変えたら再起動が必要です。"],
      ["Samaritan 没有插件：files 里那份 JSON 是它的颜色表，供自己写的切换脚本用。", "Samaritan has no plugin: the JSON among the files is its colour table, for a switcher script of your own.", "Samaritan にはプラグインがありません。files に含まれる JSON はその色表で、自作の切り替えスクリプト向けです。"],
    ],
    seen: daily("macOS", "Linux"),
  },
  // ---- web ----
  {
    id: "css", group: "web", name: ["CSS 变量和组件", "CSS variables and components", "CSS 変数とコンポーネント"], os: ["web"], how: "npm", gens: ["css"],
    lead: ["tokens.css 是三种外观的自定义属性，poi.css 再加上本站用的那套组件：凸起和凹陷两种材质、标题条、状态行、角标。", "tokens.css holds the custom properties of the three looks; poi.css adds the components this site is built from: the raised and sunken materials, the title strip, the status line, the corner marks.", "tokens.css は 3 つの外観のカスタムプロパティ。poi.css はそれに、このサイトで使っているコンポーネント（浮き出しと窪みの 2 つの素材、タイトル帯、ステータス行、角マーク）を加えたものです。"],
    then: [
      ["npm install poi-theme，然后 import \"poi-theme/poi.css\"；或者直接引用 https://poi.pseudoyu.com/poi.css。", "npm install poi-theme, then import \"poi-theme/poi.css\"; or link https://poi.pseudoyu.com/poi.css directly.", "npm install poi-theme のあと import \"poi-theme/poi.css\"。または https://poi.pseudoyu.com/poi.css を直接読み込みます。"],
      ["在 <html> 上设 data-appearance=\"light\" 或 \"dark\" 选 Machine 的两种外观，设 data-theme=\"samaritan\" 选 Samaritan。", "On <html>, data-appearance=\"light\" or \"dark\" picks one of Machine's two looks, and data-theme=\"samaritan\" picks Samaritan.", "<html> に data-appearance=\"light\" か \"dark\" を付けると Machine の 2 つの外観、data-theme=\"samaritan\" を付けると Samaritan になります。"],
    ],
    know: [["颜色只用变量，不要抄十六进制值：换外观时变量会跟着换。", "Use the variables, never a copied hex: the variables change with the look.", "色は必ず変数で指定し、16 進値をコピーしないでください。外観を切り替えると変数が切り替わります。"]],
    seen: [["Web", "poi.pseudoyu.com", "site"]],
  },
  {
    id: "tailwind", group: "web", name: ["Tailwind 预设", "Tailwind preset", "Tailwind プリセット"], os: ["web"], how: "npm", gens: ["tailwind"],
    lead: ["Tailwind CSS 4 的预设：把角色变成工具类（bg-poi-bg、text-poi-text、border-poi-edge），一个类跟着三种外观走。", "A preset for Tailwind CSS 4: the roles as utilities (bg-poi-bg, text-poi-text, border-poi-edge), so one class follows all three looks.", "Tailwind CSS 4 用のプリセット。ロールをユーティリティ（bg-poi-bg、text-poi-text、border-poi-edge）にし、1 つのクラスが 3 つの外観に追従します。"],
    then: [["npm install poi-theme，在你的 CSS 里 @import \"tailwindcss\"; 之后加 @import \"poi-theme/tailwind\";", "npm install poi-theme, then in your CSS add @import \"poi-theme/tailwind\"; after @import \"tailwindcss\";", "npm install poi-theme のあと、CSS の @import \"tailwindcss\"; の後ろに @import \"poi-theme/tailwind\"; を追加します。"]],
    know: [["这个预设能生成，还没有在一个真实的 Tailwind 项目里构建过。", "The preset is generated, and has not yet been built into a real Tailwind project.", "このプリセットは生成済みですが、実際の Tailwind プロジェクトではまだビルドしていません。"]],
    seen: [["Tailwind CSS 4", "—", "checked"]],
  },
];

export const PORT: Record<string, Port> = Object.fromEntries(PORTS.map((p) => [p.id, p]));
export const portName = (p: Port, lang: Lang): string => (typeof p.name === "string" ? p.name : say(p.name, lang));

/** Names the installer also takes: `rime` is whichever Rime front end this computer runs. */
export function resolveId(id: string, os: Os): string {
  if (id === "rime") return os === "macos" ? "rime-squirrel" : os === "linux" ? "fcitx5" : "rime-weasel";
  if (id === "kde") return "kde-plasma";
  return id;
}

export const HOW: Record<How, L> = {
  cmd: ["一条命令", "One command", "コマンド 1 つ"],
  rime: ["一条命令，名字写 rime", "One command, id rime", "コマンド 1 つ（id は rime）"],
  own: ["它自己的命令", "Its own command", "専用コマンド"],
  npm: ["从 npm 装", "From npm", "npm から"],
  hand: ["手动几步", "By hand, a few steps", "手動で数ステップ"],
};
export const OS_NAME: Record<Os | "web", string> = { macos: "macOS", linux: "Linux", windows: "Windows", web: "Web" };
export const SEEN: Record<Seen, L> = {
  daily: ["同样的文件每天在用", "The same files, in daily use", "同じファイルを毎日使用"],
  checked: ["生成并做过格式检查，还没在真实环境里看过", "Generated and format-checked, not yet seen in the real thing", "生成と形式チェックのみ。実環境では未確認"],
  site: ["本站就是用它搭的", "This site is built with it", "このサイト自体がこれで作られています"],
};
