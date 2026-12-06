import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "An agent that writes its own tests after the code only proves the code agrees with itself, not the spec.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
