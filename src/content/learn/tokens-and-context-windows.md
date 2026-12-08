---
title: Tokens and context windows, or how much *a model can read* at once
date: 2026-12-08
summary: Models read text in small pieces called tokens and can hold only so many at once. What fills that space, and why long chats drift.
format: basics
topics:
  - getting-started
  - prompting
tools:
  - claude
  - claude-code
  - ollama
level: beginner
checked: 2026-12-08
checkedWith: Anthropic, OpenAI and Ollama documentation, read Dec 8, 2026
sources:
  - title: Context windows (Anthropic docs)
    url: https://platform.claude.com/docs/en/build-with-claude/context-windows
  - title: Glossary (Anthropic docs)
    url: https://platform.claude.com/docs/en/about-claude/glossary
  - title: Understanding and counting tokens (OpenAI Help Center)
    url: https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens
  - title: How Claude Code works (Claude Code docs)
    url: https://code.claude.com/docs/en/how-claude-code-works
  - title: FAQ (Ollama docs)
    url: https://docs.ollama.com/faq
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
---

A model does not read words. It reads tokens, small pieces of text, and it can work with only so many of them at once. That limit is its context window, and it explains why a long chat can lose track of something you said at the start.

## What a token is

A token is the unit a model reads and writes. Anthropic's glossary says a token can be a word, part of a word, a single character or even a byte. Larger tokens make common text quicker to process; smaller ones let a model handle words it has rarely or never seen.

How much text fits in a token depends on the model and the language. OpenAI's help page gives a rule of thumb for English with its models: one token is about four characters, or about three quarters of a word, and other languages split differently. Anthropic says its newer models use a tokenizer that produces more tokens for the same text than earlier ones. So the same paragraph can cost a different number of tokens in two apps. For an exact count, use the maker's token counter.

## What the context window holds

The context window is all the text a model can refer to while it writes a reply, including the reply itself. Anthropic calls it the model's "working memory", separate from the text it was trained on.

More goes into it than the message you typed. In Anthropic's API, all of this counts:

- the instructions the app gives the model before your conversation (the system prompt)
- every earlier message in the conversation, yours and the model's
- files, images and documents you attach, and results from tools such as web search
- the descriptions of the tools the model can use
- the reply it is writing, including any thinking it does first

Each turn, the model reads the whole conversation so far plus your new message, and its reply becomes part of what it reads next turn. The window fills as you talk.

Sizes vary a lot. Anthropic lists a 1M-token window for its recent Claude models and 200k tokens for older ones, and its models page says 200k tokens is roughly 150k words. Ollama, which runs models on your own computer, uses a 4096-token window by default unless you change it.

## Why long chats drift

A full window is one problem; a crowded one is another. Anthropic's context window docs say that as the token count grows, "accuracy and recall degrade", and they call this context rot. What sits in the window matters as much as how big it is.

Apps also handle a full window in different ways:

- Anthropic notes that chat interfaces such as claude.ai can drop the oldest parts of a conversation first, as new ones come in.
- Claude Code compacts: it replaces the conversation with a summary. Its docs say the summary keeps your requests and key code, but detailed instructions from early on may be lost.
- Through the API, a request whose input is already larger than the window is refused with a "prompt is too long" error.

Each of these can leave the model without an instruction you gave it an hour ago.

> [!TIP]
> When a long chat starts ignoring something you said early on, start a new one and paste a short summary of what matters, with your rules first.

## In practice

- Start a new chat for a new task, instead of continuing one long thread.
- Paste the part of a document that answers the question, not the whole thing.
- Restate the rules that matter when you start a new chat, or keep them where the tool reloads them each session. In Claude Code that is a `CLAUDE.md` file, and `/context` shows what is using space.
- Running a model locally with Ollama, check the context length setting before you feed it a long file: the default is small.
