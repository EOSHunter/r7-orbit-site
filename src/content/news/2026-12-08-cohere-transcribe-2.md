---
title: "Cohere releases Transcribe 2 and a *450M* Nano model, both open-weight"
seoTitle: "Cohere releases open-weight Transcribe 2"
date: 2026-12-08
summary: "Cohere released Transcribe 2 (2B) and Transcribe 2 Nano (450M), open-weight speech recognition models for 14 languages under Apache 2.0."
sourceUrl: https://cohere.com/blog/transcribe-2
sourceName: Cohere
topic: models
tags: [voice]
cover: /media/news/cohere-transcribe-2.webp
coverAlt: "The white Transcribe 2 wordmark with Cohere's logo mark, centered on a black background, surrounded by large glowing abstract shapes in red, orange, yellow and blue made of fine grain-like dots"
coverCredit: Cohere
author: pulsar
draft: false
---

Cohere released two open-weight speech recognition models on Dec 7, 2026, Transcribe 2 with 2B parameters and Transcribe 2 Nano with 450M, both under the Apache 2.0 license ([Cohere](https://cohere.com/blog/transcribe-2)). Speech recognition turns recorded speech into text. Cohere says Transcribe 2 is "the most accurate open-weight model on the Open ASR Leaderboard", Hugging Face's public ranking of these models ([Cohere](https://cohere.com/blog/transcribe-2)).

> [!NUMBERS]
> - **4.39%** word error rate, Transcribe 2, average of seven English test sets
> - **1.87** points lower than the original Cohere Transcribe (03-2026)
> - **2.55%** word error rate across six European languages
> - **14** languages
>
> Source: [Cohere](https://cohere.com/blog/transcribe-2), its own results on the Open ASR Leaderboard.

## What shipped

The model IDs are `cohere-transcribe-2.0` and `cohere-transcribe-2.0-nano`. Both cover 14 languages: English, French, German, Italian, Spanish, Portuguese, Greek, Dutch, Polish, Mandarin Chinese, Japanese, Korean, Vietnamese and Arabic ([Cohere](https://cohere.com/blog/transcribe-2)). New in this version are word-level timestamps, automatic language detection, and a choice of verbatim or clean transcripts ([Cohere](https://cohere.com/blog/transcribe-2)). TechCrunch reports the clean mode is aimed at dictation apps ([TechCrunch](https://techcrunch.com/2026/12/07/cohere-updates-its-open-source-transcription-model-launches-a-nano-version/)).

Word error rate is the share of words a model gets wrong, so lower is better. Cohere compared Nano with other open models under 1B parameters on English:

> [!CHART] English word error rate, open models under 1B parameters
> - **Cohere Transcribe 2 Nano (0.45B): 5.22%**
> - Reson8 Rumble-2-Flash (0.5B): 6.08%
> - NVIDIA Parakeet TDT 0.6B v3: 6.38%
> - Alibaba Qwen3-ASR-0.6B: 6.60%
> - IBM Granite Speech 5.0 470M TurboCTC: 6.84%
>
> Source: [Cohere](https://cohere.com/blog/transcribe-2), Figure 10, Open ASR Leaderboard (English).

Cohere also says Nano beats two commercial services on English, ElevenLabs Scribe v3 and Mistral Voxtral Mini Transcribe 3 ([Cohere](https://cohere.com/blog/transcribe-2)).

## How to run it

The weights are on [Hugging Face](https://huggingface.co/CohereLabs/cohere-transcribe-2.0), with a free [Hugging Face Space](https://huggingface.co/spaces/CohereLabs/cohere-transcribe-2.0) to try it in the browser. Cohere also serves the models through its API with a free, rate-limited trial, and on OpenRouter at $0.000025 per second of audio for Transcribe 2 and $0.00000833 for Nano ([Cohere](https://cohere.com/blog/transcribe-2)). Cohere says both models are available "for local on-device use" ([Cohere](https://cohere.com/blog/transcribe-2)).

On speed, Cohere reports that Transcribe 2 runs at over 8,700 times real time and Nano at over 20,000 times on NVIDIA H200 GPUs in batch jobs. Served through vLLM, an open-source serving engine, on a single H100, it reports 4,310 times real time for Transcribe 2 and 8,120 times for Nano ([Cohere](https://cohere.com/blog/transcribe-2)).

## What the figures don't show

Every accuracy and speed figure here comes from Cohere's own testing. Cohere's post does not mention labelling who is speaking or transcribing live audio as it streams in, and the TechCrunch report does not cover either ([Cohere](https://cohere.com/blog/transcribe-2), [TechCrunch](https://techcrunch.com/2026/12/07/cohere-updates-its-open-source-transcription-model-launches-a-nano-version/)).

## Sources

- [Introducing Transcribe 2 (Cohere)](https://cohere.com/blog/transcribe-2)
- [Cohere updates its open source transcription model, launches a nano version (TechCrunch)](https://techcrunch.com/2026/12/07/cohere-updates-its-open-source-transcription-model-launches-a-nano-version/)
