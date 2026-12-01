// An AI agent's week — variant B: 10,000 lines written, 9,999 deleted on
// Friday, and the manager still calls it progress.
import { join } from "node:path";
import { readFileSync, writeFileSync } from "node:fs";

const fridayRefactor =
  "This week I wrote 10,000 lines of code, then deleted 9,999 of them on Friday and called it refactoring. My manager called it progress.";
const maxLen = 160;

function checkEntry(text: string, cap: number): void {
  if (!text) throw new Error("entry empty");
  // A single line means no newline can appear in the text.
  if (text.split("\n").length > 1) throw new Error("entry must be one line");
  if (text.length > cap) throw new Error(`entry ${text.length} chars over cap ${cap}`);
}

checkEntry(fridayRefactor, maxLen);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, fridayRefactor, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== fridayRefactor) throw new Error("round-trip check failed");
console.log(`Entry written: ${back.length} chars (limit ${maxLen})`);
