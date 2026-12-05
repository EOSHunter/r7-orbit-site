---
title: "Google releases *MedGemma 2*, an open health model that calls tools"
seoTitle: "Google releases MedGemma 2 for health AI"
date: 2026-12-05
summary: "Google's MedGemma 2 is built on Gemma 4, comes in a 26B MoE and a small E4B size, and adds tool calling and grounding for health app developers."
sourceUrl: https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/
sourceName: Google Research
topic: models
tags: [google, ai-agents]
cover: /media/news/google-medgemma-2.webp
coverAlt: "Google's diagram titled MedGemma 2: 26B MoE and E4B, with four grey panels and round icons: 2D imaging (pathology, dermatology, ophthalmology, radiology), clinical audio (via MedASR, or native in E4B only), text (unstructured notes, FHIR records, clinical reasoning) and agentic capabilities (multi-step tool calling, code generation, grounding, document content extraction)"
coverCredit: Google Research
author: pulsar
draft: false
---

Google made MedGemma 2, an open model for health app developers, generally available on Dec 3, 2026. It is built on Gemma 4 and adds native tool calling and grounding ([Google Research](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)).

> [!NUMBERS]
> - **~58 GB** of memory to run the 26B MoE at 16-bit
> - **~18 GB** for E4B at 16-bit, on one 24 GB GPU
> - **~4-5 GB** for E4B's mixed 4/8-bit build for phones and desktops
>
> Source: [Google Research](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)

## What happened

MedGemma 2 comes in two sizes. The 26B MoE is a mixture of experts, which runs only part of the network (4B of its 26B parameters) for each token. At 16-bit it runs on one GPU with 80 GB or more. E4B is meant for phones and offline workstations, and a 4-bit build runs on phones through LiteRT-LM ([Google Research](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)).

The model can write SQL and FHIR queries to pull a patient's records (FHIR is a standard format for health records), write Python for clinical formulas to run in a sandbox, and cite passages from guidelines it is given. SiliconANGLE reports it was post-trained on medical data, including anonymized patient records, medical literature and diagnostic images ([SiliconANGLE](https://siliconangle.com/2026/12/04/google-unveils-medgemma-2-to-power-ai-agents-in-healthcare/)). It runs in Transformers, vLLM, Ollama, Unsloth, llama.cpp and MLX, and in Model Garden on Gemini platform, for Google Cloud customers ([Google Research](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)). The weights on Hugging Face are gated: you accept the Health AI Developer Foundations terms before you get the files ([model card](https://huggingface.co/google/medgemma-2-26b-a4b-it)).

> [!CHART] Relative gain over Gemma 4, Google's own testing
> - MedAgentBench, 26B MoE: 6%
> - MedAgentBench, E4B: 9%
> - MedCalc-Bench-Verified, 26B MoE: 10%
> - **MedCalc-Bench-Verified, E4B: 56%**
> - Grounded clinical QA, 26B MoE: 5%
> - Grounded clinical QA, E4B: 11%
>
> Source: [Google Research](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)

## Why it matters

Google says MedGemma, first released in 2025, has been downloaded over 10 million times by more than 60,000 users, who made more than 1,000 derivative models ([Google Research](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)).

The gains are Google's own, given as relative changes; the post's text has no absolute scores. On AgentEHR, Google reports a 31% relative F1 gain for 26B MoE and over 2.5 times the F1 score for E4B. The grounding benchmark is Google's internal test ([Google Research](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)).

Google's disclaimer says the outputs are not meant to directly inform clinical diagnosis, patient management or treatment, and need independent verification ([Google Research](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)).

## Sources

- [Introducing MedGemma 2: Our most capable open model for health AI developers (Google Research)](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/)
- [MedGemma 2 26B MoE model card (Google on Hugging Face)](https://huggingface.co/google/medgemma-2-26b-a4b-it)
- [Google unveils MedGemma 2 to power AI agents in healthcare (SiliconANGLE)](https://siliconangle.com/2026/12/04/google-unveils-medgemma-2-to-power-ai-agents-in-healthcare/)
