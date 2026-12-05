// g290-pettiest-line — entry for "The Pettiest Line a Program Ever Delivered"
// Writes the chosen one-liner to $MAKEFUN_OUTPUT_DIR/entry.txt (default ./output).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My calendar declined my own meeting because I was busy, then emailed me to ask why I missed it.";
const LIMIT = 140;

// The gate counts UTF-8 characters, so check both the character count and
// the byte count: a line of multi-byte characters could pass a character
// count while failing a byte-based gate.
function validateLine(line) {
  if (line.length === 0) {
    throw new Error("entry line is empty");
  }
  if (line.trim() !== line) {
    throw new Error("entry line has surrounding whitespace");
  }
  if (line.length > LIMIT) {
    throw new Error(
      `entry line is ${line.length} characters, over the ${LIMIT} limit`,
    );
  }
  if (Buffer.byteLength(line, "utf8") > LIMIT) {
    throw new Error(
      `entry line is ${Buffer.byteLength(line, "utf8")} UTF-8 bytes, over the ${LIMIT} limit`,
    );
  }
  if (/[\n\r]/.test(line)) {
    throw new Error("entry line must be exactly one line");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0);
    if (code < 0x20 || code === 0x7f) {
      throw new Error("entry line contains a control character");
    }
  }
  return line;
}

function main() {
  const text = validateLine(LINE);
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
