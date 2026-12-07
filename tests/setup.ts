// Runs before every test file. The app creates its data folder as soon as
// config.ts is imported, so point it at a fresh temporary folder first: tests
// must never touch the real data/ folder.
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

process.env.OPENBOTS_DATA_DIR = mkdtempSync(join(tmpdir(), "openbots-test-"));
// Evidence files (evidence.ts) go to the repo's evidence/ folder by default; tests write theirs here instead.
process.env.OPENBOTS_EVIDENCE_DIR = join(process.env.OPENBOTS_DATA_DIR, "evidence");
