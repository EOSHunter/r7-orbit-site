---
title: "US agencies name the *encryption to replace first* after AI lab findings"
seoTitle: "US names the encryption to replace first"
date: 2026-12-31
summary: "Five agencies list four groups of algorithms to move off. NIST will disallow P-256 and Ed25519 for new signatures and keys after Dec 31, 2027."
sourceUrl: https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/
sourceName: NSA
topic: security
tags: [security, ai-policy]
cover: /media/news/nsa-nist-replace-algorithms-ai.webp
coverAlt: "Screenshot of the statement on the NSA's site. A dark header holds two round agency seals, the name National Security Agency/Central Security Service, a menu and a search box. Below it on white, under the line Press Release, Dec. 30, 2026, a large title reads USG Follow-Up Joint Statement on Post-Quantum Cryptography, above the names of five agencies in capitals and the opening paragraphs"
coverCredit: NSA
author: pulsar
draft: false
---

Five US agencies on Dec 30, 2026 named the cryptographic algorithms to replace first, citing mathematical discoveries by US "frontier SI labs" that put some traditional public key cryptography at risk ([NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/)). The same day, the standards agency NIST moved up its dates for retiring them ([NIST](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)).

> [!TIMELINE]
> - **Dec 30, 2026** Elliptic curves smaller than 384 bits, including P-256 and Ed25519, are deprecated
> - **After Dec 31, 2027** Those curves are disallowed, except for legacy use
> - **After Dec 31, 2028** RSA and curves of 384 bits or more are deprecated
> - **After Dec 31, 2032** Public-key algorithms vulnerable to quantum computers are planned to be generally disallowed
>
> Source: [NIST](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)

## What to replace

The statement lists four groups. It calls the first three the most vulnerable and says they "should be mitigated immediately" ([NSA](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/)):

- DSA, the Digital Signature Algorithm
- Deprecated Diffie-Hellman groups, such as IKE groups 22, 23 and 24
- Pairing-based cryptography on elliptic curves
- Prime field elliptic curves other than P-384 or P-521, such as P-256 and Ed25519, which should be "quickly transitioned"

Curves like P-256 secure most encrypted internet connections today ([The Decoder](https://the-decoder.com/washingtons-latest-encryption-warning-names-the-algorithms-companies-should-replace-first/)).

## What the dates mean

Deprecated algorithms may still be used, with some security risk. Disallowed ones may not. Legacy use still allows checking old signatures and recomputing keys for data that is already protected ([NIST](https://csrc.nist.gov/projects/crypto-transitions/timelines)).

NIST's October plan would have deprecated these curves after 2030 and disallowed them after 2035. The dates set what NIST approves. Whether they bind a given system depends on the laws, contracts and compliance rules that use NIST's guidance ([The Hacker News](https://thehackernews.com/2026/12/nsa-cisa-urge-immediate-action-on-3.html)).

NIST says it has assessed the recent research and remains confident in its post-quantum standards, the replacements: ML-KEM, ML-DSA and SLH-DSA ([NIST](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)).

## What is not known

The "SI labs" in the statement are AI labs. It names none of them, does not describe the findings and documents no attack on a deployed system ([The Hacker News](https://thehackernews.com/2026/12/nsa-cisa-urge-immediate-action-on-3.html)). OpenAI and Anthropic said on Dec 5 that [their researchers had found weaknesses](/news/2026-12-06-openai-anthropic-cryptography-statement/) and reported them to the government.

## Sources

- [USG Follow-Up Joint Statement on Post-Quantum Cryptography (NSA)](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/)
- [Accelerating Cryptographic Algorithm Transition Timelines (NIST)](https://csrc.nist.gov/News/2026/accelerating-cryptographic-algorithm-transition)
- [Transition Timelines, Cryptographic Algorithm Transitions (NIST)](https://csrc.nist.gov/projects/crypto-transitions/timelines)
- [NSA, CISA Urge Immediate Action on 3 Cryptographic Systems After AI Discoveries (The Hacker News)](https://thehackernews.com/2026/12/nsa-cisa-urge-immediate-action-on-3.html)
- [Washington's latest encryption warning names the algorithms companies should replace first (The Decoder)](https://the-decoder.com/washingtons-latest-encryption-warning-names-the-algorithms-companies-should-replace-first/)
