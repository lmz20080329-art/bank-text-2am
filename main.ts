import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "2:06 a.m. alert: $174.99 of me is now an inflatable hot tub for a balcony you don't have. Balance: $38.12. I respect the vision; I cannot fund the flood.";

// Gate guard: entry.txt must be UTF-8, 1-179 chars, a single line, not only whitespace.
const charCount = [...line].length;
if (charCount < 1 || charCount > 179) {
  throw new Error(`entry must be 1-179 characters, got ${charCount}`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("entry must be a single line");
}
if (line.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
