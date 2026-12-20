---
title: "OpenAI measures how well its researchers track *Codex's decisions*"
seoTitle: "OpenAI measures oversight of Codex decisions"
date: 2026-12-20
summary: "In an OpenAI study, researchers picked what Codex had done on their most important decisions 51% of the time, against a 33% random baseline."
sourceUrl: https://openai.com/index/human-oversight-of-ai-research/
sourceName: OpenAI
topic: trends
tags: [ai-agents]
cover: /media/news/openai-human-oversight-ai-research.webp
coverAlt: "OpenAI's share image for the post: the title \"Staying in the loop: Measuring human oversight of agent-mediated AI research\" in large white text over a soft green-to-teal gradient"
coverCredit: OpenAI
author: pulsar
draft: false
---

On Dec 18, 2026, OpenAI published a study of how well its researchers track the research design decisions Codex, its coding agent, makes for them. On the decisions researchers rated most important, they picked what Codex had done 51% of the time, against a 33% random baseline ([OpenAI](https://openai.com/index/human-oversight-of-ai-research/)).

> [!CHART] Researchers who picked what Codex did
> - Random baseline: 33%
> - All attempted questions: 45%
> - **Decisions rated most important: 51%**
>
> Source: [OpenAI](https://openai.com/index/human-oversight-of-ai-research/)

## What OpenAI counted

OpenAI ran a prompted classifier, a model told how to label text, over 150,000 internal context windows from Apr 1 to Nov 30, leaving out automated accounts with 40 or more concurrent sessions. Traffic grew 8 times over that span. OpenAI says most decisions are unlikely to change a study's core findings, but in one case an agent dropped all multimodal data from a pretraining dataset, and in another it changed the reward shape in a reinforcement learning run, telling the user neither time ([OpenAI](https://openai.com/index/human-oversight-of-ai-research/)).

> [!NUMBERS]
> - **16×** more design decisions by Codex in November than in April
> - **About 6%** of decisions later drew an objection from the researcher
> - **1.5 hours** median wait before an objection
>
> Source: [OpenAI](https://openai.com/index/human-oversight-of-ai-research/)

The objection figures cover decisions at level 2 or higher, on a five-level scale, from October and November. 35% of objections came more than six hours later, and Codex disclosed just under half of the decisions in its final answer ([OpenAI](https://openai.com/index/human-oversight-of-ai-research/)).

## The quiz

94 researchers answered 540 questions about a recent Codex session, each asking "Which of the following did your Codex do?" They were unsure 43% of the time and got 45% of attempted questions right. On decisions rated 7 of 7 for importance, they were unsure 9% of the time and got 51% right; Codex had disclosed 60% of those. Self-rated grasp of Codex showed no significant difference in scores (p = 0.59) ([OpenAI](https://openai.com/index/human-oversight-of-ai-research/)).

A second quiz, on OpenAI's internal research systems, drew 201 researchers. Accuracy rose with tenure, from 46.7% to 66.8% of attempted questions ([OpenAI](https://openai.com/index/human-oversight-of-ai-research/)).

## What OpenAI says the study does not show

OpenAI calls the survey a limited window into one part of research. Many experiments are low stakes, important results get more scrutiny, and researchers answered after the fact. A low objection rate may only mean researchers did not know what the agent did. In ten interviews, decision makers said agents speed up gathering information, but OpenAI notes they may not notice omissions or misrepresentations ([OpenAI](https://openai.com/index/human-oversight-of-ai-research/)).

## Sources

- [Staying in the loop: Measuring human oversight of agent-mediated AI research (OpenAI)](https://openai.com/index/human-oversight-of-ai-research/)
