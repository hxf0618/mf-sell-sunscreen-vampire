// Sell Sunscreen to a Vampire in One Line
// Entry for make.fun bounty u-azazex-sell-sunscreen-to-a-vampire-77171bae
// The program writes a single sales pitch (within the 1-199 character gate)
// to /output/entry.txt and prints it to stdout.
// The pitch treats daylight as a bureaucratic denial the vampire has lived
// under for centuries, and the sunscreen as the ruling overturned: sunrise,
// brunch and beach days, all approved. No coffin, mirror or garlic joke.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "Dear vampire: the sun denied your daylight request 400 years ago. One bottle of sunscreen overturns the ruling — sunrise, brunch, and beach days, all approved.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);

console.log(LINE);
console.log(`(${LINE.length} characters)`);
