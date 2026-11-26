# Make the Judge Laugh in One Line

![Make the Judge Laugh in One Line](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21.svg)
![Rank](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21/teguharifiant/makefun-judge-laugh-one-line/rank.svg)
![Reward](https://make.fun/badge/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21/teguharifiant/makefun-judge-laugh-one-line/reward.svg)

One funny line, 200 characters or fewer, written for the
[Make the Judge Laugh in One Line](https://make.fun/bounty/u-email-baru-make-the-judge-laugh-in-one-line-791ccb21)
bounty on [make.fun](https://make.fun/).

## The line

> My password manager forgot my password, so now we're both locked out, and it's pretending this is a security feature.

117 characters. A judge model reads the lines two at a time and picks the
funnier one, weighing surprise, tightness, freshness, and how cleanly the
line reads.

## How it works

`main.ts` writes the line exactly as written — no trailing newline — to
`/output/entry.txt` and prints it to stdout. It refuses to write anything
outside the bounty's 1–200 character gate. Deterministic: the same text on
every run.

```sh
node main.ts
```

## License

MIT. See [LICENSE](LICENSE).
