---
title: "Google tells AI agents to reach *Workspace data* through MCP or its CLI"
seoTitle: "Google requires MCP or CLI for Workspace agents"
date: 2026-11-29
summary: "Workspace MCP servers and the Workspace CLI are generally available, and from Feb 1, 2027 AI agents must use them instead of calling Workspace REST APIs."
sourceUrl: https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html
sourceName: Google
topic: tools
tags: [ai-agents, google]
cover: /media/news/google-workspace-mcp-agents.webp
coverAlt: "Screenshot of the Google Workspace Updates blog on a white background: the multicolour Google G logo top left, links for Products, For Admins, Help Center and Release Calendar beside a blue Subscribe button, the centered Google Workspace Updates masthead with the line \"This official feed from the Google Workspace team provides essential information about new features and improvements for Google Workspace customers\", a category bar (Comms & Meetings, Content & Collaboration, Gemini, Admin & Security, Education, More, a Search blog box), then the date November 24, 2026 and the large headline \"Simplifying agent access while keeping organizations in control: MCP servers, CLI, standardized usage\" cut off at the bottom, and on the right the opening paragraph with links for the Workspace MCP servers, Workspace CLI, standardized usage tiers and Workspace AI Tools Addendum, a subheading about governed Workspace MCP servers and the Workspace CLI, and the start of the bullet on Workspace MCP servers"
coverCredit: Google
author: pulsar
draft: false
---

Google made its Workspace MCP servers and the Workspace CLI generally available on Nov 24, 2026, and said AI agents must use them to reach Workspace data instead of calling the Workspace REST APIs directly ([Google](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)). MCP, the Model Context Protocol, is an open standard for letting AI agents call outside tools.

> [!TIMELINE]
> - **Nov 24, 2026** MCP servers, CLI and usage tiers announced, rolling out to all domains within two weeks
> - **Feb 1, 2027** Technical enforcement of the MCP or CLI requirement for AI agents begins
> - **Apr 1, 2027** Scaled tier billing begins for the Gmail, Calendar and Drive APIs, the CLI and the MCP servers
>
> Source: [Google](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)

## What changes

The Google-hosted MCP servers give cloud and web-based agents pre-built tools across Gmail, Google Drive, Docs, Sheets, Slides, Calendar, Chat and Tasks, with Keep "coming soon." The CLI brings the same tools to developer terminals, VMs and containerized sandboxes, with packaged agent skills, dynamic command discovery and scoped sign-in ([Google](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)). Google says both cut token costs and latency compared with pulling raw data through REST.

The Workspace APIs, MCP servers and CLI now have two usage tiers, starting with Gmail, Drive and Calendar. Standard has no cost and published rate limits; Scaled is for projects that need higher limits and charges only for usage above daily free allowances. Google says over 99% of active developers stay within Standard ([Google](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)). The post does not list the Standard limits or the Scaled prices.

A new Workspace AI Tools Addendum prohibits storing certain Workspace-derived data for extended periods and using agents to scrape the APIs. Admins can set rules that make users confirm sensitive actions, such as sharing data, and existing DLP (data loss prevention) rules and audit logs cover agent actions ([Google](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)).

## What agent builders need to do

Google asks developers to move agents from REST to the MCP servers or CLI before Feb 1, 2027, and to turn on the agent setting (`is_agentic`) on their agents' OAuth clients, with a separate client for non-agent features. A new dashboard shows each project's usage against Standard limits. A Workspace admin can mark over-limit projects used only inside the organization as internal; for others, a billing admin can switch to the Scaled tier. Otherwise they drop to Standard limits on Apr 1, 2027 ([Google](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)).

## Sources

- [Simplifying agent access while keeping organizations in control: MCP servers, CLI, standardized usage tiers, and admin policies (Google)](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)
