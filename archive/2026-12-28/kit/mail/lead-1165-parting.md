# R700 · Leaving the gallery curtain as the Statue passes

Dec 25, 11:07:15 AM MT · Lead 1165 · Rough game · [How to try it](../../FLOWS.md#slipping-past-the-statue-in-paintings)

MEASURED in software Quest 3 emulation on the [unchanged game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/933167144a3909b6841ef2a3b845c1bd70e465ed). The Statue caught the guard on the first step out at 632.25 s, while the view was almost black. Leaving four seconds later allowed a six-metre sprint, but the Statue caught the guard from behind one second after stopping. After five more seconds in hiding, the guard was still free one second after the same sprint.

## Three departures

MEASURED on Night 1, seed 9. Each visit started at the title. The guard fixed the motion sensor, phone and window at 111.75, 296.75 and 528 seconds, slipped into the alcove at half stick tilt and checked Camera 1. The guard kept the flashlight off on departure. Only the wait changed before the left hand reached for the exit.

| Start reaching | First free rule time | Range to guard node before move, m | Sight limit, m | Clear sight line | Detected | Range after move, m | Caught |
| --- | ---: | ---: | ---: | --- | --- | ---: | --- |
| 631 s | 632.25 | 1.047572 | 8 | Yes | Yes | 0.130104 | 632.25 s |
| 635 s | 636.25 | 4.533823 | 8 | Yes | Yes | 2.502165 | 638.75 s |
| 640 s | 641.25 | 10.418105 | 8 | Yes | No | 10.717769 | None by 643.75 s |

The [Statue checks sight](../../src/sim/night.js#L232) before it moves. The [catch test](../../src/sim/night.js#L762) uses distance after it moves. These rule distances refer to the guard's navigation point, not a camera, a hand or the cloth. They do not measure visibility in a headset.

MEASURED: the Statue had a clear line of sight on all three exits. On the second exit it was 4.53 m away, inside its 8 m sight limit in the dark. Five seconds later it was 10.42 m away. The extra wait put the guard outside that limit, even though the sight line was still clear.

- 631 s: the slide requested an exit at 37,889. The body started moving out at 37,891. On the rule update for 37,936 the guard left hiding, the hunt started and the Statue caught the guard, in that order. The night records the interrupted action as hiding. The body already reports free. No sprint step happened.
- 635 s: the guard stayed inside for that same pass. The Statue started hunting when the guard emerged at 38,176. The rightward sprint ran for 90 steps, six metres from x 47.6 to 53.6 at z 38.3. The last running step was 38,266. The guard stood still for 60 steps and was caught at 38,326.
- 640 s: the guard came out at 38,476 and completed the same sprint and pause. At 38,626, 643.75 s, the night was still running. This is not a win. [Staying hidden to dawn](lead-1164-aperture.md#the-two-endings) is a separate test.

## What the guard sees

MEASURED: each eye is 640 by 640. Each pair below is left / right. The first column is the time the player started reaching. The gap is the distance on the floor from the body to the feet as drawn. A negative depth puts the centre of the drawn head behind the lens. Changed pixels compare the real view with a redraw that omits just the Statue. The last column counts changes of more than three levels in the mean of RGB inside the head's projected area. A hand or other part of the figure can overlap that area.

| Start | Step + catch age | Body | Floor gap, m | Head depth, m | Changed pixels | Strong changes in head area |
| --- | ---: | --- | ---: | ---: | ---: | ---: |
| 631 s | 37,861 | hidden | 2.988252 | 2.27 / 2.27 | 7,117 / 1,447 | 0 / 0 |
| 631 s | 37,888 | hidden | 2.661742 | 1.35 / 1.35 | 24,093 / 17,086 | 0 / 0 |
| 631 s | 37,936 | free | 1.271565 | 1.19 / 1.19 | 79,960 / 75,591 | 3,021 / 2,944 |
| 631 s | 37,936 +42 | free | 1.732389 | 0.47 / 0.47 | 313,550 / 312,086 | 206,949 / 207,753 |
| 635 s | 37,936 | hidden | 2.296963 | 2.29 / 2.29 | 19,120 / 18,894 | 186 / 195 |
| 635 s | 38,176 | free | 4.443957 | 1.03 / 1.03 | 0 / 0 | 0 / 0 |
| 635 s | 38,266 | free | 4.386621 | 0.26 / 0.26 | 0 / 0 | 0 / 0 |
| 635 s | 38,326 | free | 1.225282 | -0.15 / -0.15 | 0 / 0 | 0 / 0 |
| 635 s | 38,326 +6 | free | 1.225282 | 0.81 / 0.81 | 59,438 / 46,369 | 0 / 0 |
| 635 s | 38,326 +12 | free | 1.20282 | 1.18 / 1.18 | 79,930 / 80,275 | 1,402 / 1,381 |
| 635 s | 38,326 +42 | free | 1.728383 | 0.47 / 0.47 | 316,906 / 315,766 | 210,528 / 211,334 |
| 640 s | 38,476 | free | 10.283486 | 0.78 / 0.78 | 0 / 0 | 0 / 0 |
| 640 s | 38,521 | free | 14.175954 | 0.74 / 0.74 | 0 / 0 | 0 / 0 |
| 640 s | 38,566 | free | 18.07167 | 0.73 / 0.73 | 0 / 0 | 0 / 0 |
| 640 s | 38,626 | free | 19.23403 | 0.59 / 0.59 | 0 / 0 | 0 / 0 |

MEASURED: at the second catch the centre of the head is behind each eye. Removing the Statue changes neither view at contact. The display is not faded. The lunge brings the stand-in into view on the turn. The recordings continue to the last sampled lunge at age 84 and the deliberate black frame at 85. Ages count 60 Hz steps after contact, not rule ticks, wall time or measured display performance.

MEASURED: the guard never pressed the flashlight trigger during these exits. Once the night ends, the [catch takes over the light](../../src/xr/index.js#L412). In both recordings the beam is on at contact and ages 1 and 6, off at 12 and 22, and back on at 42 and 84. Even with the beam on, the final cut at 85 is black. The first contact is dim despite the beam, not because the [Statue's flicker](../../src/game/game.js#L155) switched it off.

## The first catch under the exit fade

MEASURED: both views are black at 37,891, 37,911 and 37,935, while the guard is still moving out. At 37,936 the [exit fade](../../src/xr/index.js#L315) has 17 of 18 steps left. The tracked body's separate protection is zero. The head projects in front of both eyes. For a diagnostic redraw at the same pose, the recorder removed just the dark screen, not any light, wall, hand or hunter. It repeated the Statue comparison on that redraw. These are whole-eye RGB means on a 0–255 scale, not light measurements or a human visibility score.

| Age | Black overlay | Mean as drawn | Mean without overlay | Strong Statue pixels as drawn | Strong without overlay |
| ---: | ---: | ---: | ---: | ---: | ---: |
| 0 | 94.44% | 2.27 / 2.23 | 40.12 / 39.47 | 14,364 / 12,846 | 78,293 / 74,278 |
| 1 | 88.89% | 4.50 / 4.43 | 40.17 / 39.57 | 26,213 / 24,907 | 75,728 / 72,380 |
| 6 | 61.11% | 15.88 / 15.75 | 40.85 / 40.52 | 53,708 / 51,042 | 68,486 / 65,895 |
| 12 | 27.78% | 22.55 / 22.09 | 31.23 / 30.60 | 67,961 / 68,234 | 70,815 / 70,971 |
| 22 | 0.00% | 28.47 / 27.74 | Not drawn | 108,318 / 108,542 | Not drawn |
| 42 | 0.00% | 130.08 / 128.34 | Not drawn | 309,949 / 310,747 | Not drawn |
| 84 | 0.00% | 182.33 / 185.30 | Not drawn | 382,175 / 393,731 | Not drawn |
| 85 | Final black | 0.00 / 0.00 | Not drawn | 0 / 0 | Not drawn |

This isolates an unfinished exit fade over first contact. It is not a reason to brighten the museum or to remove the black frame during movement. No paused test view is passed off as a player frame. UNKNOWN: what a person can distinguish while moving in a physical Quest.

## The slide

MEASURED: the left hand moved from the handle towards the left. It squeezed at rest, then moved 25, 50, 75, 100, 125, 149 and 151 mm. The handle stops at its 150 mm limit. The cumulative request counter rose once, from seven to eight. The right hand, controls, stick click, movement and released grip were matched across departures until a catch stopped play. Each pixel count compares the live view with a redraw omitting the named object. The glove test omits the pair, not just one finger.

| Start | Step | Hand, mm | Handle, mm | Requests so far | Handle pixels | Glove pixels |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 631 s | 37,888 | 149 | 148.999995 | 7 | 6,426 / 7,025 | 15 / 18 |
| 631 s | 37,889 | 151 | 150 | 8 | 6,426 / 7,034 | 16 / 18 |
| 635 s | 38,128 | 149 | 148.999995 | 7 | 6,426 / 7,025 | 15 / 18 |
| 635 s | 38,129 | 151 | 150 | 8 | 6,426 / 7,034 | 16 / 18 |
| 640 s | 38,428 | 149 | 148.999995 | 7 | 6,426 / 7,025 | 15 / 18 |
| 640 s | 38,429 | 151 | 150 | 8 | 6,426 / 7,034 | 16 / 18 |

MEASURED in the game engine only: at 635 s, stopping at 149 mm with the grip closed and sliding 151 mm with it open both left the guard inside. Both produced the same body and rule histories, including the attempted sprint. Waiting until 645 s with a complete grip left the guard free at 648.75 s. These controls were not extra headset recordings.

## Pictures

MEASURED: [the picture recipe](../../tools/lib/parting-stills.mjs) takes each live eye pair before stopping the view for comparison. The left eye is on the left. Three separate caption bands sit outside the image rows. No lift, omitted layers or change of viewpoint. The three JPGs were viewed in full and checked against all nine rows.

- [1461](../../deliver/Horror%20VR%20Game%20-%201461%20-%20Sliding%20the%20curtain%20and%20getting%20caught%20as%20the%20view%20returns%20in%20emulated%20VR%20-%201280x2100.jpg): a grip just short of opening, the very dark first contact and the same lunge 42 steps later.
- [1462](../../deliver/Horror%20VR%20Game%20-%201462%20-%20Statue%20passing%20the%20curtain%20and%20catching%20the%20guard%20after%20the%20sprint%20in%20emulated%20VR%20-%201280x2100.jpg): the Statue passing the opening, the last running step and the catch after stopping.
- [1463](../../deliver/Horror%20VR%20Game%20-%201463%20-%20Waiting%20five%20seconds%20longer%20and%20sprinting%20across%20the%20gallery%20in%20emulated%20VR%20-%201280x2100.jpg): the later slide, halfway across the gallery and one second after stopping.

The attached [Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop night, not footage of these three exits. It runs 26 seconds and flashes at 13–14.5 seconds.

## Repeat the check

Use the [recorded inputs](../../tools/lib/parting-route.mjs) and [browser recorder](../../tools/lib/parting-live.mjs) on the named game revision with the R700 test tools. Keep the original [night inputs](lead-1164-aperture.md#repeat-the-check) available. The three new archives are independent. A replacement recording needs an unused destination for that departure. Run one browser at a time. These tests do not place or aim the Statue, set the guard's position or advance the night by editing the clock.

```sh
export DIORAMA=out/work/diorama532
node tools/lib/parting-check.mjs controls
# To regenerate the visits in empty folders, not to check saved visits:
# node tools/lib/parting-run.mjs run near passed clear
node tools/lib/parting-run.mjs read
node tools/lib/parting-check.mjs all
node tools/lib/parting-eyes.mjs
node tools/lib/parting-guard.mjs out/work/aperture546-after/room.json.gz
# Use write instead of read only for an empty destination.
node tools/lib/parting-stills.mjs read out/work/proof457
```

MEASURED: [the play check](../../tools/lib/parting-check.mjs) compared the controls with the ordinary game engine, including unsplit runs without the additional photo stops. The [per-eye check](../../tools/lib/parting-eyes.mjs) measured 84 stereo samples and 514 layers including redraws. Matched 39 pairs of like poses, including 9 checks requiring identical live images. The [second count](../../tools/lib/parting-guard.mjs) covered 168 live eyes and 42 no-fade comparisons and rejected 40 altered copies.

| Start | Packets | Last night step | Rule updates | Stereo samples | Layers | Distinct images |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 631 s | 1,127 | 37,936 | 2,530 | 19 | 126 | 76 |
| 635 s | 1,148 | 38,326 | 2,556 | 36 | 208 | 65 |
| 640 s | 1,146 | 38,626 | 2,576 | 29 | 180 | 57 |

MEASURED: the [prior quiet run](lead-1164-aperture.md#matched-cameras) and these three runs match through the tablet drop for 1,018 controller packets, the body and intent at those packets, 2,206 rule updates and both eyes at 33,081. The older recorder sampled 12 camera updates instead of 10, including 33,021 and 33,041. It logged both Paintings hides and the Staff locker. This comparison uses the common H19 field. It does not claim identical renderer counters or identical camera schedules.

| Start | Archive bytes | Recording receipt |
| --- | ---: | --- |
| 631 s | 7,654,045 | c5594fbcda4f088b59cd7176b2bde9084b6966ef22087f1a0c3b20a28f5f7af9 |
| 635 s | 9,401,719 | 829f776b61dcbc24e720bd1affbd253969e665fed5cadbd98dbfe694afac8056 |
| 640 s | 8,002,036 | acae10e45c54ed6569625bfada4d9a1e4521adb60513e03b26eb9a33d6573822 |

MEASURED: the installed package matched 3235c4decff7e424156b48365a5aef6228927da85a4e60ba4d56330464e81df5. Each visit made 126 requests for 125 distinct paths. No reported load or draw error. Shared frame c3d10d31b624ade4fe57b89f23152dea2ce53b08e127e50b8ed206dcce03fe3f. Play and sight summary 4c1cbb4bc86b0a8bb8de8ea2f3616d4bd702042ff347a43bd1a75e933335352f. Eye comparison c476337a6e6b5e2741fa1c6ba379cb708e4cb75a81227b47c9257daafbcebc20. Independent check 3f1a6f3ec467ad5ba5cd1aeab264a1315a53d9b8c13888209bc76066a2f8e3cd. Picture record 47e4fb21e4a077b977a3dbe28cab9645593c6865599eca9855b503f665cedfb5.

## The next run

R701: Test a narrow VR fix for the Statue catch on the first free step out of the Paintings curtain. Remove only the remaining H19 exit fade on that catch. Preserve black during the move, height and seat changes, other cuts, body protection and final black. Replay the same three nights against R700. Keep the guard, hunter, controls, timing and darkness level unchanged. Reject the change if it exposes the move or changes an ordinary exit.

Compare the new first contact with the saved no-fade redraw, not with a different lunge. Check the 635 s catch facing away and the 640 s ordinary exit separately. Keep the [existing catches](../../src/xr/index.js#L325) and all other black screens independent. If the trigger cannot be isolated, retain the original game and log why.
