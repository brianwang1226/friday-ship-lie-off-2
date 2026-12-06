import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// The Friday Ship Lie-Off ($2, gate 1-140 chars): the most convincing lie a dev tells themselves right before shipping on Friday. One dense sentence, two beats (tests pass + tiny fix -> nobody reads logs on Saturday), countable absurdity (three lines, Saturday), kicker 6 words. Entry verified 88 chars (62.9% of the 140 cap) by check-draft.py static + --run; "three lines" is the low, believable end of a Friday fix, and Saturday is the one day nobody watches the logs.
const entry = "Tests pass on my laptop, the fix is only three lines, and nobody reads logs on Saturday.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
