# Lead 960 · Pulling the PA plug in the Sculpture court

Dec 19, 2026, Mountain Time. Rough Phase 5, [R454](../REQUESTS.md#L896). The guard must open a cupboard and pull out its plug while the PA is broken. The [warning on the oak](lead-959-pa.md) is in the game. The handle and plug in these tests are temporary shapes in front of the fixed oak, not finished moving parts.

## Two ways to finish without pulling

MEASURED on [the game with the warning](https://github.com/BrandonChurch93/Horror-VR-Game/commit/2adadf393dde83daa604604ae7c12bb6dd8f4571): on seed 54 the PA broke at 29.00 seconds, body step 1741. From the office the guard travelled 117.9 m by way of J4. No forced fault or jump to the cupboard. At step 2714 the guard faced J9 from (0.95, 36.85) m, eye 1.62 m. The beam was on. After the hand swept a quarter circle of radius 250 mm, the timer had one second left. The hand let go of the handle before going near the plug.

- Late grip. Move the open hand 100 mm down the 120 mm line, squeeze and stay there. The controller did not move between steps 2807 and 2927. Both gloves finished the job at 47.75 s without pulling. That credited the entire remaining second.
- Interrupted pull. Squeeze at the socket, move to 40, 80 and 120 mm in five steps each, release at step 2819 and wait a second. The work already done was 1.25 s. Take it again at 120 mm and stay there from steps 2880 to 3000. Both gloves finished at 48.50 s. That credited another 0.75 s without new motion.

In both tests the second hand held the flashlight. These were separate left- and right-hand visits, not a mirrored screenshot. The original four runs produced 38 sampled draws, 76 eye views, 828 rules callbacks, 484 local requests and 98 controller samples. All 20 negative controls failed as required. See [how to repeat the tests](../../FLOWS.md#testing-the-pa-plug-after-a-real-hand-swing-lead-960).

## Why the first proposal stayed out

MEASURED: VR 253, source `a5fb9b834e09a21c9c999e00e08ca9fd3dd96540`, tests through `9614c96c8314f683778e174b0d93be932e6a94fb`, was based on [records 281](https://github.com/BrandonChurch93/Horror-VR-Game/commit/9aee664a1d5ebeb166e528f171d46d1d1451bd55). I verified the bundle and ran its comparison on that parent first. Then I repeated it with the new room data and only the proposed controller change. Both comparisons gave 6 of 31 checks before and 31 of 31 after, 198 runs per side. The passing result counted a mere 1 mm of pull, finished at 91 mm and let the second stationary grip finish the interrupted stroke. The last case was a note, not a check. Neither the held source nor its checks went into this build.

## What now counts

MEASURED: VR 254 and 255 supplied the same [production change](../../src/xr/fix.js), `f8b1b3c198aaf3322c7b0ae2f8acaa670aeff416`, tree `de6817788cea9c0f9cdeb4de8d5e1b001540a1a9`. Its parent is [records 282](https://github.com/BrandonChurch93/Horror-VR-Game/commit/36a6cd41e87b1aac0a76cd3cffe576828ae4c03c). Only the slide named plug on J9 uses the new rule. The second commit, `c8d64588be670386dc3aa7cd332341e37bb81b55`, adds the owner's test only. I replayed it separately, not as part of the game.

The grip still starts within 120 mm and holds within 200 mm of the path. The hand may still trail the drawn handle by 30 mm. This tolerance no longer buys progress. The door and plug each take one second of the two-second job. The rules divide the plug travel into four 30 mm steps. A pull rounds to the nearest step, starting at half a step. It counts only stretches moved outwards while holding the plug, once each. Going back, moving sideways and simply starting further along the path add nothing.

On release the game keeps earned work but discards travel beyond what was counted. If the player grabs ahead of the plug, the hand may need to come back towards the socket before pulling again. The keyboard's work between grips counts separately. A new fault carries no travel from the last one.

| Pull from the socket, then hold | Total work including the door | Time left |
| --- | ---: | ---: |
| 0, 1 or 14 mm | 1.00 s | 1.00 s |
| 15, 16, 29, 30 or 44 mm | 1.25 s | 0.75 s |
| 45, 46, 59, 60 or 74 mm | 1.50 s | 0.50 s |
| 75, 76, 89, 90, 91 or 104 mm | 1.75 s | 0.25 s |
| 105, 106, 119 or 120 mm | 2.00 s | 0.00 s |

MEASURED in [the independent contact test](../../tools/lib/plug-travel.mjs), not a headset: I sampled every body step, then every fifth step. Each version ran 72 sequences, 74 nights and 104 checkpoints. The old version differed at 76 checkpoints, the revision at none. This includes two controls that deliberately preserve the separate door failure. A 1 mm tremble and 150 mm of sideways movement added nothing. Six passes over the same first 40 mm earned a single quarter second in total. Stopping halfway, using E between grips and starting another night all kept the right amount of work. The old and new contact records have SHA-256 `4f9da801261d0e352ded832737d77af02e907ddb0ea9fb669a6b6a0dc53f071b` and `97fe21f6d91451ccd965e95b53f52c5215f3a7bab2282e473d863a68e790f60a`.

## Checks that did not run cleanly at first

MEASURED: the separate VR 255 replay gave 7 of 44 checks before and 44 of 44 after. Each side had 270 runs, both gloves at three, four and five body steps per update. Two notes were outside the score. The submitted before transcript cut line 39 at character 1,400 of 1,467. The first comparison stopped there. The next one also stopped on a spacing difference. I compared the full output with both full JSON records, checked the exact prefix and missing text and accounted for the different local checkout labels. No test was rerun to make a transcript fit. The full before and after JSON hashes are `420e66acf975baf22fa937afc14f57f4d67eeb4f49bd4b14aec8ed489ca6af36` and `68175d6b8ac28e130d4f053a6e160fe74b0c04df67e7b46323648d5132b1f5d3`.

Two initial lead checks also failed. The first prediction of the original hand timing was one callback late. In the first contact probe a new input was checked against work earned by the last input. The [session](../../src/game/session.js) runs the rules before polling the next input. Both readers now keep that order. A callback logged at step 3000 runs when the body starts step 3001. Neither failure was a reason to alter a recorded visit or adjust the game timer.

The two [pinned production builds](../../tools/lib/comfort-release.mjs) contain 130 files each. The 128 companion files match exactly, including all 124 tracked public assets. Only the entry HTML and the main script differ. The new script SHA-256 is `402b64c9d396167b3f65c0e3027c21ded47c6dac33783382a8afd9d4899da821`, its package inventory `3b43b86d5ee6751c7cef1c621136a5b453a0d8c870922c112ec6eea1baee1e46`.

## Cross-check against the full transcripts

MEASURED: the uncut VR 256 files match my replay byte for byte. Before: 22,426 bytes, SHA-256 `debcb7864303309258bd16c6f19f3a2a6f3464d8832fcdffb36d92013347f179`. After: 17,982 bytes, `2577ac1a651c4900f50cfa6d0b303603d74f45f5eefde7dd528aa001c3ef1562`. Comparing the first 1,400 characters of each line to the first submission leaves only line 48 in each file, the checkout label. This confirms the VR 256a correction.

STATED in the owner's separate test log, not additional lead runs: 984 return, 2,110 entry and 428 controller-loss runs matched before and after, with zero differences reported. The held-input check gave 46 passes and no failures on each side, not a run-by-run comparison. The edge, smoke and five-frame tests passed. The lane gate rejected its work branch. MEASURED in the isolated production checkout: the ownership check and gate passed on `build`, including 23 approved hashes and 4,813 tracked paths.

The lane built the child with the test, not the proposed game. [Vite embeds the short commit](../../vite.config.js). The lead script contained `f8b1b3c` once and measured 1,364,307 bytes. Substituting `c8d64588` in memory alone gave 1,364,308 bytes and the same 16-character SHA-256 prefix `989330401bc479e4` as the lane. The full lane build hash is UNKNOWN. All game visits use the unaltered production script.

## What happened with each glove

MEASURED: I replayed the same movements in the two compiled games. The guard, both controllers and the light followed the same paths. The pictures matched at the halfway point of the swing, when the hand left the door and when it took the plug. The difference came after the hand stopped. The game registered a grip in both tests. It did not ignore the controller.

| Test, repeated separately with each hand | Time left at the end of the still hold, before | Time left now | Finish before | Finish now, after pulling |
| --- | ---: | ---: | ---: | ---: |
| Grip 100 mm out, no pull | 0 s | 1.00 s | 47.75 s | 50.00 s |
| Quick pull, let go, take it again at 120 mm | 0 s | 0.75 s | 48.50 s | 51.25 s |

The times are seconds into the same night, not the duration of the job. Each test began with a real hand movement around the temporary handle. The rules counted the door at steps 2745, 2760, 2775 and 2790. The tests do not require a keyboard press to open it.

- Late grip: at 48.75 s the plug was still in its starting position and the prompt showed 1.0 s. The player let go, reached back to the socket, gripped and pulled 30 mm at a time. The rules counted steps 2955, 2970, 2985 and 3000. Halfway through, the prompt showed 0.5 s.
- Interrupted pull: step 2805 earned the first quarter second. It stayed earned after release. Neither two seconds at rest nor the return to the socket earned anything. The first 30 mm of the second pull did not count twice. The next three payments were at 3045, 3060 and 3075. The last of those was consumed on body step 3076. Until the pull resumed, the prompt showed 0.8 s because it prints 0.75 s to one decimal place.

MEASURED on flat Quest graphics: E went down at step 2714 and came up at 2821. At 46.00 s the job was halfway done. Both games finished at 47.00 s and the tablet read “Nothing broken right now.” at 48.50 s. All six key events, 197 rules updates and the state and image fingerprints of all ten sampled frames matched. No keyboard adjustment was needed.

## What changed in the pictures

MEASURED from the original colour buffers, not the JPGs. The four pairs matched pixel for pixel in both eyes when the door opened, when the plug was taken, after completion and on release. When the player held still, the earlier game had already gone green and removed the prompt. The new game kept the red signal, yellow plug and instruction.

| Pixels different at the end of the still hold | Left eye | Right eye |
| --- | ---: | ---: |
| Left glove, late grip | 18,380 | 20,404 |
| Right glove, late grip | 18,600 | 20,781 |
| Left glove, interrupted pull | 18,447 | 20,496 |
| Right glove, interrupted pull | 18,759 | 21,021 |

Those are whole-eye counts, not estimates of the size of the light. Within the projected mark at the dim end of the blink, 2,986 pixels in the left eye and 2,944 in the right had red above both other channels, with no strong green. After the repair and release, 2,947 and 2,908 met the [strong green test](../../tools/lib/case-meter.mjs). This held on all four new controller visits.

MEASURED with Chromium 159.0.8154.6, SwiftShader and IWER 2.9.2. The [comparison reader](../../tools/lib/plug-audit.mjs) checked ten visits, including the earlier keyboard control, 96 sampled draws, 172 views, 196 controller samples, 2,050 rules callbacks and 1,206 local requests. It rejected all 48 deliberately damaged comparisons, including a moved grip, missing step of the swing, released grip, wrong work, missing fault sound event, old rules on the new game and changed controller coordinates. Reconstructing the report from the recordings and both compiled games gave the same bytes. Measurement SHA-256: `f73e5cfefa291316edffe8908f268d6fc6e5b00de32c54245655de45ccb59784`.

## Attached comparisons

- [770 · Still left grip and a 60 mm pull](../../deliver/Horror%20VR%20Game%20-%20770%20-%20Still%20left%20grip%20before%20and%20after%20the%20fix%2C%20then%20a%2060%20mm%20pull%20in%20emulated%20VR%20-%201280x2100.jpg). At the same instant the old green mark becomes dim red. A yellow edge peeks out of the dark fingers. Halfway through the pull the mark is bright red and 0.5 s remains.
- [771 · Quick right pull and a second grip](../../deliver/Horror%20VR%20Game%20-%20771%20-%20Quick%20pull%20and%20release%2C%20then%20holding%20still%20with%20the%20right%20glove%20in%20emulated%20VR%20-%201280x2100.jpg). The top and bottom views show 0.8 s. In the old middle view the prompt is gone. The light picks up the grain of the wood but the glove is almost a silhouette. The instruction still says to open the cupboard after the temporary door has swung out.
- [772 · Both finishes and the keyboard control](../../deliver/Horror%20VR%20Game%20-%20772%20-%20Completed%20PA%20repair%20with%20either%20glove%20in%20emulated%20VR%20and%20with%20E%20on%20keyboard%20-%201280x1820.jpg). Green is clear in both eyes and the prompt disappears. The flat view shows the keyboard instruction and then Camera 1 in the Lobby. On the phone-size copy the labels are legible but the tablet line is tiny.

MEASURED: [the three sheets](../../tools/lib/plug-plates.mjs) use ten complete, unscaled frames with no exposure change. The labels are outside the views. All three JPGs reproduced byte for byte. I inspected four adjoining full-width sections per JPG and a 390-pixel copy of each. The joined sections matched the decoded originals. Sheet record SHA-256: `70d5a118d3b337f9923da99498755c72cbcbeddb4ef985d632d995d72b8ad695`.

## Checks outside the cupboard

MEASURED on the same production revision. The [balance run](../../tools/balance.mjs) used all three player models across 4,500 nights. The recorded results matched Round 15: 4.7% wins for careless play, 54.7% for average play and 71.2% for careful play. These are simulations, not results from people playing in VR. The result file has SHA-256 `f593fdd14e656c6adeb79bb03991d0d13866e395174ba00925faac58060e6d4f`.

MEASURED on SwiftShader: the [Film repeatability test](../../tools/determinism.mjs) read the Sculpture court sweep at 960 × 540. At frames 0, 45, 123, 240 and 359 the fingerprints matched in sequence, in reverse, on a fresh page and against the previous game. The five prefixes were `8d2d679286eddc0c`, `8cd2bfe6ba7f0bf6`, `81d21b5a14ed4a24`, `db2257d64ee3976e` and `4ca2247e431a0520`. The local report has SHA-256 `98cb86cb1fe89b139715ab6cac865477ec32d2ab1af3ada659249465966fa518`. These are sampled test frames, not a new preview or a measurement of playback speed.

MEASURED: the first [browser smoke test](../../tools/smoke.mjs#L45) completed the live walk, autopilot and a Film capture without reported page errors. The next navigation, to the first of four picture comparisons, exceeded 30 seconds. That run exited 1 after 122 seconds, within its job limit. Its log has SHA-256 `c3de96f2f82f7ac6870e02bd15add12d4126bba43c11003f8ddfdb80f990b26c`. The reason for the slow load is UNKNOWN.

MEASURED: I repeated the whole test without changing the build, comparison code, timeout or expected pictures. The guard started at the title and walked 3.97 m. Autopilot and capture returned no page errors. The four comparison pictures differed as required, and all ten accelerated nights ended without an exception when asked for twelve faults two seconds apart. All six result lines matched the prior game exactly. The successful run has a separate log, SHA-256 `94cc7f4511ce7bd803bb3b4d20095958952ce15e4c83e0267c82e8ea5c0eb84b`. Both tests used the same 24 local Film textures, removed from the trial distribution before rechecking its inventory.

MEASURED in the separate game client: one click from the title started the night. At 12:05 AM on the game's clock the guard stood in the office with the flashlight on and the tablet down. The client verified all 119 local replies against the served files. I inspected the 1280 × 720 image: the beam lights the way into the court, a pale cast is visible beyond the doorway and an unfinished green outline stands at the left. PNG SHA-256 `7c0d22ad4d40de15599096e5e6c7b52cc5cb25c3f3e7865158a1067fcc64b667`.

## What this leaves open

The separate door control still fails. A first squeeze of the stationary handle counted 0.25 s at both sample intervals. The next test must distinguish taking the door from actually moving it around the hinge. Keep both plug paths as regression tests. Do not apply the straight-line distance test to a curve.

The actual oak did not move. The hand exercised a temporary leaf and slide, not the mechanical parts of the amplifier. Keep the [warning attached to its support](lead-959-pa.md#the-cost-of-the-fixed-cupboard) when the leaf is replaced. Then check hand clearance, the signal, instructions and drawing cost with the loose objects in both eyes. R454 and QA 7 stay open. Physical Quest tracking, comfort, speed and how the pull feels are UNKNOWN.
