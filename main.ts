import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "An agent that writes its own tests after the code only proves the code agrees with itself, not the spec.";

// Loud-fail guard: validate the entry before writing anything.
if (entry.length === 0) {
  throw new Error("entry must not be empty");
}
if (entry.length > 199) {
  throw new Error(`entry is ${entry.length} chars, over the 199-char gate`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (Buffer.byteLength(entry, "utf8") !== entry.length) {
  throw new Error("entry must be plain UTF-8 text");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry, "utf8");

// Post-write verification: read the file back and confirm it matches.
const written = readFileSync(outPath, "utf8");
if (written !== entry) {
  throw new Error(
    `entry.txt mismatch: wrote ${entry.length} chars, read back ${written.length} chars`,
  );
}
