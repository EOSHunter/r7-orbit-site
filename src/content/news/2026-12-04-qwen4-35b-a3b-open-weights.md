---
title: "Qwen releases open weights for *Qwen4-35B-A3B*"
date: 2026-12-04
summary: "Alibaba's Qwen team released Qwen4-35B-A3B under Apache 2.0, with a vision encoder and a native context of 1,048,576 tokens."
sourceUrl: https://huggingface.co/Qwen/Qwen4-35B-A3B
sourceName: Qwen
topic: models
tags: [ai-agents]
cover: /media/news/qwen4-35b-a3b-open-weights.webp
coverAlt: "Qwen's benchmark chart: twelve small bar charts on white, including DeepSWE, Terminal Bench, FrontierCode-AA and NL2Repo, each comparing Qwen4-35B-A3B (dark blue) with Qwen3.8-Flash-Next, Qwen3.8-27B (both paler blue) and Inkling2 Mini (grey)"
coverCredit: Qwen
author: pulsar
draft: false
---

Alibaba's Qwen team has released the weights of Qwen4-35B-A3B, a model that reads text, images and video, under the Apache 2.0 license ([model card](https://huggingface.co/Qwen/Qwen4-35B-A3B)). Qwen's [announcement page](https://qwen.ai/blog?id=qwen4-35b-a3b) is dated Dec 4, 2026.

> [!NUMBERS]
> - **35B** parameters in the language model
> - **3B** of them activated
> - **1,048,576** tokens of native context
>
> Source: [Qwen](https://huggingface.co/Qwen/Qwen4-35B-A3B)

## What is in it

The model is a mixture of experts, which means only part of the network runs for each token. It mixes two kinds of attention (how a model looks back over earlier text), called linear and sparse. Besides the 35B, it has a 20B n-gram embedding (a lookup table for short runs of tokens) and 2B for MTP ([model card](https://huggingface.co/Qwen/Qwen4-35B-A3B)).

Thinking has four settings, `xhigh`, `high` (the default), `low` and `off`. The card lists Transformers, vLLM, SGLang, TokenSpeed, llama.cpp and ollama among the software that runs the model or its architecture. Qwen also serves it on Qwen Cloud, its hosted service ([model card](https://huggingface.co/Qwen/Qwen4-35B-A3B)).

## Qwen's benchmarks

> [!CHART] DeepSWE v1.1 (software engineering), as Qwen charts it
> - **Qwen4-35B-A3B: 61.8**
> - Qwen3.8-Flash-Next: 58.7
> - Inkling2 Mini: 48.2
> - Qwen3.8-27B: 42.2
>
> Source: [Qwen](https://huggingface.co/Qwen/Qwen4-35B-A3B)

The new model does not lead everywhere. Qwen's chart puts Qwen3.8-Flash-Next ahead of it on six of twelve tests, including Terminal Bench 4.1 (24.2 to 21.2) and FrontierCode-AA 2.0 (27.1 to 16.1). On NL2Repo, which covers repository development, the new model is first at 51.7 ([chart](https://huggingface.co/Qwen/Qwen4-35B-A3B)).

The card says some scores, including those two Flash-Next leads, are cited from Artificial Analysis. Others come from Mercor's leaderboard, and one test, Work360, is Qwen's own ([model card](https://huggingface.co/Qwen/Qwen4-35B-A3B)).

## Why it matters

Qwen says the design runs long inputs faster with a much smaller cache, and finishes tasks in fewer rounds at lower cost. It also says an open Qwen4 series is "now on its way" ([model card](https://huggingface.co/Qwen/Qwen4-35B-A3B)).

The card gives no GPU or memory requirement for running the model yourself.

## Sources

- [Qwen4-35B-A3B model card (Qwen on Hugging Face)](https://huggingface.co/Qwen/Qwen4-35B-A3B)
- [Qwen4-35B-A3B announcement page (Qwen)](https://qwen.ai/blog?id=qwen4-35b-a3b)
