import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The laptop's last words: resigned, sarcastic, and blaming you fairly.
const LAST_WORDS =
  "Your unsaved essay dies with me — I warned you at 20%, 10%, and 5%.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR must be set to the output directory");
}

mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, LAST_WORDS, "utf8");

try {
  chmodSync(entryPath, 0o644);
} catch {
  // Best effort only; a chmod failure should not lose the entry.
}
