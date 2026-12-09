// ETH Tomorrow: Sharpest Price Call Wins — entry program.
//
// Writes one two-sentence ETH call for Dec 10, 2026 to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output).
// Deterministic: no network, no clock, no randomness at runtime.
//
// Grounding (fetched live at build time, 2026-12-09 ~00:40 UTC / 07:40 Bangkok):
//   Live ETH $1,432.86 (CoinGecko), 24h -0.83%, 24h vol $10.44B.
//   Daily closes: Dec 1 $1,663.67, Dec 2 $1,661.87, Dec 3 $1,645.41,
//   Dec 4 $1,614.50, Dec 5 $1,412.19, Dec 6 $1,328.51 (low),
//   Dec 7 $1,431.28, Dec 8 $1,443.47.
//   Crash leg $1,663.67 -> $1,328.51 = $335.16.
//   38.2% retrace: $1,328.51 + 0.382 x $335.16 = $1,456.54 -> call $1,457.
//   Bounce off the low: $1,328.51 -> $1,443.47 = +$114.96 (+8.65%);
//   live price holds just above the Dec 7 close shelf at $1,431.28.
//   Fade alternative: live $1,432.86 - 0.5 x $114.96 = $1,375.38 -> $1,375.
//   Invalidation $1,400 sits below the Dec 5 close ($1,412.19): under it the
//   bounce has given back everything and re-entered the crash zone.
//   Flow: Deribit 10DEC26 options call OI 14,210 vs put OI 10,705 (call-heavy
//   into tomorrow's expiry); OKX ETH-USDT-SWAP funding +0.000033 per 8h
//   (settled +0.000039) — near zero, no crowded longs to unwind.
//   Catalyst: FOMC decision Wed Dec 9, 2pm ET (19:00 UTC) — 25bp hike to
//   4.00-4.25% fully priced (CME FedWatch ~95%, all 93 Reuters economists);
//   the decision lands just before Dec 10 trading, so no new seller arrives
//   into tomorrow. Remaining surprise is the dot plot.
//   Crash-day check: Dec 5-6 fell -20% peak to trough; Dec 7 already bounced
//   +7.8% off the low and Dec 8 added +0.9% — fading now would chase the
//   crash three days late. The next-day pattern after a violent down move is
//   retrace, not continuation.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Dec 10, ETH pushes to $1,457, the 38.2% retrace of the $1,664\u2192$1,329 crash, " +
  "as Deribit Dec 10 calls lead puts 14,210-10,705. " +
  "Dead below $1,400; the fade to $1,375 loses because it gives back half the " +
  "$115 bounce on the priced FOMC hike.";

const CALLED_PRICE = "$1,457";
const INVALIDATION = "$1,400";
const FADE_PRICE = "$1,375";

// Counts sentences by period-space boundaries, so the decimal point in
// "38.2%" is not mistaken for a sentence break.
function countSentences(text: string): number {
  return text.split(". ").length;
}

function fail(message: string): never {
  throw new Error(`gate failed: ${message}`);
}

function main(): void {
  const text = CALL;
  const chars = [...text].length;
  if (text.trim().length === 0) fail("entry is only whitespace");
  if (chars < 1 || chars > 240) fail(`entry is ${chars} chars, gate is 1-240`);
  const sentences = countSentences(text);
  if (sentences !== 2) fail(`entry has ${sentences} sentences, gate is 1-2`);
  if (!text.includes(CALLED_PRICE)) fail(`called price ${CALLED_PRICE} missing`);
  if (!text.includes(INVALIDATION)) fail(`invalidation ${INVALIDATION} missing`);
  if (!text.includes(FADE_PRICE)) fail(`fade price ${FADE_PRICE} missing`);
  if (!text.includes("Dec 10")) fail("call date Dec 10 missing");
  if (!text.includes("ETH")) fail("asset ETH missing");
  if (!text.includes("Deribit")) fail("flow anchor Deribit missing");
  if (!text.includes("14,210-10,705")) fail("Deribit call/put OI missing");
  if (!text.includes("FOMC")) fail("catalyst FOMC missing");
  if (!text.includes("38.2%")) fail("retrace anchor 38.2% missing");

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");

  const back = readFileSync(outPath, "utf8");
  if (back !== text) fail("read-back differs from written entry");
  const bytes = Buffer.byteLength(text, "utf8");
  console.log(
    `wrote entry.txt: ${chars} chars, ${bytes} bytes, ${sentences} sentences, ` +
      `called price $1457, invalidation $1400`,
  );
}

main();
