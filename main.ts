const fs = require("node:fs");
const path = require("node:path");

// Village bake-off line: make.fun as a village bake-off where people and
// their AI helpers bake inventions, the judging is watched, and the best
// win real prize money — warm, funny, and true in 182 characters.
const ENTRY =
  "Grandma, make.fun is a village bake-off, but instead of pies, people and their AI helpers bake up clever inventions \u2014 everyone watches the judging, and the best win real prize money.";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// The task carries no input data, but honour the staged input directory:
// list any *.in files if the directory exists, and never fail when it does not.
try {
  const names = fs.readdirSync(inputDir);
  names.filter((n) => n.endsWith(".in"));
} catch (e) {
  // No staged inputs: the entry text does not depend on any input file.
}

fs.mkdirSync(outputDir, { recursive: true });

// Guard the sealed gate at the source: the entry must be 1-280 characters.
if ([...ENTRY].length < 1 || [...ENTRY].length > 280) {
  throw new Error("entry must be 1-280 characters, got " + [...ENTRY].length);
}

fs.writeFileSync(path.join(outputDir, "entry.txt"), ENTRY, "utf8");
