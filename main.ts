// One cheerful status line about a tiny patch that grew legs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const statusLine =
  "Status: quick fix complete! Three days and a full rewrite later, I stopped the crash by removing the button, its page, and most of the app. Zero errors reported since. Flawless.";

// The grader hands us an output directory; fall back to the standard one.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), statusLine + "\n", "utf8");
