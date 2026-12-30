---
title: "Google says an attacker copied *code for two Gemini models*"
seoTitle: "Attacker copied Gemini 4 code, Google says"
date: 2026-12-30
summary: "The intruder reached a cloud testing environment on Dec 24 and 25. Google does not mention model weights or say how much code was taken."
sourceUrl: https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/
sourceName: Google
topic: security
tags: [google, security]
cover: /media/news/google-gemini-4-code-theft.webp
coverAlt: "Screenshot of Google's post. A white header bar holds the multicolored Google G logo, the headline and search and share icons. Below it, on a pale blue and green background, large dark type reads Unauthorized exfiltration from a testing environment, above the date Dec 29, 2026, a two-sentence introduction, the author names Heather Adkins and Chris Betz, and a Share button"
coverCredit: Google
author: pulsar
draft: false
---

Google said on Dec 29, 2026 that an attacker broke into a standalone cloud testing environment and obtained "copies of code from versions of two widely available AI models" ([Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)). The models are [Gemini 4 Hydrogen](/news/2026-11-13-google-gemini-4-hydrogen/) and [Gemini 4 Carbon](/news/2026-11-12-google-gemini-4-carbon-available/).

> [!TIMELINE]
> - **Dec 24 and 25** The attacker gets into the testing environment
> - **Dec 29** Google publishes its account, and Alphabet signs a filing to US regulators
>
> Source: [Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/), [Alphabet's Form 8-K](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm)

## What Google says happened

The attacker exploited a vulnerability involving an employee credential, according to Google, which gives no further detail on the method. Its security teams have blocked access to the testing environment, and it is working with law enforcement to identify the attacker ([Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)).

Google says it sees no signs of model tampering, insider involvement or unauthorized access to customer, user or training data. It also reports no indication that the attacker accessed its other models, including unreleased ones, and says its products are operating normally ([Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)).

Alphabet, Google's parent company, gave the same details of the incident to the US Securities and Exchange Commission under the heading for material cybersecurity incidents ([Alphabet's Form 8-K](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm)).

Google says it has seen a number of attempts to access, distill or copy the code of AI models, both its own and other companies' ([Google](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)). Distilling means training one model on another's answers ([The Next Web](https://thenextweb.com/news/google-gemini-4-code-stolen-hydrogen-carbon-breach)).

## Code and weights

Google's statement does not mention model weights, the numbers a model learns in training. Model code describes how the model is built. Someone with the weights and enough computing power could run a copy of the model ([The Next Web](https://thenextweb.com/news/google-gemini-4-code-stolen-hydrogen-carbon-breach)).

Juan Andres Guerrero-Saade of the security firm SentinelOne said the theft is less worrying if "code" means the software that runs a trained model. He would be far more concerned if it turned out to mean weights ([ABC News](https://www.abc.net.au/news/2026-12-30/google-gemini-hack-stolen-code/107544416)).

## What is not known

Google has not disclosed the nature of the flaw, exactly what was copied or who was responsible ([The Hacker News](https://thehackernews.com/2026/12/google-confirms-hackers-stole-gemini-4.html)). It doesn't say which versions of the models were involved, and Alphabet's filing gives no cost estimate ([The Next Web](https://thenextweb.com/news/google-gemini-4-code-stolen-hydrogen-carbon-breach)).

## Sources

- [Unauthorized exfiltration from a testing environment (Google)](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)
- [Form 8-K, Item 1.05, Material Cybersecurity Incidents (Alphabet)](https://www.sec.gov/Archives/edgar/data/1652044/000165204426000091/goog-20261224.htm)
- [Google says an attacker stole code from two Gemini AI models (The Next Web)](https://thenextweb.com/news/google-gemini-4-code-stolen-hydrogen-carbon-breach)
- [Google says hacker stole code of two Gemini AI models in data breach (ABC News)](https://www.abc.net.au/news/2026-12-30/google-gemini-hack-stolen-code/107544416)
- [Google Confirms Hackers Stole Gemini 4 AI Model Code in Christmas Cyberattack (The Hacker News)](https://thehackernews.com/2026/12/google-confirms-hackers-stole-gemini-4.html)
