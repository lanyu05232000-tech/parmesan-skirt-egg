// One egg, one addition, final version (2026-12-23): a 2 tbsp
// Parmesan ring that laces into a salty cheese skirt in 90 seconds —
// crisp edges, jammy yolk, precise quantity and timing, one pan.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Crack one egg into a sizzling ring of 2 tbsp Parmesan, 90 seconds: lacy cheese skirt, crisp edges, jammy yolk — shatter, dip, no toast, one pan to wash.";
if (line.length > 180) throw new Error("over the 180-char limit");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(`${line} (${line.length}/180)`);
