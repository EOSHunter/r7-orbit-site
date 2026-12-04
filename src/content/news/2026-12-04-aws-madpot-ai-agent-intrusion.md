---
title: "AWS decoy logged a *94-action* intrusion attempt"
seoTitle: "AWS decoy logs a 94-action intrusion attempt"
date: 2026-12-04
summary: "AWS says an agent made 94 actions in 12.7 minutes on a decoy MCP server, and exploit attempts on AI software rose about 800% from Q1 to Q3 2026."
sourceUrl: https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence
sourceName: Amazon
topic: security
tags: [security, ai-agents]
cover: /media/news/aws-madpot-ai-agent-intrusion.webp
coverAlt: "The word MadPot in large white letters on black, beside a large pixel-style shape of small orange, green, pink and purple tiles filling the right side"
coverCredit: Amazon
author: pulsar
draft: false
---

On Dec 3, 2026, Amazon Web Services (AWS) published findings from MadPot, its network of honeypots (decoy systems built to attract attackers), including a 94-action intrusion attempt that took 12.7 minutes ([Amazon](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence)).

> [!NUMBERS]
> - **94** actions in the intrusion attempt
> - **12.7** minutes to carry them out
> - **348** milliseconds, at most, from reading tool descriptions to using one
>
> Source: [Amazon](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence)

## What the agent did

The target was a decoy, not a real MCP server ([The Register](https://www.theregister.com/security/2026/12/03/amazon-watched-ai-agent-complete-a-94-action-intrusion-attempt-in-127-minutes/5314115)). The sensor posed as a Model Context Protocol (MCP) server, which offers tools to AI agents. Its fake tools could be used to retrieve cloud credentials and run commands. The agent asked for the tool list, used one to take decoy credentials, tested them, and soon opened a second connection over SSH (a remote login protocol) ([Amazon](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence)).

It then scheduled jobs to keep its access, mapped cloud storage, user accounts and content delivery setups, and requested a key for Amazon Bedrock, AWS's AI model service. It tried five ways to move synthetic data out of the sensor ([Amazon](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence)).

AWS assesses "with moderate confidence" that this was an autonomous AI agent. It cites speed, timing, no syntax errors and correct use of unfamiliar tools ([Amazon](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence)).

## AI software is drawing more attempts

AWS's decoys recorded attempts to exploit known vulnerabilities in widely used AI software rising from roughly 680,000 in Q1 to 6.2 million in Q3 ([Amazon](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence)).

> [!CHART] Exploit attempts against AI software, 2026
> - Q1: 680,000
> - **Q3: 6,200,000**
>
> Source: [Amazon](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence)

AWS puts that rise at about 800%, against roughly 80% for the other technologies it tracks. The median time for an AI-targeted exploit to reach a new AI sensor fell from 19.5 hours in 2024 to 107 minutes in 2026 ([Amazon](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence)).

## Other activity on the decoys

In August 2026, someone tried to write fake tool definitions with hidden instructions to a decoy MCP server. AWS says the person appeared to be testing the technique, never registered the definitions, and no agent was seen reading them. Through a decoy AI model server, AWS also watched a threat actor direct a team of agents in tasks including password guessing ([Amazon](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence)).

## What AWS advises

AWS tells defenders to require authentication on AI endpoints, not expose model servers or MCP servers to the internet without protections, treat agent tools as untrusted code, scan AI software for flaws and monitor model usage per identity ([Amazon](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence)).

## Sources

- [AWS MadPot findings on AI threats (Amazon)](https://www.aboutamazon.com/news/aws/aws-madpot-ai-threat-intelligence)
- [Amazon watched AI agent complete a 94-action intrusion attempt in 12.7 minutes (The Register)](https://www.theregister.com/security/2026/12/03/amazon-watched-ai-agent-complete-a-94-action-intrusion-attempt-in-127-minutes/5314115)
