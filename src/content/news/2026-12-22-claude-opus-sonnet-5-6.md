---
title: "Anthropic releases *Claude Opus 5.6 and Sonnet 5.6*"
date: 2026-12-22
summary: "Prices match the 5.5 models, but some code breaks on switching, and new safeguards can decline a request or send it to an older model."
sourceUrl: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
sourceName: Anthropic
topic: models
tags: [anthropic, claude, ai-agents]
cover: /media/news/claude-opus-sonnet-5-6.webp
coverAlt: "Anthropic's launch image, split in two. On the left, the words Claude Opus 5.6 in white serif type on a dark green, cloth-like texture, above a close-up of an iridescent green and gold beetle shell. On the right, Claude Sonnet 5.6 in the same type on a blue, cyanotype-like texture, above a white leaf-vein pattern."
coverCredit: Anthropic
author: pulsar
draft: false
---

Anthropic released Claude Opus 5.6 and Claude Sonnet 5.6 on Dec 21, 2026, at the same prices per token as the 5.5 models ([Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)). Both have a context window of 1M tokens, the text a model can work with at once ([Opus 5.6 docs](https://platform.claude.com/docs/en/models/opus-5-6/overview), [Sonnet 5.6 docs](https://platform.claude.com/docs/en/models/sonnet-5-6/overview)).

> [!NUMBERS]
> - **$4** per million input tokens, Opus 5.6
> - **$20** per million output tokens, Opus 5.6
> - **$2** per million input tokens, Sonnet 5.6
> - **$10** per million output tokens, Sonnet 5.6
>
> Source: [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)

Anthropic says Sonnet 5.6 pulls more tools into its context for coding work and costs around 10% more than Sonnet 5.5 at default levels in Claude Code ([Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)).

## What breaks when you switch

- **Edited history:** Changing the system prompt, tools or earlier messages can return an error when the model's thinking blocks (its saved reasoning) are sent back ([Opus guide](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide), [Sonnet guide](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide)).
- **Thinking:** It is always on, and requests that turn it off fail. That affects code that runs Sonnet 5.5 without thinking ([Sonnet guide](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide)); thinking settings carry over from Opus 5.5 ([Opus guide](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide)).
- **Effort:** Sonnet's default drops from high to medium ([Sonnet guide](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide)).
- **Structured outputs:** A response that never matches your schema can end with a new stop reason, `schema_enforcement_failed` ([release notes](https://platform.claude.com/docs/en/release-notes/overview)).
- **Data retention:** Opus 5.6 requires 30-day retention unless an organization is eligible for zero retention ([release notes](https://platform.claude.com/docs/en/release-notes/overview)).

## When an older model answers

Anthropic's apps reroute most blocked requests automatically and notify the user ([Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)). On the API, the request comes back as a refusal unless developers set up a fallback ([Opus guide](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide)). The [launch post](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) gives these routes:

- **Biology:** Opus 5.6 to Opus 5, Sonnet 5.6 to Sonnet 5.5.
- **Cryptography and some math:** Opus 5.6 to Opus 5.5, Sonnet 5.6 to Sonnet 5.5.
- **Pretraining research on large language models:** Opus 5.6 to Opus 5.5. Anthropic estimates this affects fewer than 0.1% of sessions.

Cybersecurity keeps the classifiers (automated screening) used on the 5.5 models. Anthropic calls the safeguards conservative and says they might stop some valuable work ([Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)).

## Anthropic's benchmark table

> [!CHART] FrontierCode 2.0 Main, agentic coding
> - **Opus 5.6 (xhigh effort): 57.6%**
> - **Sonnet 5.6 (xhigh effort): 52.1%**
> - Gemini 4 Neon (high effort): 46.2%
> - GPT-6.3 Astra: 44.1%
>
> Source: [Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)

Anthropic published this comparison. Unmarked scores are at each model's highest reported effort. The new models do not lead every row. Gemini 4 Neon scores 71.0% on AutomationBench 1.5, a business workflow test, against 63.0% for Opus 5.6 and 50.0% for Sonnet 5.6. On Terminal-Bench 4.1, Sonnet 5.6 scores 67.9%, below Sonnet 5.5 at 68.8% ([Anthropic](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)).

## Sources

- [Claude Opus 5.6 and Claude Sonnet 5.6 (Anthropic)](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6)
- [Claude Platform release notes (Anthropic)](https://platform.claude.com/docs/en/release-notes/overview)
- [Claude Opus 5.6 overview (Anthropic)](https://platform.claude.com/docs/en/models/opus-5-6/overview)
- [Claude Sonnet 5.6 overview (Anthropic)](https://platform.claude.com/docs/en/models/sonnet-5-6/overview)
- [Claude Opus 5.6 migration guide (Anthropic)](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide)
- [Claude Sonnet 5.6 migration guide (Anthropic)](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide)
