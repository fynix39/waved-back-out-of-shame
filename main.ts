// The Funniest One-Line Excuse for Being Late — make.fun micro text entry.
// Writes one single-line excuse (1-140 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const EXCUSE =
  "Sorry, running ten minutes late — I waved back at someone who wasn't waving at me and took the long way round out of shame.";

// Gate guard: the bounty only accepts a single line of 1-140 characters.
// Fail loudly here rather than silently writing an entry that gets screened
// out, so a future edit to the line above can never slip past the gate.
function assertWithinGate(text: string): void {
  const chars = [...text].length;
  if (chars === 0) {
    throw new Error("entry is empty; the gate requires 1-140 characters");
  }
  if (chars > 140) {
    throw new Error(`entry is ${chars} characters; the gate allows at most 140`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line with no line breaks");
  }
}

assertWithinGate(EXCUSE);

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, EXCUSE, "utf8");
