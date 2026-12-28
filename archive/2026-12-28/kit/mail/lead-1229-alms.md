# Throwing the Lobby tray to draw the Listener away

Dec 27, 1:33:16 AM MT, lead 1229, R764. MEASURED: On the same run to the cloakroom, throwing the tray and slowing to a sneak got the guard into hiding. Carrying it instead led to a Listener catch at 53.25 seconds. One extra running step after the throw also cost the guard the escape. Both controller hands gave the same results. The [playtest guide](../../FLOWS.md#distracting-the-listener-in-the-lobby) describes the route. Only the test replaces the wooden stand-in with a donation tray. The playable game and site have not changed.

## The chase

MEASURED: The [controller script](../../tools/lib/alms-input.mjs) starts Night 1 from the title on seed 19. The guard walks to the Lobby, bends down, grips the tray on the floor and lifts it. The throw goes 15° to the right of north, past the ticket desk. The guard moves to the right without taking their eyes off the aisle. In the second run the hand makes the same swing but keeps hold of the tray. The movement and view match through the catch.

The [replay](../../tools/lib/alms-check.mjs) counts movement at 60 steps per second. The Listener chooses a target every 15 steps. Release was at 3120. The tray landed at 3147, near (26.89, 31.47) m, and the game reported one clatter at 3150. On the escape the Listener kept the landing as its target and began searching at 3180. The guard reached the coat at 3526, began entering at 3541 and was hidden at 3616. The test kept playing for more than three seconds after entry. It does not claim a win at dawn.

| Movement after the swing | Let go | Keep holding |
| --- | --- | --- |
| Sneak all the way | Hidden at 3691 | Caught at 55 s |
| Run 24 steps, then sneak | Hidden at 3631 | Caught at 53.25 s |
| Run 30 steps, then sneak | Hidden at 3616 | Caught at 53.25 s |
| Run 31 steps, then sneak | Caught at 53.25 s | Caught at 53.25 s |
| Walk | Caught at 53.25 s | Caught at 55.5 s |
| Sprint all the way | Caught at 53.75 s | Caught at 53.75 s |

MEASURED: After the 30-step sprint the guard centred the stick on step 3151 and began sneaking on 3152. With one more running step the Listener still heard the clatter at 3150 but changed its target from the tray (6208) to the guard's path (6972) at 3165. It was still hunting at 3180. One step here means 1/60 second of simulated movement, not a footfall or a requirement to hit that timing in every night.

## Pictures

Read each sheet from top to bottom. The first two use a work light and inspection cameras. The last two show depth at the guard's eyes, with separate colours for the Listener stand-in's body, head, ears and jaw. Each eye is 640 × 640 pixels. None shows the game's lighting, a headset recording or a finished creature.

- [1679: from rods to coins](../../deliver/Horror%20VR%20Game%20-%201679%20-%20Lobby%20stand-in%20and%20trial%20coin%20tray%20at%20the%20left%20grip%20under%20a%20work%20light%20-%201280x2100.jpg). The original drawing and trial share the same floor position, orientation and view at 264. The third row shows the left glove intersecting the leather at the first squeeze, 315.
- [1680: the right glove](../../deliver/Horror%20VR%20Game%20-%201680%20-%20Dropping%20the%20coin%20tray%20and%20picking%20it%20up%20again%20with%20the%20right%20glove%20under%20a%20work%20light%20-%201280x2100.jpg). The tray leaves the hand at 364. The floor takes its weight at 388. The view stays put for the second squeeze at 443. The handle cuts through the glove again.
- [1681: the two outcomes](../../deliver/Horror%20VR%20Game%20-%201681%20-%20The%20Listener%20stand-in%20after%20a%20throw%20and%20on%20the%20same%20run%20with%20the%20tray%20held%20in%20stereo%20depth%20-%201280x2100.jpg). At 53 seconds the Listener is searching beside the thrown tray in the first row and running at the guard in the second. The third row is the actual first contact with the tray still held, not a later pose chosen to show more of the head.
- [1682: changing only the direction of the guard's gaze](../../deliver/Horror%20VR%20Game%20-%201682%20-%20Looking%20down%20at%20the%20Listener%20stand-in%20on%20the%20same%20last%20step%20and%20at%20the%20catch%20in%20stereo%20depth%20-%201280x2100.jpg). Compare the first two rows at 3195. The third row shows the same catch as 1681 from the lower view. Only part of the head fits in each eye.

## Where the head goes

MEASURED: The [eye test](../../tools/lib/alms-plates.mjs) checked every step from 3181 to 3196 inclusive, twice per step for each of three takes. The body was visible in all 96 depth samples. The numbers are pixels of the head that survived the depth test, left eye / right eye.

| Take | 3181, 53 s | 3195, last step before contact | 3196, 53.25 s |
| --- | ---: | ---: | ---: |
| Throw | 677 / 674 | 531 / 535 | 441 / 448 |
| Carry | 2,587 / 2,615 | 106 / 0 | 0 / 0 |
| Carry and look down | 2,190 / 2,207 | 6,065 / 3,873 | 6,479 / 3,782 |

The head was outside the right eye's left edge on 3195. At contact the entire head was past the left and bottom edges of both views. The test checked every head vertex against all six clipping planes. This was not the tray hiding the face. In the lower view, 45 recorded head samples tipped the gaze down by a further 25° and held it there. The guard's path, the Listener's pose over those 16 steps, the rules and the catch time matched the original carry. No code turned the player's head. UNKNOWN: visibility under game lighting, or how clearly the player would see the rest of the lunge.

## What still clips

MEASURED: The [removable model](../../tools/lib/alms-object.mjs) replaces only N29, noise maker 28, instance 8, at the original 283° angle. It measures 300 × 337.7 × 198.3 mm across, high and deep. The burgundy tray, brass rim, lettering, stamped coins, metal arch and leather handle share one indexed mesh, 20,850 vertices and 13,080 triangles. The original drawing uses 200 triangles. The coins do not add separate bodies or extra sound events.

The low grip at 315 and second grip at 443 moved the base 0 mm. The separate high squeeze at 985 mm lifted the base by 647.3 mm immediately in both versions. The [contact test](../../tools/lib/alms-contact.mjs) counts distinct triangles on the posed glove that meet any part of the drawing. It does not measure how deep the overlap goes.

| Grip in the low drop test | Original, left / right | Trial, left / right | Trial parts intersected |
| --- | ---: | ---: | --- |
| First squeeze, 315 | 0 / 0 | 43 / 12 | Leather handle |
| Second squeeze, 443 | 0 / 0 | 197 / 92 | Handle, metal collars and arch |

Both gloves began touching the trial handle during the approach at 305. On the still drop the trial was clear by 368. It landed at 388 and produced one clatter at 390. To see all 24 airborne steps, the test split one stationary input lasting 17 steps into individual samples. The guard, rules, pickup, flight, landing and final state matched the original input.

The [room comparison](../../tools/lib/alms-contact.mjs) used 8,750 room triangles and 162 floor triangles across the office and Lobby. At the 15° throw both trial hands were clear by 3121, both original hands by 3122. Neither version crossed a wall in the sampled poses. At rest the Lobby floor supported all 49 bottom vertex samples on the trial and all 12 on the original. A separate straight throw crossed nine wood faces from 3142 onward in each version. Face 1430 still intersected at rest, even though there was floor under every bottom sample. No claim of clearance between samples.

## Mouse control

MEASURED: The [desktop test](../../tools/lib/alms-mouse.mjs) ran the [three wall bearings](lead-950-landing.md#the-three-failed-mouse-releases) using the current game, not the earlier rejected changes to the release or landing. Each aim had a throw, a held control and both drawings. All released trajectories met sloped plaster. At −2.5° the grid did not stop the trajectory, but both drawings crossed wood and the original also crossed the case. A grid miss does not establish a clear throw.

| Offset | Grid stop in flight | Release / floor / cue | Unsupported base vertices, original | Unsupported base vertices, trial |
| --- | --- | --- | ---: | ---: |
| Centre | 11 | 254 / 285 / 286 | 6 of 12 | 25 of 49 |
| −2.5° | None | 252 / 283 / 286 | 6 of 12 | 24 of 49 |
| +2.5° | 3 | 255 / 286 / 301 | 6 of 12 | 25 of 49 |

These are vertex counts, including seams, not fractions of the area. The game played one landing cue per release and none on the held controls. The drawing change left the events, movements and results unchanged. Both the earlier and new drawings still need a supported landing at the wall.

## Repeat the check

Use Node 20.20.2 at the repository root with dependencies and game data in place. The [control](https://github.com/BrandonChurch93/Horror-VR-Game/commit/5212caaafd7d9f9ffb2fda697c576a204404ab96) has tree 3935a436e984b335961fce5fde3a03bbc0001aee. The [route reader](../../tools/lib/tins-route.mjs) now supports both the existing Workshop test and the Lobby. The desktop test used the retained installed package under out/work/live575. On a clean checkout, build dist first. The room files must match the public payload and inventory. Run one job at a time and choose unused output directories for each write.

```sh
node tools/lib/alms-check.mjs left
node tools/lib/alms-check.mjs right
node tools/lib/alms-contact.mjs left
node tools/lib/alms-contact.mjs right
node tools/lib/alms-mouse.mjs
node tools/lib/tins-check.mjs left
node tools/lib/tins-check.mjs right
node tools/lib/alms-plates.mjs labels
node tools/lib/alms-plates.mjs framing
node tools/lib/alms-plates.mjs sight
node tools/lib/alms-plates.mjs write out/work/compare-alms
node tools/lib/alms-plates.mjs read out/work/compare-alms
node tools/lib/alms-plates.mjs glance-write out/work/compare-glance
node tools/lib/alms-plates.mjs glance-read out/work/compare-glance
```

MEASURED: Each hand contributed 16 original/trial pairs, 48,739 movement steps and 9,575 display samples per drawing. The game state, other prop copies, both hand rigs and creature transforms matched. Removing the trial restored the original. The [Workshop runs](lead-1218-tins.md#repeat-the-check) retained both earlier replay digests. The 12 picture rows rebuilt to identical JPGs, and the shared copies matched the original decoded colour. No browser or headset performance measurement.

| Check | SHA-256 |
| --- | --- |
| Model | `ab7b95a6c99865808c70db85dd0f65010ab9fb4c1d8258c580596ee026eaf73b` |
| Left replay | `854c7f5be8eca06775c0eb615f55f73ca63b31b8cb0c9e9054d51f3bdaf77eee` |
| Right replay | `003c6a4b8e0882a061f52f397bee01be07bf7e95126ea8c53b25cc7ea5be6371` |
| Left contact | `9c65728d284c126e568678d3abe15b568cdda07f7fd92a05b7ddcfe3ddb65b6e` |
| Right contact | `8e925ea007274caea7a2419f3ccc3b13e9740e07671adcfd6bb96eb76aa61ce4` |
| Left Workshop control | `2ea7e6f21deb738ec76b99814b40fb8a97b55b1c466e74da9d082aff42276e29` |
| Right Workshop control | `01655ae0b377544b2eee85929fdf2a53d1402dbef4e49970f0f636fe82dc4dee` |
| Mouse controls | `8780c9a8ab421fa54a357f8f459109a07b8efdb8a5ba9ed6d1ce87948fe05cab` |
| Sight | `d4710c6c406a2b0d288b7aebaaf96748806ac8c935a7f50f2ba5c75308cd1220` |
| Four rooms and associated props | `8b8aa57ba7e7a9cf868b40aeb32c56e7358a30d2c17db1587bde61c3081ced03` |
| First three pictures, inputs | `2fa0a01ce26bb79eddb40ec1bf7a39b5ed65e5a921bd03e7b5d7d9c229713a73` |
| First three pictures, record | `c2db511ae8d9c65009d80c436ff20888c7e22919ac8855dffb7bf95543684390` |
| Lower view, inputs | `44e57d3d5de6e8e0c0a6adfe0fb1b84b2f20a19e00dedb3941a09c4b6bfe8349` |
| Lower view, record | `5c658ed886163c42d5b777caf631fd11cb3107c1497bcb3cb5f193c336afb136` |
| Twelve row inputs | `00c37b368ae1c215ddd45b7de1b313e7d111aab1072bd13755219856e6ff6059` |
| Combined check | `6f99e411ad93753d63e73542a9c4c4066c8d2694c01809985fdfa1cf1b566bbf` |

## The next run

MEASURED: The last picture check started at 2,107,140 KiB free, below the browser and XR thresholds. The [earlier signed-out check](lead-1035-window.md#quest-playtest) returned HTTP 403. UNKNOWN: the revision served today and signed-out Quest access. The tray stays out of the installed build.

R765: check space first. Above 2,125,824 KiB plus output, compare the installed and wider sarcophagus lids with both fixed grips. Check both eyes with and without the Listener at first ear, head, foreleg, last light and black. Keep the lower words, free gaze, all three endings, VR exit and Night 2. Otherwise fit the Lobby tray to both gloves. Test the handle, its metal collars and the arch at approach, squeeze, lift, release and second grip. Compare with R764 at the same hand poses. Keep the low pickup and landing fixed, expose the high pickup jump, and repeat the short sprint, carry, extra step and mouse controls. Preserve player reach, movement, sound, collisions, sight lines and catch timing. Do not install a drawing that still clips.
