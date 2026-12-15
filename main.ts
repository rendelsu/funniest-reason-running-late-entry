import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

// One line, no setup: the excuse demonstrates itself. Concrete clock times
// make the scene vivid in a few words, the escalation (early -> panic ->
// home to wait "properly") builds the incongruity, and the punch lands on
// the final word.
const line =
  "I left at 7:40, arrived at 7:52, panicked at being early, went home to wait properly, and overshot.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outDir, "entry.txt"), line + "\n", { mode: 0o644 });
