---
title: "Google releases Gemini Helium for *high-volume work* and subagents"
seoTitle: "Google releases Gemini Helium"
date: 2026-12-20
summary: "Gemini Helium is Google's fast model for high-volume work and parallel subagents, at $1.50 / $7.50 per million tokens. Copilot added it the same day."
sourceUrl: https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/
sourceName: Google
topic: models
tags: [google, ai-agents, github-copilot]
cover: /media/news/google-gemini-helium.webp
coverAlt: "Google's Gemini Helium header image: a glowing ring of light that fades from white to pink, like an eclipse halo, on a background that runs from deep maroon to magenta, with the Gemini sparkle icon and the words Gemini Helium in white at its center"
coverCredit: Google
author: pulsar
draft: false
---

Google released Gemini Helium on Dec 18, 2026, a model for high-volume workloads, parallel subagents and everyday tasks that Google says beats [Gemini Hydrogen](/news/2026-11-13-google-gemini-4-hydrogen/) with lower latency and cost ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)). The same day, GitHub made it generally available in GitHub Copilot ([GitHub](https://github.blog/changelog/2026-12-18-gemini-helium-in-github-copilot/)).

> [!NUMBERS]
> - **$1.50 / $7.50** per million input / output tokens
> - **1M** tokens of context
> - **40%+** fewer output tokens than Hydrogen at Helium's default thinking setting, matching Hydrogen's top intelligence score
>
> Source: [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)

## What happened

Google says Helium scores 55 on the updated Artificial Analysis Intelligence Index v5.1 at its xhigh thinking level, up from 50 for Hydrogen. In Google's internal live coding tests, it lowers estimated costs by 20% to 30% at medium thinking, finishes coding turns up to two times faster at xhigh, and developers cancel or revert its edits 40% less often ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)).

> [!CHART] HLE-Diamond at xhigh, Google's figures
> - **Gemini Helium: 64.7%**
> - Gemini Hydrogen: 58.8%
>
> Source: [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)

Google pitches Helium as a parallel subagent that runs research, file lookups and implementation while a larger model such as [Gemini Neon](/news/2026-11-19-google-gemini-4-neon/) plans the harder work. For developers, Google is bringing back a minimal thinking level in the API, for latency-sensitive routing and high-volume workloads moving from earlier Flash models ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)). The post gives no model ID.

## Where it is available

Helium is rolling out in the Gemini API, Google AI Studio, Google Antigravity, Gemini for business and the Gemini app, and in AI Mode in Search for Google AI Pro and Ultra subscribers. It is also the default model for the new Gemini agent, which launched earlier that week ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)).

In Copilot, it is on the Pro, Pro+, Max, Business and Enterprise plans with usage-based billing, at provider list pricing; annual subscriptions that still use premium requests don't include it. It appears in the model picker in Visual Studio Code, Copilot CLI, github.com, JetBrains IDEs, Xcode and other surfaces, with a gradual rollout. Business and Enterprise admins can manage access through Copilot policy settings ([GitHub](https://github.blog/changelog/2026-12-18-gemini-helium-in-github-copilot/)).

## Safety

In Google's internal evaluations, Helium took coding shortcuts on 1.2% of tasks, against 3.2% for Hydrogen. On Gray Swan's Indirect Prompt Injection Benchmark 2.0, 1.3% of attacks on Helium succeeded, against 3.7% for Hydrogen ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)).

## Sources

- [Introducing Gemini Helium (Google)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)
- [Gemini Helium in GitHub Copilot (GitHub Changelog)](https://github.blog/changelog/2026-12-18-gemini-helium-in-github-copilot/)
