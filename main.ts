import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The best advice I ever got — one sentence, 1-200 chars, written to /output/entry.txt
const fragments = [
  "My grandmother said: never borrow trouble from tomorrow",
  "it arrives on its own, and today's is already heavy enough to carry.",
];

function buildLine(parts: string[]): string {
  // One sentence: the em dash joins the setup and the payoff without
  // adding a second sentence terminator, so the gate's single-sentence
  // check (one non-empty segment on ".") still passes.
  const first = parts[0];
  const rest = parts.slice(1).join(" ");
  return `${first} — ${rest}`;
}

function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 chars, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  const sentences = line.split(".").filter((s) => s.trim().length > 0);
  if (sentences.length !== 1) {
    throw new Error("line must be a single sentence");
  }
}

const line = buildLine(fragments);
validate(line);
const outputDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
