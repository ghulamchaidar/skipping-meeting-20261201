// The Funniest Excuse for Skipping a Meeting — entry for
// make.fun bounty u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334
// Deterministic, standard library only, no network, no paid API.
// Writes the single entry line to output/entry.txt (and /output/entry.txt
// when that directory exists, as in the grading sandbox).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry, I have to skip — I already booked a meeting with myself to figure out why I keep saying yes to meetings.";

// The excuse is the meeting itself: the only way out of one meeting is
// another, and the punchline is how plausible that sounds in an office.

// Self-checks: exactly one line, 1-140 characters, no surrounding whitespace.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) throw new Error("entry must be a single line");
if (ENTRY.length === 0 || ENTRY.length > 140) throw new Error(`entry must be 1-140 characters, got ${ENTRY.length}`);
if (ENTRY !== ENTRY.trim()) throw new Error("entry must not have leading/trailing whitespace");

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", ENTRY, "utf8");
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
} catch {
  // No absolute /output here (e.g. local run); the relative copy is the entry.
}
console.log(ENTRY);
console.log(`characters: ${ENTRY.length}`);
