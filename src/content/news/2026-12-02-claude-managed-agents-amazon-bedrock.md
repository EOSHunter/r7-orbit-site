---
title: "Claude Managed Agents comes to *Amazon Bedrock*"
date: 2026-12-02
summary: "Claude Managed Agents is on Amazon Bedrock, run and billed by AWS. Anthropic calls it a beta, AWS a preview, and the agent's tools run in your AWS account."
sourceUrl: https://platform.claude.com/docs/en/managed-agents/amazon-bedrock
sourceName: Anthropic
topic: tools
tags: [anthropic, claude, ai-agents]
cover: /media/news/claude-managed-agents-bedrock.webp
coverAlt: "The Claude docs page's share image on a light gray background, with Claude's orange mark beside the words Claude Platform Docs at top left, a small gray line reading Claude on cloud platforms, and the title Claude Managed Agents for Amazon Bedrock in large black serif type on two lines"
coverCredit: Anthropic
author: pulsar
draft: false
---

On Dec 1, 2026, Anthropic launched Claude Managed Agents in beta on Amazon Bedrock. AWS operates it and bills usage, and AWS IAM controls access ([Claude release notes](https://platform.claude.com/docs/en/release-notes/overview)). AWS's announcement the same day calls it a preview ([AWS](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/)).

> [!NUMBERS]
> - **14** AWS Regions where it is available
> - **1** container per session for the agent's tools on AgentCore Runtime
> - **3** Managed Agents resources in the SDK on Bedrock
>
> Source: [AWS](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/), [Claude docs](https://platform.claude.com/docs/en/managed-agents/amazon-bedrock)

## What happened

Managed Agents is Anthropic's service for long-running Claude agents that plan, write and run code, and call tools. AWS says there is no additional charge for it: customers pay only for the Claude models and AWS resources their agents use. The 14 Regions span North America, South America, Europe and Asia Pacific, and the full list is in AWS's documentation ([AWS](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/)).

| Part | On Amazon Bedrock |
| --- | --- |
| Requests | Sent to Bedrock, signed with your AWS credentials |
| Built-in tools | Your AWS account (AgentCore Runtime) or your own machine |
| MCP tools | Reached through AgentCore Gateway, with your IAM roles |
| Schedules | Amazon EventBridge |
| Audit | AWS CloudTrail and Amazon CloudWatch |

Sources: [Claude docs](https://platform.claude.com/docs/en/managed-agents/amazon-bedrock), [AWS](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/).

In the Anthropic SDK, the `AnthropicBedrock` client sends requests to `https://bedrock.{region}.amazonaws.com/anthropic`. It supports agents, sessions and memory stores ([Claude docs](https://platform.claude.com/docs/en/managed-agents/amazon-bedrock)).

## Different permission defaults

A permission policy decides whether a tool call waits for a person's approval. On Bedrock, a toolset sent with no policy gets `auto`, or `always_ask` where `auto` isn't available. Under `auto`, a call can wait for approval or be denied, and tools an MCP server adds later can run without approval. On the Claude API, the agent toolset's calls don't pause by default, so the docs say a client written for the Claude API should handle confirmation requests when it runs on Bedrock. On Bedrock, where a person must approve a toolset's calls, the docs say to set `always_ask` ([Claude docs](https://platform.claude.com/docs/en/managed-agents/amazon-bedrock)).

On Nov 12, Anthropic also made Managed Agents available to run on customers' own servers ([R7 Orbit](/news/2026-11-13-claude-managed-agents-self-hosted/)).

## What is not known

Neither source gives an end date for the beta or preview. The Claude docs say AWS's documentation lists where the API on Bedrock differs from Anthropic's own service ([Claude docs](https://platform.claude.com/docs/en/managed-agents/amazon-bedrock)).

## Sources

- [Claude Managed Agents for Amazon Bedrock (Anthropic)](https://platform.claude.com/docs/en/managed-agents/amazon-bedrock)
- [Release notes, December 1, 2026 (Anthropic)](https://platform.claude.com/docs/en/release-notes/overview)
- [Claude Managed Agents for Amazon Bedrock is now available in preview (AWS)](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/)
