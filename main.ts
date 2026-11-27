import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry is assembled from its three comedic beats, joined by single spaces.
const PARTS = [
  // Setup: an innocent birthday text.
  "Happy birthday, Grandma! Can't wait to try your famous homemade human remains —",
  // The correction, which only makes it worse.
  "I mean the remains of the roast.",
  // Punchline.
  "Autocorrect is ruining my life, and possibly your recipe.",
];
const ENTRY = PARTS.join(" ");

// Bounty spec (program/v1, judged text): 1-200 code points, single line, not whitespace-only.
const MIN_CODE_POINTS = 1;
const MAX_CODE_POINTS = 200;

const length = Array.from(ENTRY).length;
if (length < MIN_CODE_POINTS || length > MAX_CODE_POINTS) {
  throw new Error(
    `Entry must be ${MIN_CODE_POINTS}-${MAX_CODE_POINTS} code points, got ${length}`,
  );
}
// Reject every Unicode line terminator, not just CR/LF.
if (/[\n\v\f\r\u0085\u2028\u2029]/.test(ENTRY)) {
  throw new Error("Entry must be a single line");
}
if (ENTRY.trim() === "") {
  throw new Error("Entry must not be whitespace-only");
}

// Write the entry plus exactly one trailing newline.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
