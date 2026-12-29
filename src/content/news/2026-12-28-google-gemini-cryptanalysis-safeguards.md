---
title: "Google starts blocking Gemini from helping *break cryptography*"
seoTitle: "Gemini gets safeguards against code-breaking"
date: 2026-12-28
summary: "New safeguards are rolling out on Gemini Carbon and Neon. Google DeepMind says defensive work still runs, but some valid requests may be refused."
sourceUrl: https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/
sourceName: Google DeepMind
topic: policy
tags: [google, security, ai-policy]
cover: /media/news/google-gemini-cryptanalysis-safeguards.webp
coverAlt: "Google DeepMind's share image: a black four-pointed Gemini star at the top left of a white background, with the words \"Dedicated cryptanalysis safeguards for Gemini\" in large black text below it"
coverCredit: Google DeepMind
author: pulsar
draft: false
---

Google DeepMind said on Dec 27, 2026 that it has started rolling out safeguards to stop its latest Gemini models, currently Carbon and Neon, from helping people break widely used cryptography ([Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)). Cryptography is the math that keeps data and messages private.

> [!TIMELINE]
> - **Dec 2, 2026** US agencies urge a faster move to post-quantum cryptography
> - **Dec 3, 2026** Google publishes its support for that guidance
> - **Dec 8, 2026** Anthropic bars using Claude to develop new cryptographic attacks
> - **Dec 27, 2026** Google DeepMind announces the Gemini safeguards
>
> Source: [Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/), [Google](https://blog.google/innovation-and-ai/technology/safety-security/post-quantum-cryptography-statement/), [Anthropic](https://claude.com/changelog/cyber-safeguards-cryptanalysis)

## What is blocked

Google DeepMind lists three uses it wants to prevent ([Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)):

- Breaking widely used cryptographic schemes
- Weakening the "hardness assumptions" behind cryptography, that certain math problems are too hard to solve
- Narrowing the gap between complexity classes (groups of problems sorted by difficulty) in ways that affect cryptography

## What still works

Developers can still use Gemini to move code to post-quantum cryptography, which is designed to resist quantum computers. Security reviews, textbook study of cryptanalysis (the study of breaking codes), and writing and checking math proofs also remain available. The company says its guardrails "can occasionally result in unnecessary refusals" and that it is working to reduce them ([Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)).

## The policy change

Google DeepMind says it "will be updating" Google's Generative AI Prohibited Use Policy to make it "even more explicit" that using its models to reduce the security of widely used cryptography is prohibited. It gives no date ([Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)).

As of Dec 28, the [current policy](https://policies.google.com/terms/generative-ai/use-policy) doesn't mention cryptography. Neither does a [preview of the version](https://policies.google.com/terms/generative-ai/use-policy/update) that takes effect Jan 5, 2027. The pages don't say whether that is the update Google DeepMind means.

## Background and open questions

Google and seven other companies (Amazon, Anthropic, Apple, Cloudflare, Microsoft, OpenAI and Oracle) backed the US guidance ([Google](https://blog.google/innovation-and-ai/technology/safety-security/post-quantum-cryptography-statement/)). OpenAI and Anthropic later said their researchers had [found weaknesses in some widely used cryptography](/news/2026-12-06-openai-anthropic-cryptography-statement/), and Anthropic added [a similar rule for Claude](/news/2026-12-09-claude-cryptanalysis-usage-policy/).

Google DeepMind's post gives no figures for how often valid requests are refused, and it doesn't say whether older Gemini models will get the safeguards ([Google DeepMind](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)).

## Sources

- [Dedicated cryptanalysis safeguards for Gemini (Google DeepMind)](https://deepmind.google/blog/dedicated-cryptanalysis-safeguards-for-gemini/)
- [Generative AI Prohibited Use Policy, preview of the Jan 5, 2027 version (Google)](https://policies.google.com/terms/generative-ai/use-policy/update)
- [Generative AI Prohibited Use Policy, current version (Google)](https://policies.google.com/terms/generative-ai/use-policy)
- [Supporting the U.S. government's guidance on post-quantum cryptography (Google)](https://blog.google/innovation-and-ai/technology/safety-security/post-quantum-cryptography-statement/)
- [Updates to our Usage Policy and cyber safeguards for cryptanalysis (Anthropic)](https://claude.com/changelog/cyber-safeguards-cryptanalysis)
