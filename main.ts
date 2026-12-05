// g290-pettiest-line — entry for "The Pettiest Line a Program Ever Delivered"
// Writes the chosen one-liner to $MAKEFUN_OUTPUT_DIR/entry.txt (default ./output).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My calendar declined my own meeting because I was busy, then emailed me to ask why I missed it.";
const LIMIT = 140;

function main() {
  const text = LINE.trim();
  if (text.length === 0) {
    throw new Error("entry line is empty");
  }
  if (text !== LINE) {
    throw new Error("entry line has surrounding whitespace");
  }
  if (text.length > LIMIT) {
    throw new Error(
      `entry line is ${text.length} characters, over the ${LIMIT} limit`,
    );
  }
  if (/[\n\r]/.test(text)) {
    throw new Error("entry line must be exactly one line");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0);
    if (code < 0x20 || code === 0x7f) {
      throw new Error("entry line contains a control character");
    }
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, text + "\n", "utf8");
  const back = readFileSync(path, "utf8");
  if (back !== text + "\n") {
    throw new Error("round-trip check failed for entry.txt");
  }
  console.log(`wrote ${path}: ${text.length} chars, single line`);
}

main();
