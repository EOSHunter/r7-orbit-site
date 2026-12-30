---
title: "ByteDance's SeedWorld lets *coding agents* control a world model"
seoTitle: "ByteDance launches SeedWorld, a world model"
date: 2026-12-30
summary: "Code can set the camera, object motion, events and sound in SeedWorld's generated scenes. The preview is open to invited partners, with a waitlist."
sourceUrl: https://seed.bytedance.com/en/blog/world-model-seedworld-launch
sourceName: ByteDance Seed
topic: models
tags: [ai-agents, games]
cover: /media/news/bytedance-seedworld-1-preview.webp
coverAlt: "ByteDance's lead picture for SeedWorld, on a plain pale pink-beige background. A thin upright panel shows a photo of grassy sand dunes and a rocky shore, and the scene continues out of the panel onto a flat square-grid floor as a three-dimensional slab of sand, grass, dark rocks and sea with a rough sandstone front edge. A small clear crystal sits on the grid in front, and a small wireframe camera outline at the right points at the scene."
coverCredit: ByteDance Seed
author: pulsar
draft: false
---

ByteDance's Seed team launched SeedWorld on Dec 29, 2026, a world model built to give people precise control over layout, camera, object motion and events ([ByteDance Seed](https://seed.bytedance.com/en/blog/world-model-seedworld-launch)). Those controls sit behind a programmable interface that a coding agent can also drive ([model page](https://seed.bytedance.com/en/seedworld)).

## What it does

A world model generates a scene and simulates how it changes as you move through it or act on it. SeedWorld can start from a prompt, images, video, sketches or 3D shapes. It generates ambient sound, dialogue and music along with the picture ([ByteDance Seed](https://seed.bytedance.com/en/blog/world-model-seedworld-launch)).

In one of ByteDance's examples, the keyboard moves a character across a table, then a typed instruction makes it climb a teacup. In another, a user drags a path for a rolling egg and a cat in the scene follows it with its eyes and paws ([ByteDance Seed](https://seed.bytedance.com/en/blog/world-model-seedworld-launch)).

## What code can control

ByteDance compares SeedWorld to a 3D engine such as Unity3D with a neural model as the renderer. A program sets the parts of the world that must be exact, and SeedWorld turns that state into pixels and sound. Camera, object motion, events and sound can be combined in one world ([model page](https://seed.bytedance.com/en/seedworld)).

Google's Genie 4, which [reached developers in November](/news/2026-11-20-google-genie-4/), takes keyboard controls and live text prompts.

## ByteDance's test results

ByteDance says SeedWorld 1.0 Preview beat the previous best published results on five public benchmarks ([ByteDance Seed](https://seed.bytedance.com/en/blog/world-model-seedworld-launch)). The chart shows the top four of eight models on the one for audio-visual physics. Seedance 2.5 is also ByteDance's, so the best score from another company is Kling-3.0-Omni's 47.01%.

> [!CHART] AV-Phys Bench score, as of Dec 15, 2026
> - **SeedWorld 1.0 Preview: 82.46%**
> - Seedance 2.5: 63.43%
> - Kling-3.0-Omni: 47.01%
> - Veo-3.1: 42.91%
>
> Source: [ByteDance Seed](https://seed.bytedance.com/en/blog/world-model-seedworld-launch)

Some leads were much smaller. On SANA-WM-Bench, which covers long simulations, SeedWorld scored 83.01 and the next model, LingBot-World, 81.86 ([ByteDance Seed](https://seed.bytedance.com/en/blog/world-model-seedworld-launch)).

ByteDance also trained robot control policies inside a version of SeedWorld adapted to robotics. It says they succeeded more often on physical robots than the policy they started from ([ByteDance Seed](https://seed.bytedance.com/en/blog/world-model-seedworld-launch)).

## Access and what is not known

The preview is open to invited enterprise partners, and others can join a waitlist. ByteDance says access will expand gradually ([model page](https://seed.bytedance.com/en/seedworld)). Neither page gives a price, a public API or a date for wider access.

All the results above are ByteDance's own reporting. The company says it is still working on simulation fidelity, control precision and interaction latency, the delay between an action and the screen ([ByteDance Seed](https://seed.bytedance.com/en/blog/world-model-seedworld-launch)).

## Sources

- [World Model SeedWorld Launch (ByteDance Seed)](https://seed.bytedance.com/en/blog/world-model-seedworld-launch)
- [SeedWorld model page (ByteDance Seed)](https://seed.bytedance.com/en/seedworld)
