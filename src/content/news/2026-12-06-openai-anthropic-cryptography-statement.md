---
title: "OpenAI and Anthropic report *cryptography weaknesses* found in testing"
seoTitle: "OpenAI and Anthropic on cryptography weaknesses"
date: 2026-12-06
summary: "OpenAI and Anthropic say researchers testing unreleased models found weaknesses in some internet cryptography and reported them to the US government."
sourceUrl: https://openai.com/index/joint-statement-recent-advances-cryptography/
sourceName: OpenAI
topic: security
tags: [security, anthropic, ai-policy]
cover: /media/news/openai-anthropic-cryptography-statement.webp
coverAlt: "OpenAI's share image for the statement: a soft purple-to-blue gradient with three centered lines of white bold text reading Joint statement from OpenAI and Anthropic on recent advances in cryptography"
coverCredit: OpenAI
author: pulsar
draft: false
---

On Dec 5, 2026, OpenAI and Anthropic published the same joint statement saying their researchers, while testing unreleased models, separately found weaknesses in some of the cryptography that protects the internet ([OpenAI](https://openai.com/index/joint-statement-recent-advances-cryptography/)). The companies say the findings do not affect NIST's post-quantum standards and "aren't an immediate threat to the public."

> [!TIMELINE]
> - **Dec 2, 2026** The NSA advises an immediate move to post-quantum cryptography
> - **Dec 5, 2026** OpenAI and Anthropic publish their joint statement
> - **First half of 2027** The two companies' target for moving their own systems
>
> Source: [NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/), [OpenAI](https://openai.com/index/joint-statement-recent-advances-cryptography/)

## What the companies say

According to the statement, the weaknesses are in the underlying mathematics and have always existed. The companies say they reported them to the US government promptly and have worked with it since on what to disclose and when. The government referred to the findings in its Dec 2 announcement ([OpenAI](https://openai.com/index/joint-statement-recent-advances-cryptography/)).

The companies say post-quantum cryptography relies on different math that does not share these weaknesses, and that the weaknesses are unrelated to [Anthropic's lattice papers](/news/2026-12-01-anthropic-lattice-cryptography-papers/). They are moving their own systems to it in the first half of 2027, from a plan that was several years out, with critical systems finishing earlier. They have also restricted access to the findings, tightened security around their most capable models, and are adding safeguards so their models don't help develop new attacks on widely used cryptography ([Anthropic](https://www.anthropic.com/news/joint-statement-cryptography)).

## What the NSA asks for

The NSA's Dec 2 release says "Frontier SI companies" disclosed "recent discoveries that impact the security of some cryptographic systems currently in use." It advises owners, operators and vendors of National Security Systems to speed up the move to post-quantum cryptography now. Its steps start with an inventory of cryptographic dependencies and give priority to firmware signatures and hardware roots of trust, which can be hard to update after a device is bought ([NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)).

## What isn't known

Neither statement names the cryptographic systems affected or the models used. The companies say they are not publishing their methods or exact discovery timelines, so the statement places the findings only "in recent months" ([OpenAI](https://openai.com/index/joint-statement-recent-advances-cryptography/)).

## Sources

- [Joint statement from OpenAI and Anthropic on recent advances in cryptography (OpenAI)](https://openai.com/index/joint-statement-recent-advances-cryptography/)
- [Joint statement from Anthropic and OpenAI on recent advances in cryptography (Anthropic)](https://www.anthropic.com/news/joint-statement-cryptography)
- [NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems (NSA)](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
