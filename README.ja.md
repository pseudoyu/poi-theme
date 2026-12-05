# POI

[中文](README.md) · [English](README.en.md) · 日本語

パソコン全体のためのテーマです。色と形のトークンを 1 セット用意し、27 のツール向けに書き出します。2 つのテーマが同じトークンを使います。

- **Machine**：黒い画面、ベージュのウィンドウ、紺のターミナル。黄色は、いまフォーカスのあるもの 1 つだけに使います。
- **Samaritan**：ほぼ黒の地に、温かみのある白い文字と 1 ピクセルの平らな線。アクセントは赤だけです。

サイト（各ポートのファイルと手順）：<https://poi.pseudoyu.com/ja/>

![Machine のパレット](https://poi.pseudoyu.com/preview/palette.svg?theme=machine)

## インストール

```sh
npx github:pseudoyu/poi-theme install            # 見つかったツールを一覧し、1 つずつ確認してから入れます
npx github:pseudoyu/poi-theme install ghostty    # ポートを 1 つだけ
npx github:pseudoyu/poi-theme apply samaritan    # 入れたものすべてをもう一方のテーマに切り替え
npx github:pseudoyu/poi-theme doctor             # 入れた内容とディスク上の状態を比較
npx github:pseudoyu/poi-theme uninstall          # 元どおりに取り除く
```

インストーラはファイルを置き、設定ファイルの 1 行または目印付きのブロックを書き換えるだけで、システムコマンドは実行しません。
既存のファイルに触れる前に隣へ `.pre-poi` のコピーを残し、行った内容を `~/.local/state/poi/installed.json` に記録するので、
`uninstall` で元の状態に戻ります。`--dry-run` は変更内容を表示するだけです。

パッケージはまだ npm に公開していないため、コマンドはこのリポジトリから直接実行します。公開後は `npx poi-theme` になります。

## ポート

| グループ | ポート |
|---|---|
| ターミナルとコマンドライン | Ghostty、Windows Terminal、herdr、Claude Code、Starship、fastfetch、btop、Atuin、fzf |
| エディタ | Neovim、Zed、VS Code |
| 入力メソッド | Rime：Squirrel（macOS）、fcitx5（Linux）、Weasel（Windows） |
| デスクトップ | KDE Plasma、起動画面、macOS、アイコン、壁紙、フォント |
| アプリ | Chrome、Telegram Desktop、Slack、Alma |
| Web | CSS 変数とコンポーネント、Tailwind プリセット |

各ポートが書き出すファイルはすべて [`themes/`](themes) にあり、そのまま読んだりコピーしたりできます。
id の一覧は `npx github:pseudoyu/poi-theme list` で確認できます。

毎日使っているものか、生成して形式を確認しただけのものかは、各ポートのページに書いてあります。0.1 では
Windows Terminal、VS Code、Rime Weasel、Neovim、fastfetch、起動画面、Telegram、Tailwind プリセットは生成して形式を確認しただけで、
実際のアプリでは未確認です。インストーラは新規に書いたもので、
一時的なホームフォルダでのみテストしています。

## エージェント向け

```sh
npx skills add pseudoyu/poi-theme                                   # 4 つの skill
claude mcp add --transport http poi https://poi.pseudoyu.com/mcp    # 読み取り専用の MCP サーバー
```

Claude Code では `/plugin marketplace add pseudoyu/poi-theme` のあと `/plugin install poi@poi-theme` でも入ります。

- skill：`poi-theme`（インストール、切り替え、取り消し）、`poi-ui`（このテーマで Web ページを作る）、`poi-wallpaper`（画面に合わせた壁紙）、`poi-port`（新しいアプリ向けのポートを書く）
- MCP ツール：`list_themes`、`get_tokens`、`list_ports`、`get_port`、`preview`、`check_colors`
- プレーンファイル：[`/llms.txt`](https://poi.pseudoyu.com/llms.txt)、[`/tokens/machine.json`](https://poi.pseudoyu.com/tokens/machine.json)、[`/tokens/samaritan.json`](https://poi.pseudoyu.com/tokens/samaritan.json)、[`/poi.css`](https://poi.pseudoyu.com/poi.css)

## Web で使う

```html
<link rel="stylesheet" href="https://poi.pseudoyu.com/poi.css">
<html data-appearance="light">   <!-- または dark、または data-theme="samaritan" -->
```

3 つのルール、ロール、コンポーネントは [DESIGN.md](DESIGN.md) にあります。

## 開発

Node 22.18 以上（TypeScript をそのまま実行します）と pnpm が必要です。

```sh
pnpm install
node --test test/         # すべてのテスト
node scripts/gen.ts       # themes/ と DESIGN.md を書き直す
node scripts/bundle.ts     # dist/cli.mjs と dist/index.mjs
node site/build.ts        # サイトを site/dist に書き出す
pnpm dev                  # サイトと /mcp をローカルで動かす
```

トークンやジェネレータを変更したら、`themes/` と `dist/` も一緒にコミットしてください。テストが両者を照合します。
新しいポートの書き方は [`skills/poi-port/SKILL.md`](skills/poi-port/SKILL.md) を参照してください。

## ライセンスと名前

MIT です。Telegram のフォルダだけ GPL-3.0 で、その他の出典は [NOTICE](NOTICE) にあります。

POI は Palette of Interest の略です。ある機械が世界を見ていた方法への非公式のオマージュで、絵はすべてオリジナルです。
いかなる作品の映像、ロゴ、名称も使っていません。
