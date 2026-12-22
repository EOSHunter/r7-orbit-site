---
title: "OpenAI opens *GPT-Ada* to selected companies through Voyager"
seoTitle: "OpenAI previews GPT-Ada through Voyager"
date: 2026-12-22
summary: "OpenAI's new Voyager program gives selected companies and researchers early access to new AI capabilities. Its first model, GPT-Ada, is invitation-only."
sourceUrl: https://openai.com/index/voyager/
sourceName: OpenAI
topic: models
tags: [ai-agents, github-copilot, security]
cover: /media/news/openai-gpt-ada-voyager.webp
coverAlt: "OpenAI's announcement image: a white collage of thin green grids with the words OpenAI Voyager in black at the bottom left. It holds a large square of nested, rotated line patterns with a dotted cross through its center, a lime square with dark green dots, a pale blue grid panel, and a flowing layered relief in green and blue at the right."
coverCredit: OpenAI
author: pulsar
draft: false
---

On Dec 21, 2026, OpenAI introduced OpenAI Voyager, a program that gives selected companies and research organizations early access to new AI capabilities ([OpenAI](https://openai.com/index/voyager/)). Its first model, GPT-Ada, is in a "limited, invitation-only preview" for trusted enterprises ([system card](https://deploymentsafety.openai.com/gpt-ada)).

## Who can get it

OpenAI says it will grant access for specific use cases, and organizations can register interest. Customers will use GPT-Ada in Codex (OpenAI's coding agent), through the OpenAI API and on partner platforms ([OpenAI](https://openai.com/index/voyager/)). At launch, enterprises must pass eligibility checks, meet geographic requirements and accept extra preview terms ([system card](https://deploymentsafety.openai.com/gpt-ada)).

GitHub has it in private preview for a select group of Copilot Business and Enterprise customers. Others can ask their GitHub account team ([GitHub](https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/)).

## A JavaScript engine in two days

OpenAI's software example is jillclimb, an engine that runs JavaScript code. One engineer on the Codex team set the initial design and chose the tests, then GPT-Ada agents divided up the work ([OpenAI](https://openai.com/index/voyager/)).

> [!NUMBERS]
> - **~70** GPT-Ada agents working at a time
> - **3,000+** cumulative agent-hours over two days
> - **88** messages from the engineer to pass over 98% of the chosen tests
>
> Source: [OpenAI](https://openai.com/index/voyager/)

OpenAI says the engine is used internally and is being prepared for production. It notes that the final test result includes work with several models, and that earlier scores are estimates ([OpenAI](https://openai.com/index/voyager/)).

## Chip design results

OpenAI also asked its models to design a 64-bit RISC-V processor core from a written specification. RISC-V is an open standard for processor instructions. The speeds below are estimates based on simulation, averaged over the designs that passed OpenAI's checks ([OpenAI](https://openai.com/index/voyager/)).

> [!CHART] Estimated throughput, as a multiple of the reference core
> - GPT-6.2 Astra: 1.6×
> - GPT-6.3 Astra: 2.1×
> - **GPT-Ada: 5.0×**
>
> Source: [OpenAI](https://openai.com/index/voyager/)

Some other results on the page, including a car drag study with Mazda and a forecasting test, are credited to "a candidate model for Voyager" and do not name GPT-Ada ([OpenAI](https://openai.com/index/voyager/)).

## Safety classification

OpenAI rates GPT-Ada at the Critical threshold for cybersecurity under its Preparedness Framework, its system for tracking severe risks. GPT-6.3 Astra has the same rating. A model can meet that threshold by finding and building working exploits for unknown flaws in many hardened, real-world critical systems without human help. GPT-Ada is rated High for biological and chemical capabilities and for AI self-improvement ([system card](https://deploymentsafety.openai.com/gpt-ada), [OpenAI](https://openai.com/index/voyager/)).

## What is not known yet

Neither OpenAI's announcement nor GitHub's post gives a price for GPT-Ada or a date for wider access. OpenAI says it plans to bring many of the program's capabilities to its broadly available models ([OpenAI](https://openai.com/index/voyager/), [GitHub](https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/)).

## Sources

- [Introducing OpenAI Voyager (OpenAI)](https://openai.com/index/voyager/)
- [Addendum to GPT-6.3 Astra System Card: GPT-Ada (OpenAI)](https://deploymentsafety.openai.com/gpt-ada)
- [GPT-Ada is now in private preview for GitHub Copilot (GitHub)](https://blog.github.com/changelog/2026-12-21-gpt-ada-is-now-in-private-preview-for-github-copilot/)
