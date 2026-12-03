// The Most Honest Warning Label for Humans — entry program.
// Writes the one-line warning label to /output/entry.txt:
// at most 180 chars and at most 25 words.
import { mkdirSync, writeFileSync } from "node:fs";

const parts = [
  "WARNING: This human runs on caffeine, spite, and unread notifications.",
  "Do not shake.",
  "Side effects include crying in parked cars and replying 'haha' to nothing.",
];

const label = parts.join(" ");

// The gate caps the label at 180 chars and the brief at 25 words, so
// check both here and refuse to write an entry that would score 0.
const words = label.trim().split(/\s+/).length;
if (label.length > 180 || words > 25 || label.includes("\n")) {
  throw new Error(`Label is ${label.length} chars / ${words} words; caps are 180 / 25.`);
}

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, label, "utf8");
console.log(`Wrote ${label.length} chars to ${dir}/entry.txt`);
