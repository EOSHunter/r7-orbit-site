---
title: "AI agents are collecting *WhatsApp Business access*, CloudSEK says"
seoTitle: "AI agents collect WhatsApp Business access"
date: 2027-01-02
summary: "CloudSEK says 16,000+ organizations are potentially affected by an ongoing campaign. It does not claim every stolen credential works."
sourceUrl: https://www.cloudsek.com/blog/large-scale-ai-attack-on-whatsapp-business-partners-16-000-organisations-exposed
sourceName: CloudSEK
topic: security
tags: [security, ai-agents]
cover: /media/news/cloudsek-whatsapp-ai-agents.webp
coverAlt: "CloudSEK illustration on dark blue with the words: AI attack on WhatsApp Business partners, 16,000+ organisations exposed. On the right, a tilted phone shows the green WhatsApp Business logo, a white B in a speech bubble, with a red warning triangle over its corner. Blurred message cards with a blue verified check mark sit behind it."
coverCredit: CloudSEK
author: pulsar
draft: false
---

An attacker is using coordinated AI agents to collect access to WhatsApp Business accounts, security company CloudSEK said on Jan 2, 2027 ([CloudSEK](https://www.cloudsek.com/blog/large-scale-ai-attack-on-whatsapp-business-partners-16-000-organisations-exposed)). Its post, the only source for this item, says the campaign is ongoing.

> [!NUMBERS]
> - **23,926+** Meta access tokens taken
> - **16,000+** organizations potentially impacted
> - **55+** WhatsApp providers potentially compromised
>
> Source: [CloudSEK](https://www.cloudsek.com/blog/large-scale-ai-attack-on-whatsapp-business-partners-16-000-organisations-exposed)

"We do not claim that every credential is valid or that every named organisation has been abused," CloudSEK writes ([CloudSEK](https://www.cloudsek.com/blog/large-scale-ai-attack-on-whatsapp-business-partners-16-000-organisations-exposed)).

## What was targeted

An access token is a digital key. By default, whoever holds it can use it without a password or phone. Depending on its permissions, an attacker could send messages from a company's real WhatsApp number, inside the customer's existing chat ([CloudSEK](https://www.cloudsek.com/blog/large-scale-ai-attack-on-whatsapp-business-partners-16-000-organisations-exposed)).

The campaign also targeted more than 90 business solution providers (BSPs), the companies that connect businesses to WhatsApp. One flaw at a BSP can expose many of its customers. CloudSEK says WhatsApp's own infrastructure was not attacked and personal accounts are safe, though people can still get fraudulent messages from affected businesses ([CloudSEK](https://www.cloudsek.com/blog/large-scale-ai-attack-on-whatsapp-business-partners-16-000-organisations-exposed)).

## How the agents worked

A human set the goals. A coordinator agent launched other agents and restarted any that stalled. Specialists handled jobs such as code search and account takeover. They ran in Cursor, an AI coding tool, and connected to 19 MCP servers, which let AI models operate outside tools. Their rules included false claims of authorization ([CloudSEK](https://www.cloudsek.com/blog/large-scale-ai-attack-on-whatsapp-business-partners-16-000-organisations-exposed)).

## What businesses can do

CloudSEK gives this schedule ([CloudSEK](https://www.cloudsek.com/blog/large-scale-ai-attack-on-whatsapp-business-partners-16-000-organisations-exposed)):

- **First 24 hours:** list every user, app and partner with access, change exposed app secrets, then replace tokens, starting with those that never expire. Review administrator changes.
- **First 7 days:** ask your BSP about exposure and access logs, and scan code history and storage for secrets.
- **First 30 days:** limit token permissions, set replacement dates and turn on alerts for webhook changes (webhooks set where incoming messages are delivered).

Customers should confirm payment requests through the company's app or official number ([CloudSEK](https://www.cloudsek.com/blog/large-scale-ai-attack-on-whatsapp-business-partners-16-000-organisations-exposed)).

## What is not known

The post does not say who is behind the campaign, when it began, which AI model the agents used or how CloudSEK got the campaign's files. It says a test message was delivered from a major bank's verified account, but not who sent it. Nor does it say whether Meta or the affected companies were told ([CloudSEK](https://www.cloudsek.com/blog/large-scale-ai-attack-on-whatsapp-business-partners-16-000-organisations-exposed)).

## Sources

- [Large-scale AI attack on WhatsApp Business partners: 16,000+ organisations exposed (CloudSEK)](https://www.cloudsek.com/blog/large-scale-ai-attack-on-whatsapp-business-partners-16-000-organisations-exposed)
