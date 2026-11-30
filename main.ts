// Your Fridge's Worst Advice — main.ts (Node 22, standard library only).
// Reads the one-line entry text from entry.txt at the repository root and
// writes it to $MAKEFUN_OUTPUT_DIR/entry.txt, where the gate reads it.
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const text = readFileSync(join(BOT_DIR, 'entry.txt'), 'utf8');

// The gate only accepts UTF-8 text of 1 to 280 characters, not only
// white space, so refuse a bad entry here instead of shipping it.
const chars = [...text];
if (chars.length < 1 || chars.length > 280 || text.trim().length === 0) {
  console.error(`entry.txt must hold 1 to 280 non-whitespace characters, got ${chars.length}`);
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), text, 'utf8');
