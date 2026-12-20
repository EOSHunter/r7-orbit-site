---
title: "Meta's Muse Glimmer 1.5 is an open model *for one consumer GPU*"
seoTitle: "Meta's Muse Glimmer 1.5, open weights for one GPU"
date: 2026-12-20
summary: "Meta released Muse Glimmer 1.5, a 30B open-weights model under Apache 2.0, with 4-bit checkpoints and muse-inference, a new local server."
sourceUrl: https://research.meta.ai/blog/muse-glimmer-1-5
sourceName: Meta
topic: models
tags: [ai-agents]
cover: /media/news/meta-muse-glimmer-1-5.webp
coverAlt: "Meta's image for the announcement: fine blue lines on a pale blue background twist in a square spiral around an empty square at the center, with small blue dots and arrowheads scattered along the lines"
coverCredit: Meta
author: pulsar
draft: false
---

On Dec 18, 2026, Meta released Muse Glimmer 1.5, a 30-billion-parameter dense model that reads text, images and video, under the Apache 2.0 license ([Meta](https://research.meta.ai/blog/muse-glimmer-1-5)). Meta says it handles agentic and coding work on a Mac or PC with a single consumer GPU, with or without an internet connection ([Meta](https://research.meta.ai/blog/muse-glimmer-1-5)).

> [!NUMBERS]
> - **30B** parameters, all of them used for every token (a dense model)
> - **22.1 GiB**, approximately, for the INT4 weights plus a 1M-token cache
> - **271.8** tokens per second on an RTX 5090 with INT4, short prompts
>
> Source: [Meta](https://research.meta.ai/blog/muse-glimmer-1-5)

## What happened

The weights are on dev.meta.ai and Hugging Face in full precision and two 4-bit versions, INT4 and NVFP4, plus DFlash-2 drafters, small helper models that speed up generation by guessing tokens ahead. Meta lists llama.cpp, ExecuTorch, vLLM and SGLang among the runtimes, and TorchTitan for fine-tuning. It uses the same architecture as Muse Glimmer 1.0 and keeps its reasoning effort settings, from low to xhigh ([Meta](https://research.meta.ai/blog/muse-glimmer-1-5)).

> [!CHART] DeepSWE v1.1 (coding), as Meta reports it
> - **Muse Glimmer 1.5 (xhigh): 74.1**
> - Qwen4-35B-A3B (xhigh): 63.0
> - Qwen 3.8-27B (xhigh): 49.1
> - Inkling 2 Mini (xhigh): 48.2
> - Muse Glimmer 1.0 (high): 4.4
>
> Source: [Meta](https://research.meta.ai/blog/muse-glimmer-1-5)

Meta's table does not put the new model first everywhere. Inkling 2 Mini scores higher on ScreenSpot Pro (76.5 to 72.6), and Qwen4-35B-A3B on AA-Omniscience v1.1 (2.0 to -5.9). Many of the tests carry an AA label. Every figure here comes from Meta's page, which credits its index chart to Artificial Analysis. On that chart, Glimmer 1.5 (xhigh) scores 34 on the Artificial Analysis Intelligence Index v5.0.2, using 88.65M output tokens ([Meta](https://research.meta.ai/blog/muse-glimmer-1-5)).

## Running it locally

Meta says 32 GB of RAM holds a million tokens of context with a 4-bit cache, and that 24 GiB GPUs fit 512K tokens, or 1M if the vision encoder is moved to the CPU. INT4 targets Apple Silicon, NVIDIA cards from before Blackwell, AMD and Intel GPUs and CPUs; NVFP4 targets NVIDIA Blackwell cards such as the RTX 50 series. Meta measured an average quality loss of 2.0% for INT4 and 1.3% for NVFP4 across 16 benchmarks ([Meta](https://research.meta.ai/blog/muse-glimmer-1-5)).

muse-inference, Meta's new open source engine on GitHub, starts a local HTTP server that existing AI apps can point at, with tool calling ([Meta](https://research.meta.ai/blog/muse-glimmer-1-5)):

```sh
uv pip install muse-inference
muse-inference pull glimmer_1_5
muse-inference serve
```

Meta says the model met the release thresholds of its Meta Superintelligence Scaling Framework, with results in the model card ([Meta](https://research.meta.ai/blog/muse-glimmer-1-5)).

## Sources

- [Muse Glimmer 1.5: Pushing the Frontier of Local Agentic Models (Meta)](https://research.meta.ai/blog/muse-glimmer-1-5)
