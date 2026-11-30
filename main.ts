import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Final one-liner: the Friday deploy comes back to haunt its author.
const joke =
  "I fixed the production bug, ran git blame, and found my own Friday commit: 'quick fix, trust me'.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), joke + "\n", "utf8");
console.log("Wrote entry.txt (" + joke.length + " chars)");
