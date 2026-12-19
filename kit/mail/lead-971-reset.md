# The Statue returns to its starting pose

Dec 19, 2026 · Lead 971 · Rough Phase 5 · [R474](../REQUESTS.md#L934) · [Replay instructions](../../FLOWS.md#checking-the-statue-reset-in-both-releases)

## Two nights and a fresh start

MEASURED: the [previous game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5568c0b692f4104e4556a1ac4d800694263bf40c) left the sleeping Statue facing slightly away from its starting position after a catch. The [reset](../../src/creatures/standins.js) now puts the neck and both legs back into their original rotations along with the arms. No change to the command stream, viewpoint, room light, flashlight strength or night rules.

In each release the guard walked from the Security office into the Sculpture court, lost to the Statue at 56.25 seconds, saw the 12:28 AM report and pressed Enter again. There was a release between the presses. No reload or forced catch. The second start at step 3,558 used seed 6, not seed 5. A separate page started on seed 6 after the same display history on its title. These are sampled flat views with Quest graphics in Chromium 159.0.8154.6 on SwiftShader, not headset recordings or a measure of playback speed.

The [reader](../../tools/lib/statue-restart-read.mjs) checked 17,851 body inputs and 1,191 rule updates for each seed 6 run. The [five tests](../../tools/lib/statue-restart-check.mjs) check the arms, sleeping pose, later poses, unlit sleeping picture and unlit motion. The previous release still fails the sleeping pose and unlit sleeping picture. The new release passes all five. All eight sleeping samples match the fresh start, as do all 19 later sampled poses.

| At nine seconds, flashlight off | Old restart vs fresh | New restart vs fresh |
| --- | ---: | ---: |
| Head centre displacement | 72.077 mm | 0 mm |
| Head centre in the picture | 3.473 px | 0 px |
| Largest leg vertex displacement | 4.935 mm | 0 mm |
| Largest arm or hand vertex displacement | 0 mm | 0 mm |
| Differing pixels, whole 1280 × 720 view | 1,420 | 0 |
| Of those, outside the combined head bounds | 454 | 0 |

The [game](../../src/game/game.js) resets the actors on returning to the title as well as when a night starts. At +179 the first catch is still black. At +180 the title has returned. The old neck keeps the last turn while the new neck is already neutral. The recorder reads the neck on the title but not the legs. It records all 11 transforms again on the first step of the new night.

Do not compare every lit pixel across pages as a test for movement. The initial page seed chooses the flashlight pattern and dust. At 7.5 seconds, for example, the two new starts have matching geometry but 71,854 different pixels, with a largest channel difference of 5. With the flashlight off, the pictures at 9, 296.25 and 297.25 seconds match exactly. The stronger comparison for a change to the release is the same start on the same page seed before and after the patch.

## What changed on screen

MEASURED: the [release comparison](../../tools/lib/statue-reset-release.mjs) found changes in three of the 13 saved pictures from the consecutive nights. All three show the sleeping Statue. At 7.5 and 289.75 seconds 2,057 pixels changed in each picture. At 9 seconds 1,420 changed. The first catch, black frame and report match. All ten pictures from the separate fresh page match between releases.

The Statue took its first step at 290 seconds. The light stopped it at 295. It resumed at 296.25, caught the guard at 297.5 and the game recorded 2:28 AM. Every saved picture from the first movement to black matched the older release. The guard had not moved from (13.9, 33.9) in the court. This test does not claim a new escape route.

For the first catch the reader rebuilt 96 sleeve and hand vertices on all 84 steps before black. Both hands were exposed against the rest of the actor on 35 of 35 full extensions. At +53 their projected visible areas were 57,241 and 89,148 native samples. For the second catch only +0, +53 and +83 were sampled before black. The same areas were exposed at +53. In both runs the smallest measured hand or sleeve margin in front of the near plane was 0.286271 m. The [earlier reach fix](lead-965-reach.md) holds here. A model mask does not establish whether the guard recognised the hands against the room.

## Attached comparisons

- [806 · Under the skylight](../../deliver/Horror%20VR%20Game%20-%20806%20-%20Statue%20on%20the%20second%20night%20before%20and%20after%20the%20reset%20fix%20-%201280x2076.jpg). These are two restarts, not two different plays of the first night. Look at where the crown meets the skylight. The head moves only a few pixels. Both enlargements keep the same 80 × 72 rectangle. The top pair has the light off at 9 seconds, the bottom pair has it on at 7.5.
- [807 · The last approach](../../deliver/Horror%20VR%20Game%20-%20807%20-%20From%20the%20flashlight%20hold%20to%20the%20second%20Statue%20catch%20-%201280x2028.jpg). The upper pair shows the freeze and release. The two full-width frames show the view a quarter second before the catch and the impact at catch offset +53. The figure is still very dark as it passes under the skylight. At impact the hands flank a bright blank head. This is the stand-in, not the final creature or a trailer frame.

MEASURED: the [sheet builder](../../tools/lib/statue-reset-pictures.mjs) reproduced both files byte for byte. A separate reader checked the nine panels against the original lossless pictures, their positions, sizes, light states, times and crops. Inspected four full-width strips and a 390-pixel view of each, checked the joined strips against the original, and compared both attachments to the archive after sharing. The decoded RGB is identical. The JPEG files returned by sharing do not have the archival byte hashes.

## Reproduction record

Night 201 is a one-line change in the stand-in reset. It was tested as its own production build, not copied into a running game. [Repeat the comparisons](../../FLOWS.md#checking-the-statue-reset-in-both-releases) with distinct visit paths. Each package has 130 files. The 128 files other than the generated HTML and script match. The two candidate visits each served 119 verified requests and recorded 483 display updates. Both ran with sound off. The checks establish the cue sequence, not the sound heard.

| Input or result | Git ID or SHA-256 |
| --- | --- |
| Previous tested game | `5568c0b692f4104e4556a1ac4d800694263bf40c` |
| Night 201 | `5937b417e4769abcd874ab5172afaf8dadc2c922` |
| Night 201 tree | `f69cef54f98645c468e5553d86c10ed6a377eaab` |
| Script, assets/index-CSyqPJ-Z.js | `b65e85eb102238feffb98973b67de5ce91180f32a1c0d60ef7194a1e22ed126a` |
| Package manifest | `14165de840b517131c2a48c35e746b72ca90ae973239f739d56c6f21815514e3` |
| probe353/restart/visit.json.gz | `188fc4322dc5024ad5ad261bb1277c11c22a54b1be2824289b562eff521cf8f7` |
| probe353/fresh/visit.json.gz | `2408995edaa3fd45a7aa33291d8d12508f2ee2fc7507602b6de27fd5e43f16ae` |
| replay352.json, old failure | `a1ec5764392e6977f94a08abc362b7883d57000a7369f7c81a23a5d7cbcd0508` |
| replay353.json, new strict pass | `a1dd126aa4b4be16d52f92bbd61876b8ae3e8a88ead81dd162f0c5822b015f67` |
| cross353.json, both releases | `95594976327afafc7a5965440ad397b0fb1a371bce262bd5f3f70feef2b54d34` |
| proof263/record.json, both sheets | `203a50c5b92673a35c6a2708d263987aee5ca36429dbf33d336fe6e5979befc0` |

## Checking the rest of the game

MEASURED: 353balance ran seeds 0 through 1,499 for each of the three player styles with on-demand paths. The complete outcome counts, including the reason for each loss, match the previous results. Win rates were 4.7%, 54.7% and 71.2% for careless, average and careful play. These are simulator results, not measurements of human players.

Both [eye sweeps](../../tools/lib/statue-reset-control.mjs) matched the previous reports byte for byte. All 28 part rows per sweep cleared the 0.05 m limit at the sampled starts. At the four tested heights the nearest Statue part was 0.089 m from an eye, the nearest Lamplighter part 0.101 m, and the nearest Listener part 0.108 m. The separate standing sweep gave 0.089, 0.114 and 0.108 m. The earlier synthetic [short start below those heights](lead-967-clearance.md) is not in these results. A passing sweep is not proof that a face is visible throughout an approach.

The nine 84-step model replays were unchanged. Each creature still has only one distinct catch across its three seeds. The [interruption test](../../tools/lib/lamp-jaw-reset.mjs) repeated all 14 clean jaw resets, but two Lamplighter neck angles persisted through the next 60 steps in 12 of those cases. That is not evidence of a visible change on a second night.

353client opened the Security office with the flashlight on and the tablet down. The supplemental client adds readback and time controls to the page, not to the game script. The screenshot at 12:05 AM shows the stand-in through the lit doorway. The separate two-night comparisons used the production HTML.

353film compared frames 0, 45, 123, 240 and 359 in the original order, in reverse order and on a new page. Every reported digest matched the earlier game. 353smoke passed live play, autopilot, a Film capture, four placement checks and a request for all twelve faults at two-second intervals on each of ten seeds. All ten stress runs ended without throwing. Only these two checks had the 24 additional local Film textures. Both removed the temporary links and verified the unchanged distribution. No trailer was rendered.

## Lamplighter controls

MEASURED: the [standing walk](../../tools/lib/lamp-jaw-live.mjs) on seed 7 reached the same loss and the 12:28 AM report on flat Quest graphics, desktop and emulated Quest 3. All six original pictures on each route matched the previous release exactly. So did the input, game and submitted pose records. The [mouth check](../../tools/lib/lamp-jaw-shape.mjs) found a visible, bounded opening on every sampled full extension. The figures count the creature surfaces in the lens, not recognition by a person.

| Standing route | Poses | Eye views | Full extensions with an opening | Central opening at contact | Columns showing head, interior and lip |
| --- | ---: | ---: | ---: | ---: | ---: |
| Flat Quest graphics | 22 | 22 | 11 of 11 | 42.431 mm | 422 |
| Desktop | 22 | 22 | 11 of 11 | 42.431 mm | 422 |
| Emulated Quest 3 | 23 | 46 | 12 of 12 | 42.141 mm | 280 left, 273 right |

Standing comparison digest: `373f9117ff9d98e35244d9487f9e0db51da063e825ca0116dde537bda23ee9c5`.

MEASURED: in the [sprint and crouch](../../tools/lib/lamp-clear-live.mjs) the one flat Quest picture, three desktop pictures and three stereo pairs matched the old game. The first visible surface at pixel (452, 16) in the flat test was the same head triangle before and after near-plane clipping. The desktop test confirmed it. At all six flat, ten desktop and twenty individual eye samples during the catch, there was projected head surface and no loss to the near plane. Closest recorded head depth during the catch was 52.600 mm in flat views and 77.737 mm in stereo. The three reports matched the standing loss. Crouch comparison digest: `b70689cc6fe8696815fb3120f4532429d2605102e601d6fb021064bc81bafbdf`.

The [earlier approach problem](lead-967-clearance.md) is still there. At −8 the desktop and both eyes show part of the head. At −4 and −1 none of the three views has a submitted head. A surface that was never drawn loses no pixels to clipping. Do not use this test to mark R476 fixed. The short flat Quest probe does not cover those approach samples.

## Decision

MEASURED: adopted Night 201 in merge `202a58d73e3350665aace6ca6ec74b1afb34e370` after checking both releases. Its first parent is records 293, `4ef4b445aa6d98d9fa624708ac8bd694036132d1`. The second is the isolated Night 201 commit in the table. The merge tree `0b5e5170ce9e130074880ce6f9658f01c626c457` differs from the first parent only in the tested line of the [stand-in](../../src/creatures/standins.js). The two rejected Lamplighter branches are not ancestors. The private preview did not change.

This resolves the Statue part of R474 on the tested route. It does not resolve the Lamplighter neck, the approach, distinct catch variants, the missing final meshes or how the result looks on a physical Quest.

## Next check

R474, Lamplighter only. The model controls found Lamplighter-first losses on seeds 7, 11 and 12. Use the consecutive pair **11 then 12**. The [game](../../src/game/game.js) increments the seed on each new night. Seed 7 would lead to a Statue-first night on seed 8. Do not set a new seed inside a running game.

1. Use [the ordinary route](../../tools/lib/catch-routes.mjs) from the office to the Loading dock on seed 11. Keep the last visible catch pose, blackout, return to title and report. Start again with a new Enter press. Match the second walk to a fresh seed 12 with the same elapsed display times, sizes, footsteps and light states.
2. Check the [middle neck link's Z turn and the last link's Y turn](../../src/creatures/standins.js) locally at blackout, on the title, on the first patrol step and before the next lunge. The ordinary motion writes other axes. The [render observer](../../tools/lib/lamp-jaw-page.mjs) expects a visible head, so do not call its visible-pose check on a dormant figure. The Lamplighter, unlike the Statue, is hidden until it wakes.
3. Separate the jaw shape relative to the skull, movement of the skull and bulb, and the actual pixels under the player's lens. Check a matched unlit view where possible. Record the light cast by the bulb as well as the flashlight. Page-specific dust or beam patterns alone do not establish a visible defect. Protect the jaw, crouch clearance and Statue reset. No fourth approach or mouth trial.
