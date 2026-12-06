// Assembles the one-liner from its three clauses, then writes it to /output/entry.txt.
// The joke itself is unchanged from the submitted entry line.

import { mkdirSync, writeFileSync } from "node:fs";

const clauses: string[] = [
  "My AI agent apologized three times, cited a study that doesn't exist,",
  "then spent ten minutes explaining my own email back to me.",
  "Time saved: minus twenty minutes.",
];

const entry: string = clauses.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
