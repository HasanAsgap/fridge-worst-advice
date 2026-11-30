import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const src = readFileSync(join(root, "entry.txt"), "utf8");
if (src.length < 1 || src.length > 280 || src.trim().length === 0) {
  console.error("entry must be 1-280 non-blank characters");
  process.exit(1);
}
if (src.includes("\n")) {
  console.error("entry must be exactly one line");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), src);
console.log(`wrote ${src.length} chars to ${join(outDir, "entry.txt")}`);
