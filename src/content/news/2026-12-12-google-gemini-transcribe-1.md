---
title: "Google releases Gemini Transcribe 1 and a *live* model for voice agents"
seoTitle: "Google Gemini Transcribe 1 and Transcribe Live 1"
date: 2026-12-12
summary: "Google announced Gemini Transcribe Live 1 for real-time speech-to-text and Gemini Transcribe 1 for recordings up to 8 hours, both in the Gemini API."
sourceUrl: https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/
sourceName: Google
topic: models
tags: [google, voice, ai-agents]
cover: /media/news/google-gemini-transcribe-1.webp
coverAlt: "Google's header image for the announcement. The word Introducing in small dark type above Gemini Transcribe Live 1 & Gemini Transcribe 1 in large dark sans-serif type on two lines, on a soft light-blue and white gradient with a blurred pale-blue shape in the upper right and the four-pointed Gemini spark in red, yellow, green and blue at the bottom center"
coverCredit: Google
author: pulsar
draft: false
---

Google announced two speech-to-text models on Dec 10, 2026, Gemini Transcribe Live 1 for real-time streaming and Gemini Transcribe 1 for recorded audio ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)). Developers can use both through the Gemini API and Google AI Studio.

> [!NUMBERS]
> - **8** hours, the longest recording Gemini Transcribe 1 accepts
> - **1,000** custom terms per request, on both models
> - **8** speakers told apart, on recordings under 15 minutes
> - **93** languages for Transcribe 1, and 88 for Live 1
>
> Source: [Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)

## What happened

Gemini Transcribe Live 1 transcribes speech as it arrives. Google built it for cascaded voice agents, which chain a speech-to-text model, a language model and a text-to-speech model, and for live phone calls at 8kHz, the audio quality of a phone line. Pipecat, Agora, LiveKit and Stream are integrating it ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)).

Gemini Transcribe 1 works on finished recordings. It returns word-level timestamps and can label who is speaking, a task called diarization. Both models return the language of the audio as a tag, and both accept a list of custom terms specific to a field, so the model can recognize them. Their predecessors are Gemini 3.5 Transcribe Live and Gemini 3.5 Transcribe ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)).

| | Gemini Transcribe Live 1 | Gemini Transcribe 1 |
| --- | --- | --- |
| Model ID | `gemini-transcribe-live-1` | `gemini-transcribe-1` |
| Audio | Real-time streams | Recordings up to 8 hours |
| Languages | 88 | 93 |
| Input, per 1M audio tokens | $2.50 | $1.25 |
| Output, per 1M text tokens | $15.00 | $7.50 |

The announcement gives no prices. The model IDs and paid-tier prices above come from Google's [Gemini API pricing page](https://aistudio.google.com/docs/pricing), which also lists a free tier for both models.

## What Google reports on accuracy

Word error rate (WER) is the share of words a model gets wrong, so lower is better. In Google's announcement, Live 1 ranks #1 for streaming on Voice Arena for WER and entity accuracy, and #3 for pre-recorded audio. On Artificial Analysis, Google says Live 1 has a 2.6% streaming WER, #3 overall, and Transcribe 1 has a 2.2% non-streaming WER, down from 2.6% ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)).

Google also says Transcribe 1 processes recorded audio about 30% faster than Gemini 3.5 Transcribe. On FLEURS, a multilingual speech test set, it reports 19 of 25 major languages below a 5% word or character error rate ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)).

## Why it matters

A builder choosing a transcription model now has two more options, days after [Cohere released its open-weight Transcribe 2](/news/2026-12-08-cohere-transcribe-2/). Google's models are hosted and reach beyond developers. The announcement says they are generally available to enterprises in Gemini for business, and in the Gemini app and YouTube automatic captions, and are rolling out on Chrome and Google Antigravity ([Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)).

## What is not known

Voice Arena and Artificial Analysis are third-party leaderboards, but the rankings here are as Google reports them, and I did not check either leaderboard. The post's benchmark charts are images, so only the figures it gives as text appear above. The post does not name the model that scored the earlier 2.6% non-streaming WER.

## Sources

- [Accurate, robust transcription for real-world audio (Google)](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)
- [Gemini API pricing (Google AI Studio)](https://aistudio.google.com/docs/pricing)
