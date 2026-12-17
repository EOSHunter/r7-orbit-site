---
title: "Google limits its Gemini Titanium cyber model *to vetted defenders*"
seoTitle: "Google limits Gemini Titanium to vetted defenders"
date: 2026-12-17
summary: "Google DeepMind's cybersecurity model is open only to approved partners in a new Fairwind Beacon tier. Its test results come from Google and its partners."
sourceUrl: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/
sourceName: Google
topic: security
tags: [google, security, ai-agents]
cover: /media/news/google-gemini-titanium.webp
coverAlt: "Google's image for the announcement: the white four-point Gemini star and the words Gemini Titanium in white at the center, over a glowing blue, softly blurred shield shape with nested outlines on a dark navy background"
coverCredit: Google
author: pulsar
draft: false
---

On Dec 16, 2026, Google introduced Gemini Titanium, a cybersecurity model that approved partners can use through Fairwind Beacon, a new and more tightly governed tier of Google's Fairwind Program ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)).

> [!NUMBERS]
> - **$6** per 1M input tokens
> - **$30** per 1M output tokens
> - **100+** zero-days reported by five early testers in 48 hours
>
> Source: [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)

## Who can get it

Google says Fairwind Beacon is reserved for approved critical infrastructure operators, allied governments, and authorized red-team and security research providers that pass extra review. The core Fairwind tier still serves vetted companies, security teams and vendors with safeguarded Gemini models. Partners that tested it include CrowdStrike, Palo Alto Networks and Zscaler ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)).

## What Google says it does

In a 48-hour early test, five security researchers and research groups used Titanium to find and report more than 100 zero-days (previously unknown flaws) on critical systems, all now going through responsible disclosure.

Google also reports tests by its teams and partners ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)):

- **Chrome:** With CodeMender, Google's bug-finding and patching agent, the model found 140 previously unknown vulnerabilities in Chromium.
- **Wiz:** Inside Red Agent, Wiz's AI penetration tester, it went from a first clue to a proxy bypass that allowed unauthenticated cloud access in 15 minutes, after 370+ earlier agent-hours had found no critical issues.
- **Mandiant:** On a 9-computer test network with 37 vulnerabilities, it found all known privilege escalation paths in under two hours.

On benchmarks, Google reports 92.2% pass@1 on SEC-bench Pro, 63.5% successful Chrome code executions on ExploitBench PLUS and a 99.2% success rate on SRE-Bench, a reverse engineering test. Google also tested prompt injection, hidden instructions in content that try to steer a model.

> [!CHART] Gray Swan Indirect Prompt Injection Benchmark 2.0, attack success rate at 15 attempts (ASR@15, lower is better)
> - **Gemini Titanium: 0.3%**
> - Gemini 4 Neon: 2.3%
>
> Source: [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)

Cyber-misuse controls can be adjusted for authorized testing in Fairwind Beacon, while protections against chemical, biological, radiological and nuclear threats stay on.

## What is not known

Every score and test result above is Google's own, or a partner's as Google reports it, with no independent check cited. Google gives no date for wider access. More partners, government agencies and critical infrastructure providers will get the model in Gemini for business via API as the rollout progresses, and it comes to CodeMender in the coming weeks ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)).

## Sources

- [Advancing frontier cyber defense with Gemini Titanium (Google)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)
