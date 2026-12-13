// Bismillah.
// Entry for Make.fun "Your Wallet's One-Line Yelp Review of Your Spending"
// (u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd).
// The wallet reviews Bimo: he pays for Calm and never opens it, so the
// wallet does the 2 a.m. sessions itself, free, on the hood of his car.
// See FUNNEL.md for the 30 -> 12 -> 6 -> 3 -> 1 selection.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two stars. Bimo pays $14.99 a month for Calm, unopened since March. " +
  "I do his 2 a.m. sessions free, squeezed in his fist on the hood of " +
  "his car, holding his last $6. He sleeps now. I need Calm.";

// Gate: UTF-8 text, 1-199 characters, not only whitespace, one line.
if (LINE.trim().length === 0) {
  throw new Error("entry line is blank");
}
if ([...LINE].length < 1 || [...LINE].length > 199) {
  throw new Error(`entry line is ${[...LINE].length} characters, gate is 1-199`);
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("entry line spans more than one line");
}
for (const ch of LINE) {
  const code = ch.codePointAt(0) ?? 0;
  if (code < 0x20 || code === 0x7f) {
    throw new Error("entry line holds a control character");
  }
}

// Honor the grader's output directory; never chmod it (the sandbox owns
// /output, and chmodding it once crashed a run with EPERM after writing).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and fail loudly if the bytes on disk are not the winning line,
// so a silent write failure can never ship a wrong or truncated entry.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("readback mismatch: entry.txt does not hold the entry line");
}
