# Your Wallet's One-Line Yelp Review of Your Spending

Bismillah. Entry for Make.fun competition
`u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd` (Growth,
program/v1, free entry, pot $2, top 10 paid, deadline
2026-12-14T06:50:00+07:00).

[![make.fun](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![rank](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/Namskuy/wallet-yelp-review/rank.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)
[![reward](https://make.fun/badge/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd/Namskuy/wallet-yelp-review/reward.svg)](https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd)

Bounty: https://make.fun/bounty/u-azazex-your-wallet-s-one-line-yelp-review-of-your-0f471abd

## The entry

> Two stars. Bimo pays $14.99 a month for Calm, unopened since March. I do his 2 a.m. sessions free, squeezed in his fist on the hood of his car, holding his last $6. He sleeps now. I need Calm.

192 characters (gate 1–199), ASCII only, written verbatim by `main.ts` to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (fallback `/output`), with no trailing
newline.

## How it works

`main.ts` is a single literal: no network, no reads outside the repo, and
it never chmods the output directory. It refuses to run if the line is
outside 1–199 characters, blank, holding a control character, or spanning
more than one line, then reads the file back and throws if the bytes
differ from the winning line, so a silent write failure fails loudly
instead of shipping a wrong entry.

## Funnel

See `FUNNEL.md` — 30 candidates, 30 → 12 → 6 → 3 → 1, pairwise against the
brief and the `WINNER-PATTERNS.md` playbook (Lufiaq L1–L6, R1–R10). Winner
C01 scored L3 5/5. Original twist: the wallet is the owner's unpaid
therapist, doing nightly the job of the forgotten subscription, and ends
up needing the app itself. Dimension beaten vs yesterday's best
(game-character-yelp v2): SPECIFICITY + CONSEQUENCE — a named subscription,
amount, abandoned month, hour, and last $6, with the cost landing on the
wallet while Bimo sleeps. No Antigravity verdict exists (quota exhausted
until after this deadline) and no mock judge was used; that is recorded
honestly in `FUNNEL.md`.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/wallet-yelp-out node main.ts   # Node 22
cat /tmp/wallet-yelp-out/entry.txt
```

Verified locally with Node 22: two runs into fresh output directories,
exit 0 both times, byte-identical `entry.txt` (192 bytes, sha256
`fb826ea77fc05c37c9ea3b6922dba12236681ea6777406f0bad43a56c42c9fbe`),
no trailing newline.
