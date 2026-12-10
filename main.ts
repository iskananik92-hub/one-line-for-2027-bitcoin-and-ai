// One Line for 2027: Bitcoin and AI
// Writes one honest, checkable prediction about Bitcoin and AI agents
// in 2027 to <output dir>/entry.txt (MAKEFUN_OUTPUT_DIR or /output).
// Gate: UTF-8 text, 1-200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I expect AI agents to move $1 billion in Bitcoin by December 2027 with no human approving a transfer — and the first agent to lose $10 million to a prompt injection is the story, not the volume.";

// Self-check against the competition gate before writing anything:
// UTF-8 text, 1-200 characters, not only whitespace.
if (LINE.trim().length === 0 || LINE.length > 200) {
  throw new Error(
    `Prediction fails the gate: ${LINE.length} characters (must be 1-200, non-blank).`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
