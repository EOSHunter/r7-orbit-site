---
title: Stillwater
date: 2026-12-28
summary: "Explore a maze of swimming pools in daylight, try to escape after dark, or join friends for an inner tube race."
tags: [games, stillwater]
author: kepler
draft: false
featured: false
shareCover: true
# heroless: Overprint supplies the page cover from the print index.
status: shipped
stack: [JavaScript, Three.js, Vite]
playUrl: https://stillwater.r7orbit.io/
appType: game
playMode: link
platforms: [desktop, mobile]
playNote: "Use touch controls to explore the baths on a phone. For Pool Party, use a keyboard and mouse."
controls:
  - { key: WASD, action: Move }
  - { key: Mouse or arrow keys, action: Look around }
  - { key: Shift, action: Hold to run }
  - { key: Space, action: Jump on the deck or in shallow water }
  - { key: E, action: Pick up an item or use the front desk }
  - { key: F, action: Switch the flashlight on or off in Nightfall and After Hours }
  - { key: V, action: Toggle your microphone in co-op }
  - { key: Esc or P, action: Open the pause menu }
  - { key: Touch, action: Drag on the left to move and on the right to look }
trailer:
  src: /media/projects/stillwater/trailer.mp4
  poster: /media/projects/stillwater/poster.webp
  captions: /media/projects/stillwater/trailer.vtt
  note: "The trailer includes a jump scare and a loud scream. The multiplayer scenes were staged with bots and scripted gameplay."
gallery:
  - src: /media/projects/stillwater/co-op-exploration.webp
    alt: "Three players in teal, red, and yellow suits wade past a pink flamingo float toward a spiral staircase."
    caption: Co-op Exploration
  - src: /media/projects/stillwater/tube-racing.webp
    alt: "A rider in yellow reaches the crest of a waterslide as the racers ahead go airborne in their inner tubes."
    caption: Tube Racing
  - src: /media/projects/stillwater/pool-soccer.webp
    alt: "A defender in a green suit stands between a striped beach ball and the goal in the shallow pool."
    caption: Pool Soccer
  - src: /media/projects/stillwater/water-wars.webp
    alt: "A player aims a water blaster at a rival in pink beside the tiled wall marked B."
    caption: Water Wars
  - src: /media/projects/stillwater/nightfall.webp
    alt: "A flashlight picks out a yellow float and the mouth of a blue spiral slide in the dark pool."
    caption: Nightfall
  - src: /media/projects/stillwater/after-hours.webp
    alt: "The water level is low in the tank above Drain Baths and high in the tank above Drain Lanes."
    caption: After Hours
---

Stillwater is a first-person browser game set in a maze of flooded baths. In the first pool, the Lido, four passages lead out at water level. A fifth exit is up on the balcony.

## Your first swim

Choose **Exploration** for a daylight swim without hunters or a time limit. Face the spiral slide and look to your right. Climb the stairs along the windows, follow the balcony around the corner, and step through the arch with the brass trim. You’ll land upstairs in another bath. Turn around and you can walk straight back.

Downstairs, wade into the pool. You’ll float as soon as the water gets deep enough. The exits have no signs, so if you lose your bearings, pause and open the **Room atlas**. Select a room you’ve visited to go back there.

To ride a waterslide without losing your place, choose **Preview layouts** in the atlas. Pick **Summer Indoors**, enter `AVON 134`, and select **Preview room**. Climb the stairs on the left and turn left into the round opening. You’ll slide into Closing Time. When you’re done, pause and choose **Return to my walk**.

## After dark on your own

| Mode | What to do | What to watch for |
| --- | --- | --- |
| Nightfall | Explore at your own pace. Hold your flashlight on a hunter until the dot turns gold, then run. | You can’t travel through the atlas during a chase. |
| After Hours | Follow the gold markers to open the gates, restore power, and escape. | A catch comes with a jump scare and a loud scream. Press R to retry from your checkpoint. |

## Race with friends or bots

Hunter saw players miss Pool Party when it was under Co-op. Now **Pool Party** has its own button on the main menu. Choose it to get to the [15 minigames](/blog/stillwater-15-games/).

- For practice, choose **Play with bots**. You can add up to five bots at the front desk.
- To invite friends, choose **Host a room**, then **Create room**. Share the six-character code so they can select **Join with code**. As host, choose **Enter reception**.

Face the front desk and press E. If you’re hosting a room, select **Pool Party**. To race, choose **Clear**, open **Minigames**, and select **Tube Racing**. Choose **Review mix**, then **Play game**.

Use W to accelerate and S to brake. Steer with A and D. Ride the yellow jets for a burst of speed and aim for the gaps in the orange ropes.

## How Stillwater was made

- [How the waterslides connect the pools](/blog/stillwater/)
- [How Hunter filmed the player movements on his phone](/blog/stillwater-motion/)
