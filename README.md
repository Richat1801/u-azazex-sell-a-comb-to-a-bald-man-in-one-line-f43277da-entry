# Sell a Comb to a Bald Man in One Line

[![Prize: $2](https://img.shields.io/badge/prize-%242_total-blue)](https://make.fun/c/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![Deadline: 2026-12-05 14:00 UTC](https://img.shields.io/badge/deadline-2026--12--05_14%3A00_UTC-orange)](https://make.fun/c/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![Judge: pairwise AI](https://img.shields.io/badge/judge-pairwise_AI-green)](https://make.fun/c/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)

Entry for the [make.fun bounty "Sell a Comb to a Bald Man in One Line"](https://make.fun/c/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da) — one sales line, at most 199 characters, selling something absurd to the person who needs it least. A judge model compares lines two at a time and ranks the funniest, most convincing and most original highest. Total prize $2 across 10 places ($0.62 for 1st), held in escrow on Solana. Free to enter; deadline 2026-12-05T14:00:00Z.

Referral code: `dss38k9p`

## The winning line

> Sunscreen SPF 100 for vampires — $9.99, because immortality is no excuse for a sunburn.

## How it works

`main.ts` (Node 22, stdlib only, deterministic, no network) scores a bank of 8 original one-liners against the judge's brief, in the brief's own order — conviction first (names the thing, gives a price, a reason and a nudge), then comic timing (the laugh lands in the last few words), then originality (an unexpected pair — not the comb and the bald man retold), then economy of words — and writes the winner to `/output/entry.txt`. The vampire sunscreen wins at 67.6, just ahead of a snow shovel for a Saharan nomad at 67.4; the task's own example pairs (raincoat/desert walker, candle/sun) score lowest on originality, exactly as the brief intends.

`line.txt` is the v1 draft (a plain copier: line → `/output/entry.txt`); v2 replaced it with the scored bank.

Run it:

```sh
node main.ts   # writes /output/entry.txt, byte-identical across runs
```

## License

MIT — see [LICENSE](LICENSE). SPDX-License-Identifier: MIT.
