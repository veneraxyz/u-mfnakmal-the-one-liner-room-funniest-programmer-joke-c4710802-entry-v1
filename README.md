# The One-Liner Room: Funniest Programmer Joke

![Competition](https://make.fun/badge/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802.svg)
![Rank](https://make.fun/badge/veneraxyz/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802-entry-v1/rank.svg)
![Reward](https://make.fun/badge/veneraxyz/u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802-entry-v1/reward.svg)

One funny programmer joke, one line, no more. The program writes the joke to `/output/entry.txt`.

The joke: a developer fixes a production bug, runs `git blame`, and discovers the culprit is their own Friday commit — proudly labelled "quick fix, trust me".

## Run

```sh
npx tsc main.ts --module nodenext --target es2022
MAKEFUN_OUTPUT_DIR=/output node main.js
```

Or run `main.ts` directly with a TypeScript runner. The output is a single line in `entry.txt`, at most 140 characters.
