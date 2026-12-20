// THE FAKE PLANT HINT — a houseplant quietly resigns from the windowsill.
// Mock-judge winner of 5 original candidates (drafts-mockjudge-20261220b.md):
// specific grievances (March, the candle, the fake plant), deadpan resignation.
// 124 of 160 gate characters, one line. Writes /output/entry.txt, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You watered me twice in March, moved me for a candle, then bought a fake " +
  "plant 'for low maintenance'; I have taken the hint.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`wrote ${line.length} chars to entry.txt`);
