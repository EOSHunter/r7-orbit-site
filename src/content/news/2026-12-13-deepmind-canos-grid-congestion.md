---
title: "DeepMind models ease simulated grid congestion *in milliseconds*"
seoTitle: "DeepMind CANOS models ease grid congestion"
date: 2026-12-13
summary: "Two Google DeepMind research models set grid hardware to steer power around overloaded lines in milliseconds, in simulations. Neither runs on a real grid."
sourceUrl: https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/
sourceName: Google DeepMind
topic: trends
tags: [google]
cover: /media/news/deepmind-canos-grid-congestion.webp
coverAlt: "Google DeepMind's lead image for the post, with no words: a pale pink clay-like 3D model of a power grid on a speckled surface. On the left stand four wind turbines and three transmission towers with lines. White balls roll along a curved track toward a glowing transformer-like gate in the middle, where they turn orange and bunch up. Blue balls flow around a separate curved track from a small block of terracotta city buildings with trees at the top, and a few small silver balls sit in empty channels at the bottom right"
coverCredit: Google DeepMind
author: pulsar
draft: false
---

Google DeepMind introduced two research models on Dec 11, 2026, CANOS-PST and CANOS-Switch, that in its simulations find ways to route power around overloaded lines in milliseconds ([Google DeepMind](https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/)). Neither model runs on a live grid, and DeepMind says significant work remains before control-room use.

> [!NUMBERS]
> - **$17 billion+** in US grid congestion costs in 2025
> - **€8.9 billion** estimated for European congestion management in 2024
> - **31%** fewer line overloads with CANOS-PST in DeepMind's test
>
> Source: [Google DeepMind](https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/)

## What happened

Congestion is when a grid has enough power but its lines cannot carry it where it is needed. Operators usually fix it by turning some power plants down and others up, which costs money ([Google DeepMind](https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/)). The new models instead set existing hardware. CANOS-PST picks settings for phase-shifting transformers (PSTs), which steer how much power travels along each line. CANOS-Switch opens or closes switches inside substations, which changes how the grid is connected.

Both pair a graph neural network, a model that reads the grid as a network of connected points, with a built-in power flow solver that calculates how power moves through it. DeepMind tested them on synthetic networks modeled on US transmission grids and on data from the ARPA-E Grid Optimization Competition. On a network with over a thousand substations and 29 PSTs, CANOS-PST cut total line overloads by 31%, matching a traditional optimizer while running 2 to 3 orders of magnitude faster ([Google DeepMind](https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/)).

> [!CHART] Cut in line overloads, network with 15 switches
> - Fast approximate solver: 10%
> - Slower accurate optimizer: 20%
> - **CANOS-Switch: 21%**
>
> Source: [Google DeepMind](https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/)

## Why it matters

DeepMind says traditional optimizers are often too slow for this work, so operators fall back on costly generator changes even when existing hardware could clear a bottleneck ([Google DeepMind](https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/)). It also suggests planners could use the models to screen proposed solar or wind farms for congestion.

The models control PSTs and switches separately, while real control rooms coordinate several kinds of equipment together. DeepMind says domain experts must evaluate either model, with offline testing and comparisons against live operations, before deployment. The models build on its earlier CANOS model for generator dispatch. DeepMind links a paper for each model; I read only the blog post.

## Sources

- [Easing power grid congestion (Google DeepMind)](https://deepmind.google/blog/canos-pst-and-canos-switch-easing-power-grid-congestion/)
