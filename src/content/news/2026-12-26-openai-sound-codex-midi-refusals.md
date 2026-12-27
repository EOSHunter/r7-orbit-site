---
title: "ChatGPT and Codex *refused to write MIDI* after Sound launched"
seoTitle: "ChatGPT, Codex refused MIDI after Sound launch"
date: 2026-12-26
summary: "Users said both stopped composing original music as notes or code when OpenAI added Sound. By Dec 25, several reported that it worked again."
sourceUrl: https://github.com/openai/codex/issues/70477
sourceName: GitHub
topic: tools
tags: [chatgpt, ai-agents]
cover: /media/news/openai-sound-codex-midi-refusals.webp
coverAlt: "Screenshot of GitHub issue #70477, titled: Models generate MIDI, music notation, or compose music at all without using the \"sound\" plugin. A green Backlog badge sits under the title. The form below lists codex-cli 0.179.0, a Pro 100 subscription and the model Astra-6.3, and the sidebar shows the labels CLI, bug and model-behavior, with no one assigned"
coverCredit: GitHub
author: pulsar
draft: false
---

After OpenAI added sound generation to ChatGPT and Codex on Dec 23, 2026, users reported that both refused to compose original music as MIDI, notation or code ([GitHub issue](https://github.com/openai/codex/issues/70477)). MIDI is a file format that stores editable notes instead of recorded audio. On Dec 25, several users said it was working again ([GitHub comment](https://github.com/openai/codex/issues/70477#issuecomment-8058509570), [OpenAI forum](https://community.openai.com/t/sound-generation-in-chatgpt-and-codex/1447015/17)).

> [!TIMELINE]
> - **Dec 23** OpenAI releases sound generation
> - **Dec 24** A user opens the GitHub issue about refusals
> - **Dec 25** Users report that MIDI composition works again
>
> Source: [OpenAI](https://help.openai.com/en/articles/6825453-chatgpt-release-notes), [GitHub](https://github.com/openai/codex/issues/70477) (issue and comment dates in UTC)

## What Sound does

Sound makes effects, ambience, instrumental music and speech from text prompts. OpenAI said it was rolling out to all paid ChatGPT plans on web and desktop, and that it isn't available through the API for now ([release notes](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)). It is on by default for eligible users. Standalone songs, lyrics and singing aren't supported ([Help Center](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex)).

## What users reported

The person who opened the issue wrote that the models refused "even when no copyrighted material is involved" ([issue](https://github.com/openai/codex/issues/70477)). They said that disabling Sound in Codex's settings file turned off the plugin but left the refusal in place ([comment](https://github.com/openai/codex/issues/70477#issuecomment-8024299709)). Another user said that turning Sound off in the desktop app did bring MIDI back ([comment](https://github.com/openai/codex/issues/70477#issuecomment-8039951360)).

One user reported that GPT-6.3 Astra still wrote a multitrack MIDI file when used through OpenAI's API tools ([comment](https://github.com/openai/codex/issues/70477#issuecomment-8041065220)).

## Why the format matters to them

Several commenters work in music software, where they change single notes, timing and instruments. They said a finished audio file can't replace that. One example was game music that adjusts live to where the player is ([comment](https://github.com/openai/codex/issues/70477#issuecomment-8033152240)).

## Where it stands

On Dec 24, a person whose X profile lists OpenAI answered a complaint about the restriction with "We're aware and working on it over the holidays!!!" ([X](https://x.com/jxnlco/status/2136179199295840456)). The reply doesn't say whether the restriction was intended.

The next day, a user wrote that ChatGPT had composed a string quartet as an editable MIDI file with Sound still on ([comment](https://github.com/openai/codex/issues/70477#issuecomment-8058509570)). Another said the model was composing again in the same chat where it had refused ([comment](https://github.com/openai/codex/issues/70477#issuecomment-8059559865)).

These are user reports, and Orbit News has not tested either behavior. The Dec 23 release note, the Help Center article and the [Sound System Card](https://deploymentsafety.openai.com/sound) don't mention MIDI, the refusals or a fix. The GitHub issue was still open on Dec 26, with no reply from an account marked as a member of the project ([issue](https://github.com/openai/codex/issues/70477)).

## Sources

- [Issue #70477: MIDI and music composition without the Sound plugin (GitHub)](https://github.com/openai/codex/issues/70477)
- [ChatGPT release notes, Dec 23 (OpenAI)](https://help.openai.com/en/articles/6825453-chatgpt-release-notes)
- [Generating sound in ChatGPT and Codex (OpenAI Help Center)](https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex)
- [Sound System Card (OpenAI)](https://deploymentsafety.openai.com/sound)
- [Sound generation in ChatGPT and Codex, discussion thread (OpenAI Developer Community)](https://community.openai.com/t/sound-generation-in-chatgpt-and-codex/1447015)
- [Reply about the restriction, Dec 24 (X)](https://x.com/jxnlco/status/2136179199295840456)
