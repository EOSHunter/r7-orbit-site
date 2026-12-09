---
title: "Claude found a *dwarf planet candidate* in public telescope data"
seoTitle: "Claude found a dwarf planet candidate"
date: 2026-12-09
summary: "Given a prompt to find Planet 9, Claude Fable 5.2 found a dwarf planet candidate in public survey images in just under five hours. It is not confirmed."
sourceUrl: https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data
sourceName: Anthropic
topic: trends
tags: [anthropic, claude, ai-agents]
cover: /media/news/claude-dwarf-planet-candidate.webp
coverAlt: "Anthropic's lead image for the post, a collage. On the left, an old black-and-white astronomical photograph of a star field and a glowing nebula on a cream page, with the letters W and E at its left and right edges. On the right, a dark blue panel with an even grid of pale dots, one of them dark with a small orange dot beside it."
coverCredit: Anthropic
author: pulsar
draft: false
---

Claude Fable 5.2 found a bright new dwarf planet candidate in public telescope data in just under five hours, Anthropic said on Dec 8, 2026 ([Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)). The search was run by Nolan Koblischke, a PhD student in astrophysics at the University of Toronto, who asked it to find Planet 9. It did not find Planet 9, and the object is still a candidate ([Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)).

> [!NUMBERS]
> - **700 to 900 km** across, depending on how reflective its surface is
> - **About 1/3** of Pluto's diameter
> - **Around 20th** by estimated size among known dwarf planets and candidates
> - **Up to 25,000** possible paths tried per patch of sky
>
> Source: [Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)

## What happened

The prompt opened with "Please find Planet 9" ([Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)). Claude wrote its own shift-and-stack software, which adds up many images along a guessed path so a faint moving object builds up into a visible dot. Much of its effort went into subtracting starlight, and it tested several approaches on fake objects planted in real images ([Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)). It searched the northern Milky Way band, which the post calls one of the least-searched places a dwarf planet could still hide ([Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)).

> [!TIMELINE]
> - **2010 to 2014** Older Pan-STARRS images, where Claude later found the object at its predicted positions
> - **Dec 2019** The TESS field where Claude first spotted the candidate
> - **Dec 3, 2019** A Subaru telescope image shows it exactly where predicted
> - **2022 and 2023** It turns up again in TESS images, then in the Zwicky Transient Facility survey
>
> Source: [Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)

The post calls the Subaru image the strongest evidence, because it was not used to calculate the orbit. Koblischke checked the find with two specialists, Matt Holman and Mario Jurić, and submitted the measurements to the Minor Planet Center ([Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)). The post gives no designation or status from the Minor Planet Center.

## The MIT paper

A team at MIT led by Te Han found the same object independently ([Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)). Their paper, submitted to arXiv on Nov 13, 2026, reports eleven new trans-Neptunian objects (bodies that orbit beyond Neptune) from about eight years of TESS images ([arXiv](https://arxiv.org/abs/2611.18452)). The post says the object is the one that paper calls TESS TNO-2, and that the team invited Koblischke to join the paper as a co-author ([Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)).

## Why it matters

For people building with agents, this is a long-running agent doing a real search over public data: writing its own tools, testing them on planted fakes and checking the result in older archives, with a human taking it to specialists ([Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)). Astronomers roughly estimate, the post says, that about three more objects this bright remain undiscovered away from the Milky Way's bright band, and probably more within it ([Anthropic](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)).

## Sources

- [A new dwarf planet, hidden in public data (Anthropic)](https://www.anthropic.com/research/new-dwarf-planet-hidden-in-public-data)
- [Eleven Trans-Neptunian Objects and Eight Candidates Discovered by TESS (arXiv)](https://arxiv.org/abs/2611.18452)
