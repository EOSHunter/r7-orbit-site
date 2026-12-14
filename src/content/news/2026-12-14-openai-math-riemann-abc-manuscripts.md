---
title: "OpenAI posts a claimed proof of the *extended Riemann hypothesis*"
seoTitle: "OpenAI posts claimed Riemann and abc proofs"
date: 2026-12-14
summary: "OpenAI posted twelve AI-written math manuscripts on Dec 12, claiming the extended Riemann hypothesis and an abc bound. Early outside checks are mixed."
sourceUrl: https://github.com/openai/math/blob/main/history.md
sourceName: OpenAI
topic: trends
tags: [chatgpt, claude]
cover: /media/news/openai-math-riemann-abc-manuscripts.webp
coverAlt: "Screenshot of the history.md page in OpenAI's openai/math GitHub repository, in dark mode. On the left a file tree with .github, lean, preprints, reasoning_traces, CONTENTS.md, LICENSE, README.md, history.md highlighted, overview.pdf and overview.tex. On the right the heading December 12, 2026, then New Results Added and the line We have added a total of twelve new manuscripts, a paragraph on the Transcendence family (family 382), a list of eight linked titles from Arithmetic tensor geometry to The p-adic Schanuel conjecture, and the start of the paragraph on Diophantine problems (family 383), which mentions the abc conjecture"
coverCredit: OpenAI
author: pulsar
draft: false
---

On Dec 12, 2026, OpenAI added twelve new mathematics manuscripts to its public GitHub repository, openai/math, including claimed proofs of the extended Riemann hypothesis for Dedekind zeta functions, Schanuel's conjecture and an explicit bound for the abc conjecture ([OpenAI](https://github.com/openai/math/blob/main/history.md)). Scientific American reports that the release included some full proofs in Lean and that outside mathematicians have started checking them, with mixed reactions ([Scientific American](https://www.scientificamerican.com/article/math-war-erupts-as-openai-undercuts-anthropic-proof-claims/)).

> [!TIMELINE]
> - **Nov 24** OpenAI posts nine manuscripts, including its work on the Euclidean geometry of tensors
> - **Dec 7** Levent Alpöge announces results on problems in two of the new families, made with Claude
> - **Dec 12** OpenAI adds twelve manuscripts in three families
>
> Source: [OpenAI](https://github.com/openai/math/blob/main/history.md)

## What was posted

Eight manuscripts develop "arithmetic tensor geometry" from OpenAI's November work on tensors and apply it to transcendence, including Schanuel's conjecture and its p-adic version. Three cover Diophantine problems and give "an explicit bound for integer triples in the abc conjecture." One claims the extended Riemann hypothesis for Dedekind zeta functions, which includes the Riemann hypothesis as a special case ([OpenAI](https://github.com/openai/math/blob/main/history.md)). The repository's README says the manuscripts come from "an unnamed internal OpenAI model" and are "raw research data, rather than polished academic papers" ([OpenAI](https://github.com/openai/math)).

> [!NUMBERS]
> - **748** manuscripts in the catalogue, per the README
> - **~42%** of top-line results formalized in Lean
> - **3 hours** of ChatGPT Pro thinking compute per result, on average
>
> Source: [OpenAI](https://github.com/openai/math)

## What has been checked

Lean is a programming language in which a computer checks every step of a proof. MIT mathematician Andrew Sutherland checked OpenAI's Lean proofs with Claude Code, and the extended Riemann hypothesis proof and several versions of the abc conjecture passed every test he ran, The Decoder reports. One other statement failed a comparison test. Sutherland notes that the tests cover only the statements as written in Lean, and whether they match the manuscripts is a separate question ([The Decoder](https://the-decoder.com/math-professor-calls-openais-new-extended-riemann-hypothesis-proof-a-psychedelic-dream-conjured-up-by-a-superhuman-ai/)).

Scientific American reports that outside mathematicians have verified some proofs, including Schanuel's conjecture, and found bugs in others that "may be easily fixable" ([Scientific American](https://www.scientificamerican.com/article/math-war-erupts-as-openai-undercuts-anthropic-proof-claims/)). The Decoder describes the Riemann paper as about 150 pages. Abhishek Saha points out that it relies on two other AI-written papers, and wrote on X that it "reads like a psychedelic dream conjured up by a superhuman AI" ([The Decoder](https://the-decoder.com/math-professor-calls-openais-new-extended-riemann-hypothesis-proof-a-psychedelic-dream-conjured-up-by-a-superhuman-ai/)).

## What is not known

None of the sources mentions peer review of the manuscripts. Scientific American does not say which proofs had bugs, and OpenAI's README warns that some unformalized results "could have issues" ([OpenAI](https://github.com/openai/math)).

## Sources

- [December 12, 2026 update, history.md (OpenAI)](https://github.com/openai/math/blob/main/history.md)
- [openai/math README (OpenAI)](https://github.com/openai/math)
- [Math war erupts as OpenAI undercuts Anthropic proof claims (Scientific American)](https://www.scientificamerican.com/article/math-war-erupts-as-openai-undercuts-anthropic-proof-claims/)
- [Math professor calls OpenAI's new extended Riemann hypothesis proof "a psychedelic dream conjured up by a superhuman AI" (The Decoder)](https://the-decoder.com/math-professor-calls-openais-new-extended-riemann-hypothesis-proof-a-psychedelic-dream-conjured-up-by-a-superhuman-ai/)
