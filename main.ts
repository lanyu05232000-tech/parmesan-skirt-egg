// One egg, one addition: a 2 tbsp Parmesan ring that laces into a
// salty cheese skirt in 90 seconds — crisp edges, jammy yolk,
// precise quantity and timing, nothing else to buy or wash.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Fry one egg in a ring of 2 tbsp grated Parmesan for 90 seconds: lacy, salty cheese skirt, crisp edges, jammy yolk — one pan, no toast needed, pure shatter-and-dip.";
if (line.length > 180) throw new Error("over the 180-char limit");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`${line} (${line.length}/180)`);
