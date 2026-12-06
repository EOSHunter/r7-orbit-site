---
title: "Claude Enterprise adds *file checks* for uploads on claude.ai"
seoTitle: "Claude Enterprise adds file checks in beta"
date: 2026-12-06
summary: "In beta since Dec 4, an Enterprise organization's own security server can allow or deny some files uploaded on claude.ai before they're stored."
sourceUrl: https://platform.claude.com/docs/en/release-notes/overview
sourceName: Anthropic
topic: security
tags: [anthropic, claude, security]
cover: /media/news/claude-inference-hooks-file-checks.webp
coverAlt: "Screenshot of the File checks (beta) page in Claude Platform Docs, dark theme, under the heading How a file check works: six numbered steps, from a member attaching a file on claude.ai to the AI security server's allow or deny verdict, and below them a flow diagram of the same steps in dark boxes with arrows and a side box for files over the size limit, which are refused with no frame sent"
coverCredit: Anthropic
author: pulsar
draft: false
---

On Dec 4, 2026, Anthropic put File checks for Inference hooks in beta for Claude Enterprise organizations ([Claude release notes](https://platform.claude.com/docs/en/release-notes/overview)). An organization's own AI security server can now allow or deny some files that members upload on claude.ai, before the file is stored or reaches Claude ([Claude docs](https://platform.claude.com/docs/en/manage-claude/inference-hooks-file-checks)).

> [!NOTE]
> Anthropic's docs say a file check "covers some uploads on claude.ai, and it's not a hard boundary," and add: "A member who sets out to get around the check can do so." ([Claude docs](https://platform.claude.com/docs/en/manage-claude/inference-hooks-file-checks))

## What happened

Inference hooks already sent governed prompts and tool calls to an AI security server, an HTTPS service that the organization or its security vendor runs, for an allow or deny verdict before Claude acts on them ([Claude docs](https://platform.claude.com/docs/en/manage-claude/inference-hooks)). File checks add uploaded files.

The docs describe the flow with Check files and Enforce verdicts on, outside shadow mode and inside the rollout percentage; Limit by role applies too. There, a file over the size limit is refused with no frame sent. For other covered uploads, Anthropic sends the server a file frame with the file's metadata and sensitivity labels, plus the whole file if Send file content is on. The upload waits for a verdict, and on a deny, Anthropic doesn't store the file or pass it to Claude ([Claude docs](https://platform.claude.com/docs/en/manage-claude/inference-hooks-file-checks)).

## What it covers

Checks cover files attached in a chat or a project, including in Claude Desktop and the mobile apps, files from a connector that are stored as files, and project documents that a member saves, or that Claude Code or Cowork writes while signed in with the member's account ([Claude docs](https://platform.claude.com/docs/en/manage-claude/inference-hooks-file-checks)). Some organizations, such as those on a HIPAA-ready Enterprise plan, can't use file checks.

## What it doesn't cover

The docs list Claude Code, Cowork, cloud sessions, the new version of projects, the Files API, Claude Tag and Claude in Chrome. Files that Claude fetches through a connector, text synced from a source such as Google Drive, and files from Slack, Microsoft Teams, Discord or email go unchecked too. So do plain text and code files that the app reads and sends as text, along with pasted and voice text; only a prompt check can see that text ([Claude docs](https://platform.claude.com/docs/en/manage-claude/inference-hooks-file-checks)).

Neither page gives a date for the end of the beta.

## Sources

- [Release notes, December 4, 2026 (Claude docs)](https://platform.claude.com/docs/en/release-notes/overview)
- [File checks (beta) (Claude docs)](https://platform.claude.com/docs/en/manage-claude/inference-hooks-file-checks)
- [Inference hooks (Claude docs)](https://platform.claude.com/docs/en/manage-claude/inference-hooks)
