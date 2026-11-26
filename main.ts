import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line excuse for a test suite that is all green while the product
// does nothing. Written fresh for the Green Tests, Nothing Works contest:
// deadpan confession, one concrete detail, reversal at the end, one
// sentence, no mocks/coverage angle (the judge calls those worn out).
const line =
  "All 214 tests passed \u2014 they test the starter template, not our app, which has never actually run.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
