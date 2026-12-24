# R665: the Statue ducks under the tomb roof

Dec 24, 8:49:19 AM MT · Horror VR Game · job 512 · lead 1130 · status 422

MEASURED: on the same two chases where its head went through the roof, the Statue stand-in now bends under the stone and leads with its face. On the two routes beneath the stone, the crown went from 39.6 and 37.5 cm through the underside to 18.4 cm and 17.3 cm clear. The other two routes stayed outside the roof. The player still has to turn to see it. The game does not turn the player toward it.

## What changed in play

In [the game revision](https://github.com/BrandonChurch93/Horror-VR-Game/commit/1e3f521ee0d002ef647d46b7a566087bfe79f9d5), the [Statue rig](../../src/creatures/standins.js) gauges the distance between the stone and a point ahead of its feet. An eased turn at the hips starts before the head reaches the lip. The neck lifts against it and the sleeves swing forward. At close range the chest draws back and the chin tucks in to leave room for the player's eyes. The bend releases as the head clears the opening. A light still arrests the pose.

The [catch](../../src/game/game.js) keeps the last free joint angles on the body step, not the last frame to reach the screen. The first flash starts there, then the hands reach toward the face. Outside the bend the ordinary catch still runs. The previous pose is cleared at the next start. No change to the Statue's height, free stride, route, rules, light, map or player controls. It is still an unfinished stand-in, not the approved bronze face and suit.

## Clearance at the lip

MEASURED: [the original check](../../tools/lib/parallax-clearance.mjs) rejects the earlier [game](lead-1129-parallax.md#where-the-head-crosses-the-roof) at hold step 41985. On the revised game, all eight parts cleared the two lower surfaces wherever they overlapped. The same test passed on the separate package and again after installation. Root paths match across all 645 sampled free steps at 60 steps per second.

| Route | Steps checked | Old chase steps through both faces | New | Least crown gap before | After | Step of new minimum |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Turn at the case | 150 | 64 | 0 | -39.6 cm | 18.4 cm | 41977 |
| Sneak past the head | 117 | 0 | 0 | Outside | Outside | None |
| Cross to the shrine | 228 | 58 | 0 | -37.5 cm | 17.3 cm | 41925 |
| Stop short | 150 | 0 | 0 | Outside | Outside | None |

A negative gap means the crown went into the roof. Outside means no overlap in plan, not a large measured clearance. The minimum can move to a different step when a joint changes. These are the free approaches, not a claim that the entire museum is clear at every angle.

## What reached both eyes

MEASURED: matching [controller data](../../tools/lib/parallax-live.mjs), camera matrices, commands, hunts, reports and fresh starts. Each attempt reaches three repairs, then a Statue catch in Antiquities. Starting over with the trigger reaches step 15 of Night 2, seed 1181. No room change when only the Statue is taken out of the picture. The two outside approaches stayed identical in the live images. 75 of 89 live pairs were unchanged overall, 14 changed, including any affected catch frames. The last column covers all live pairs for that visit. The other counts are strictly during the pursuit.

| Route | Hunt | Last free step | Chase pairs | Figure above 3 now | Head region above 3 before | Now | Live pairs changed |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Turn at the case | 41985 | 42090 | 8 | 8 | 5 | 8 | 9 / 23 |
| Sneak past the head | 41730 | 41775 | 4 | 4 | 4 | 4 | 0 / 21 |
| Cross to the shrine | 41805 | 41925 | 5 | 5 | 4 | 4 | 5 / 20 |
| Stop short | 42840 | 42960 | 9 | 9 | 8 | 8 | 0 / 24 |

MEASURED: in 26 of 26 sampled chase pairs, removing the Statue changed a pixel by more than three mean RGB levels in each eye. In the projected head region the count was 21 before and 24 now. [This test](../../tools/lib/stoop-eyes.mjs) counts any such change in the region, not the area of visible head mesh. The [depth comparison](../../tools/lib/stoop-depth.mjs) below uses the actual head triangles, the recorded lenses and 6,536 fixed room triangles at 36 poses. 12 of the poses changed. Each cell shows left / right pixels. Open means in front of the fixed room. Signal counts actual live differences over the same threshold inside the projected mesh. These measures can disagree at edges.

| Route | Step | Mesh before | Open before | Signal before | Mesh now | Open now | Signal now |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Turn at the case | 42016 | 349 / 354 | 14 / 14 | 0 / 0 | 458 / 459 | 458 / 459 | 296 / 300 |
| Cross to the shrine | 41911 | 3887 / 3915 | 304 / 305 | 116 / 118 | 12640 / 12929 | 12640 / 12929 | 9644 / 10021 |
| Turn at the case | 42046 | 764 / 766 | 155 / 153 | 52 / 44 | 1178 / 1181 | 1178 / 1181 | 887 / 868 |
| Turn at the case | 42061 | 1317 / 1323 | 1317 / 1323 | 1051 / 983 | 2354 / 2362 | 2354 / 2362 | 1464 / 1538 |
| Turn at the case | 42076 | 2868 / 2875 | 2868 / 2875 | 2146 / 2162 | 4185 / 4220 | 4185 / 4220 | 2694 / 2662 |
| Cross to the shrine | 41925 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

At the case on 42016, 14 / 14 head pixels cleared the room before. Now 458 / 459 clear it and 296 / 300 change above three. At the shrine on 41911, 304 / 305 cleared the room before. Now 12640 / 12929 clear it and 9644 / 10021 change above three. Both new projections clear the stone in full at those instants. UNKNOWN: what someone recognises in motion, including at the final close pass. This does not address the [original approaches outside the player's view](lead-1129-parallax.md#same-chase-different-direction).

## Pictures

MEASURED: [each row](../../tools/lib/stoop-stills.mjs) is the live game at normal exposure, both 640 × 640 eyes at native size with a separate caption. The older row in each comparison comes from R664, not from a new render pretending to be the original. The flashlight is off. No diagnostic layer is used.

- [1345 · At the case](../../deliver/Horror%20VR%20Game%20-%201345%20-%20Statue%20stand-in%20under%20the%20low%20roof%20before%20and%20after%20the%20bend%20in%20emulated%20VR%20-%201280x1400.jpg). Same pose on step 42016. Compare the head at the lower edge of the roof with the separate shape of the hands.
- [1346 · At the gilded shrine](../../deliver/Horror%20VR%20Game%20-%201346%20-%20Statue%20stand-in%20approaching%20the%20gilded%20shrine%20before%20and%20after%20the%20bend%20in%20emulated%20VR%20-%201280x1400.jpg). Same step 41911 and hiding prompt. The guard has not yet taken the grip.
- [1347 · From the tomb to the aisle](../../deliver/Horror%20VR%20Game%20-%201347%20-%20Statue%20stand-in%20coming%20out%20of%20the%20tomb%20into%20the%20aisle%20in%20emulated%20VR%20-%201280x2100.jpg). Steps 42046, 42061 and 42076, one quarter of a second apart. The view remains the player's.

MEASURED: inspected all three JPGs at normal exposure, including each of the seven rows at 1280 × 700. At the case, the old shoulders run into the stone. In the new view the lit crown stands out above the shoulders in both eyes, and the two long hands separate from the legs. At the shrine, the new pose brings the head close enough that its top falls beyond the upper edge of both views. The hiding prompt crosses the lower silhouette, not the head. Clearing the roof does not mean the whole head fits in the picture.

In the aisle sequence the crown rises toward the top of the view over half a second. The body and arms are still hard to separate in the last row, and the head is a blank oval. These are gameplay checks on an unfinished figure, not a pass on creature art or recognition on a headset.

The pictures do not replace the latest finished [Preview 06](lead-991-night.md#preview-06), a silent 26-second edit of another night with flashes from 13 to 14.5 seconds. No film or final render here. The review record for all seven rows is 7326ff2f5dc79bc851223f5bcd39dc39d1b6789a8323b0e072bcf7ed7568a158.

## Replay and limits

MEASURED: [replay guide](../../FLOWS.md#ducking-under-the-tomb-roof). The [rig fixtures](../../tools/lib/stoop-motion.mjs) sampled 77,280 walking poses including interpolation, 2,628 turn and hold poses and 14,940 catch poses. This includes 540 holds in the beam, six releases, 90 catch entries and resets and 450 flicker samples. The closest measured eye separation in the catch set was 6.63 cm. It tests the left eye, centre and right eye against the ellipsoid and boxes, not comfort in a physical headset. On the straight approaches the legs tracked the unbent control and the largest pitch change per body step was under 0.05 radian. The turn test also contains the older rear-facing response. Do not use the straight-line limit to describe it.

The first candidate put the chest on the eye in a close catch. Drawing back at close range required a separate test for that pose. A bounding sphere then reported a 3.0054 cm gap at the head. The final check uses distance to the actual ellipsoid, including known points, without lowering the 5 cm floor. The original failing case and altered-input and altered-eye controls still fail as intended.

MEASURED: 339 hand checks, 18 headset board checks, 15 settings checks, the desktop smoke run, a client walk into the Security office and five deterministic film samples. The first postcheck looked for a non-product test import outside the isolated input list. The frame test had already passed. The corrected check compares the retained report, earlier control and game tree, not another rendering. A separate software replay of the shrine route matches the game data. It is not part of the GPU pixel comparison.

## Managed GPU

MEASURED: one private T4 job, application ap-FhX2U7W0kEx4xLHynLcs0u, call fc-01MAMB3QK11WJ8PH7Q9Y60A02P. Saved to volume horror-vr-stoop-512 at `/1e3f521ee0d002ef647d46b7a566087bfe79f9d5/receipt.json`. Receipt b5e6775709acb18bfa49985dcd50c36795aefbd5f08fff0caf737343d2fb2a89. Browser 140.0.7339.16, ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA), probe readback e60a3292886d8ea68fe302bce299947ed116268443ea8046780097c9242d575c. The probe ran before the four visits. MEASURED: the service confirmed the stop of ap-FhX2U7W0kEx4xLHynLcs0u at Dec 24 08:42:14 AM MT. Stop log d23b87bb4ee759bd199767decfb52cfaf0f30b430d7d484635f113adc3d5b4e5. No personal render host or public endpoint.

MEASURED: 5,539 input packets, 176,391 summed end counters, 11,764 callbacks, 89 sampled pairs, 357 frame records including 130 copies, 53 camera exposures and 0 replay differences. Returned 232 files, 227 of them images, 39,536,784 logical bytes. 196 distinct contents, 137 already present image contents, 10,862,592 bytes estimated in filesystem blocks for new contents. The [independent reader](../../tools/lib/stoop-guards.mjs) checked both sets. These are emulated views, not a measurement of Quest speed.

Game tree b225b4fa491aaf262e8cfc1b5a9854d6c61a24d8, owner 2a99deb3e1d6d3ef612a91e824b7832f7ecc73bd, base 981e9860e83e3cabfc8bc0e24cfee74a31817433. Package e858a614af8b85a851d7ea00b49379b04dcb772956657e99b41b4a92a5f46ee3. Of 135 release entries, 133 match the earlier release. Staging c3b8966599d349700ec93f1d97417d73ec770cc5ebe48fb6ec01fbe5ea1c477e, unchanged controller programs ef076cc974ccccbc44b6025203049b747872da5eeeb6c4d73adf0a115daad24f, software result 5efe7c20521a2c2b23db57cade84da9d53d7407dfd2ceef001e1e9910ce4a27f, managed visit summary 2b1c085f20713674762badcbbc7fa2f5d57f82d2fa5a42e2870562307cb0489c. Comparison 7cfc14529e047bdbd4321dd77eff044611c3b44c7b7e4c10e1c939513faca477, pixel record 7b51ebd7f34c1cc5847e834aff8fe7d22d68703fcd65336d8928f77775004422, second reader a3e2dd7043fd93fb419fea8d3ff5d04e25f215a5f51724f3ea040575dbd2f167, room depth 5bfbcef906879c510081e7ff67c36e8dac1aee1ab04d14ed2aa12969b8b01a6d, baseline clearance 7a99f0eacfe47e92acaabc2db41dcba8d733d7d9fedd0fe72ffc2655589f851d, revised profile 80b946adc2a41013a1234634082521dacd012c9a9a8650189613b85437292a36, synthetic motion 236cd84ab0262b2ec4b6b63266a4b7f350883f9e6ed8a64f46260f570f2d7383.

## Next playable step

MEASURED: the [shrine prompt](../../FLOWS.md#at-the-shrine) first appears in the saved samples at step 41905, after the hunt starts at 41805. Step 41890 has no prompt. At 41925 the player is still outside. Check the intervening steps rather than assuming that the first sample is the first possible pull.

R666: take the gilded shrine grip in Antiquities with the left hand on the same night, after the same three repairs. Start with the actual tomb approach. Find out whether an early pull gets the guard out of sight and whether a later one gets seen. Show the approach, the hand at the grip and the first clear view from inside or at contact in both eyes. Let the player choose where to look. Compare a miss or early release with a fresh squeeze. Record the earliest difference in the hunt, entry, search or catch. If neither timing gets the guard out, keep both honest failures and test a quieter approach instead of changing the rules. No warps, forced gaze, spawned threat, softer pursuit or change to the light.
