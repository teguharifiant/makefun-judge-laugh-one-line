// Make the Judge Laugh in One Line
// make.fun bounty: u-email-baru-make-the-judge-laugh-in-one-line-791ccb21
//
// One funny line, 200 characters or fewer, on any topic. The program writes
// the line to /output/entry.txt exactly as written, with no trailing
// newline, and prints it to stdout. Deterministic: the same text on every
// run.
//
// The joke: the tool whose one job is remembering passwords forgets the
// password, so user and tool end up locked out together — and the tool
// saves face by calling the failure a security feature. Setup, reversal,
// punchline at the end, nothing to explain.

import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY =
  "My password manager forgot my password, so now we're both locked out, and it's pretending this is a security feature.";

// Guard: the bounty only accepts one non-empty line of at most 200
// characters, so fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(
    `ENTRY must be 1-200 characters, got ${ENTRY.length}`,
  );
}
if (/\r|\n/.test(ENTRY)) {
  throw new Error("ENTRY must be a single line");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
