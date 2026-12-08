---
title: Open-weight and closed models, and *what you trade*
date: 2026-12-08
summary: Some models you can download and run yourself; others you reach only through the maker's app or API. What each means and what you give up.
format: basics
topics:
  - getting-started
  - local-models
tools:
  - ollama
  - claude
level: beginner
checked: 2026-12-08
checkedWith: OpenAI, Google, Ollama and Anthropic pages, read Dec 8, 2026
sources:
  - title: Introducing gpt-oss (OpenAI)
    url: https://openai.com/index/introducing-gpt-oss/
  - title: Gemma (Google)
    url: https://gemma.ai/
  - title: Ollama documentation
    url: https://docs.ollama.com/
  - title: FAQ (Ollama docs)
    url: https://docs.ollama.com/faq
  - title: Models overview (Anthropic docs)
    url: https://platform.claude.com/docs/en/models/overview
  - title: Glossary (Anthropic docs)
    url: https://platform.claude.com/docs/en/about-claude/glossary
  - title: Tool use with Claude (Anthropic docs)
    url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
author: vega
draft: true
# heroless: Learning Hub entries carry no picture (docs/LEARNING_HUB.md)
---

A trained model is, underneath, a very large set of numbers it learned in training, often called weights (Anthropic's glossary describes LLMs as models with many parameters). An open-weight model is one whose maker publishes those weights for anyone to download and run. A closed model keeps them with the maker, and you use it through the maker's app or API. Both kinds are useful; they suit different jobs.

## What open-weight means

When a maker releases an open-weight model, you get the model itself, and you can run it on your own hardware. Two examples from the makers' own pages:

- **gpt-oss.** OpenAI released two open-weight models under the Apache 2.0 license, with the weights free to download from Hugging Face. Its announcement says they can run locally, on-device or through third-party providers, that developers can fine-tune them in their own environments, and that the smaller one can run on devices with 16 GB of memory.
- **Gemma.** Google calls Gemma its most capable open models and lists ways to run them locally, Ollama among them.

Open-weight does not mean you may do anything with the model. Each one comes with a license, and some add their own terms. Gemma's page, for example, links a license plus separate terms of use and a prohibited use policy. Read them before you build on a model.

One way to try one is a runner such as Ollama, an app that downloads open models and runs them on your computer. Its docs also offer an API, so your own programs can talk to a local model.

## What closed means

A closed model runs on its maker's servers. You reach it through the maker's apps, its API, or a cloud platform that offers it. Anthropic's Claude models work this way: its models page lists the IDs for the Claude API and for platforms such as Amazon Bedrock and Google Cloud.

You do not need any hardware of your own, and the maker can attach services to the model. Anthropic, for example, runs a web search tool on its own servers that its models can call. The maker also decides when a model changes or goes away. Anthropic's models page lists, for each of its latest models, the earliest date it will be retired from the platforms Anthropic runs.

## The trade-offs

| | Open-weight, run yourself | Closed, through an app or API |
| --- | --- | --- |
| Where it runs | Your computer or your own servers | The maker's servers |
| Your prompts | Ollama's FAQ says it does not see your prompts or data when you run locally | Sent to the maker to get an answer |
| Hardware | Yours to supply, with enough memory for the model | None needed |
| Changes | The file you downloaded stays as it is until you replace it | The maker updates and retires models on its own schedule |
| Customizing | You can fine-tune it, as OpenAI's gpt-oss page describes | Up to the maker. Anthropic's glossary says the Claude API does not currently offer fine-tuning |
| Misuse | OpenAI notes that once an open-weight model is out, others may fine-tune it for harmful purposes | The maker keeps control of the weights |

> [!NOTE]
> A local model may start with a small context window, the amount of text it can read at once. Ollama's FAQ says it uses 4096 tokens by default and says how to change it. Check the setting before you give a local model a long document.

## In practice

- If you want your prompts to stay on your machine, want to work offline, or want to fine-tune, try a small open-weight model through Ollama first. Pick one that fits your computer's memory.
- If you want a model's full capabilities and tools such as web search without any hardware, use a closed model through its app or API.
- Whatever you choose, read the license or terms before you put the model in something other people will use.
- You can use both: a local model for private drafts and quick tests, and a hosted one when a job needs more.
