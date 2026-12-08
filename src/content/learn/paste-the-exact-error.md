---
title: Paste the *exact error*, not a description of it
date: 2026-12-08
summary: When something breaks, paste the full error message and the command that caused it, instead of describing the error in your own words.
format: tip
topics:
  - coding-with-ai
  - prompting
tools:
  - claude-code
level: beginner
checked: 2026-12-08
checkedWith: Claude Code docs (best practices, common workflows), Dec 2026
sources:
  - title: Best practices for Claude Code, "Write a specific prompt" (Claude Code docs)
    url: https://code.claude.com/docs/en/best-practices#write-a-specific-prompt
  - title: Fix bugs efficiently (Claude Code docs, Common workflows)
    url: https://code.claude.com/docs/en/common-workflows#fix-bugs-efficiently
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
---

An error message usually names the file, the line and what went wrong. A description like "it crashes on start" drops all three, so the model has to guess. The Claude Code docs put it plainly: if you already have what Claude needs, hand it over instead of describing it. That can be pasted text, a screenshot of the error, or a log piped in from your shell, as in `cat error.log | claude -p "what's going on here"`. The docs' recipe for fixing bugs adds: give the command that reproduces the problem and say whether the error happens every time or only sometimes.

A weak prompt, for example:

```text
my tests are failing, something about a missing module. can you fix it?
```

A better one, for example:

```text
`npm test` fails every time with this error:

Error: Cannot find module './utils/format'
Require stack:
- /app/src/report.js

It started after I moved format.js into src/helpers/. Find the cause
and fix it.
```

Before you paste, read the output for secrets: logs can carry API keys, tokens or passwords, so delete those first. For a log thousands of lines long, paste the first error and the lines around it, or point the model at the log file.
