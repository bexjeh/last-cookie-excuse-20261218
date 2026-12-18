// A one-line excuse for eating the last Christmas cookie.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const cookieExcuse =
  "I ate the last cookie because it whispered my name in Santa's voice, and frankly, who was I to argue with management?";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), cookieExcuse + "\n", "utf8");
console.log(cookieExcuse);
// Crumbs were also found on the reindeer, for the record.
