// Bundles the command line and the library into dist/, each one file with nothing to install.
// dist/ is committed: `npx github:pseudoyu/poi-theme` runs it straight from the repository.
// (No script in package.json is named build, prepare or install: npm would then fetch every development
// dependency before running a package that comes from a git repository.)
import { buildSync } from "esbuild";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

/** The two bundles as text, for writing and for the test that says dist/ is current. */
export function bundles(): { file: string; text: string }[] {
  return [["src/cli.ts", "dist/cli.mjs"], ["src/index.ts", "dist/index.mjs"]].map(([from, file]) => {
    const r = buildSync({ entryPoints: [from], absWorkingDir: ROOT, outfile: file, write: false, bundle: true, platform: "node", format: "esm", target: "node20", legalComments: "none", logLevel: "warning" });
    return { file, text: r.outputFiles[0].text };
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  fs.mkdirSync(path.join(ROOT, "dist"), { recursive: true });
  for (const b of bundles()) { fs.writeFileSync(path.join(ROOT, b.file), b.text); console.log(`${b.file}: ${b.text.length} bytes`); }
  fs.chmodSync(path.join(ROOT, "dist/cli.mjs"), 0o755);
}
