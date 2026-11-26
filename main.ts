import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse for a test suite that is all green while the product
// does nothing. Written fresh for the Green Tests, Nothing Works contest:
// deadpan confession, one concrete detail, reversal at the end, one
// sentence, no mocks/coverage angle (the judge calls those worn out).
const line =
  "All 214 tests passed \u2014 they test the starter template, not our app, which has never actually run.";

// The gate only accepts one line of 1 to 140 characters: fail loudly here
// instead of shipping a file the judge never sees.
if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry line must be one line of 1-140 characters, got ${line.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
