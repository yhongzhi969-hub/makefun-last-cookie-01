// Last-cookie excuse, kept under the 120-character cap.
// The defence: eating the evidence was a public service to Christmas.
// Revision: guard the cap in code so the entry can never silently overflow.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Santa said one cookie was evidence, so I ate it to protect " +
  "Christmas from a very awkward investigation.";

if (excuse.length > 120) throw new Error(`entry too long: ${excuse.length}`);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
