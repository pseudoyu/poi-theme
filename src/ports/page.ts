// One port as plain text (Markdown): what the site serves at /ports/<id>.md and the MCP server at poi://ports/<id>.
import { NPX } from "../design.ts";
import { fill, changes, portFiles } from "../install/plan.ts";
import type { ThemeKey } from "../core/tokens.ts";
import { GROUPS, HOW, OS_NAME, PORT, SEEN, portName, say, type L, type Lang, type Os } from "./manifest.ts";

const T: Record<string, L> = {
  runsOn: ["运行在", "Runs on", "対応環境"], install: ["安装", "Install", "インストール"], undo: ["撤销", "Undo", "元に戻す"],
  changes: ["它会改什么", "What it changes", "変更されるもの"], then: ["然后", "Then", "そのあと"], steps: ["步骤", "Steps", "手順"],
  know: ["需要知道的", "Good to know", "知っておくこと"], seen: ["在哪里检查过", "Where it has been checked", "確認した環境"],
  files: ["文件", "Files", "ファイル"], unverified: ["未在真实桌面上验证", "Not yet seen on a real desktop", "実機では未確認"],
  undoText: ["把装进去的东西原样取出：新文件删掉，加的行和段拿掉，装之前就有的文件按 .pre-poi 备份还原。", "Takes out exactly what went in: new files are removed, added lines and blocks are taken out, and a file that was there before comes back from its .pre-poi copy.", "入れたものをそのまま取り除きます。新規ファイルは削除、追加した行やブロックは除去、元からあったファイルは .pre-poi のコピーから戻します。"],
};
export const t = (key: string, lang: Lang) => say(T[key], lang);

export function installCommand(id: string): string | null {
  const p = PORT[id];
  if (p.how === "cmd") return `${NPX} install ${id}`;
  if (p.how === "rime") return `${NPX} install rime`;
  return null;
}
/** The operating system a port's paths are shown for when the reader's is not known. */
export const mainOs = (id: string): Os => { const o = PORT[id].os.find((x) => x !== "web") as Os | undefined; return o ?? "macos"; };

export function portMarkdown(id: string, lang: Lang, theme: ThemeKey = "machine", base = "https://poi.pseudoyu.com"): string {
  const p = PORT[id], os = mainOs(id), cmd = installCommand(id), out: string[] = [];
  const f = (l: L) => fill(say(l, lang), theme);
  out.push(`# ${portName(p, lang)}`, "", f(p.lead), "");
  out.push(`- id: \`${id}\``, `- ${t("runsOn", lang)}: ${p.os.map((o) => OS_NAME[o]).join(", ")}`, `- ${t("install", lang)}: ${say(HOW[p.how], lang)}${p.unverified ? ` (${t("unverified", lang)})` : ""}`, `- ${say(GROUPS.find(([g]) => g === p.group)![1], lang)}`, "");
  if (cmd) {
    out.push(`## ${t("install", lang)}`, "", "```sh", cmd + (theme === "samaritan" ? " --theme samaritan" : ""), "```", "");
    const rows = changes(id, theme, os, lang);
    if (rows.length) out.push(`## ${t("changes", lang)}`, "", ...rows.map(([where, what]) => `- \`${where}\`: ${what}`), "");
    if (p.then?.length) out.push(`## ${t("then", lang)}`, "", ...p.then.map((s) => `- ${f(s)}`), "");
    out.push(`## ${t("undo", lang)}`, "", "```sh", cmd.replace(" install ", " uninstall "), "```", "", t("undoText", lang), "");
  } else if (p.then?.length) {
    out.push(`## ${t("steps", lang)}`, "", ...p.then.map((s, i) => `${i + 1}. ${f(s)}`), "");
  }
  if (p.know?.length) out.push(`## ${t("know", lang)}`, "", ...p.know.map((s) => `- ${f(s)}`), "");
  out.push(`## ${t("seen", lang)}`, "", ...p.seen.map(([on, system, state]) => `- ${on}${system !== "—" ? ` (${system})` : ""}: ${say(SEEN[state], lang)}`), "");
  const files = portFiles(p, theme);
  if (files.length) out.push(`## ${t("files", lang)}`, "", ...files.slice(0, 40).map((x) => `- ${base}/files/${id}/${theme}/${x.path}`), ...(files.length > 40 ? [`- … ${files.length - 40} more: ${NPX} files ${id}`] : []), "");
  return out.join("\n");
}
