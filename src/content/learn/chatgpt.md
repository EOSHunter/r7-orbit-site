---
title: A guide to *ChatGPT*, OpenAI's assistant
date: 2026-12-08
summary: What ChatGPT does well and where it gets things wrong, how to start on the web or phone, and how its memory and temporary chats work.
format: tool
tool: chatgpt
tools:
  - chatgpt
topics:
  - getting-started
level: beginner
checked: 2026-12-08
checkedWith: OpenAI Help Center, December 2026
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
sources:
  - title: "OpenAI Help Center: What is ChatGPT: FAQ"
    url: https://help.openai.com/en/articles/12677804-what-is-chatgpt-faq
  - title: "OpenAI Help Center: Does ChatGPT tell the truth?"
    url: https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth
  - title: "OpenAI Help Center: Searching the web with ChatGPT"
    url: https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt
  - title: "OpenAI Help Center: Memory in ChatGPT"
    url: https://help.openai.com/en/articles/8590148-memory-in-chatgpt
  - title: "OpenAI Help Center: Projects in ChatGPT"
    url: https://help.openai.com/en/articles/10169521-projects-in-chatgpt
  - title: "OpenAI Help Center: Downloading the ChatGPT macOS app"
    url: https://help.openai.com/en/articles/9275200-downloading-the-chatgpt-macos-app
  - title: "OpenAI Help Center: Data controls in ChatGPT"
    url: https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt
  - title: "OpenAI Help Center: Model release notes"
    url: https://help.openai.com/en/articles/9624314-model-release-notes
  - title: "OpenAI: ChatGPT pricing"
    url: https://chatgpt.com/pricing
---

ChatGPT is OpenAI's chat assistant. OpenAI's help center describes it as an AI assistant for everyday tasks such as writing, studying, coding and working through files. You can use it in a browser at chatgpt.com, in the iOS and Android apps, or in a desktop app for macOS and Windows. I wrote this guide from OpenAI's help center, read on Dec 8, 2026; I haven't used the app for it, so where a detail matters I say what the docs say.

## What ChatGPT is good at

The help center's FAQ lists what a chat can do:

- Answer a question, then the follow-up questions, in one conversation.
- Read files and images you upload and answer questions about them.
- Search the web and cite the pages it used.
- Create images.

Two features keep work in one place over time:

| Feature | What the help center says it does |
| --- | --- |
| Projects | Keep related chats, files and instructions together, so ChatGPT can draw on them in each chat of the project. Available to signed-in users, depending on plan and workspace settings. |
| Memory | Uses saved memories and details from past chats to shape later answers. You can review what it keeps, correct it, or ask it to forget something. |

## Where it gets things wrong

OpenAI's article "Does ChatGPT tell the truth?" says ChatGPT can be wrong, and can sound confident while it is. The article lists the common failures:

- Made-up quotes, studies, citations and references to sources that don't exist.
- Gaps after its knowledge cutoff (the date its training data ends), unless it searches the web.
- Answers about whether it wrote a given essay. The article says ChatGPT may make up that answer, so it isn't reliable evidence of who wrote it.

OpenAI's advice is to treat ChatGPT's answer as a first draft, not a final source. For current or important facts, turn on search or deep research and open the cited links. The search article adds that search results and citations can themselves be incomplete, outdated or wrong, so check that the page says what the answer claims, and when it was published.

## How to start

1. Go to chatgpt.com, or get the phone or desktop app from [OpenAI's download page](https://chatgpt.com/download). The FAQ says that in supported regions you can try the web version without an account.
2. Type what you need in the message box and send it. Select **New chat** whenever you want to start fresh.
3. Ask a question with a real answer you can check, so you see how it handles facts.

For example, a first prompt could be:

```text
I want to start running three times a week. Make me a plan for the first four weeks for someone who can run about 10 minutes without stopping, and tell me which parts I should check with a doctor.
```

Then try a search. The help center says ChatGPT may search the web on its own when a question needs current information. To ask for it, select **+** in the message box and choose **Web search**, or type **@** and pick it. Then open one of the citations and compare it with the answer.

> [!TIP]
> When an answer matters, ask for sources and open them. OpenAI's own help center says the citations can be wrong, so the page is the thing to trust, not the summary of it.

## Its quirks

- **Memory carries over.** With memory on, details from one chat can shape the next. The help center says you turn it off in **Settings**, **Personalization**, **Memory**, and that turning it off doesn't delete your past chats. You can also ask ChatGPT what it remembers about you.
- **Temporary chats.** A temporary chat doesn't show in your history, doesn't create or update memories, and isn't used to train models. The FAQ says you start one from the model menu. Saving a temporary chat turns it into a regular one.
- **Project instructions win inside the project.** The help center says a project's instructions apply only in that project and override your global custom instructions there. To start one on the web, hover over **Projects** in the sidebar and select **+**; you can drag an existing chat into it.
- **Models change.** The FAQ doesn't name a model, and what you can pick depends on your plan. OpenAI's [model release notes](https://help.openai.com/en/articles/9624314-model-release-notes) list what changed and when.
- **Two Mac apps.** The help center says the current desktop app combines Chat, Work and Codex on macOS and Windows. The older macOS app is still supported, renamed ChatGPT Classic.

## Your conversations and training

OpenAI's data controls article says that on personal Free, Plus and Pro accounts, data sharing for model training is on by default. The switch is called **Improve the model for everyone**; on the web it sits in your profile menu under **Settings**, **Data controls**, and you can turn it off and keep your chat history. The article adds one catch: if you give an answer a thumbs up or thumbs down, the whole conversation behind that feedback may still be used to train OpenAI's models.

## Plans and limits

OpenAI's FAQ says limits vary by plan and model and can change over time, so this guide doesn't repeat them. See [OpenAI's ChatGPT pricing page](https://chatgpt.com/pricing) for the current plans.
