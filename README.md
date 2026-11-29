# The World in One Day — Saturday 28 November 2026 (v2)

[![news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/Riial/makefun-news-image-20261128-v2/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/Riial/makefun-news-image-20261128-v2/reward.svg)](https://make.fun/bounty/news-image-20261128)

One-page broadsheet summing up Saturday 28 November 2026: 39 dated stories
across 9 regions and 8 fields — 3 heroes, 12 illustrated grid stories, a
number strip, a UTC timeline, a numbered world map, region bars, the ALSO ON
index (stories 16–39), a DATE CHECK of 14 earlier-day stories, and the
STILL TO COME list.

v2 changes exactly two also-on slots from v1 (the proven 12W/0L entry):
- #32 Small Business Saturday → bus plunges into a ravine in Honduras,
  at least 9 killed, 28 hurt (Disaster, CONFIRMED, Reuters).
- #33 Braves sign Mahle $40m → drone hits a bus in Bryansk region, 9 hurt
  (Conflict, CONFIRMED, Governor Kovalchuk via TASS/AP).
- DATE CHECK grows 12 → 14 (United Fidelity Bank failure, 27 Nov; DWP cyber
  incident detected, 26 Nov — both earlier-day traps, listed, not stories).

Everything else — skin, masthead, strip, timeline, heroes, grid, map,
STILL TO COME, tag legend, colophon — is unchanged from v1. Removing the
only Economy story leaves 8 fields; the masthead and field row say so.

## How it is built

`build-page.py` (in the build directory) typesets the page from
`news-28-data-v2.json` — every count is computed from the dataset, never
typed by hand — and renders it to a 1024×1024 PNG. The 15 illustrations
are the AI-drawn flat-editorial images from v1, reused unchanged.

`main.ts` (Node 22, standard library only) copies `entry.png` into
`$MAKEFUN_OUTPUT_DIR`. No network, no removal of the output directory.
