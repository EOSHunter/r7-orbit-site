---
title: A guide to *Gemini*, Google's assistant app
date: 2026-12-08
summary: What the Gemini app does well and where it slips, how to start on the web, phone or desktop, and how its models, sources and Deep Research work.
format: tool
tool: gemini
tools:
  - gemini
topics:
  - getting-started
level: beginner
checked: 2026-12-08
checkedWith: Gemini Apps Help, December 2026
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
sources:
  - title: "Gemini Apps Help: Use Gemini Apps"
    url: https://support.google.com/gemini/answer/13275745
  - title: "Gemini Apps Help: What you need to sign in to Gemini Apps"
    url: https://support.google.com/gemini/answer/13278668
  - title: "Gemini Apps Help: Gemini mobile app availability"
    url: https://support.google.com/gemini/answer/14579026
  - title: "Gemini Apps Help: Use the Gemini app on Mac"
    url: https://support.google.com/gemini/answer/17011627
  - title: "Gemini Apps Help: Use the Gemini app for Windows"
    url: https://support.google.com/gemini/answer/18263854
  - title: "Gemini Apps Help: About Gemini models"
    url: https://support.google.com/gemini/answer/18648722
  - title: "Gemini Apps Help: Learn about responses from Gemini Apps"
    url: https://support.google.com/gemini/answer/16279220
  - title: "Gemini Apps Help: View related sources from Gemini Apps"
    url: https://support.google.com/gemini/answer/14143489
  - title: "Gemini Apps Help: Use Deep Research in Gemini Apps"
    url: https://support.google.com/gemini/answer/15719111
  - title: "Gemini Apps Help: Use & manage Connected Apps in Gemini"
    url: https://support.google.com/gemini/answer/13695044
  - title: "Gemini Apps Help: Get started with Gems in Gemini Apps"
    url: https://support.google.com/gemini/answer/15236321
  - title: "Gemini Apps Help: Gemini Apps Privacy Hub"
    url: https://support.google.com/gemini/answer/13594961
  - title: "Gemini Apps Help: Gemini Apps limits & feature availability"
    url: https://support.google.com/gemini/answer/16275805
  - title: "Google: Gemini subscriptions"
    url: https://gemini.google/subscriptions/
---

Gemini is Google's AI assistant, and Google's help pages call the places you use it the Gemini Apps: the web app at gemini.google.com, the Gemini mobile app on Android and iPhone, and desktop apps for Mac and Windows. It works with a Google Account, and it can reach into other Google services when you let it. I wrote this guide from Google's Gemini Apps Help, read on Dec 8, 2026. I haven't used the app for it, so where a detail matters I say what the docs say.

## What Gemini is good at

Google's help pages list the everyday jobs:

- Brainstorming ideas and plans, and summarizing complex topics.
- First drafts of outlines, emails, blog posts and more.
- Making and editing files in a chat, such as documents and spreadsheets.
- Writing, debugging and explaining code, and answering questions about images you upload (the Windows app's page lists both).

Two features go further than a plain chat:

| Feature | What the help pages say it does |
| --- | --- |
| Deep Research | Researches a question across many sources, with Google Search as the default and your files, Gmail or Drive as options. It shows you a research plan you can edit before it starts, and the report usually takes about 5 to 10 minutes. |
| Connected Apps | Lets Gemini work with other apps to finish a request, with your permission: summarize email in Gmail, add events to Google Calendar, play music, or control Google Home devices. |

## Where it slips

Google's help page on responses says Gemini can hallucinate, presenting inaccurate information as fact, and can sometimes produce offensive or inappropriate answers. It can also describe its own workings wrongly, including how it cites sources or gets fresh information. The main help page puts the rule plainly: Gemini can make mistakes, so double-check its answers and don't rely on it for professional advice.

The app gives you a way to check. When an answer used outside material, a **Sources** button appears at the bottom of the answer or inside it, and it opens a side panel with the links. No Sources button means that answer included no links. When an answer is wrong, the thumbs-down button sends Google your feedback.

## How to start

1. Open gemini.google.com in a browser, install the mobile app (on Android it comes from Google Play), or download the desktop app (gemini.google/mac for a Mac, gemini.google/desktop for Windows).
2. Sign in with a Google Account. The help center says a personal account needs you to be 13 or older (or your country's minimum age); a work account needs you to be 18 or older; a school account needs your school's administrator to turn Gemini on.
3. Ask for something you can judge yourself, so you learn how it handles your kind of work.

On the web you can use some features signed out, but the help center says you need to sign in for other features and to save your Gemini history.

For example, a first prompt could be:

```text
Summarize the main arguments for and against a four-day school week, in a short table, and show me where each point comes from.
```

Then open **Sources** under the answer and check that the pages say what the table says.

> [!TIP]
> On the desktop apps, a keyboard shortcut opens Gemini over whatever you're doing: **Option + Space** on a Mac and **Alt + Space** on Windows, the help center says.

## Its quirks

- **Three named models.** The help center lists Gemini 4 Hydrogen (fast, for everyday chat), Gemini 4 Neon (deeper analysis) and Gemini 4 Carbon (which Google calls its strongest, for advanced coding and long problems). **Auto** picks between Hydrogen and a lighter model for each prompt. Without a Google AI plan your chats use Auto; picking a model yourself needs a plan, and locked models show a lock icon.
- **Thinking levels.** After picking a model you can set its thinking level to Low, Medium or High. If you don't choose, it uses Low.
- **Gems are moving to skills.** Gems are customized versions of Gemini for repeated tasks. The help center says that starting in November 2026, Gems will go away on personal Google accounts and move over to skills automatically, so older tutorials that show Gems may not match your screen.
- **Connecting apps.** On the web, open **Customize** in the sidebar, then **Connectors**, and add or disconnect an app there. Typing **@** in the prompt box also lets you pick one.
- **Human review.** Google's privacy notice for the Gemini Apps says human reviewers, including trained reviewers from service providers, read some of the data it collects. The help center asks you not to enter confidential information you wouldn't want a reviewer to see. Your saved chats depend on the **History** setting, which also decides whether you can find old Deep Research reports.

## Plans and limits

The help center says the Gemini Apps have usage limits based on computing power, and a Google AI plan widens access to features and models. Plans and limits change, so this guide doesn't list them: see [Google's Gemini subscriptions page](https://gemini.google/subscriptions/) and the help center's page on [Gemini Apps limits and feature availability](https://support.google.com/gemini/answer/16275805).
