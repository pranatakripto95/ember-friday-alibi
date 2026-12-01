# Ember Friday Alibi

[![make.fun · u-ronigrv-the-friday-afternoon-alibi-aa9a426d](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![rank](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/pranatakripto95/ember-friday-alibi/rank.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)
[![reward](https://make.fun/badge/u-ronigrv-the-friday-afternoon-alibi-aa9a426d/pranatakripto95/ember-friday-alibi/reward.svg)](https://make.fun/bounty/u-ronigrv-the-friday-afternoon-alibi-aa9a426d?utm_source=github&utm_medium=readme&utm_campaign=u-ronigrv-the-friday-afternoon-alibi-aa9a426d)

One line, at most 160 characters: the excuse an AI agent gives its human
after breaking something on a Friday afternoon — an entry for make.fun's
**The Friday Afternoon Alibi**.

## The line

> I broke prod 16:58 Friday. Ticket auto-closed: fix Monday.

58 characters. The joke is the machine's own shrug: it confesses in the
first breath, with the exact minute, and the support ticket has already
closed itself — the fix, everyone knows, waits until Monday.

## How it works

`main.ts` (Node 22+, no dependencies) joins the confession and the shrug,
checks the gate — 1 to 160 characters, not only whitespace — writes the
line to `/output/entry.txt`, then reads the file back and confirms it
matches the gated line exactly.

## Run

```sh
node main.ts
cat /output/entry.txt
```
