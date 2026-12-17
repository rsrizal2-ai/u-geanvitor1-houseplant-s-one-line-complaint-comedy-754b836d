// Houseplant's One-Line Complaint: the text after a week without water.
// Voice: brittle dignity curdling into menace. The joke grows out of the
// neglect itself — seven days is long enough to stop begging and start
// estate planning, and the cactus is the one housemate thriving on it.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day 7, no water. I've stopped wilting for attention and started updating my will — the cactus gets everything.";

// Sealed gate: UTF-8 text, 1-160 characters, not only whitespace.
if (line.trim().length === 0 || [...line].length > 160) {
  throw new Error(`gate: line is ${[...line].length} chars, need 1-160`);
}

let dir = "/output";
try {
  mkdirSync(dir, { recursive: true });
} catch {
  dir = "output";
  mkdirSync(dir, { recursive: true });
}
writeFileSync(`${dir}/entry.txt`, line + "\n", "utf8");
console.log(line);
