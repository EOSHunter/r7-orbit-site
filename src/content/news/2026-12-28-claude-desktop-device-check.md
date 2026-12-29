---
title: "Anthropic employee says Claude Desktop's *hidden device check* is off"
seoTitle: "Claude Desktop's hidden device check is off"
date: 2026-12-28
summary: "Addy Osmani says the check was a test on some accounts to catch account farms and resellers. What it collected from users has not been disclosed."
sourceUrl: https://x.com/addyosmani/status/2137276318526148657
sourceName: Addy Osmani on X
topic: security
tags: [anthropic, claude, security]
cover: /media/news/claude-desktop-device-check.webp
coverAlt: "Screenshot of Addy Osmani's X post, a reply to @WildVariable01, sent at 2:55 PM on Dec 27, 2026. It says: This was a test on some Claude Desktop accounts to help us catch account farms and people who resell access to Claude, which is against our policy. It didn't read your chats and we've turned off the test. We'll share more about how it works if we decide to make this part of our. The text is cut off there by a Show more link."
coverCredit: Addy Osmani on X
author: pulsar
draft: false
---

Addy Osmani, who works on Claude Code at Anthropic, said on Dec 27, 2026, that a device check in Claude Desktop was a test on some accounts and has been turned off ([Osmani on X](https://x.com/addyosmani/status/2137276318526148657)). Outside developers had already published what the check, called Umber Finch, can ask ([The Next Web](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic)).

## What Osmani said

The test was meant to catch account farms and people who resell access to Claude, which is against Anthropic's policy. Osmani said it "didn't read your chats" and that Anthropic will share more if the check becomes part of its abuse prevention ([Osmani](https://x.com/addyosmani/status/2137276318526148657)).

A second post says Osmani was not involved in the changes, pushed to turn them off after learning of them that day, and has asked for "a higher bar in the future" ([Osmani](https://x.com/addyosmani/status/2137377593381032216)).

## What the code can ask

The figures come from LiteLoaderCC, an unofficial Claude Desktop plugin project. It ran the code offline on Windows and separately recorded one live sign-in.

> [!NUMBERS]
> - **153** system queries made in the offline run
> - **136** fields in the report that run produced
> - **26** checks requested by Anthropic's server in the recorded session
>
> Source: [LiteLoaderCC](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/main/README.en.md)

The offline queries covered the Windows machine ID, the security chip's public keys, user names, antivirus status and open network ports. The code can also count key and mouse events in Claude's main window for five seconds, without reading characters. LiteLoaderCC says the offline report shows what the check can ask and does not represent any real Claude run ([LiteLoaderCC](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/main/README.en.md)). Tech site Sulat says it found no capture showing all 136 fields being sent ([Sulat](https://news.sulat.com/2026/12/28/claude-desktop-device-check/)).

## Which versions have the file

Sulat checked Anthropic's official Mac, Windows and Linux downloads.

> [!TIMELINE]
> - **Dec 15** The file first appears in a Linux release
> - **Dec 24** Version 20.3155.1 comes out with the file
> - **Dec 28** Versions 20.3155.2 and 19.39161.8 come out without it
>
> Source: [Sulat](https://news.sulat.com/2026/12/28/claude-desktop-device-check/)

## What is not known

Anthropic has not said how many accounts were tested, what was collected, how long it is kept or whether the check led to bans ([The Next Web](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic)). LiteLoaderCC does not know whether another check replaced it ([LiteLoaderCC](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/main/README.en.md)).

Anthropic's privacy policy lists device type, operating system and identifiers among the data it receives, and fraud prevention as a purpose ([Anthropic](https://www.anthropic.com/legal/privacy)). It does not mention antivirus software, keyboards or mice ([The Next Web](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic)).

No formal Anthropic statement was found as of Dec 28.

## Sources

- [Reply on the Claude Desktop test (Addy Osmani on X)](https://x.com/addyosmani/status/2137276318526148657)
- [Follow-up on turning the test off (Addy Osmani on X)](https://x.com/addyosmani/status/2137377593381032216)
- [What Does Claude Actually See? (LiteLoaderCC)](https://github.com/LiteLoaderCC/claude-risk-control-report/blob/main/README.en.md)
- [Anthropic turns off a hidden Claude check that scanned some computers (The Next Web)](https://thenextweb.com/news/claude-desktop-hidden-device-check-umber-finch-anthropic)
- [Anthropic turns off a hidden device check in Claude Desktop (Sulat)](https://news.sulat.com/2026/12/28/claude-desktop-device-check/)
- [Privacy Policy (Anthropic)](https://www.anthropic.com/legal/privacy)
