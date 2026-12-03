import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const recipe = `Mala Bloom 30-Second Fried Rice: numbing ya cai crunch
400g cold cooked rice. Sauce: 2tsp soy, 1tsp black vinegar, ½tsp sugar, 1tsp sesame oil. 150g pork mince; 60g ya cai (pickled greens), rinsed; 80g peas; 2 eggs. Aromatics: 1tsp crushed Sichuan pepper, 6 snipped dried chillies, 1tbsp doubanjiang, 3 garlic+15g ginger minced, 4 scallions, whites/greens split.
1) High, smoking wok, 1tbsp oil: pork 3min, crisp; out. 2) Medium, 1tbsp oil: pepper+chillies 30sec; garlic, ginger, scallion whites, doubanjiang 45sec to red oil. 3) High: rice flat, press 45sec, toss 2min. 4) Sauce round hot edge: sizzle; ya cai+peas 1min. Rice aside, scramble eggs in gap 30sec, fold. 5) Pork, 2tbsp crushed peanuts, scallion greens back, toss 30sec: numbing, savoury, sour-lifted.
Variations: 150g tofu+100g mushrooms for pork; 150g prawns, 90sec.
Tips: 1) Spread+chill rice 20min: separate grains. 2) Smoking wok+sauce on bare metal: smoky, never soggy. 3) Press once, toss little, rest 1min: steam escapes.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(`wrote ${recipe.length} chars to /output/entry.txt`);
