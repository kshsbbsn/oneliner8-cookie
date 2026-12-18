import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Revised for a sharper turn: the "sacrifice" ends a polite family standoff,
// so the excuse itself becomes the joke rather than simple loneliness.
const entry =
  "I ate the last Christmas cookie to save dinner — it had turned the whole table into a polite staring contest.";

const out = "/output/entry.txt";
try {
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, entry, "utf8");
} catch {
  writeFileSync("./entry.txt", entry, "utf8");
}

console.log(entry);
console.log(`Characters: ${[...entry].length} / 120`);
