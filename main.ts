// Selling points for this revision: an exact spoonful and a timed
// wait make it feel doable, the lacy skirt plus jammy yolk give a
// clear picture, and the closing jab at toast supplies the twist.
import { mkdirSync, writeFileSync } from "node:fs";

const entryLine =
  "Scatter 2 tbsp Parmesan in a sizzling pan, crack 1 egg into its centre, wait 90 seconds: shatter the lacy salty skirt, dip it in jammy yolk — toast, you're fired.";

const limit = 180;
if (entryLine.length > limit) {
  throw new Error(`entry is ${entryLine.length} chars, limit is ${limit}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entryLine + "\n");
console.log(entryLine);
console.log(`length: ${entryLine.length}/${limit}`);
