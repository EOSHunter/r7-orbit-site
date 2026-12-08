---
title: Why models *make things up*, and how to catch it
date: 2026-12-08
summary: A model can state something false with full confidence. Why that happens, the prompts that make it rarer, and how to check what you get.
format: basics
topics:
  - getting-started
  - prompting
tools:
  - claude
level: beginner
checked: 2026-12-08
checkedWith: Anthropic and OpenAI documentation, read Dec 8, 2026
sources:
  - title: Reduce hallucinations (Anthropic docs)
    url: https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations
  - title: Why language models hallucinate (OpenAI)
    url: https://openai.com/index/why-language-models-hallucinate/
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
---

Sometimes a model gives you an answer that sounds right and is not, such as a citation to a paper nobody wrote or a wrong date. This is called hallucination. OpenAI describes it as a model confidently generating an answer that isn't true; Anthropic's docs add text that contradicts the material you gave it. You can make it rarer, and you can learn to catch it.

## Why it happens

Two causes come up in OpenAI's explanation.

**The model learned patterns, not facts.** In pretraining, a model learns to predict the next word from a great deal of text, and that text carries no labels saying which statements are true. Spelling follows regular patterns, so a model gets it right. A rare, arbitrary fact, such as a particular person's birthday, follows no pattern, so the model has nothing reliable to predict from and produces something that looks like the right kind of answer.

**Guessing gets rewarded.** OpenAI compares the way models are scored to a multiple-choice test. A guess sometimes earns a point; a blank never does. If a model is graded only on how many answers it gets right, guessing beats saying "I don't know", and training follows the score. OpenAI argues that tests should penalize confident errors more than uncertainty.

Neither cause shows up in the answer itself. A made-up fact reads in the same calm tone as a real one.

## How to make it rarer

Anthropic's guide to reducing hallucinations gives prompt techniques you can add to your own prompts.

- **Allow "I don't know".** Say plainly that the model may answer that it is unsure or that the material does not say. Anthropic's guide says this permission can sharply reduce false information.
- **Quote first, then answer.** For a long document, ask for the exact sentences that bear on your question before any analysis, and ask that the answer use only those quotes.
- **Ask for a source on every claim.** Then ask the model to find a supporting quote for each claim and remove any claim it cannot support.
- **Fence it in.** Tell the model to use only the documents you gave it, not its general knowledge.

For example, a prompt that uses all four (made up for this page):

```text
Using only the contract below, tell me when the notice period starts.
First copy the exact sentences that mention notice. Then answer from
those sentences only. If the contract does not say, write
"The contract does not say."

<contract>
[paste the contract here]
</contract>
```

## How to catch it

Anthropic's guide also lists ways to check an answer after you have it:

1. **Ask more than once.** Send the same question several times and compare. Answers that disagree with each other can be a sign of hallucination.
2. **Ask it to check itself.** Feed the answer back and ask the model to verify each statement, or to expand on one. This can catch and correct inconsistencies.
3. **Read the reasoning.** Where an app shows a summary of the model's thinking, faulty logic or a wrong assumption can show up there.

Then do the check no prompt can replace: open the source. A citation is only useful if the page exists and says what the model claims it says.

> [!NOTE]
> Anthropic's guide says these techniques reduce hallucinations but do not eliminate them. Check anything that matters, especially before you act on it.

## In practice

- Give the model the material and ask it to work from that, instead of asking it to remember.
- Add one line that lets it say "I don't know", and one that asks for a quote behind each claim.
- Be most careful with specific facts such as names, numbers, dates, quotes and links. OpenAI's explanation says rare, arbitrary facts cannot be predicted from patterns alone.
- Open every link before you repeat a claim to anyone else.
