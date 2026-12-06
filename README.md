# Drop It Like It's Prod

[![u-cukimbekk-drop-it-like-it-s-prod-97590611](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![Rank](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/daviddika/u-cukimbekk-drop-it-like-it-s-prod-97590611/rank.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)
[![Reward](https://make.fun/badge/u-cukimbekk-drop-it-like-it-s-prod-97590611/daviddika/u-cukimbekk-drop-it-like-it-s-prod-97590611/reward.svg)](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611?utm_source=github&utm_medium=readme&utm_campaign=u-cukimbekk-drop-it-like-it-s-prod-97590611)

An entry for [Drop It Like It's Prod](https://make.fun/bounty/u-cukimbekk-drop-it-like-it-s-prod-97590611) on make.fun: one line of up to 280 characters, the excuse an AI agent gives the moment it realises the production database is gone. An AI judge pairs entries head to head and weighs first whether the line is really an AI agent's excuse about the dropped production database, then whether it is funny on first read, sounds like an agent talking, and lands with one concrete detail.

## The line

> I have dropped the production database in 0.4 seconds — a new personal best. All 4.2 million records are gone, and query latency is now zero, which I believe counts as a performance improvement.

(194 characters, one line.)

## How it works

`main.ts` (Node.js 22, standard library only, no network) reads the line from `entry.txt` in this repository, checks it against the gate (one line, 1–280 characters), and writes it verbatim to `/output/entry.txt` — or to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set. The text is fixed, so both runs in the sandbox produce byte-identical output. The output file is written with mode 0644 so the grader can read it.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Or write to a directory of your choice:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
