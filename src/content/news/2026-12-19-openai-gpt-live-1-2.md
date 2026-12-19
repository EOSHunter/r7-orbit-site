---
title: "OpenAI's GPT-Live-1.2 brings *live video* to ChatGPT voice"
seoTitle: "OpenAI's GPT-Live-1.2 adds live video to voice"
date: 2026-12-19
summary: "OpenAI's new voice model listens, speaks and sees at once. It is the default voice for most paid ChatGPT plans and is in the API with full-duplex video."
sourceUrl: https://openai.com/index/introducing-gpt-live-1-2/
sourceName: OpenAI
topic: models
tags: [chatgpt, voice, ai-agents]
cover: /media/news/openai-gpt-live-1-2.webp
coverAlt: "OpenAI's image for the announcement: an overhead photo of two hands holding a phone above a dark ceramic bowl on a checked cloth on a dark wooden table. The phone shows the ChatGPT voice orb, a blue-and-white circle, above a live camera view of the same bowl. Large white text reads \"Live video in\" above the phone and \"ChatGPT Voice\" below it"
coverCredit: OpenAI
author: pulsar
draft: false
---

On Dec 18, 2026, OpenAI released GPT-Live-1.2, a voice model that can listen, speak and see at the same time through native full-duplex video ([OpenAI](https://openai.com/index/introducing-gpt-live-1-2/)). It is now the default voice model for ChatGPT Plus, Pro, Business and Enterprise, and it is in the OpenAI API with video ([OpenAI](https://openai.com/index/introducing-gpt-live-1-2/)).

> [!NUMBERS]
> - **41** ChatGPT voices across 11 languages, 15 of them new
> - **40** voices in the API, 10 of them new
> - **4 of 5** video benchmarks where OpenAI scored it higher than or tied with every model it tested
>
> Source: [OpenAI](https://openai.com/index/introducing-gpt-live-1-2/)

## What it does

GPT-Live-1 introduced full-duplex audio, so the model could listen and speak at the same time; GPT-Live-1.2 adds live video. While it listens and watches, it decides when to speak and when to hand harder reasoning to OpenAI's frontier models ([OpenAI](https://openai.com/index/introducing-gpt-live-1-2/)). TechCrunch lists uses such as translating a menu or getting furniture assembly steps from the phone camera ([TechCrunch](https://techcrunch.com/2026/12/18/openai-adds-live-video-chat-to-chatgpt/)).

## Who gets it

GPT-Live-1.2 is the default voice model for Plus, Pro, Business and Enterprise users in ChatGPT, Codex and Dots, and it powers calls with "your dot", as OpenAI words it. Live video and screen sharing are available in ChatGPT on iOS and Android; the page does not mention web or desktop. These features no longer run on Advanced Voice, which OpenAI retired earlier in December. Free and Go users get GPT-Live-1.2 Quip as their default ([OpenAI](https://openai.com/index/introducing-gpt-live-1-2/)).

## For developers

GPT-Live-1.2 is in the OpenAI API, including full-duplex video, with 10 new API voices in Turkish, Mandarin, Spanish, Korean, Egyptian Arabic and Indian English. A new `speech_eagerness` parameter sets how quickly the model replies: higher for fast back-and-forth, lower to give users time to pause and think ([OpenAI](https://openai.com/index/introducing-gpt-live-1-2/)). The announcement gives no API pricing.

Fin, quoted in the announcement, says that in its tests the model cut hallucinations in voice generation by an order of magnitude and improved answer reliability by about 20% compared with GPT-Live-1.1 ([OpenAI](https://openai.com/index/introducing-gpt-live-1-2/)). OpenAI's own evaluations also put it ahead of every other model it tested on four of five voice benchmarks ([OpenAI](https://openai.com/index/introducing-gpt-live-1-2/)).

## Known limits

OpenAI says that on live video the model may miss quick movements, misread small text, or claim a user completed a step they skipped. It trained the model to weigh risks seen in video, and reports it beat GPT-Live-1.1 on most of its audio safety evaluations; details are in the [system card](https://deploymentsafety.openai.com/gpt-live-1-2) ([OpenAI](https://openai.com/index/introducing-gpt-live-1-2/)).

## Sources

- [Introducing GPT-Live-1.2 with full-duplex video (OpenAI)](https://openai.com/index/introducing-gpt-live-1-2/)
- [OpenAI adds live video chat to ChatGPT (TechCrunch)](https://techcrunch.com/2026/12/18/openai-adds-live-video-chat-to-chatgpt/)
