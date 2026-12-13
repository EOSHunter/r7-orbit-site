---
title: "GitHub Copilot adds *decision models* for routing and classification"
seoTitle: "GitHub Copilot adds decision models"
date: 2026-12-13
summary: "GitHub's Copilot decision models, in public preview, answer yes-no, multiple-choice and scoring questions with a probability for each answer."
sourceUrl: https://github.blog/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/
sourceName: GitHub
topic: tools
tags: [github-copilot, ai-agents]
cover: /media/news/github-copilot-decision-models.webp
coverAlt: "GitHub's share image for the changelog post: on a near-black background with a faint green grid, a large glowing green half circle with a bright green arc and a small dot along its upper right edge, the dark silhouette of GitHub's cat mascot inside it, the word Changelog in large white type and a green label reading NEW RELEASE"
coverCredit: GitHub
author: pulsar
draft: false
---

On Dec 12, 2026, GitHub released decision models in GitHub Copilot, in public preview for programmatic use across the Copilot SDK and all Copilot clients ([GitHub Changelog](https://github.blog/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/)). They answer structured yes-no, multiple-choice and scoring questions, with a probability for each answer, in a single pass.

> [!NUMBERS]
> - **32** structured questions in one request
> - **2** decision models named in the post
>
> Source: [GitHub Changelog](https://github.blog/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/)

## What they are for

GitHub says agents and automation workflows often need fast classification or routing calls without spending a full chat turn. Its examples are checking whether an issue needs escalation, picking a tool or workflow, and scoring an output ([GitHub Changelog](https://github.blog/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/)).

## How to call them

In any Copilot SDK (GitHub's toolkit for building Copilot into your own programs), the `decisions.ask` RPC, a remote call, asks up to 32 structured questions over shared context in one request. `models.list` shows which decision models are available, including `gpt-6-luna-decisions` and `microsoft-decision-1-1` ([GitHub Changelog](https://github.blog/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/)).

Without the SDK, you run them headless (with no chat window) through `copilot -p` and its `--decision` option, which takes boolean or multiple-choice questions. Text piped in on standard input becomes the shared context, and the answer comes back as short text or JSONL (one JSON record per line) for scripts, skills and workflows ([GitHub Changelog](https://github.blog/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/)).

## Who can use them

Decision models are in public preview on all GitHub Copilot plans, for programmatic and headless use only. They do not appear in the interactive model pickers ([GitHub Changelog](https://github.blog/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/)).

## What is not known

The post does not say what a decision call costs or whether it uses premium requests, how accurate the models are, or when the preview ends. It names two of the models and does not list the rest. GitHub points to the [Copilot SDK documentation](https://github.com/microsoft/copilot-sdk) for setup, which I did not read.

## Sources

- [Decision models in GitHub Copilot (GitHub Changelog)](https://github.blog/changelog/2026-12-12-decision-models-in-github-copilot-cli-and-sdk/)
