# Moving sight at the Plant room chiller

Dec 24, 1:51:44 PM MT. Job 519, lead 1137, R672. Rough gameplay, Phases 4 and 5. MEASURED: On Night 1, seed 12, sprinting on release reached cover at 122.75 s. The Lamplighter stopped searching at 129.5 s. Waiting 77 steps before running led to a catch during entry at 122.75 s, with or without checking the tablet. The same inputs previously got the immediate runner caught and let both delayed dark runs escape. The result changes because sight now follows moving positions, not because the guard was made faster or the hunter slower.

## What changed

MEASURED: the [simulation change](https://github.com/BrandonChurch93/Horror-VR-Game/commit/33f1b91360ae041a4860302f910ad46532788985) uses the actual moving positions for the Lamplighter's direct line of sight to a player. [The new test](../../src/sim/night.js#L261) walks the crossed cells of the existing 10 cm sight grid. It skips point touches, including a numerical tolerance of 1e−12 of the interval at a grid vertex. The old test sampled along the line between two navigation points. A moving body can be well away from its navigation point.

Only the player-controlled branch changed. [Flashlight glow](../../src/sim/night.js#L281) can give away a player within eight metres of walking distance even through a corner. Tablet light, the hunter's lamp, a lit room and the longer flashlight sight test require a clear line. None of this overrides the hiding check. The hunter can still follow a remembered position, search and make physical contact. There is no level-specific exception. There is no change to the player's view, stick movement, catch distance, enemies' appearance, light levels or sound.

### Reconstructing the fault

MEASURED at the original [R671 turn](lead-1136-flue.md#behind-the-chiller), not at the later build's changed positions:

- At 119.25 s on the dark tablet route, both light sources were down. Between nodes 683 and 868 the segment crossed 0.006411 m of the mapped chiller, and all 35 sample points missed it. At the same decision the moving positions crossed 0.455416 m and five of 25 sample points hit. The old test counted the guard as seen. On the immediate sprint the moving segment crossed 1.59933 m while the navigation segment missed entirely.
- The error also went the other way. At 70.75 s and from 116 to 116.5 s the hunter could have seen the flashlight along a clear line. Navigation samples hit an obstruction. The new run therefore diverges before the guard turns, not just on reaching the corner.
- The [decision reader](../../tools/lib/chiller-sight.mjs) observes the sight flag before the hunter moves, then compares the resulting state with the controller replay. It independently partitions the segment at the grid lines and intersects the chiller's map rectangle. The [fixed and seeded tests](../../tools/lib/chiller-corners.mjs) checked both directions: 74 fixed rays and 4,096 seeded rays. Sampling alone missed eight thin corner crossings in the fixed tests. The test also isolated light combinations and the non-player branch. Ray record b5bda69b6cbce56e5049901aadf7ea4a209629895ff9a3527a28e36faea8a64d.

## Five outcomes

MEASURED: [the five plays](../../tools/lib/chiller-live.mjs) began at the title, went through the Paintings confessional and used the same left-hand repair. The Lamplighter started the Plant room hunt at 116 s instead of 116.75 s. The breaker still cleared at 116.75 s. All five shared 308 controller packets through release at step 7043. The times in this table are night simulation times. A catch stops that clock even as the lunge continues.

| Attempt | Stick click | Light off | X presses | Left grip | Previous game | Moving sight |
| --- | ---: | ---: | --- | --- | --- | --- |
| sprint | 7044 | 7074 | None | 7268–7279 | Caught running, 119.75 s | Hidden 122.75–132.5 s |
| wait | 7121 | 7074 | None | 7345–7356 | Hidden 124–134 s | Caught entering, 122.75 s |
| check | 7121 | 7074 | 7089, 7120 | 7345–7356 | Hidden 124–134 s | Caught entering, 122.75 s |
| lit | 7121 | Remains on | 7089, 7120 | 7345–7356 | Caught entering, 123 s | Caught entering, 122.75 s |
| miss | 7121 | 7074 | 7089, 7120 | Open | Caught outside, 125.75 s | Caught outside, 123 s |

The early and late runs match for 105 packets by duration, sticks, click and pace. The first 104 end with both guards still outside. Their positions differ by at most 3.03456213312895e-8 m. Yaw differs by at most 0.0000064346998556175095 degrees across all 105. The early runner levels the head and pulls the glove back while moving. This is not an experiment varying only time. Among the late runs each comparison to check changes only one button. Wait and check have identical pursuit decisions even while the tablet differs at 118.25 and 118.5 s. The tablet alone did not cause either catch. Five deliberate alterations to input records were rejected.

On the early route, the Lamplighter lost direct sight at 118 s, followed the last known point and began searching at 119.5 s. At the old contact time, 119.75 s, 2.141643 m of the path between their positions lay inside the chiller. The player was still running. The left hand moved the edge 199 mm at step 7278 without activating it. Moving 201 mm hit its 200 mm limit at 7279 and sent a single use request. Entry started at 7291. The guard was still entering at 7365 and hidden at 7366. The search ended at 129.5 s.

On the later run, the hunter was in a different position and had a clear line at 119.25 s. At 119.5 s the old node test would have missed another clear line. At 120 s the same moving segment crossed 0.313102 m of the chiller in check and lit. With the light off the hunter lost sight and retained target 1260. With it on, glow alone enabled detection. The dark run drew the hunter's attention again at 120.75 s. A full but later pull was not enough. Without gripping, the same hand movement sent no use request.

### Replay boundaries

MEASURED: the first comparison failed on the last paired packet. Step 7289 was outside. At the corresponding later step 7366 the guard had already moved 0.027839283653966644 m into cover and was caught. Both software and T4 showed the same split. The [paired check](../../tools/lib/chiller-check.mjs) keeps the original tolerances. It checks the still-free endpoint against the missed grip, then compares the two first entry poses, at 7291 and 7366. These differ by 2.193936915670635e-8 m. Both follow [the first step of the slide](../../src/game/body.js#L200). The second reader also verifies the distance into the gap on all four successful grip requests.

MEASURED: the original sprint had no display at the first hidden step. Recording one aligned the view to the gap earlier than the uninterrupted 60-step hold. Only the facing angle changed on steps 7367–7424, with the corresponding direction inputs on rule updates 492–494. All 12 events, locations and resulting rule states matched. Adding just the first hidden display to the comparison made every step, event and update match the full capture. [The check](../../tools/lib/chiller-live.mjs) rejects any other difference. The four caught paths match the uninterrupted tapes exactly. Nothing in the game was changed to accommodate a camera check.

## What each eye received

MEASURED: [the depth check](../../tools/lib/chiller-depth.mjs) reconstructs the animated stand-in against the actual Plant room mesh. It compares the root and bulb to the browser, then casts rays separately from each eye. This is a view after movement, not the decision before it. The head envelope, nearest visible surfaces and changed pixels are different measurements. A glow on the floor does not mean the bulb was visible.

| Run | Rule s | Eye | Projected head rays | Chiller hits | Head surface | Clear | Other body | Clear | Bulb | Clear |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| sprint | 118.5 | Left | 297 | 297 | 275 | 0 | 3666 | 0 | 68 | 0 |
| sprint | 118.5 | Right | 298 | 298 | 277 | 0 | 3696 | 0 | 68 | 0 |
| sprint | 119.75 | Left | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| sprint | 119.75 | Right | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| check | 119.25 | Left | 3028 | 0 | 2936 | 2936 | 22897 | 22741 | 0 | 0 |
| check | 119.25 | Right | 4998 | 0 | 4889 | 4889 | 22218 | 22218 | 191 | 191 |
| check | 120 | Left | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| check | 120 | Right | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| lit | 120 | Left | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| lit | 120 | Right | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

MEASURED: on the immediate run at 118.5 s the chiller blocked all 297 left and 298 right head rays. It also blocked the visible-direction rays to the rest of the body and the bulb. At 119.75 s on that run and at 120 s on the later turns, the head was outside both views. Those pictures alone would not prove an obstruction. On the later run at 119.25 s the head was clear in both eyes. The bulb itself projected into the right eye only.

The first frame of contact during entry was black in wait, check and lit. This was the [entry fade](../../src/xr/index.js#L324), not the end of the lunge. At age 17, one of 18 fade steps remained. The head already registered in both eyes. By age 22 the fade was clear. The missed grip had no entry fade. All four catches went black at age 85. Keep the start of the three catches open for a separate check. In the successful hide, the sample at 123 s had just nine strong body pixels in the right eye and none in the left. Neither eye showed the head. Do not describe the later search as a clear view of the hunter.

Across the five routes, excluding the probe, nine of 73 samples were fully dark. Of the others, 19 had strong body pixels in both eyes, one in only one eye and 44 in neither. No measured instruction ran off the image. When raised at step 7119 the tablet showed all nine buttons and the cleared repair list in both eyes. The initial title clocks differed, at 59 and 0. Relative controller clocks matched. The largest absolute difference in derived values between software and hardware was 2.842170943040401e−14. Neither reader compares pixels across different renderers.

The twelve rows used in the attached sheets follow. Age counts steps after contact. Counts are left / right. [Strong pixels](../../tools/lib/lattice-guards.mjs#L20) change by more than nine in RGB sum against a matched redraw. Body counts exclude pixels changed by the bulb. Head counts are strong body pixels within the projected head area. Detection includes independent flashlight glow. These samples cannot establish what a player recognizes on a real headset.

| Run | Step | Age | Rule s | Detected | Head area px | Body px | Head px | Bulb px |
| --- | ---: | ---: | ---: | --- | ---: | ---: | ---: | ---: |
| sprint | 7073 | 0 | 117.75 | yes | 259 / 259 | 1,862 / 2,045 | 258 / 256 | 83 / 81 |
| sprint | 7113 | 0 | 118.5 | no | 297 / 298 | 0 / 0 | 0 / 0 | 0 / 0 |
| sprint | 7186 | 0 | 119.75 | no | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| sprint | 7279 | 0 | 121.25 | no | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| sprint | 7456 | 0 | 124.25 | no | 256 / 253 | 0 / 0 | 0 / 0 | 0 / 0 |
| sprint | 7771 | 0 | 129.5 | no | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| wait | 7366 | 17 | 122.75 | yes | 41,805 / 41,937 | 55,587 / 54,032 | 41,216 / 41,408 | 694 / 896 |
| check | 7156 | 0 | 119.25 | yes | 3,028 / 4,998 | 25,971 / 27,409 | 3,002 / 4,947 | 0 / 207 |
| check | 7201 | 0 | 120 | no | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| check | 7366 | 22 | 122.75 | yes | 199,174 / 199,505 | 201,682 / 197,127 | 193,788 / 191,411 | 1,827 / 514 |
| lit | 7366 | 22 | 122.75 | yes | 224,649 / 225,165 | 225,222 / 220,715 | 218,283 / 216,309 | 1,169 / 220 |
| miss | 7381 | 42 | 123 | yes | 272,326 / 270,216 | 260,796 / 260,588 | 259,723 / 260,310 | 1,550 / 0 |

## Regression checks

MEASURED: the [controller walk](../../tools/lib/chiller-walk.mjs) matched the five main input digests across the two builds. On the new run 1,900 pursuit decisions matched the independent calculation. The confessional's early tablet catch remained at 81.5 s, and its immediate exit still ended in contact at 93.75 s. The open glove did not fix the breaker. The five shorter paths still failed, a quarter second earlier: direct, dark and torch at 118.25 s, pause and read at 119 s. The three trolley and two dawn controls had identical hashes across builds. These include one dawn win and a separate Statue catch.

The isolated candidate passed the gate and smoke test. The browser client entered the Security office with the flashlight on. The five Film comparison frames matched in normal, reversed and fresh-page checks. At 1,500 simulated nights per style the win rates were 4.7%, 54.7% and 71.2%, unchanged from Round 15. The original comparison matched 600/600 nights, ghost controls 600/600 and browser comparisons 12/12. Those are controls for node-driven play. They do not imply unchanged human difficulty. The moving-player outcomes above did change.

The only gameplay file in owner 53c3de7ab10a03b5ff1d40bde5e90026c4b7ebea and merge 33f1b91360ae041a4860302f910ad46532788985 relative to 291d95442586dcb8f9b9418aaed4b65073ea3fe4 is `src/sim/night.js`. Tree 05adbe3bb7e1c59ea2122dc3a985e2ff09909e04. The [compiled package](../../tools/lib/chiller-build.mjs) has 135 files. The entry script and the page naming it changed; all 133 supporting files matched. The installed tree reproduced the package and the controller programs after the isolated checks. No deployment.

## Managed GPU

MEASURED: one managed T4 submission with a 585 s worker limit, no retries and one container at a time. Checked stop support before submission. Chromium 140.0.7339.16, WebGL renderer ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA), readback e60a3292886d8ea68fe302bce299947ed116268443ea8046780097c9242d575c. A probe preceded the five attempts. The same saved call returned all visits, no active visit and no errors. No second submission or stop request. Independent shutdown status and spend UNKNOWN.

| Visit | Packets | End step | Rule callbacks | Stereo samples | Frame records | Feed updates | Last rule time (s) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| probe | 94 | 4384 | 293 | 1 | 6 | 0 | 73 |
| sprint | 434 | 7964 | 531 | 23 | 125 | 3 | 132.5 |
| wait | 428 | 7366 | 492 | 10 | 51 | 3 | 122.75 |
| check | 428 | 7366 | 492 | 18 | 97 | 5 | 122.75 |
| lit | 428 | 7366 | 492 | 11 | 61 | 5 | 122.75 |
| miss | 433 | 7381 | 493 | 11 | 62 | 5 | 123 |

- App ap-detkgHmxA1RhFDBWtBR0Lk, call fc-01MAMWN91FN3YFS12WKDT79VYE. Managed volume `horror-vr-chiller-519`, receipt `/33f1b91360ae041a4860302f910ad46532788985/receipt.json` (SHA-256 4c2f24e5a0c6987f670243d0cea052ddaf583dda698be94336b0a64a7e30daec). Sibling directories `probe/`, `sprint/`, `wait/`, `check/`, `lit/` and `miss/` contain the visit logs and lossless frames. Local mirror `out/work/chiller519-cloud/`.
- [Worker](../../tools/cloud/glance_probe.py): package c76d76af5b79322fc1aa34ef33075bc4b546c472a200dcee99268623543c8a62, stage a9aac71ada3feefd33df2002d9f5ee47ad4c3a9af3747b7089b5f321f86d0e53, programs ce28aab3595eb14c1a96760c15622142ab7d598f204f26dc42d03f91b85f8981. [Reader](../../tools/cloud/glance_result.py): 143 files, 137 images, 36,044,075 logical bytes, 104 distinct contents. The reader reused 14 exact earlier image contents. All incoming bytes checked independently of storage reuse.
- [Replay](../../tools/lib/chiller-run.mjs): 2,245 packets, 2,793 callbacks, 21 camera updates, 74 stereo samples, 402 frame records including 265 copies, 0 mismatches. Stats 3616f336ec33cb97ef2a2312b2e1c85e3ce0c5bd0b9b875e5b7cf69ad2849c61. Software controls e2b83ae231072eb2f97758c3f55622901cae81acb144be670beab9cab3d82960. Only gameplay state is compared across renderers, not RGB values.
- [Eye record](../../tools/lib/chiller-eyes.mjs) 06768521c907ca4442a6d4bb79f42b90857b0e6efcfd6f4a8e62ad4470907c70, findings 9f1b9eaad17437e7795ca4c85758680ec8b66b9da08dfe250a65748c8a85396d. [Second reader](../../tools/lib/chiller-guards.mjs) 569010fcf16f30ff32b356bc22bdb062f171e8cebe5ec00056b6730268b63afb. Depth 8fbd89ddab39a59e0df11ec7e6d3c3a41d21e7489e9e15b17e84e86b1a6f239e: 20 samples, 2554 room triangles, 298 chiller triangles. Plant room ccc86e5537f9b46329b669ab8e888c061671d474b5a17ec5201012bb15c7235d.

## Pictures

MEASURED: four [1280 × 2100 sheets](../../tools/lib/chiller-stills.mjs), each containing three full pairs of 640 × 640 live eyes. No gain or crop. All twelve rows checked against the returned images and all four sheets viewed in full. Record f068710f210e404adcd5c13cedc930a689e0d8180d9ebf92f15a6c4feafefb9e.

- [1368](../../deliver/Horror%20VR%20Game%20-%201368%20-%20Turning%20past%20the%20Lamplighter%20stand-in%20on%20the%20early%20sprint%20in%20emulated%20VR%20-%201280x2100.jpg): running from the breaker, rounding the machine and continuing past the old catch.
- [1369](../../deliver/Horror%20VR%20Game%20-%201369%20-%20Left%20grip%20and%20the%20view%20between%20the%20boilers%20as%20the%20search%20ends%20in%20emulated%20VR%20-%201280x2100.jpg): left-hand slide, the search from cover and the return to patrol.
- [1370](../../deliver/Horror%20VR%20Game%20-%201370%20-%20Chiller%20turn%20and%20Lamplighter%20catch%20after%20checking%20the%20tablet%20in%20emulated%20VR%20-%201280x2100.jpg): the later run after a tablet check, the chiller turn and the catch on entry.
- [1371](../../deliver/Horror%20VR%20Game%20-%201371%20-%20Lamplighter%20stand-in%20catching%20three%20late%20runs%20at%20the%20boiler%20gap%20in%20emulated%20VR%20-%201280x2100.jpg): catches after waiting without the tablet, keeping the flashlight on or missing the grip.

## Next playable step

R673: follow the same guard out of the gap between the boilers and try to repair the second fault. Start from the title on Night 1, seed 12, with the R672 sprint, not the R671 delay. Match every event through the end of the search, including the first display in cover. Read the next real alert on the tablet. Compare leaving as soon as it is safe to try with a later departure on the same stick path. Try the inside edge with an open hand, then a fresh left grip. Record the first free step, the room crossings, any pursuing creature in each eye and the hand action at the fault. Check the alert after the attempt. If interrupted, keep the catch and compare a quieter approach rather than bypassing it. Use the managed GPU for changed views.

UNKNOWN: physical headset performance, comfort, recognition, full-night player balance, current sign-out access and the private preview's revision. The stand-in is not the final creature. Quality remains set aside until the whole game is playable.
