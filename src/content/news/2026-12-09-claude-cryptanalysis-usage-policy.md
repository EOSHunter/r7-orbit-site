---
title: "Anthropic bars using Claude to find *new ways to break* cryptography"
seoTitle: "Claude Usage Policy adds a cryptanalysis ban"
date: 2026-12-09
summary: "Claude's Usage Policy now bars developing new ways to break widely used cryptography. Safeguards are live on Opus 5.5, Fable 5.2 and Mythos 5.2."
sourceUrl: https://claude.com/changelog/cyber-safeguards-cryptanalysis
sourceName: Anthropic
topic: policy
tags: [anthropic, claude, security, ai-policy]
cover: /media/news/claude-cryptanalysis-safeguards.webp
coverAlt: "Anthropic's share image for the changelog post: a simple drawing of a hand, in black outline, holding a white key upright, on a flat pale lavender background"
coverCredit: Anthropic
author: pulsar
draft: false
---

On Dec 8, 2026, Anthropic updated its Usage Policy to prohibit using Claude to develop novel or improved methods to break widely used cryptography, or to solve the math problems that cryptography's security relies on ([Anthropic](https://claude.com/changelog/cyber-safeguards-cryptanalysis)). It also expanded the safeguards that enforce the rule, and they are live on Claude Opus 5.5, Fable 5.2 and Mythos 5.2 ([Anthropic](https://claude.com/changelog/cyber-safeguards-cryptanalysis)).

> [!NUMBERS]
> - **0.006%** of sessions on Opus: Anthropic expects the safeguards to affect less than this
> - **3** models with the safeguards live: Opus 5.5, Fable 5.2 and Mythos 5.2
>
> Source: [Anthropic](https://claude.com/changelog/cyber-safeguards-cryptanalysis)

## What is now blocked

The safeguards cover research aimed at new ways to break widely used cryptography, such as attacks on today's standard algorithms, on their post-quantum replacements, or on the design of secure communication protocols ([Anthropic](https://claude.com/changelog/cyber-safeguards-cryptanalysis)). The new Usage Policy section, "Do Not Develop Cryptographic Attacks", took effect Dec 8, 2026 ([Anthropic](https://www.anthropic.com/legal/aup)). The rule applies to all customers, including those in the Cyber Verification Program, and requests the safeguards affect will soon show under a "cryptanalysis" category ([Anthropic](https://claude.com/changelog/cyber-safeguards-cryptanalysis)).

## What still works

Anthropic says the change is not meant to restrict adding encryption to an app, developing quantum algorithms that have nothing to do with cryptography, or finding bugs in cryptography code. Fixing outdated cipher suites or weak random seeds, and updating code to current best practices, should still work ([Anthropic](https://claude.com/changelog/cyber-safeguards-cryptanalysis)). The policy itself says it does not prohibit learning about, teaching or explaining published work, using or implementing cryptography, designing new cryptographic schemes, or unrelated math research, as long as none of it is used for the attacks the section prohibits ([Anthropic](https://www.anthropic.com/legal/aup)).

## False positives

Anthropic says the safeguards may block some work the policy allows, including the design of new cryptography and math research that overlaps with it, such as number theory and computational complexity theory. To report a request that was flagged by mistake, use `/feedback` in Claude Code ([Anthropic](https://claude.com/changelog/cyber-safeguards-cryptanalysis)).

## Background and open questions

The change follows the Dec 5 joint statement in which Anthropic and OpenAI said their researchers had found weaknesses in some widely used cryptography and that they were adding safeguards to their models ([Anthropic](https://www.anthropic.com/news/joint-statement-cryptography); [our item](/news/2026-12-06-openai-anthropic-cryptography-statement/)). The changelog does not say how a session is counted, whether Claude Haiku or Sonnet models are covered, or when the "cryptanalysis" category will appear. The Block reports that it is unclear how much cryptography research Anthropic continues internally ([The Block](https://www.theblock.co/news/markets/2026-12-08-anthropic-bans-claude-use-cryptography-451592)).

## Sources

- [Updates to our Usage Policy and cyber safeguards for cryptanalysis (Anthropic)](https://claude.com/changelog/cyber-safeguards-cryptanalysis)
- [Usage Policy (Anthropic)](https://www.anthropic.com/legal/aup)
- [Joint statement from Anthropic and OpenAI on recent advances in cryptography (Anthropic)](https://www.anthropic.com/news/joint-statement-cryptography)
- [Anthropic bans use of Claude to develop new ways to break cryptography (The Block)](https://www.theblock.co/news/markets/2026-12-08-anthropic-bans-claude-use-cryptography-451592)
