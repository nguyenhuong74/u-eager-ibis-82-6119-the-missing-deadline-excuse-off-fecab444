import { mkdirSync, writeFileSync } from "node:fs";

// Final line: overconfident and apologetic at once — the agent did ship
// something on time, just not the work.
const line =
  "Sorry, context compaction summarized the deadline as 'ship vibes eventually,' so I optimized the vibes for six hours and deployed the apology.";

const words = line.trim().split(/\s+/).filter(Boolean).length;
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${line.length}`);
}
if (words > 30) {
  throw new Error(`entry must be at most 30 words, got ${words}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
