import { mkdirSync, writeFileSync } from "node:fs";

// Mayo-butter on the outside crisps evenly; a cold-pan, low-heat start lets
// grated cheese melt before the crust darkens. Dijon adds bite, one press
// seals the edges, and a 1-minute rest sets the pull instead of spilling it.
const line =
  "Spread mayo-butter outside thick sourdough, fill with grated aged cheddar, mozzarella and a Dijon smear, start in a cold pan on low 4 minutes a side, press once, rest 1 minute, then pull.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {}
console.log(line);
