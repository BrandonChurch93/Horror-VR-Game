# The Statue on the sprint out of the sentry box

MEASURED · Dec 22, 5:45:38 AM MT · Lead 1061 · R585 · 56f06c8e38633a698564ca41e527f3b6e8b6d6dc

On the immediate sprint, the guard is looking up when the Statue catches up. The old VR turn lifted its already high head out of both eyes. At the first flash, 0.10 seconds after contact, the guard could see the body but not the head. The head now contributes to both eyes at that same instant. The guard still loses the night. Waiting another 36 seconds inside the sentry box instead still gives the guard time to reach the recorder.

The last running step is still a problem. The change only starts after the catch. These are emulated Quest 3 views of a stand-in, not a finished creature, a pass for visibility through the whole encounter or a physical headset test.

## What the player sees

- [1104 · Last stride and first flash](../../deliver/Horror%20VR%20Game%20-%201104%20-%20Last%20stride%20and%20the%20Statue%20stand-in%20at%20the%20first%20flash%20before%20and%20now%20in%20emulated%20VR%20-%201280x2100.jpg). The top pair is the last step before contact. Compare the other two pairs at 0.10 s after contact, before and after the change.
- [1105 · During the flicker](../../deliver/Horror%20VR%20Game%20-%201105%20-%20Statue%20stand-in%20during%20the%20flicker%20and%20as%20the%20light%20comes%20back%20in%20emulated%20VR%20-%201280x2100.jpg). The same dark interval at 0.30 s in the two versions, then the new view when the light returns at 0.40 s.
- [1106 · Closing in](../../deliver/Horror%20VR%20Game%20-%201106%20-%20Statue%20stand-in%20closing%20in%20through%20the%20dark%20and%20reaching%20the%20guard%20in%20emulated%20VR%20-%201280x2100.jpg). The old and new dark views at 0.60 s and the first sampled fully extended pose at 0.83 s.

Each 1280 × 2100 JPG contains three 640 × 640 left and right pairs. The 60 px captions sit outside the game. No brightening, resizing, cropping, interpolated frames or omission layers. All three were inspected at full size. The [picture check](../../tools/lib/statue-return-stills.mjs) reproduced the files, and a separate check matched the nine source pairs, including after sharing. Picture record d1bd8f656db598b69d672b38c536bb227ced842cffc18526b05c3c1e0484ca4b.

[Preview 06](lead-991-night.md#preview-06) is an earlier silent desktop night, not a recording of this change. It contains flashing lights at 13–14.5 s.

## Following the lunge

The [VR adapter](../../src/xr/index.js) brings the creature to the headset, not the headset to the creature. On this route the player looks up about 33°. The original turn applied that pitch while the Statue was still high above the guard. Its head left the picture even though removing the stand-in changed thousands of cells elsewhere in each eye.

R585 uses the square of the existing lunge fraction for the extra upward pitch. The horizontal turn is unchanged. The alignment now waits for the Statue's own movement in the gaps between flashes. At full reach it meets the same end pose. Level and downward views and both other creatures still use the old turn. Nothing changes in the desktop game, approach, hunt, hit timing, player camera, collision, reach or flashlight schedule. The existing catch light follows the new target.

MEASURED: the [alignment check](../../tools/lib/statue-return-sweep.mjs) runs both versions of the real alignment code on a rigid object for all three creatures, seven gaze angles, three yaw offsets and three interpolation fractions. Of 32,508 cases, 28,302 were unchanged, 3,576 adjusted only an upward Statue catch, and 630 were already past the cut. The unchanged cases include 2,472 finished upward poses. The extra pitch stayed fixed across 1,224 pairs of successive lit samples. This tests the transform, not the look of the artwork in those poses.

In the [two-eye replay](../../tools/lib/statue-return-check.mjs), removing the headset alignment recovered the same underlying lunge, including eye-to-head distance, at shared sample times. The player, head, gloves, other creatures, game reports and light timing matched. Of the ten common samples from contact onward, the normal images changed at +6, +18 and +36 only. Contact, +72, +84, both black samples and both title samples matched exactly.

## The last running step

MEASURED: on the immediate departure the warning check passed in both eyes at movement steps 32701, 32713, 32716 and 32726. At 32726 the head spanned rows 46–165 in each eye. Its widest rows ran from 100 to 110, with 119 / 120 high-contrast cells fully inside the head projection. Four movement steps later the head occupied only rows 0–44. Its widest remaining row was now the very top edge, 96 / 94 pixels across.

The guard was already looking up. Between those two samples the view tilted from 27° to 32° with no horizontal turn. The gap along the room's Z axis between the headset and the displayed figure's base shrank from about 0.91 m to 0.44 m. The rules still reported 1.52 m at both instants. These are different measures: a displayed position between updates and a range from the last rules update. Use the actual drawn pose to test the approach.

At 32730, one step before the catch, 3,004 / 2,958 pixels inside the projected head changed strongly. The whole-eye contrast count was only 8 / 7 cells. Of 172 / 168 intact cells inside the projected head, none cleared the contrast cutoff. Shifting the grid through all 16 possible origins gave 6–10 left and 5–8 right. None met the required 12. All qualifying cells across these shifts were well below the head: y = 427–576 on the left and 562–576 on the right.

At contact, movement step 32731, the head extended to row 108 in each eye. The sudden increase in contrast at contact is not an advance warning. The player had already been caught.

## Both eyes

The [pixel check](../../tools/lib/statue-return-pixels.mjs) uses the uncompressed colours from the normal view, the same pose without the Statue, and the restored view. It checks that the two normal draws match. Head extent comes from the projected head rays, not a box around all the pixels that changed. A projection alone can pass through scenery. A changed pixel alone can come from the body or a hand.

The existing signal requires a strong change inside the projected head and at least 12 qualifying 4 × 4 cells across the eye with a mean difference of at least 16. A cell qualifies when the absolute difference in mean weighted brightness exceeds 12. A strong pixel has an absolute change greater than 9 in the sum of RGB values. The [independent reader](../../tools/lib/statue-return-contrast.mjs) also counts qualifying cells entirely inside the head projection. This is a diagnostic, not a new passing threshold or a guarantee that the player can identify a face.

Pairs are left / right. Rows include both ends, starting at zero. “Inside” is the count of qualifying cells entirely within the projected head. “Eye” and “Mean” refer to all qualifying cells across the eye. Positive offsets are 60 Hz simulation steps since contact, not observed frame rates. The original three problem instants come first.

| Version | Step | Beam | Rows | Head pixels | Inside | Eye | Mean | Test |
| --- | ---: | --- | --- | ---: | ---: | ---: | ---: | --- |
| before | +6 | on | none / none | 0 / 0 | 0 / 0 | 15,721 / 17,227 | 45.3 / 44.8 | outside / outside |
| before | +18 | off | none / none | 0 / 0 | 0 / 0 | 95 / 199 | 19.0 / 24.0 | outside / outside |
| before | +36 | off | 0–330 / 0–330 | 101,728 / 101,875 | 0 / 0 | 637 / 729 | 15.9 / 15.9 | low contrast / low contrast |
| now | 32726 | off | 46–165 / 46–165 | 7,420 / 7,322 | 119 / 120 | 141 / 139 | 26.7 / 25.7 | signal / signal |
| now | 32730 | off | 0–44 / 0–44 | 3,007 / 2,960 | 0 / 0 | 8 / 7 | 43.5 / 47.8 | low contrast / low contrast |
| now | contact | on | 0–108 / 0–108 | 9,106 / 8,958 | 498 / 493 | 10,518 / 11,758 | 46.7 / 48.5 | signal / signal |
| now | +3 | on | 0–100 / 0–100 | 8,309 / 8,198 | 458 / 460 | 12,168 / 13,561 | 49.7 / 50.6 | signal / signal |
| now | +6 | on | 0–111 / 0–111 | 8,756 / 8,687 | 487 / 490 | 13,692 / 14,771 | 50.5 / 50.4 | signal / signal |
| now | +12 | off | 0–121 / 0–121 | 9,763 / 9,758 | 16 / 19 | 309 / 400 | 25.6 / 24.5 | signal / signal |
| now | +15 | on | 0–137 / 0–137 | 12,743 / 12,740 | 711 / 706 | 15,720 / 15,584 | 44.7 / 43.8 | signal / signal |
| now | +18 | off | 0–142 / 0–142 | 13,402 / 13,395 | 28 / 30 | 274 / 411 | 24.1 / 23.9 | signal / signal |
| now | +24 | on | 0–241 / 0–241 | 32,132 / 32,122 | 1,805 / 1,849 | 12,793 / 12,555 | 39.6 / 36.5 | signal / signal |
| now | +32 | on | 0–407 / 0–407 | 98,458 / 98,282 | 5,991 / 5,980 | 10,265 / 9,598 | 83.3 / 85.1 | signal / signal |
| now | +36 | off | 0–445 / 0–445 | 123,185 / 123,357 | 474 / 471 | 553 / 615 | 13.9 / 14.1 | low contrast / low contrast |
| now | +42 | on | 0–609 / 0–609 | 261,432 / 261,510 | 15,881 / 15,889 | 17,806 / 18,004 | 169.3 / 168.0 | signal / signal |
| now | +50 | on | 0–630 / 0–630 | 338,399 / 333,221 | 20,733 / 20,342 | 24,022 / 23,719 | 186.1 / 186.4 | signal / signal |
| now | +72 | on | 0–630 / 0–630 | 338,399 / 333,221 | 20,733 / 20,342 | 24,022 / 23,719 | 186.1 / 186.4 | signal / signal |
| now | +84 | on | 0–630 / 0–630 | 338,399 / 333,221 | 20,733 / 20,342 | 24,022 / 23,719 | 186.1 / 186.4 | signal / signal |

- MEASURED: the old first flash had no head projection in either eye. At +6 the new projection is 8,756 / 8,687 pixels with 487 / 490 qualifying cells wholly inside. At +18 the projection is 13,402 / 13,395, with 28 / 30 such cells. At +36 it is 123,185 / 123,357, with 474 / 471 such cells. The previous +36 mean was 15.9 in each eye.
- MEASURED: the following shared offsets now clear the paired test where the old view did not: +6, +18. Across all new catch samples, including +0 for contact, both eyes cleared at +0, +3, +6, +12, +15, +18, +24, +32, +42, +50, +72, +84. Below the check: +36. No projection in at least one eye: none. Head touching a view edge: +0, +3, +6, +12, +15, +18, +24, +32, +36, +42, +50, +72, +84.
- MEASURED: the nearest sampled part was 90.78 mm from the left eye at end-50 on the immediate run. Neither eye was inside the Statue and no sampled ray hit a surface in front of the camera's near plane. There were 4,320 ray checks in 15 stereo groups on the rush and 8,352 in 29 groups on the delayed run. A head reaching the top of the view is different from the near plane cutting through it.
- UNKNOWN: visibility between these samples, whether a player has time to recognize the face, and how this motion feels in a physical headset. The temporary geometry and dark intervals still need work.

## The two runs

Both start at the title on Night 1, seed 19, using the [same hand and stick inputs](lead-1060-sentry-exit.md#the-same-two-departures). No teleport, checkpoint load, placed patrol or forced result. The guard fixes the Workshop at 222.75 s and the Armour hall keypad at 343.5 s. The recorder fails at 532.25 s. The left grip moves from 149 to 151 mm, sending one exit request. The times here are simulation seconds.

- Rush: start exiting at 543 s, free at 543.75 s. The guard covers 6 m in 90 moving steps. The Statue starts hunting at 544.5 s and catches the guard at 545.5 s. The game requests a scream and schedules the hit 0.82 s later. Full reach first sampled at +50. Black at +85 and +120. The title at +180 and +240 reports “Night 1: The Statue caught you at 4:32 AM, with 2 of 3 faults fixed.”
- Wait: stay inside for another 36 s, start exiting at 579 s, free at 579.75 s. After 713 moving steps the guard reaches the recorder. The repair completes at 602.5 s. All three jobs are fixed. Camera 4 at 604.25 s and Camera 5 at 605.25 s both work. The test ends at 606.25 s, not dawn. All 1,069 packets, 2,426 rule callbacks and 29 stereo groups matched the earlier escape after accounting for startup and diagnostic counters.
- Camera 5 refreshed between draws at step 36327. There was no projected head, and the drawing without the Statue matched the restored view. The 763 / 705 changed pixels belong to the [camera refresh](lead-1057-return.md#what-changed-on-camera-5), not to a direct sighting.
- In the four additional [rules-only checks](../../tools/lib/return-xr-trace.mjs), relighting on the first moving step led to the Statue catch at 546 s. A 24 s wait led to a Listener catch at 579.75 s. A 5 mm press did not repair the recorder. Standing still after the successful repair led to a Statue catch at 679.25 s. These controls were not rendered. A 36 s wait is not a promise of safety.

## Test corrections

- The first storage probe included a line-number margin. The second called the lock check under a different label. Both stopped before storage. The corrected probe used the raw script and checked its own recorded job label.
- The original meter treated a fully black frame during the sentry exit as if only a catch could produce it. The exit has its own verified fade at 32605 and 34765. The catch cut is separate.
- The first schedule comparison passed the old 958 packets to the new 965-packet check. The replay adds seven observations of an unchanged controller hold after contact: +3, +12, +15, +24, +32, +42 and +50. The previous visit is checked with its own schedule. Thirty earlier omission draws at the handle are validated and removed from the comparison counters, not from the saved observations.
- Startup permits only the two recorded first-title glove loading states. That allowance ends after the first packet. The eye pose at contact is interpolated, while the catch lamp uses the body origin. The comparison converts the reported look in degrees to the applied radians before checking the turn and pitch.
- The first clearance comparison used the number of nodes hidden for the image test. Those 11 nodes include joints. Clearance uses eight closed shapes on one skinned mesh. Both counts are now checked separately for every relevant view.
- The held-hand check initially used the 0.10 s limit for an individual gap as the limit for a whole velocity window. At +15 two gaps of 0.10 and 0.05 s contribute to one 0.15 s window. Reconstructing the window from each packet shows that the hand stays still. The velocity and displacement must both be zero. No recorded input or picture was changed.

- The first pre-merge check ran the R583 locker test directly against the R584 starting game. Its source check correctly refused that version. The [R584 sentry test](../../tools/lib/sentry-exit-board.mjs) checks the starting version and runs the locker cases on the verified prompt code as well. No game file was changed on the failed check.

## Reproduction record

Follow the [replay guide](../../FLOWS.md#statue-catch-after-the-sentry-box-sprint). The [recorder](../../tools/lib/statue-return-live.mjs) keeps references to earlier files only when the new render matches exactly. Stored and reused counts refer to lossless image files, not the number of views. The sealed originals are retained in the build workspace. A clean checkout can reproduce the game, not read private recordings it does not have.

| Route | Live packets | Tail | Rule updates | Pairs | Draws | Stored | Reused | Faults rejected |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| rush | 949 | 16 | 2,183 | 32 | 88 | 20 | 39 | 23 |
| wait | 1,069 | 0 | 2,426 | 29 | 87 | 0 | 32 | 14 |

MEASURED: 2,018 live packets, 2,034 including the loss sequence, 69,119 movement steps and 4,609 rules updates. 61 paired samples used 175 normal and diagnostic draws. 242 local resource requests, no blocked or failed requests and no page errors. The verifier rejected 37 intentionally damaged copies, including missing sound events, a changed headset, an early cut and an altered camera update. Audio event timing is measured, not audio playback.

- MEASURED: game 56f06c8e38633a698564ca41e527f3b6e8b6d6dc, tree 6ca0c8e9e959bb674f1bdc925e681e35252c1800, parent dbcee3a64154dc34a140f16898e42aefd32282a6. Earlier game d24ced50f1f61cb9a9dac3b7a2dbeb77af1e3d15. Only src/xr/index.js changed in the game. Isolated and installed packages matched: 130 files, manifest 421a4f4286afbaa2d2d62bedca37e51a936d595b4bcb41589abfd4250022ca67, script e50fca8cbeb9c706cb6a19d6b0e8dbb5bdf911c07745c03ed6fc88f5ae52b1c2. Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). No physical headset or new public page.
- MEASURED: 18/18 board checks. Five Film frames matched forward, reverse and on a fresh page, and matched ten previous records. Browser smoke passed. Desktop client opened the night in the office: night office 12:05 AM 119 replies 1280 720. Frame record 357b5fac476dae6299c5ccc4283f18346069fbd4694ad7b0c56fed1b2aff0c92, client image 61c413d223b33a68d68666a2339ba62c2a46fcce0deb050e75840d8088a12008.
- rush: visit 729610e73c771cd9da679b286d2813e7fa0a8215d99ed7436b8b4b7b8c73a281. Observations 7c466f49d40f9b1a5d0b00132710f34e2f8ea5b42b694c3b5cd9beb3131210fb. Earlier visit 07b627419efafde95fcce8a03dd5be60a5f1a66ecb72e195ba39fa49ab2fca59. Live controls e46a7650f96591de7203cbf9fc59ca7e06c9af99e564e3b1a43dce54d3b5bb8c. Rule updates 57d097582caa7aa87778ccfc053fb7efa1beeff074746db2764ef66285160e3f. Sound and game events bd823ca51d378d0c0042ceb7e98e9ab9c8dbd02a0cfb4e6ce7f6c168b7599caa.
- wait: visit 8f0e4ad5ac03724566bd0eece6e94d1ecf06fc2fdd468155c8d62a1117219f1f. Observations bedff946a26b5ba79e4085b53ec45ae645ddef8373ee9815b97e9091a86b957d. Earlier visit 8a8a65340ddff5cf6d84c81e9e5f4457786dae49decec1014ad67470527c1520. Live controls 1434016f7d9b34a13c5614921c0b3e82d7047f4a71a84d212a58ae802b13df2a. Rule updates f83d668b026cb3ad212c27b71784ccda03104c598b3f391fe04df5f313b02765. Sound and game events f583eea69bce5ab16dcc3a6e15e53199b92d880b9ed877119675cc77bc60f687.
- Matched routes, isolated and installed 4f2eac4b8e2509f3ab8cd7aff8bc7724748ab0261ae7e3bbd1939ba2cd526802. Original head count a25ce97eb5f5b348629de5147772b393ec84eea7206332bb3a678c46873a50c5. Independent read 519be6c3fe66310f7e6a11d0c409b0a6da16f036e8c0def5c0e1b5b6ca2dbd19. Acceptance 2712853829cce3969915b11c455c7df5362765325857a750021eb8b221c0864d. Evidence seal 936eefd47cb4eaabbe7f2b6af61b8b7979fe3618ea74115d20851fa8ecf64dd9.
- Reversible storage: 15 retired stereo image files, 14 detached JPG copies, 16 already pushed Git objects and 322 inactive text receipts reread. Keep all bases and restore tools. Catalogs 59dcce819bc30473c4c9ff4fa9aa4e3addb4a397f799fa322a429fcedb02fdb1, 19988bf08971fc767831d3e554973da064a41b2dce20074ce4a9b3181fe024c2, 50abd2135e5e0089c864bfb62875010018c1d4a4b8e9ec9b09fcae4c6ab714d2, 0e14ed2deec4f53438a975c2c3c155eefa52c58b581da2cd48fc5572ce5e46c4.
- Timed jobs through status 61. Minimum sampled free 2,112,604 KiB. Nonzero exits 443recordsPlan (1), 443recordsPlanRaw (1), 443meterBaseline (1), 443framePlan (1), 443matchedLunge (1), 443shapeCount (1), 443readyCue (1). No repeat of a completed browser visit.

## Next playable step

R586: keep the head in view on the last running step, before the catch begins. Test the pursuing Statue's posture on approach and its transition to the existing lunge. Compare the saved run and the delayed escape first. Protect the earlier warning samples, normal patrol, flashlight hold, hand positions, reach, player view and original catch time. Do not change the room lighting, camera or game rules. If a trial damages those controls, keep it out of the game.
