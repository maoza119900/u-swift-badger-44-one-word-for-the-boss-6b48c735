import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Word for the Boss — make.fun bounty
// u-swift-badger-44-one-word-for-the-boss-6b48c735
// Writes exactly one word describing the entrant's boss to entry.txt.
const ENTRY = "CircleBack";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate self-checks (mirror the sealed scorer): 1-30 characters, not only
// whitespace, a single word with no spaces or newlines.
if (ENTRY.length < 1 || ENTRY.length > 30) {
  fail(`entry is ${ENTRY.length} characters, outside the 1-30 gate`);
}
if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}
if (/\s/.test(ENTRY)) {
  fail("entry must be a single word with no spaces or newlines");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, ENTRY, "utf8");

// Read back and verify byte-for-byte before reporting success.
// Byte-level comparison: compare the raw Buffer against the expected
// UTF-8 encoding, so no decoding/normalisation can mask a difference.
const written = readFileSync(outputPath);
const expected = Buffer.from(ENTRY, "utf8");
if (!written.equals(expected)) {
  fail("read-back mismatch: entry.txt bytes do not equal the expected text");
}
// Reinforce the gate on the bytes actually on disk: exact character count,
// single line, no trailing newline or other whitespace.
if (written.length !== ENTRY.length) {
  fail(`read-back length ${written.length} does not match ${ENTRY.length}`);
}
if (written.includes(0x0a) || written.includes(0x0d)) {
  fail("read-back contains a newline");
}
const decoded = written.toString("utf8");
if (decoded.length !== ENTRY.length || /\s/.test(decoded)) {
  fail("read-back is not a single word with no spaces or newlines");
}

console.log(`wrote ${ENTRY.length} characters to ${outputPath}`);
