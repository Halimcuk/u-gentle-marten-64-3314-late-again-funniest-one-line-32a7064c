// SPDX-License-Identifier: MIT
// Late Again: Funniest One-Line Excuse — make.fun entry.
// Writes a single first-person excuse (one line, 1-159 chars) to /output/entry.txt.
// The excuse: a territorial goose claims the driveway, and the speaker loses
// a staring contest to it — a specific, vivid, believable mishap with a
// humiliating punchline, and no alarm clock or traffic jam in sight.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry I'm late, a goose claimed my driveway and I lost a ten-minute staring contest before I could get to my car.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Guard the competition rules at runtime: one line, 1-159 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(`Entry must be 1-159 chars, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("Entry must be a single non-blank line");
}

// Create /output if missing; never delete the directory itself
// (the grader mounts it as a volume, so removing it fails with EBUSY).
mkdirSync(OUT_DIR, { recursive: true });

// Clear any previous contents one entry at a time.
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

writeFileSync(OUT_FILE, ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${OUT_FILE}`);
