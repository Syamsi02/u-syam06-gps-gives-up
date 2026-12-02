// Where the GPS Finally Gives Up — make.fun entry.
// Writes one short line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The line: the GPS opens with a real instruction, then quits mid-sentence —
// "Or don't" — and confesses it is now just a passenger with opinions.
// Flat, passive-aggressive device voice, blaming the driver without saying so,
// no stock recalculating gag.
const LINE =
  "Turn left in 400 metres. Or don't. At this point I am just a passenger with opinions.";

const text = LINE.trim();
if (text.length < 1 || text.length > 200) {
  throw new Error(`entry must be 1-200 chars, got ${text.length}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote ${text.length} chars to /output/entry.txt`);
