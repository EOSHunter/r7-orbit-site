---
title: "River AI releases a *2.66-trillion-parameter* open-weight model"
seoTitle: "River AI releases River-1-Base open weights"
date: 2027-01-02
summary: "Four people built River-1-Base in about 60 days, River AI says, with a training run of about $7.5 million. The test results are the company's own."
sourceUrl: https://river.ai/river-1-base
sourceName: River AI
topic: models
tags: [ai-agents, nvidia]
cover: /media/news/river-1-base.webp
coverAlt: "River AI's share image for River-1-Base: a dark navy graphic with the white river logo and the title Introducing River-1-Base: Pretraining Beyond Frontier Efficiency. Below, a scatter chart of held-out loss against pretraining compute, where lower is better. A line falls from River-0-Base at 0.2435 to a glowing star for River-1-Base at 0.1856, the lowest point on the chart."
coverCredit: River AI
author: pulsar
draft: false
---

River AI released River-1-Base on Dec 31, 2026, a large language model whose weights (the files needed to run it) are free to download. The company says four people built it in about 60 days, with a training run that cost about $7.5 million ([River AI](https://river.ai/river-1-base)).

> [!NUMBERS]
> - **2.66T** parameters, the values a model learns in training
> - **52.8B** parameters active per token (a chunk of text)
> - **5.32 TB** of weights to download
>
> Source: [River-1-Base model card](https://huggingface.co/riverai-org/River-1-Base)

## What the $7.5 million covers

The figure is an estimate. River multiplies about 1.38 million GPU-hours on Nvidia GB300 chips by an example rate of $5.45 an hour ([River AI](https://river.ai/river-1-base)). It leaves out the smaller test runs that came first. CEO Igor Babuschkin said those made the whole project cost a bit more, without giving an amount ([The Next Web](https://thenextweb.com/news/river-1-base-open-model-four-people-7-5-million)).

## River's own tests

River says the model beat DeepSeek-V4-Pro-Base on coding, math and science tests, with half the training compute ([River AI](https://river.ai/river-1-base)). Nobody outside the company had confirmed the results as of Jan 1 ([The Next Web](https://thenextweb.com/news/river-1-base-open-model-four-people-7-5-million)).

> [!CHART] Software bugs fixed, SWE-bench Verified Func (232 tasks)
> - **River-1-Base: 59.91%**
> - DeepSeek-V4-Pro-Base: 44.40%
> - River-0-Base (earlier, smaller model): 43.97%
>
> Source: [River AI](https://river.ai/river-1-base)

The company also lists weak spots. River-1-Base trails the DeepSeek model on two trivia tests, SimpleQA and TriviaQA, and River says its focus on code, science and long documents came at the expense of recalling non-English web text ([River AI](https://river.ai/river-1-base)).

## Using it

River-1-Base continues text and has not been trained to chat or follow instructions ([model card](https://huggingface.co/riverai-org/River-1-Base)). Companies have to train it further first, and River says it is finishing its own trained version ([The Next Web](https://thenextweb.com/news/river-1-base-open-model-four-people-7-5-million)).

It needs data center hardware. Even in compressed form, the weights take about 1.88 TB of GPU memory, plus 469 GB of ordinary server memory for lookup tables ([model card](https://huggingface.co/riverai-org/River-1-Base)).

River says the license allows commercial use and only requires "River" in the name of models built from it ([River AI](https://river.ai/river-1-base)). The license text also contains an acceptable use policy, which bars illegal activity and bypassing safeguards without authorization ([clauses 10 and 11](https://huggingface.co/riverai-org/River-1-Base/raw/main/LICENSE)).

## Sources

- [Introducing River-1-Base (River AI)](https://river.ai/river-1-base)
- [River-1-Base model card (Hugging Face)](https://huggingface.co/riverai-org/River-1-Base)
- [River Open Model License Agreement (Hugging Face)](https://huggingface.co/riverai-org/River-1-Base/raw/main/LICENSE)
- [Four people trained a giant open AI model for $7.5M, River AI says (The Next Web)](https://thenextweb.com/news/river-1-base-open-model-four-people-7-5-million)
