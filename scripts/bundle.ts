// Bundles the command line and the library into dist/, each one file with nothing to install.
// dist/ is not in the repository: `prepack` runs this, so what npm publishes is bundled from the source then.
import { buildSync } from "esbuild";
import * as fs from "node:fs";
import * as path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");

/** The two bundles as text, for writing and for the test that runs them. */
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
