# The climate alarm in the Paintings gallery

Dec 19, 2026, Mountain Time. Lead 956, job 338, rough Phase 5. [Original failure and picture 682](lead-934-repairs.md#what-a-guard-sees) · [Repeat the walk and the visibility checks](../../FLOWS.md#seeing-the-climate-alarm-on-the-gallery-floor-lead-956).

## Why the tablet was the only clue

MEASURED: the old night already knew when the climate alarm broke and when the guard finished the repair. At 33.50 seconds on seed 83, the haze flag came on. The tablet stopped showing a live view. The player looking across the gallery saw exactly the same floor as before.

Before changing the game, the lead repeated the original 94.1 m route plan and walked its first part to the Paintings window. The 640 × 360 Quest-graphics views at 33.25, 33.50 and 37.50 s gave the same PNG, SHA-256 `c3dd63a409659f41e7e8aaa5f2d2522549e366621e36cabd9ceaad141478319b`. Zero of 230,400 pixels changed. The alarm and the blank feed needed no new timer. What was missing was the [floor effect](../../src/world/mist.js).

## What the game draws

The [Play settings](../../config/showcase.json) put three thin layers 6, 16 and 28 cm above the floor. They cover the map rectangles for Paintings, Antiquities, Great Hall, Armour hall and Sculpture court. They do not cover the Workshop. The pattern follows the floor rather than the viewer. It thins at the edges and near the eye. Depth testing stays on, so solid furniture still hides what is behind it. The mist does not write depth, cast shadows or add a room light.

The [game](../../src/game/game.js) uses the existing J3 haze flag. The effect starts at one quarter strength and reaches full strength after four seconds. Its drift uses game time, not wall time. The [renderer](../../src/main.js) switches it off before drawing a restored camera feed. When active, it waits for this picture's flashlight position before calculating the light on the mist. It stays off on the Film setting. Darkness 3 remains provisional.

## What was compared

- Original game: [7ff90e36bf07816a9ed96ad15d056bcc79883607](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7ff90e36bf07816a9ed96ad15d056bcc79883607). Records 278, its child, did not change the game.
- Play 282: [56794fd34fea4bfe675741f2d7d473cc58bbe382](https://github.com/BrandonChurch93/Horror-VR-Game/commit/56794fd34fea4bfe675741f2d7d473cc58bbe382), configuration and drawing.
- Night 185: [f64519601b3e7afa9841b8d2fc17d38a7c310006](https://github.com/BrandonChurch93/Horror-VR-Game/commit/f64519601b3e7afa9841b8d2fc17d38a7c310006), the game and renderer. Tested tree `baa4d5fba1273d8cf6b8c2501bbfaf75782893ea`. Not the earlier, unsent drawing order.

MEASURED: each compiled distribution contained 130 files. The script and its HTML reference changed. The other 128 files matched exactly. [Release checks](../../tools/lib/comfort-release.mjs) pin both scripts, both trees and both complete file lists. The local browser used Chromium 159.0.8154.6 with SwiftShader and IWER 2.9.2 for the two-eye views. Sound was off.

The main walk uses ordinary wake times and records the game's own job, creature, room, light and player states. The repair uses the browser's E key. The stereo comparisons enter the emulator shortly before the view being measured. The return is a second walk. This is not a claim that someone repaired the controls by hand in a headset.

The flashlight-off visits are staged. They defer the wakes and put one stand-in at a time on a clear line three metres away. At the H20 confessional the straight-ahead mark was inside scenery. The test rejected it and used the walkable point 25 degrees to the right, with a clear ray from the opening. The guard entered by the normal action. Nothing moved the guard or opened a hole in the wood.

## What changed underfoot

MEASURED: the camera stayed still in Paintings while the game clock advanced. At each alarm sample the test captured the floor, masked just the mist for one draw, then restored it. The first and third draws matched byte for byte. Every available old view matched its clear counterpart: five on desktop, three on flat Quest graphics and five stereo pairs. Comparing two different times would have counted movement and grain.

| View | Pixels in one view | Changed at 33.50 s | Changed at 37.50 s | Of those, below the middle |
| --- | ---: | ---: | ---: | ---: |
| Desktop | 921,600 | 161,849 | 329,278 | 294,343 |
| Quest graphics, flat | 230,400 | 31,799 | 68,165 | 67,916 |
| Emulated left eye | 640,000 | 96,436 | 208,912 | 208,189 |
| Emulated right eye | 640,000 | 96,845 | 218,888 | 218,178 |

The count includes any difference in RGB, even one code value. It measures where drawing the mist changes the image, not how thick the air looks. The three-metre test uses a different measure. The mesh and its map rectangles were checked for all five galleries. These picture counts are for Paintings alone.

## Leaving to fix the fault

MEASURED: the longer route went 151.2 m, with 4,578 body steps and 306 rule updates. At 38 s the tablet said “Broken: Climate alarm (Workshop)” and showed no live feed. Holding E from step 3239 put the repair halfway at 56.25 s (3376). At 58.50 s the warning was still red, with 4.75 of 5 seconds worked. At 58.75 s (3526) the warning went green, the mist stopped and the job was fixed. At 60.25 s the raised tablet said “Nothing broken right now.” and had a live feed. Back at the gallery mark at 76.25 s the same camera saw a floor without mist, in both flat views and on a separate return in stereo.

The old and new desktop walks had the same night updates. The timing check against the route model separately allows a one-unit difference in the last recorded decimal of the two horizontal coordinates, never in a timer, flag or job. The flashlight check compared the beam of the current picture with the shader on 41 desktop draws, including two turns. In stereo the right wrist turned and came back on three consecutive frames at step 2251, with the camera held still. The shader followed the wrist without waiting a frame.

## A separate fault when entering VR

MEASURED, R470 open. The guard had already turned off the flashlight when the controller took over at step 2221. Without a trigger press, the flashlight came back on. In the open and from H20, the flashlight, drawn beam and mist shader all reported it on in 19 of 19 recorded pictures per visit. At 37.25 and 37.50 seconds the only difference from the corresponding flat rules records was the flashlight flag. Those stereo visits were rejected for the darkness check, not deleted.

The [XR entry code](../../src/xr/index.js) copies the body's flashlight choice. On taking control during a night, [the game](../../src/game/game.js) also calls the incoming source's start method. [That method](../../src/xr/input.js) sets the flashlight on as if starting a fresh night. Preserve the distinction between a new night and entering VR mid-game. No change to controller input is included in the mist work.

Original rejected stereo session SHA-256, open: `60ecfd42f9b3a5cccba6bbc5c2dadaf2e1fa083d4ad4c02412099bb9f2a1a20f`. H20: `70f148e82e486674ca9b2c0f2cddb6259a0d2b5ddb889a66fe2687e84f94d7c5`.

MEASURED: the [repeat](../../tools/lib/mist-page.mjs) used an ordinary trigger press before the next rules update. The following sequence matched in the open and from hiding. At 2221 the new controller already requested light but the guard and the beam were still dark.

| Body step | Right trigger | Requested | Guard | Drawn beam | Last rules update |
| ---: | --- | --- | --- | --- | --- |
| 2221 | Up | On | Off | Off | Off |
| 2222 | Up | On | On | On | Off |
| 2223 | Down | Off | Off | Off | Off |
| 2251 | Released | Off | Off | Off | Off |

The off state in the repeat is the result of that press. It does not close R470. After a fix to controller entry, repeat this check with no corrective press and retain the two failed sessions for comparison.

## What the guard can see with the flashlight off

MEASURED: all 24 comparisons passed the [contrast check](../../tools/lib/mist-meter.mjs) with and without the mist. These are three stand-ins, two positions and four separate views. For each, the test drew a frame, hid just the stand-in for one draw, then restored it at the same step. It repeated all three draws with just the mist excluded. The restoration matched each original. Left and right eyes were counted separately, before shrinking any picture for delivery.

The table counts 4 × 4 pixel cells where the stand-in changes average luminance by more than 12. The last column is the mean absolute change across qualifying cells in mist. A pass needs at least 12 cells and a mean of at least 16. Loss and gain count cells crossing the threshold in each direction. They are not raw pixel counts.

| Position | Stand-in | View | Clear | Mist | Lost | Gained | Mean in mist |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| Open | Statue | Desktop | 145 | 142 | 5 | 2 | 25.1 |
| Open | Lamplighter | Desktop | 104 | 92 | 12 | 0 | 44.3 |
| Open | Listener | Desktop | 109 | 75 | 34 | 0 | 43.6 |
| Open | Statue | Quest graphics | 155 | 158 | 0 | 3 | 26.9 |
| Open | Lamplighter | Quest graphics | 120 | 106 | 14 | 0 | 40.1 |
| Open | Listener | Quest graphics | 120 | 92 | 28 | 0 | 40.3 |
| Open | Statue | Left eye | 421 | 427 | 2 | 8 | 28.4 |
| Open | Statue | Right eye | 427 | 433 | 1 | 7 | 30.6 |
| Open | Lamplighter | Left eye | 369 | 303 | 66 | 0 | 41.0 |
| Open | Lamplighter | Right eye | 404 | 329 | 75 | 0 | 39.5 |
| Open | Listener | Left eye | 370 | 288 | 82 | 0 | 38.8 |
| Open | Listener | Right eye | 378 | 291 | 87 | 0 | 38.5 |
| H20 | Statue | Desktop | 15 | 15 | 0 | 0 | 20.0 |
| H20 | Lamplighter | Desktop | 98 | 92 | 6 | 0 | 44.3 |
| H20 | Listener | Desktop | 72 | 70 | 2 | 0 | 39.2 |
| H20 | Statue | Quest graphics | 19 | 19 | 0 | 0 | 22.4 |
| H20 | Lamplighter | Quest graphics | 110 | 104 | 6 | 0 | 41.8 |
| H20 | Listener | Quest graphics | 77 | 76 | 1 | 0 | 42.3 |
| H20 | Statue | Left eye | 50 | 50 | 0 | 0 | 24.7 |
| H20 | Statue | Right eye | 51 | 51 | 0 | 0 | 24.4 |
| H20 | Lamplighter | Left eye | 335 | 316 | 19 | 0 | 41.9 |
| H20 | Lamplighter | Right eye | 341 | 309 | 32 | 0 | 41.8 |
| H20 | Listener | Left eye | 227 | 219 | 8 | 0 | 43.5 |
| H20 | Listener | Right eye | 224 | 215 | 9 | 0 | 43.5 |

The Statue through the confessional opening on desktop had the narrowest margin: the same 15 cells at mean 20 with and without the mist. The effect is not neutral for every figure. The Listener in the open lost 87 qualifying cells in the right eye, leaving 291. At phone size, the Statue in the opening is a dark shape against a dark wall. From that hiding place, the bottom edge also cuts off the Listener's feet. Keep these views for the final creatures. UNKNOWN: whether a player can identify them immediately, at other distances, while running or in a physical headset. No new score.

## Attached comparisons

- [757 · Desktop floor](../../deliver/Horror%20VR%20Game%20-%20757%20-%20Floor%20mist%20at%20the%20climate%20alarm%20and%20after%20the%20Workshop%20repair%20-%201280x2052.jpg): the first faint streaks become broad pale bands in the beam. At the bench the back wall stays visible. The floorboards show again after repair.
- [758 · Both emulated eyes](../../deliver/Horror%20VR%20Game%20-%20758%20-%20Paintings%20before%20the%20alarm%2C%20in%20mist%20and%20clear%20again%20in%20both%20emulated%20eyes%20-%201280x2100.jpg): before, four seconds after the alarm, and the second walk back. The beam makes a conspicuous round pool in the mist. The wall pictures are still blank.
- [759 · In the open and from hiding](../../deliver/Horror%20VR%20Game%20-%20759%20-%20Three%20stand-ins%20in%20the%20mist%20from%20the%20gallery%20and%20from%20hiding%20with%20the%20flashlight%20off%20-%201280x1446.jpg): staged figures in flat Quest graphics at three metres, without changing exposure. The Lamplighter has its own amber light.
- [760 · Tablet and controls](../../deliver/Horror%20VR%20Game%20-%20760%20-%20Climate%20warning%2C%20Workshop%20controls%20and%20the%20restored%20Lobby%20camera%20-%201280x2052.jpg): the failure message, red controls with 2.5 seconds remaining, the green light at completion and Camera 1 restored.

MEASURED: the [audit](../../tools/lib/mist-audit.mjs) read 12 visits with 185 recorded draws and 1,474 browser requests, plus the original three-frame reproduction. It rejected 14 altered controls. Reconstructing the result from the saved visits reproduced SHA-256 `b2939415036ec7e53da3ebd1ace02ff41fd87f87a83ce73f8356159ef70737e2` for `out/work/witness338.json`. The [sheets](../../tools/lib/mist-plates.mjs) matched on a second build. Record SHA-256 `3653734381141f2320756b81c1e064b73ac8ede9c55e03c2c99d10bc877472ec` for `out/work/proof248-a/record.json`. All 17 placements checked against the recorded steps and original RGB. All four attachments were inspected at full width and at 390 pixels. Their decoded pixels matched the originals after sharing.

The desktop client started a night in the Security office. The ten runs with twelve faults requested two seconds apart all finished. The three simulated play styles matched the prior balance across 4,500 nights. Film samples 0, 45, 123, 240 and 359 matched in forward order, reverse order and a fresh page. A stray line number in the local wrapper returned exit 127 after that comparison. The saved result matched both prior controls and the temporary texture links were gone. No rerender. These samples are not a trailer, a hardware performance test or a full QA pass.
