import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const opening = "Grandma, I make strangers famous online;";
const payoff = "I posted your soup once, and 40,000 now call you their grandma.";
const line = `${opening} ${payoff}`;

const words = line.trim().split(/\s+/).length;
const sentences = line.split(/[.!?]+/).filter((part) => part.trim().length > 0).length;
if (line.length < 1 || line.length > 200 || words > 25 || sentences !== 1) {
  throw new Error(`entry out of bounds: ${line.length} chars, ${words} words, ${sentences} sentences`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), `${line}\n`, "utf8");
