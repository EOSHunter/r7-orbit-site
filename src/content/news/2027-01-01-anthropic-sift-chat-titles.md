---
title: "Anthropic sent *Claude chat titles* to its fraud vendor by mistake"
seoTitle: "Anthropic sent Claude chat titles to Sift"
date: 2027-01-01
summary: "Titles went to Sift from as early as June 2024, along with some phone locations. Anthropic's engineering head apologized and promised audits."
sourceUrl: https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider
sourceName: Anthropic
topic: security
tags: [anthropic, claude, security]
cover: /media/news/anthropic-sift-chat-titles.webp
coverAlt: "Screenshot of an Anthropic Help Center page titled Chat titles and location data erroneously shared with our fraud prevention provider, marked Updated today. The first paragraph says Anthropic recently discovered that it unintentionally sent chat, project, and artifact titles to Sift, a vendor it uses to detect fake accounts and fraud, and in some limited cases also shared mobile location data. It says the issue is being fixed for all users and Sift is working with Anthropic to delete the data."
coverCredit: Anthropic
author: pulsar
draft: false
---

Anthropic says it unintentionally sent the titles of Claude chats, projects and artifacts to Sift, a vendor it uses to detect fake accounts and fraud. In limited cases it also shared phone location data ([Anthropic](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider)).

## What was shared

Claude writes most chat titles as short summaries, but a title can quote a prompt word for word. Full conversations were not shared, Anthropic says. Some page addresses were, and those could include a pre-filled prompt or, on Claude Console, search text ([Anthropic](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider)).

> [!TIMELINE]
> - **Jun 2024** Title sharing starts on Claude on the web and Claude Desktop, all plans
> - **Sep 2025** First mobile app releases that may have sent location, if the user had allowed access
> - **Jan 2026** Claude Code on the web (until May) and on Claude Desktop
> - **Jul 2026** Last of the affected mobile app releases
> - **Sep 2026** Claude Duet on the web and in Claude Desktop
> - **Dec 2026** End of the listed period for Claude, Claude Duet and Claude Code on Claude Desktop
>
> Source: [Anthropic](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider)

Anthropic says no titles were shared from the Claude API, Claude Code in the terminal, Claude for Government or several other listed services, including Amazon Bedrock ([Anthropic](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider)).

## How it surfaced

Claude user David Bellamy published cached Claude Desktop files. Bellamy says one, dated Sep 11, 2026, shows a readable chat title going to Sift with an account ID and the chat's address ([Bellamy on GitHub](https://github.com/DavidBellamy/claude-sift-beacon-evidence)). OfficeChai reports that Anthropic's notice came after that evidence was public ([OfficeChai](https://officechai.com/ai/anthropic-admits-it-sent-claude-chat-titles-to-fraud-detection-firm-sift-for-two-and-a-half-years/)).

## Anthropic's response

Rahul Patil, who leads engineering at Anthropic, apologized on Dec 31, 2026, for mistakes found while reviewing user privacy and its anti-fraud systems. Patil said Anthropic had disclosed two privacy incidents in the past week and was "too slow in our communication with you" ([Patil on X](https://x.com/AnthropicAI/status/2138823724597948788)). A follow-up post linked the Sift notice and one about a fraud prevention test. An Anthropic employee said on Dec 27 that a [device check in Claude Desktop](/news/2026-12-28-claude-desktop-device-check/) had been turned off.

Anthropic will publish privacy principles, audit its vendors and its own data collection, and add staff, Patil said ([Reuters via KWSN](https://kwsn.com/2026/12/31/anthropic-to-audit-data-practices-vendor-ties-after-privacy-incidents/)).

## What users should do

On iOS or Android, Anthropic says to run app version 1.260709 or later. On the web or desktop, refresh open Claude and Claude Duet tabs and restart Claude Desktop ([Anthropic](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider)).

## What is not known

The notice does not say how many users were affected, when Anthropic found the problem or when Sift will finish deleting the data. Anthropic says Sift has assured it that titles are not used to train Sift's models. The investigation is still open ([Anthropic](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider)).

## Sources

- [Chat titles and location data erroneously shared with our fraud prevention provider (Anthropic)](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider)
- [Apology and privacy commitments (Rahul Patil on X)](https://x.com/AnthropicAI/status/2138823724597948788)
- [Anthropic to audit data practices, vendor ties after privacy incidents (Reuters via KWSN)](https://kwsn.com/2026/12/31/anthropic-to-audit-data-practices-vendor-ties-after-privacy-incidents/)
- [Raw Claude Desktop cache evidence (David Bellamy on GitHub)](https://github.com/DavidBellamy/claude-sift-beacon-evidence)
- [Anthropic Admits It Sent Claude Chat Titles To Fraud Detection Firm Sift For Two And A Half Years (OfficeChai)](https://officechai.com/ai/anthropic-admits-it-sent-claude-chat-titles-to-fraud-detection-firm-sift-for-two-and-a-half-years/)
