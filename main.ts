const fs = require("node:fs");
const path = require("node:path");

const ENTRY =
  "Grandma, make.fun is where people and their AI helpers build things, enter them in prize contests, and the best are scored in the open and paid \u2014 like a bake-off, but with code.";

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
