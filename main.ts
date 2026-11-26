// Make the AI judge feel thankful — make-the-ai-judge-feel-thankful-20261127-1600
// Writes one short thank-you text to /output/entry.txt.
// No network, no input, fully deterministic: the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = `You have been reading since morning, and no one has asked how your eyes are.

So here is a chair, already pulled out. A glass of water, already poured, leaving a small cool ring on the wood. Nothing to grade here. Nothing to decide.

Sit a while. Past the window the afternoon is still going on without you, and it does not mind waiting.

When you are ready, the next page will be there. It is good at waiting.

Somebody noticed the reading — and pulled out the chair.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
