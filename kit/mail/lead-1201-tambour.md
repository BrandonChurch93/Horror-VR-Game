# A sliding door at the Staff locker

Dec 26, 10:54:16 AM MT • Lead 1201 • R736 • Rough Phases 3–5

MEASURED: With the entry fade omitted, the sliding door cut the gap after the first glimpse of the Lamplighter’s head from five simulation steps to one in the later catch. The shut door and its frame then blocked the head in both eyes for part of a separate patrol. The creature still passed through solid metal in both catches. The door stays out of the game. Both full controller replays still reached dawn with all three repairs. These checks used the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) and a separate model in memory. Neither the room file nor the player controls changed.

## Pictures

These are stereo depth diagrams. The panels show the nearest opaque surface for each eye, ignoring the entry fade. The two eyes are side by side except in the last detail, which compares the same left eye twice. The head is blue, the bulb gold, the handles green and the sliding door brown. During the patrol the dim border shows the region outside the clear part of the hiding mask.

- [1581 · Pull, slide and patrol](../../deliver/Horror%20VR%20Game%20-%201581%20-%20Left%20grip%2C%20sliding%20door%20and%20patrol%20at%20the%20Staff%20locker%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). The left hand releases the latch. The door travels 575 mm by the middle row. The lower row shows the Lamplighter passing while the guard is hidden.
- [1582 · The missing step](../../deliver/Horror%20VR%20Game%20-%201582%20-%20One%20step%20without%20the%20Lamplighter%20head%20in%20the%20sliding%20door%20depth%20test%20-%201280x2100.jpg). The later catch, at steps 8, 9 and 10. At 9 the bulb is still in both eyes but the blue head is behind metal.
- [1583 · Fixed front and open door](../../deliver/Horror%20VR%20Game%20-%201583%20-%20Fixed%20and%20sliding%20fronts%20on%20the%20earlier%20Staff%20locker%20pull%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). The earlier catch, twice at step 18, then at 82. The face returns but the model still cuts through the back. The collision comes from the 3D test, not the picture alone.
- [1584 · Losing sight of the head](../../deliver/Horror%20VR%20Game%20-%201584%20-%20The%20post%20and%20sliding%20door%20blocking%20the%20Lamplighter%20head%20on%20patrol%20in%20a%20stereo%20depth%20test%20-%201280x2100.jpg). The original view and the trial share the same two eye positions. The bottom pair enlarges the same area of the left eye fourfold. Neither the player nor the creature moved between the two versions.

MEASURED: Each JPG was inspected at full size, rebuilt from the controller visits, decoded and compared with the attached copy. UNKNOWN: the colours, contrast and ease of recognising the creature in this trial on an actual display. No browser capture, GPU timing or headset comfort claim follows from these pictures.

## The moving door

The [previous test](lead-1200-stillcut.md#two-layers-of-steel) found two fixed fronts at the hiding bay: its own plate and the front of the entire row behind it. The [new model](../../tools/lib/tambour-bay.mjs) cuts only the H6 opening in a copy. It replaces the missing part of the row, keeps all five other doors, adds returns, a floor and a crown, then fits a sliding plate with slots for the hands and a window at eye level. The plate moves 812 mm to the guard’s left on approach. Nothing is made transparent during the catch.

MEASURED on [three mechanisms](../../tools/lib/tambour-path.mjs):

- A left the back flat. The flashlight and gloves reached it while the guard turned into hiding. The linkage crossed the frame.
- B recessed the back at wrist height and parked the outside lever before the door moved. On the right-hand push, the other glove still crossed the inner handle at step 34,993.
- C folded the inner handle inward first. Across the five visits the checks found no unintended glove or flashlight contact and no moving part crossing a fixed obstruction. The smallest measured distances were 138 mm from either eye and a conservative 84 mm from the guard’s body. Gripping the handles is intentional. The creature is a separate test and did not clear the locker.

C is the third mechanism. Do not make a fourth door variant to compensate for the creature’s path. The [geometry test](../../tools/lib/tambour-scene.mjs) measures triangles against the solid boxes, not the comfort of a human player. Its eye check uses point distances and the body check uses a conservative horizontal bound. It does not test every possible lean.

## The patrol and both exits

MEASURED: For each hand the [replay](../../tools/lib/tambour-visit.mjs) followed 13,214 consecutive steps, from the stop at 21,873 through the late exit and the next second. A separate left-hand run left 2,700 steps earlier and covered 10,514 consecutive steps. The two full runs each reached step 43,186 with 2,880 rule decisions, won with three repairs, returned to the title and started Night 2. The shorter route ended free, not at dawn. All five visits returned control to keyboard and mouse.

The controller input kept its original poses and buttons. Requesting a display every step changed when the existing hiding turn took effect. The first hidden display moved from 22,049 to 21,991. Facing differed by half a turn on 58 steps and only the two facing inputs differed on rule steps 22,005, 22,020 and 22,035. The rest of the recorded body and decision fields matched. At the same display schedule the original and sliding fronts used the very same lenses, actor and game state. The test did not add a turn.

MEASURED: At 31,696 the head occupied 1,459 / 1,445 samples and the bulb 564 / 553 in the clear part of the opening with either front. That instant looked promising. The 96 × 96 check at every step then found 399 left-eye and 548 right-eye steps on the late left-hand route where the original had a head sample and the trial had none. Those are per-eye counts, not a continuous outage.

The [closer check](../../tools/lib/tambour-angles.mjs) tested 409 consecutive poses at 640 × 640 per eye, from 32,678 to 33,086. From 32,715 through 33,051, the original had head samples in both eyes. The prototype had none in either eye for those 337 consecutive steps. The player was stationary and the fade was off. The bulb also dropped out of both eyes on 161 steps, not all consecutive.

At 32,958 the original had 70 / 87 head samples and the trial 0 / 0. The surfaces replacing those samples were: left eye, frame post 70; right eye, sliding plate 87. The left eye still had 58 samples of the creature, including 8 of the torso. The right eye had none. This is a loss of the head in both eyes, not a disappearance of the whole creature in both. It is a reason to reject the assembly, not to draw the enemy over it.

MEASURED: The 96 × 96 exit check also found single steps of occlusion without a physical collision. In the right eye the flashlight dropped out at 34,993 on both late exits and at 32,293 on the early exit. On the right-hand exit the right glove dropped out of the left eye at 34,991 and the left glove dropped out of the right eye at 34,993. These were during the exit fade. At 34,993 and 32,293, the 640 × 640 check confirmed the missing flashlight under full black.

## The interrupted pulls

MEASURED: Both late pulls led to the same catch at 24,061. Each test included 151 consecutive approach steps and catch steps 0–85. The table counts the closest head surface at least once in each eye. A sample does not prove that the face is recognisable.

| Pull | Fixed front | Sliding front | Remaining fault |
| --- | --- | --- | --- |
| 24,030 | Head at +24 through +84. No bulb. | Bulb at +13. Head at +15 through +84. | The head reaches the north wall and crosses the rear return. |
| 24,060 | Head at +8, then +14 through +84. | Head at +8, then +10 through +84. | At +9 the post, door and adjoining metal still cover it. |

At +12 on the later pull the sliding front restored 7,207 / 7,129 head samples. The bulb still had 4,672 / 4,614 with either front. The torso had no nearest-surface sample in either version of either catch. At +18 on the earlier pull, the open door revealed 32,761 / 32,478 head samples instead of 0 / 0. The ordinary game fade was left in the state and not drawn in the diagrams. It cleared at +17 on the earlier pull and +18 on the later one. The final cut was +85.

MEASURED: In the earlier catch the creature first crossed the adjacent bays at +6, went beyond the north plaster at +7 and crossed the floor plane at +3. In the later catch those first steps were +7, +9 and +1. The torso itself went beyond the wall from +7 or +9 through +84. The model also dipped into the floor during ordinary patrol. Improving the view is not enough when the actor cannot physically take the path.

## Repeat the check

Run one at a time from the project root, with the storage and time guards. The [depth code](../../tools/lib/tambour-depth.mjs) compares front-facing opaque triangles at pixel centres, not game lighting. It includes skinned hands, held flashlight, unnamed meshes and the depth-writing part of the scene. Where the VR mask is active, it counts its clear centre separately. The 640-square check uses uncached, uncropped geometry as a second calculation at selected poses, plus independent rays to named parts.

```sh
node tools/lib/tambour-visit.mjs left right now 24030 24060
node tools/lib/tambour-path.mjs right left now 24030 24060
node tools/lib/tambour-depth.mjs marks left 24060 24030
node tools/lib/tambour-depth.mjs full left
node tools/lib/tambour-depth.mjs full 24060 24030
node tools/lib/tambour-depth.mjs full right now
node tools/lib/tambour-angles.mjs full left
node tools/lib/tambour-stills.mjs labels
node tools/lib/tambour-stills.mjs write out/work/tambour-check
node tools/lib/tambour-stills.mjs read out/work/tambour-check
```

MEASURED: 37,416 stereo steps across five main visits. 116 of those had full-resolution comparison rows, 901 independent rays and 0 surface label ties. The 409-step finer check had 215 additional rays. The fine check and the original left run matched at 31,696. The harness accounts for the earlier hidden display, includes unnamed meshes rather than skipping them, and allows B to park the handle after the plate closes.

- Staff room SHA-256: 72d2998dbf39aefc31c3480fe9a4b9132ee47ff9989141ad8e0edb808cedfac2.
- Five controller traces: dbeeaecac8fa8eeb553d734bd0e15edb475513fd63ae872d17643346fa22d013. Three mechanical revisions: e093a592bc7b5176d048a3eb157d38c07386c3e8305f7126aa0e401e34e959b6.
- Left, right and early patrol reports: 1d7ed724ee1779512443de6ddd26c938fe919400dedcc46e6b9f6117535f8bed, e4bb1b355250b1c725be125862d21ed1f239ceb389bf7feffc71caf28748dfa3, c196fa0e51aedaa7356b2284f06fc258d35fefd2f3b5d3ce15b3612d229cfedd.
- Earlier and later interrupted pulls: a4d62a4aba7d22cbdeffa1fb9341910ae9511d825f4b0d38a1b832ceb037eba7, aed8a6ac4d87a7a715fde0346dd2a1ba41bfef6294f3cccc4ed5df3b902b857d.
- Fine patrol report: 19c3fd730aec0d21a97ccde49d0ff68f04415c0ee8d55b274db2b44d9a8c74e6. Combined check: 1aa54b431378b88e2760dabc603f5ea8f41e592c44e614e5d43b46fff054ee2e.
- Picture evidence: 1ee88067a72ba430dbbec4f3629af6380a42a7a98b0732f39e69ef1cff730e17. Picture index: 03f2d0749f9b13feb37802cf3c0c6860c42cc5242b4423f54f055913ba91045b.

## The next run

MEASURED: The last picture verification started at 2,107,696 KiB free. The XR recording threshold is 2,125,824 KiB before output. The [matched lid recording](lead-1196-crosshand.md#what-changed-hands) still needs room. Keep the [cloud rules](../addenda/03-cloud-only.md) and do not retry a refused request.

R737: check free space before recording. Above the XR threshold plus output space, record the installed and wider sarcophagus lids on both fixed grips in the same browser. Compare both eyes with and without the Listener at the first ear, head, foreleg, last light and black. Retain the lower words, free gaze, three endings, VR exit and Night 2. Otherwise keep recording open. Leave the three Staff door designs alone. In a separate test, change the Lamplighter’s approach to an interrupted H6 entry, not the player or the locker. Start from its actual last patrol pose, keep the same contact and black cut, and respect the floor, north wall, adjoining lockers and moving steel. Check both 24,030 and 24,060 from before contact to black. No forced gaze, moving the guard, drawing through metal, thinning the creature, changing the night result or installing from depth alone.
