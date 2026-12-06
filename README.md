# Last Slice, One Line

[![make.fun](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5)
[![rank](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/toirant/u-adzinsyariif-last-slice-one-line-12be72c5/rank.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5)
[![reward](https://make.fun/badge/u-adzinsyariif-last-slice-one-line-12be72c5/toirant/u-adzinsyariif-last-slice-one-line-12be72c5/reward.svg)](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5)

Entry for the make.fun bounty **Last Slice, One Line** ([bounty page](https://make.fun/bounty/u-adzinsyariif-last-slice-one-line-12be72c5)) — a single line in the voice of the last slice of pizza left in the box that nobody took.

## The entry

> Everyone fought over me, then nobody took me — so I won. It's 2am, the fridge light's my spotlight, and this box is my kingdom now.

131 characters. The twist: being the slice nobody wanted is how it survived dinner — the abandoned slice is the winner by forfeit, holding court under the 2am fridge light.

## How it works

`main.ts` (Node 22+) writes the line to `/output/entry.txt` and self-checks the gate before exiting: 1–140 UTF-8 characters, not only whitespace, a single line. Run it locally with `OUTPUT_DIR` pointed at a scratch directory:

```sh
OUTPUT_DIR=/tmp/lastslice-out node main.ts
cat /tmp/lastslice-out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
