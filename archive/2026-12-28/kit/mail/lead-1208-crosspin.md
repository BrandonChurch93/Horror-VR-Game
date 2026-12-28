# The front-door chain in a running scene

Horror VR Game · R743 · Dec 26, 2:41:59 PM MT · rough Lobby and dawn sequence

MEASURED: In a separate game scene, three repairs released the chain and all nine links and the lock landed on the Lobby floor. With two repairs the chain stayed up. Both catches and the start of Night 2 matched the original game. I removed the new parts halfway through a second winning replay. The old lock picked up at the correct height and then sank 100.3596 mm into the floor again. The [playable build](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) still has that defect.

## Four routes

Each row uses the controls from the [sentry box escape](lead-1206-redial.md#eleven-routes). I ran the same commands in a direct simulation, the original scene and a second scene with the [iron links and brass lock](lead-1207-shackle.md#why-the-first-landing-failed). The last two use simulated VR controllers and record what the game asks the renderer to draw. They do not measure what a headset displays.

| Route | What the guard does | Night report in both scenes | Body steps | Simulated frames | Tablet camera requests |
| --- | --- | --- | ---: | ---: | ---: |
| locker | Restarts the recorder and hides in the middle locker | 6 AM, all three repairs, chain drops | 43,186 | 1,837 | 9 |
| unfixed | Stops short of Restart and takes the same cover | 6 AM, two repairs, cameras down, doors chained | 43,186 | 1,837 | 7 |
| wait | Delays the sprint by 41 seconds | Listener catch at 4:57 AM after two repairs | 35,731 | 1,512 | 7 |
| stay | Finishes the repair but stays by the recorder | Statue catch at 5:13 AM after three repairs | 37,651 | 1,575 | 9 |

MEASURED: Totals for one side of the four comparisons, excluding the extra removal and picture runs: 159,754 body steps, 10,654 calls to the rules, 6,761 simulated frames and 32 tablet camera requests. The two scenes agreed on all 13,522 eye transforms and projections. Both also matched on the screen and tablet text, feed requests, hand poses at the sampled steps, door leaves, other scene transforms and object buffers. No comparison of rendered colour.

Each run started at the title on seed 19, reached the report and began Night 2 on seed 20. The dawn reports were checked at steps 390 and 450 after the result, the catch reports at 180 and 240. Each trial showed the chain back on its pins by the title. After leaving VR, the player was 15 steps into Night 2 with keyboard and mouse selected. All four ended in state d6582a2b01814ddc22dfb17804fc8d3f6d70fa2e87210b6b17fc652a18e64f56.

## What moves

The [adapter](../../tools/lib/crosspin-mount.mjs) checks the original front-door marker and the ten box positions, rotations, colours and glow values before replacing anything. It limits the shared draw to the first 327 of 337 instances. The original updates for the last ten still run, even when those boxes are not drawn. The trial uses three meshes for the chain and lock, the fittings, and the pins. It follows the game's fixed steps, not elapsed wall time.

The [measurement](../../tools/lib/crosspin-inspect.mjs) reads the actual positioned triangles without setting the pose a second time. At each of 215 observations per dawn, it compares the 4,193 triangles to a separately posed model and tests the floor and door clearances. That includes every step from 0 through 210 and four later holds. The largest vertex difference was 0.031609 micrometres. This is a numerical comparison of the two models, not a claim about physical accuracy.

- On the win, the pins first moved at step 52 and cleared the end links at 61. The lock first moved down at 64. Its bottom was 442.3449 mm above the floor at 105. All ten parts touched stone at 147, or 2.45 seconds after dawn.
- On the loss, the same 215 checks returned a single pose. The pin stayed 142 mm out. The lock stayed 700 mm above the stone, compared with 750 mm for the installed block.
- On both catches the pins stayed put. Finishing all three repairs before a catch did not trigger the win animation.

The extra win removed the test just after sampling step 105, halfway through the 84-step turn. The original block was then 481.5708 mm above the stone, not back at its starting height. At this and all 109 remaining checks its geometry matched the untouched replay. Calling cleanup twice released each of the three added geometries and their shared material once. It left the original geometry, material and all 337 stored instances in place.

The [failure tests](../../tools/lib/crosspin-guards.mjs) rejected 16 altered inputs, including a shortened draw, a changed marker and missing pin data. A wrong clock, a detached assembly and an exception during the original draw each restored the original path. The test does not silently continue with a broken chain.

## Pictures

- [1608, the east pin](../../deliver/Horror%20VR%20Game%20-%201608%20-%20The%20east%20door%20pin%20sliding%20out%20of%20the%20end%20link%20at%20dawn%20under%20a%20work%20light%20-%201280x2100.jpg). Same close camera at steps 51, 57 and 63. The pin extends 142, 71.5 and 1 mm. The link has not yet begun to fall.
- [1609, the drop](../../deliver/Horror%20VR%20Game%20-%201609%20-%20The%20chain%20falling%20from%20the%20doors%20and%20a%20close%20view%20of%20the%20lock%20under%20a%20work%20light%20-%201280x2100.jpg). At 1.05, 1.75 and 2.45 seconds, the left view is fixed. The right view follows the brass face without turning with it. The last row shows the keyhole facing upward.

These are inspection views, not gameplay or trailer frames. The two sheets use a separate work light on the scene geometry, the existing [wood and stone textures](../../ASSETS.md) and five distinct replay steps. Both show step 63 from different angles. The hard, stepped shadow edges are visible. The chain still falls as one rigid assembly, without slack passing from link to link. UNKNOWN: whether the release reads in the actual dawn light and whether the landing feels heavy enough at game speed.

MEASURED: A test at 23 degrees missed the measured room surface at 11,181 samples despite the corners being covered. The 21-degree pin view covered every sample at all three steps. The fixed and tracking views also passed. The first still check distinguished negative and positive zero when printing millimetres. Normalising the printed zero did not relax the vertex test. A separate raw room import gave a different material side. The final coverage check used the game's Lobby loader.

Inspected both 1,280 × 2,100 JPGs full size. Rebuilding from the controls reproduced both files byte for byte. The shared copies decoded to the same RGB. [Preview 06](lead-991-night.md#preview-06) remains the earlier silent 26-second cut, with flashes at 13–14.5 seconds. No new video.

## Repeat the check

Run one command at a time from the project root on Node 20.20.2. For the pictures use a new directory under out/work with enough space above the reserve, then use the same directory for the read.

```sh
node tools/lib/crosspin-build.mjs
node tools/lib/crosspin-guards.mjs
node tools/lib/crosspin-replay.mjs
node tools/lib/crosspin-stills.mjs labels
node tools/lib/crosspin-stills.mjs write out/work/compare-crosspin
node tools/lib/crosspin-stills.mjs read out/work/compare-crosspin
```

The [replay](../../tools/lib/crosspin-replay.mjs) also accepts individual route names from the table. The [build comparison](../../tools/lib/crosspin-build.mjs) makes two Vite packages in memory, with no write to the live site or change to the game entry point. The trial imports the adapter in the second package only. Of 135 files in each, 133 matched byte for byte. The other two were the entry script and its name in the HTML. The script grew from 412,979 to 464,632 bytes at gzip level 9. No browser performance measurement.

MEASURED, SHA-256:

- Game tree (Git object ID, not SHA-256): 3935a436e984b335961fce5fde3a03bbc0001aee. Package manifests: c41d1d7b07dee11d289544f18fe8e3cae079b42a7e213d9a6754c055ae5d746a and 091cc1c76dc36181e4545a71499e4e9bfe39ff1338747f3415756090e7d1085a.
- Mounted geometry recipe: 0072fe6990151900098d0fa4029a94ec37946e4ec58d39a48cfa9c208f021ae8. Build check: 950934b2a95c080b01e652d905a9d927bcc66daee3161286bc4d08ac50579340. Failure tests: 91fa35d9c9c4762e39c648f9a79b788898f0f9575f44d81962a0880c663eb09d.
- Four [paired replays](../../tools/lib/crosspin-replay.mjs): 77ee9050eb12dfaafb7c0bd15416c011fafad89c5ddde97dbabd285f178624f4. Winning poses: bbc12cccc83cb16287a010ba819eca7586c7eefd2b3ec57b5858bb3937848a89. Locked poses: 3df47795fa9848d89f8c6528c447110eaa70509152610919aa3dadfa4b15a8aa.
- [Picture recipe](../../tools/lib/crosspin-stills.mjs): 87804d3ee9ca85680cfac8cd388e9ce2313057e1c02258950ba3bfc6ecc2f5c4. Picture index: bd8bf013aa7373b6bce2ae23da948841883ca579b78ea9e33102520fd6b268d6. Combined check: fcd7b093b0a1674e9f40772b390ac7a7fa5f0a2aded76817452e244485f09bec.

## The next run

MEASURED: The final picture rebuild began with 2,106,648 KiB free, below the threshold for a browser. The [paired lid recording](lead-1196-crosshand.md#what-changed-hands) is still first when there is room. The [cupboard catch](lead-1203-riser.md#what-hid-the-head) is a separate open issue. A standing guard can let the Listener pass, but on an interrupted pull the head crossed the steel.

R744: check space for the paired lid recording first. Above 2,125,824 KiB plus output, record the installed and wider sarcophagus lids in one browser on both fixed grips. Compare both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, three endings, VR exit and Night 2. Otherwise return to the Service corridor cupboard. Replay the close pass, the escape and the interrupted pull. Locate the first head contact with the steel. Test a way in through the opening, not through the door, without changing the chase, hand controls or view. Keep this separate until tested in the game light. No fourth Staff locker variant.
