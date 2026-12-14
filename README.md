# Waved Back Out of Shame

[![make.fun bounty](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![rank](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/fynix39/waved-back-out-of-shame/rank.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)
[![reward](https://make.fun/badge/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9/fynix39/waved-back-out-of-shame/reward.svg)](https://make.fun/bounty/u-silverqueen-the-funniest-one-line-excuse-for-being-c53012c9)

An entry for the make.fun bounty **"The Funniest One-Line Excuse for Being Late"**:
a single line of at most 140 characters that has to land as both funny and
believable.

## The line

> Sorry, running ten minutes late — I waved back at someone who wasn't waving at me and took the long way round out of shame.

123 characters, one line.

## Why it works

- **Instantly believable.** Everyone has waved back at a stranger who was
  waving at the person behind them. No traffic, no broken alarm clock, no
  dog eating anything — just a small, specific, humiliating moment that
  could genuinely happen on any walk to work.
- **The delay is earned, not claimed.** The excuse does not just say "I was
  embarrassed"; the embarrassment *causes* the lateness. Taking the long
  way round to avoid walking past the stranger again is exactly what a real
  person does, and it plausibly costs ten minutes.
- **Self-deprecating, not evasive.** It blames nobody else and asks for no
  sympathy beyond a laugh. The speaker is the punchline, which is why it
  reads as an apology rather than an alibi.
- **Tight structure.** Apology and delay up front, then the cringe, then the
  consequence — setup and payoff inside a single sentence, with nothing
  left to trim.

## Run

```sh
node main.ts
```

This writes the line, UTF-8 and with no trailing newline, to
`/output/entry.txt`. The program first checks the line against the bounty
gate (non-empty, at most 140 characters, single line) and fails loudly if
it ever falls outside it.

Node.js standard library only; no dependencies.
