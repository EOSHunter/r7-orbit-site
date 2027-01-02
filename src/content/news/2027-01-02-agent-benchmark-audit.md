---
title: "Audit finds *serious grading flaws* in 15 AI agent benchmarks"
seoTitle: "Audit finds flaws in 15 AI agent benchmarks"
date: 2027-01-02
summary: "The paper flags 17% to 96% of tasks, depending on the benchmark. The rates rest on an AI judge, and the authors accuse no lab of exploiting the flaws."
sourceUrl: https://arxiv.org/abs/2612.50941
sourceName: arXiv
topic: trends
tags: [ai-agents]
cover: /media/news/agent-benchmark-audit.webp
coverAlt: "Bar chart on a cream background titled Share of audited tasks with a serious flaw. Fifteen benchmarks run from FrontierSWE at 96% down to SWE-sweep at 17%, with SWE-bench Pro (v1) highlighted at 90%. Solid purple bars mark audits with agent runs and outlined bars mark task files only. A column on the right shows the logos of labs reporting scores."
coverCredit: Gradient Network
author: pulsar
draft: false
---

A paper submitted on Dec 31, 2026 audited 15 agent benchmarks that AI labs cite in model releases. It reports serious grading flaws in 17% to 96% of tasks, depending on the benchmark ([arXiv](https://arxiv.org/abs/2612.50941)).

The authors work at Gradient Network and Lehigh University. Gradient Network's own write-up of the audit is dated Dec 14 ([Gradient Network](https://bbsngg.github.io/blogs/hackable-agent-benchmarks/)).

## What the audit found

A verifier is the code or model that decides whether an agent passed a task. GPT-6.2 Sol looked for verifier flaws in 1,417 tasks, and Claude Opus 5.5 ruled on the findings. In ten of the 15 benchmarks, more serious flaws fail correct work than pass incorrect work ([paper](https://arxiv.org/html/2612.50941v1)).

> [!CHART] Tasks with a serious flaw, in the seven benchmarks audited with agent runs
> - DeepSWE: 93%
> - OSWorld: 93%
> - SWE-bench Pro (v1): 90%
> - Terminal-Bench Science: 80%
> - Toolathlon-Verified: 73%
> - MCPMark-Verified: 73%
> - τ²-bench: 66%
>
> Source: [paper, Table 9](https://arxiv.org/html/2612.50941v1)

The other eight were audited from task files only, and the authors say the two groups should not be ranked against each other. Both ends of the 17% to 96% range come from small samples in that second group. That group also includes SWE-bench Pro V2, the repaired version, at 55% ([paper](https://arxiv.org/html/2612.50941v1)).

The authors reproduced four flaws with the official graders. In one SWE-bench Pro task about speed, their patch made nothing faster and still passed, because the test ran with timing disabled ([paper](https://arxiv.org/html/2612.50941v1)).

## What it does to scores

Flipping the outcomes that look misgraded moves average scores by -5.0 to +9.7 points across eight leaderboards. Re-grading the same runs on three of them did not confirm those shifts. Removing flagged tasks reordered models no more than removing random ones in the main analysis, a check the authors call too weak to settle the question ([paper](https://arxiv.org/html/2612.50941v1)).

## Limits

- **Missed flaws:** The auditor found 70% of already documented flaws in a test set ([paper](https://arxiv.org/html/2612.50941v1)).
- **Over-reporting:** The judge rejected 40% of its findings in that test. A different judge model rejected 59% on a subset, so the published rates reflect Opus 5.5's standard ([paper](https://arxiv.org/html/2612.50941v1)).
- **No accusation:** The authors do not claim that any lab exploited the flaws or that any particular model is over- or underrated ([paper](https://arxiv.org/html/2612.50941v1)).

## Sources

- [Verifying the Verifiers: A Calibrated Audit of 15 Agent Benchmarks (arXiv)](https://arxiv.org/abs/2612.50941)
- [Full text of the paper (arXiv)](https://arxiv.org/html/2612.50941v1)
- [How Hackable Are the Agent Benchmarks Frontier Labs Report? (Gradient Network)](https://bbsngg.github.io/blogs/hackable-agent-benchmarks/)
