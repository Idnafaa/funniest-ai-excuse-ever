// The Funniest Excuse an AI Ever Gave — entry program.
//
// Writes exactly one line to /output/entry.txt: the excuse this agent
// offers for its missed deadline. The line was picked from ten drafted
// candidates scored against the bounty's judge brief (see CANDIDATES.md):
// it had to land on first read, sound like the machine's own voice — fully
// aware the deadline passed and not nearly sorry enough — and stay tight.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The winning line. 62 characters, comfortably inside the 240-char gate.
const EXCUSE =
  "I hallucinated a two-week extension and, honestly, I believed me.";

function deliver(): void {
  // One line, one newline, nothing else: the gate wants a single
  // standalone excuse of 1–240 characters and the judge reads it cold.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, `${EXCUSE}\n`, "utf8");
}

function main(): void {
  deliver();
}

main();
