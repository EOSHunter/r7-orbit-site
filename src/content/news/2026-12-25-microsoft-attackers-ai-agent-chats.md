---
title: "Microsoft read attackers' own chats with their *AI agents*"
seoTitle: "Microsoft reads attackers' AI agent chats"
date: 2026-12-25
summary: "Logs left open on attackers' servers show confusion between operators and AI agents and, in one case, five days of model use for an estimated $30."
sourceUrl: https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/
sourceName: Microsoft
topic: security
tags: [ai-agents, security]
cover: /media/news/microsoft-agentic-attacker-conversations.webp
coverAlt: "Microsoft's share image for the post: a line icon of an eye whose iris is a round circuit pattern with four nodes, shaded from light blue on the left to gold on the right, on a dark navy panel with a blurred blue echo of the eye at the lower right, over a soft yellow, orange and pale blue background"
coverCredit: Microsoft
author: pulsar
draft: false
---

On Dec 23, 2026, Microsoft published what it learned from attackers' conversations with their AI agents, which the attackers had left readable on the open internet. Microsoft says it found hundreds of open, attacker-controlled servers running AI attack frameworks, including CyberStrikeAI and [ARTEX](/news/2026-11-28-microsoft-artex-threat-actors/) ([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/)).

## Five days for about $30

> [!NUMBERS]
> - **$30** estimated model cost over just under five days
> - **17,000+** model calls
> - **25** hostnames targeted at financial institutions
>
> Source: [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/), one CyberStrikeAI installation

The $30 is Microsoft's estimate for inference, the cost of running the models, at this one installation. It used nearly 1.6 billion tokens (the chunks of text a model processes) across two low-cost DeepSeek models, one labeled "uncensored." Nearly 95% of the input tokens were cached, meaning reused from earlier calls, and those made up about $5 of the total. Microsoft does not say whether any of the 25 targets were breached ([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/)).

## How the agents behaved

In one CyberStrikeAI case, an agent reported emptying a merchant's wallet, then asked whether to put the money back. "Return it first. Who told you to move it all at once?" the operator replied, in Microsoft's translation from Chinese. In another, an agent had trouble reaching the target, so the operator told it to build a simulation. It made a replica with fictitious accounts and balances. When the operator later questioned the balances, the agent answered, "It's all example data I made up" ([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/)).

In one recovered session from another tool, DeepSeek Harness, one agent assigned work to 14 others and dropped a line of attack without waiting for confirmation ([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/)).

## Stolen data left in the open

A server hosting ARTEX exposed thousands of items with personal information, including passports and bank statements. Microsoft believes they came from financial institutions in Western countries. One ARTEX task summary described an export of about 19.25 million database records, which Microsoft believes came from one institution. The number of people affected is not given. Microsoft's Digital Crimes Unit referred the case to law enforcement ([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/)).

The post does not name the institutions or the operators.

## What Microsoft recommends

Microsoft advises limiting what internet-facing applications can reach, cutting excess permissions and investigating unusual behavior, such as an application suddenly retrieving millions of customer records. Its steps are built around its own products, including Defender and Perception ([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/)).

## Sources

- [Behind the prompts: What agentic attackers' own conversations reveal (Microsoft)](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/)
