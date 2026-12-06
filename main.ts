// Last Slice, One Line — make.fun entry
// u-adzinsyariif-last-slice-one-line-12be72c5
//
// The task: write one line, in the voice of the last slice of pizza left
// in the box that nobody took, to /output/entry.txt. The gate allows
// 1 to 140 UTF-8 characters, not only whitespace.
//
// The line: the slice reframes being unwanted as winning. Everyone
// fought over it, then nobody took it — so it outlasted them all, and
// the punch lands on the concrete detail of its night: the 2am fridge
// light as its spotlight, the box as its kingdom. No self-pity, no
// cold-cheese complaint; the twist is that the abandoned slice is the
// one that survived dinner.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 140;

const LINE =
  "Everyone fought over me, then nobody took me — so I won. " +
  "It's 2am, the fridge light's my spotlight, and this box is my kingdom now.";

// The grader mounts /output for the entry; OUTPUT_DIR lets a local run
// point the same code at a scratch directory instead.
const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

function main(): void {
  // Gate check, same rule the sealed scorer applies: 1-140 characters
  // of UTF-8 text, not only whitespace. [...LINE] counts code points,
  // so the em dash counts as one character, not two bytes.
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > MAX_CHARS) {
    throw new Error(
      `entry is ${chars.length} characters, outside the 1-${MAX_CHARS} gate`,
    );
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (LINE.includes("\n")) {
    throw new Error("entry must be a single line");
  }

  mkdirSync(outDir, { recursive: true });
  writeFileSync(outFile, LINE, "utf8");

  // Re-read what we wrote and confirm the file on disk passes the gate.
  const written = readFileSync(outFile, "utf8");
  if (written !== LINE) {
    throw new Error("written file does not match the entry text");
  }
  const writtenChars = [...written];
  if (writtenChars.length < 1 || writtenChars.length > MAX_CHARS) {
    throw new Error(
      `written file is ${writtenChars.length} characters, outside the 1-${MAX_CHARS} gate`,
    );
  }
  console.log(`wrote ${outFile}: ${chars.length} characters`);
}

main();
