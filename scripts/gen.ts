// Writes what every generator makes into themes/<port>/<theme>/, and DESIGN.md. The folder is committed,
// so a file can be read or copied straight from the repository, and a change to a generator shows as a diff.
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";
import { THEMES } from "../src/core/tokens.ts";
import { DESIGN } from "../src/design.ts";
import { run, BOTH_IN_ONE } from "../src/ports/gens.ts";
import { PORTS } from "../src/ports/manifest.ts";
import { portFiles } from "../src/install/plan.ts";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

/** Every file of themes/, by its path under that folder. */
export function themeFiles(): Map<string, string | Uint8Array> {
  const out = new Map<string, string | Uint8Array>();
  for (const p of PORTS) {
    if (p.gens.every((g) => BOTH_IN_ONE.has(g))) continue;
    for (const th of THEMES) for (const f of portFiles(p, th)) out.set(`${p.id}/${th}/${f.path}`, f.data);
  }
  // the ports whose one set of files carries both themes sit at a fixed path, which package.json exports
  for (const id of BOTH_IN_ONE) for (const f of run(id, "machine")) out.set(`${id}/${f.path}`, f.data);
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = path.join(ROOT, "themes"), files = themeFiles();
  fs.rmSync(dir, { recursive: true, force: true });
  for (const [rel, data] of files) { const to = path.join(dir, rel); fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, data); }
  fs.writeFileSync(path.join(ROOT, "DESIGN.md"), DESIGN);
  console.log(`themes: ${files.size} files; DESIGN.md`);
}
