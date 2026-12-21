---
title: "Mistral previews *Mistral 5 Nano and Flash*, built with NVIDIA"
seoTitle: "Mistral previews Mistral 5 Nano and Flash"
date: 2026-12-21
summary: "Mistral released previews of two open-weight models built with NVIDIA: Nano, with 95B parameters (7B active), and Flash, with 422B (24B active)."
sourceUrl: https://mistral.ai/news/mistral-5/
sourceName: Mistral AI
topic: models
tags: [ai-agents, nvidia]
cover: /media/news/mistral-5-nano-flash.webp
coverAlt: "Mistral's share image for the announcement, in pixel art: a soft lime-green grid of squares with darker green blocks, and two pale blue-white panels side by side. In the left panel an orange pixel cat leaps with green motion lines; in the right panel an orange pixel cat peeks out of a green mug marked with an M. No words on it apart from the M."
coverCredit: Mistral AI
author: pulsar
draft: false
---

On Dec 17, 2026, Mistral AI released previews of Mistral 5 Nano and Mistral 5 Flash, two open-weight models it developed with NVIDIA ([Mistral AI](https://mistral.ai/news/mistral-5/)). Open-weight means anyone can download the model files and run them on their own hardware.

> [!NUMBERS]
> - **95B** parameters in Nano, 7B of them active
> - **422B** parameters in Flash, 24B of them active
> - **$0.105** per million input tokens for Nano in preview
> - **$0.21** per million input tokens for Flash in preview
>
> Source: [Mistral AI](https://mistral.ai/news/mistral-5/)

## What was released

Mistral lists both as mixture-of-experts (MoE) models, which use only part of their parameters at a time, and tags them multimodal. It says Nano runs on a single NVIDIA Hopper GPU. Mistral's pretraining team and the Nemotron pretraining team pre-trained the models together, as part of the Nemotron Coalition, and Mistral did the post-training. Mistral nicknames the pair "the NemoChonks" ([Mistral AI](https://mistral.ai/news/mistral-5/)).

## How to get it and what it costs

The weights are on Hugging Face, and the models are available on OpenRouter, Mistral's platform and, for paid users, Mistral Vibe. Per million tokens, Flash costs $0.21 for input, $0.025 for cached input and $0.60 for output; Nano costs $0.105, $0.0125 and $0.30. The license, Mistral Ecosystem Open-Weight 5, is what Mistral calls a modified MIT license. Mistral says the models are free to use "unless you are making a lot of money from them", naming model hosters and big companies ([Mistral AI](https://mistral.ai/news/mistral-5/)).

## Mistral's own tests

Mistral turned 200 merged pull requests from its monorepo (one shared code repository) into coding tasks held out from training ([Mistral AI](https://mistral.ai/news/mistral-5/)).

> [!CHART] Share of Mistral's 200 monorepo tasks solved
> - Devstral 2: 6%
> - Mistral Large 4: 60%
> - **Mistral 5 Flash: 77%**
>
> Source: [Mistral AI](https://mistral.ai/news/mistral-5/)

As reported by Mistral, Flash scores 40.4 and Nano 35.6 on the Artificial Analysis Intelligence Index. On CyberSecEval 4, Mistral reports that Flash refused 82.3% of malicious cyber requests and Nano 81.8%, against 71.1% for Mistral Large 4. Mistral says vetted partners doing red teaming or penetration testing can apply to a Cyber Program that requires a Know Your Customer (KYC) check ([Mistral AI](https://mistral.ai/news/mistral-5/)).

## What is not known yet

Both models are previews, and Mistral promises more improvement without giving a date. Every figure here comes from Mistral's announcement, and its monorepo test uses Mistral's own code. No independent tests were read for this item ([Mistral AI](https://mistral.ai/news/mistral-5/)).

## Sources

- [Mistral 5. Nano and Flash (Mistral AI)](https://mistral.ai/news/mistral-5/)
