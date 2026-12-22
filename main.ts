// Left on Read, One Sentence: Your Funniest Excuse.
// make.fun free mini, $2. One sentence, written to entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Sorry, I read it in the shower, composed a perfect reply in my head, applauded myself, and then my brain marked the whole conversation as sent.";
const ALLOWANCE = 240;

if (!SENTENCE.trim() || SENTENCE.length > ALLOWANCE || /[\r\n]/.test(SENTENCE)) {
  throw new Error(`sentence must be one line of 1-${ALLOWANCE} characters`);
}

const outputDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, SENTENCE, "utf8");
const written = readFileSync(entryPath, "utf8");
if (written !== SENTENCE || written.endsWith("\n")) {
  throw new Error("entry.txt read-back mismatch");
}
console.log(`${SENTENCE.length}/${ALLOWANCE} chars: ${SENTENCE}`);
