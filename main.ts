// omelette-01-v2 — One Pan, One Perfect Omelette (make.fun)
// A classic French omelette: two eggs, fines herbes, low heat, rolled
// while the centre is still creamy. The program holds the whole recipe
// as plain text, checks every competition gate, then writes entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LIMIT = 1000;

const RECIPE = `CLASSIC FRENCH OMELETTE (serves 1)

You need: 2 large eggs, 1 tbsp cold water, pinch salt, pinch white pepper, 20g cold butter, 1 tbsp chopped fines herbes (parsley, chervil, tarragon).

1. Whisk eggs, water, salt and pepper 30 sec until smooth and pale.
2. Melt 15g butter in an 18cm pan over low heat 1 min, until just foaming.
3. Pour in eggs, stir constantly with a fork 30 sec until softly set.
4. Stop stirring, shake pan to level, cook 20 sec until the top is creamy.
5. Sprinkle herbs, roll the omelette onto a warm plate, brush with remaining butter. About 3 minutes.

VARIATIONS
1. Comté-mushroom: add 25g grated Comté and 2 tbsp sautéed mushrooms before rolling.
2. Smoked salmon: swap herbs for 30g smoked salmon and 1 tsp crème fraîche.

TIPS
1. Low heat and constant stirring give a silky custardy centre — never brown the eggs.
2. Take the pan off the heat while the top still glistens; it sets on the plate.
3. Brush cold butter over the omelette for the classic glossy shine.`;

// --- Gate checks: the entry must be one complete omelette recipe. ---
function check(condition: boolean, problem: string): void {
  if (!condition) throw new Error(`omelette-01-v2 gate failed: ${problem}`);
}

function numberedUnder(heading: string): string[] {
  const rows = RECIPE.split("\n");
  const at = rows.indexOf(heading);
  check(at >= 0, `missing section ${heading}`);
  const found: string[] = [];
  for (let i = at + 1; i < rows.length && rows[i].trim() !== ""; i++) {
    found.push(rows[i]);
  }
  return found.filter((row) => /^\d+\./.test(row));
}

check(RECIPE.length >= 1 && RECIPE.length <= LIMIT, `entry is ${RECIPE.length} chars, limit ${LIMIT}`);
check(RECIPE.startsWith("CLASSIC FRENCH OMELETTE"), "entry must start with the recipe name");
check(RECIPE.includes("You need:"), "missing ingredients list");
for (const must of ["2 large eggs", "20g cold butter", "1 tbsp cold water", "fines herbes"]) {
  check(RECIPE.includes(must), `missing exact amount: ${must}`);
}
for (const step of ["1. Whisk", "2. Melt", "3. Pour in eggs", "4. Stop stirring", "5. Sprinkle herbs"]) {
  check(RECIPE.includes(step), `missing step: ${step}`);
}
check(RECIPE.includes("low heat"), "missing heat level");
check(RECIPE.includes("sec") && RECIPE.includes("min"), "missing cooking times");
check(RECIPE.includes("About 3 minutes"), "missing total time");
// The five cooking steps live before the VARIATIONS heading.
const body = RECIPE.split("VARIATIONS")[0];
const steps = body.split("\n").filter((row) => /^\d+\.\s/.test(row));
check(steps.length === 5, `expected 5 cooking steps, found ${steps.length}`);
const variations = numberedUnder("VARIATIONS");
check(variations.length === 2, `expected 2 variations, found ${variations.length}`);
check(RECIPE.includes("Comté-mushroom") && RECIPE.includes("Smoked salmon"), "missing a variation");
const tips = numberedUnder("TIPS");
check(tips.length === 3, `expected 3 tips, found ${tips.length}`);
check(RECIPE.includes("custardy centre") && RECIPE.includes("sets on the plate") && RECIPE.includes("glossy shine"), "missing a tip");

// --- Write the entry, then read it back to prove it landed intact. ---
const here = dirname(fileURLToPath(import.meta.url));
const wanted = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outDir = wanted.startsWith("/") ? wanted : resolve(here, wanted);
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, RECIPE, "utf8");
const back = readFileSync(outFile, "utf8");
check(back === RECIPE, "read-back differs from the recipe");
console.log(`omelette-01-v2: wrote ${outFile} (${RECIPE.length} chars, ${variations.length} variations, ${tips.length} tips)`);
