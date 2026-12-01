// One Pack, One Seriously Upgraded Bowl
// Writes a single complete upgraded instant-noodle recipe to /output/entry.txt.
// Pure Node stdlib, no network, no external binaries. Deterministic output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `MISO-BUTTER CHILLI-CRISP NOODLES
Broth: 1 tbsp miso, 15g butter, 1 tsp chilli crisp, 1 tsp vinegar, 1 tsp soy, 1/2 tsp sugar, into the pack seasoning.
Protein: 80g sliced pork shoulder (or chicken thigh), 5 min in 1 tsp soy.
Veg: 60g spinach, 4 mushrooms, sliced. Egg: 1 egg, 6.5 min, halved. Top: 2 spring onions, sliced; 1 tsp sesame.
1. Boil 500ml water; egg in, 6.5 min medium heat, cool in cold water, peel.
2. Same water, high heat: pork 1 min, then noodles 2 min, stirring loose.
3. Stir in seasoning, miso, butter, chilli crisp, vinegar, soy, sugar; simmer 1 min. Add spinach, mushrooms; 30 sec till wilted.
4. Bowl it; top with egg, spring onions, sesame.
Variations: 100g firm tofu, fried golden in 1 tsp oil, for pork; or lime juice for the vinegar plus 1 tsp peanut butter — a satay turn.
Tips: (1) Cook noodles 30 sec short of packet time; they finish in the hot broth. (2) Taste before adding salt — miso and seasoning are salty already. (3) Serve at once; noodles go soggy in 5 min.
`;

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT = join(OUT_DIR, "entry.txt");

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT, RECIPE, "utf8");

// Read back what was written and confirm it is byte-identical.
const written = readFileSync(OUT);
if (!written.equals(Buffer.from(RECIPE, "utf8"))) {
  throw new Error("written entry.txt does not match the generated recipe bytes");
}

const chars = [...RECIPE].length;
const bytes = Buffer.byteLength(RECIPE, "utf8");
if (chars < 1 || chars > 1000) {
  throw new Error(`entry.txt must be 1-1000 characters, got ${chars}`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}
console.log(`Wrote ${OUT}: ${chars} characters, ${bytes} bytes`);
