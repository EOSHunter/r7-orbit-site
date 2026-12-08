---
title: Start a *fresh session* when it goes off track
date: 2026-12-08
summary: After two corrections that didn't work, start a new session with one better prompt that includes what you learned, instead of correcting a third time.
format: tip
topics:
  - prompting
  - getting-started
tools:
  - claude-code
level: beginner
checked: 2026-12-08
checkedWith: Claude Code docs (best practices), Dec 2026
sources:
  - title: Best practices for Claude Code, "Steer the session" (Claude Code docs)
    url: https://code.claude.com/docs/en/best-practices#steer-the-session
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
---

The Claude Code docs explain that after two failed corrections, a third one mostly adds to a conversation that already holds two wrong attempts for Claude to keep re-reading. Their advice: run `/clear`, which starts the session over, and write one new prompt that folds in what you learned. In a chat app, the same move is a new chat that opens with that new prompt.

A third correction in the same session, for example:

```text
no, still wrong. I said the totals should include tax. try again
```

A fresh start after `/clear`, for example:

```text
Build the order summary in src/cart/summary.ts. Totals include tax
at the rate in config/tax.json. Earlier attempts added tax to each
line and again to the total, so it was counted twice: add it once,
to the subtotal. It is done when `npm test -- summary` passes.
```

The new prompt carries over the facts and the mistake to avoid, and leaves the failed attempts behind.

Skip it for a single small slip: a quick correction is faster, and `Esc` stops Claude mid-action without losing the work so far. If the history before the wrong turn is still useful, `/rewind` (or `Esc` twice on an empty prompt) rolls the code, the conversation or both back to an earlier prompt instead.
