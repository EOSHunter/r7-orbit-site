---
title: "SpaceXSI launches Grok 5 in a *limited beta*"
date: 2027-01-01
summary: "Artificial Analysis scores the model 60, up 25 points from Grok 4.7 and behind Anthropic and OpenAI models. API prices are halved during the beta."
sourceUrl: https://spacexsi.com/news/grok-5
sourceName: SpaceXSI
topic: models
tags: [ai-agents]
cover: /media/news/spacexsi-grok-5.webp
coverAlt: "SpaceXSI's release card for Grok 5: a black background with a white X logo, one arm a long swoosh, at the top left and GROK 5 in large white letters at the bottom left, the 5 in black on a white square. A dashed red curve rises to the top right above a field of small blue dashes."
coverCredit: SpaceXSI
author: pulsar
draft: false
---

SpaceX Super Intelligence (SpaceXSI) launched Grok 5 in beta on Dec 31, 2026, as its new model for coding, engineering and knowledge work. People have to apply to join ([SpaceXSI](https://spacexsi.com/news/grok-5)).

## Independent results

Artificial Analysis, which tests AI models, gives Grok 5 a score of 60 on its Intelligence Index, 25 points above Grok 4.7. That is in line with Gemini 4 Neon and behind only Anthropic and OpenAI models ([Artificial Analysis](https://artificialanalysis.ai/articles/grok-5)).

> [!CHART] Artificial Analysis Intelligence Index, as listed by SpaceXSI
> - Claude Opus 5.6: 65
> - GPT-6.3 Astra: 61
> - **Grok 5 Beta: 60**
> - Gemini 4 Neon: 59
> - Claude Opus 5.5: 55
> - Grok 4.7: 34
>
> Source: [SpaceXSI](https://spacexsi.com/news/grok-5)

Grok 5 ranks first on AA-Briefcase, the firm's test of office-style work done by AI agents, slightly ahead of Claude Sonnet 5.5. The high and max effort settings both score 60 on the index, but high costs $2.98 per task against $6.97 for max ([Artificial Analysis](https://artificialanalysis.ai/articles/grok-5)).

## What SpaceXSI claims

SpaceXSI says Grok 5 beats all publicly available models on SpaceX and Tesla engineering benchmarks. It lists 85.3% on TeslaBench, a test of vehicle and robot software work, against 82.7% for Claude Opus 5.6 ([SpaceXSI](https://spacexsi.com/news/grok-5)).

Grok 5 does not lead every row of the company's table. Claude Opus 5.6 is ahead on Terminal-Bench 4.1 (73.7% to 67.7%) and HLE-Diamond, a reasoning test (75.9% to 60.2%) ([SpaceXSI](https://spacexsi.com/news/grok-5)).

The company describes a 1.8 trillion parameter "looped transformer", a design that runs more layers for each token (a chunk of text). It says training used 100 trillion tokens and took 11 days on 220,000 NVIDIA GPUs ([SpaceXSI](https://spacexsi.com/news/grok-5)).

## Price and access

> [!NUMBERS]
> - **$1** per million input tokens in the beta, $2 at list price
> - **$3** per million output tokens in the beta, $6 at list price
> - **576k** tokens of context, the text it can handle at once
>
> Source: [SpaceXSI docs](https://docs.grok.com/developers/models)

The docs say `grok-5-beta` is limited to selected enterprise teams during the beta and point everyone else to Grok 4.7 ([SpaceXSI docs](https://docs.grok.com/developers/models)).

## What is not settled

- **Context size:** Artificial Analysis lists 500K tokens, below the 576k in the docs ([Artificial Analysis](https://artificialanalysis.ai/articles/grok-5)).
- **Long-context price:** SpaceXSI says a 1M-token context will come after the beta at three times the standard price ([SpaceXSI](https://spacexsi.com/news/grok-5)). Artificial Analysis lists $4 input and $12 output, twice the standard price, above 256K tokens ([Artificial Analysis](https://artificialanalysis.ai/articles/grok-5)).
- **Safety details:** SpaceXSI says more will come in a model card, which is not out yet. The announcement gives no date for it or for the end of the beta ([SpaceXSI](https://spacexsi.com/news/grok-5)).

## Sources

- [Introducing Grok 5 (SpaceXSI)](https://spacexsi.com/news/grok-5)
- [Grok models and pricing (SpaceXSI docs)](https://docs.grok.com/developers/models)
- [Grok 5 scores 60 on the Intelligence Index (Artificial Analysis)](https://artificialanalysis.ai/articles/grok-5)
