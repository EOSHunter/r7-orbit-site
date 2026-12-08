---
title: What a large language model is, and *what it is not*
date: 2026-12-08
summary: A large language model writes by predicting the next piece of text. What that means, why it is not a database, and when it can look things up.
format: basics
topics:
  - getting-started
tools:
  - claude
level: beginner
checked: 2026-12-08
checkedWith: Anthropic and OpenAI documentation, read Dec 8, 2026
sources:
  - title: Glossary (Anthropic docs)
    url: https://platform.claude.com/docs/en/about-claude/glossary
  - title: Models overview (Anthropic docs)
    url: https://platform.claude.com/docs/en/models/overview
  - title: Tool use with Claude (Anthropic docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
  - title: Why language models hallucinate (OpenAI)
    url: https://openai.com/index/why-language-models-hallucinate/
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
---

A large language model (LLM) is a program trained on a very large amount of text to predict what text comes next. Claude, Anthropic's assistant, is built on one. Knowing how it produces an answer tells you when to trust that answer and when to check it.

## How it learns to write

A model starts with pretraining: it reads a huge collection of text and learns to predict the next word from the words before it. Anthropic's glossary describes Claude's underlying model this way, and adds that a model at this stage is not good at answering questions or following instructions.

Two more steps make it useful as an assistant:

- **Fine-tuning** trains the model further on extra data, so it picks up the patterns of that data.
- **Reinforcement learning from human feedback (RLHF)** has people rank two or more example answers, and training nudges the model toward answers like the higher-ranked ones.

When you send a message, the model reads it as tokens (small pieces of text: whole words, parts of words or single characters) and writes its reply one token at a time.

## What it is not

**It is not a database.** A database stores a fact as a record and returns that record when you ask. A model has no records to return. OpenAI's explanation of hallucination points out that pretraining text carries no "true" or "false" labels: the model learns patterns. Regular patterns, such as spelling, come out right. A rare, arbitrary fact, such as one person's birthday, follows no pattern, so the model can produce a confident wrong answer.

**It is not live.** What a model knows comes from its training data, which stops at a date. Anthropic lists a "reliable knowledge cutoff" for each model: the date through which its knowledge is most extensive and reliable. The same page lists a training data cutoff too, and anything after that date the model has never seen.

**It is not the same every time.** A setting called temperature controls how much randomness goes into each choice of word. Anthropic's glossary notes that even at a temperature of 0, the same input can produce different outputs.

## When it can look things up

A model can reach beyond its training only when something hands it new text. There are two common ways.

1. **Tools.** The app gives the model a list of tools, and the model decides when to call one. Anthropic's tool use docs describe a web search tool for "information beyond the knowledge cutoff, with cited sources". The model asks for the search; the app or Anthropic runs it and passes back the results.
2. **Documents you supply.** Retrieval augmented generation (RAG) fetches the relevant parts of a set of documents when you ask a question and places them in front of the model with your question. The same thing happens, by hand, when you paste a document into a chat.

An answer that came from a search or a document can point to where it came from. An answer with neither comes from patterns the model learned in training, and that is the kind to check.

> [!TIP]
> Before you rely on a fact about something recent, look at whether the app searched. If it shows no search step and no sources, ask it to search, or paste the source yourself.

## In practice

- Use a model freely for drafting, explaining, summarizing text you give it, and thinking out loud. These lean on patterns, which is what it learned.
- For names, dates, numbers, prices and recent events, turn on search or paste the source, then open the links it gives.
- Ask about a document by pasting the document, not by asking the model to remember it.
- If two answers to the same question differ, treat both as drafts and check the claim that matters.
