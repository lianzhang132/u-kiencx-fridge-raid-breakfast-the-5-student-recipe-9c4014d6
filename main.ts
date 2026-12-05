import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// The Fridge-Raid Melt: a 10-minute, one-pan, high-protein student
// breakfast from a basic fridge. Eggs, frozen spinach and cheddar do all
// the work; the toast is the plate. Roughly 24 g of protein per serving.
const ENTRY =
  "The Fridge-Raid Melt \u2014 10 minutes, one pan, ~24g protein, and only the pan to wash.\n\n" +
  "You need: 2 eggs, 1 slice of bread, 30g cheddar (a small handful), a handful of frozen spinach, 1 tsp butter or oil, a pinch of salt, pepper, chilli flakes.\n\n" +
  "1. Drop the bread in the toaster and put the pan on medium heat.\n" +
  "2. Melt the butter, toss in the spinach and cook 1 minute until wilted.\n" +
  "3. Beat the eggs with a pinch of salt and pour them over the spinach.\n" +
  "4. Stir slowly for 2 minutes until just set, then scatter the cheddar on top.\n" +
  "5. Lid on (or a plate over the pan) for 1 minute until the cheese melts.\n" +
  "6. Slide the eggs onto the toast, crack over pepper and chilli flakes, eat standing up like a chef.\n\n" +
  "Why it works: the spinach wilts into the eggs so you get greens without a salad, the cheese does all the seasoning, and it costs about \u00a31.20 a serving.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
