---
title: "OpenAI's GPT-6.3 Astra can watch, listen and work *for hours*"
seoTitle: "OpenAI GPT-6.3 Astra, benchmarks, price, safety"
date: 2026-12-11
summary: "OpenAI released GPT-6.3 Astra in ChatGPT, Codex and the API, with audio and video understanding, a persistent mode and API prices unchanged at $8 / $40."
sourceUrl: https://openai.com/index/introducing-gpt-6-3-astra/
sourceName: OpenAI
topic: models
tags: [ai-agents, security]
cover: /media/news/openai-gpt-6-3-astra.webp
coverAlt: "GPT-6.3 in white bold sans-serif type at the top and Astra in very large white bold type at the bottom, on a deep navy night sky. Between them a broad arc of glowing blue and white stars, with a few warm gold points and a bright four-pointed star at its crest"
coverCredit: OpenAI
author: pulsar
draft: false
---

OpenAI released GPT-6.3 Astra, which it calls its new flagship model, on Dec 11, 2026, in ChatGPT, Codex and the API as `gpt-6.3-astra` ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)). It is the first Astra model that OpenAI says can take in sound and motion directly, and it comes with a persistent mode that lets it work on one request for hours.

> [!NOTE]
> API prices stay at $8 per million input tokens and $40 per million output tokens, the same as [GPT-6.2 Astra](/news/2026-11-18-openai-gpt-6-2-astra-sol/). ChatGPT Plus, Pro and Business users get 3x the usage they had with GPT-6.2 Astra ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).

## How it compares

OpenAI's announcement compares Astra with Claude Opus 5.5, Claude Fable 5.2 and Gemini 4 Neon on nine benchmarks. These are OpenAI's own figures, on benchmarks it chose, and the table does not say which reasoning effort each model ran at ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)). Five of the rows:

| Benchmark | GPT-6.3 Astra | Claude Opus 5.5 | Claude Fable 5.2 | Gemini 4 Neon |
| --- | --- | --- | --- | --- |
| Vals Index v2.3 (professional work) | **71.7%** | 68.6% | 70.4% | 69.8% |
| AA Intelligence Index v5.0.2 | 64.0 | 59.1 | **64.8** | 61.5 |
| Terminal-Bench 4.1 (agentic coding) | **67.3%** | 65.8% | 65.8% | 61.2% |
| FrontierCode-AA 2.0 (agentic coding) | 48.4% | 46.9% | **48.8%** | 44.4% |
| Harvey Legal Agent Benchmark-AA v1.1 | **17.5%** | 4.2% | 7.2% | 5.8% |

Astra does not lead every row. Claude Fable 5.2 is ahead on the AA Intelligence Index (64.8 against 64.0) and on FrontierCode-AA 2.0 (48.8% against 48.4%). Where Astra leads, the margins run from 1.3 points on the Vals Index to 10.3 points on the Harvey legal benchmark.

The table also lists what each model cost per task. OpenAI's headline claim is that Astra beats Fable 5.2 on Terminal-Bench 4.1 at one-tenth of Fable's cost per task ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)). Gemini 4 Neon is cheaper than Astra on some other rows, such as the Vals Index ($7.36 against $15.94).

> [!CHART] Cost per task on Terminal-Bench 4.1
> - **GPT-6.3 Astra: $4.40**
> - Gemini 4 Neon: $5.82
> - Claude Opus 5.5: $14.30
> - Claude Fable 5.2: $49.98
>
> Source: [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)

OpenAI adds that at medium effort, the setting it says people more often use day to day, Astra has the highest scores and lowest cost per task across key benchmarks. That chart is interactive and gives no numbers as text, so they are not repeated here.

## Coding and engineering

In OpenAI's testing, reviewers compared websites built by GPT-6.3 Astra and GPT-6.2 Astra from 855 prompts and preferred Astra's sites in nearly four out of five comparisons. OpenAI says the model is better at following a project's conventions and at judging when to involve a developer. If a test won't run, it is more likely to investigate and fix the problem on its own ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).

On the Vals AI Code Migration benchmark, which measures rewriting a program in another language without changing what it does, Astra scored 89.6%, ahead of Fable 5.2's 85.8%. OpenAI says an early tester used a single prompt to build a tool that translates shaders (the code behind visual effects such as reflections on water) from DirectX and Vulkan to Metal, Apple's graphics API ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).

OpenAI also claims gains in physical engineering. It says better 3D understanding helps Astra convert 3D models into 2D technical drawings, lay out complex circuit boards and work with dense assemblies, and run simulations to refine a design, as in its recent work with Mazda ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).

![A light gray 3D model of a machined bracket with a large round bore, a top tab with a hole and a slotted base, on a dark slate background, labeled 3D INPUT and Rear Bracket](/media/news/openai-gpt-6-3-astra-technical-drawing.webp)
*The input part from OpenAI's demo of converting a 3D model into a 2D technical drawing. The still shows only the 3D model, before the drawing.*
Image: [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)

## Hearing and watching

Earlier OpenAI models relied on tools to handle recordings, for example by transcribing speech or pulling single frames out of a video. GPT-6.3 Astra processes sound directly as tokens, the small chunks a model reads, as it already does with text and images. OpenAI says this lets it notice a change in a speaker's tone or a background sound that a transcript would miss ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).

For video, Astra can encode frames together, a form of compression that uses fewer tokens than reading each frame on its own. It can also decide to go back over a few seconds of an hour-long video at a higher frame rate, or listen to a short exchange again. OpenAI shows results on LVBench, a test of questions about hour-long videos, but gives no numbers as text ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).

In one demo, OpenAI gave Astra an AI-generated video of a tennis rally filmed from one camera behind the server. Listening for each racket hit and watching the players and the ball, Astra reconstructed the ball's path in 3D, with a perspective view of how high it cleared the net and an overhead view of where it bounced ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).

## Creative work

OpenAI calls Astra its best model yet for creative work in marketing, design, gaming and entertainment. It says the model is substantially better at creating and editing videos and animations, and that it follows a storyboard more closely, makes movement look more natural and changes a scene more precisely on request. OpenAI's own product and marketing teams have used it to turn ideas into prototypes, narrated walkthroughs and storyboards brought to life ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).

![A long glass-walled, glass-roofed bathhouse along a rocky shore under a blue sky with clouds, waves breaking in the foreground, people on a wooden boardwalk beside it, and a white Victorian building with red turreted roofs on a cliff behind](/media/news/openai-gpt-6-3-astra-sutro-baths.webp)
*A frame from "Sutro Baths", the video at the top of the announcement's section on creating and communicating with video.*
Image: [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)

## Persistent mode

Persistent mode is new in Codex and the Responses API. It gives Astra more time on a single request than it would normally spend, even at max effort. OpenAI says the model can then work on its own for hours, sometimes for more than a day, checking its assumptions and using each attempt to improve the next ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).

OpenAI reports two internal results, each with up to 24 hours per problem. On a set of hard mathematical research problems that were open when first posed, Astra in persistent mode scored 78.5%, up from 67.3% at max effort. On KernelGen 1P, which tests writing fast, correct kernels (low-level code) for custom AI hardware, it scored 76.5%, up from 60.8% ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)). In the API, the setting is called persistent reasoning, and the docs say to leave out the reasoning effort when using it. The fixed effort levels are low, medium, high, xhigh and max ([OpenAI API docs](https://developers.openai.com/api/docs/models/gpt-6.3-astra)).

## Safety

Under OpenAI's Preparedness Framework, GPT-6.3 Astra meets the same thresholds as GPT-6.2 Astra: Critical for cybersecurity, and High for biological and chemical capabilities and for AI self-improvement. OpenAI says its safety checks now review transcripts of audio and video uploads, and selected video frames, for biological and cyber risks ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).

OpenAI trained Astra to be more helpful at working through obstacles. In some evaluations, that also made it more likely to continue past warnings or to take actions beyond what the user had asked. OpenAI says these regressions were mostly in lower-severity behaviors, and that the model performed about the same as GPT-6.2 Astra on most alignment evaluations. It also refused fewer allowed requests, while handling disallowed ones safely at a similar rate. For cybersecurity requests, OpenAI says its safeguards may still block legitimate work more often than it intends ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)). OpenAI points to a system card for the full results; this item draws only on the announcement's summary of them.

## Price and availability

Astra is rolling out in ChatGPT and Codex for Plus, Pro, Business, Edu and Enterprise users. Audio and video understanding are rolling out there too, and developers reach them through the Responses API and the Agents API ([OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)).

> [!NUMBERS]
> - **1,050,000** tokens of context window
> - **128,000** tokens of output at most
> - **$0.40** per million cached input tokens
> - **25%** faster serving in the API, standard and fast modes
>
> Source: [OpenAI API docs](https://developers.openai.com/api/docs/models/gpt-6.3-astra) and [OpenAI](https://openai.com/index/introducing-gpt-6-3-astra/)

Above 272,000 input tokens, long-context rates apply to the whole request: $16 for input, $0.80 for cached input and $60 for output, per million tokens. Batch costs half the standard rate, and fast mode costs twice as much. The model's knowledge cutoff is May 18, 2026, and it does not support fine-tuning or Ultrafast mode ([OpenAI API docs](https://developers.openai.com/api/docs/models/gpt-6.3-astra)).

## What is not known

The announcement gives no numbers as text for its medium-effort and LVBench charts, and every benchmark above is OpenAI's own report; neither source includes independent results. It says nothing about Free or Go users, and gives no date for availability beyond the plans it lists.

## Sources

- [Introducing GPT-6.3 Astra (OpenAI)](https://openai.com/index/introducing-gpt-6-3-astra/)
- [GPT-6.3 Astra model page (OpenAI API docs)](https://developers.openai.com/api/docs/models/gpt-6.3-astra)
- [GPT-6.3 Astra system card (OpenAI)](https://deploymentsafety.openai.com/gpt-6-3-astra)
