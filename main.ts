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
const written = readFileSync(outputPath, "utf8");
if (written !== ENTRY) {
  fail("read-back mismatch: entry.txt does not equal the expected text");
}

console.log(`wrote ${ENTRY.length} characters to ${outputPath}`);
