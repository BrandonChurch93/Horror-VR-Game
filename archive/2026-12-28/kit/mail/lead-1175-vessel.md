# What breaks at the oak stand in Antiquities

Dec 25, 2026, 6:02:38 PM MT. Rough museum and interaction work for [T7](../12-FILM.md), R710. Lead 1175, job 557, records 498.

MEASURED: Walking into the trial amphora broke it and drew the Listener. Sneaking past left it standing without a hunt. Both routes reached the sarcophagus. All five replay outcomes matched the original jar. This is an isolated asset and controller test. The game on the build branch still uses the plain jar. No change to room lighting, the stand, controls, collision rules, the Listener or any other jar.

## Pictures

- [1491: the two shapes on the same oak stand](../../deliver/Horror%20VR%20Game%20-%201491%20-%20Antiquities%20jar%20and%20two-handled%20amphora%20under%20a%20work%20light%20-%201280x1400.jpg). The trial has an open mouth, two handles, a narrow foot and an inlaid dark pattern around the belly. The lower view shows the rim. The handle bends and shoulders still have visible facets.
- [1492: broken pieces from above and at floor height](../../deliver/Horror%20VR%20Game%20-%201492%20-%20Jar%20fragments%20and%20the%20twelve%20amphora%20pieces%20around%20the%20oak%20stand%20under%20a%20work%20light%20-%201280x1400.jpg). Look for the two handles, the inverted lip, the foot and eight curved sections of the painted wall. The stand stays upright. The original plain tiles are on the left for comparison.
- [1493: the same head position when sneaking and walking](../../deliver/Horror%20VR%20Game%20-%201493%20-%20Sneak%20and%20walk%20at%20the%20same%20head%20position%20in%20a%20stereo%20model%20check%20-%201280x2100.jpg). Both eyes, then the next view when the hunt starts. The guard is looking down at the stand, not at the Listener. The base blocks part of the scatter and the pieces leave the bottom of the view as the guard moves.

MEASURED: twelve model views in seven rows, computed from the exported triangles, the built room, its surface images and a fixed work light. These are not game frames. [Projection](../../tools/lib/vessel-raster.mjs), [lighting](../../tools/lib/vessel-light.mjs) and [sheet recipes](../../tools/lib/vessel-plates.mjs) are separate from the renderer. All three JPEGs and their record reproduced byte for byte. Inspected at full size. The send copies decoded to the same pixels after signing. Record SHA-256 17de7860d052e1efe09cdfa658503bd9b2d9ba395c0e4ddbc3bf3205f460ddd5.

## What the guard did

The [controller sequence](../../tools/lib/amphora-inputs.mjs) begins at the title. It includes the earlier throw in the Loading dock, a case repair and a minute's wait. The guard does not pick up this pot. Compare the [original crossing](lead-1025-amphora.md#the-crossing) and the [play guide](../../FLOWS.md#the-two-handled-amphora-test). The first column describes the crossing and the pace after it. All times are rule seconds since the start of the night, not time on a stopwatch.

| Route | Pull | Hunt starts | Hidden | Listener gives up | Last state |
| --- | ---: | ---: | ---: | ---: | --- |
| Walk, walk | 201 mm | 192.25 s | 199.75 s | 213 s | Hidden |
| Sneak, walk | 201 mm | None | 200.25 s | None | Hidden |
| Walk, sprint | 201 mm | 192.25 s | None | 208.25 s | Outside |
| Walk, sprint | 204 mm | 192.25 s | None | 208.25 s | Outside |
| Walk, sprint | 205 mm | 192.25 s | 197.25 s | 208.25 s | Hidden |

MEASURED: on the noisy routes the first broken pose was at body step 11,528. The next rule decision at 11,535 recorded the knock and the Listener hunt together. The sound event was not moved to match the picture. On the walk the guard was already hiding when the search ended. The quiet crossing had neither the knock nor a new hunt. The two shorter sprint pulls left the guard outside, not caught. These are recorded hand paths, not a new universal pull threshold.

The [loader](../../tools/lib/vessel-load.mjs) loads real geometry and material batches but substitutes empty textures for the controller check. The [trace](../../tools/lib/vessel-trace.mjs) uses two fresh processes and follows the night rules and the game’s copy writes, not the test light. Both versions matched through 4,369 frame preparations and 78,642 whole or broken slot checks per version. These are not rendered frames or a speed measurement. Paired transcript SHA-256 df4b048be9f1dce76d926ebca1da4861a3584d551e4c05571f375d1b049a7841.

## What changed in the test

The [recipe](../../tools/lib/vessel-R710.patch) separates only N22 and N22/broken from the generic list. The old height, turn, whole bounds and noise record stay fixed. The drawing code places the whole pot on the 900 mm tabletop and [the broken model on the floor](../../src/game/things.js#L589). The [mesh check](../../tools/lib/vessel-check.mjs) tests finite vertices, oriented edges, face areas, normals, positive signed volumes and support. The whole shape has 2,592 triangles. The broken shape has 2,240 triangles in 12 pieces. At the instance transform the conservative horizontal clearances were 13.3885 mm from the stand and 29.6968 mm between pieces. These bounds describe the settled layout, not its path through the air.

MEASURED: [six pairs of head poses](../../tools/lib/vessel-views.mjs), a 320 by 320 centre-sample grid in each eye. All 16 available original silhouette counts agreed with R509. At first break the left eye had an unobstructed ray to 752 of 810 samples and the right to 738 of 817 samples. The wood accounted for the remaining samples. The count of parts with at least one exposed sample was 10 on the left and 11 on the right. At the start of the hunt only seven parts had exposed samples in each eye. This is a line-of-sight test, not a measure of contrast or a claim that someone could identify those parts. It does not test the creature's ears.

The [paired package check](../../tools/lib/vessel-build.mjs) holds the game marker constant. The installed package has 135 files and the trial 137. There were 133 unchanged files, a revised entry and page, and two added GLBs totalling 358,312 bytes. Overall change: +359,650 bytes. Five static references checked. The models had no external dependencies. Control manifest 318883188db96d64cda98a53336773c63c3a571d00e364ee536fa0f047898d15. Trial manifest e2d9675e71b0042c660d53223c3017e7631691083692a97bf29947a9a6a824d7. No deploy.

## Repeat the check

Use this records commit with its history, the normal game dependencies and the same local data as [the earlier crossing](lead-1025-amphora.md#verification-and-recovery). Run from the repo root, one job at a time with the normal disk guards. Set each output to a fresh directory under out/work. The [stager](../../tools/lib/vessel-stage.mjs) reads three inputs from ba04712368c5c3e4ed6439347906ef3c798dd88f, applies the recipe in the new directory only, writes the two models with Python 3 and checks their exact bytes. Run the last line against the sheets from the preceding line.

```sh
trial=out/work/potTrial
plates=out/work/potPictures
node tools/lib/vessel-stage.mjs "$trial"
node tools/lib/vessel-check.mjs "$trial"
node tools/lib/vessel-trace.mjs "$trial"
node tools/lib/vessel-views.mjs "$trial"
node tools/lib/vessel-build.mjs "$trial"
node tools/lib/vessel-plates.mjs write "$trial" "$plates"
node tools/lib/vessel-plates.mjs read "$trial" "$plates"
```

MEASURED: the six files matched across three independent directories. Registry SHA-256 ec243d03084828ea432704254afcc0773c53e9c7badadb38b64001300d9e8b06. A first report printed the parent registry hash after checking the trial. The corrected command reads the trial path. A new export repeated both the package and route results. For the controller check the first harness looked for the wrong group, then assumed the plaster bust had an intact copy, then assumed the Loading dock jar was still standing. The replacement records each change from the start. N3 broke at step 1,965. No restriction was removed from the game to make the check pass.

## The next run

R711: Make the break at N22 read in motion instead of jumping from an intact pot to settled pieces. Test in isolation. Keep the same impact, noise, Listener response, hiding inputs, other objects and level 3 lighting. Check the approach, break and settling in both eyes under the game lights before installing anything. If the browser reserve is unavailable, work on the motion and clearance checks separately.

Start at the [two current states](../../src/game/things.js#L589) and [the isolated proposal](../../tools/lib/vessel-stage.mjs), not a live checkout edit. Preserve the original sequence as control. Show the whole silhouette before contact, the break, the route past the stand and both endings of the grip test. Check that no piece enters the stand, wall, floor or player and that the next night restores an intact pot. Do not call the static exchange a finished shatter. Keep the [cloud rules](../addenda/03-cloud-only.md) and the earlier refusal in force.

UNKNOWN: game-light contrast, motion, physical headset behaviour, hardware speed, hosted revision and signed-out Quest access. No phase gate, fresh review or quality time was claimed.
