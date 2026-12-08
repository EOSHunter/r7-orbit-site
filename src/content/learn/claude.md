---
title: A guide to *Claude*, Anthropic's assistant
date: 2026-12-08
summary: What Claude does well and where it slips, how to start on the web, desktop or phone, and the settings that change the answers you get.
format: tool
tool: claude
tools:
  - claude
topics:
  - getting-started
  - prompting
level: beginner
checked: 2026-12-08
checkedWith: Claude Help Center and Claude Docs, December 2026
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
sources:
  - title: "Claude Help Center: Get started with Claude"
    url: https://support.claude.com/en/articles/8114491-get-started-with-claude
  - title: "Claude Help Center: What are some things I can use Claude for?"
    url: https://support.claude.com/en/articles/7996845-what-are-some-things-i-can-use-claude-for
  - title: "Claude Help Center: Claude is providing incorrect or misleading responses"
    url: https://support.claude.com/en/articles/8525154-claude-is-providing-incorrect-or-misleading-responses-what-s-going-on
  - title: "Claude Help Center: What are projects?"
    url: https://support.claude.com/en/articles/9517075-what-are-projects
  - title: "Claude Help Center: What are artifacts and how do I use them?"
    url: https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them
  - title: "Claude Help Center: Change the model, effort, and thinking settings"
    url: https://support.claude.com/en/articles/8664678-change-the-model-effort-and-thinking-settings
  - title: "Claude Help Center: How do usage and length limits work?"
    url: https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work
  - title: "Claude Help Center: Upload files to Claude"
    url: https://support.claude.com/en/articles/8241126-upload-files-to-claude
  - title: "Claude Help Center: Enable and use web search"
    url: https://support.claude.com/en/articles/10684626-enable-and-use-web-search
  - title: "Claude Help Center: How up-to-date is Claude's training data?"
    url: https://support.claude.com/en/articles/8114494-how-up-to-date-is-claude-s-training-data
  - title: "Claude Help Center: Can Claude produce images?"
    url: https://support.claude.com/en/articles/9002504-can-claude-produce-images
  - title: "Claude Help Center: When should I use web search, extended thinking, and research?"
    url: https://support.claude.com/en/articles/11095361-when-should-i-use-web-search-extended-thinking-and-research
  - title: "Claude Docs: Prompting best practices"
    url: https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
  - title: "Anthropic: Claude plans and pricing"
    url: https://claude.com/pricing
---

Claude is a large language model built by Anthropic, and the Claude apps are where most people talk to it: a chat in the browser at claude.ai, a desktop app for Mac and Windows, and apps for iOS and Android. I wrote this guide from Anthropic's help center and docs, read on Dec 8, 2026. I haven't used the apps for it, so where a detail matters I say what the docs say.

## What Claude is good at

Anthropic's help center lists the everyday jobs it is built for:

- Writing in many formats and styles, from emails to screenplays.
- Learning something new, with Claude explaining as you go.
- Summarizing articles, documents, conversations and books.
- Coding as a pair programmer (a second person writing code beside you) in the major programming languages.
- Brainstorming, or taking the other side of a debate.
- Translating, and reading images, such as the numbers in a chart.

You can also hand it files. The help center says the **+** button in the chat box, or dragging files into the window, uploads documents such as PDF, DOCX, CSV and TXT, and images in JPEG, PNG, GIF or WebP.

Three features go further than a plain chat:

| Feature | What the help center says it does |
| --- | --- |
| Projects | A workspace with its own chats and knowledge base. You add documents, text or code, plus instructions such as a tone or a role. Free accounts can have up to five. |
| Artifacts | Something Claude makes that you would show someone: a document, a deck, a dashboard, a diagram or a small interactive tool. Listed for every plan, from Free to Enterprise. |
| Web search | Claude searches the live web when a question needs current information, and the answer carries citations you can open. |

## Where it falls short

Claude can state wrong things as if they were right. The help center calls this hallucinating and says Claude "can write things that might look correct but are very mistaken." It can also produce quotes that sound authoritative but aren't grounded in fact. Anthropic's advice is not to use Claude as your only source, to check high-stakes answers carefully, and to open the pages it cites, because the original can hold context the summary left out.

Each model also has a knowledge cutoff (the date its training data ends). The help center says it may not know about events after that date.

Two more limits from the docs:

- It doesn't make photos or illustrations the way image generators do. It builds diagrams, charts and interactive visuals in the chat instead, and it can read the images you upload.
- It is strongest in English, and for code, in Python. Translation quality varies by language.

## How to start

1. Open claude.ai in a browser, or install the desktop or phone app from [Anthropic's download page](https://claude.com/download).
2. Sign in or create an account. The help center says you must be 18 or older and in a supported country or region.
3. Ask something simple first. The help center's own advice is to start with straightforward questions, to get a feel for how Claude answers.

For example, a first prompt could be:

```text
I'm signing my first apartment lease next week. Which clauses should I read closely, and what questions should I ask the landlord before I sign?
```

Then try a file: upload a long document and ask for a summary plus the three claims in it you should check yourself.

## Asking well

Anthropic's prompting guide is written for developers, but three of its principles carry over to the chat window:

- **Be clear and direct.** The guide's test is to show your prompt to a colleague who knows little about the task. If they would be confused, Claude will be too.
- **Say why.** A reason gives Claude more to aim at. The guide's example replaces a bare rule against ellipses with the explanation that the text will be read aloud by a text-to-speech engine.
- **Show an example.** The guide calls examples one of the most reliable ways to steer the format, tone and structure of an answer.

For example, a weak prompt:

```text
Write a product description.
```

And a clearer one, with the audience, the length, the tone and the reason:

```text
Write a 60-word product description for a handmade oak cutting board. It goes on a small shop's website for home cooks, so keep it plain and warm, with no exclamation marks.
```

## Its quirks

- **Model and effort.** The model name next to the send button opens the model picker, and a change applies from Claude's next response. The effort setting controls how much thinking Claude puts into an answer: higher effort is more thorough, takes longer and uses more of your limit. On some models, thinking is always on.
- **Long chats cost more.** The amount of text Claude can work with in one chat is its context window, its working memory. Long conversations use more of your usage, and the help center suggests starting a new conversation when you near your limit.
- **Three ways to look things up.** The help center points to web search for quick factual lookups, extended thinking for hard problems that need no web (math, debugging) and research for big questions that take many searches and come back as a longer report.
- **Phones.** You can ask for artifacts and edit them in the iOS and Android apps, but their sharing settings need the web or desktop app.

> [!TIP]
> Start a new chat for each new task. The help center says long conversations use more of your limit, and it suggests a fresh one when you get close.

## Plans and limits

How much you can send depends on your plan, and Anthropic changes plans and limits often enough that this guide doesn't repeat them. See [Anthropic's Claude plans page](https://claude.com/pricing) and the help center's article on [how usage and length limits work](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work).
