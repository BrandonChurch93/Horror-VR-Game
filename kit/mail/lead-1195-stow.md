# The Listener and the sliding sarcophagus lid

Horror VR Game · R730 · Dec 26, 7:44:48 AM MT · rough creature and hiding work

MEASURED: The fixed hinge crossed the guard’s head with either grip. In the depth test, the wider slide preserved every previously clear sightline to the Listener in both eyes over 85 poses. Part of an ear first cleared the lid at 117 ms instead of 183 ms. The playable game still uses the shut lid for this catch. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) is unchanged. UNKNOWN: how the new position looks at game brightness, in motion, or on a real headset. This is a test, not a fix.

## Pictures

- [1567 · Where the Listener is](../../deliver/Horror%20VR%20Game%20-%201567%20-%20Listener%20stand-in%20behind%20the%20lid%20in%20emulated%20VR%20and%20in%20two%20depth%20tests%20-%201280x2100.jpg). The top row is the installed game 183 ms after the catch starts, from the saved left-grip sprint. In the middle and lower diagrams, red marks any part of the projected stand-in behind another surface. Ivory marks a clear path to the eye. At the bottom the lid is out of the way. A strip of red remains: the lining and room can still get in the way.
- [1568 · Foreleg detail](../../deliver/Horror%20VR%20Game%20-%201568%20-%20Right%20grip%20and%20the%20hidden%20Listener%20foreleg%20in%20two%20stereo%20depth%20tests%20-%201280x2100.jpg). This is a depth test of the right-side lid, not a second recording. At 317 ms, red marks only the parts that were clear with the shut lid but blocked by the shorter slide. Both 4× enlargements show the lower left of each eye. The same patch is clear with the wider slide.
- [1569 · Where the lid goes](../../deliver/Horror%20VR%20Game%20-%201569%20-%20Left%20grip%20in%20emulated%20VR%20and%20both%20lid%20paths%20seen%20from%20above%20-%201280x2100.jpg). The top row is the left glove at a 199 mm pull in the installed game. The plans show both sides from above. Each thin line is a position along the measured motion. The heavy lines mark the lid at rest and, for the fixed hinge, where it cuts through the eye position. Each scale bar is 50 cm. Left and right in the two plans mean grip side, not eye.

The [picture builder](../../tools/lib/stow-stills.mjs) preserves both 640 × 640 eyes at recorded brightness in the two gameplay rows. The other rows use geometry, not a painted change to the game. MEASURED: three 1,280 × 2,100 JPGs, all rebuilt and matched byte for byte. The sent copies matched the original decoded RGB.

## The two pulls

MEASURED: [replay both grips](../../tools/lib/stow-grips.mjs) from the [saved route](lead-1194-rush.md#the-sprint) to the upright sarcophagus in Antiquities. The left pull uses the original controller program. For the right pull the test changes the flashlight setting at step 38,403, while the guard is stationary and neither grip is held. This isolates the last reach. It is not a test of switching hands through the menu. The test mirrors the grip across the case, then works back through the right Touch Plus controller offset. Merely swapping controller positions would miss the grip. The head and stick inputs stay put.

Both programs ran through the game’s hand, body and night code. Both gave the same flashlight ray samples, body trace, rules trace and repairs. The left hand was recorded in the browser. The right hand was replayed in code, not recorded a second time. The grip is still short at step 38,437. It requests entry at 200 mm on 38,438. The glove opens on 38,441. Entry starts at 38,446. The Listener catches the guard at 38,461, before the guard finishes hiding.

## Three lid paths

The [path test](../../tools/lib/stow-sweep.mjs) moves the entire backed metal front, not the small grip. It bounds the whole path against 6,478 room triangles outside the case, 17 furniture footprints, the shell and its lining. Floor contact and the initial seam are allowed. The player check uses the actual glove and flashlight meshes to bound their travel, including turns. Between consecutive poses it subtracts possible motion of the player, the full possible lid movement in each of 128 subintervals and extra room for the displayed head.

- A. Swing the front 90° about the edge, then slide it back. It clears the room but crosses the open glove and the head. The centre of the eyes meets the solid panel at 38.87° on the left and 41.26° on the right. The right-side test also crosses the flashlight position. These are measured intersections, not just a small margin.
- B. Pull the panel out 2 cm, shift it 94 cm, pivot it about a point 90 cm along the panel, then slide back beside the frame. This clears the guard, but the panel ends only 4 cm from the case. It cuts the Listener mesh in 71 / 74 of the 85 poses for left / right grip. The right panel also covers part of the body and foreleg. Neither side passes.
- C. Start on entry, not release. Use the sliding pivot again and carry the lid farther out as it slides back. Park it 1.24 m beyond the left edge or 90 cm beyond the right edge, where the table limits travel. Complete the motion in 15 simulation steps under black. These are different end positions, not a turn past 90°.

MEASURED lower bounds in millimetres, rounded down, for C on the two controller programs. These are not guarantees for other head positions or reaches.

| Grip | Body | Eyes | Open glove | Flashlight and fist |
| --- | ---: | ---: | ---: | ---: |
| Left | 336 | 265 | 47 | 537 |
| Right | 332 | 253 | 47 | 221 |

MEASURED: the smallest gap to the skirting is 40.002 mm. On the right, the table is 159.998 mm beyond the furthest travel. The [moving Listener check](../../tools/lib/stow-entry.mjs) includes its joint poses, both ends of each display interpolation and the lid’s own travel. The minimum separation along the approach is 97.153 mm in the last interval before contact. After contact the parked panel is at least 164 mm to the left or 144 mm to the right of the Listener at all 85 tested poses. There are no crossings with either parked panel. This does not test every other part of the room for penetrations by the creature.

## What each eye can see

MEASURED: [depth at pixel centres](../../tools/lib/stow-depth.mjs) on both 640 × 640 lenses. At each pose and each centre compare the nearest triangle of the stand-in with the room in front of it. Count a loss even if the lid reveals more elsewhere. In both tables each pair is left eye / right eye. The first table shows selected poses. The second gives first-clear steps and totals for all 85 poses. Time is rounded from 60 simulation steps per second, not measured headset performance.

| After contact | Clear with shut lid | Newly blocked by B, right grip | Clear with C, either grip | Newly blocked by C |
| --- | ---: | ---: | ---: | ---: |
| +7 (117 ms) | 0 / 0 | 0 / 0 | 3,134 / 3,338 | 0 / 0 |
| +10 (167 ms) | 0 / 0 | 0 / 0 | 33,736 / 35,087 | 0 / 0 |
| +11 (183 ms) | 98 / 91 | 0 / 0 | 44,043 / 43,849 | 0 / 0 |
| +12 (200 ms) | 7,308 / 7,208 | 0 / 0 | 45,593 / 45,172 | 0 / 0 |
| +14 (233 ms) | 24,362 / 22,407 | 130 / 82 | 57,009 / 56,278 | 0 / 0 |
| +19 (317 ms) | 154,150 / 145,653 | 2,300 / 2,199 | 167,825 / 169,745 | 0 / 0 |
| +22 (367 ms) | 322,660 / 309,665 | 89 / 0 | 325,530 / 321,002 | 0 / 0 |
| +36 (600 ms) | 299,266 / 305,038 | 1,752 / 1,621 | 335,889 / 350,885 | 0 / 0 |
| +42 (700 ms) | 346,624 / 337,086 | 0 / 0 | 349,896 / 345,307 | 0 / 0 |
| +72 (1200 ms) | 341,508 / 345,291 | 169 / 0 | 344,425 / 353,621 | 0 / 0 |
| +84 (1400 ms) | 329,870 / 327,883 | 29 / 0 | 333,858 / 337,453 | 0 / 0 |

B loses previously clear centres in 63 / 25 poses with the right grip. The largest loss in the left eye is 2,785 at step +20. In the right eye it is 2,199 at +19. At +19 all 2,300 / 2,199 lost centres are on one foreleg. C restores every one. At +11 the old view shows only 98 / 91 clear ear centres, while C exposes 44,043 / 43,849 centres across the stand-in. The first head centre moves from +12 to +10. The jaw still first clears at +17.

The [previous replay](lead-1194-rush.md#why-the-first-view-is-empty) puts the Listener behind the guard at contact. Neither lid can show a creature outside the headset view. In the following table, the per-part totals count a centre again each time it is visible on another pose. A dash means that the part never clears. The numbers after each part name distinguish two pieces of the model, not the eyes. A zero for losses is not a claim that the entire part is visible.

| Stand-in part | First step, shut | First step, C | Additional centres over 85 poses | Lost |
| --- | ---: | ---: | ---: | ---: |
| Body | 13 / 12 | 7 / 7 | 451,069 / 514,361 | 0 / 0 |
| Head | 12 / 12 | 10 / 10 | 213,195 / 575,347 | 0 / 0 |
| Jaw | 17 / 17 | 17 / 17 | 3,266 / 3,289 | 0 / 0 |
| Ear 0 | – / – | 10 / 10 | 76,629 / 76,135 | 0 / 0 |
| Ear 1 | 11 / 11 | 7 / 7 | 84,677 / 86,699 | 0 / 0 |
| Foreleg 0 | – / – | 12 / 12 | 39,387 / 111,947 | 0 / 0 |
| Foreleg 1 | 12 / 13 | 10 / 11 | 232 / 17 | 0 / 0 |
| Hind leg 0 | – / – | – / – | 0 / 0 | 0 / 0 |
| Hind leg 1 | – / – | 7 / 7 | 164 / 186 | 0 / 0 |

With C, both grip sides gave identical clear and blocked masks on this view, not just identical totals. Geometry does not measure whether the player can make out the ear through the fade. The [earlier lighting comparison](lead-1194-rush.md#what-the-browser-drew) was for a different position and must not be credited to C.

## What stayed the same

The [trial](../../tools/lib/stow-room.mjs) keeps a timer only while the entry view is fully black. It does not draw a swinging panel over the player. The wider slide changes the visible lid position only if the Listener interrupts that same entry after 15 steps or more. It rejects a missed start, a shorter gap, a change of night, hand, hiding spot or creature, and a return after leaving VR. The Statue retains its existing separate treatment. This is deliberately limited to the tested interruption, not ordinary hiding.

MEASURED: the test moved the same 36 triangles and 72 distinct vertices for each grip in the loaded Antiquities room with the expected normals. All other vertex attributes matched the original hinged version. Both assemblies were exercised against each of three recorded endings. The original mesh returned at the cut to black at +85 and in a separate early VR exit check. Repeated exit did not restore twice. Three repairs and the fresh trigger into Night 2 are in the original logs.

| Route | Result in the saved night | Lid in this test |
| --- | --- | --- |
| Sprint | Listener at 5:20 AM | C after the entry blackout, steady catch beam |
| Sneak | Statue at 5:25 AM | Existing Statue lid and head adjustment |
| Back away in the beam | Dawn with the front doors unlocked | No interruption change |

The [in-memory package](../../tools/lib/stow-build.mjs) compiled twice with matching hashes. The HTML changes only its script reference. All 133 other files match the installed package. The game source, [lower grip instruction](lead-1193-sill.md#what-the-player-gets), free view, rules and lighting stay unchanged on disk. No new browser recording, deployment, film render or paid call.

## Repeat the check

Use the installed R728 game with these tools and the preserved [sprint pair](lead-1194-rush.md#repeat-the-check) and [three endings](lead-1192-ledge.md#repeat-the-check). The files in out/work are local evidence, not a second distribution. Run one job at a time from the repository. The first five tests use the stored poses or logs rather than new browser visits. The final picture check reads both original stereo recordings.

```sh
export AMBER=out/work/amber561 CLASP=out/work/clasp569
export BRONZE=out/work/bronze571 TAPER=out/work/taper572 HEM=out/work/hem573
node tools/lib/stow-grips.mjs
node tools/lib/stow-sweep.mjs
node tools/lib/stow-depth.mjs
node tools/lib/stow-entry.mjs
node tools/lib/stow-room.mjs
node tools/lib/stow-build.mjs
node tools/lib/stow-stills.mjs delivered
```

MEASURED SHA-256 checks:

| Evidence | Digest |
| --- | --- |
| Controller programs | d12af40104f6187139da409e83dc73c1025585f2af08aa5c2fa4db1e6b3576c4 |
| Moving panel | 9c876c364e608435fc9e94f52b9e62ab4b59d513f87f4f0d9349043819319eef |
| Stereo depth | e4606b9b5d4f4075c6ef85ca41e0c3c443e9e2be42409c28ae3943b4fcea194b |
| Entry and endings | 20896ff9c8cc19fe5f114a022c7ee232554470cb512c0e131a7b3fdeb6e93c64 |
| Room assemblies | d604c151d5d4c90d50a24f341b6f860760594c43c4423b04397fcfbc90734ba7 |
| Installed package | c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a |
| Trial module | 84cf8c5143c1a27779b5b24b43018c8f395d7e03edd4564b365e968c73670c8c |
| Trial package | 3aba91976b80da4ac75a1565360fcc5b64c89091b3a1b9840a51dfc4a1af0f93 |
| Recorded route | 1b98d086d1dcffa66d576a1278e34b771eff9266016a3759a10543f9e79ed73d |
| Picture index | 603377aa6607da7988bc7b2f99ef56288025c6e0248ab0925afebed43152c009 |

## The next run

R731: test the wider slide in a separate browser build. Check free space first. Match the saved sprint and record both grips, with no camera steering. Compare each eye at the first ear, head, foreleg, last light and black, with and without the Listener. Confirm the lower grip words, steady beam, Statue catch, escape to dawn, leaving VR and a fresh Night 2. Keep the installed game until both grips work in play. If space is short, prepare the two controller programs and verify their inputs before recording. Do not try a fourth lid path.
