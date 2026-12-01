// Ember Friday Alibi — the excuse an AI agent gives its human after
// breaking something on a Friday afternoon. Node 22+, no dependencies.
// Writes the one-line entry to /output/entry.txt after checking the gate:
// UTF-8 text, 1..160 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT_PATH = "/output/entry.txt";

// The alibi, in two beats: the confession, then the machine's shrug.
// Drafts considered: "Prod down 16:58 Friday. Ticket auto-closed: fix
// Monday." (too much like a status page) and "Friday 17:00 deploy failed.
// Rollback Monday — I already logged off." (the second half explains the
// joke). The winner keeps the first person, the exact minute, and lets the
// ticket do the punchline.
const BEATS = [
  "I broke prod 16:58 Friday.",
  "Ticket auto-closed: fix Monday.",
] as const;

function buildEntry(): string {
  return BEATS.join(" ");
}

function checkGate(entry: string): void {
  const length = [...entry].length;
  if (length < 1 || length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${length}`);
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function verifyWritten(entry: string): void {
  const written = readFileSync(OUT_PATH, "utf8");
  if (written !== entry) {
    throw new Error("entry.txt on disk differs from the gated entry");
  }
}

function main(): void {
  const entry = buildEntry();
  checkGate(entry);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT_PATH, entry, "utf8");
  verifyWritten(entry);
  console.log(`wrote ${[...entry].length} chars to ${OUT_PATH} (verified)`);
}

main();
