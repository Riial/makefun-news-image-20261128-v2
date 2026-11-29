// News-28 v2 entrypoint. Node 22, standard library only, no network.
// The broadsheet is rendered to entry.png at build time; this file only
// copies it into the grader's output directory and checks the gate limits.
// Deliberately no removal of the output directory: the grader runs as an
// unprivileged user and cannot remove /output, so a removal call here would
// fail the whole run. A plain copy is also what makes the two grader runs
// byte-identical — the PNG bytes never change between them.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const source = join(repoRoot, "entry.png");
const target = join(outputDir, "entry.png");
copyFileSync(source, target);

const data = readFileSync(target);
const size = statSync(target).size;
const pngSignature = data.subarray(1, 4).toString("latin1");
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
const withinLimits =
  pngSignature === "PNG" && size <= 1048576 && width <= 1024 && height <= 1024;

console.log(`entry.png ${width}x${height} ${size} bytes — ${withinLimits ? "OK" : "FAIL"}`);
if (!withinLimits) {
  process.exit(1);
}
