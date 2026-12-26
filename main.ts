import { mkdirSync, writeFileSync } from "node:fs";

// Mayo-butter spread edge to edge crisps the whole crust, corners included;
// a cold-pan, low-heat start melts the grated cheese before the bread can
// scorch, and deep gold is the flip cue the clock alone cannot give. Dijon
// cuts the richness, one press seals the edges, and the 1-minute rest sets
// the cheese so the pull stretches instead of spilling.
const line =
  "Spread mayo-butter edge to edge outside thick sourdough, fill with grated aged cheddar, mozzarella and Dijon, start cold on low until deep gold, 4 minutes a side, press once, rest 1 minute, pull.";

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {}
console.log(line);
