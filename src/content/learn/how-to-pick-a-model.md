---
title: How to pick a model *for the job*
date: 2026-12-08
summary: Models trade speed, cost and capability against each other. The questions to ask, two ways to start, and how to test the choice on your own work.
format: basics
topics:
  - getting-started
tools:
  - claude
  - chatgpt
level: beginner
checked: 2026-12-08
checkedWith: Anthropic and OpenAI documentation, read Dec 8, 2026
sources:
  - title: Choosing the right model (Anthropic docs)
    url: https://platform.claude.com/docs/en/about-claude/models/choosing-a-model
  - title: Models overview (Anthropic docs)
    url: https://platform.claude.com/docs/en/models/overview
  - title: Model selection (OpenAI API docs)
    url: https://developers.openai.com/api/docs/guides/model-selection
  - title: Context windows (Anthropic docs)
    url: https://platform.claude.com/docs/en/build-with-claude/context-windows
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
---

Anthropic and OpenAI each offer several models at once, from fast and low-cost to more capable and slower. No single one is right for every job. The way to choose is to decide what the job needs, start with a sensible guess, and test it on your own work.

## The questions to ask

Anthropic's guide to choosing a model starts with capabilities, speed and cost. OpenAI's guide asks the same things in its own words: how quickly you need the result, how much quality matters, and how often the task runs. Two more come up in the docs.

| Question | Why it matters |
| --- | --- |
| What does the job need the model to do? | Anthropic's models page points its fastest model at jobs like classification and routing, and its guide points the capability-first start at complex reasoning and advanced coding |
| How fast must the answer come? | OpenAI's guide notes that a task you are waiting on may need a faster setting than one that runs overnight |
| How often will it run? | OpenAI's guide points out that a frequent automation adds up in cost faster than an occasional project |
| How much text must it read at once? | That is the context window. Sizes differ between models and apps, so check it against your longest input |
| Which tools must it use? | Web search, running code or reading files are tools the model is given, and each maker's docs say which models accept which tools |

Some models also have a setting for how hard they think. Anthropic calls it effort and says that tuning effort is often a better lever than switching models.

## Two ways to start

Anthropic's guide describes two starting points.

1. **Efficiency first.** Start with a faster, lower-cost model, test it thoroughly, and move up only where it falls short. The guide suggests this for prototypes, apps that must answer quickly, tight budgets and large volumes of simple tasks.
2. **Capability first.** Start with the most capable model for the task, get it working, then try lowering the effort setting or moving to a smaller model. The guide suggests this for complex reasoning, work where accuracy matters more than cost, and advanced coding or agent work.

Makers describe their own tiers in these terms. Anthropic's model table, for example, points to Claude Haiku 5.5 when you need the lowest latency and price, and to Claude Opus 5.5 for complex agentic coding. Those descriptions are the maker's; your own test is what settles it for your task.

## Test it on your own work

Both guides end in the same place: try the models on what you will really ask them.

- **Build a small test set.** Anthropic calls a good set of tests the most important step. Take real prompts and real material from your work, and write down what a good answer looks like for each.
- **Run the same inputs through each model.** OpenAI's guide says to keep the lightest setting that meets your quality bar.
- **Compare what matters.** Anthropic lists accuracy, overall quality and how each model handles the unusual cases. Then weigh what you saw against the cost.

For example, a test set for an assistant that sorts customer emails (made up for this page) could be ten real emails with the right label written next to each, including two that are hard to call.

> [!TIP]
> Keep your test set. OpenAI's guide suggests revisiting your settings whenever a new model comes out, and a saved set turns that into a quick rerun.

## In practice

- Write down the job in one sentence, then answer the five questions above before you open a model menu.
- If you are unsure, pick one starting point, efficiency first or capability first, and change only one thing at a time.
- Judge models by your own test results, not by a leaderboard or a launch post.
- Check the maker's model page for context size and which tools each model accepts; those details change with each release.
