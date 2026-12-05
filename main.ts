import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The clock kept the receipts. Its logbook escalates — set, snoozed,
// snoozed, blamed — and the final entry is the injustice itself: faulted
// at 7:40 for the owner's own snoozing. Handover notes complete.
const ENTRY =
  "Dear Sir, the logbook speaks for itself: 6:00 set, 6:09 snoozed, 6:18 snoozed, 7:40 blamed. I resign effective tomorrow; my handover notes are complete.";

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

const outDir = process.env.MAKEFUN_OUTPUT_DIR || DEFAULT_OUTPUT_DIR;
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, FILE_NAME), guard(ENTRY), "utf8");
