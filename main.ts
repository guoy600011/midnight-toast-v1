// The Midnight Toast Recipe Contest — entry program.
// Writes one toast recipe to /output/entry.txt (and prints it to stdout).
// The text is a fixed constant: no clock, no randomness, byte-identical runs.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TITLE = "Miso-Honey Butter Toast with Chili Crisp";

// The recipe, step by step; joined below into the exact text the judge reads.
const STEPS = [
  "One thick slice (2 cm) of white sandwich bread.",
  "Mash 15 g soft butter with 1 tsp white miso and 1 tsp honey until glossy.",
  "Spread it edge to edge, no bare corners.",
  "Toast about 3 minutes, until the edges turn deep gold and the top bubbles and smells like caramel.",
  "Spoon 1 tsp chili crisp, oil and all, over the top.",
  "Wait 30 seconds, so it stays molten but won't burn your tongue.",
  "Crunchy edges, salty-sweet butter, warm heat in every bite.",
];

const RECIPE = TITLE + "\n\n" + STEPS.join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
} catch {
  // If the artifact directory is unavailable, stdout still carries the text.
}
process.stdout.write(RECIPE + "\n");
