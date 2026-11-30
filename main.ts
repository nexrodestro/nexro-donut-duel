import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Baker's percentages (flour 1000 g = 100%):
// milk 550 ml (55%) + 2 eggs (~100 g) = ~65% hydration;
// instant yeast 18 g (1.8%); sugar 90 g (9%); butter 90 g (9%); salt 20 g (2%);
// makes about 24 donuts.

const ENTRY = `Cloud-Soft High-Protein Donuts — 1 kg flour, about 24
Dough: 1000g high-protein flour, 550ml warm milk (40°C), 18g instant yeast, 90g sugar, 2 eggs, 90g soft butter, 20g salt.
Stir flour, yeast, sugar, milk and eggs into a shaggy dough. Knead 10 minutes, then knead in butter and salt 8 minutes more until smooth and stretchy.
Rest 10 minutes so the strong flour relaxes. Prove 60–90 minutes until doubled. Roll 1.5cm thick, cut 8cm rings, prove 30–40 minutes until puffed.
Fry at 170–175°C, 60–90 seconds a side, until crisp and deep golden outside, cloud-soft inside. Drain 2 minutes on a rack.
Toppings: (1) Vanilla glaze — 150g icing sugar, 3 tbsp milk, 1 tsp vanilla; dip while warm. (2) Cinnamon sugar — 100g sugar, 2 tsp cinnamon; toss hot donuts.
Tips: keep oil at 170–175°C and fry 3–4 at a time, so they cook through without drinking oil. Prove until doubled and the poke test springs back slowly, or they stay dense. Eat the same day; store airtight once cool to stay soft.`;

if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`ENTRY length ${ENTRY.length} outside 1–1000 chars`);
}
// The gate counts characters, not bytes: 984 chars / 1005 bytes (em dashes + ° are 2–3 bytes each).

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

if (readFileSync("/output/entry.txt", "utf8") !== ENTRY) {
  throw new Error("entry.txt mismatch after write");
}
