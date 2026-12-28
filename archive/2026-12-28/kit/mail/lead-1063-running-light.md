# Running past the Statue with the flashlight

MEASURED · Dec 22, 7:08:34 AM MT · Lead 1063 · R587 · Game faadefd76f702defd7490e94d78a4597e0e08298

Both guards got past the Statue's feet. Only the one who kept the flashlight on it got through the Armour hall doorway. That guard ran 29.00 m instead of 10.00 m and survived 5.25 seconds longer. The Statue caught both guards before either could repair the recorder.

The longer run used a controller angle of −145° relative to the rig. It shows what the game allows in emulation, not a gesture to ask a player to copy. A separate test using both sticks kept the hand pointing forward and reached the recorder. The camera feed was still out when the Statue caught the guard. That test has no stereo pictures yet.

## What the player sees

- [1110 · Running toward the Statue](../../deliver/Horror%20VR%20Game%20-%201110%20-%20Running%20toward%20the%20Statue%20stand-in%20with%20the%20flashlight%20on%20in%20emulated%20VR%20-%201280x2100.jpg). From the cases, then looking up, then passing close. The head is clear in both eyes in the middle pair. At the bottom the coat fills the right side and the head is cut by the edge.
- [1111 · Two ways to aim](../../deliver/Horror%20VR%20Game%20-%201111%20-%20Two%20flashlight%20angles%20on%20the%20same%20stride%20and%20the%20Armour%20hall%20catch%20in%20emulated%20VR%20-%201280x2100.jpg). Both top pairs are step 32790. In A the flashlight hits the far wall. In B the light points back at the Statue, outside the view. The bottom pair is the catch in A, not a third flashlight choice.
- [1112 · Into the Sculpture court](../../deliver/Horror%20VR%20Game%20-%201112%20-%20Running%20into%20the%20Sculpture%20court%20and%20the%20later%20Statue%20catch%20in%20emulated%20VR%20-%201280x2100.jpg). In B the guard crosses the moonlit floor, stops to turn toward the office and gets caught. The lower pair is 50 movement updates into the catch. Both catches show a bright, cropped head with no finished face.

MEASURED: the three 1280 × 2100 JPGs contain nine normal game views, each with both 640 × 640 eyes at their original size. The 60 px captions are outside the images. No extra light, crop or diagnostic layer. Inspected at full size. The [picture writer](../../tools/lib/hand-beam-stills.mjs) checked the source RGB and the two eye readbacks. A separate check matched every row after sharing. Picture record e69c401a1c54f6f53c3f2b8c83ccf106cd8183afbd28be049ef515cdce28e6ad.

[Preview 06](lead-991-night.md#preview-06) is a different night: a silent 26-second desktop edit with three repairs and dawn. Flashing lights at 13–14.5 seconds. It does not show these flashlight tests.

## One sprint and two directions

MEASURED: both visits started at the title on Night 1, seed 19. The Workshop and the motion sensor were fixed at 222.75 and 343.5 game seconds. The guard saw the camera failure from inside the sentry box. A 149 mm push on the inside handle did not open it. A push to 151 mm sent one request. Exit started at 543 s and finished at 543.75 s. No saved state, teleport, placed enemy or extra pause.

The [controller sequence](../../tools/lib/hand-beam-route.mjs) uses the [immediate departure](lead-1062-statue-stride.md#the-two-runs). The right trigger switches the light on at step 32642 as the left stick starts the sprint. Compared with that earlier departure, only right-hand orientation and trigger change. Subdividing the controller packets does not change the other inputs at any step. Between the two new sequences only the right-hand orientation differs. The first difference is at 32776. There are 989 matching night packets through 32775 and 2186 identical rule callbacks before the first different decision.

The guard draws level with the feet at step 32782, 0.65 m to the side, and passes them on 32783. This is a difference between floor coordinates, not clearance from the hands. The feet stayed at (1.45, 23.25) m. On the crossing step, the flashlight cone overlapped zero triangles of the Statue in A and 31 in B. The previously sampled hold still applied to both.

| Run | Holds | Last hold | Body updates held | Sensor angle at 32790 | Triangles in cone | Loss | Contact step | Report |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| away | 9 | 546.25 s | 135 | 129.58° | 0 | 546.5 s | 32791 | 4:33 AM |
| follow | 11 | 546.75 s | 165 | 1.68° | 382 | 551.75 s | 33106 | 4:35 AM |

- A, away. At 32790 the wrist points ahead and 7° down. The light is on but misses. The guard is still running on contact in the Armour hall after 150 moving steps. The report credits two repairs.
- B, follow. At 32790 the wrist is at −127° yaw and 45° up. At 32805 it reaches −145° and 32° up. A second trigger pull switches the lamp off at 32806. The next rules reading releases the Statue at 547 s. The guard clears D15 at 32980 with 1.46 m of lateral margin after allowing for the guard's radius. After 435 moving steps the guard stops in the court and starts a stick turn toward the office. The Statue catches the guard during that turn, with two repairs. Neither visit gets through D20.

These are simulated seconds and movement updates, not estimates of reaction time or headset speed. The two extra holds last half a second. They do not make the Statue freeze for the whole 5.25-second difference between losses.

## What the beam proves

The [rules check](../../tools/lib/hand-beam-trace.mjs) uses the guard's position and the Statue's position before it moves. It tests the line of sight and a vertical target against the configured 14 m range and 25° half-angle. The [drawing check](../../tools/lib/hand-beam-light.mjs) uses the lamp at the hand, its actual orientation, the posed mesh and the drawing cone of 0.52 radians. These are different tests. Neither one tells us what the eyes can see.

The [browser meter](../../tools/lib/hand-beam-live.mjs) read the root, mesh, nine joints, lamp and vertices. A second instance stepped from the title and rebuilt the mesh from its rest positions and joint matrices. The hold kept the same pose in both runs. Four geometry cases check the cone calculation, including hits away from the corners. A triangle in the cone does not establish how much of it is exposed or how bright it looks.

At step 32790 guard, gaze, lamp origin, creature and joints still agree. The line of sight is clear in both tests. A has no mesh in the cone. B has 257 vertices inside and the cone intersects 382 triangles, though the centre ray misses. The Statue occupies no pixels in either player's view. Looking at the wall cannot tell us whether the creature behind the guard is held.

The rules sample every 15 body updates. The result first appears one body update later. In A the beam clears the model at 32780 but the held pose remains through 32790. In B the light is already off when the held pose is sampled at 32806, 32807, 32810, 32815 and 32820. The next sample at 32821 is moving again. No change to these timings or the original game.

## Both eyes

MEASURED: at 32730 both eyes clear the existing contrast check. Removing just the lamp from the drawing at the same pose leaves only the right eye above the threshold or on it. The left and right means fall from 51.8 / 54.1 to 15.3 / 16.0. Inside the head outline, 471 / 470 pixels show a distinct response to the lamp after comparing with the same room without the Statue.

At 32760 the head reaches the edge in both eyes. With the lamp removed both eyes fall short. With it on, the whole-eye contrast test clears but no distinct lamp response is measured inside the head outline. Light on the coat and the wall is not evidence of direct light on the face. These diagnostic redraws hold the game clock still, restore the original RGB and do not drive the hunt.

Values are left / right. Strong counts pixels inside the projected head with a change greater than nine summed RGB levels when the Statue is omitted. Cells and mean use the entire eye, not just the head. A qualifying 4 × 4 cell changes by more than 12 weighted levels. Signal requires a strong head pixel, at least 12 cells and a mean of at least 16 over qualifying cells. Outside refers to the head. At 32775 some of the body remains in view. At 32790 and at first contact neither eye shows the body either.

| Run | Sample | Strong | Cells | Mean | Result | Head touches edge |
| --- | --- | ---: | ---: | ---: | --- | --- |
| away | step-32730 | 653 / 651 | 756 / 669 | 51.8 / 54.1 | signal / signal | no / no |
| away | dim-32730 | 500 / 508 | 96 / 74 | 15.3 / 16 | low contrast / signal | no / no |
| away | step-32775 | 0 / 0 | 2109 / 2678 | 48.2 / 49.9 | outside / outside | no / no |
| away | step-32790 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| away | interrupted | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| away | end-50 | 327994 / 337445 | 23380 / 23809 | 188.5 / 189.8 | signal / signal | yes / yes |
| follow | step-32671 | 149 / 147 | 121 / 117 | 47.9 / 45.9 | signal / signal | no / no |
| follow | step-32716 | 389 / 391 | 373 / 336 | 51.9 / 54.1 | signal / signal | no / no |
| follow | step-32730 | 653 / 651 | 756 / 669 | 51.8 / 54.1 | signal / signal | no / no |
| follow | step-32760 | 2516 / 2432 | 2493 / 2437 | 57.1 / 56.3 | signal / signal | yes / yes |
| follow | dim-32760 | 956 / 1048 | 88 / 66 | 13.4 / 13.3 | low contrast / low contrast | yes / yes |
| follow | step-32775 | 0 / 0 | 2109 / 2678 | 48.2 / 49.9 | outside / outside | no / no |
| follow | step-32790 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| follow | step-32805 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| follow | step-32821 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| follow | step-32992 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| follow | step-33076 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| follow | step-33105 | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| follow | interrupted | 0 / 0 | 0 / 0 | 0 / 0 | outside / outside | no / no |
| follow | end-50 | 323217 / 325373 | 23583 / 23470 | 180.1 / 179.8 | signal / signal | yes / yes |

The [pixel comparison](../../tools/lib/hand-beam-pixels.mjs) also checks the return to normal after each omission. A second count from lossless RGB matched all 20 comparisons. The camera did not cut through a sampled part on 1,440 rays in A or 3,744 in B. At +50 the head is close and bright but clipped in both eyes. Black was sampled at +85. The title report is present at +180 and +240. The catch light follows the lunge, not the player's wrist. Its brightness says nothing about the warning before contact.

## Turning with both sticks

MEASURED in [two controller replays](../../tools/lib/hand-beam-turn.mjs), not in a browser or physical headset. The right stick makes a smooth 180° turn over 120 updates. Steering the left stick through the turn keeps the sprint moving down the lane. Travel during the turn is 8 m. Maximum lateral drift is 26.14 mm. Absolute local hand angles stay within 36° horizontally and 44° vertically to the nearest degree. Neither replay needs the backward wrist pose. The two inputs differ only in the timing of the second trigger pull.

| Switch off at step | Holds | Last hold | Doorways crossed | Result |
| ---: | ---: | ---: | --- | --- |
| 32806 | 11 | 546.75 s | D15 at 32980 | Statue catch at 551.75 s, no recorder contact |
| 32954 | 20 | 549 s | D15 at 32980, D20 at 33324 | Statue catch at 558.5 s during the first credited recorder press |

The longer route gives 6.75 more seconds than the shorter two-stick route. At step 33511 the left finger is pressing Restart. One quarter second of work is credited. All 17 recorder readings still show a camera outage. The lamp is red and J11 has no completion time. A second check rejected eight altered reports, including an early press, a green light and a claimed repair. This is **not a third repair**.

Four other input replays: the unlit rush loses at 545.5 s, the fixed wrist with the light on at 546 s, and the shorter lift at 546.75 s. Waiting another 36 s inside the sentry box before leaving allows the recorder repair at 602.5 s. That check stops at 606.25 s, not dawn. The [locker route](lead-1058-vigil.md#dawn-and-the-title) is the separate dawn test.

## Reproduction record

Use the [replay guide](../../FLOWS.md#running-past-the-statue-with-the-flashlight). The [combined check](../../tools/lib/hand-beam-check.mjs) matches each delivered input and rule result to a fresh controller replay. It rejects 30 deliberately altered copies of the browser records. Stored and reused refer to files, not display frames. The second recording refers to exact frame bytes in the first.

| Run | Live packets | Tail | Callbacks | Body steps | Stereo groups | Draws | Stored | Reused | Rejected |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| away | 1007 | 5 | 2187 | 32791 | 9 | 21 | 12 | 1 | 15 |
| follow | 1046 | 5 | 2208 | 33106 | 17 | 45 | 18 | 6 | 15 |

MEASURED: 2,053 live packets, 2,063 including the held tail after loss, 4,395 callbacks, 65,897 body steps, 26 stereo groups including diagnostic groups, 66 draws. The two visits made 242 requests with no blocked requests, failed requests or page errors. The game requested the Statue scream on contact and the hit 0.82 s later. Playback UNKNOWN.

- Records base e52a0d600b52c58aec76ed01f6c116fde794c410. Game faadefd76f702defd7490e94d78a4597e0e08298, tree 1cc49ae25b6097446038d932c7a670598897c3b9. No game, asset, setting or rule change. Package of 130 files, manifest cc602cd1619355329d3908793731edcd0da94da2f852cd0272fca236063a8730, script 44b50954c7cb554a0d89605b8cf900619fa843421a1c98ec671f243f3182749a. Chromium 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver).
- away: visit 97a1fd07bd3f7af3899e8306ae6fda9fb8d59711dce62583f97788edb69b8711. Observations eb3f577a407071b98c00278c783dd8a38bfdea001def1ab368416899fc095e70. Delivered controls 344b779041f79cbfa721159c3580e6b93fdfd82b031cd97a23a126e93515695c. Rules da14e4e1e251f8365f99b0a5df27ab8b3638f0d034d7ed3be24a1b960bb117cd. Rig and lamp readings f2c93beba693e1d374c15c5ae34339ed9d86975bbad85f5e2a129df4325c2137. Eyes acd15399145ea602613cf4e0901c7372ae52d5bb7f5a948986427e0d49c4c0fc.
- follow: visit 451fd8e4392082b39a70113eb7f77d5248375387e70067ac91d8f85988e195a7. Observations 0973c02815063af927a9ef18b247f946fa9ce0c3d4fb186a1c532be86cc868c3. Delivered controls 5a9e6a6ce729d7d29c38e98565f9fd649e7867134cfc5bdf391f0a4793bd22c4. Rules 4989c29e7a9f45f7a1b21dd4ac076ede1aa0de56474ca117dffbbf697ae70840. Rig and lamp readings 224b43d5e17f6fce4e3c863e89d77ede7722203ec45120234d294fac36ce29c7. Eyes 2e53a1cf2cc0f74a8f1e2aad894871f42634c00d8aace0461ddaba15f5505db1.
- Pair 5af1b7362a9e945a36c5d8b85d2d4cc7e7c820117e1c1d0c486587c631d9f020. Independent RGB 071817fae73372e96682cb4db30bf25d6097bb46a93effcf9f9a7f15bf70dae0. Two-stick controls 7511b359ce82ecfe05188366552a9a0d0141fefc53bf2d88d16b70e4b19879bf. Evidence seal 3ab40b7de95654689a8214d822a031a211d99e90a4f529360061e0ed8952fc94.
- Timed starts through status 63. Browser jobs 445xrHandAway 410 s, 445xrHandFollow 620 s. Minimum sampled free 2,105,804 KiB. Nonzero exits 445channelTrial (1). The first independent reader expected a second copy of a restored image. Reading the exact recorded alias fixed the reader without another browser visit.
- Older local storage checked for exact reconstruction: 31 pushed objects before consolidation, six detached JPG copies, 112 receipts and 28 observation exports. Then all 179 objects in six packs were read again and the 18 original pack and index files reproduced separately. No ref changes. Catalogs and recovery instructions in the [workspace record](../PROGRESS.md#workspace-record).

## Next playable step

R588: follow the two-stick route in stereo, starting at the title. At the pass check whether the player can still see the Statue, not just whether the game holds it. Follow the longer run through the office door to the first actual button press. Compare the shorter release and longer hold. Verify the last free view, the catch, repair credit and camera outage separately. No forced light, camera turn, moved enemy or easier rule. Physical tracking, comfort and visibility on a Quest remain UNKNOWN.
