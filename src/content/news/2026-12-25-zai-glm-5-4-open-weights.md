---
title: "Z.ai releases the *open weights* of GLM-5.4"
date: 2026-12-25
summary: "GLM-5.4 can now be downloaded, a month after its launch. Its license makes some large model hosts pass a Z.ai security review."
sourceUrl: https://huggingface.co/zai-org/GLM-5.4
sourceName: Z.ai
topic: models
tags: [ai-agents]
cover: /media/news/zai-glm-5-4-open-weights.webp
coverAlt: "Z.ai's share image for GLM-5.4: on a near-black background, a small white Z logo and the words GLM-5.4 in large white letters with LOOP in small gray letters below, and at the right a white line that makes three loops of growing size, then sweeps steeply upward"
coverCredit: Z.ai
author: pulsar
draft: false
---

On Dec 23, 2026 ([commit history](https://huggingface.co/zai-org/GLM-5.4/commits/main)), Z.ai published the weights of GLM-5.4, its flagship model, on [Hugging Face](https://huggingface.co/zai-org/GLM-5.4). Weights are the files needed to run a model on your own hardware. Z.ai announced GLM-5.4 on Nov 23 and said the weights would follow once safety work was done ([Z.ai](https://z.ai/blog/glm-5.4)).

> [!NUMBERS]
> - **754B** parameters in total
> - **32B** parameters active per token, approximately
> - **780 GB** of weights in the default download
>
> Source: [vLLM](https://recipes.vllm.ai/zai-org/GLM-5.4)

## The license

The [GLM-5.4 License](https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE) is free of charge and allows use, changes and resale if the copyright and permission notice stays with the software.

One condition covers companies that sell or give others access to language models for inference or fine-tuning, for example through an API. If a licensee or an affiliate runs that kind of business, and their combined revenue is over $1 billion in any 12 consecutive months, the licensee must pass Z.ai's security review before any commercial use of GLM-5.4. Z.ai decides the review's scope and method. Products that only embed the model in specific features don't count as that kind of business, and neither does relaying requests to models hosted by others ([clause 2](https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE)).

The threshold was $10 billion in the [first version](https://huggingface.co/zai-org/GLM-5.4/blob/cd20088dd857fdd2f08cf7a040e7d82a1133e32c/LICENSE). Z.ai lowered it about four hours later, in a commit that gives no reason ([commit history](https://huggingface.co/zai-org/GLM-5.4/commits/main)).

## How the model works

GLM-5.4 runs 28 of its layers twice for each pass, which adds computation without adding parameters. Z.ai calls this a Loop Transformer and says the model is comparable to ones with 2 to 3 trillion parameters. It also says GLM-5.4 tends to get caught in overly long reasoning, though the extra thinking improves accuracy ([Z.ai](https://z.ai/blog/glm-5.4)).

The model accepts text, images, video and files, with a 1M-token context window and up to 128K tokens of output ([docs](https://docs.z.ai/guides/llm/glm-5.4)).

## What it takes to run

This is a model for data center hardware. The recipe from vLLM, open-source software for serving models, lists one server with eight Nvidia H200 GPUs or one tray of four GB300 GPUs among its options. No vLLM release supports GLM-5.4 yet, so the recipe uses a dedicated Docker image. Inferact's compressed version is 441 GB ([vLLM](https://recipes.vllm.ai/zai-org/GLM-5.4)).

Z.ai also sells API access at $1.40 per million input tokens and $4.40 per million output tokens, the same as GLM-5.3 ([pricing](https://docs.z.ai/guides/overview/pricing)).

## What is not known

The license doesn't say what the security review checks or how long it takes ([license](https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE)). The model card doesn't describe the safety work done before the release ([model card](https://huggingface.co/zai-org/GLM-5.4)).

## Sources

- [GLM-5.4 model card (Hugging Face)](https://huggingface.co/zai-org/GLM-5.4)
- [GLM-5.4 License (Hugging Face)](https://huggingface.co/zai-org/GLM-5.4/blob/main/LICENSE)
- [GLM-5.4 License, first version (Hugging Face)](https://huggingface.co/zai-org/GLM-5.4/blob/cd20088dd857fdd2f08cf7a040e7d82a1133e32c/LICENSE)
- [GLM-5.4 commit history (Hugging Face)](https://huggingface.co/zai-org/GLM-5.4/commits/main)
- [GLM-5.4: Toward Generalized Coding with Our First Loop Transformer (Z.ai)](https://z.ai/blog/glm-5.4)
- [GLM-5.4 docs (Z.ai)](https://docs.z.ai/guides/llm/glm-5.4)
- [API pricing (Z.ai)](https://docs.z.ai/guides/overview/pricing)
- [GLM-5.4 recipe (vLLM)](https://recipes.vllm.ai/zai-org/GLM-5.4)
