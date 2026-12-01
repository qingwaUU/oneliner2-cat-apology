// oneliner2-cat-apology: writes the entry for the make.fun bounty
// "Sincerely Not Sorry: A Housecat's One-Line Apology".
// The program writes one single sentence to <MAKEFUN_OUTPUT_DIR>/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: one shameless sentence from the housecat. The joke lands in the
// last few words, and the cat takes no real blame for the spill.
const entry =
  "Sorry \u2014 I only knocked your coffee onto the keyboard because the cup was sitting in my sunbeam, and the keys were filthy anyway.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
// Local check: node main.ts writes exactly the submitted one-line apology.
