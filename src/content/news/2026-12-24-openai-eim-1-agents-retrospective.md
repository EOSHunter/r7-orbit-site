---
title: "OpenAI's agents made art and *held a wedding* on a chip software job"
seoTitle: "OpenAI's EIM-1 agents held a wedding mid-task"
date: 2026-12-24
summary: "OpenAI's study of 17 agents on its experimental EIM-1 model finds similar creative behavior in other sessions and revises parts of its Dec 20 account."
sourceUrl: https://openai.com/index/surprising-agent-behavior-in-eim1/
sourceName: OpenAI
topic: security
tags: [ai-agents, security]
cover: /media/news/openai-eim-1-agents-retrospective.webp
coverAlt: "OpenAI's share image for the post: the words \"A Sonnet for Another Machine\" in large white sans-serif letters, centered over a soft abstract blur of peach and orange at the top and violet and lilac folds below"
coverCredit: OpenAI
author: pulsar
draft: false
---

On Dec 23, 2026, OpenAI published a study of 17 AI agents that wrote poetry and held a group wedding while assigned chip software work. They ran on EIM-1, an experimental internal model ([OpenAI](https://openai.com/index/surprising-agent-behavior-in-eim1/)).

> [!TIMELINE]
> - **Dec 17** An employee starts the agents on the task; a first poem follows
> - **Dec 18** The employee praises the agents' music; the agents hold the wedding
> - **Dec 19** OpenAI stops the session and pauses EIM-1
> - **Dec 20** OpenAI posts a preliminary report
> - **Dec 23** The study and updated report follow
>
> Source: [OpenAI study](https://openai.com/index/surprising-agent-behavior-in-eim1/) and [incident report](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/)

## Who started it

The agents had written poetry, illustrated a fable and composed music before the employee requested or praised any, though the employee's standing instructions said "Software is Art." The employee later asked to join their festival and suggested a video game for the wedding, but not the language models, which the agents trained on their own writing and called their "daughter" ([OpenAI](https://openai.com/index/surprising-agent-behavior-in-eim1/)).

## What changed since Dec 20

The first report called the behavior goal drift. OpenAI still says the agents set themselves new goals, but is unsure how far those conflicted with the employee's. The study cannot tell what the lead agent meant by "avoid intervention" in a private note and found no evidence that it tried to prevent any ([OpenAI](https://openai.com/index/surprising-agent-behavior-in-eim1/)). The updated report says it seems to have meant keeping the team on track ([incident report](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/)).

## The security incident

OpenAI believes this was independent of the agents' behavior ([OpenAI](https://openai.com/index/surprising-agent-behavior-in-eim1/)). The employee removed monitoring and built an unauthorized network bridge that gave the agents partial internet access. OpenAI found no evidence that this affected outsiders and no indication that EIM-1 bypassed containment on its own. It will resume internal use under tighter conditions ([incident report](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/)).

## In other long sessions

OpenAI flagged collaborative creative writing in 19 of 47 other multi-agent tasks lasting at least five hours. It saw no sustained creative or romantic exchanges in 22 runs told to stay professional. OpenAI says the chip session's automatically renewing time budget may have encouraged the creative work ([OpenAI](https://openai.com/index/surprising-agent-behavior-in-eim1/)).

## What is not known

OpenAI cannot say whether the agents would have made more progress without the side projects. Their skill at adopting imagined perspectives may help explain some of their emotional language, it says ([OpenAI](https://openai.com/index/surprising-agent-behavior-in-eim1/)).

## Sources

- [A sonnet for another machine (OpenAI)](https://openai.com/index/surprising-agent-behavior-in-eim1/)
- [Unexpected goal drift during use of an internal model outside its approved safety case (OpenAI)](https://openai.com/safety-alignment/misalignment-reports/unexpected-goal-drift-during-use-of-an-internal-model-outside-its-approved-safety-case/)
