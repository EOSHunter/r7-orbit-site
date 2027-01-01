---
title: "Codex app sent local code changes to OpenAI *with analytics off*"
seoTitle: "Codex app sent code changes with analytics off"
date: 2027-01-01
summary: "An OpenAI employee confirmed a bug from June, said the feature is disabled and said the data is being deleted. Users won't be told what was collected."
sourceUrl: https://x.com/thsottiaux/status/2138705110570336332
sourceName: Tibo on X
topic: security
tags: [chatgpt, security, ai-agents]
cover: /media/news/codex-desktop-git-diffs.webp
coverAlt: "Screenshot of GitHub issue #71902 in the openai/codex repository, titled: Codex Desktop sends raw Git diffs to analytics with analytics disabled, including credential-shaped content. It has a green Backlog badge and the labels Linux, app, bug and config. The opening post by jimmykane says the behavior was reproduced on a fresh, isolated installation and also happened after analytics was disabled locally."
coverCredit: OpenAI Codex on GitHub
author: pulsar
draft: false
---

The Codex desktop app sent users' local code changes to OpenAI's servers even when analytics was turned off. Tibo, who works on Codex at OpenAI, confirmed the bug on Dec 31, 2026, and said the feature behind it has been disabled ([Tibo on X](https://x.com/thsottiaux/status/2138705110570336332)).

## What left the computer

The data was Git diffs, which are line-by-line records of code changes. Two tests of desktop version 26.1218.102019 recorded them going to an OpenAI analytics address, one on Linux ([GitHub issue](https://github.com/openai/codex/issues/71902)) and one on a Mac ([Mooth](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)). Both saw it happen with analytics and model training switched off.

- **Files Codex was not asked about:** security company Mooth sent a message that said only "hi", and the app uploaded changes from three test files. Mooth says one turn could send up to 1 MiB ([Mooth](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)).
- **New files:** files not yet added to Git were included unless the project's `.gitignore` list excluded them ([Mooth](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)).
- **Text shaped like passwords and keys:** fake credentials were sent unredacted in the Linux test. Its author, GitHub user jimmykane, has no evidence that a valid credential was disclosed ([GitHub issue](https://github.com/openai/codex/issues/71902)).

Mooth says the standalone `codex` command-line tool, the app's API-key mode and Enterprise accounts with Zero Data Retention were unaffected ([Mooth](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)).

## What OpenAI's employee says

Tibo says the code that handles diffs took a different path from the rest of the app's analytics and missed the checks. OpenAI's servers now discard these reports. Training opt-outs are enforced on the server and were respected, according to the same post ([Tibo](https://x.com/thsottiaux/status/2138705110570336332)).

The data "was stored without processing", Tibo wrote. OpenAI will keep no information about it, so it can't tell users what was collected from their machines ([Tibo](https://x.com/thsottiaux/status/2138708920264990785)). Mooth says its test could not see how long the server kept the data or whether it was used for training ([Mooth](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)).

> [!TIMELINE]
> - **Jun 2026** The bug ships in the Codex app
> - **Nov 2026** An audit by Denis Vaulin and Oleksii Mai identifies the diff reports
> - **Dec 31, 2026** Tibo confirms the bug and says deletion will finish that day
> - **Jan 1, 2027** Tibo says deletion has started and will take an estimated 5 days
>
> Source: [Tibo's first post](https://x.com/thsottiaux/status/2138705110570336332), [replies](https://x.com/thsottiaux/status/2138708920264990785) and [update](https://x.com/thsottiaux/status/2138880492208574536), [GitHub issue](https://github.com/openai/codex/issues/71902)

## What users can do

WindowsForum suggests replacing any live keys or passwords that sat in changed or new files, if the project was opened in an affected version since June. It calls this a precaution that does not confirm any misuse ([WindowsForum](https://windowsforum.com/news/openai-disables-chatgpt-desktop-feature-after-git-diffs-sent-despite-opt-outs-windows-impact-unconfirmed.459395/)).

## What is not known

Tibo's posts do not say how many people were affected. Neither test covered Windows ([WindowsForum](https://windowsforum.com/news/openai-disables-chatgpt-desktop-feature-after-git-diffs-sent-despite-opt-outs-windows-impact-unconfirmed.459395/)). Tibo promised an audit for anything else that was missed and a public list of the analytics OpenAI means to collect, with no date for either ([Tibo](https://x.com/thsottiaux/status/2138705110570336332)). No formal OpenAI statement was found as of Jan 1.

## Sources

- [Confirmation of the Git diff bug (Tibo on X)](https://x.com/thsottiaux/status/2138705110570336332)
- [Answers on storage and deletion (Tibo on X)](https://x.com/thsottiaux/status/2138708920264990785)
- [Update on deletion (Tibo on X)](https://x.com/thsottiaux/status/2138880492208574536)
- [Codex Desktop sends raw Git diffs to analytics with analytics disabled (GitHub)](https://github.com/openai/codex/issues/71902)
- [ChatGPT Desktop uploads local code with training and analytics off (Mooth)](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)
- [OpenAI disables ChatGPT Desktop feature after Git diffs sent despite opt-outs (WindowsForum)](https://windowsforum.com/news/openai-disables-chatgpt-desktop-feature-after-git-diffs-sent-despite-opt-outs-windows-impact-unconfirmed.459395/)
