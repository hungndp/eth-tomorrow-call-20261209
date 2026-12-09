// ETH Tomorrow — Dec 10 price call, v3 re-price (2026-12-09 ~17:16 Bangkok).
// Deterministic: no network and no clock reads at runtime. The entry text is
// a fixed string built from fresh data fetched this session; the gate below
// verifies it before anything is written.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Anchors behind the fixed string (recomputed from fresh data this session):
//   retrace: $1,328.51 + 0.382 x ($1,663.67 - $1,328.51) = $1,456.54 -> $1,457
//   flow:    Deribit 10DEC26 call OI 15,798 vs put OI 11,662 (calls lead)
//   fade:    live $1,439.42 - low $1,328.51 = $110.91 bounce; half back = $1,384
//   shelf:   live back above the Dec 7 close $1,431.28 (v2 sat below it)
//   invalid: below $1,400, under the Dec 5 close $1,412.19 — bounce is dead
const ENTRY =
  "Dec 10, ETH pushes to $1,457, the 38.2% retrace of the $1,664→$1,329 crash, as Deribit Dec 10 calls lead puts 15,798-11,662. " +
  "Dead below $1,400; the fade to $1,384 loses because it gives back half the $111 bounce on the priced FOMC hike.";

function countSentences(text: string): number {
  // Split on period+space so "38.2%" is not mistaken for a sentence break.
  return text.split(". ").length;
}

function gateFail(reason: string): never {
  throw new Error(`entry gate failed: ${reason}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = ENTRY.trim();

if (text.length === 0) gateFail("entry is empty");
if (text.length > 240) gateFail(`entry too long: ${text.length} chars`);
if (!text.endsWith(".")) gateFail("entry must end with a period");
if (text.includes("  ")) gateFail("entry contains a double space");
if (countSentences(text) !== 2) {
  gateFail(`expected exactly 2 sentences, got ${countSentences(text)}`);
}

const REQUIRED_FRAGMENTS = [
  "Dec 10",
  "ETH",
  "$1,457", // called price: 38.2% retrace of the $1,664→$1,329 crash
  "$1,400", // invalidation: below the Dec 5 close $1,412.19
  "$1,384", // fade alternative, priced and rejected
  "15,798-11,662", // Deribit Dec 10 flow anchor (calls lead puts)
  "38.2%", // retrace anchor
  "FOMC", // catalyst: Dec 9 decision, 25bp hike fully priced
];
for (const fragment of REQUIRED_FRAGMENTS) {
  if (!text.includes(fragment)) gateFail(`missing required fragment: ${fragment}`);
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, text, "utf8");

const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== text) gateFail("read-back mismatch");
const byteCount = Buffer.byteLength(roundTrip, "utf8");
console.log(
  `wrote entry.txt: ${text.length} chars, ${byteCount} bytes, ${countSentences(text)} sentences, called price $1457, invalidation $1400, fade $1384`,
);
