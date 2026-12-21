---
title: "Claude API's MCP connector can now pass *tool images* to Claude"
seoTitle: "Claude API MCP connector gets tool images"
date: 2026-12-21
summary: "With a new beta header, Claude receives the images an MCP tool returns, such as charts or screenshots, and the API response includes them."
sourceUrl: https://platform.claude.com/docs/en/release-notes/overview
sourceName: Anthropic
topic: tools
tags: [ai-agents, anthropic, claude]
cover: /media/news/claude-api-mcp-tool-images.webp
coverAlt: "Screenshot of the Claude Platform Docs MCP connector page in its dark theme, at the section \"Get images from MCP tools (beta)\": the line telling you to send mcp-client-2026-11-21 as your only MCP beta header, an amber warning box that an image from an MCP server reaches Claude before your code can inspect it and can contain text meant to steer Claude, and a Python example that asks \"Chart our revenue by quarter.\" with betas set to mcp-client-2026-11-21; left navigation with MCP selected, and an on-this-page list on the right with \"Get images from MCP tools (beta)\" highlighted."
coverCredit: Anthropic
author: pulsar
draft: false
---

On Dec 18, 2026, Anthropic launched images from MCP tools in beta for the Claude API's MCP connector. With the `mcp-client-2026-11-21` beta header, Claude receives the images a tool returns, and the response includes them in the `mcp_tool_result` block ([Anthropic](https://platform.claude.com/docs/en/release-notes/overview)).

> [!NOTE]
> Send `mcp-client-2026-11-21` as your only MCP beta header. A request that combines it with another `mcp-client` header returns a 400 error ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector#mcp-tool-images)).

## What happened

Some tools on MCP servers return images, such as charts or screenshots ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector#mcp-tool-images)). The docs list three beta headers, each turning on a different version of the connector, and only the newest passes images on ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector#mcp-tool-images)):

| Beta header | Pinned tool lists | Images from tools |
|---|---|---|
| `mcp-client-2026-11-21` | Yes | Yes, except images the API leaves out |
| `mcp-client-2026-09-15` | Yes | No |
| `mcp-client-2025-11-20` | No | No |

## How to use it

Each image arrives in the `mcp_tool_result` block's content as a base64 image block, next to any text blocks. The response can start with `mcp_tool_listing` blocks, so the docs say to find the result block by its type ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector#mcp-tool-images)).

To continue the conversation, send the assistant message back unchanged and keep sending `mcp-client-2026-11-21`. With any other `mcp-client` header, a request with an image in an `mcp_tool_result` block returns a 400 error. Images sent back count toward the request's image limits ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector#mcp-tool-images)).

## When images are left out

A left-out image becomes a text block saying so, and the response continues. The API always leaves images out when the request lacks the new header, when the tool reports an error, with Claude Mythos Preview or a Claude 4.7 or earlier model, and on a Microsoft Foundry deployment hosted on Azure. It can also leave them out for animated or very small images, formats other than JPEG, PNG, GIF or WebP, too many or too large images, and organizations using zero data retention, among other cases ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector#mcp-tool-images)).

## The prompt-injection caution

An image from an MCP server reaches Claude before your code can inspect it, and it can contain text meant to steer Claude. Anthropic's advice is to connect only servers you trust ([Anthropic](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector#mcp-tool-images)). Neither source gives a date for the feature leaving beta or mentions a pricing change.

## Sources

- [Claude Platform release notes (Anthropic)](https://platform.claude.com/docs/en/release-notes/overview)
- [MCP connector: Get images from MCP tools (Anthropic)](https://platform.claude.com/docs/en/agents-and-tools/mcp-connector#mcp-tool-images)
