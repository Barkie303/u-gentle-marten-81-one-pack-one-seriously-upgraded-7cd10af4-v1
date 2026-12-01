// A single instant-noodle pack, lifted into a tomato-miso bowl worth slurping.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE_TEXT = `Tomato-Miso Egg-Drop Noodles - 1 pack (85g)
Broth: 1 tbsp tomato paste, 2 tsp miso, 1 tsp sugar, 1 tsp rice vinegar, 1 tsp chili oil, 400ml water, 1/2 seasoning.
Protein: 80g tuna, drained, flaked.
Veg: 80g frozen corn, 50g spinach, 1 spring onion (15g).
Egg: 1 large egg beaten + 1 tsp water.
Top: 1 tsp sesame oil, 1 tsp sesame seeds, 5g crispy shallots, 1/4 lemon.
Steps: 1) Medium: fry paste in 1 tsp oil 60s till brick-red. 2) Water in, high boil 2min; stir in miso, sugar, vinegar, chili oil, seasoning. 3) Medium: noodles 2min, corn 60s. 4) Low: drizzle egg, wait 20s, stir once, simmer 30s. 5) Off heat: spinach 20s, add tuna, rest 60s. Top + lemon.
Variations: 1) Peanut: swap miso for 1 tbsp peanut butter + 1 tsp soy sauce. 2) Mushroom: swap tuna for 80g sliced mushrooms, fry 3min medium-high first.
Tips: 1) Cook noodles 30s under pack time; finish in broth, springy not soggy. 2) Lemon/vinegar last: bright acid balances richness. 3) Warm bowl 30s, eat now; soaking ruins texture.`;

function writeEntry(): void {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), RECIPE_TEXT, "utf8");
  console.log("recipe written to entry.txt");
}

writeEntry();
