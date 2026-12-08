---
title: Ask for the *plan* before the code
date: 2026-12-08
summary: Before a coding model changes your files, ask it to read the code and write a plan, then approve or correct the plan before any edit.
format: tip
topics:
  - coding-with-ai
  - prompting
tools:
  - claude-code
level: beginner
checked: 2026-12-08
checkedWith: Claude Code docs (common workflows, permission modes), Dec 2026
sources:
  - title: Plan before editing (Claude Code docs, Common workflows)
    url: https://code.claude.com/docs/en/common-workflows#plan-before-editing
  - title: Analyze before you edit with plan mode (Claude Code docs, Permission modes)
    url: https://code.claude.com/docs/en/permission-modes#analyze-before-you-edit-with-plan-mode
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
---

A plan is a short list you can read in a minute. If the model has misread the task, you catch it there, before it has edited anything you then have to undo.

Claude Code has a mode for this. In plan mode, the docs say, Claude reads files and proposes a plan but makes no edits until you approve it. Press `Shift+Tab` until the status bar shows `⏸ plan mode on`, put `/plan` in front of a single prompt, or start with `claude --permission-mode plan`. When the plan is ready you can approve it, or choose **No, keep planning** and say what to change. In a tool without a plan mode, ask for the plan in words.

A weak prompt, for example:

```text
add dark mode to the settings page
```

A better one, for example:

```text
I want dark mode on the settings page. Read the settings page and the
theme code first. Then list the files you would change and what you
would change in each, step by step. Wait for my OK before you edit
any file.
```

Skip it for a typo or a one-line change you can describe exactly: reading the plan would take longer than reading the change itself.
