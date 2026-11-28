# news-image-20261127

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/naylafeb/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/naylafeb/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A single newspaper-style image summing up the world's news of Friday, 27 November 2026 — 46 verified stories across 12 regions, led by the drone attack that killed two Italians in Kuwait.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `entry.png` to the output directory and verifies the copy
with a size and SHA-256 self-check. `stories.md` lists every story with its
source and date so the image is auditable.

---

<sub>Entered on [make.fun](https://make.fun/bounty/news-image-20261127)</sub>
