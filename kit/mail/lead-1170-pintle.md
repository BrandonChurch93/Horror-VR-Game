# A solid door for the office locker

Dec 25, 2:45:46 PM MT, lead 1170. MEASURED in Quest 3 emulation, using the same SwiftShader renderer for both tests. Both eyes first had a sampled line of sight through the opening to the Statue's head at +17 steps (0.28 s). The early views still failed the contrast test, the Statue's palms cut into its own head and the guard's gloves crossed the fixed locker frame. Neither experiment changed the [playable game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ccc461ec6de4e2e139d459430f9be4c31c96f35f).

## Pictures

Each row shows the live left and right eyes, 640 by 640 pixels each. No enlargement, extra light, surface removal or replacement camera. The captions sit outside the eyes. The hunter is a stand-in.

- [1476: shut and open at the same instant](../../deliver/Horror%20VR%20Game%20-%201476%20-%20The%20same%20Statue%20catch%20with%20the%20locker%20shut%20and%20open%20in%20two%20VR%20tests%20-%201280x1400.jpg). Both views are 0.70 seconds into the catch. Above, the [previous turn test](lead-1169-faceout.md#the-solid-surfaces) draws the Statue through shut steel. Below, the door swings clear and the Statue bends. Two things changed, not just the door.
- [1477: approach, stoop and reach](../../deliver/Horror%20VR%20Game%20-%201477%20-%20Statue%20stand-in%20bending%20and%20lunging%20through%20the%20locker%20opening%20in%20emulated%20VR%20-%201280x2100.jpg). Read down the page. The middle pair is at +32, inside the interval when the palms cross the head. The bottom pair shows how close the Statue gets.
- [1478: the other ending](../../deliver/Horror%20VR%20Game%20-%201478%20-%20Hiding%20until%20dawn%20and%20starting%20Night%202%20after%20the%20later%20flashlight%20switch%20in%20emulated%20VR%20-%201280x2100.jpg). From cover at 5:59 AM to the front doors at six and the office at midnight on Night 2. Dawn moves the view to the front doors. The guard did not run there on this visit.

The attached [Preview 06](lead-991-night.md#preview-06) is the earlier silent 26-second desktop edit, not a recording of this experiment. It contains flashes at 13–14.5 seconds.

## The same run

Start at the title on Night 1, seed 9. Complete the three repairs and take the [route from Paintings](../../FLOWS.md#running-from-paintings-to-the-front-doors) to the middle locker in Security. In both runs the left glove goes from 199 to 201 mm and requests entry once at step 39,452. The controlled difference is when the right trigger switches the flashlight off.

- Early, at 39,352: the player faces the back wall under full black at 39,540. The Statue catches the guard on the first hidden step, 39,541, at 659 seconds (5:29 AM). The test keeps the ordinary turn to face out of the locker under black. It does not point the headset at the hunter or steer either controller.
- Late, at 39,528: the guard hides and wins at 43,186 with all three repairs. The test door never takes over. All 19 stereo samples matched the previous control. Both runs returned to the title, showed the night report and accepted a new start on Night 2, seed 10.

The [comparison](../../tools/lib/pintle-check.mjs) checks expanded controller input, rule events and player state against each matching [previous run](lead-1169-faceout.md#the-same-two-runs). Of 26 early stereo samples, 9 outside the visible catch matched the previous pixels. Eleven catch samples have matching times in the previous test. Six more show the new reach between those times. Separate desktop starts reached the office with identical reported state. Two of 921,600 desktop pixels differed, so those pictures were not identical.

The [turn checks](../../tools/lib/pintle-cuts.mjs) exercised 23 hides in 1,173 sequences, 3,854 updates and 207 disabled cases. They counted 116 targeted turns. A separate check of the trigger ran 7,452 combinations. Only the two intended entries activated it, none of the 5,589 with turning disabled. These are code tests, not recorded nights.

## The moving door

The [mesh split](../../tools/lib/pintle-leaf.mjs) takes just the middle door from the existing office steel, closes its back and joins the pull plate to the front. The top rail, neighbouring doors and plaster stay in place. The [solid check](../../tools/lib/pintle-solid.mjs) counts one connected skin of 272 triangles, 408 edges and 138 vertices, with every edge used twice in opposite directions. It checks the unchanged triangles and the shared bottom surface separately.

For the first part of the swing, check 33 angles from shut to the pull while holding the guard in the last inward-facing pose. The door touched the frame only when shut. The door missed both stationary starting poses of the Statue in all 33 samples. These are reconstructed positions, not extra frames or a claim that the player and hunter stood still during entry.

The recorded experiment starts from the angle of the existing pull, 33.748989 degrees, not from a closed door over the glove. Across 73 sampled positions up to 104 degrees the moving steel cleared the gloves, torch, frame and plaster. The test restores the original mesh at black.

## Where the hands go

Just swinging the door did not fit the old lunge. The head hit the frame and the minimum gap to the midpoint was 89.278 mm. Three separate reaches followed:

- The first stoop hit the frame with the head and one hand. That hand also hit the door.
- Delaying the drive cleared the head but left a hand in the door from +47 through +47.75.
- Turning the full-sized palms edge-on cleared the door. Both palms now intersect the Statue's own head from +31.25 through +37. The [guard's gloves](../../tools/lib/pintle-hands.mjs) also intersect fixed scenery: the left hits steel and plaster before the turn and the right hits steel after it. These are separate faults. The test never moved the player's wrists to avoid them.

The [final pose test](../../tools/lib/pintle-bow.mjs) uses the game's dark pulses. The head first extends past the inside plane of the door at +46.25 in the reconstruction. The 337 poses are quarter-step samples, not 337 browser photographs or a continuous collision guarantee. The final reconstruction found no Statue contact with the tested room, moving door, gloves or torch.

The smallest sampled gaps to the Statue were left eye 157.608 mm (head, +49.25); right eye 158.192 mm (head, +49.25); midpoint 154.727 mm (head, +49.25). All three cleared 110 mm. The nearest point on the swinging door remained at least 404.641 mm from these three points on the recorded part of the swing.

## What each eye sees

The [sight checks](../../tools/lib/pintle-gate.mjs) compare the recorded joints and eye matrices with the reconstruction at each photographed step. The first recorder found a museum object also named statue. A second visit read the moving Statue from the night creatures group. It had to reproduce all 26 stereo samples, including the diagnostic images, the same 1,288 input and display packets and the same night events. Only then could the check use its 11 transforms at each of the 17 catch samples.

A step is one sixtieth of a second. The first pair is at contact. The darkness column is the remaining entry fade, where 1 is black. The beam column is the catch flicker. Neither is a change to the player's trigger.

For each eye, subtract a paused redraw with only the hunter omitted. The [contrast test](../../tools/lib/xr-booth-meter.mjs) needs at least 12 four-by-four blocks with a luminance difference over 12 and a mean difference of at least 16 across those blocks. This tests contrast, not whether a person recognises a face. The first pixel column counts any RGB change. The ray columns use a separate 16-pixel grid and require a channel-sum difference over 9. Each pair is left / right.

| Step | Darkness | Beam | Changed pixels | Contrast passes | Through opening | To head through opening | Blocked or within margin |
| ---: | ---: | --- | ---: | --- | ---: | ---: | ---: |
| +0 | 0.944444 | on | 2,792 / 0 | no / no | 0 / 0 | 0 / 0 | 0 / 0 |
| +1 | 0.888889 | on | 2,882 / 0 | no / no | 0 / 0 | 0 / 0 | 0 / 0 |
| +6 | 0.611111 | on | 3,016 / 0 | yes / no | 7 / 0 | 0 / 0 | 0 / 0 |
| +12 | 0.277778 | off | 18,060 / 3,129 | yes / yes | 59 / 19 | 0 / 0 | 0 / 0 |
| +17 | 0 | on | 42,765 / 30,095 | yes / yes | 95 / 59 | 2 / 2 | 0 / 0 |
| +18 | 0 | off | 42,687 / 34,718 | yes / yes | 155 / 134 | 0 / 0 | 0 / 0 |
| +22 | 0 | off | 37,758 / 37,637 | yes / yes | 134 / 134 | 0 / 0 | 0 / 0 |
| +27 | 0 | off | 34,648 / 34,636 | yes / yes | 121 / 120 | 4 / 6 | 0 / 0 |
| +32 | 0 | on | 26,236 / 26,226 | yes / yes | 102 / 103 | 32 / 33 | 0 / 0 |
| +37 | 0 | off | 28,034 / 28,032 | yes / yes | 84 / 79 | 30 / 27 | 0 / 0 |
| +40 | 0 | off | 40,819 / 40,875 | yes / yes | 117 / 130 | 44 / 43 | 0 / 0 |
| +42 | 0 | on | 46,779 / 46,557 | yes / yes | 175 / 177 | 57 / 55 | 0 / 0 |
| +46 | 0 | off | 111,950 / 112,527 | yes / yes | 356 / 349 | 136 / 133 | 0 / 0 |
| +47 | 0 | off | 179,714 / 180,015 | yes / yes | 191 / 214 | 2 / 3 | 0 / 0 |
| +50 | 0 | on | 302,859 / 302,644 | yes / yes | 94 / 82 | 0 / 0 | 0 / 0 |
| +72 | 0 | on | 302,859 / 302,644 | yes / yes | 94 / 82 | 0 / 0 | 0 / 0 |
| +84 | 0 | on | 302,859 / 302,644 | yes / yes | 94 / 82 | 0 / 0 | 0 / 0 |

First sampled contrast pass, left / right: +6 / +12. First direct ray through the opening to the head, left / right: +17 / +17.

Two checks use the actual posed triangles, one with explicit intersections and one with the Three.js raycaster. Count a ray through the opening only if it reaches the Statue clear of the two-sided room solids and would have hit the closed door first. A hand already on the near side does not qualify. The separate full head footprint is an ellipsoid projection, not an identification of every fragment inside it.

Left / right totals: 5,448 / 5,364 strong changes on the grid. Of those, 27 / 20 missed the mesh, 0 / 0 failed the solid-surface margin and 5,421 / 5,344 reached the Statue clear of the tested solids. Of the clear rays, 1,878 / 1,764 would have hit the shut door, including 307 / 302 to the head. The independent head-footprint test counted 0 / 0 strong changes behind a solid.

These example pixels are measured from the upper left of the individual eye. Depth is along the office Z axis from that eye, not the sloping distance along the ray. The two RGB readings are from the original buffers.

| Step | Eye | Pixel | Door if shut | Head | Live RGB | Without Statue |
| ---: | --- | --- | ---: | ---: | --- | --- |
| +42 | Left | 328, 280 | 335.999 mm | 626.286 mm | 255, 220, 177 | 9, 14, 30 |
| +42 | Right | 296, 312 | 335.999 mm | 616.456 mm | 255, 237, 199 | 13, 14, 29 |

MEASURED: rejection reasons: palms versus head; gloves versus fixed room; contrast gaps. Keep the experiment out of play. No fourth reach in this pass.

## Repeat the check

Use the [two flashlight timings](../../FLOWS.md#watching-the-locker-door-during-a-catch), the [previous controls](lead-1169-faceout.md#repeat-the-check) and their earlier inputs. The [test builder](../../tools/lib/pintle-build.mjs) changes the XR source in memory only. Its identifier is a hash of test input, not a commit or a live address.

Run one command at a time from the project root. With the saved controls and no new recordings yet, use the [recorder](../../tools/lib/pintle-window.mjs) in run mode instead of read for both routes, then use `node tools/lib/pintle-window.mjs joints latched` once before recount. For a new picture directory use write in place of read on the stills command. Do not overwrite an existing recording or picture.

```sh
export DIORAMA=out/work/diorama532 FACEOUT_WINDOW=1
node tools/lib/pintle-cuts.mjs
node tools/lib/pintle-solid.mjs bow
node tools/lib/pintle-build.mjs
node tools/lib/pintle-window.mjs read latched
node tools/lib/pintle-window.mjs read locker
node tools/lib/pintle-window.mjs recount latched
node tools/lib/pintle-check.mjs latched locker
node tools/lib/pintle-gate.mjs
node tools/lib/pintle-stills.mjs read out/work/proof462
```

An offline check first asked for the absent full R704 recording. The sealed shorter capture supplies the same controls. The first late run reached Night 2 but stopped before saving: the reader compared an archive digest to a visit digest. Kept the empty output separate and verified both digests independently before the new recording. The geometry check initially used raw model normals and texture coordinates. Applying the same normal and texture preparation as the game made the buffers match. The first pose check found one transform, the museum prop, instead of the creature's eleven. Kept that visit, repeated it with the narrower lookup and compared the complete pictures before using the new transforms.

Read the failure list in Decision. Exit zero means the check completed, not that the pose passed.

| Record | Identifier |
| --- | --- |
| Installed package | c966e8b63c7568193b285040ed5f405b06602d80a0bb9d56d0ed876aee30aeaa |
| Earlier turn test | 6851d925a1edd89a4a84ff18ffaf7d624a4a836625eace5c99278dabaf8b6943 |
| Test blob and input | 471eadd2f0fcc90e501f8e23011140443cec5ffc / 9eaca23b5162f0104bc0d3e8fe1dd7023bddb46d320466ee4646cb8bc39df0f4 |
| Test package | efd26798fa8cedcfc035175d218b77bfd4b6cbc107f0a71ea81db9300ccfc9c2 |
| Turn and trigger checks | 84c1464e132f79a92ba38f63e9fbc0a2142361f061216c724258fb18ab50bf93 / 9bd16fdd7c972fe0250a07d6e8d8a0561a06664058e373b6d7aa3b1827954c15 |
| Early and late visits | 6ec687a5e25ee89275deb33c1c7998e7600ce120978745297230f033d4075d15 / f586940d454c4c51ee9a3c8e441b34604d24982d3124d2ef7ae9d7075d994151 |
| Repeat with creature joints: visit and archive | 529e8e0bd30111372c297747496e490651fe2ba296970c23ddd51c0f766e2298 / f1344d82f3dfc43277b3326593f462d09da11cbd485f889d6912bbaa8a9c07d1 |
| Both routes and results | f20fb51bad3f6569b2881ab598cbe7330b91abea46c75577ca53ec59a77a26f9 |
| Solid surfaces, reach and rays | 7d21077a936f7a2ed4df8a10381ee7f62de40d859a846baac5602478d3b50a35 |
| Picture record | 1ce98e7b6405a67704184c5b633f1f3e6add42c81c3be80d83979beeec039e83 |

## The next run

R706: Take the winning route back to the office locker from the title on Night 1, seed 9. Keep the later flashlight switch. Instead of waiting in cover until dawn, push out with a fresh grip and try to reach the chained Lobby doors on foot before six. Compare an earlier and a later exit. Look back during the run without steering the headset for the player. Check the actual view in both eyes, the last free step before the outcome, the night report and a fresh Night 2. No staged hunter, teleport, rule, light or catch change. Leave the locker pose experiments out.

UNKNOWN: visibility to a human during the flicker, comfort, actual Quest performance, signed-out access and the deployed revision. No independent visual review or film review in this run.
