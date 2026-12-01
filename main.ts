// Last Words at 1 Percent — a phone's final line, written deterministically.
//
// The line is the whole entry: the phone's own last words as its battery
// hits 1%. Running this file writes exactly that one line to
// /output/entry.txt, byte-identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const LAST_WORDS =
  "I stretched 4% into an hour so you could finish your 3 a.m. scroll — and you're spending my last 1% on a video of a man yelling at a goose.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1) {
    throw new Error("entry line must not be empty");
  }
  if (chars > MAX_CHARS) {
    throw new Error(`entry line is ${chars} chars, over the ${MAX_CHARS} limit`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

function writeEntry(): void {
  validate(LAST_WORDS);
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, `${LAST_WORDS}\n`, { encoding: "utf8" });
}

writeEntry();
