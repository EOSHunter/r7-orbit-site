---
title: "JFrog finds 40+ Hugging Face repos *built to probe AI servers*"
seoTitle: "JFrog: Hugging Face repos built to probe servers"
date: 2026-12-27
summary: "The files tested ways to steal secrets from systems that load shared AI models. JFrog has not confirmed that any system was compromised."
sourceUrl: https://research.jfrog.com/post/hf-commit-history-exposed-an-attackers-ai-infrastructure-testing-lab/
sourceName: JFrog
topic: security
tags: [security]
cover: /media/news/jfrog-hugging-face-lora-probes.webp
coverAlt: "Screenshot of a JFrog Security Research article titled: Hugging Face's Commit History Exposed an Attacker's AI Infrastructure Testing Lab. The byline reads Ofri Ouzan, JFrog Security Researcher, 23 Dec, 2026. The opening paragraphs describe more than 40 systematically named repositories and say several indicators point to fal.ai as the intended target"
coverCredit: JFrog
author: pulsar
draft: false
---

JFrog Security Research said on Dec 23, 2026 that it had found more than 40 Hugging Face repositories built to test attacks on servers that download and load AI models ([JFrog](https://research.jfrog.com/post/hf-commit-history-exposed-an-attackers-ai-infrastructure-testing-lab/)). The campaign appears aimed at systems that process LoRA models, small add-ons that adapt a larger model. JFrog says several indicators point to fal.ai as the intended target, but it can't confirm a compromise.

> [!NUMBERS]
> - **40** repositories published by one new account on Dec 20
> - **2** accounts linked to the campaign
> - **15** environment variables collected by one payload
>
> Source: [JFrog](https://research.jfrog.com/post/hf-commit-history-exposed-an-attackers-ai-infrastructure-testing-lab/)

## What the files tried

[JFrog's report](https://research.jfrog.com/post/hf-commit-history-exposed-an-attackers-ai-infrastructure-testing-lab/) describes several kinds of test:

- **Pickle files**, a Python format that can run code when loaded. These were written to collect environment variables, which can hold cloud credentials and API keys, and send them to an outside address.
- **Server-side request forgery probes**, which try to make a server send requests to its own internal services or its cloud provider's metadata service.
- **Injection strings** placed in model descriptions and settings.
- **Malformed SafeTensors files**, which test how a server reads that model format.

JFrog did not establish that the injection strings or malformed files worked against the targeted service.

## Swapping a file after the check

In one repository, files were switched between valid model data and a malicious pickle under the same name. JFrog says this resembles a test of whether a server checks one version of a file and then loads another. The commits don't prove that the targeted service has that weakness ([JFrog](https://research.jfrog.com/post/hf-commit-history-exposed-an-attackers-ai-infrastructure-testing-lab/)).

> [!TIMELINE]
> - **Dec 20, 13:45:06 UTC** One valid file is pointed at the pickle
> - **Dec 20, 13:47:18 UTC** The valid file returns
> - **Dec 20, 13:47:35 UTC** The pickle is back, 17 seconds later
>
> Source: [JFrog](https://research.jfrog.com/post/hf-commit-history-exposed-an-attackers-ai-infrastructure-testing-lab/)

## What is not known

One account was created on Dec 20. The other dates from July 2023 and has a long publishing history. JFrog connects them through a shared collection address and matching model cards, but can't say who controls them. One operator may run both, or someone may have gained unauthorized access to the older one ([JFrog](https://research.jfrog.com/post/hf-commit-history-exposed-an-attackers-ai-infrastructure-testing-lab/)).

JFrog found no sign in the repositories of an approved assessment, but says independent research and unauthorized testing can use similar techniques. [The Hacker News](https://thehackernews.com/2026/12/researchers-uncover-40-hugging-face.html) also reports that the exact goals remain unclear.

## Sources

- [Hugging Face's Commit History Exposed an Attacker's AI Infrastructure Testing Lab (JFrog)](https://research.jfrog.com/post/hf-commit-history-exposed-an-attackers-ai-infrastructure-testing-lab/)
- [Researchers Uncover 40+ Hugging Face Repositories Used to Test Attacks on AI Infrastructure (The Hacker News)](https://thehackernews.com/2026/12/researchers-uncover-40-hugging-face.html)
