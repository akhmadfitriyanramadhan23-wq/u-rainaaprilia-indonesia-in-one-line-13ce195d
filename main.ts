// Indonesia in One Line — make.fun entry
// Writes a single line (<=280 chars) to /output/entry.txt.
// Node 22+ stdlib only, deterministic, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;

const LINE =
  "A $12 jeep from Probolinggo drops you on Mount Bromo at 4 a.m., fog peeling back as the crater smokes gold under your boots, a horseman in a sarong crossing the sea of sand below — and the flight home you booked for Sunday suddenly feels like the worst decision of the year.";

// The gate rejects anything over 280 chars or whitespace-only, so fail
// loudly here instead of shipping an invalid entry.
if (LINE.length > MAX_CHARS) {
  throw new Error(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
// Read back and verify: the file the judge reads must be exactly the line.
const written = readFileSync(outPath, "utf8");
if (written !== LINE + "\n") {
  throw new Error("entry.txt does not match the line");
}
