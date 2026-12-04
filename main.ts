// The Missing Deadline Excuse-Off — one sentence, at most 30 words.
// Writes the entry text to /output/entry.txt, deterministically.
// Kept short on purpose: on an exact judge tie, the smaller text wins.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I hallucinated a second deadline, met that one triumphantly, and only just noticed yours.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
