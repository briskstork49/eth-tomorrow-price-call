import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `Call: ETH closes tomorrow near $1,480 — a relief rally, not a reversal. Thesis: the Dec 4 flush ($1,614 → $1,300) exhausted sellers; price reclaimed the $1,312 pivot and is basing above it while spot-ETF selling has paused. The nearest large short-liquidation cluster sits at $1,494, a magnet that rewards a stop-run before any real direction returns. Invalidation: a daily close below $1,312 — that breaks the pivot, reopens the $1,245 low, and the bounce thesis is dead.`;

if (ENTRY.length < 1 || ENTRY.length > 600) {
  throw new Error(`entry must be 1-600 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n") || !ENTRY.includes("Invalidation:")) {
  throw new Error("entry must be a single paragraph containing an Invalidation: level");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
