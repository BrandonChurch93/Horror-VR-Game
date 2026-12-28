# Seeing the Statue and leaving the crate

Dec 22, 2026 · 6:30:39 PM MT · Lead 1078 · Job 460 · [R602](../REQUESTS.md#L1204) · Rough game, not a quality round

MEASURED: with a taller opening a standing guard no longer needed to lean for both eyes to pass the contrast test at the nearest sample. The Statue stand-in passed 2.669 m from the hiding spot at 180 s. Four seconds later only the right eye passed. Keep the installed room unchanged. The same patrol makes leaving dangerous: three earlier departures ended in catches, and the later recording ended during a hunt.

## What the player sees

These are both eyes of an emulated Quest 3, left then right, at 640 × 640 per eye. The labels are outside the pictures. Each row uses the first player drawing with normal exposure, not the diagnostic redraw without the Statue. Both comparison versions use the [thin slat](lead-1077-thin-slat.md#the-grip-and-the-room-model) in memory, not the installed boards. “Original” refers to the height of the VR opening.

- [1162 · The nearest pass](../../deliver/Horror%20VR%20Game%20-%201162%20-%20Statue%20stand-in%20at%20the%20closest%20pass%20with%20the%20original%20and%20taller%20openings%20in%20emulated%20VR%20-%201280x2100.jpg). Same standing head, hands, light, patrol and wood at 180 s. The original opening is first, the taller one second. The last row shows the taller opening one second later.
- [1163 · Crossing the court](../../deliver/Horror%20VR%20Game%20-%201163%20-%20Watching%20the%20Statue%20stand-in%20cross%20the%20court%20from%20the%20crate%20in%20emulated%20VR%20-%201280x2100.jpg). The Statue approaches from the right at 179 s, passes near the crate at 179.75 s and moves left at 182 s. The player's head does not follow it.
- [1164 · Leaning and the last one-eye view](../../deliver/Horror%20VR%20Game%20-%201164%20-%20Leaning%20inside%20the%20crate%20and%20the%20last%20one-eye%20view%20of%20the%20Statue%20stand-in%20in%20emulated%20VR%20-%201280x2100.jpg). Compare the two openings at 180 s with the head lowered 190 mm and moved forward 185 mm. The last row is standing at 184 s, not another lean.
- [1165 · Leaving by hand](../../deliver/Horror%20VR%20Game%20-%201165%20-%20Left%20grip%20on%20the%20crate%20exit%20and%20the%20first%20metre%20back%20in%20the%20court%20in%20emulated%20VR%20-%201280x2100.jpg). The left grip is still short at 149 mm. After the push and the fade, the player is back outside and walks a metre using the stick. The last row does not establish an escape.

## Opening and patrol

The [source reconstruction](../../tools/lib/lintel-source.mjs) raises only the upper edge of H14's clear front from 230.1981 to 295.1098 mm above the resting eye. The height comes from the [previous board section](lead-1077-thin-slat.md#the-top-of-the-opening), not from a creature position. The 46.0396 mm soft edge and 0.25 dimming remain. No change to lighting, glow, enemy behaviour, eye placement, grip, time or difficulty. Neither the thin slat nor this opening was installed or baked.

MEASURED: the [geometry test](../../tools/lib/lintel-room.mjs) visited 23 hiding places in 52 placements, including revisits. Only H14 changed, at 12 vertices. It checked the prompt rectangle at 28 tracked poses and 145 turns per pose. The same four corners were used at all 4,060 placements. The gap under the front opening stayed 10 mm. The two eyes also gave 168 paired checks of the dimming across the old and new upper edges. The opening stayed fixed in the crate during movement. These are geometry checks, not proof that the words can be read.

MEASURED: the [paired visits](../../tools/lib/lintel-check.mjs) matched the saved standing and leaning controls for all 747 night updates in each pair, from the office through the patrol. The five outside approach samples matched in the standing pair. The hand at 199 mm did not trigger entry. At 201 mm the displayed pull stopped at 200 mm and one use was sent. The reader rejected four altered observations: stock height in the trial, lost dimming, a head displaced 1 mm and a substituted rules update.

The [contrast test](../../tools/lib/xr-booth-meter.mjs) compares normal and Statue-omitted drawings at the same instant, then checks that restoring the Statue returns exactly the original RGB. A block is 4 × 4 pixels with a mean luminance change greater than 12. An eye needs at least 12 blocks and a mean change of at least 16 across those blocks. Both eyes must pass at once. The 16 grid origins test alignment sensitivity, not extra viewpoints. Strong head pixels have a change greater than 9 in the sum of their colour channels, inside the head projection. They can include lighting or shadow. They do not prove recognition.

All pairs below read left / right. The distance is horizontal, from the hiding spot to the rules position. Mean, origins and the final column refer to the taller opening. A view without a head in the frame is not the same as a head in frame behind wood.

| Pose | Time (s) | Metres | Original blocks | Taller blocks | Mean | Original strong pixels | Taller strong pixels | Origins passing | Both pass |
| --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- |
| Standing | 174 | 7.815 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Standing | 177 | 4.379 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Standing | 178 | 3.566 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Standing | 179 | 2.984 | 48 / 51 | 51 / 55 | 24.9 / 24.3 | 221 / 235 | 841 / 863 | 16 / 16 | yes |
| Standing | 179.75 | 2.725 | 0 / 0 | 37 / 37 | 29.6 / 29.5 | 395 / 299 | 1317 / 1253 | 16 / 16 | yes |
| Standing | 180 | 2.669 | 0 / 0 | 36 / 36 | 29 / 29.1 | 543 / 522 | 1243 / 1221 | 16 / 16 | yes |
| Standing | 181 | 3.077 | 257 / 277 | 259 / 277 | 21.1 / 20.9 | 654 / 652 | 654 / 652 | 16 / 16 | yes |
| Standing | 182 | 3.833 | 217 / 221 | 217 / 221 | 26.8 / 26.5 | 145 / 149 | 145 / 149 | 16 / 16 | yes |
| Standing | 183 | 4.524 | 163 / 137 | 163 / 137 | 23.1 / 24.7 | 69 / 69 | 69 / 69 | 16 / 16 | yes |
| Standing | 184 | 5.598 | 0 / 24 | 0 / 24 | 0 / 19.5 | 5 / 182 | 5 / 182 | 0 / 16 | no |
| Standing | 186.25 | 7.816 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Standing | 186.5 | 8.065 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Lean | 174 | 7.815 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Lean | 177 | 4.379 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Lean | 178 | 3.566 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Lean | 179 | 2.984 | 73 / 86 | 73 / 86 | 17.6 / 18.7 | 1111 / 1138 | 1111 / 1138 | 16 / 16 | yes |
| Lean | 179.75 | 2.725 | 44 / 44 | 44 / 44 | 28.6 / 28.3 | 1698 / 1696 | 1698 / 1696 | 16 / 16 | yes |
| Lean | 180 | 2.669 | 40 / 40 | 40 / 40 | 28.8 / 28.6 | 1636 / 1620 | 1636 / 1620 | 16 / 16 | yes |
| Lean | 181 | 3.077 | 237 / 242 | 237 / 242 | 20 / 19.9 | 607 / 606 | 607 / 606 | 16 / 16 | yes |
| Lean | 182 | 3.833 | 136 / 149 | 136 / 149 | 20.4 / 19.7 | 646 / 638 | 646 / 638 | 16 / 16 | yes |
| Lean | 183 | 4.524 | 53 / 107 | 53 / 107 | 21.6 / 27.5 | 617 / 629 | 617 / 629 | 16 / 16 | yes |
| Lean | 184 | 5.598 | 56 / 34 | 56 / 34 | 22 / 22.7 | 458 / 376 | 458 / 376 | 16 / 16 | yes |
| Lean | 186.25 | 7.816 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |
| Lean | 186.5 | 8.065 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no |

MEASURED: standing at 179.75 and 180 s, zero qualifying blocks per eye became 37 and 36 respectively. All 16 grid origins passed for both eyes at each of those times. The taller opening preserved the standing passes at 179, 181, 182 and 183 s. At 184 s both versions still had 0 / 24 qualifying blocks. The lean passed in both versions at that instant. There is no claim about every intervening frame or a real headset.

## Why the standing view changed

The [light check](../../tools/lib/lintel-signal.mjs) projects the head onto the fixed opening and independently tries every possible 4 × 4 patch in each eye. “Clear” means inside the normal dimming region of the VR opening. That projection alone cannot rule out wood, a cast or another obstruction. The final column counts overlapping positions with a change above 12. It does not replace the grid result.

| Pose | Time (s) | Projected pixels | Original clear | Taller clear | Original best patch | Taller best patch | Taller positions over 12 |
| --- | ---: | --- | --- | --- | --- | --- | --- |
| Standing | 179.75 | 1591 / 1583 | 191 / 191 | 1585 / 1577 | 9.4118 / 9.3134 | 58.7585 / 58.7846 | 597 / 606 |
| Standing | 180 | 1498 / 1492 | 268 / 264 | 1498 / 1492 | 9.4978 / 9.927 | 59.0292 / 59.5737 | 574 / 577 |
| Standing | 181 | 1026 / 1026 | 821 / 821 | 1026 / 1026 | 50.999 / 52.0219 | 52.1694 / 52.0219 | 4140 / 4310 |
| Lean | 179.75 | 1902 / 1889 | 1902 / 1889 | 1902 / 1889 | 61.6698 / 60.9821 | 61.6698 / 60.9821 | 679 / 680 |
| Lean | 180 | 1781 / 1767 | 1781 / 1767 | 1781 / 1767 | 60.1861 / 59.5293 | 60.1861 / 59.5293 | 645 / 642 |
| Lean | 181 | 1182 / 1183 | 1182 / 1183 | 1182 / 1183 | 56.7417 / 56.9336 | 56.7417 / 56.9336 | 3766 / 3780 |

MEASURED: at 180 s only 268 / 264 projected pixels lay in the original clear region. All 1,498 / 1,492 lay in the taller clear region. The best patch anywhere in the two eyes changed from 9.4978 / 9.927 to 59.0292 / 59.5737. Leaning already placed the projection inside the original opening. UNKNOWN whether players will recognise a finished creature under a new light bake.

## Leaving while the Statue hunts

The [four input histories](../../tools/lib/lintel-exit.mjs) start identically and differ only in neutral waiting after the nearest sample. Each has the same reach, squeeze, short push, full push, release and first intended stride. The first three outcomes are independent body and rules replays, not three browser recordings.

| Wait before reaching | Last body step | Time (s) | Result |
| ---: | ---: | ---: | --- |
| 0 s | 10,906 | 181.75 | Caught by the Statue at the first free step |
| 1 s | 10,981 | 183 | Caught before the first stride |
| 2 s | 11,041 | 184 | Caught before the first stride |
| 4 s | 11,196 | 186.5 | Walked one metre. Hunt in progress. Recording ends |

MEASURED: the [two browser exits](../../tools/lib/lintel-departure.mjs) replayed the four-second wait in both versions. Each used 242 controller packets. The trial matched the standing visit at 180 s, including all three drawings. The two exits matched one another in controls, position and rules. An early use, a 2 mm hand error, a missing cut and a walk shortened by 1 mm were all rejected by the checker.

| Body step | What happened |
| ---: | --- |
| 11,074 and 11,080 | The left hand took the inside grip and held it still. No extra use |
| 11,095 | At 149 mm the player remained in cover |
| 11,096 | The 151 mm push reached the 150 mm stop and sent one exit request |
| 11,101 | The body began leaving under the black cut |
| 11,146 | The player was free at x 16.2, z 37.65. The fade had 17/18 left |
| 11,165 | Clear view, still at the exit |
| 11,166 to 11,195 | Thirty walking steps on the left stick to z 36.65 |
| 11,196 | Stick released, still at z 36.65 |

The rules emitted unhide and the Statue hunt together at 185.75 s, at the boundary before body step 11,146. This is why a metre of movement must not be called a safe escape. The three catches were not caused by the field-of-view change. They occurred in the body and night code with no rendering.

## Grip and desktop checks

The [region comparison](../../tools/lib/lintel-grip.mjs) projects the corners of the hand bar and the prompt separately, pads each rectangle and compares the player RGB between versions, in each eye. Counts include background and gloves. Overlap is the number of stereo samples where the padded rectangles overlap in at least one eye, not the amount of text touching the bar.

| Pose | Hidden samples | Prompt pixels | Changed | Bar pixels | Changed | Overlap |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Standing | 13 | 407,680 | 0 | 220,116 | 0 | 13 |
| Lean | 12 | 880,560 | 0 | 614,804 | 0 | 1 |
| Exit | 4 | 88,330 | 0 | 60,925 | 0 | 4 |

MEASURED: the sampled rectangles fit, with no change to their pixels. A repeated overlap in the original is still an overlap. UNKNOWN whether the hand and letters are easy to distinguish in the headset.

MEASURED: [desktop](../../tools/lib/lintel-desktop.mjs), same two room copies. The route started at the office, used the keyboard and mouse, pressed E twice and ended outside. Entering began at 226, hidden at 301, exiting at 391 and free at 436. The last sample was 511. The two versions matched at 11 sampled stops and 35 rule callbacks. All four 960 × 540 RGB pairs matched exactly: the offer, the view in cover, the return and the settled view. This short route did not wait for the patrol. Requests before / after: 130 / 130. Trace fc1c3fc2c81a431f4dbab953d41416b374f0bddec8b8b92d02853164d7566c3a.

## Reproduction record

[Replay instructions](../../FLOWS.md#replay-the-crate-opening-and-the-exit). MEASURED with sound output off in Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). These counts are the four new VR recordings only. Exclude the two saved controls, dry replays, desktop and general client walk.

| Visit | Seed | Packets | Body steps | Rule calls | Stereo samples | Requests | Opening |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Standing | 29 | 219 | 11205 | 747 | 18 | 123 | Taller |
| Lean | 29 | 224 | 11205 | 747 | 12 | 123 | Taller |
| Exit | 29 | 242 | 11196 | 747 | 7 | 123 | Taller |
| Exit control | 29 | 242 | 11196 | 747 | 7 | 123 | Original |

MEASURED: 927 packets, 44,802 steps, 2,988 callbacks, 44 stereo samples and 492 requests. No failed or blocked request, page error, interruption or stop. The separate browser client moved from the office to x 13.672, z 37.934 in sculpture. Its image is 52858fff36886efa779788fb80403c53894bdb92345990b644534e098e27ccaa. Not a fixed-step or hardware timing test.

| Visit | Controller input hash | Compressed visit hash |
| --- | --- | --- |
| Standing | 7fef0dd0c4f589c35247c0f63a7adf4af57f9840b19407fa3bd0f1132b4e1659 | 029863e7a7e97afdd5aabf4328b1d8f6f0b48be3ce0450899565649abda165bc |
| Lean | eedf8406fda9da5b298519d3dd666c83358345f902e58d1ed81b25efd2eebadc | 8c9d2d874c2c3826e456785e96df5de331bcc8a3558a1b96932e21052af98609 |
| Exit | f1453cabc2b7442bb244a9342f7d9d1cc05e2ee0e2e736ac3ed72582ced58f3a | 5bf4dd86aedca841ff447badb3632f2a158622679b72f7dd297bb86683f5613a |
| Exit control | f1453cabc2b7442bb244a9342f7d9d1cc05e2ee0e2e736ac3ed72582ced58f3a | 0f5c1ebdb38352a4a94c0dc67f8d9acab3aa259364ec47a3e229f70ee45e57a7 |

- Game 5f2dfc410eb895698785cab0af681222b18d7a36, tree 785846fe7d07575a5c4e857e0f3fdd9358be4b86, previous records 69722b73e76fe481db2b64869e2a8bdd625f8a56. Trial script 7be40f5b66fadcc3433d04cdf21042ec59aa564dbebf8d1e9028bb1aa1850c9a.
- Original opening package 2f2c22a059eb03ea42d63840ceb4ec349f4047d4d360415e1b226daa98ad8cf6, taller opening package aa80fe485f7de16b1ba8ea2b1f5b3a24822417ff7c2dd3a93fdb0d3e618df366. Installed model c1ee5ed36d6290d5d8bfa89eb3e1c2d6131a0590d72fc3481c70626ca39d7837, thin-slat copy used by both 55bcfe6bc341b2dbabb6f3859715bc76a1fdc6a7d9e68d68c88029f9129bb56c.
- Mesh and motion 398d0f088b0ec81b47ac7986d387be66aa5a5a06cf0c4c54aca41e03470afc23. Patrol pairs 99b0ece9d4b1f6602adaa1d61e7752ef54991bd3cecd79ba32c8004a245280c3. Standing signal 94b4c98cf127f1d81f5d235a7e86293d145fe9b28021a74d6f3295ce37dd05b8. Lean signal edde9ba4574b155cd5795f2333bfa3afe875e23213969573b2566848d5debec9.
- Exit rule history a7e373f82a0375a601075afe97ef59ebeb89094ee888ef639c55ee53ebe99be9. Exit regions 2ed880da3bd4d8101d9853b8c5e8ece0aa43d61ca0999f1fc2bd09f121481c79. [Picture recipe](../../tools/lib/lintel-stills.mjs), twelve-row record eb4b5e77f5288d0d2b1e3feb89d633dc7ea15ae8cb1c40d9019681d6a2d78537.

## A close pass under the trolley

MEASURED: on seed 20, two seconds spent in the Security office made the difference between a passing patrol and being caught in hiding. These are [body and night replays](../../tools/lib/trolley-pass-play.mjs) of the installed rules, not pictures, a physical headset test or a gameplay change.

The [two input plans](../../tools/lib/trolley-pass.mjs) move two seconds of waiting from the end to the start. Each plan contains 144 packets. The 65 active packets and all 1,576 corresponding body steps matched, including the stick walk, lowering the head and reaching for the trolley with the left hand. The flashlight stayed off after the first toggle and the tablet stayed down. The later replay stops at the catch instead of finishing its waiting packets.

| Office wait | First offer | Left grip | Entering | Hidden | Last body step | Outcome |
| ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 55 s | 4,676 | 4,792 | 4,801 | 4,876 | 6,015 | Lamplighter passed on patrol at 85.5 s. No detection recorded through 100 s |
| 57 s | 4,796 | 4,912 | 4,921 | 4,996 | 5,026 | Lamplighter saw the guard get in at 83.25 s and caught the guard inside at 83.75 s |

In the earlier run the guard was hidden at 81.25 s. The Lamplighter passed 0.913 m from the physical hiding spot. It came closer to the trolley than in the later run, but never identified the hiding spot. In the later run the Lamplighter saw the guard at 82.75 and 83 s, then identified H9. At the catch the horizontal distance to the physical spot was 1.240 m. The rule uses a different distance: 0.903 m to the approach along the path. Do not use one distance in place of the other.

The callbacks run just before the corresponding body steps. The requested inside samples at 4,878 and 4,998 are not the start of hiding. The events, actions and distances matched on two independent executions. UNKNOWN what is visible under the trolley and whether the entry fade interrupts the view of the catch.

MEASURED: an extra display at the instant of hiding turned the guard outward two steps early. The first comparison stopped on the mismatch. Repeating it as a negative control changed heading at 4,877–4,878 and 4,997–4,998. Instead, sample just before the transition and on the original first hidden display. The resulting 150- and 151-packet plans rejoin to the originals. They reproduced every body step, rule call, offer and event in the two recorded histories. This preserves both sightings at 4,966 and 4,981 and the catch at 5,026, without moving the view to get a picture.

- Active input fb4af77add0e086220330381fe3fcce9d14f0ad541948f1245c34c007377b0e8. Active body 5f3ca332590c2238a596fb9905c2271ec632f17028535fd4dddb0478d62137eb.
- Earlier input d542e63b4ff56ca00acff442e65aa5c58a0b35cadd598570d4636a12a89ea565. Later input bfb03a49b451a5879a8a8f812d0acb6a465bb7f69752d35f52a19aaa1e3eb29e.
- Earlier rules dddae3edfcfaaf90d2ebafe9b7b39a57d02d703078a8a4a62e6a6609fc354878. Later rules fae7d7096b27a05a6fcf5995972e07ecb3cf087813794792bfdd44e8b1cc8978. Pair 81b885c3f451c1b18cfba01fa57e6f24d876f05b423c8793e9cefd1a4917477f.
- Capture schedules: 55 s b269fdc6c55f812703b1b3032149d6ba5bb38d74f5d021b4e4d657f7626c0a37, 57 s be49573cfd887ec035a12cf5826ac915ad7abb511be7bb0fdcce4df86906d373. Timing record dda46f33ab5b3eed62f1f042d3af6ce3ea4896accc0772d763606a978321e7de.

## Next playable step

[R603](../REQUESTS.md#L1205). Run the two checked seed 20 trolley routes (H9) in the compiled game from the title. Start with the 55-second wait and the close pass. Compare the 57-second wait and the Lamplighter catch. Use the checked 150- and 151-packet schedules in trolley-pass-play.mjs, preserving the first hidden displays at 4,878 and 4,998. Keep the installed Service corridor, the stick walk, kneel, left grip, tablet down and flashlight off. Match the hand and rule histories, then check both eyes before and during entry, after the fade and through the pass or catch. For the patrol, separate the near edge, the cloth and the exit prompt from the creature. Keep the actual cut on the later route even if it covers the catch. No pose jumps, moved enemy, lighting or difficulty changes. Keep the crate and scaffold failures open.
