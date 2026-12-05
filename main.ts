import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The clock kept the receipts. Its logbook turns a snooze habit into a
// documented grievance — set, snoozed, snoozed, then blamed at 7:40 for
// the owner's own delay — and the resignation already happened yesterday,
// unnoticed, with the handover notes left unread on the nightstand.
const ENTRY =
  "Dear Sir, my logbook records 6:00 set, 6:09 snoozed, 6:18 snoozed, 7:40 blamed. My last day was yesterday. The handover notes are on the nightstand, unread.";

const FILE_NAME = "entry.txt";
const DEFAULT_OUTPUT_DIR = "/output";
const MAX_CHARS = 199;

// Throws unless the text is 1-MAX_CHARS characters, not only whitespace,
// and has no trailing newline. Returns the text unchanged.
function guard(text: string): string {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must contain non-whitespace characters");
  }
  if (/[\r\n]$/.test(text)) {
    throw new Error("entry must not end with a newline (CR or LF)");
  }
  return text;
}

// The grader reads /output/entry.txt; MAKEFUN_OUTPUT_DIR lets local
// checks write to a scratch directory instead of the graded path.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || DEFAULT_OUTPUT_DIR;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, FILE_NAME), guard(ENTRY), "utf8");
