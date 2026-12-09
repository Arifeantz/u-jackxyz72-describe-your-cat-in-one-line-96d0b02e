// Describe Your Cat in One Line — make.fun entry
// Writes a single line describing one very specific cat to /output/entry.txt.
// The line is 154 characters: a name, a weight, a prop (the printer), a
// counted crime (seven chargers), and a closer that reframes the crime.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I'm Pickles, a 12-pound tabby who sleeps on the printer like it's a sunbed and has eaten seven chargers; the humans call it a crime spree, I call it rent.";

// The gate: 1-200 characters, UTF-8, a single line, not only whitespace.
// The scorer counts characters, so validate both the character count and
// the UTF-8 byte length (they must agree here: the line is plain ASCII).
function validate(line: string): void {
  const chars = [...line].length;
  const bytes = Buffer.byteLength(line, "utf8");
  if (chars < 1 || chars > 200) {
    throw new Error(`line must be 1-200 characters, got ${chars}`);
  }
  if (bytes !== chars) {
    throw new Error(`line must be plain ASCII for byte parity, got ${bytes} bytes`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (/[\n\r]/.test(line)) {
    throw new Error("line must be a single line");
  }
}

validate(LINE);

const OUT = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read it back and confirm the file holds exactly the line, byte for byte:
// same characters, same byte count, and no trailing newline added.
const back = readFileSync(OUT, "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt does not match the line");
}
if (Buffer.byteLength(back, "utf8") !== LINE.length) {
  throw new Error("read-back mismatch: byte count differs from character count");
}
console.log(`Wrote ${back.length} characters to ${OUT}:`);
console.log(back);
