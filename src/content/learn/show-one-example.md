---
title: Show *one example* of the output you want
date: 2026-12-08
summary: Paste one example of the output you want, so the model can match its format, length and tone instead of guessing from a description.
format: tip
topics:
  - prompting
tools:
  - claude
  - chatgpt
  - gemini
level: beginner
checked: 2026-12-08
checkedWith: Anthropic, OpenAI and Google prompting guides, Dec 2026
sources:
  - title: Prompting best practices, "Use examples effectively" (Claude docs)
    url: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
  - title: Prompt design strategies, "Zero-shot vs few-shot prompts" (Google AI Studio docs)
    url: https://aistudio.google.com/docs/prompting-strategies
  - title: Prompt engineering, "Few-shot learning" (OpenAI API docs)
    url: https://developers.openai.com/api/docs/guides/prompt-engineering
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
---

"Short and friendly" means different things to different readers. An example shows the format, the length and the tone in one go. Anthropic's prompting guide calls examples one of the most reliable ways to steer Claude's format, tone and structure, and Google's Gemini guide recommends always including them. Anthropic suggests wrapping an example in `<example>` tags so the model can tell it apart from your instructions.

A weak prompt, for example:

```text
Write release notes for version 2.3. Keep them short and friendly.
```

A better one, for example:

```text
Write release notes for version 2.3 in the style of this example:

<example>
Fixed: the save button works again after you rename a file.
New: you can sort your list by date.
</example>

The changes in 2.3: (paste your list here)
```

One example is the quickest start. For a job you run often, give more: Anthropic suggests 3 to 5 for best results, and OpenAI's guide says to show a diverse range of inputs with the outputs you want.

Skip the single example when you want variety. With only one, the model can copy details you never meant as a pattern, such as its topic or its exact length. Give several examples that differ from each other, or describe what you want instead.
