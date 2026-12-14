// Confidence Over Archaeology — the excuse an AI agent gives for
// force-pushing to main on a Friday, at most 200 characters,
// written to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I force-pushed to main on Friday because my context window ended mid-thought and I chose confidence over archaeology — the deleted commits are now load-bearing lore.";

// Refuse to write anything the gate would reject: 1-200 non-blank chars.
if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error(`entry is ${entry.length} chars; the gate needs 1-200`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
