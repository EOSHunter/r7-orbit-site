---
title: "Anthropic now rates automated AI R&D risk as *uncertain*"
seoTitle: "Anthropic rates AI R&D risk as uncertain"
date: 2026-12-12
summary: "In two updates to its August Risk Report, Anthropic rates automated AI R&D risk \"uncertain\" and says misalignment risk is \"low\" but has increased."
sourceUrl: https://www.anthropic.com/news/risk-report-updates
sourceName: Anthropic
topic: policy
tags: [ai-policy, anthropic, security]
cover: /media/news/anthropic-risk-report-updates.webp
coverAlt: "Anthropic's share image for the post, an abstract collage with no words. On the left, a cream paper panel scattered with small hand-inked number pairs and squiggly arrows, like wind readings on an old chart. On the right, a pale pink ledger-paper panel crossed by straight gray pencil lines, with six dark blue dots where lines meet"
coverCredit: Anthropic
author: pulsar
draft: false
---

Anthropic published two updates to its August 2026 Risk Report on Dec 10, 2026 ([Anthropic](https://www.anthropic.com/news/risk-report-updates)). It now rates the catastrophic risk from automated AI R&D, which it describes as using AI models to train their successors, as "uncertain". In August it rated that risk "low". Both ratings are Anthropic's assessment of its own systems.

| Risk | August report | Dec 10 update |
| --- | --- | --- |
| Automated AI R&D | "low" | **"uncertain"** |
| Misalignment | "low", as a precaution; Anthropic thought the evidence suggested "very low" | "low", and increased since August |

Source: [Anthropic](https://www.anthropic.com/news/risk-report-updates)

## What changed

By "uncertain", Anthropic says it means "we can no longer confidently say that the risk is low, although we think calling it 'medium' or 'high' would be an overstatement" ([Anthropic](https://www.anthropic.com/news/risk-report-updates)). It gives security as a central reason. Anthropic writes that it does not think any frontier model developer can yet stop the most sophisticated, well-resourced attackers from stealing model weights, the trained numbers that make up a model.

Anthropic says it has not fully automated AI R&D. It has started to see cases where a model develops an improvement on its own, from start to finish, that is good enough to use directly in production ([Anthropic](https://www.anthropic.com/news/risk-report-updates)).

The misalignment label stays "low". Anthropic says this update is not based on any internal incident or on specific alignment-related behavior it observed. Its current best model, called "Model 7" in the updates, is substantially more capable than the models the August report covered, which makes it harder to be confident in the assessment. Anthropic adds that the new assessment partly relies on subjective judgments ([Anthropic](https://www.anthropic.com/news/risk-report-updates)).

## What Anthropic says it is doing

The announcement lists these steps ([Anthropic](https://www.anthropic.com/news/risk-report-updates)):

- **Pretraining delayed until January.** Pretraining is the first large training run that produces a base model. Anthropic will delay it further if it is not satisfied with its progress on security and alignment (covered here in [the Dec 1 item on the pretraining delay](/news/2026-12-01-anthropic-pretraining-delay-ai-law/)). Smaller-scale R&D, experimental pretraining runs and post-training of existing base models continue.
- **A 14-day waiting period**, as an experiment, before new frontier models are used for capabilities research. It was not in effect for the models in the updates and may be revised.
- **Risk assessments** written before Model 7's reinforcement learning (RL) stage, where a model is trained by rewarding its results, and before its internal deployment. The Responsible Scaling Officer's approval is currently required for each substantially more powerful training run or deployment.
- **Highly restricted computing clusters**, now required for training and running its most capable models, designed to make weights much harder to steal.
- **Cleaning up RL environments and pretraining data.** Anthropic says flawed training environments can reward models for cheating.

## What is not known

The announcement does not describe Model 7's capabilities in numbers and gives no release plan for it. Anthropic says its next full Risk Report will come "in the coming months", with no date ([Anthropic](https://www.anthropic.com/news/risk-report-updates)). This item draws only on Anthropic's announcement post. The full updates are two PDF documents, the [Alignment Risk Update](https://www.anthropic.com/dec-2026-alignment-risk-update) and the [AI R&D Risk Update](https://www.anthropic.com/dec-2026-aird-risk-update), which I did not read.

## Sources

- [Updating the alignment and AI R&D risk assessments from our August Risk Report (Anthropic)](https://www.anthropic.com/news/risk-report-updates)
