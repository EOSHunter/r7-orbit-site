---
title: "Google releases Gemini Decision 2 at *the same price* as the first"
seoTitle: "Google releases Gemini Decision 2, same price"
date: 2026-12-16
summary: "The model returns probabilities for fixed questions. Google reports lower latency, and its docs tell existing users to re-tune their thresholds."
sourceUrl: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/
sourceName: Google
topic: models
tags: [google, ai-agents]
cover: /media/news/google-gemini-decision-2.webp
coverAlt: "Google's image for the announcement: the four-color Gemini star beside the words Gemini Decision 2 in white, on a soft blue to pale aqua gradient, with a large translucent star and three translucent bars of different lengths at right"
coverCredit: Google
author: pulsar
draft: false
---

On Dec 15, 2026, Google released Gemini Decision 2, a model that answers fixed questions about an input with probabilities instead of written text ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)). It runs on the [Gemini Decisions API](/news/2026-11-15-google-gemini-decisions-api/), which launched in November with Gemini Decision 1.

> [!NUMBERS]
> - **$0.10** per 1M input tokens, with no charge for output
> - **120-170 ms** end-to-end API latency, by Google's measure
> - **256K** tokens of input in a single request
>
> Source: [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)

## What changed

The price is the same as Gemini Decision 1's. Google says the new model is faster, and that its largest gains include multi-step reasoning, long inputs, rubric scoring and multimodal tasks ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)). For the first model, Google gave a median of 150-250 ms on inputs up to 16K tokens ([Google](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/)). The new post does not state an input size for its latency figure.

Google also says the model ties for the top spot on the Artificial Analysis Decision Index, which combines six independently run evaluations. The index page shows the tie is with Fastino's GLiDE v1.3, at 79 after rounding ([Artificial Analysis](https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index), read Dec 16, 2026).

> [!CHART] Artificial Analysis Decision Index v2.1 score
> - Gemini Decision 1: 66
> - **Gemini Decision 2: 79**
> - GLiDE v1.3: 79
>
> Source: [Artificial Analysis](https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index)

## If you already use Gemini Decision 1

Switching means changing the model name to `gemini-decision-2`, but Google's [migration guide](https://aistudio.google.com/docs/decisions-api#calibration-migration) says code that acts on probability cutoffs needs more work:

- **Re-tune cutoffs** for each question type, using labeled examples from your own traffic. The new model assigns different probabilities and calculates confidence for rubric scores differently.
- **Remove checks** that expect yes/no probabilities between 0.01 and 0.99. They can now fall anywhere from 0 to 1.
- **Calibrate with the same batch of questions you run in production.** Adding or removing questions can shift the numbers slightly.

## Availability

Gemini Decision 2 is available in Google AI Studio, with a no-cost tier for prototyping, and in public preview in Gemini for business ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)). The [API docs](https://aistudio.google.com/docs/decisions-api) still list Gemini Decision 1 and give no retirement date for it.

## Sources

- [Gemini Decision 2: A frontier decision model (Google)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)
- [Decisions API documentation (Google AI Studio)](https://aistudio.google.com/docs/decisions-api)
- [Artificial Analysis Decision Index v2.1 (Artificial Analysis)](https://artificialanalysis.ai/evaluations/artificial-analysis-decision-index)
- [Gemini Decisions API: Fast, calibrated multimodal decisions (Google)](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/)
