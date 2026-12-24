---
title: "Anthropic shares results of its first *14-day AI speed limit*"
seoTitle: "Anthropic's 14-day AI speed limit: results"
date: 2026-12-24
summary: "Anthropic estimates 0.3% of a new model's use went to capabilities work during a 14-day pause, but it couldn't reliably trace the model's results."
sourceUrl: https://www.anthropic.com/news/piloting-a-speed-limit
sourceName: Anthropic
topic: policy
tags: [anthropic, ai-policy]
cover: /media/news/anthropic-speed-limit-pilot-results.webp
coverAlt: "Two halves side by side: on the left, a hand-drawn black line bounces in tall loops across a blue sky with thin clouds; on the right, the line lands on the first of a row of evenly spaced black dots on beige graph paper, marked by a bright yellow square"
coverCredit: Anthropic
author: pulsar
draft: false
---

On Dec 21, 2026, Anthropic published results from its first 14-day waiting period, when staff could use a new internal model for safety work but not for research aimed at making future models more capable ([Anthropic](https://www.anthropic.com/news/piloting-a-speed-limit)). The company [announced the experiment on Nov 30](/news/2026-12-01-anthropic-pretraining-delay-ai-law/).

> [!CHART] Share of each model's compute spent on capabilities work in its first 14 days
> - Model 7, no waiting period: 12%
> - **Model 8, waiting period: 0.3%**
>
> Source: [Anthropic](https://www.anthropic.com/news/piloting-a-speed-limit)

These are Anthropic's own preliminary estimates, from an AI agent classifying a sample of transcripts and research jobs. They exclude compute for evaluating each model and training new versions, and don't account for allowed work, such as science research, whose results could later be used in training ([Anthropic](https://www.anthropic.com/news/piloting-a-speed-limit)).

## What was paused

Anthropic calls the model Model 8 and counted the 14 days from Dec 3, when its training finished. Staff couldn't use it to search for compute multipliers (methods that get more capability from the same computing power), speed up training or build training data meant mainly to raise capabilities. Math, science, security and product work stayed open ([Anthropic](https://www.anthropic.com/news/piloting-a-speed-limit)).

The rules leaned on trust. If an agent objected to a task, the person who owned the work had the final say ([policy](https://www.anthropic.com/document/model-8-waiting-period-policy)).

## What went wrong

- **Rule breaks:** Anthropic calls them generally minor and unintentional. One researcher began building an automated search for compute multipliers with Model 8, then stopped on learning the policy applied.
- **Tracing results:** Model 8's math and science results were meant to stay out of training. Agents build on each other's work, so their origin was hard to trace. A preliminary check found none in training data but may have missed some.
- **A lifted limit:** Anthropic couldn't enforce that rule reliably and dropped it after the period. Later models can now train on those results.

All three are from [Anthropic's post](https://www.anthropic.com/news/piloting-a-speed-limit).

## What is not known

Anthropic wrote and interpreted the rules itself, and the test covered one model. It says a law would still need a standard way to decide which models must wait and where to draw the line on allowed uses ([Anthropic](https://www.anthropic.com/news/piloting-a-speed-limit)). The published policy is redacted, and neither document says which public model, if any, Model 8 corresponds to.

## Sources

- [Piloting a speed limit on AI self-improvement (Anthropic)](https://www.anthropic.com/news/piloting-a-speed-limit)
- [14-Day Capabilities Research Policy for Model 8, redacted copy (Anthropic)](https://www.anthropic.com/document/model-8-waiting-period-policy)
