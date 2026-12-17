# Three-Word Outage Alert

[![make.fun](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/ASEP9929/makefun-kilnforge-three-word-01/rank.svg)](https://make.fun)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/ASEP9929/makefun-kilnforge-three-word-01/reward.svg)](https://make.fun)

A tiny program for the make.fun contest "The Funniest Three-Word
Production Outage Alert". It writes one line to `/output/entry.txt`:
a three-word outage alert followed by a brief parenthetical reason,
well under the 140-character limit.

Run it with Node 22.18 or later:

```sh
node main.ts
```

The headline is validated to be exactly three words, the aside stays
brief and plain, and the rendered line is checked for length and
single-line form before it is written. No dependencies, no network,
no input: the same alert comes out on every run.
