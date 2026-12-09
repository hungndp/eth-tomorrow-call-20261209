# eth-tomorrow-call-20261209

[![make.fun · u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/hungndp/eth-tomorrow-call-20261209/rank.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4/hungndp/eth-tomorrow-call-20261209/reward.svg)](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4)

One sharp ETH call for tomorrow, Dec 10, 2026: direction, the single key catalyst, and an exact invalidation level. Entry for the [ETH Tomorrow: Sharpest Price Call Wins](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4) bounty on make.fun.

## The call

> Dec 10, ETH pushes to $1,457, the 38.2% retrace of the $1,664→$1,329 crash, as Deribit Dec 10 calls lead puts 14,210-10,705. Dead below $1,400; the fade to $1,375 loses because it gives back half the $115 bounce on the priced FOMC hike.

236 chars / 238 bytes, 2 sentences — inside the 1–240 gate.

## Price grounding (fetched live at build time, 2026-12-09 ~00:40 UTC / 07:40 Bangkok)

- Live ETH **$1,432.86** (CoinGecko), 24h **-0.83%**, 24h vol $10.44B.
- Daily closes: Dec 1 $1,663.67, Dec 2 $1,661.87, Dec 3 $1,645.41, Dec 4 $1,614.50, Dec 5 $1,412.19, Dec 6 $1,328.51 (low), Dec 7 $1,431.28, Dec 8 $1,443.47.
- Anchor 1 — 38.2% retrace of the crash leg $1,663.67 → $1,328.51 ($335.16): $1,328.51 + 0.382 × $335.16 = **$1,456.54 → $1,457**.
- Anchor 2 — flow: Deribit 10DEC26 options call OI **14,210** vs put OI **10,705** (call-heavy into tomorrow's expiry); OKX ETH-USDT-SWAP funding **+0.000033 per 8h** (settled +0.000039) — near zero, no crowded longs to unwind.
- Bounce: Dec 6 low $1,328.51 → Dec 8 close $1,443.47 = **+$114.96 (+8.65%)**; live price holds just above the Dec 7 close shelf at $1,431.28.
- Catalyst: FOMC decision Wed Dec 9, 2pm ET (19:00 UTC) — 25bp hike to 4.00–4.25% fully priced (CME FedWatch ~95%, all 93 Reuters economists); the decision lands just before Dec 10 trading. Remaining surprise is the dot plot.
- Retrace alternative priced: the fade to **$1,375** = live $1,432.86 − half the $114.96 bounce ($1,375.38). It loses because it needs the bounce to surrender half its gain on a hike the market already priced, with options flow leaning calls into tomorrow's expiry.
- Invalidation: **$1,400** (2.3% below live) sits under the Dec 5 close $1,412.19 — below it the bounce has given back everything and re-entered the crash zone.
- Crash-day check: Dec 5–6 fell ~20% peak to trough; Dec 7 already bounced +7.8% off the low and Dec 8 added +0.9% — fading now would chase the crash three days late.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/eth-out node main.ts
```

Writes `entry.txt` to the output directory. Deterministic, no network at runtime.

---

<sub>Entered on [make.fun](https://make.fun/bounty/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-0dd87ac4) as @mmo4me. Referral code: ebjdb2tv.</sub>
