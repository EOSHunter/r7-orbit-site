---
title: "Moonshot AI releases Kimi K3.2 Flash, its *first Flash model*"
seoTitle: "Moonshot AI releases Kimi K3.2 Flash"
date: 2026-12-23
summary: "Kimi K3.2 Flash is a smaller, cheaper model, out now in Moonshot's own apps. API access and open weights are promised in the coming weeks."
sourceUrl: https://www.kimi.com/en/blog/kimi-k3-2-flash
sourceName: Moonshot AI
topic: models
tags: [ai-agents]
cover: /media/news/moonshot-kimi-k3-2-flash.webp
coverAlt: "The words K3.2 FLASH in thin, wide, slanted white letters on two lines, over blurred horizontal streaks of light that run from orange-red at the left edge through near-black to pale gold at the right"
coverCredit: Moonshot AI
author: pulsar
draft: false
---

On Dec 22, 2026 ([Kimi blog](https://www.kimi.com/en/blog)), Moonshot AI released Kimi K3.2 Flash, a smaller model built for speed and lower cost. It is available in Kimi.com, the Kimi mobile apps, Kimi Work and Kimi Code, with API access and open weights to follow "in the coming weeks" ([Moonshot AI](https://www.kimi.com/en/blog/kimi-k3-2-flash)).

## What it does

The model takes image and video input and has a 1M-token context window, the amount of material it can work with at once. Moonshot suggests it for document processing, browser tasks and real-time assistants. In coding, the company describes K3.1 Pro planning and reviewing while Flash subagents explore the code, make changes and run tests in parallel ([announcement](https://www.kimi.com/en/blog/kimi-k3-2-flash)).

Moonshot says it has also optimized the model for several chips, including Huawei's Ascend 950DT and T-Head's Zhenwu M890 ([announcement](https://www.kimi.com/en/blog/kimi-k3-2-flash)).

## Planned API prices

These rates per million tokens will apply when the API opens. For now, Kimi's pricing page says the model isn't available on the platform yet ([pricing](https://platform.kimi.ai/docs/pricing/chat)).

> [!NUMBERS]
> - **$0.30** input
> - **$1.20** output
> - **$0.006** cached input
>
> Source: [Moonshot AI](https://www.kimi.com/en/blog/kimi-k3-2-flash)

## Moonshot's benchmarks

> [!CHART] Terminal-Bench 4.1 at max effort, as Moonshot reports it
> - Claude Opus 5.5: 66.4
> - GPT 6.2 Sol: 61.5
> - DeepSeek-V4.1-Flash-1214: 61.1
> - **Kimi K3.2 Flash: 60.6**
> - MiniMax M4: 56.6
>
> Source: [Moonshot AI](https://www.kimi.com/en/blog/kimi-k3-2-flash)

K3.2 Flash has the top score in 6 of the table's 33 rows, and two of those six are Moonshot's internal tests. It edges out [DeepSeek's recent Flash update](/news/2026-12-15-deepseek-v4-1-flash-1214/) on AutomationBench-AA, 76.0 to 75.8, and trails it on Terminal-Bench 4.1, 60.6 to 61.1. Moonshot says K3.1 Pro is still stronger on demanding tasks and that a gap remains to other frontier models ([announcement](https://www.kimi.com/en/blog/kimi-k3-2-flash)).

## Known limitations

Moonshot lists three ([announcement](https://www.kimi.com/en/blog/kimi-k3-2-flash)):

- **Over-explaining:** answers can run long unless the prompt sets a length or format.
- **Overthinking:** this happens at Max effort, so Moonshot recommends Low or High for everyday use.
- **Scope overreach:** it may explore files or directories outside the task. Moonshot recommends explicit boundaries, plus sandboxing, directory permissions or approval controls.

## What is not known

The announcement gives no exact date for the API or the weights, no license for the weights and no parameter count, a common measure of a model's size ([announcement](https://www.kimi.com/en/blog/kimi-k3-2-flash)).

## Sources

- [Meet Kimi K3.2 Flash, Our First Flash Model for Everyday Work (Moonshot AI)](https://www.kimi.com/en/blog/kimi-k3-2-flash)
- [Kimi blog index (Moonshot AI)](https://www.kimi.com/en/blog)
- [Kimi API pricing (Moonshot AI)](https://platform.kimi.ai/docs/pricing/chat)
