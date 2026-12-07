---
title: "FBI lists ARTEX fingerprints and *102 IP addresses* in a new warning"
seoTitle: "FBI PSA lists ARTEX fingerprints and 102 IPs"
date: 2026-12-07
summary: "The FBI updated its warning on AI-driven attacks that use ARTEX, with fingerprints to look for, 102 IP addresses and steps for defenders."
sourceUrl: https://www.ic3.gov/PSA/2026/PSA261205
sourceName: FBI
topic: security
tags: [ai-agents, security]
cover: /media/news/fbi-artex-super-intelligence-psa.webp
coverAlt: "Screenshot of the FBI announcement: a blue banner with the FBI seal, the words Federal Bureau of Investigation and a red stripe reading Public Service Announcement, then on white the line Alert Number I-120526-PSA, 05 December 2026, the title Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector, and the start of the first paragraph"
coverCredit: FBI
author: pulsar
draft: false
---

The FBI published a Public Service Announcement on Dec 5, 2026, with updated signs and indicators for attacks run with what it calls "Super Intelligence (SI)", through ARTEX and other SI frameworks ([FBI](https://www.ic3.gov/PSA/2026/PSA261205)). It says attackers have run these campaigns against organizations worldwide since at least October 2026, across critical infrastructure sectors that include government and law enforcement ([FBI](https://www.ic3.gov/PSA/2026/PSA261205)).

> [!TIMELINE]
> - **Oct 2026** SI-enabled campaigns are under way, by the FBI's count "since at least" this month
> - **Nov 13** The FBI releases "Threat Overview of ARTEX Autonomous Penetration Testing Framework"
> - **Dec 5** The FBI publishes alert I-120526-PSA with updated signs and indicators
>
> Source: [FBI](https://www.ic3.gov/PSA/2026/PSA261205)

## What happened

The FBI says attackers use ARTEX and similar frameworks to run AI agents through an intrusion, from reconnaissance to taking data out. Signs it gives for ARTEX include ([FBI](https://www.ic3.gov/PSA/2026/PSA261205)):

- Rapid bursts of network traffic, and queries to several different APIs in quick succession (the FBI says other agentic SI frameworks may do this too)
- The word "artex" in user agents, such as "artex-auth-pentest", and in file names
- Account names created within seconds

The PSA lists 102 IP addresses. The FBI calls them historically observed infrastructure and asks defenders to vet them before blocking, since cloud addresses can be reassigned ([FBI](https://www.ic3.gov/PSA/2026/PSA261205)).

## What defenders are told to do

The FBI's recommendations include these steps ([FBI](https://www.ic3.gov/PSA/2026/PSA261205)):

- Set containment, such as revoking compromised credentials and isolating systems, to run automatically, with staff review after
- Replace permanent machine credentials with short-lived tokens limited to one task
- Bar internal AI tools that read outside data (emails, vendor invoices, customer tickets) from making payments, changing records or changing settings without a person's approval, since hidden prompts can trick them
- Run automated testing to find privilege-escalation routes before attackers do
- Cut what is reachable from the internet and move enterprise apps behind Zero Trust access

## Why it matters

The FBI says these attacks chain several small misconfigurations to gain administrative control, and move faster than human attackers ([FBI](https://www.ic3.gov/PSA/2026/PSA261205)). The Hacker News reports that CISA separately names ARTEX with four other tools it calls agentic offensive frameworks: Cairn, PentAGI, HexStrike and Cyber Strike AI ([The Hacker News](https://thehackernews.com/2026/12/fbi-warns-hackers-are-using-autonomous.html)). Microsoft described how ARTEX works in [its Nov 25 report](/news/2026-11-28-microsoft-artex-threat-actors/). The PSA does not say how many organizations were attacked, name victims or attribute the attacks to any group.

## Sources

- [Cyber Actors Use Super Intelligence to Automate Attacks Against US Government and Private Sector (FBI)](https://www.ic3.gov/PSA/2026/PSA261205)
- [FBI Warns Hackers Are Using Autonomous AI to Attack Government and Critical Infrastructure (The Hacker News)](https://thehackernews.com/2026/12/fbi-warns-hackers-are-using-autonomous.html)
