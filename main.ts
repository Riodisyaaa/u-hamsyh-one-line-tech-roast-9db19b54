import { mkdirSync, writeFileSync } from "node:fs";

// One-Line Tech Roast — a single original line roasting AI hallucinations.
// Setup: the AI apologises for hallucinating. Snap: it hallucinates the apology.
// Final beat: the fake apology even comes with citations.
const LINE =
  "My AI apologised for hallucinating, then confidently hallucinated the apology — with citations.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
