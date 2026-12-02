---
title: "NVIDIA's *OpenShell* agent sandbox comes to Perplexity and ServiceNow"
seoTitle: "NVIDIA OpenShell comes to Perplexity, ServiceNow"
date: 2026-12-02
summary: "At GTC Washington, D.C., NVIDIA said its OpenShell agent runtime is coming to Perplexity and ServiceNow apps, and announced two Nemotron models."
sourceUrl: https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/
sourceName: NVIDIA
topic: tools
tags: [nvidia, ai-agents]
cover: /media/news/nvidia-openshell-local-agents.webp
coverAlt: "NVIDIA's lead image for the post: on a black background, a monitor showing a green and blue hills wallpaper with Perplexity's white logo mark in a rounded tile, an open black desktop tower with a large motherboard and a gold-framed chip, a small gold-colored compact computer to the right, a green label reading NVIDIA Local AI at lower right, and glowing green and white vertical light streaks along the bottom"
coverCredit: NVIDIA
author: pulsar
draft: false
---

On Dec 1, 2026, at GTC Washington, D.C., NVIDIA said OpenShell, its open agent runtime that runs an agent in a sandbox under user-defined security policies, is coming to Perplexity's Portable Computer and ServiceNow's Arc desktop agent ([NVIDIA](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/)). It also announced two Nemotron models for agents.

> [!TIMELINE]
> - **Dec 1** NVIDIA announces the OpenShell partners, Nemotron 4 Super and Nemotron 3.5 Decision
> - **Later this week** OpenShell in beta in Perplexity's Portable Computer Windows app
> - **Dec 15** Nemotron 3.5 Decision available, per Kari Briski ("later this month" in NVIDIA's other post)
> - **Early 2027** Nemotron 4 Super expected
>
> Source: [NVIDIA](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/), [NVIDIA](https://blogs.nvidia.com/blog/gtc-washington-dc-kari-briski-open-models/)

## OpenShell

NVIDIA says an agent that reads files, runs tools and writes code needs clear limits. Its example is a coding agent allowed to edit and test freely in one repository, without asking permission at every step, while the rest of the system stays off limits ([NVIDIA](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/)).

Perplexity is enabling OpenShell in beta in its Portable Computer Windows app, which NVIDIA says is coming later this week. NVIDIA says ServiceNow built Arc on OpenShell to enforce agent policy on local systems, and that Arc uses NVIDIA NeMo Switchyard to send queries to smaller, cheaper models and escalate to larger ones when needed ([NVIDIA](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/)).

## The agent models

Nemotron 4 Super is the first model in the Nemotron 4 family, designed for long-running coding and enterprise knowledge-work agents ([NVIDIA](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/)). Nemotron 3.5 Decision is an 8-billion-parameter open model that helps an agent classify requests, pick tools, or hand complex cases to a person or a larger model. NVIDIA says it runs locally with vLLM on DGX Spark, DGX Station and RTX PRO 6000 ([NVIDIA](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/)).

NVIDIA also announced Model Risk Bench, with more than 65 risk management and evaluation contributions from across the ecosystem ([NVIDIA](https://blogs.nvidia.com/blog/gtc-washington-dc-kari-briski-open-models/)).

## Hardware

The NVIDIA Sync app now clusters up to eight DGX Spark systems to pool memory for models too large for one machine ([NVIDIA](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/)).

## What is not known

NVIDIA gives no parameter count, benchmark results or license for Nemotron 4 Super, and no firm date beyond early 2027. Neither post gives a date for OpenShell beyond Perplexity's beta or says when ServiceNow's Arc is available ([NVIDIA](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/)).

## Sources

- [NVIDIA Local AI Systems Give America Private, Secure Access to Open Source Models, Agents and Operating Systems Running on Device (NVIDIA)](https://blogs.nvidia.com/blog/local-ai-openshell-rtx-spark-gtc-dc/)
- [NVIDIA's Kari Briski: Open Models Are Driving a 'Fundamental Shift in Developing and Building Software' (NVIDIA)](https://blogs.nvidia.com/blog/gtc-washington-dc-kari-briski-open-models/)
