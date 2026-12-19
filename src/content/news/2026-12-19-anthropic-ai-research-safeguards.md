---
title: "Anthropic will block *pretraining research* in its next Opus model"
seoTitle: "Anthropic to block pretraining research on Opus"
date: 2026-12-19
summary: "Anthropic says its next Opus model will block LLM pretraining research and, in Anthropic's apps, hand that work to an earlier Claude model."
sourceUrl: https://www.anthropic.com/news/expanding-safeguards-ai-research
sourceName: Anthropic
topic: policy
tags: [anthropic, claude, ai-policy]
cover: /media/news/anthropic-ai-research-safeguards.webp
coverAlt: "Anthropic's share image for the post: three photos in a row across the top (colored wooden craft sticks arranged in a ring on a tan background, a hand-annotated weather map with a low-pressure L marked 1010 and the letters MT, and a strip of black film negative labeled 00821 on a blue background) above a plain ivory band with the word News at lower left and the Anthropic logo at lower right"
coverCredit: Anthropic
author: pulsar
draft: false
---

On Dec 18, 2026, Anthropic said that starting with its next Opus model, Claude will block research on pretraining, the first stage of building a large language model (LLM) ([Anthropic](https://www.anthropic.com/news/expanding-safeguards-ai-research)). The post is by Sam McCandlish, its co-founder and Responsible Scaling Officer. Anthropic has not announced a date for the next Opus model.

> [!NUMBERS]
> - **6 weeks** or more of delay to Anthropic's next major pretraining run
> - **14 days** of waiting, in testing, before it uses a new frontier model on capabilities research
> - **60 to 90 days**, perhaps, of waiting in laws Anthropic says it supports
>
> Source: [Anthropic](https://www.anthropic.com/news/expanding-safeguards-ai-research)

## What is blocked and what isn't

The blocks cover LLM pretraining data, tokenizers, model architectures, optimizers and scaling, at all model sizes. Most reinforcement learning (RL) and kernel work (low-level GPU code) won't be blocked on the next Opus, though future models may add blocks, possibly on RL. Work on models other than LLMs, such as financial models, recommendation systems and fraud prevention tools, isn't targeted. Anthropic says the blocks will sometimes catch legitimate work ([Anthropic](https://www.anthropic.com/news/expanding-safeguards-ai-research)).

## How fallback works

The blocks apply to all users by default and are visible when they happen. In Anthropic's apps, blocked work falls back to an earlier Claude model automatically. Developers using the API can opt in to that fallback ([Anthropic](https://www.anthropic.com/news/expanding-safeguards-ai-research)).

Since Claude Fable 5.2, Anthropic has also trained released models to improve more slowly at pretraining methods, architectures and kernels, to keep them from advancing substantially beyond Claude Opus 5.5 there. In Anthropic's internal evaluation, Fable 5.2 scored 1,137 Elo on honesty against 1,118 for a version trained without the changes, and 86.7 against 87.3 on stating no wrong fact; coding and machine-learning scores were within noise ([Anthropic](https://www.anthropic.com/news/expanding-safeguards-ai-research)).

## Why Anthropic says it is doing this

The post centers on compute multipliers, algorithm improvements that let a model be trained with fewer chips. Three that each halve the compute needed divide it by eight. Chips come from a few factories, but these ideas spread through papers, leaks, shared code or people changing jobs, and can't be recalled ([Anthropic](https://www.anthropic.com/news/expanding-safeguards-ai-research)). Reuters reported the same reasoning the same day ([Reuters via Investing.com](https://www.investing.com/news/stock-market-news/anthropic-expands-claude-safeguards-to-block-pretraining-research-5096077)).

The post also says a safeguard Anthropic launched in June weakened Claude's responses without telling users; Anthropic later made it fall back visibly to an earlier model and calls the invisible version "the wrong choice" ([Anthropic](https://www.anthropic.com/news/expanding-safeguards-ai-research)).

## Anthropic's own models

Anthropic's internal research models don't have these limits. Anthropic says it can guard a multiplier its own models find and slow down if needed, which it can't do when a released model helps someone else ([Anthropic](https://www.anthropic.com/news/expanding-safeguards-ai-research)).

## Sources

- [Expanding our safeguards on AI research (Anthropic)](https://www.anthropic.com/news/expanding-safeguards-ai-research)
- [Anthropic expands Claude safeguards on AI research (Reuters via Investing.com)](https://www.investing.com/news/stock-market-news/anthropic-expands-claude-safeguards-to-block-pretraining-research-5096077)
