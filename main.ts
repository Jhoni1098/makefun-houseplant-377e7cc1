import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The plant pleads its case with wounded dignity: it was not neglect that
// finished it, it was watching the plastic fern get all the care.
const excuse =
  "I did not die of thirst while you were on holiday, I resigned on day three after your neighbour watered the plastic fern twice, praised its resilience, and never looked at me.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
