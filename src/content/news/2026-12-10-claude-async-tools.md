---
title: "Claude can now *keep working* while your tools run"
seoTitle: "Claude async tools are generally available"
date: 2026-12-10
summary: "Apps on the Messages API can mark a slow tool call as running and send the result later, so Claude keeps working. Managed Agents has it in beta."
sourceUrl: https://claude.com/changelog/async-tools-keep-claude-working
sourceName: Anthropic
topic: tools
tags: [anthropic, claude, ai-agents]
cover: /media/news/claude-async-tools.webp
coverAlt: "Anthropic's lead image for the changelog post: two dark code cards on a pale sage-green background. The top card, labeled Messages API · Python, appends a tool_result with status running and the content Started, with the status line highlighted in a rust-red band. The lower card, labeled Messages API · next response, shows Claude's next tool call, edit_file on README.md."
coverCredit: Anthropic
author: pulsar
draft: false
---

On Dec 9, 2026, Anthropic made async tools generally available on the Claude Messages API, so an app can tell Claude a tool is still running and send the result later while Claude keeps working ([Anthropic](https://claude.com/changelog/async-tools-keep-claude-working)). Async tools are also in public beta in Claude Managed Agents ([Anthropic](https://claude.com/changelog/async-tools-keep-claude-working)).

> [!NOTE]
> An app can answer a slow tool call right away with a `tool_result` block whose status is `"running"`, then send the tool's result when it is ready ([Anthropic](https://platform.claude.com/docs/en/release-notes/overview)). A new wait tool, `wait_20261101`, lets Claude wait when it has nothing else to do ([Anthropic](https://claude.com/changelog/async-tools-keep-claude-working)).

## How it works

In Anthropic's example, someone asks Claude to run a 20-minute test suite and write unrelated release notes. The app tells Claude the tests are still running, Claude writes the notes, and when the tests finish the app sends the results so Claude can look into any failures ([Anthropic](https://claude.com/resources/articles/async-tools)).

Developers can keep their existing tool definitions and decide, call by call, which results to send later. Anthropic names running tests, analyzing large datasets and searching across many documents as good uses, as long as Claude has other work to do while the tools run ([Anthropic](https://claude.com/resources/articles/async-tools)). To check a model in code on the Claude API, read its `capabilities.async_tools.supported` value from the Models API ([Anthropic](https://platform.claude.com/docs/en/release-notes/overview)).

## Where it runs

Async tools work with Claude Opus 4.8 and newer models ([Anthropic](https://claude.com/changelog/async-tools-keep-claude-working)).

> [!NUMBERS]
> - **6** platforms where async tools work in the Messages API
> - **3** of them where they also work in Claude Managed Agents
>
> Source: [Anthropic](https://claude.com/resources/articles/async-tools)

They work in both the Messages API and Claude Managed Agents on the Claude Platform, Claude Platform on AWS, and Claude Models on Google Cloud (Anthropic managed). On Amazon Bedrock, Claude Models on Google Cloud (Google managed) and Microsoft Foundry, async tools are available only in the Messages API ([Anthropic](https://claude.com/resources/articles/async-tools)).

In Claude Managed Agents, async tools are turned on by setting `async_tools` to `{"type": "enabled"}` when a session is created ([Anthropic](https://platform.claude.com/docs/en/release-notes/overview)). Claude and its subagents can then keep working while their tools run, and Claude can respond to messages in the meantime ([Anthropic](https://claude.com/resources/articles/async-tools)).

## What is not covered

Async tools are not available in batch requests, or to some organizations and platforms ([Anthropic](https://claude.com/changelog/async-tools-keep-claude-working)). The sources do not say which organizations and platforms are left out, and they do not mention pricing.

## Sources

- [Async tools now keep Claude working (Anthropic)](https://claude.com/changelog/async-tools-keep-claude-working)
- [Keep agents working while they wait for tools (Anthropic)](https://claude.com/resources/articles/async-tools)
- [Claude Platform release notes (Anthropic)](https://platform.claude.com/docs/en/release-notes/overview)
