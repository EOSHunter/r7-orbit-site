---
title: "AWS previews *managed OpenAI agents* on Amazon Bedrock"
seoTitle: "AWS previews managed OpenAI agents on Bedrock"
date: 2026-12-29
summary: "Amazon Bedrock Managed Agents for OpenAI runs the Codex agent loop as an AWS service. Commands run on compute the customer controls."
sourceUrl: https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/
sourceName: AWS
topic: tools
tags: [ai-agents]
cover: /media/news/amazon-bedrock-managed-agents-openai.webp
coverAlt: "The AWS blog post's share image on a pale gray background, with the white and orange AWS logo on a black square at top left, orange text reading AWS Artificial Intelligence Blog, the title Introducing Amazon Bedrock Managed Agents for OpenAI (preview) in large black type, a smaller line reading Read the blog post, and yellow, orange, blue and gray squares stacked like steps at the right"
coverCredit: AWS
author: pulsar
draft: false
---

On Dec 28, 2026, AWS introduced Amazon Bedrock Managed Agents for OpenAI (BMA) in preview. It runs the agent loop behind OpenAI's Codex products as a managed service, for agents that use OpenAI models ([AWS](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/)). AWS says the two companies developed it jointly ([product page](https://aws.amazon.com/bedrock/managed-agents-openai/)).

> [!NUMBERS]
> - **4** AWS Regions in the preview: Mumbai, N. Virginia, Ohio and Oregon
> - **3** choices for where an agent's commands run, including none
>
> Source: [AWS docs](https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai.html)

## What AWS runs

An agent loop calls the model, runs the tool it asks for, feeds back the result and repeats until the task is done. BMA handles that loop, condenses long histories and can split work among subagents. Model calls and session history stay on Bedrock. A session is kept until the customer deletes it ([AWS](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/)).

## Where commands run

| Environment | What the customer provides |
| --- | --- |
| None | Nothing. The agent can converse and use remote tools, but runs no commands |
| Self-hosted | A machine or container running OpenAI's `codex exec-server` |
| AgentCore runtime | A runtime in their AWS account that contains the same server |

Source: [AWS](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/).

## Access and cost

Requests are signed with AWS IAM role credentials, so no OpenAI API key is needed ([AWS docs](https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai.html)). BMA has no separate charge in preview. Customers pay standard rates for model use and AWS resources ([AWS](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/)).

## Limits and risks

The API follows OpenAI's Agents API, with gaps. Function calling, tool approval and memory across sessions are among the features not available ([AWS docs](https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai-differences.html)).

AWS tells customers to treat documents, web content and tool results as untrusted, because they can carry instructions meant to redirect the agent. It advises keeping a person involved in actions with external effects ([AWS](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/)).

## What is not known

The AWS pages cited here give no end date for the preview, and the docs say BMA "is subject to change" ([AWS docs](https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai.html)). Anthropic's equivalent, Claude Managed Agents, [came to Bedrock on Dec 1](/news/2026-12-02-claude-managed-agents-amazon-bedrock/).

## Sources

- [Introducing Amazon Bedrock Managed Agents for OpenAI (preview) (AWS)](https://aws.amazon.com/blogs/machine-learning/introducing-amazon-bedrock-managed-agents-for-openai-preview/)
- [Amazon Bedrock Managed Agents for OpenAI user guide (AWS)](https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai.html)
- [How BMA differs from OpenAI's Agents API (AWS)](https://docs.aws.amazon.com/bedrock/latest/userguide/bedrock-managed-agents-openai-differences.html)
- [Amazon Bedrock Managed Agents for OpenAI product page (AWS)](https://aws.amazon.com/bedrock/managed-agents-openai/)
