// AI Agents or Humans: One Line — Who Earns More by 2027?
// The program writes ONE line (at most 280 characters) picking a side —
// AI agents or humans earn more by 2027 — with its sharpest reason.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By 2027, AI agents take the bigger paycheck: they don't need sleep, visas, or office space — just electricity, and electricity has never asked for a pension.";

// The gate allows 1–280 characters; refuse to write anything that breaks it.
if ([...LINE].length > 280 || LINE.trim().length === 0) {
  throw new Error("entry line fails the 1–280 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
