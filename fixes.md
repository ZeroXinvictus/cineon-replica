# Fixes + positioning

Run: 2026-11-26
Sample: 10 reviews from 2 sources (Google Play, App Store RSS).
Small sample: under 30 reviews supports a direction, not a ranking.

## What they hate (ranked by score)

| # | problem | reviews | sources | evidence |
| --- | --- | --- | --- | --- |
| 1 | Ad interruptions mid-work | 4/10 | 2 | "THE ADS ARE MAKING ME GO INSANE" (1★, google-play) |
| 2 | Crashes, glitches, KFC | 4/10 | 2 | "the app keeps crashing on me ALLL the time" (1★, google-play) |

## What is missing

Nothing in the 10 reviews is a feature request — all complaints are about
reliability and monetisation friction.

## What is unsolved

No "not built for X" gaps surfaced. The product is a tool, not a vertical.

## Fix plan (top items, cheapest first)

| # | fix | size | skill | evidence |
| --- | --- | --- | --- | --- |
| 1 | Ship ad-free by default. No ads, no watermark on free tier. | S | already in architecture | theme 1, 4 reviews, 2 sources |
| 2 | Stability: no OOM on import, graceful codec fallback, memory cap on preview | M | replica-build (S02, S03) | theme 2, 4 reviews, 2 sources |
| 3 | Pro tier = no ads + premium effects, one-click cancel (no dark patterns) | L | replica-launch + deploy | "ad-free option costs money, which I can't afford" |

## New rows in features.csv

None. All fixes are already in the feature matrix (ad-free, stability,
one-click cancel). No new `original=no` rows needed.

## Positioning

**Recommended:**

For mobile video editors who are tired of ads interrupting their work and
crashes eating their project, **this app** ships ad-free by default and is
built for stability first — no watermark on the free tier, no mid-edit
interruption.

Evidence: 4/10 reviews (40%) across 2 sources (Google Play, App Store RSS)
complain about ads; 4/10 (40%) complain about crashes.

Alternatives:
- "For motion designers who want After Effects on their phone, this app
  gives you the same power without the desktop." (no evidence in the 10
  reviews, weak)
- "For casual editors who found the original too complex, this app is
  simpler." (no evidence, weak)
