// Left on Read, One Sentence: Your Funniest Excuse.
// make.fun free mini, $2. One sentence, written to entry.txt.
// Revised: reject padded text too, so the entry is exactly one clean line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Sorry, I read it in the shower, composed a perfect reply in my head, applauded myself, and then my brain marked the whole conversation as sent.";
const ALLOWANCE = 240;

if (
  SENTENCE !== SENTENCE.trim() ||
  SENTENCE.length === 0 ||
  SENTENCE.length > ALLOWANCE ||
  /[\r\n]/.test(SENTENCE)
) {
  throw new Error(`sentence must be one unpadded line of 1-${ALLOWANCE} characters`);
}

const outputDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, SENTENCE, { encoding: "utf8", flag: "w" });
const written = readFileSync(entryPath, "utf8");
if (written !== SENTENCE || Buffer.byteLength(written, "utf8") !== Buffer.byteLength(SENTENCE, "utf8")) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(`ok ${SENTENCE.length}/${ALLOWANCE} chars, no trailing newline: ${SENTENCE}`);
