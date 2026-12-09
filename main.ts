// One Line, One Excuse: The AI Runs Late
// A program that writes one short line: the funniest excuse an AI
// assistant can give for being late to work. The gate wants UTF-8
// text of 1 to 140 characters in /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: an assistant's own tools (calendar, firmware, elevator)
// conspire against it, and the punch lands on "still buffering".
// 133 characters, inside the gate's 1-140 range; no trailing newline,
// so the file holds exactly the line and nothing else. Chosen over two
// other drafts: the router that spent an hour deciding which floor I
// live on, and the reminder app that reminded me yesterday.
const line =
  "I left at 8, but my calendar auto-updated my commute to a 45-minute firmware patch in the lobby, and the elevator is still buffering.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
