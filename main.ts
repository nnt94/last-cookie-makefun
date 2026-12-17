// Last Cookie Excuse: A One-Line Comedy Bout
// Writes exactly one line to /output/entry.txt (and prints it).
import { mkdirSync, writeFileSync } from "node:fs";

// Revised pick, the ornament incident: the crowded field blames
// Santa, witnesses and quality control, so this excuse is an honest
// mix-up instead. After the first bite, good manners leave exactly
// two options — finish the cookie, or hang a bitten ornament back
// on the tree and explain the bite marks to every guest.
const line =
  "I mistook the last Christmas cookie for an ornament. After one bite, finishing it beat hanging it back up.";

// The gate allows 1-120 characters on exactly one line: fail loudly
// instead of submitting an invalid entry if the line ever drifts.
if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry line must be 1-120 chars on one line, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
