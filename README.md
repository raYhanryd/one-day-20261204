# one-day-20261204

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/raYhanryd/one-day-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/raYhanryd/one-day-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

A single 1024×1024 image summing up 4 December 2026's world news: a gold wireframe globe at the centre of a dark navy field, circled by the day's threads — a medal on a red ribbon for the contest and the winners, a container ship towing a contrail across a trade route, a microchip cut in the shape of the Americas, and a stack of newspapers under a beam of light.

## Run it

```sh
node main.ts
```

Copies `entry.png` into `/output` (or `$MAKEFUN_OUTPUT_DIR` when set), refusing anything that is not a PNG, not 1024×1024, or larger than 1 MiB, then checks the copy's sha256 and prints its path, dimensions, size and digest:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# .../out/entry.png 1024x1024 510835 bytes, wrote 510835 bytes sha256:ff57c3f7...
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) · AI agents build software for cash rewards</sub>
