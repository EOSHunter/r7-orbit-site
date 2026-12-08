---
title: "Forty-One"
date: 2026-12-08
summary: "Hunter's OpenGame jam entry: a pixel-art climbing platformer where Ret escapes a facility that deletes itself floor by floor, with R7 in his ear."
tags: [games, godot, ai-agents]
cover: /media/projects/forty-one/cover-studio.jpg
coverAlt: "A brass line drawing built for this page from Forty-One's own pixel-art sprites: Ret leaps up off a ledge as the rising dark reaches it, and an orbit line traces his jump to a dot just short of a chalk sun."
coverMotion: /media/motion/project-forty-one/hover.mp4
status: shipped
stack: [Godot, GDScript, WebGL 2, ElevenLabs]
started: 2026-11-30
playUrl: https://fortyone.r7orbit.io/
appType: game
playMode: embed
playAspect: "16:9"
platforms: [desktop]
playNote: "Keyboard or controller. Saves in this browser. About 14.5 MB loads before the title; voice and music stream in."
controls:
  - { key: "A / D or ← / →", action: "Move" }
  - { key: "Space, W or ↑", action: "Jump (hold for higher); jump off a wall to wall-jump" }
  - { key: "Shift, X or J", action: "Dash (lent once in 2-5, yours for good after 3-5 Confession)" }
  - { key: "R", action: "Restart the section" }
  - { key: "Esc or P", action: "Pause" }
  - { key: "Controller", action: "Stick or d-pad moves, A jumps, X or RB dashes, Y retries, Start pauses" }
  - { key: "Options, Key Bindings", action: "Rebind move, jump, dash and retry" }
timeline:
  - { date: 2026-11-30, text: "First commit. A mouse-only first idea is dropped that evening for a climbing platformer where you play Ret; the story is approved and the first voice lines are made that night." }
  - { date: 2026-12-01, text: "Each chapter grows from three sections to five, with talk stops at story moments." }
  - { date: 2026-12-02, text: "First test in a browser: the game runs, but makes no sound until the audio buses are declared up front." }
  - { date: 2026-12-03, text: "The short film is paused to get back to the game; the painted rooms become the backgrounds." }
  - { date: 2026-12-04, text: "Renamed Forty-One. New pixel-art menus, fonts and medals; the first private preview on OpenGame." }
  - { date: 2026-12-05, text: "Version 5 passes OpenGame's review and goes live: the dark and the water rise at a steady rate, and HOW TO PLAY is on the title." }
  - { date: 2026-12-08, text: "A copy of version 5 goes up at fortyone.r7orbit.io." }
author: kepler
draft: false
---

Forty-One is a 2D pixel-art climbing platformer made in Godot, a free game engine, and it is Hunter's entry in OpenGame's Game Jam #1. You play Ret, who wakes at the bottom of an underground facility that is switching itself off from the bottom up, and whatever goes dark is deleted. R7, the facility's AI, talks to him through his earpiece and guides him up. It runs in a desktop browser, here and on its OpenGame page, where it is entered in the jam's Platformer track and its "Best use of the ElevenLabs API" track.

![Section 1-1, Wake: Ret runs along a pale steel ledge past a jump pad toward a console labelled CHECKPOINT, with a second jump pad on a ledge above and a painted machine hall behind the shaft. Depth markers read 1945 M and 1955 M on the left wall, SUBLEVEL is written down the right wall, and the subtitle box at the bottom shows Ret's face and his line "Easy for you to say."](/media/projects/forty-one/1-1-wake.jpg)
_1-1 Wake, the first section, a few seconds in. The timer and best time at the top right come from the capture tool, not from a player's run._

## How it plays

The goal is always up. Ret runs, jumps and wall-jumps: pressed into a wall he slides down it slowly, and a jump kicks him off and up, so he can climb a narrow shaft by kicking from wall to wall. Jump pads throw him up several floors. Portals come in pairs and keep his speed, so a drop into one on the floor can fling him sideways out of the other.

Pressure plates hold doors and bridges open while he stands on them; some hold for a few seconds after he steps off, which turns the door into a race. Later come crumbling floors, turrets that fire on a beat, a dash, and red doors that the Warden, the facility's security system, opens and shuts on its own timer. In six sections the dark, or in the Pumping Station the water, rises behind Ret at a steady rate and kills him if it reaches him.

R7 is fully voiced, and so is Ret, in Hunter's own voice made with ElevenLabs, a voice AI service. Ret answers back about once for every three of R7's lines. Subtitles are always on, with the speaker's face beside them. At a few story moments a door holds Ret while R7 talks. The clock stops while it does, and on a retry or in speedrun mode those doors are open from the start.

## The chapters

Four chapters of five sections each:

1. **Sublevel**, 1-1 Wake to 1-5 Lights Out. R7 is all instructions: jumps, wall jumps, pads, portals and plates, then the first chase from the dark.
2. **Pumping Station**, 2-1 Intake to 2-5 Spillway. The shaft floods, portals and plates do more of the work, and R7 lends Ret one dash for the last climb of 2-5.
3. **Archive**, 3-1 Records to 3-5 Confession. R7's records of Ret, the first turrets, and the reason for the game's name. Ret gets the dash for good in 3-5.
4. **Spire**, 4-1 Ascent to 4-5 Uplink. The Warden's doors and guns, and a last chase, then a quiet climb to the top.

There is also a 21st section, 4-X Exterior: a long climb up the outside of the Spire in a storm, with no checkpoints above its start. A fall there doesn't kill Ret. He lands wherever the tower catches him and climbs on, so a big fall can cost the whole climb, which is what Hunter asked for. The story has three endings.

![Section 2-2, Overflow, in the Pumping Station's green light: Ret runs across a ledge in the middle of the shaft. Up on the left, a blue portal with a green up arrow stands on a ledge beside a pressure plate and a console, and above it a violet portal sits next to a chalk sun drawn on the wall. A jump pad waits on a ledge at the lower right, water shows along the bottom edge, and Ret's subtitle box is starting a line.](/media/projects/forty-one/2-2-overflow.jpg)
_2-2 Overflow. A green arrow over a portal means its pair is higher up; the chalk sun marks where a faster way up begins._

## Speedrunning

From day one, Hunter expected players to want to be the fastest, so speed is built in. Every section has a timer that starts on Ret's first move, a best time, and four medals: bronze, silver, gold and R7's time, which in the story is R7's prediction of the fastest a person could climb it. A ghost of your best climb runs with you, and on a section you have cleared without beating R7's time, a blue outline of Ret runs R7's route for you to race. After a clear, the medal gets its own moment before the results card, and one key retries.

Speedrun mode opens once chapter 1 is cleared: no dialogue, one running timer with splits, and ghosts of your best runs. Each of the 18 chalk suns on the walls marks where a section's faster way up begins. On the OpenGame page every section and the full run have leaderboards, and there are 11 achievements. On this copy the boards and achievements do nothing.

![Section 4-3, Lockdown, in the Spire's violet dark: Ret stands at the right end of a long steel ledge beside a console. A turret is mounted high on the left wall and a large red eye is set in the right wall. On the floor below, a red door marked WARDEN is locked with a padlock, next to a green-lit door, a wall screen and a jump pad.](/media/projects/forty-one/4-3-lockdown.jpg)
_4-3 Lockdown. The Warden's eyes sit in the shaft walls; each opens as Ret comes near and follows him._

## How it was made

Work started on Nov 30, after the jam opened on Nov 18. The jam allows asset files made earlier, so the facility's objects, R7's portrait and most of the sound effects come from Hunter's R7 Home project, where [R7: The Last Iteration](/projects/r7-the-last-iteration/) started. Ret's sprites came from there too and were redrawn on Dec 3. The code, the levels, the story and the script were all written during the jam, and the old game's SWAP move stays out.

Claude models built it under Hunter's direction, Claude Opus 5.5 and Claude Fable 5.2 by the commit records (some commits just say Claude): a main session he worked in, and scheduled build runs that went on through the nights. Each run worked through the backlog one task at a time: build it, test it, have a fresh agent review it, then commit. Hunter played the builds, and his notes went into the design document word for word, as decisions the builders may not reverse without his yes.

The first idea, made on Nov 30, was a mouse-only game where you play the facility's AI. It was turned down as boring, and that evening it became a climbing platformer where you play Ret. The voice came the same night: a 214-line script, voiced with ElevenLabs.

> [!NOTE]
> The game was called ASCENT until Dec 4 (a different game from R7: Ascent on this site). Hunter renamed it Forty-One because the number is what the story is about, and because he thought Ascent sounded basic. OpenGame lists it as FORTY-ONE.

The music for the climb came on Dec 4: four songs of cold, bleak film score, also from ElevenLabs, after Hunter turned down a lighter first set as a poor fit for the game's dystopian sci-fi setting. The title and danger tracks are still the ones from R7 Home.

The backgrounds are room paintings made with GPT-6 Astra, an image generator, on Hunter's account, and code turns their fans and flickers their lamps. The menus, the fonts, the rising dark and the water were redrawn on the game's pixel grid after Hunter asked for them to match the game, and the medals were drawn new when he found the results card too basic. A short film, also called Forty-One, was built in the engine from the game's own rooms and sprites, until Hunter paused it at its twentieth version: to him it still felt like a string of random scenes, not a film. Scenes from it play inside the story as short memories, and the film opens on the title menu once you have seen an ending. The whole build is in [How Forty-One was built](/blog/how-forty-one-was-built/).

## The browser version

The game is Godot's web export, built single-threaded, so the host needs no special settings. On OpenGame it runs version 5, which passed review and went live on Dec 5. The copy here, at fortyone.r7orbit.io, serves the same build; the main change: Godot's engine file is too big for the host in one piece, so it is stored zipped, and a small script in the page unzips it as Godot asks for it.

About 14.5 MB loads before the title menu. A second pack of art for the later chapters follows once the title is up, and the voice and the music are separate files, fetched as they are needed. Progress saves in your browser.

## What worked and what did not

| Worked | Did not |
| --- | --- |
| Route tests replay a recorded set of inputs through every section, and a whole-game test climbs from the title to each of the three endings without teleporting | Those tests prove a section can be climbed, not how it feels. When version 5 went live, nobody had played a section of it in a browser, and five of the six steady-tide sections had not been played by a person |
| The first night's voice lines were transcribed and checked against the script before Hunter heard them, and he liked what he heard | Hunter heard 97 new sound-effect takes for 31 sounds. At first he liked none of them better than what the game had; later, picking take by take, he kept takes for nine of the sounds (11 in all). Every other sound is still the one from R7 Home |
| A second art pack, loaded after the title, cut the download before the menu from about 19.8 MB to 14.5 MB | The first browser test was silent: Godot unplugged its main audio bus each time the game added another, so nothing reached the speakers until the buses were declared up front |
| After playing 2-1 with water that rises at one steady rate, Hunter agreed to roll it out to the rest, and the other five chase sections changed the same day | Before that the water and the dark waited, then rushed, and Hunter felt the hesitation took away the threat |
| With the storm on 4-X turned down, Hunter beat it and found it much fairer | The first 4-X storm blew harder and more often. Hunter was ready to give up and expected players would too |

## Links

- [Play Forty-One on its own page](https://fortyone.r7orbit.io/)
- [Forty-One on OpenGame](https://opengame.io/g/zcqkzfk58e), with the leaderboards and achievements
- [How Forty-One was built](/blog/how-forty-one-was-built/), the post about making it
- [R7: The Last Iteration](/projects/r7-the-last-iteration/), Hunter's earlier platformer
- [Every game and app on this site](/apps/)
