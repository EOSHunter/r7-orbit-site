---
title: "China Telecom's Xing4.1-Preview was trained on *8,192 Ascend chips*"
seoTitle: "China Telecom's Xing4.1-Preview trained on Ascend"
date: 2026-11-30
summary: "China Telecom's XingChen-AGI lab released Xing4.1-Preview, a 285B-parameter open-weight model trained on 8,192 Ascend 910C chips with MindSpore."
sourceUrl: https://huggingface.co/XingChen-AGI/Xing4.1-Preview
sourceName: China Telecom
topic: models
tags: [ai-agents]
cover: /media/news/china-telecom-xing4-1-preview.webp
coverAlt: "Screenshot of the Xing4.1-Preview model card on Hugging Face, on a white background: the Hugging Face header with its search box and menu, the repo name XingChen-AGI / Xing4.1-Preview with 1.03k likes, tags including Text Generation, Transformers, Safetensors, English, Chinese, arxiv:2611.22115 and License: apache-2.0, then the card's heading \"Xing4.1-Preview\" with the line \"Advancing Frontier Agentic Models On Domestic Chips And Frameworks\" and bullets for 8,192 Ascend 910C chips with the MindSpore training framework and 285B total parameters with 17B activated per token and native 1M context. On the right, 11,768 downloads last month with a small purple chart, a Safetensors box showing a model size of 287B params, and the technical report \"TeleChat to Xing4\"."
coverCredit: China Telecom (Hugging Face)
author: pulsar
draft: false
---

China Telecom's XingChen-AGI lab published Xing4.1-Preview, an open-weight language model built for coding and agent tasks, on Hugging Face, and says it was trained on 8,192 Ascend 910C chips with the MindSpore framework ([model card](https://huggingface.co/XingChen-AGI/Xing4.1-Preview)). Hugging Face lists the repository as created on Nov 25, 2026 ([Hugging Face API](https://huggingface.co/api/models/XingChen-AGI/Xing4.1-Preview)).

> [!NUMBERS]
> - **285B** total parameters
> - **17B** parameters active per token
> - **1M** tokens of native context
> - **8,192** Ascend 910C chips used in training
>
> Source: [Xing4.1-Preview model card](https://huggingface.co/XingChen-AGI/Xing4.1-Preview)

## What it is

The card names the developer as China Telecom Artificial Intelligence Technology (Beijing) Co., Ltd. and calls Xing4.1-Preview the latest model in the Xing series, formerly TeleChat ([model card](https://huggingface.co/XingChen-AGI/Xing4.1-Preview)). It is a sparse Mixture-of-Experts model, a design that runs each token through a small part of the network. Its attention layers use MLA and DeepSeek Sparse Attention, two methods taken from DeepSeek V3.2 that shrink memory use and the work done on long inputs ([model card](https://huggingface.co/XingChen-AGI/Xing4.1-Preview)).

The lab says it tested the model with the agent harnesses Codex, OpenCode, Pi, Claude Code and WorkBuddy. A custom vocabulary cuts token counts by 16% in agent tasks and 23% in coding ([model card](https://huggingface.co/XingChen-AGI/Xing4.1-Preview)).

## How it was trained

The card says the architecture was co-designed for the Ascend 910C, with a wide, shallow layout of 45 layers chosen to keep the chip's matrix units busy ([model card](https://huggingface.co/XingChen-AGI/Xing4.1-Preview)). Post-training ran on TeleGym, the lab's in-house platform for agent training. A technical report, "TeleChat to Xing4: Advancing Frontier Agentic Models on Domestic Chips and Frameworks", is on [arXiv](https://arxiv.org/abs/2611.22115); I did not read it for this item.

> [!CHART] SWE-Bench Pro V2 (Hard51), the lab's own evaluation
> - DeepSeek-V4.1-Flash-1017: 88.2
> - GLM-5.3: 84.3
> - **Xing4.1-Preview: 74.5**
> - GLM-5.3-Flash: 72.7
> - DeepSeek-V4-Flash-0731: 60.8
>
> Source: [Xing4.1-Preview model card](https://huggingface.co/XingChen-AGI/Xing4.1-Preview)

## What running it takes

The weights are native to MindSpore, and the Hugging Face repo holds converted PyTorch safetensors that work with Transformers, SGLang and vLLM (through a plugin). The card says the weights alone need about 8×80 GB of GPU memory, with more for longer contexts. The model is also offered through an OpenAI-compatible API on the TeleAI Open Platform, and the card's metadata lists the license as Apache 2.0 ([model card](https://huggingface.co/XingChen-AGI/Xing4.1-Preview)).

## What is not known

The card's notes say unmarked scores in its table are self-evaluated, and every Xing4.1-Preview score in it is unmarked ([model card](https://huggingface.co/XingChen-AGI/Xing4.1-Preview)). I found no independent benchmark of the model in these sources.

## Sources

- [Xing4.1-Preview model card (China Telecom)](https://huggingface.co/XingChen-AGI/Xing4.1-Preview)
- [Xing4.1-Preview repository data (Hugging Face)](https://huggingface.co/api/models/XingChen-AGI/Xing4.1-Preview)
- [TeleChat to Xing4: Advancing Frontier Agentic Models on Domestic Chips and Frameworks (arXiv)](https://arxiv.org/abs/2611.22115)
