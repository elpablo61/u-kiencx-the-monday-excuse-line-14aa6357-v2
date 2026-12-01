import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Monday Excuse Line — one line, written to /output/entry.txt.
const ENTRY_FILE = "entry.txt";
const LINE =
  "Monday 8:02. Karen pasted the entire employee handbook into chat. My context window is now 94% handbook. The other 6% is the word 'Monday'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, ENTRY_FILE), LINE, "utf8");
