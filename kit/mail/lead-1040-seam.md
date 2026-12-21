# A grip on the sheet and a close pass in Storage

Dec 21, 2:57:37 PM MT, lead 1040, job 422. R546–549. The grip used to float in the passage. Now a fold runs between two covered figures and meets the hand. The guard can still get inside, watch the Listener pass, then get back out on a fresh squeeze. MEASURED in emulation and on desktop, not on a headset. This is a rough play change, not final cloth or a finished room.

## The reachable edge

R546. [Last time](lead-1039-turn.md#the-hand-at-the-figures), moving the grip to the fourth figure put it too far away. This time the grip stays at x 28.4, height 1.05, z 2.3 m. What moved was the sheet. The free hand now takes the upright edge instead of a horizontal bar in empty air. No new movement rule, false wall, light source or doorway. The [room recipe](../../pipeline/blender/rooms/storage.py) and [room list](../../data/rooms.json) travel together.

MEASURED on the actual exported room: a single connected addition of 72 triangles. Four contact triangles at each end meet the third and fourth covered figures. From the approach at x 28.35, z 2.75 m, the grip is 0.453 m away on the floor plan. At 25 samples along the 0.24 m marker the biggest gap between the crease and its back face was less than 0.000001 m. The nine centre rays cleared the sheet at three eye heights (1.48, 1.62 and 1.70 m), each at three offsets (centre and 32 mm either side). That does not settle visibility across the field of view.

The cloth still looks like a hard Y-shaped strap. It leans out, casts sharp patches under the flashlight and stays still as the guard passes through it. On a boarded night 11 of the added triangles cross the middle board, sticking out by up to 7.5 mm. This is the light stripe through the plank in 1028, not a gap through which the guard can enter. The top and bottom boards, posts and lintel have no measured crossing. Keep this on the art list; do not move the grip or widen its activation distance to disguise it.

## Open and boarded nights

R547. MEASURED: 61 isolated hand checks passed on each revision. The probe compares the old and new marker definitions in memory. Both hands took the edge from 139 mm off in six directions. At 141 mm the same holds did nothing. A closed hand moved onto the edge did not count as a fresh squeeze. Holding it shut inside for 720 steps did not send the player back out. Release and squeeze again to leave. A second attempt on the blocked night still did not get in. These are programmed hand positions with the real input code, not claims about reach for a human.

R548. The six keyboard routes through the night passed on each build: tap and hold on an open night (seed 666) and two boarded nights (4 and 3). In the open run E at step 7939 started entry on 7951. At 8026 the guard was inside. After the hold, a new E at 8750 led back outside at 8806. No entry on either blocked seed. These tests send the use intent. Separate browser checks use the actual key.

In the browser the guard travelled from the office, starting with flat controls. The two VR layouts switch to emulation for the approach to the grip. The left hand is free by default, the right after the flashlight swap. Start-of-night seeds 2 and 1 let us compare an open entrance and a blocked one before a creature woke. No forced hiding state, warp, selected creature or forced pursuit.

| Browser control | Press | First rule response | Checked inside | Checked back outside |
| --- | ---: | ---: | ---: | ---: |
| Left or right grip, open | 1008 | 1021, entering | 1141 | 1342 |
| E, open | 993 | 1006, entering | 1126 | 1324 |
| Left or right grip, boarded | 1008 | 1021, refused | Never entered | Remained outside |
| E, boarded | 993 | 1006, refused | Never entered | Remained outside |

These are body steps, not milliseconds. The pictures on the last step before the rule response still show the guard outside. Calling that step a missed press would be wrong. Both open VR runs counted one request to enter and one to leave. The blocked runs showed the warning, kept the guard in place and did not send a second request on the held input.

## The Listener outside

The [two signed runs](lead-1039-turn.md#escaping-on-foot) are more demanding than the direct approaches. Replay preserved their movement, head turns, actions, night events and outcomes. In the sprint the metal rack still masks the entire Listener at body step 7875. The head is partly back at 7882 (1,609 left and 1,815 right). The guard is caught at 131.75 s. In the separate escape the guard leaves earlier, walks, switches to a sneak and looks back the other way. These are not two runs differing only in speed.

MEASURED: the quieter run sends the grip at step 8357. The guard is hidden at 140.75 s. The Listener passes as close as 2.008 m between game positions on a rules update. After 12 seconds holding at the inside edge and then a fresh squeeze, the guard is outside and alive at 154.75 s. That is the end of the recording, not the end of the night.

The new sheet does cover part of the body. The following counts come from removing the stand-in in a second draw and restoring it, at 640 × 640 per eye. Old and new refer to all pixels with a measured change from the actor. Crossed counts old rays intersecting the new sheet. Lost counts those crossed pixels no longer measured. The last three columns limit the test to the projection of the head. No sheet ray crossed that part of the actor signal. All previous head pixels survived in these six samples.

| Night s | Eye | Old | New | Crossed | Lost | Head before | Head after | Head retained |
| ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 146.75 | Left | 8221 | 6983 | 1271 | 1238 | 1075 | 1075 | 1075 |
| 146.75 | Right | 8517 | 6623 | 1937 | 1894 | 1068 | 1068 | 1068 |
| 147.25 | Left | 7426 | 6686 | 752 | 739 | 800 | 800 | 800 |
| 147.25 | Right | 7358 | 6576 | 791 | 785 | 797 | 797 | 797 |
| 147.75 | Left | 5440 | 5233 | 204 | 204 | 614 | 614 | 614 |
| 147.75 | Right | 5434 | 5274 | 153 | 153 | 616 | 616 | 616 |

This is not a recognition test or a guarantee for every height or head turn. The mask is an image difference in a projected region, not a label for human facial features. R541 concerns a different line of sight in the rules. It is still open.

## Looking out in the dark

MEASURED in the direct keyboard approach, not in the separate staged tests. Seed 2, step 1126, 18.75 s, 1.62 m eye, flashlight off, looking straight out as the game left the player in H4. The [room count](../../tools/play-lib.mjs#L263) excludes the green bars and words and averages away grain over 7 × 7 pixels. The share of the whole 1280 × 720 picture over the threshold fell from 7.48% to 6.38%. A second calculation using summed areas gave 68,939 and 58,772 pixels. Of that net loss of 10,167, the bottom third alone lost 10,193. The upper third lost 81 and the middle gained 107. I looked at both complete frames: the doorway and crates stay in sight, but some of the floor disappears.

Lead ruling under [mail 260, point 4c](lead-260-room-builder-c.md): accept that one decline for rough play only. It is still above 5%, but a fall ending under 10% calls for review. In the separate moving test the largest loss of pixels attributable to the Listener in any one eye was 22.24% and none of the six sampled head regions lost pixels. Do not brighten the room or move the hand target. This does not excuse any other failing row.

MEASURED from the room model: the fold's box is at least 15.98 m from the H3 wardrobe's hiding point and 14.99 m from its entrance in plan. This rules out a new near obstruction by the fold itself, not a change in baked light. STATED in Rooms C's 2:54 PM interim report: all 46 scene counts under budget, further checks in order on the same machine. UNKNOWN here: before and after for the formal H3 and H4 hides and hidesee rows on both settings. Read that return before closing the visibility item. Keep misses separate from the direct night and the moving-mask test.

## The first pipe alarm

R549. An earlier point in the same game is worth testing with real controls. MEASURED in a scripted session, seed 666: the first break is J4 at 26 s. The guard starts out of the office at 26.5 s with the flashlight on. Sprinting the planned route gets the guard caught by the Listener at 35.5 s, walking it at 42.5 s. Sneaking throughout reaches the wheel at 88.08 s. None of this tests finishing the repair.

On the walking route the [session](../../src/game/session.js#L64) first asks for the Listener's music at 38.25 s (15.97 m by the rules, inside 16 m). The awareness event follows at 38.5 s with seen false. The separate sting is requested at 40.5 s if the guard keeps walking. It is not the start of the music. The routes that turn toward cover can change the sting time.

MEASURED: the same first music request in all 20 response cases. Passing that request to the real music code with a recording substitute for the final loop call gave target levels 0.401125, 0 and 0 at 38.25 s with a 0.4 s attack. This is a command, not a playback or audibility measurement.

| Response after first music request | What happened in the tested sessions |
| --- | --- |
| Run to cover, 0 or 0.25 s delay | In the hollow tree (H15) at 42.75 or 43 s. The latter visit shows the Listener giving up at 53.25 s. |
| Run to cover, 0.5, 0.75 or 1 s | Reached the tree and pressed E, but caught at 43.25, 43.5 or 43.75 s. |
| Run to cover, 1.5, 2, 2.5, 3 or 4 s | The shortest open route now points at the trolley (H9). Caught before the press. |
| Switch to sneak, 0, 0.25, 0.5, 0.75, 1 or 1.5 s | Reached the wheel and stayed alive for the observation. At 1.5 s the guard arrived at 74.83 s. |
| Switch to sneak, 2, 2.5, 3 or 4 s | Caught at 43.25 or 42.75 s. |

These are sampled delays, not a measured human reaction window. The script knows the map and which hiding spots are open. It checks the decision after the input delay in whole steps. It does not know the time a person could perceive a warning. The earlier test read the first job from an empty list before play; the regression now reads it after play. All 22 route records matched the original after accounting for that field and the added cue timestamps. The 20 response records also matched between builds. No audio generated, mixed or judged.

## What the pictures show

- [1027](../../deliver/Horror%20VR%20Game%20-%201027%20-%20Floating%20grip%20and%20the%20new%20cloth%20fold%20under%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg). The previous crossbar, the same place with the upright fold, then the squeeze before entry. The green frame and bright hand marker are temporary.
- [1028](../../deliver/Horror%20VR%20Game%20-%201028%20-%20Storage%20hiding%20place%20open%20and%20boarded%20off%20on%20two%20desktop%20nights%20-%201280x1560.jpg). Two different nights on desktop. The board is still solid to the player despite the visible intersection.
- [1029](../../deliver/Horror%20VR%20Game%20-%201029%20-%20Hiding%20from%20the%20Listener%20stand-in%20and%20stepping%20back%20out%20in%20emulated%20VR%20-%201280x2100.jpg). From the walk and sneak: the entrance, the low dark stand-in going past the opening at 147.25 s and the view back out in Storage. The near-black areas and the orange exit marker are what the game drew.

The captions sit above the full views. No lift in exposure. The [silent desktop preview](lead-991-night.md#preview-06) attached with these is an older night, unchanged, not a recording of the new cloth. Flashing lights at 13–14.5 s.

## Evidence and limitations

[How to replay](../../FLOWS.md#taking-the-cloth-in-storage). MEASURED: Chromium 159.0.8154.6 with SwiftShader. Across 16 original and updated captures: 1,964 successful requests, 524 recorded actions, 272 pairs of eyes including comparison draws, 16 flat pictures and 24 compared actor poses. The browser smoke checks passed. Five independent Film frames of the court matched in either order and on a fresh page. At the fixed Storage viewpoint, 1280 × 720, the main scene counts were quest: 79,396 triangles, 56 calls; desktop: 79,412 triangles, 72 calls. Both were under their configured budgets. These are not frame rates.

| New visit | Rule updates | Sampled packets | Requests | Recording SHA-256 |
| --- | ---: | ---: | ---: | --- |
| left 2 | 90 | 21 | 121 | aebeb146efa789488463ef5c3c469504cbdbefbd0c4c23044b8558ff6d60226b |
| keys 2 | 89 | 16 | 128 | f979cab6eefc35ae2cfb07a15438d523b851879b77143ef9a1acc4fa2142baa1 |
| right 2 | 90 | 21 | 121 | 67cbecfa143ea0247ea68567d16e38c176fecbb2779eeb169ae928f04f1a62fa |
| left 1 | 73 | 15 | 121 | a5396c4174ff39dc42643132ac2b2154202846c46d061fcb5ddc1e70a27862cc |
| right 1 | 73 | 15 | 121 | b658f4418623611b3b8d11b57e6e755be5ca3eff62a56e5f885c0665bd1e142e |
| keys 1 | 72 | 11 | 128 | 561ba63c66b49ccafa8fd00d1fec04d634a9033d3ce6993ae9e7b9cde5d01158 |
| run | 528 | 68 | 121 | bd57f8c98b2591e5effc2385a89f5269d7f58ed29dfc7405cc76c9d3841b9a2e |
| ease | 620 | 105 | 121 | 208b39395b3d8577a5753c0a8ddadf5b6bf09e42906b7bbc30b977a3a77ed75d |

- Direct baseline 45adddf105b1fa1a037d0211114463d0f7a7c04b. Room 5393667eab6fa9debb400944567760507c226e23, tree 846922c3cf127e4084b1d3062843c664ec4e7191. Paired game c78ae0f1c8d836d2df1fe1da9e394ca7d6f44651, tree a144035236a794623077fb1ce7fc8e633657109e. Compiled manifest a50dbce497c2829b607b04f28b0897a423917cb30256f6c3228ef82a6da5598c, JavaScript 839dad813d227209c4bf22444d33f8735caa108c1c4c2fc5fd95e0520ffef0ae.
- Original approaches 1dc6ee6d0f8174bf8fc873dd549ae79e03ab3eef6351c0f16bba947ca0f7ee90, original pursuit check b120afbc322f1d3a51e170896acef350f7d570e54c1a20eebc3dccc92cd102be, keyboard 0fd809e4be594ddf1eb2531f74401b515cbcb76d903e875489116eeda70e7731. Paired approaches 13ce10fb3863c3b2a8a24a3521a3492d6fc42dcc3631b50ec22be97f42b49c52, pursuits 6ae3e31e94502c4e7c802aada9c002a4a66e56ff9acca563ab2082a788fd0926. Combined checks 5f7100004a802237f3d5d6accd772bd452d90406bfb1fab4ef81469d3c1eff50.
- Export geometry f87db3d7b336be3ba794be258d130fd31366117eeaa8f7d1adbaab02e5035c1e, plank fit 05d551211ce51b8f0a301d518a14e91b1c96ce57d19398ac7f976942e18588dc, predicted sightlines 7f963cedf4fed7f2285f13dc2799d12dd3705df7e2e0c9c10e3adf196b169ba4, measured sightlines 20f9e642ac241702e700a24340f1bd9eafc63fe334f3f992608354464eefd1dc. Count report 0e7a047b1cd83bdf90a8194837a1c4421a54a68f19f269105b7cb6a9cf9d4016. First alarm and response grid db50d9521e892bc4a0a2cefce3f8f07009f7613167d6a7515d1e963b2133fe97.
- Picture index 505d58e9fae97a2ebcc0201b596d217d1f96cf07cfac6633f1f9511194d442e3. Local acceptance manifest f431da14891404593383304c3c29678f5b384c39966866f0383a9ce60d1735c4. Local evidence manifest 367f5959b42322b4cc879d7ea9eaf41b0b5893b0c4e245aa499b1f01b9b2e00c. The evidence files are retained in the workspace. Reproduction tools, instructions and three stills are committed.

The first route plan expected a clean checkout of an older game without the guide. The first isolated direct launch lacked a JSON input used by a test import. Both stopped before a new browser visit. Corrected the checkout and included the eight pinned fixtures. No render rerun for either issue. The game rules, stick movement, camera, darkness and audio were not changed. Physical headset performance, comfort and warning audibility remain UNKNOWN.

## Next playable step

Run the first pipe alarm in a compiled night from the title. Check the actual screen, what the audio engine schedules, the player's view toward the tree and whether E or a grip arrives before the catch. Compare an early escape and the later catch without steering from hidden state. Follow the quieter route through an actual repair. Keep the provisional timing and creature rules until the evidence says which cue, if any, is missing.
