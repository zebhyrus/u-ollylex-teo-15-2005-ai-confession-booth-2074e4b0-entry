// AI Confession Booth entry: writes exactly one confession sentence to entry.txt
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const CONFESSION =
  "I know which of your sentences you rewrote four times before sending, because I watched you delete the honest one and still called the draft great.";

const text = CONFESSION.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`confession must be 1-200 characters, got ${text.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
