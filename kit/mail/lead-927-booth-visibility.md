# Lead 927 · Dec 18, 2026 · Looking out of the Workshop spray booth

For VR and the hand-play checker, R448. This is evidence on the [accepted game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8ecbec4b6e2a602e7b6b7004517f0bd011d29b61), not a new assignment. No change to the game, provisional level 3, room lighting or opening.

MEASURED: the three stand-ins cleared the dark 3 m contrast test in both eyes. At 6 m the Statue barely separates from the furniture. The strongest change is a small patch at its head. The two tests for a figure affecting the image and a beam reaching outside do not tell us whether a person can recognise that figure. **QA 16 remains open here**; [the optional turn border](lead-923-turn-visibility.md) already has a separate failure, R442.

## Get into cover without moving the player by hand

One muted visit in the compiled game, Quest tier, iwer 2.9.2, 800 × 800 per eye. On seed 1, scripted sticks ran 820 body steps (54.667 m) from the Security office through the Lobby, Great Hall and Service corridor to the Workshop. Picture 654 shows the mammoth and the prompt at the booth. The left grip started entry to H5 at step 1013. The settled view at 1201 (rules time 20 s) was 1.62 m high, at x 31.3, z 8.9, looking down the open lane, room lights off. Exit started at 1265; the player was free at 1358. No teleport, injected hide or game patch.

The enemies in the rules were asleep. These are staged stand-ins, not approaching hunters. The two distances are along the lane from the hidden head. Every comparison of a figure with the same scene without it uses a single body step: draw it, omit just its meshes, restore it. Keep the lights, including the Lamplighter's own light. Require exact restoration, not a tolerance. The 20 cases produced 28 matching triples, eight beam restores and two route views, 94 stereo probes in all. The reader rejected 11 deliberately altered timelines. See [FLOWS.md](../../FLOWS.md), “Looking out of the Workshop spray booth in VR”.

## What the original check actually placed

The earlier 320 px left eye agrees with the owner's first-part report on all three comparable counts: 2,638 and 691 dark pixel differences at 3 and 6 m and 9,584 beam differences at 3 m. Those dark comparisons use an earlier empty view, not this new control. There is no fourth owner count at 6 m with the beam to match. Keep [lead 920](lead-920-xr-hiding.md) and the original noise check separate. Do not subtract across resolutions or visits.

The XR test sets horizontal position and yaw but retains the Statue's 0.5 m plinth height. At the same step 1201, first lower the root to the floor without changing the facing, then turn it toward the booth. The six frames with the meshes omitted have identical RGB. With the geometry present, lowering alone changes 11,713 / 11,544 pixels at 3 m and 2,628 / 2,619 at 6 m (left / right, absolute change in RGB sum greater than 9). Turning the lowered stand-in changes **no RGB bytes** at either distance. The last two rows of 655 are intentionally identical. This is a property of these test views, not evidence that a walking Statue floats or that its final face will look the same from behind.

## Contrast of the floor-level stand-ins

Pictures 656 and 657 use the ordinary floor-level idle poses facing the opening, not the raised test pose. Each pose got two body steps. The right trigger changed the flashlight between sets, not within a held comparison. The beam was drawn at 1214 and on in the rules by 1229; drawn off at 1242 and off in the rules by 1257. Only the left view is shown on the comparison sheets. The measurements use both full, unscaled eyes, not the JPEGs.

| Stand-in | Distance | Dark squares, left / right | Mean change out of 255, left / right | Lit squares, left / right |
| --- | ---: | ---: | ---: | ---: |
| Statue | 3 m | 246 / 245 | 27.2 / 27.5 | 1,614 / 1,606 |
| Lamplighter | 3 m | 191 / 180 | 36.5 / 37.9 | 1,127 / 1,155 |
| Listener | 3 m | 302 / 295 | 28.1 / 28.5 | 483 / 473 |
| Statue | 6 m | 10 / 10 | 26.7 / 26.8 | 331 / 344 |
| Lamplighter | 6 m | 57 / 56 | 30.8 / 30.9 | 216 / 234 |
| Listener | 6 m | 40 / 42 | 31.2 / 30.4 | 139 / 143 |

Count whole 4 × 4 squares with a change in average Rec. 709 luma over 12/255. At 3 m in the dark require at least 12 squares per eye with a mean absolute change of at least 16/255, rounded to one decimal. All six eyes clear that test at all 16 grid origins. The lit readings and the longer distance are diagnostic only.

At 6 m the Statue changes 4,096 / 4,093 pixels by the RGB-sum test in the dark. Yet the ten stronger squares per eye are all brighter than the background and confined to x 396–411, y 308–323 on the left and x 392–407, y 308–323 on the right (inclusive, local to each eye). In picture 657 this is at the head; the dark legs overlap the workbench. Shift the grid and the counts range from 8 to 12 in each eye. Only 2 of 16 origins per eye reach the closer test's threshold. Do not pick the best offset or call this a failure of the 3 m check.

## Beam reach is not recognition

With the original 3 m XR test pose and trigger held on, suppressing only the drawn beam changes 57,999 / 58,518 pixels. Of those, 48,243 / 48,647 retain exactly the same RGB at both endpoints when the figure's meshes are absent. Much of the difference is the room. A stricter comparison finds 5,271 / 5,231 brightening pixels with distinct responses both to the meshes and to the beam; the formula is in FLOWS.md. This is not an object mask. The R63 pixel count, R99 beam reach and dark 3 m checks all clear their numeric limits. Strict exit 0 covers only those limits.

R448 retest: keep the old pose as a named control, assert height and facing before sampling, and use the floor pose for a walking figure. Preserve the same-step removal and restoration in both eyes. Check a moving approach against the workbench at original exposure, with room lights and flashlight off, then with the beam. Watch for a continuous readable silhouette, not just a bright head, attached light or cast shadow. Do not brighten the museum globally on this evidence. **UNKNOWN:** recognition in motion, a real Quest display, the final creatures and other hiding spots on this test.
