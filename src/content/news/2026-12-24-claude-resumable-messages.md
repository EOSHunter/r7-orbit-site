---
title: "Claude API responses can now *pick up where they stopped*"
seoTitle: "Claude API adds Resumable Messages in beta"
date: 2026-12-24
summary: "Resumable Messages, in beta, lets a Claude response that hits its length or time limit pause and finish in a later request."
sourceUrl: https://platform.claude.com/docs/en/build-with-claude/resumption
sourceName: Anthropic
topic: tools
tags: [anthropic, claude, ai-agents]
cover: /media/news/claude-resumable-messages.webp
coverAlt: "Anthropic's share image for the docs page: a plain pale gray card with the orange Claude starburst and the words Claude Platform Docs at the upper left, and Resumable Messages in large black serif letters below"
coverCredit: Anthropic
author: pulsar
draft: false
---

On Dec 22, 2026, Anthropic launched Resumable Messages in beta on the Claude API ([release notes](https://platform.claude.com/docs/en/release-notes/overview)). A response that stops at `max_tokens`, at the server timeout or with `pause_turn` can return a token, and Claude continues from that point when the app sends it back ([docs](https://platform.claude.com/docs/en/build-with-claude/resumption)).

> [!NUMBERS]
> - **24 hours** before a resumption token expires
> - **60 minutes** default server timeout per request
> - **15 minutes** shortest timeout you can set
>
> Source: [Anthropic](https://platform.claude.com/docs/en/build-with-claude/resumption-requests)

## How to turn it on

Send the `resumption-2026-10-08` beta header and `"resumption": {"type": "enabled"}`. If the response pauses, add its complete blocks to one `assistant` message, put the token in `resumption.token` and send the request again. Leave incomplete blocks out, because the API replays them ([docs](https://platform.claude.com/docs/en/build-with-claude/resumption)).

The SDKs can do this for you on `client.beta.messages` requests, up to a limit you set. In Python ([docs](https://platform.claude.com/docs/en/build-with-claude/resumption#resume-automatically)):

```python
from anthropic import Anthropic, BetaAutoResumeMiddleware

client = Anthropic(middleware=[BetaAutoResumeMiddleware(max_resumes=3)])
```

## What to keep the same

Only a few fields can change between requests, including `max_tokens`, `stream` and `server_timeout_minutes`. Even reordered JSON keys in `tools` or `output_config` can cause an error. The token works only in the organization and workspace that received it ([limits](https://platform.claude.com/docs/en/build-with-claude/resumption-requests)).

## Billing

Every request the API serves is billed, retries included. Earlier output that the model sees on a resuming request is billed as input, but no output counts toward `output_tokens` twice ([pricing](https://platform.claude.com/docs/en/build-with-claude/resumption-pricing)).

## When no token comes back

- Short responses might not get one ([docs](https://platform.claude.com/docs/en/build-with-claude/resumption)).
- Requests with a strict tool or an output format, and some with `stop_sequences`, can pause only directly after a server tool call or result ([limits](https://platform.claude.com/docs/en/build-with-claude/resumption-requests#stops-with-no-token)).
- Message Batches don't support the feature ([docs](https://platform.claude.com/docs/en/build-with-claude/resumption-special-cases#message-batches)).
- If the first request's connection drops, there is nothing to resume, since the token arrives at the end of a response ([troubleshooting](https://platform.claude.com/docs/en/build-with-claude/resumption-troubleshooting)).

## Where it works

On the Claude API, it covers Claude Opus 4.8 and Claude 5 and later models. It is also in beta on Amazon Bedrock, Claude Platform on AWS, Google Cloud and Microsoft Foundry, where the model lists vary ([docs](https://platform.claude.com/docs/en/build-with-claude/resumption#availability)). These pages give no date for the end of the beta.

## Sources

- [Resumable Messages (Anthropic)](https://platform.claude.com/docs/en/build-with-claude/resumption)
- [Claude Platform release notes (Anthropic)](https://platform.claude.com/docs/en/release-notes/overview)
- [Resumable Messages requests and limits (Anthropic)](https://platform.claude.com/docs/en/build-with-claude/resumption-requests)
- [Resumable Messages pricing (Anthropic)](https://platform.claude.com/docs/en/build-with-claude/resumption-pricing)
- [Resumable Messages with other features (Anthropic)](https://platform.claude.com/docs/en/build-with-claude/resumption-special-cases)
- [Resumable Messages troubleshooting (Anthropic)](https://platform.claude.com/docs/en/build-with-claude/resumption-troubleshooting)
