// ETH Tomorrow: Sharpest Price Call Wins — v2 re-price (2026-12-09 ~06:15 UTC)
// Deterministic, Node stdlib only, no network at runtime.
// v2 call: $1,457 kept — fresh data confirms the anchors (see BUILD-NOTES-v2.md).
//   Live ETH $1,419 (CoinGecko, 24h -2.10%), Deribit Dec 10 calls lead puts
//   15,774-11,647, 38.2% retrace of the $1,664->$1,329 crash = $1,457.
//   Fade re-priced to $1,374 (half the $91 bounce off the $1,329 low given back).
//   Fade arithmetic: live $1,419.50 - $1,328.51 low = $90.99 bounce;
//   half back = $1,419.50 - $45.50 = $1,374.00. Invalidation $1,400 unchanged:
//   24h low $1,401.61 bounced just above it, so the line held as support.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Dec 10, ETH pushes to $1,457, the 38.2% retrace of the $1,664\u2192$1,329 crash, as Deribit Dec 10 calls lead puts 15,774-11,647. " +
  "Dead below $1,400; the fade to $1,374 loses because it gives back half the $91 bounce on the priced FOMC hike.";

function countSentences(text) {
  // Split on ". " (period + space); "38.2%" has no period-space, so it is
  // not miscounted as a sentence boundary.
  return text
    .trim()
    .split(". ")
    .filter((s) => s.trim().length > 0).length;
}

function gate(text) {
  const problems = [];
  if (text.trim().length === 0) problems.push("empty/whitespace-only");
  if (text.length < 1 || text.length > 240)
    problems.push(`length ${text.length} outside 1-240`);
  if (countSentences(text) !== 2)
    problems.push(`sentences ${countSentences(text)} != 2`);
  for (const need of ["Dec 10", "ETH", "$1,457", "$1,400", "$1,374"]) {
    if (!text.includes(need)) problems.push(`missing ${need}`);
  }
  if (!text.includes("38.2%")) problems.push("missing 38.2% retrace anchor");
  if (!text.includes("15,774-11,647"))
    problems.push("missing Deribit flow anchor 15,774-11,647");
  if (!text.includes("FOMC")) problems.push("missing FOMC catalyst");
  return problems;
}

const problems = gate(ENTRY);
if (problems.length > 0) {
  console.error("gate FAILED:", problems.join("; "));
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read-back verification: what is on disk must be exactly the gated text.
const onDisk = readFileSync(outPath, "utf8");
if (onDisk !== ENTRY) {
  console.error("read-back MISMATCH");
  process.exit(1);
}

console.log(
  `wrote entry.txt: ${ENTRY.length} chars, ${Buffer.byteLength(ENTRY, "utf8")} bytes, ` +
    `${countSentences(ENTRY)} sentences, called price $1457, invalidation $1400, fade $1374`
);
