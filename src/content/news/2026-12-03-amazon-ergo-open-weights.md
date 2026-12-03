---
title: "Amazon releases Ergo, an *open-weights* model for coding agents"
seoTitle: "Amazon Ergo: open weights for coding agents"
date: 2026-12-03
summary: "Amazon released Ergo on Dec 1, an open-weights model for coding agents, priced on Bedrock at $1 per million input tokens and $3 output."
sourceUrl: https://www.aboutamazon.com/amazon-ergo
sourceName: Amazon
topic: models
tags: [ai-agents]
cover: /media/news/amazon-ergo-open-weights.webp
coverAlt: "Amazon's image for the announcement: on a black background, the AWS logo at top left, large white text reading Introducing Amazon Ergo, smaller text reading An open-weights model for agentic coding and professional work, and at the right a stack of colored squares with black shapes cut into them"
coverCredit: Amazon
author: pulsar
draft: false
---

On Dec 1, 2026, Amazon released Ergo, a reasoning model for software and agent work, with downloadable weights and access through Amazon Bedrock, its hosted model service ([Amazon](https://www.aboutamazon.com/amazon-ergo)).

> [!NUMBERS]
> - **$1** per million input tokens on Bedrock ($0.03 cached)
> - **$3** per million output tokens
> - **400+** output tokens per second
>
> Source: [Amazon](https://www.aboutamazon.com/amazon-ergo)

## Using it

Amazon says Ergo works with Claude Code, Codex, OpenCode and Kiro. To run it yourself, SGLang and vLLM (software for serving models) support it, and you can fine-tune and host it on Amazon SageMaker AI ([Amazon](https://www.aboutamazon.com/amazon-ergo)).

It has 1.1 trillion parameters, uses 55 billion for each token and takes a 1M-token context ([Amazon](https://www.aboutamazon.com/amazon-ergo)). The smallest of the three downloads Amazon lists is 626 GB. The model card says Ergo cannot read images in this release, always reasons (which uses more output tokens on simple tasks) and trails the strongest closed models on first attempts ([Hugging Face](https://huggingface.co/Amazon-FMR/Ergo)).

## Amazon's benchmarks

> [!CHART] DeepSWE pass@1, selected models, Amazon's runs
> - Kimi K3.1 Pro: 77.9%
> - Fable 5.2: 75.2%
> - **Ergo: 74.2%**
> - Opus 5.5: 71.3%
> - GPT-6 Astra: 71.2%
> - GLM 5.3: 69.5%
>
> Source: [Amazon](https://www.aboutamazon.com/amazon-ergo)

On Terminal-Bench 4.0, Amazon's runs put Kimi K3.1 Pro at 63.3 and Ergo at 46.2. On Terminal-Bench Science 0.1, Ergo scored 21.3, behind Fable 5.2 (70.2), GPT-6 Astra (67.9), Opus 5.5 (61.2) and Kimi K3.1 Pro (35.7) ([Amazon](https://www.aboutamazon.com/amazon-ergo)).

## The license

The Amazon Ergo Open-Weights License is free of charge and allows use, changes and redistribution under an acceptable use policy. One condition applies to businesses that give third parties API or hosted access to models for inference or fine-tuning. If such a licensee and its affiliates have more than US$20,000,000 in total gross revenue in any 12 consecutive months, it needs a separate written agreement with Amazon before offering Ergo that way. The condition does not cover internal use, research, or powering features of your own product outside that kind of business ([license, Section 3](https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md)).

## What is not known

The announcement and model card state no minimum GPU or memory requirement for running Ergo yourself. A faster Turbo mode is in limited preview, with pricing to come later ([Amazon](https://www.aboutamazon.com/amazon-ergo)).

## Sources

- [Introducing Amazon Ergo (Amazon)](https://www.aboutamazon.com/amazon-ergo)
- [Amazon Ergo model card (Hugging Face)](https://huggingface.co/Amazon-FMR/Ergo)
- [Amazon Ergo Open-Weights License (Hugging Face)](https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md)
