# What the guard can see from the chained doors

Dec 25, 2026, 5:27:30 PM MT. Rough Phase 5, R709. Lead 1174, job 556, records 497.

MEASURED in emulated VR: On the later sprint the urn pedestal blocked the Listener’s head in both eyes on all seven looks back. Only a sliver of body and legs showed in the first three. On the earlier sprint it rounded the seat and closed to 1.87 m in clear view before the catch. The whole figure was inside the field of view in every sample. None of the distant glimpses passed the contrast check.

Keep the [early sprint](lead-1171-breakaway.md#the-last-sprint) as the chase reference. Use the later one for the escape to dawn, not a distant reveal. Changing the light would not bring a hidden head into view. The route, patrol, darkness setting, movement, catch and [6 AM message](lead-1173-sunrise.md#what-changed) are unchanged.

## Pictures

MEASURED: these are the recorded views of the rough Listener, not the approved creature and not a physical Quest capture. Each row shows the left eye on the left and the right eye on the right. No exposure lift.

- [1488 · Same instant, different outcomes](../../deliver/Horror%20VR%20Game%20-%201488%20-%20Looking%20back%20at%20the%20Listener%20stand-in%20from%20the%20same%20spot%20on%20two%20sprints%20in%20emulated%20VR%20-%201280x1400.jpg). Step 43,155 in both runs. In the upper pair the pale head is low in front of the guard. In the lower pair the line of sight ends at the pedestal. Removing just the Listener in the upper pair gives the exact lower pair, before JPG compression.
- [1489 · First distant glimpse](../../deliver/Horror%20VR%20Game%20-%201489%20-%20First%20look%20on%20the%20later%20sprint%20and%20a%2016x%20map%20of%20the%20Listener%20behind%20the%20pedestal%20in%20emulated%20VR%20-%201280x2100.jpg). The full view comes first. The middle enlarges a 40 × 40 pixel square in each eye by 16 without smoothing. The bottom is a diagnostic drawing at the same scale: amber for the pedestal, blue for the Great Hall, white where a ray through the centre of a pixel reaches the Listener. The white marks are not a glow in the game.
- [1490 · Rounding the seat](../../deliver/Horror%20VR%20Game%20-%201490%20-%20The%20Listener%20stand-in%20rounding%20the%20seat%20and%20closing%20in%20on%20the%20early%20sprint%20in%20emulated%20VR%20-%201280x2100.jpg). Early run at 6.62, 4.28 and 2.34 m. At first the seat hides part of the body. The guard stays put while the Listener closes in. The much closer view in 1488 follows the bottom row.

All eight rows were inspected at full size. The distance and the sliver at the post are difficult to judge from the wide image alone. The early head is visible but still a blank, pale shape. UNKNOWN: how readily a player would identify the figure on a headset. The diagnostic is not a pass for the final creature.

## What blocked the view

MEASURED: same Night 1, seed 9, same spot (30, 38.5) in the Lobby, facing back with the view tipped down 12 degrees. The guard is free to move, the flashlight is off and the two eye matrices are identical across the samples. The [two departures](lead-1171-breakaway.md#why-the-hunt-started) are a quarter second apart. The Listener hunts in the early one and patrols in the later one.

Distances are horizontal, from the guard to the root of the model in the drawn pose. At 43,155 the early model is 1.867464 m away. That is not the rule engine's 0.618055 m contact distance at the same step. The catch starts at 43,156. In the later run dawn starts at 43,186. Neither cut scene is used for the sight test.

The table gives left / right counts per recorded instant. Projected counts the pixel centres that meet the figure before testing the room. Clear counts those with no nearer room surface. Changed counts pixels whose RGB changed when only the Listener was removed. Part of a pixel can see the figure even if its centre cannot. Blocks are the 4 × 4 cells that differ by more than 12 luma levels at the usual grid origin.

| Sprint | Step | Metres | Projected | Clear | Changed | Blocks | Contrast, L / R |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Early | 43,096 | 6.624 | 1,100 / 1,091 | 1,002 / 1,001 | 1,084 / 1,074 | 28 / 30 | Pass / Pass |
| Early | 43,110 | 5.492 | 1,629 / 1,619 | 1,625 / 1,617 | 1,727 / 1,702 | 59 / 61 | Pass / Pass |
| Early | 43,125 | 4.278 | 2,442 / 2,388 | 2,442 / 2,388 | 2,589 / 2,542 | 118 / 118 | Pass / Pass |
| Early | 43,140 | 3.056 | 5,321 / 5,395 | 5,321 / 5,395 | 5,520 / 5,553 | 259 / 260 | Pass / Pass |
| Early | 43,149 | 2.336 | 10,326 / 10,479 | 10,326 / 10,479 | 10,586 / 10,749 | 527 / 541 | Pass / Pass |
| Early | 43,155 | 1.867 | 18,772 / 19,075 | 18,772 / 19,075 | 19,108 / 19,416 | 960 / 986 | Pass / Pass |
| Later | 43,111 | 22.528 | 105 / 103 | 23 / 32 | 33 / 45 | 1 / 2 | Fail / Fail |
| Later | 43,125 | 22.893 | 86 / 87 | 9 / 15 | 15 / 25 | 0 / 0 | Fail / Fail |
| Later | 43,140 | 23.286 | 96 / 94 | 0 / 4 | 0 / 6 | 0 / 0 | Fail / Fail |
| Later | 43,155 | 23.681 | 87 / 90 | 0 / 0 | 0 / 0 | 0 / 0 | Fail / Fail |
| Later | 43,164 | 23.919 | 75 / 77 | 0 / 0 | 0 / 0 | 0 / 0 | Fail / Fail |
| Later | 43,170 | 24.078 | 73 / 77 | 0 / 0 | 0 / 0 | 0 / 0 | Fail / Fail |
| Later | 43,185 | 24.477 | 83 / 81 | 0 / 0 | 0 / 0 | 0 / 0 | Fail / Fail |

MEASURED: the post blocked the entire head in every later view, with at least 21.4266 mm of lateral coverage at the plane through the post centre. This bound is on the lines of sight, not the clearance between the creature and the furniture. The Great Hall blocked some of the rest. Only torso or leg surfaces were exposed. At 43,140 the post hid the whole figure on the left and four pixel centres were still clear on the right. For the last four samples the post covered the entire figure in both eyes, including the gaps between pixel centres.

Across both eyes on the later route, 83 of 1,214 projected centres were clear. Of those, 82 changed RGB. Another 42 changed pixels had at least one clear point in an 8 × 8 subpixel test. No unexplained distant RGB difference remained. This is a check on coverage, not a reconstruction of the GPU's sample positions.

The [contrast test](../../tools/lib/xr-booth-meter.mjs) requires at least 12 qualifying cells and mean difference at least 16. Moving the grid to each of its 16 possible offsets never yielded more than two qualifying cells in a distant eye. The first three views are failed glimpses, not an unobstructed test of a dark creature. The last four are occluded. There is no unobstructed distant comparison on this route.

On the hunt, the seat hid only part of the first two poses. All six looks passed for each eye at all 16 offsets. The last four poses were clear of the room, even between pixel centres. At the closest, removing the figure changed 19,108 and 19,416 pixels. The result does not resolve the [other unlit Lobby encounter](lead-1167-homeward.md#looking-back) or waive the requirement that a creature in view be visible.

## Repeat the check

Follow the [play guide](../../FLOWS.md#looking-back-from-the-chained-doors) for the manual route. For the numerical comparison, keep the local capture dictionaries and run these commands separately from the project root. No new browser, game recording, film render or GPU allocation is needed to read them.

```sh
export DIORAMA=out/work/diorama532
node tools/lib/farwatch-motion.mjs
node tools/lib/farwatch-check.mjs
node tools/lib/farwatch-verify.mjs
node tools/lib/farwatch-stills.mjs read out/work/proof466
```

The recordings are not part of a clone. To regenerate them, use the [R706 archive recipe](lead-1171-breakaway.md#repeat-the-check), [R707 control](lead-1172-daylight.md#repeat-the-check) and [R708 recordings](lead-1173-sunrise.md#repeat-the-check) in that order, in separate working copies. Keep the originals. In a new workspace with those inputs, use `node tools/lib/farwatch-stills.mjs write out/work/proof466` once before reading. Never replace the stored evidence on a mismatch.

1. [Rebuild the poses](../../tools/lib/farwatch-motion.mjs) from controller inputs, starting at the title. Use the actual animation step and interpolation order, not the next rule position. Recreate nine moving meshes, 448 triangles, against 27,692 opaque triangles drawn in the two rooms, including the mammoth. The transparent case surfaces do not write depth.
2. [Check the recordings](../../tools/lib/farwatch-check.mjs). The six early and seven later samples come from the R706 pair. The [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/856034ec4579f9cd9f31c101ff161e378db49e87) saved all six early views but only the last later one. For those seven shared views the cameras, head and four image buffers per step matched byte for byte. The other six late views are earlier recordings, not new R708 images.
3. Verify the inputs and game state through the ending, 1,434 packets early and 1,435 later. Check the two renderer counters separately against the shot schedules. The later recording omitted 26 readbacks, accounting for 88 extra draws in the older run before dawn. The early schedules matched. A rounded yaw of −0 is treated as 0 only in the display comparison. Neither camera matrix is rounded.
4. [Trace each eye](../../tools/lib/farwatch-rays.mjs) through the moving figure and the room. Check the nearest surfaces against the original live, held, Listener-removed and restored images before any cropping or JPG encoding. The `Sight` lines give the measurements and image hashes.
5. [Recount](../../tools/lib/farwatch-verify.mjs) by a second method using finite triangles and side planes without the first method's spatial index. Check all 198,188 centres in the padded rectangles, recompute grid alignment sensitivity, and bound the lines of sight through joined pedestal panels or clear of every room triangle. These continuous bounds cover each tested pose, not the time between poses. Read the `Direct`, `Continuous` and `Recount` lines.
6. [Rebuild the JPGs](../../tools/lib/farwatch-stills.mjs) from the capture buffers and both sets of occlusion labels. The first distant masks also matched a separate screen-space check. The independent delivery check decoded the attachments and confirmed every original RGB hash.

MEASURED SHA-256 receipts:

- Installed package manifest: `318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15`. R706 input archives, early `fe10bddbc184bb0dddca7da46970ae7045ce2837a29b9f75a38e3719a8d2704d`, later `a878614427264bca93155677a84fc4ee3b6669a5662f7187121468ea1b913ea1`.
- Sight lines: `5ad7b60a3196108bafe2a07f964661fe0c8495ca208361ccedc8865f7192679e`. Independent recount: `bc0ee516b009e681870f8cd87372a287b6b0173f85da680e0b35e33af65a3efb`.
- Picture record: `866cd1279a6a8296d7856d165e79d5f81f116f9b6ff4e8c1026a453254ea7f10`. The attached Preview 06 is an earlier silent desktop cut, not this test. It has flashing lights at 13–14.5 s. Video data and packet timings matched the original.

## The next run

R710: Replace the generic jar at N22 in Antiquities with a two-handled amphora and matching broken pieces for the shatter in T7. Keep the stand, floor height for the pieces, other jars, movement, patrol, lighting and rules unchanged. Compare walking into it with sneaking past it, then check the Listener’s response and the run to the sarcophagus. Test in isolation before installing.

MEASURED: [T7](../12-FILM.md) calls for the shatter and the Listener's ears turning. The [map](../../data/map.json#L3378) puts the amphora at (44.2, 19.3), on a 0.9 m stand with shards at floor level. The [intact entry](../../data/props.json#L1774) and [broken entry](../../data/props.json#L1875) both list 314 degrees and an initial height of 0.9 m. Check the actual drawn placement after the bump, not the initial list alone. [The room](../../pipeline/blender/rooms/antiq.py#L70) owns the stand. Specialise the two shapes for this code only, following the mugs in [loose.py](../../pipeline/blender/loose.py). Keep N23 untouched.

Use [the crossing](lead-1025-amphora.md#the-crossing) as a control: the walk broke N22 at 11,528, the matching sneak left it standing. It was bumped, not thrown. Compare the views before and after the event, the sound cue, [the hunt](lead-1025-amphora.md#what-the-listener-heard) and entry into cover. Check both eyes for fragments through the stand or floating above the floor. A broken mesh on its own does not establish that the shatter will read in motion.
