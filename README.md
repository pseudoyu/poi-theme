# POI

中文 · [English](README.en.md) · [日本語](README.ja.md)

给整台电脑的一套主题：一份颜色和形状的令牌，写给 27 个工具。两套主题共用它：

- **Machine**：黑色的屏幕，米色的窗口，藏青的终端。黄色只标当前聚焦的那一样东西。
- **Samaritan**：近黑，暖白的字，一像素的平直线条。红色是唯一的强调色。

主页、每个端的文件和步骤：<https://poi.pseudoyu.com/zh/>

![Machine 的色板](https://poi.pseudoyu.com/preview/palette.svg?theme=machine)

## 安装

```sh
npx github:pseudoyu/poi-theme install            # 列出找到的工具，逐个问过再装
npx github:pseudoyu/poi-theme install ghostty    # 只装某一个端
npx github:pseudoyu/poi-theme apply samaritan    # 把已装的全部换成另一套
npx github:pseudoyu/poi-theme doctor             # 对照装了什么和磁盘上是什么
npx github:pseudoyu/poi-theme uninstall          # 原样取出
```

安装器只放文件、改配置里的单行或带标记的一段，不执行任何系统命令。动你已有的文件之前先在旁边留一份
`.pre-poi`，做过什么记在 `~/.local/state/poi/installed.json`，所以 `uninstall` 是原样还原。
`--dry-run` 只说会改什么。

包还没有发布到 npm，所以命令从这个仓库直接运行；发布之后是 `npx poi-theme`。

## 端

| 分组 | 端 |
|---|---|
| 终端和命令行 | Ghostty、Windows Terminal、herdr、Claude Code、Starship、fastfetch、btop、Atuin、fzf |
| 编辑器 | Neovim、Zed、VS Code |
| 输入法 | Rime：Squirrel（macOS）、fcitx5（Linux）、Weasel（Windows） |
| 桌面 | KDE Plasma、开机画面、macOS、图标、壁纸、字体 |
| 应用 | Chrome、Telegram Desktop、Slack、Alma |
| 网页 | CSS 变量和组件、Tailwind 预设 |

每个端写出的文件都在 [`themes/`](themes)，可以直接看或者拷走。`npx github:pseudoyu/poi-theme list` 列出全部 id。

哪些是每天在用的、哪些只生成并检查过格式，每个端的页面上都写着。0.1 版里 Windows Terminal、VS Code、
Rime Weasel、Neovim、fastfetch、开机画面、Telegram 和 Tailwind 预设只生成并检查过格式，还没有在真实的应用里看过；
安装器是新写的，只在临时的家目录里测过。

## 给 agent

```sh
npx skills add pseudoyu/poi-theme                                   # 四个 skill
claude mcp add --transport http poi https://poi.pseudoyu.com/mcp    # 只读的 MCP 服务
```

Claude Code 里也可以 `/plugin marketplace add pseudoyu/poi-theme`，再 `/plugin install poi@poi-theme`。

- skill：`poi-theme`（装、换、撤）、`poi-ui`（用这套主题做网页）、`poi-wallpaper`（按屏幕画壁纸）、`poi-port`（给新应用写一个端）
- MCP 工具：`list_themes`、`get_tokens`、`list_ports`、`get_port`、`preview`、`check_colors`
- 纯文件：[`/llms.txt`](https://poi.pseudoyu.com/llms.txt)、[`/tokens/machine.json`](https://poi.pseudoyu.com/tokens/machine.json)、[`/tokens/samaritan.json`](https://poi.pseudoyu.com/tokens/samaritan.json)、[`/poi.css`](https://poi.pseudoyu.com/poi.css)

## 用在网页上

```html
<link rel="stylesheet" href="https://poi.pseudoyu.com/poi.css">
<html data-appearance="light">   <!-- 或 dark，或 data-theme="samaritan" -->
```

三条规则、角色和组件见 [DESIGN.md](DESIGN.md)。

## 开发

需要 Node 22.18 以上（直接运行 TypeScript）和 pnpm。

```sh
pnpm install
node --test test/         # 全部测试
node scripts/gen.ts       # 重写 themes/ 和 DESIGN.md
node scripts/bundle.ts     # dist/cli.mjs 和 dist/index.mjs
node site/build.ts        # 站点写到 site/dist
pnpm dev                  # 本地跑站点和 /mcp
```

改了令牌或生成器之后，`themes/` 和 `dist/` 要一起提交，有测试会对照。写新的端看
[`skills/poi-port/SKILL.md`](skills/poi-port/SKILL.md)。

## 许可和名字

MIT，Telegram 那一个文件夹是 GPL-3.0，其余来源见 [NOTICE](NOTICE)。

POI 是 Palette of Interest。这是一份非官方的致敬，致敬的是某台机器看世界的方式；每一张图都是原创的，
没有用任何剧集的画面、标志或名称。
