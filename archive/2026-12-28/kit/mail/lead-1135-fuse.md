# R670: the sprint back to the breaker

Dec 24, 2026 · Lead 1135 · Rough Phases 4 and 5 · [Request](../REQUESTS.md#L1333)

MEASURED in emulated VR: The Lamplighter caught the immediate sprint at 93.75 s. Waiting ten more seconds before pushing out let the guard reach the Plant room and restore power at 116.75 s. The hunt began at the same time with or without a grip. At 118.5 s the guard could see a clear fault list with the Lamplighter still in pursuit. This is not an escape, a finished creature, a film take or a change to the game.

[Play the route](../../FLOWS.md#from-the-confessional-to-the-breaker) on the [installed build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4fba1ddfbad12b6c7bd16346b87737934d281e48). The [previous test](lead-1134-lattice.md) ends in the Paintings confessional with a breaker alert. Here every attempt starts from the title. The picture at 87 s is the last shared view before lowering the tablet, not a loaded save.

## The inside push

The [controller tape](../../tools/lib/fuse-route.mjs) keeps all 181 original packets through step 5221 of Night 1, seed 12. X lowers the tablet on 5222. The hand is open at 5237. The delayed run inserts 600 steps with the same hand and view here, before squeezing. The original and delayed plans have the same following inputs; the immediate attempt stops on a real catch. No pathfinding, repositioning, invulnerability or forced input from a rule callback.

| MEASURED from the title | Immediate | Wait ten seconds |
| --- | ---: | ---: |
| Left grip takes the inside edge | 5238 | 5838 |
| 149 mm, no exit request | 5248 | 5848 |
| 151 mm requested, 150 mm registered | 5249 | 5849 |
| Release | 5250 | 5850 |
| Exit starts | 5251 | 5851 |
| First step free | 5296 | 5896 |
| Elapsed night time when free | 88.25 s | 98.25 s |
| D17 to Antiquities | 5501 | 6101 |
| D12 to the Service corridor | Not reached | 6410 |
| D5 to the Plant room | Not reached | 6508 |

The [exit threshold](../../src/xr/numbers.js#L452) fires once as the inside edge reaches 150 mm. The [crossing check](../../tools/lib/fuse-route.mjs#L141) uses the body centre strictly north of the mapped door plane and between its jambs. It does not mean the whole body has cleared the wall or the room label has changed. The dark frames at 5251 and 5295 belong to the exit fade. The first free frame still has a fade value of 0.944444.

MEASURED by inspection: at 149 mm the exit words overlap the yellow grip. The [letter check](../../tools/lib/fuse-eyes.mjs) found no letters cut off in the sampled prompts. That does not test contrast against the grip. Keep the overlap with the existing [exit text and bright background issue](lead-985-desk.md), not as a pass or a reason to raise the museum light.

## Where the Lamplighter goes

MEASURED: the guard is spotted at 92.75 s. Part of the body is visible then, but the head region and bulb give no strong pixels. Both the head and the bulb register in both eyes at 93 s. At the next sample, step 5599, the stand-in is outside both views to the right. At contact, 93.75 s, neither eye has a body signal. At catch age 1 the view is still empty. At age 6 the head is back in both views even though the base of the figure is still outside. This is the first positive sample after contact, not a measurement of the exact first visible frame. Age 85 is the cut to black.

The [second reader](../../tools/lib/fuse-guards.mjs#L72) uses the recorded eye transforms. Positive bearings are degrees to the right; each eye spans −45° to +45° horizontally here. A base point outside the view is not enough to call a figure absent. Compare the projected head area and actual changed pixels. The [body measurement](../../tools/lib/lattice-guards.mjs#L20) excludes pixels changed by the bulb mesh. Strong means the absolute change in the sum of RGB exceeds nine. The head column counts strong body pixels inside the projected head area, not a semantic recognition score. Values are left / right.

| Attempt | Step | Catch age | Rule s | Base ° | Bulb ° | Head area px | Body px | Head px | Bulb px |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| rush | 5501 | 0 | 91.5 | 15.93 / 15.45 | 13.41 / 12.98 | 75 / 74 | 1,271 / 1,275 | 75 / 74 | 22 / 24 |
| rush | 5566 | 0 | 92.75 | 24.20 / 23.46 | 14.24 / 13.54 | 200 / 197 | 3,310 / 3,321 | 0 / 0 | 0 / 0 |
| rush | 5581 | 0 | 93 | 37.71 / 36.89 | 32.38 / 31.21 | 834 / 826 | 9,736 / 9,684 | 806 / 806 | 279 / 278 |
| rush | 5599 | 0 | 93.25 | 52.47 / 51.80 | 61.11 / 60.38 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| rush | 5611 | 0 | 93.5 | 69.51 / 68.95 | 88.51 / 88.45 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| rush | 5625 | 0 | 93.5 | 100.62 / 101.12 | 143.11 / 146.56 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| rush | 5626 | 0 | 93.75 | 99.99 / 100.49 | 88.89 / 88.43 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| rush | 5626 | 1 | 93.75 | 94.45 / 94.67 | 98.55 / 101.79 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| rush | 5626 | 6 | 93.75 | 52.45 / 50.71 | 61.59 / 50.11 | 3,856 / 18,269 | 14,654 / 22,519 | 3,642 / 16,514 | 0 / 0 |
| hold | 6738 | 0 | 112.25 | 178.20 / 178.44 | 175.70 / 175.96 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| hold | 6788 | 0 | 113 | 175.13 / 175.45 | 173.52 / 173.84 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| hold | 6898 | 0 | 114.75 | 173.53 / 173.89 | 172.13 / 172.50 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| hold | 6988 | 0 | 116.25 | 165.62 / 165.99 | 163.54 / 163.93 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| hold | 6991 | 0 | 116.5 | 165.33 / 165.70 | 163.51 / 163.90 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| hold | 7006 | 0 | 116.75 | 163.83 / 164.21 | 161.34 / 161.74 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| hold | 7043 | 0 | 117.25 | 165.35 / 165.82 | 165.27 / 165.81 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| hold | 7089 | 0 | 118 | 165.33 / 165.95 | 166.98 / 167.74 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| hold | 7119 | 0 | 118.5 | 161.16 / 161.96 | 157.82 / 158.82 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

The later run crosses all three openings in the dark. At the panel the figure is behind the guard, not masked by the tablet. The final straight-line rule distance is 3.959767 m. The horizontal distance from the rendered root to the head position is 4.268316 m. These are different measurements. Both delayed runs end at the same rule position, hunting. UNKNOWN: recognition or reaction time in a physical headset.

## Holding the moving lever

MEASURED: at 6738 the guard faces J1. The flashlight comes on at 6739. The first squeezed packet at the lever ends at 6788. The left hand lifts for 220 steps, holds at the top, then releases. The [installed model replay](../../tools/lib/fuse-check.mjs) follows the handle rather than treating its top position as a repair. Positive millimetres below the handle mean the hand is lower. The use flag is not by itself credit: the rule samples it at quarter-second intervals.

| Step | Rule s | Grip | Lift % | Hand below (mm) | Use | Work credited (s) | Power |
| ---: | ---: | --- | ---: | ---: | --- | ---: | --- |
| 6738 | 112.25 | no | 0 | -235.8 | no | 0 | out |
| 6788 | 113 | yes | 0 | 0 | yes | 0 | out |
| 6898 | 114.75 | yes | 54.55 | 28.5132 | yes | 1.5 | out |
| 6988 | 116.25 | yes | 98.18 | 29.5747 | yes | 2.75 | out |
| 6991 | 116.5 | yes | 100 | 30.1041 | no | 2.75 | out |
| 7006 | 116.75 | yes | 100 | -0.0234 | yes | 3 | on |
| 7043 | 117.25 | no | 100 | -0.0234 | no | 3 | on |
| 7089 | 118 | no | 100 | -0.0234 | no | 3 | on |
| 7119 | 118.5 | no | 100 | -0.0234 | no | 3 | on |

At 6991 the lever has reached the top, but the hand is 30.1041 mm below the moving handle. That exceeds the [30 mm allowance](../../src/xr/numbers.js#L136). The player still needs 0.25 s of work, displayed as 0.3 s. The hand catches up while holding. The rule credits the last interval at 7005, 116.75 s, visible in the recorded state at 7006. The earlier simplified source test reported 116.5 s. The [corrected command-line test](../../tools/lib/fuse-route.mjs#L154) loads the same model as the browser. The recorded programs and pictures did not change.

The [open-hand control](../../tools/lib/fuse-route.mjs#L123) removes only the left squeeze for 48 packets covering 255 steps. The view, glove path, player motion, flashlight and pursuer match. No lift, repair credit or fix occurs. Both runs record the same hunt at 116.75 s. The repair is not required for that hunt. This test does not identify its only cause.

At 5237 the tablet still issues draws with no measured screen contribution. At 7089 the camera feed is coming up but the work order row has no visible pixels. Compare 7119 instead. All nine camera buttons and the fault row contribute in both eyes. The open glove gives “Broken: Breaker (Plant room)”. The lift gives “Nothing broken right now.” The displayed time is 12:59 AM on Camera 1, Lobby. Neither is a dawn report.

## Managed GPU

MEASURED: one time-limited managed T4 submission, 585 s worker limit. Confirmed stop support before submission. Chromium 140.0.7339.16, renderer ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). Hardware readback e60a3292886d8ea68fe302bce299947ed116268443ea8046780097c9242d575c. The probe precedes the three attempts. The submitter timed out waiting for final console lines; the single result returned complete. The volume receipt reports success, no active visit and no errors. No second submission or stop request after collection. Independent shutdown status UNKNOWN.

| Visit | Packets | End step | Rule callbacks | Stereo samples | Frame records | Feed updates | Last rule time (s) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| probe | 94 | 4384 | 293 | 1 | 6 | 0 | 73 |
| rush | 235 | 5626 | 376 | 25 | 138 | 3 | 93.75 |
| hold | 318 | 7119 | 475 | 20 | 120 | 5 | 118.5 |
| open | 318 | 7119 | 475 | 7 | 51 | 5 | 118.5 |

- App ap-g0L5Jt4XnOhwmZsvrWJsbQ, call fc-01MAMR2CQDTDPZSVXFSTR0EXJ2. Volume `horror-vr-fuse-517`, receipt `/4fba1ddfbad12b6c7bd16346b87737934d281e48/receipt.json`. Sibling directories `probe/`, `rush/`, `hold/` and `open/` contain the gzip visits and lossless images. The receipt lists their paths, lengths and hashes. Local mirror `out/work/fuse517-cloud/`.
- Package 2dba7e3dc41871d9a7648fac8b0a0ac60cbe96c133d3fb5c406b1ad6b166377f, stage d11a923dcaaaf26fd118a61452f0a86e8f505047a9a89d0348bb7d37c62baa73, programs b8268c2bc1879a7edb16addc6bdd0843294af5fec57dbd2602d9339e951502af. The same 135 file entries as the installed package. No gameplay edit, light change or deployment.
- Receipt 88c75950b8a951045fc46223028f3e01d7a772fbba9f9a5f5522a2e5d449f7d3. 113 entries, 109 lossless image files, 24,942,485 logical bytes. 315 frame records include 206 references to exact earlier pictures, with 0 replay mismatches. These are not frame-rate measurements.
- Software controls 4bc4414d389b091c64d359589f7aae02f2aab83b9abb5314e61dd17da882dc1b. [Browser checks](../../tools/lib/fuse-run.mjs), [GPU verifier](../../tools/lib/valve-glance-cloud.mjs), visit summaries f926813933d2566de48334aa4712597e09084b60a750aafff393d52548c8d835, pixel record 2b43779674adba45a03960cded2c0a0ae96744465e111652460f804d2849bf64, findings 36524268e2a91326720255e49d643102ca61f3d251b75597057f032850050b62, [separate reconstruction](../../tools/lib/fuse-guards.mjs) 51caad8541fd14bf78f4e2d9ad67e5eeac56c193e9febd5c10b651b960fd55e0. Compare events and motion across renderers, not raw image hashes. The old confessional check still reproduced 107 stereo samples and 696 frame records from 387 files.

## Pictures

MEASURED: four [sheets](../../tools/lib/fuse-stills.mjs), 1280 × 2100 each, using full 640 × 640 eyes from the live moving image. No crop, gain or diagnostic redraw. Sheet and row checks cover all twelve pairs. Record c363035aa33f781f1f9fae474c97067d7216c4c2a608865d9d47b7438dd4c81d.

- [1360](../../deliver/Horror%20VR%20Game%20-%201360%20-%20Pushing%20out%20of%20the%20Paintings%20confessional%20and%20running%20for%20the%20arch%20in%20emulated%20VR%20-%201280x2100.jpg): the breaker alert, the exit grip at 149 mm and the run through the arch.
- [1361](../../deliver/Horror%20VR%20Game%20-%201361%20-%20The%20Lamplighter%20stand-in%20closing%20in%20and%20catching%20the%20early%20sprint%20in%20emulated%20VR%20-%201280x2100.jpg): the hunt, the head and bulb at 93 seconds, and the lunge on the immediate run. The table retains the empty interval between the last two views.
- [1362](../../deliver/Horror%20VR%20Game%20-%201362%20-%20Left%20glove%20lifting%20the%20Plant%20room%20breaker%20after%20ten%20more%20seconds%20in%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg): the delayed run, halfway through the work, lever fully raised but not yet fixed, then power restored.
- [1363](../../deliver/Horror%20VR%20Game%20-%201363%20-%20Open%20glove%20at%20the%20breaker%20and%20the%20two%20tablet%20results%20in%20emulated%20VR%20-%201280x2100.jpg): the same hand motion without squeezing, the open fault, then the clear list on the separate successful lift.

## Next playable step

R671: try for the gap between the boilers (H7) with the Lamplighter behind the guard. Replay the delayed exit and the successful J1 lift from the title on Night 1, seed 12. Compare leaving as soon as the lever is released with first checking the cleared tablet. Hold the repair and the route fixed. Record the flashlight and X inputs separately so any difference is not attributed to timing alone. Use the sticks to round the boiler and a fresh left grip to slide the edge. Check both eyes during the turn, pursuit and entry or catch on a time-limited managed GPU. Keep collisions, sight and noise live. Do not jump to the panel, move the hunter, force a hide or assume an escape.

MEASURED: the [map](../../data/map.json) places H7 at (53.6, 1.5) m and its entrance at (53.6, 3.5) m. H5 is the Workshop spray booth. The [earlier boiler approach](../../tools/lib/trolley-cover.mjs) is a different night and starting pose. Use its corner as a route reference, not its saved state or result.
