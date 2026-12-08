---
title: Say what to *do*, not only what to avoid
date: 2026-12-08
summary: 'Tell the model what you want instead of only what you don''t want: "write in plain paragraphs" rather than "don''t use markdown".'
format: tip
topics:
  - prompting
tools:
  - claude
  - claude-code
level: beginner
checked: 2026-12-08
checkedWith: Anthropic prompting docs and Claude Code docs, Dec 2026
sources:
  - title: Prompting best practices, "Control the format of responses" (Claude docs)
    url: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
  - title: Best practices for Claude Code, "What you can stop doing" (Claude Code docs)
    url: https://code.claude.com/docs/en/best-practices#what-you-can-stop-doing
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
---

A "don't" rules out one thing and leaves the model to pick what goes in its place. Anthropic's prompting guide lists "tell Claude what to do instead of what not to do" among the ways to steer the format of an answer. Its example swaps "Do not use markdown in your response" for "Your response should be composed of smoothly flowing prose paragraphs." The same section notes that the style of your prompt rubs off: less markdown in the prompt can mean less markdown in the answer.

A weak prompt, for example:

```text
Summarize this article. Don't make it too long, don't use jargon,
and don't use bullet points.
```

A better one, for example:

```text
Summarize this article in three short paragraphs for someone new to
the topic. Explain each technical term in plain words the first time
it appears.
```

Keep a "don't" for a hard limit, such as "don't change the public API", and add what to do instead. In Claude Code, the docs suggest a rule that can never bend belongs in a hook or a deny rule, which enforce it outside the prompt, not in more emphatic wording.
