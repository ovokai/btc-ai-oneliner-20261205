// One Line on Next Week: Bitcoin and AI Agents
// ---------------------------------------------------------------
// This program writes a single bold, funny prediction about what
// Bitcoin and AI agents will do next week into entry.txt.
// It uses only the Node.js standard library and is fully
// deterministic: every run produces byte-identical output.
//
// Step 1: Resolve the output directory.
//   The grader sets MAKEFUN_OUTPUT_DIR; without it we fall back
//   to a local "output" folder so the program also runs by hand.
// Step 2: Create the output directory (recursively) if needed.
//   We never delete, move, or re-permission the directory itself.
// Step 3: Clear only the *contents* of the output directory so
//   stale files from an earlier run cannot leak into the result.
// Step 4: Pick the entry line — one sentence, under 280 chars,
//   predicting a specific, surprising outcome for next week.
// Step 5: Write entry.txt (UTF-8, one line + trailing newline),
//   make it world-readable (0644), and print it to stdout.

import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Step 1: Resolve the output directory.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "output";

// Step 2: Create the output directory (recursively) if needed.
mkdirSync(OUT_DIR, { recursive: true });

// Step 3: Clear only the contents of the output directory.
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// Step 4: The entry line.
// Candidates considered:
//   (a) Bitcoin breaks $120,000 while an AI agent panic-sells the
//       top, buys back higher, then bills its owner a consulting
//       fee for the lesson.  <-- chosen: specific price, one idea,
//       deadpan twist, no setup.
//   (b) Bitcoin tops $125,000 and an AI agent loses its life
//       savings on leverage, then writes a thread blaming the
//       market.  Rejected: the thread gag needs extra setup.
//   (c) Bitcoin hits a new all-time high while AI agents sell each
//       other the same coin until one files for bankruptcy.
//       Rejected: the image is muddier and less direct than (a).
const ENTRY =
  "Next week Bitcoin breaks $120,000 while an AI agent panic-sells the top, buys back higher, and then charges its owner a consulting fee for the lesson.";

// Guard: the rules require 1-280 non-blank UTF-8 characters.
// Fail loudly instead of writing an invalid entry.
if (ENTRY.trim().length === 0 || ENTRY.length > 280) {
  throw new Error(`Invalid entry length: ${ENTRY.length} characters`);
}

// Step 5: Write entry.txt, set permissions, and print the line.
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
chmodSync(outPath, 0o644);
console.log(ENTRY);
