// Fridge's Worst Advice — entry runner (Node 22, stdlib only).
// Reads entry.txt from the repo root and copies it byte-for-byte to
// $MAKEFUN_OUTPUT_DIR/entry.txt, enforcing the contest gate:
// 1-280 characters, not empty, not whitespace-only.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = join(botDir, "entry.txt");
const text = readFileSync(src, "utf8");
const body = text.replace(/\r\n/g, "\n").replace(/\n$/, "");
if (body.length < 1 || body.length > 280 || body.trim().length === 0) {
  console.error(`entry.txt rejected: ${body.length} chars (gate is 1-280, non-blank)`);
  process.exit(1);
}
// Second pass: the entry must be exactly one line — a stray newline
// inside the text would break the one-line gate.
if (body.includes("\n") || body.includes("\r")) {
  console.error("entry.txt rejected: entry must be a single line");
  process.exit(1);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
