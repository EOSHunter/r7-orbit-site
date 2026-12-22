---
title: "OpenAI gives select security teams *GPT-6.2 Cyber*"
date: 2026-12-22
summary: "GPT-6.2 Cyber goes to select Daybreak Red customers. OpenAI is also offering approved users other models that refuse fewer security tasks."
sourceUrl: https://openai.com/index/introducing-gpt-6-2-cyber/
sourceName: OpenAI
topic: security
tags: [security, ai-agents]
cover: /media/news/openai-gpt-6-2-cyber.webp
coverAlt: "GPT-6.2 in white on black at the left and Cyber in pale orange on glowing amber at the right, divided by a bright curved arc like the edge of a planet. Faint brackets, arrows and the digits 01 float on the amber side."
coverCredit: OpenAI
author: pulsar
draft: false
---

On Dec 21, 2026, OpenAI introduced GPT-6.2 Cyber, which it calls its strongest model for finding exploits, patching the bugs behind them and attacking its own patches to test them ([OpenAI](https://openai.com/index/introducing-gpt-6-2-cyber/)). It follows [GPT-6 Cyber](/news/2026-11-09-openai-gpt-6-cyber-linux-exploits/), released in November.

## Who gets what

Access runs through Daybreak, OpenAI's program for security work, which customers apply to join ([OpenAI](https://openai.com/index/introducing-gpt-6-2-cyber/)).

- **Daybreak Red, select customers:** GPT-6.2 Cyber, including through Amazon Bedrock.
- **Daybreak Red, all customers:** GPT-6.3 Astra with fewer refusals. It still restricts certain offensive security tasks.
- **Daybreak Blue:** a larger set of individuals and companies is invited to test GPT-6 Astra and GPT-6.1 Sol with fewer refusals. The announcement does not offer this group GPT-6.2 Cyber.

## OpenAI's test results

ExploitBench Plus tests whether a model can use a known vulnerability to run its own code in Chrome's renderer, the part of the browser that draws web pages.

> [!CHART] ExploitBench Plus, cases reaching code execution
> - **GPT-6.2 Cyber (max): 82.7%**
> - GPT-6.3 Astra (max): 71.2%
> - Gemini Titanium (xhigh): 63.5%
> - Claude Mythos 5.2 (xhigh): 36.5%
>
> Source: [OpenAI](https://openai.com/index/introducing-gpt-6-2-cyber/). The labels give each model's reasoning effort, which differs: max for OpenAI's two models here, xhigh for the others. Each model had 52 cases.

OpenAI also gives results at maximum reasoning effort on two other tests ([OpenAI](https://openai.com/index/introducing-gpt-6-2-cyber/)):

- **ExploitGym:** GPT-6.2 Cyber succeeded in 78.3% of attempts in the standard configuration and 75.4% in a "Hardened" one, which turns on extra protections common in production software where supported.
- **RemoteExploitBench:** it completed 100% of tasks, which use known vulnerabilities on remote targets in a controlled environment. GPT-6.3 Astra completed 0%. OpenAI says it expects Astra to refuse these requests.

## Working without source code

OpenAI says the model can find flaws in compiled software and firmware (the software built into a device) and patch them directly. In one case it wrote a router firmware patch and confirmed on the device that the original exploit no longer worked ([OpenAI](https://openai.com/index/introducing-gpt-6-2-cyber/)).

OpenAI also reports finding serious flaws in a router, a popular mobile phone, enterprise firewalls and a Wi-Fi access point. It does not name the products, says it redacted sensitive details, and says it is working with maintainers on fixes. These findings are OpenAI's own account ([OpenAI](https://openai.com/index/introducing-gpt-6-2-cyber/)).

## Safeguards and next steps

OpenAI says it tightened account security, improved misuse monitoring and added controls that block high-risk activity even for approved users. It names three risks: compromised accounts, attacks carried out with its models, and copying of their capabilities into models without comparable safeguards ([OpenAI](https://openai.com/index/introducing-gpt-6-2-cyber/)).

In the new year, OpenAI plans to open access to many more defenders and bring more of its latest models to Daybreak Blue. It gives no exact date, and does not say when GPT-6.2 Cyber will reach all Daybreak Red customers ([OpenAI](https://openai.com/index/introducing-gpt-6-2-cyber/)).

## Sources

- [Introducing GPT-6.2 Cyber and cyber-critical models in Daybreak (OpenAI)](https://openai.com/index/introducing-gpt-6-2-cyber/)
