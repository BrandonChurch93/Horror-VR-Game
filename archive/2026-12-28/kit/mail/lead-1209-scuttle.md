# The Listener at the Service corridor cupboard

Dec 26, 3:15:59 PM MT, lead 1209, R744. MEASURED: When the Listener caught the guard halfway into the Service corridor cupboard, the steel hid its head in both eyes. A separate test took the head through the opening. Both ears stayed in view but the last lunge filled only about 29% of each eye instead of 81–82%. This tests a stand-in. There is no change to the [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96).

## Pictures

The diagrams mark the head in blue, jaw in red, ears in yellow and orange, and steel in grey. Each pair below the paths shows the left and right eyes at the same instant. The numbers following a plus sign count 60 Hz steps from the catch, not from the first pull. These pictures use depth, not room light, contrast, fog or headset pixels.

- [1610: where the head goes](../../deliver/Horror%20VR%20Game%20-%201610%20-%20Two%20paths%20to%20the%20cupboard%20and%20the%20first%20clear%20view%20of%20the%20Listener%20in%20stereo%20depth%20-%201280x2100.jpg). The top row is a plan, not a pair of eyes. Dots are one step apart. The shaded outline marks the head at +8. The small red mark on the left is where it crosses the side. The other two rows compare the first step with the entry fade gone.
- [1611: through the opening and back toward the guard](../../deliver/Horror%20VR%20Game%20-%201611%20-%20The%20Listener%20lunging%20through%20the%20opening%20and%20two%20views%20before%20black%20in%20stereo%20depth%20-%201280x2100.jpg). The first pair is the turn at +22. The next two compare the original and trial at +84, the last step before black. In the original nearly all the view is head and jaw. The trial leaves both ears in sight and much more empty space above them.

## The two pulls

MEASURED: The [ten approaches](lead-1203-riser.md#ten-approaches) started at the title on seed 19. Six pairs matched on controller samples, body states and night events to their last common step. The direct game and the simulated VR loop agreed. The following times are seconds into the simulated night, not wall time.

| Input after fixing the Workshop | Result |
| --- | --- |
| Stop running, sneak, look west and hold still | The Listener passed at 270.25. After a fresh left pull the guard was hidden at 277.25 and back outside at 289.00. |
| Same approach, move 16.667 mm in one step | The Listener heard that step and caught the guard at 270.00. This is a scripted movement, not a drift threshold. |
| Sprint to the cupboard and release at 199 mm | No entry. Caught outside at 267.75. |
| Same sprint and finish the first pull at 201 mm | Accepted on step 16,044. Entry began at step 16,051. Caught during entry on step 16,066 at 267.75. |

The two sprint runs matched through step 16,043. A successful grip is not instant protection. During the catch the body counter stays at 16,066 and the catch counter advances. The test follows that second counter. Black begins at +85. The installed game returned to the title and started Night 2. The alternate motion was not installed in that loop.

## Where the head crossed the steel

MEASURED: The [scene check](../../tools/lib/scuttle-scene.mjs) separates the fixed sides, back and top from the two pressed doors in the original mesh. Each door has 124 triangles. The metal batch contains 1,466 triangles, not 1,466 cupboard faces. Everything outside the selection stays in the depth test. The cupboard occupies x 48.50–49.40 m, z 12.20–12.85 m and reaches 2.10 m high.

- At +1 both gloves and the flashlight crossed the shut fronts.
- At +8 the head crossed the west side. The first sampled point was (48.500000, 0.777689, 12.716510) m. The jaw crossed the same side on that step. At +9 the head also crossed the back.
- At +17 the jaw crossed the fronts. The head crossed them at +18. These are first observed contacts at whole steps, not a continuous time of impact.

The [trial](../../tools/lib/scuttle-motion.mjs) starts with the last unchanged stride. Both fronts swing inward about their outer edges. The solid walls have inside faces. The Listener turns low before the guard, folds its legs, ducks through the gap, then turns and reaches back through it. The head was wholly past the front plane from +15.375 through +20.500. Neither camera follows the creature. The guard’s grip, hands, flashlight, gaze, fade and catch timing are the originals.

The [sweep](../../tools/lib/scuttle-check.mjs) used two-sided triangle tests and eight samples per step, including the intervals between camera readings. It interpolated hand and light positions between the recorded steps. A sent the rear legs below the floor and an ear into a glove. B folded the hind legs but let the jaw cross the torso and an ear. C pulls the closed jaw up and rotates the ears before opening the mouth. C is the retained test, not a new enemy or a fourth attempt.

MEASURED: Across 681 poses from the last stride through +84, C had no sampled intersections with the tested cupboard, local room surfaces, gloves or flashlight. Both hands and the flashlight also cleared the doors. Nearest surfaces to the left and right eyes were 261.471 and 260.138 mm away. The nearest point to the guard’s vertical centre line was 53.931 mm away, outside the tested 40 mm column. The body and head overlapped at their joint in 674 samples, including the last unchanged stride. The rear feet were within the recorded 0.5 mm of the floor from +3. This does not establish planted feet or a clean neck in motion.

## What reached each eye

MEASURED: Two [complete depth runs](../../tools/lib/scuttle-eyes.mjs) matched. Each used 85 steps, two paths and two eyes, for 340 maps at 640 by 640 samples and 1,734 independent ray checks. The table counts samples where the stand-in was the nearest visible surface. Left and right are in that order. It does not count how many samples are bright enough to see in the game.

| Step | Original | Trial C |
| --- | --- | --- |
| +14, fade still on | No head | 2,143 / 2,093 head samples |
| +17, first step without fade | The steel hid all 52,366 / 52,468 projected head samples. Only 1,025 / 1,021 jaw samples showed. | 21,080 / 20,335 head samples, with the jaw and both ears also in view |
| +22, turn | 308,631 / 300,478 samples of the stand-in, no ears | 117,633 / 117,308 samples including both ears and forelegs |
| +84, before black | 330,522 / 334,979 samples, or 80.69% / 81.78% | 118,302 / 118,185 samples, or 28.88% / 28.85% |

C had some of the head, jaw and each ear in both eyes on all 68 steps from +17 to +84. In the original the head first appeared at +18 and neither ear reached either eye in those 68 steps. This is coverage of the stand-in, not a face-size or comfort score. UNKNOWN: whether the approach is legible in the dark, how the smaller final lunge feels, performance, head turns outside this replay and behaviour on physical hardware. Do not install this version from these pictures.

## Repeat the check

Run from the project root on Node 20.20.2, one command at a time, with the disk guard and an unused output directory. The [overhead plan](../../tools/lib/scuttle-plan.mjs) and [stills](../../tools/lib/scuttle-stills.mjs) use the recorded views, not a manually redrawn catch. The commands reproduce the installed controls, the original contacts and the retained test. B can be inspected separately with the last argument B. A is recorded as a rejected measurement only.

```sh
node tools/lib/riser-check.mjs
node tools/lib/scuttle-scene.mjs
node tools/lib/scuttle-check.mjs 8 C
node tools/lib/scuttle-eyes.mjs
node tools/lib/scuttle-stills.mjs labels
node tools/lib/scuttle-stills.mjs write out/work/compare-scuttle
node tools/lib/scuttle-stills.mjs read out/work/compare-scuttle
```

MEASURED: Both saved JPEGs matched the independent rebuilds, including the final check against the permanent files. The sent copies decoded to identical RGB samples. The following are SHA-256 checks except for the Git tree ID.

- Game tree 3935a436e984b335961fce5fde3a03bbc0001aee. Ten controls 05c8431264a6d8665d4b1c28b86b1ed135163ef7f94f403d6f85e7b395b19860. Interrupted pull 7f913c44c0bf7d5c0854ae88b6876740295710dd671f7f0aa17f9654c33c15c2. Metal selection 32a05b63a61200f15bd54f3ee6c0345292b7f2bfaf85a592fd120be79cfd4950.
- Rejected A 0b193eeb82970e904564c1473607c407ba2678fdcf735e67442077c4ca7d6cf3. Rejected B ec17984c9a27b419162201b0cf1dbf7f720d4de5373bb5454dffb147f30716cd. Final sweep 44c2a8d8ef89e54dafce5c349110e5ab5d9e3e1d83448a2e1ba2cdc8ba0e319c. Original views, fade and equipment a2da655b5f3ce76027089c332d064d6cce94e86b35b320f263547fc8f2904aef.
- Both stereo runs eefb829c3c0df1649239ae60d3f891c3ea52928c74d16dac8bd004c2a4c6b406. Picture proof fcfce6fc74ad69671678c0b6fbb815a64fc011293276137a6bc1db8462b46d45. Index 6bc261e2568a0231db7f1dcfe93a470110edf9fde7c08d7658ec6569c58d28c3. Combined check 5bf804574b07aeeb2168adce2df909f738bc53be651885c07a61cc3571b84642.

## The next run

MEASURED: The last picture rebuild began at 2,105,952 KiB free, below the browser and XR limits. The [paired sarcophagus recording](lead-1196-crosshand.md#what-changed-hands) remains first when space permits. The change above is a geometric test on one specific interrupted entry, not a general fix for catches.

R745: check space for the paired lid recording first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids on both fixed grips in one browser. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, all three endings, VR exit and Night 2. Otherwise try the existing cupboard motion C in an isolated copy of the game scene. Check that only the interrupted entry switches the doors and actor, the hands and light stay on the original path, and removing the trial, black, the title and Night 2 leave no duplicate or missing pieces. Preserve the escape and short pull. No fourth motion or installation from depth. If that route cannot run, move to another unfinished gameplay step.
