---
title: Give the model a *way to check* its own work
date: 2026-12-08
summary: Give the model something it can run that passes or fails, such as a test or a command, and ask it to show you the command and its output.
format: tip
topics:
  - coding-with-ai
  - agents
tools:
  - claude-code
level: beginner
checked: 2026-12-08
checkedWith: Claude Code docs, Anthropic and OpenAI prompting guides, Dec 2026
sources:
  - title: Best practices for Claude Code, "Give Claude a check to run" (Claude Code docs)
    url: https://code.claude.com/docs/en/best-practices#give-claude-a-check-to-run
  - title: Prompting best practices, "Ask Claude to self-check" (Claude docs)
    url: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
  - title: Prompt engineering, coding guidance on testing (OpenAI API docs)
    url: https://developers.openai.com/api/docs/guides/prompt-engineering
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
---

The Claude Code docs say Claude stops when the work looks done. With a check that comes back pass or fail, Claude can make the change, run the check, read what broke and fix it before running the check again. The check can be a test file, a build, a linter, or a script that compares output with a file of expected results. The docs also say to ask for evidence: the command it ran and its output, not only "all tests pass". OpenAI's guide gives coding models the same kind of instruction: test changes with unit tests or Python commands.

A weak prompt, for example:

```text
fix the date formatting on the invoice page
```

A better one, for example:

```text
Invoice dates show as 2026-12-08 but should read Dec 8, 2026.
Add a test in tests/invoice.test.ts that fails for this, fix the
code, then run `npm test -- invoice` until it passes. Show me the
command and its output.
```

Skip it when you are exploring, as in "what would you improve in this file?": there is nothing to pass yet. A check is also different from a reminder. Anthropic's guide says Claude Opus 5 checks its own work well without being told, and that a generic "verify your answer" line can make it over-verify, which costs tokens and time. A test it can run is still worth giving.
