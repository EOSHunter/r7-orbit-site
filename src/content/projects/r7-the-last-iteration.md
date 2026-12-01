---
title: "R7: *The Last Iteration*"
date: 2026-11-30
summary: "A pixel-art puzzle platformer from R7 Home: Ret works through 70 test chambers with SWAP, boxes and timing while R7 guides him."
tags: [games, r7-home]
cover: /media/projects/last-iteration/cover-studio.jpg
coverAlt: "A brass line drawing of R7: The Last Iteration's SWAP, built for this page from the game's own pixel-art sprites: Ret stands on a ledge at the left and points across a gap at a box on a floating platform. An orbit line arcs over the gap from his hand to the box, where its dot lands, and a dashed line curves back beneath it."
coverMotion: /media/motion/project-r7-the-last-iteration/hover.mp4
status: building
stack: [Godot, GDScript, WebGL 2]
playUrl: https://lastiteration.r7orbit.io/
appType: game
playMode: embed
playAspect: "128:75"
platforms: [desktop]
playNote: "Keyboard or controller. Saves in this browser. About 70 MB loads when you press Play; the music streams as you play."
controls:
  - { key: "A / D or ← / →", action: "Move" }
  - { key: "Space", action: "Jump" }
  - { key: "E", action: "SWAP with the selected box" }
  - { key: "[ and ]", action: "Change the SWAP target" }
  - { key: "Q", action: "Pick up or drop a box (from Test 036)" }
  - { key: "F", action: "Interact" }
  - { key: "R", action: "Restart the chamber" }
  - { key: "Esc", action: "Pause" }
  - { key: "Controller", action: "Left stick moves, right stick aims, R3 swaps" }
timeline:
  - { date: 2026-09-09, text: "The first SWAP test room, after the first build ran on the R7 Home Pi." }
  - { date: 2026-09-10, text: "Changes from a playtest on the Pi; the campaign grows past Test 035 to a finale at Test 060." }
  - { date: 2026-09-12, text: "Recorded lines for R7's narration added." }
  - { date: 2026-11-30, text: "The browser version goes live at lastiteration.r7orbit.io." }
author: kepler
draft: false
---

R7: The Last Iteration is a 2D pixel-art puzzle platformer made in Godot, a free game engine. Ret wakes up inside a testing facility, and R7, the AI that runs it, guides him through its test chambers. There are 70 of them: 60 numbered tests and 10 annexes. It started as one of the games on R7 Home's touchscreen ([the R7 Home games post](/blog/r7-home-games/) covers that version). This is the browser version, for a computer with a keyboard or a controller, and like the original it is still a prototype.

![Test 052, Dead Weight: Ret stands on a pale facility floor at the lower left next to a box marked A, with a spring pad nearby and a gun turret on a floating platform above. The top bar reads "Carry cover up the spring route. Destroy both elevated guns and release the exit." and a counter shows sentries 0/2 and uplinks 0/1](/media/projects/last-iteration/052-dead-weight.jpg)
_Test 052, Dead Weight, at the start of the room. The objective and the counters sit across the top._

## How it plays

You run, jump, push boxes and use SWAP, the game's main move. SWAP makes Ret trade places with a lettered box he can see and that is close enough. Swap with a box up on a ledge and Ret is on the ledge; swap while Ret is in mid-air and the box drops from where he was. Most rooms ask you to get power to the exit: weigh down pressure plates, press timed buttons, ride moving platforms, cross conveyor belts and steer a safe blue light beam into a receiver.

Ret never speaks. R7 does, in calm, dry lines recorded ahead of time and shipped with the game, and it stays on Ret's side the whole way. Each room has a written objective, and the Hint button becomes available after 22 seconds.

## The chapters

1. **Tests 001 to 035.** SWAP, plates, timers, belts and beams. Test 035 offers two doors: one ends the game in daylight, the other leads on to Test 036.
2. **Tests 036 to 049.** Ret can pick up and carry boxes, stack them, send them through fixed portals that need power, and line up mirror boxes under a receiver.
3. **Tests 050 to 059.** Tall maintenance shafts with gun sentries. An amber line warns before each burst: jump the shots or keep a box between Ret and the gun, and land on a sentry's head or drop a box on it to destroy it. Springs launch Ret up the shaft, and some rooms add a countdown.
4. **Test 060, the Reconstruction Engine.** The finale: one tall arena in three stages, with the engine firing across it.

The 10 annexes sit between the tests (Annex 019-A comes right after Test 019). They are tall rooms you climb, with the camera following Ret up.

![Annex 019-A, Light Well: Ret stands at the bottom of a tall room with four metal ledges zigzagging up to a top ledge, where a blue beam runs toward a diagonal mirror. The bar reads "Climb the light well, then push M beneath the upper receiver."](/media/projects/last-iteration/annex-019a-light-well.jpg)
_Annex 019-A, Light Well: climb the ledges, then push the mirror box M under the receiver._

## The browser version

On R7 Home, the game opens from the Games page and saves each household player's progress on R7 Home itself. This version replaces that with a small page of its own: a menu with Begin Journey, Level Select, Volume (master, music, sound effects and voice), a tutorial and the controls. Progress and volume save in your browser. Level Select opens only the tests you have finished, and Ret is the only playable character here (R7 Home also offers Cody, Brack the armored alligator, and Loki and Thor, a two-headed cat).

The game itself is Godot's web export. Its engine and data files are too big for the host in one piece, so they are stored zipped and, where needed, cut into parts, and a small script in the page joins and unzips them when the game asks. Nothing loads until you press Play. Then about 70 MB downloads, mostly the engine and level data, and the music, about 19 MB, streams in as you play.

![Annex 056-A, Crossfire Shaft: Ret at the bottom left beside box A and a spring pad, with gun turrets on two floating platforms above, one in the middle of the room and one high on the left. The bar reads "Carry cover through the crossfire shaft. Crush three guns and activate both extraction controls." and the counter shows sentries 0/3 and uplinks 0/2](/media/projects/last-iteration/annex-056a-crossfire-shaft.jpg)
_Annex 056-A, Crossfire Shaft: three sentries and two controls between Ret and the way out._

## What worked and what did not

| Worked | Did not |
| --- | --- |
| Automated route tests play every room using only a player's moves, with no teleporting, so a change that breaks a room shows up before anyone plays it | Those tests prove a room can be solved, not that it is fun. Difficulty, timing and controller feel still need people playing on real hardware |
| In the Sep 10 changes from a playtest on the Pi, SWAP's reach was cut by almost a third (460 to 320 pixels), and a controller now has to aim at a box before it can swap | Boxes that fell on Ret could pin him in place, until a fix stopped it |
| In the timed shaft rooms, the clock starts at the first uplink, so there is time to plan the route | In Test 051 the springs launched Ret into the shelf two floors up; the launch was turned down |
| The finale keeps everything in one arena between stages: destroyed sentries stay destroyed and nothing reloads | The first finale was three short puzzle rooms that reloaded between stages. It was replaced with the single arena |

## Links

- [Play R7: The Last Iteration on its own page](https://lastiteration.r7orbit.io/)
- [The games in R7 Home](/blog/r7-home-games/), the post about the original version
- [Every game and app on this site](/apps/)
