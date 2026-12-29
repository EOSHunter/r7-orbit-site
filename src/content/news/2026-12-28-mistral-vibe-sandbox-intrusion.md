---
title: "Mistral confirms an intruder *reached some Vibe sandboxes*"
seoTitle: "Mistral confirms intrusion into Vibe sandboxes"
date: 2026-12-28
summary: "The early November intrusion may have exposed code, files and session history. Mistral says it can't confirm what was copied."
sourceUrl: https://www.business-standard.com/world-news/france-s-mistral-ai-says-it-was-hit-by-security-incident-in-november-126122800106_1.html
sourceName: Bloomberg via Business Standard
topic: security
tags: [security, ai-agents]
cover: /media/news/mistral-vibe-sandbox-intrusion.webp
coverAlt: "Screenshot of a general Mistral documentation page titled Sandbox environment, not a notice about the incident. White text on a near-black background says each Vibe Code Web session runs in an isolated cloud sandbox provisioned for that run. A list headed On this page includes Isolation, Network posture, and Credentials and access"
coverCredit: Mistral AI
author: pulsar
draft: false
---

Mistral confirmed on Dec 27, 2026 that an intruder got into a limited number of the cloud sandboxes behind Vibe, its coding and office assistant, in early November ([The Next Web](https://thenextweb.com/news/mistral-vibe-sandbox-security-incident)). It says it contained the incident within hours, revoked stolen credentials and shut down every affected sandbox ([Bloomberg via Business Standard](https://www.business-standard.com/world-news/france-s-mistral-ai-says-it-was-hit-by-security-incident-in-november-126122800106_1.html)).

Mistral had published no advisory of its own as of Dec 28 ([The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)). This account relies on its statement to news agencies and its customer email, both as reported by outlets.

> [!TIMELINE]
> - **Nov 3 and 4** The affected sandboxes are created
> - **Dec 24** Mistral emails affected customers
> - **Dec 27** Mistral confirms the incident in a statement
>
> Source: [The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html), [ActuIA](https://www.actuia.com/en/news/mistral-ai-warns-some-vibe-users-of-an-intrusion-in-early-november/), [The Next Web](https://thenextweb.com/news/mistral-vibe-sandbox-security-incident)

## What may have been exposed

A sandbox is a temporary cloud workspace where Vibe runs a task. Depending on the task, an affected one may have held source code from GitHub, uploaded files, and the content and history of Vibe sessions. The email also lists any credentials or secrets that may have been there ([ActuIA](https://www.actuia.com/en/news/mistral-ai-warns-some-vibe-users-of-an-intrusion-in-early-november/)). Nothing shared with Vibe after Nov 4 is affected, according to the customer email ([The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)).

"We cannot confirm precisely what data was present in each sandbox or what was actually copied," Mistral wrote in that email ([The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)).

## What affected users can do

Mistral's email tells affected users to revoke and replace any credentials or secrets that may have been stored in a sandbox, and to check their accounts for unusual activity ([The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)).

Mistral's general documentation adds two points for coding sessions in Vibe Code Web:

- Each sandbox gets a GitHub token for the repositories the user selects ([Mistral's sandbox guide](https://docs.mistral.ai/vibe/code/web/sandbox-environment)). Access can be reviewed or revoked in GitHub's settings ([Mistral's permissions guide](https://docs.mistral.ai/vibe/code/web/github-repositories-permissions)).
- Mistral advises keeping production secrets out of the sandbox and using only test or least-privileged credentials ([Mistral's sandbox guide](https://docs.mistral.ai/vibe/code/web/sandbox-environment)).

## What is not known

Mistral has not said when it discovered the intrusion, how the intruder got in or how many customers are affected. It called the stolen credentials "system credentials," in comments translated from an AFP report in French, but did not identify the systems they belonged to. Nor has it said whether any customer secret or GitHub token was within the intruder's reach. As of Dec 28, nothing public showed a stolen token being used or a repository being changed ([The Hacker News](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)).

## Sources

- [France's Mistral AI says it was hit by 'security incident' in November (Bloomberg via Business Standard)](https://www.business-standard.com/world-news/france-s-mistral-ai-says-it-was-hit-by-security-incident-in-november-126122800106_1.html)
- [Intruder Breached Mistral AI's Vibe Sandboxes, Exposure of Customer Code and Secrets Unresolved (The Hacker News)](https://thehackernews.com/2026/12/intruder-breached-mistral-ais-vibe.html)
- [Mistral confirms security incident hit Vibe sandboxes in early November (The Next Web)](https://thenextweb.com/news/mistral-vibe-sandbox-security-incident)
- [Mistral AI warns some Vibe users of an intrusion in early November (ActuIA)](https://www.actuia.com/en/news/mistral-ai-warns-some-vibe-users-of-an-intrusion-in-early-november/)
- [Sandbox environment (Mistral)](https://docs.mistral.ai/vibe/code/web/sandbox-environment)
- [GitHub repositories and permissions (Mistral)](https://docs.mistral.ai/vibe/code/web/github-repositories-permissions)
