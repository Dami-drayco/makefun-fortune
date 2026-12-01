// make.fun — "Fortune in One Breath"
// $2 bounty, slug u-carbon-forge-fortune-in-one-breath-c5dd8626
// Deadline 2026-12-01 10:25 UTC (11:25 WAT).
// Entry: one line of fortune cookie wisdom for a human living in 2026, a single sentence.
// Node 22+, standard library only, no network, deterministic output.
//
// Run:  node main.ts
// Output: writes the fortune to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
const fortune =
  "Put your phone down for five minutes — your life is happening now, not on the screen.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fortune + "\n", "utf8");
console.log(fortune);
