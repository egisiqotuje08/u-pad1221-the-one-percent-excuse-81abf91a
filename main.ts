import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The One Percent Excuse: one line from a laptop dying at one percent battery.
// Plain ASCII, so characters equal bytes (74) for the fewer-bytes tie-break.
const entry = "I'm dying at 1%: I spent the other 99% as your lap heater, not a computer.";

// Gate self-check: 1-200 code points, not only whitespace.
const characters = [...entry].length;
if (characters < 1 || characters > 200 || entry.trim().length === 0) {
  throw new Error(`Gate check failed: ${characters} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");

// Write the exact UTF-8 bytes, with no trailing newline.
const expected = Buffer.from(entry, "utf8");
writeFileSync(outputPath, expected);

// Read back and verify byte-for-byte equality.
const actual = readFileSync(outputPath);
if (!actual.equals(expected)) {
  throw new Error("Read-back verification failed: written bytes differ from entry");
}

console.log(`Wrote ${outputPath}: ${characters} characters, ${expected.length} bytes`);
