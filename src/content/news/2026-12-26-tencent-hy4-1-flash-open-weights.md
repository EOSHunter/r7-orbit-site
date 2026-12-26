---
title: "Tencent publishes Hy4.1 flash, a *low-cost* open-weight model"
seoTitle: "Tencent publishes Hy4.1 flash open weights"
date: 2026-12-26
summary: "The model reads text and images and can be downloaded now. Some large companies that offer access to models need a separate license to use it."
sourceUrl: https://github.com/Tencent-Hunyuan/Hy4.1-flash
sourceName: Tencent
topic: models
tags: [ai-agents]
cover: /media/news/tencent-hy4-1-flash-open-weights.webp
coverAlt: "Tencent's chart of Internal WorkIndex 2.0 score against cost per task in US dollars, on white. Hy4.1 flash, ringed in red, sits at the upper left, joined by blue lines to Hy4 flash, which scores lower and costs slightly less, and DeepSeek-V4.1-Flash-1214, which scores slightly higher and costs several times more. Five other models are faded."
coverCredit: Tencent
author: pulsar
draft: false
---

Tencent published Hy4.1 flash as an [open-weight model](https://github.com/Tencent-Hunyuan/Hy4.1-flash), meaning anyone can download the files that run it. The files on Hugging Face are dated Dec 24, 2026 ([commit history](https://huggingface.co/tencent/Hy4.1-flash/commits/main)).

> [!NUMBERS]
> - **220B** parameters in total
> - **12B** parameters active per token
> - **1M** tokens of context, at most
>
> Source: [Tencent](https://github.com/Tencent-Hunyuan/Hy4.1-flash)

## What changed

Hy4.1 flash takes text and images and writes text. Tencent says it is significantly stronger than Hy4 flash, the previous version, at slides, documents and spreadsheets, and much better at building a working web interface from one prompt ([README](https://github.com/Tencent-Hunyuan/Hy4.1-flash)).

In computer use, where a model operates software on a screen, Tencent reports a 74.9% task success rate on the OSWorld 2.1 test, up 6.8 points from Hy4 flash. It says work across several apps and specialized professional tasks still need improvement ([README](https://github.com/Tencent-Hunyuan/Hy4.1-flash)).

Tencent says the price matches Hy4 flash ([README](https://github.com/Tencent-Hunyuan/Hy4.1-flash)). It listed Hy4 flash in November at $0.07 per million input tokens and $0.281 per million output tokens ([Tencent](https://hy.tencent.ai/research/hy4-flash)).

## Who needs a separate license

The [Tencent Hy License](https://github.com/Tencent-Hunyuan/Hy4.1-flash/blob/main/LICENSE) is based on Apache 2.0, a permissive open-source license, with added commercial terms in Section 10. They apply to companies that give third parties remote access to run or fine-tune models, for example through an API. Such a company needs a separate written license from Tencent in either of two cases:

- Its worldwide gross revenue is over $50 million in any 12 consecutive months, from any source.
- It uses the model in or for a product or service of its own with more than 100 million monthly active users in any calendar month.

End-user products that confine the model to specific features, without general access to it, don't count as that kind of business. Neither does only relaying requests to a model service run independently by someone else. Purely internal use is also exempt, as long as neither the model nor its outputs are made available to third parties ([Section 10](https://github.com/Tencent-Hunyuan/Hy4.1-flash/blob/main/LICENSE)).

## Running it

The default download is about 440.5 GB ([files](https://huggingface.co/tencent/Hy4.1-flash/tree/main)), and a compressed INT4 version is about 215.4 GB ([files](https://huggingface.co/tencent/Hy4.1-flash-INT4/tree/main)). The recipe for vLLM, open-source software for serving models, was verified on a server with eight Nvidia H200 GPUs and on a tray of four GB200s. It also calls for 127 GB of ordinary memory for the model's lookup tables, and the longest context it tested was 131,072 tokens ([vLLM](https://recipes.vllm.ai/tencent/Hy4.1-flash)).

## What is not known

The performance results here are Tencent's own, and the chart at the top uses an internal Tencent benchmark ([README](https://github.com/Tencent-Hunyuan/Hy4.1-flash)). No independent test of them was found for this item, and no Tencent page listing a price under the Hy4.1 flash name.

## Sources

- [Hy4.1 flash README (Tencent)](https://github.com/Tencent-Hunyuan/Hy4.1-flash)
- [Tencent Hy License (Tencent)](https://github.com/Tencent-Hunyuan/Hy4.1-flash/blob/main/LICENSE)
- [Hy4.1 flash weights (Hugging Face)](https://huggingface.co/tencent/Hy4.1-flash)
- [Hy4.1 flash INT4 weights (Hugging Face)](https://huggingface.co/tencent/Hy4.1-flash-INT4)
- [Introducing Hy4 flash (Tencent)](https://hy.tencent.ai/research/hy4-flash)
- [Hy4.1 flash recipe (vLLM)](https://recipes.vllm.ai/tencent/Hy4.1-flash)
