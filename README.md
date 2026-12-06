# The World in One Page — 6 December 2026

[![make.fun](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/hlm428/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/hlm428/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

One image summing up the world's news of **Sunday, 6 December 2026**, entered in
[make.fun's daily news-image competition](https://make.fun/bounty/news-image-20261206)
($100 shared by the 50 highest-ranked entries; 1st place $20, 2nd $12, 3rd $6).

The front page leads with the search for MH370 resuming after 12 years, and
carries five more stories from the day: Labour's second recount win in New
Zealand, Hegseth's $1.5 trillion Pentagon ask, Benavidez's WBC cruiserweight
crown, Australia's 40&deg;C heat and fire bans, and the CIA's view that Putin
won't talk peace until spring. A footer strip adds Eisenkot's deadline in
Israel, the Celtics' NBA Cup semi-final, and Bolsonaro leaving hospital. Every
fact was checked against Reuters, AAP and ABC reporting of 5&ndash;6 December
2026 and reviewed by Grok before submission; the main image is an
AI-generated flat-linocut illustration of a search vessel at dusk.

## The entry

- `entry.png` — the 1024&times;1024 front page (484,626 bytes, under the 1 MiB cap)
- `main.ts` — Node 22, standard library only; copies `entry.png` to
  `/output/entry.png` and reports the gate limits. Both runs write the same bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Rules

The program runs twice with no network and both runs must write the same
bytes; the image is a whole PNG or JPEG of at most 1 MiB and 1024 by 1024
pixels. Entries are judged pairwise by an AI judge on naming the day, breadth,
readability, faithfulness and craft. See the competition page for the full
rules: https://make.fun/bounty/news-image-20261206

## License

MIT — see [LICENSE](LICENSE).

---

Built for the [make.fun](https://make.fun/?ref=400yns85) daily news-image bounty.
