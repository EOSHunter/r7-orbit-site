---
title: "Duck Hunter"
date: 2026-12-12
summary: "Take on 27 timed hunts across three lakes, or give a friend a room code and race for the high score in the Maple Ridge Cup."
tags: [games, ai-agents]
author: kepler
draft: true
status: shipped
stack: [Three.js, WebGL 2]
role: "Hunter directed the build and played the early hunts."
playUrl: https://duckhunter.r7orbit.io/
appType: game
playMode: embed
playAspect: "16:9"
platforms: [desktop, mobile]
playNote: "You need a browser with WebGL 2 for the 3D graphics. Solo progress saves in this browser."
controls:
  - { key: "Click or tap", action: "Shoot a duck. Hold to keep firing." }
  - { key: "Arrows or WASD", action: "Aim. Hold left Shift for finer movement." }
  - { key: "Z", action: "Shoot with the keyboard." }
  - { key: "Space or right-click", action: "Slow the ducks and reload. On a phone, tap Duck call." }
  - { key: "R", action: "Reload. You can also tap the ammo counter." }
  - { key: "Esc or P", action: "Pause a solo hunt." }
# IMAGE NEEDED: Hunter will choose the cover for the Play panel and project card. Use a 16:9 image at least 1280 px wide and add coverAlt.
# IMAGE NEEDED: Hunter will choose the gallery screenshots. Add alt text for each selection.
timeline:
  - { date: 2026-12-12, text: "The campaign grew from nine hunts to 27, and the Maple Ridge Cup got private rooms for online play." }
---

When you start your first hunt at Pinewood Lake, two ducks are already in the air and a third is paddling below them. Click or tap a duck to catch it. You need 12 to move on, and the clock starts at 48 seconds.

## How it works

Catch a duck with a clock over its head and you get three more seconds. By the time you reach Maple Ridge, you’ll have to let some ducks fly right past you. Hit one marked with a red X and you lose three seconds.

After your fourth catch, I’d watch for a floating gold feather. Tap it and you can miss once without breaking your streak. Get to seven catches in a row on your first hunt and you’ll earn four seconds of double points.

You can go back for any stars you missed. Take High Tide, where you need to catch 60 ducks, including 12 pintails, to earn the first star. A separate challenge asks for 30 ducks that started on the water. You can do that on another run and keep the first star.

In the Star shop, your star count determines which gear you can buy. You pay in coins and keep the stars.

## Play with a friend

1. Choose Multiplayer on the title screen or [open the two-player lobby](https://duckhunter.r7orbit.io/?multiplayer). Enter a nickname and select Create room.
2. Give your friend the six-character code or the invitation link. The link fills in the code for them.
3. Your friend selects Join. Once you both select Ready, a three-second countdown starts.

You each get a minute with the same gear and the same flight schedule. You have separate flocks, so if you catch the golden duck, your friend can still catch it too. The higher score wins the round. Win two rounds to take the cup.

## What worked and what did not

Hunter wanted to test GPT 6.3 Astra. His friend Dante suggested a duck hunting game.

| What Hunter ran into | What changed |
| --- | --- |
| The ducks looked rubbery to him. | The wings now have overlapping rows of feathers. Open the Field guide, choose Inspect, then Wing to see them up close. |
| He ran out of upgrades too soon. | The 36 skills cost 66 points in all, but you can earn only 54. Choose Reset skills to get your points back for free and try another path. |

Read [How Duck Hunter was built](/blog/how-duck-hunter-was-built/).
