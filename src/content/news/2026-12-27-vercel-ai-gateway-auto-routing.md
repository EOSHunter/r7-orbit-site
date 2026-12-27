---
title: "Vercel's AI Gateway can now *pick the model* for each request"
seoTitle: "Vercel AI Gateway adds Auto Routing in beta"
date: 2026-12-27
summary: "Auto Routing, in public beta since Dec 26, rates how hard a request is and sends it to a model that fits. The rating call is billed too."
sourceUrl: https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway
sourceName: Vercel
topic: tools
tags: [ai-agents]
cover: /media/news/vercel-ai-gateway-auto-routing.webp
coverAlt: "Vercel's announcement image: a white triangle and the words \"Auto Routing is now available on AI Gateway\" on black. At right, a line from a pixel-style command prompt branches to four logos: Google Gemini's multicolored star, Claude's orange starburst, a white K with a blue dot for Kimi, and OpenAI's knot. The branch to the K is bright white with an arrow; the others are gray"
coverCredit: Vercel
author: pulsar
draft: false
---

Vercel put Auto Routing for AI Gateway, its service for calling models from different companies, into public beta on Dec 26, 2026 ([Vercel changelog](https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway)). Developers send a request to the model ID `vercel/auto`, and the gateway chooses which model answers.

> [!NUMBERS]
> - **4** difficulty tiers
> - **1.5 seconds** for the decision model to answer
> - **2** standard requests billed at most, the decision and the answer
>
> Source: [Vercel docs](https://vercel.com/docs/ai-gateway/models-and-providers/auto-routing)

## How it chooses

A separate model, `vercel/decision`, rates each request it is given. Vercel's docs list [example tasks for each tier](https://vercel.com/docs/ai-gateway/models-and-providers/auto-routing):

| Tier | Example |
| --- | --- |
| Light | Fixing a typo |
| Standard | A straightforward bug fix |
| Advanced | Changes across several files |
| Frontier | Architecture decisions |

The gateway then ranks the available models by capability first and estimated price second ([changelog](https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway)). If the rating misses its time limit, the gateway uses a fixed estimate that leans toward Standard, or keeps an ongoing conversation on its current model ([docs](https://vercel.com/docs/ai-gateway/models-and-providers/auto-routing)).

## When it switches

Providers can cache a conversation's earlier text so it costs less to process again. While that cache is warm, Auto Routing stays on the same model unless a more capable one is worth losing the cache ([changelog](https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway)).

Users can also ask in plain language, such as "Use your smartest model" ([changelog](https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway)). They can't pick a model by name. Teams can't edit the target list, but their allowlists narrow it ([docs](https://vercel.com/docs/ai-gateway/models-and-providers/auto-routing)).

## Cost and privacy

Vercel adds no routing surcharge. Customers pay standard token rates for the model that answers and for the decision call when one runs. Bringing your own provider key isn't supported ([changelog](https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway)).

Decision calls run only on providers with zero data retention that don't train on prompts. The model that answers isn't held to either rule by default. Teams that qualify for zero data retention can require both ([docs](https://vercel.com/docs/ai-gateway/models-and-providers/auto-routing)).

The two pages give no measured savings or quality results, and no date for the end of the beta.

## Sources

- [Auto Routing is now available on AI Gateway (Vercel)](https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway)
- [AI Gateway Auto Routing (Vercel Docs)](https://vercel.com/docs/ai-gateway/models-and-providers/auto-routing)
