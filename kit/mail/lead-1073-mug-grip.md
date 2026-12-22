# Holding and releasing the office mugs

Dec 22, 2:28:31 PM MT. Lead 1073, job 455. R597, rough Phase 5. The build keeps running. No deployment, no change of rules and no quality round.

MEASURED in the Quest 3 emulator: the old glove passed through the top mug and stayed inside it as the stack began to fall. With the new pose, the middle finger of either glove rests just outside the rim. The mugs cleared the glove on both stationary drops and all three throws tested. The throw still matters in a chase: a low arc gave away the hiding place, while a high arc drew the Listener away.

## What the player sees

- [1142: level left wrist](../../deliver/Horror%20VR%20Game%20-%201142%20-%20Left%20glove%20at%20the%20rim%20before%20and%20after%20the%20grip%20change%20in%20emulated%20VR%20-%201280x1400.jpg). Same controller position before and after. Look at the top rim and the finger that went through the ceramic.
- [1143: tilted right wrist](../../deliver/Horror%20VR%20Game%20-%201143%20-%20Tilted%20right%20glove%20on%20the%20office%20mugs%20before%20and%20after%20in%20emulated%20VR%20-%201280x1400.jpg). Flashlight in the other hand, same mixed tilt in both rows.
- [1144: letting go](../../deliver/Horror%20VR%20Game%20-%201144%20-%20Left%20hand%20letting%20the%20mugs%20fall%20in%20front%20of%20the%20office%20locker%20in%20emulated%20VR%20-%201280x2100.jpg). The last pictured tilt, then the first falling step and six steps later. These are not three evenly spaced frames.
- [1145: from the shelf to the locker](../../deliver/Horror%20VR%20Game%20-%201145%20-%20Picking%20up%20the%20mugs%20and%20carrying%20them%20to%20the%20office%20locker%20in%20emulated%20VR%20-%201280x2100.jpg). The offer, the squeeze one step later and the walk across the office. The stack leaves the shelf.

MEASURED: ten stereo rows. One row is two 640 by 640 eyes, left first. A 60-pixel band outside the image identifies the view. No cropping, relighting or replacement render. Full-size inspection before sending, then a separate readback of the delivered pixels. [Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop night. It predates this change and contains flashing lights from 13 to 14.5 seconds.

The fingers look as if they are resting on the lip, not wrapped around a mug. The locker words can cross the wrist. In the walk across the office the hand is almost black below the beam. These are still visible limitations, not a final grip or lighting approval.

## Where the hand meets the mug

The [original grip](lead-1072-office-mugs.md#grip-contact) passed through the jar and the mugs in all 20 level poses. Simply lifting the glove by 40 mm left all 20 too far away. The new [contact check](../../tools/lib/rim-surface.mjs) requires both zero intersecting faces and a nearest point within 0.1 mm. It accepts a finger or palm beside a handle, rim or outward-facing wall. Neither the cuff nor the inside of the cup counts.

MEASURED: the two old wrist sequences also crossed the mugs on all 42 visible holds. The first six airborne steps of each drop still crossed the glove. The check used the loaded, deformed glove at every sampled visible hold. After switching the flashlight side, the action hand is the same mesh mirrored by its parent. The checker reads the actual side from the controller and verifies the sign of the transform. The unit is millimetres of virtual geometry, not tracking accuracy.

The test rotates each controller through a level hold, 25 degrees up and down, 35 degrees of roll either side, 65 degrees of yaw either side, two compound turns and a final mixed angle. It briefly loses the grip reading while the ray is still present. The stack must stay at the last known grip, not move to the ray. The hand comes back closed and then releases from rest. The controller, flashlight and cup use the same transforms as before in both sequences.

| Route | Visible holds | Closest surfaces | Gap in mm | First air steps checked | Observations | Night updates | Stereo pairs |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: |
| tilt-left | 21 | middle / rim | 0.049988–0.050042 | 12 | 69 | 37 | 4 |
| tilt-right | 21 | middle / rim | 0.049988–0.050026 | 12 | 69 | 37 | 4 |
| left | 91 | middle / rim | 0.049988–0.050036 | 0 | 101 | 93 | 7 |
| right | 91 | middle / rim | 0.049988–0.050026 | 0 | 101 | 93 | 6 |
| toss | 12 | middle / rim | 0.049988–0.050014 | 12 | 256 | 49 | 7 |
| low | 12 | middle / rim | 0.049988–0.050014 | 12 | 197 | 283 | 5 |
| high | 12 | middle / rim | 0.049988–0.050002 | 12 | 207 | 329 | 6 |

MEASURED: 260 visible holds, no intersections with the cups or handles. The nearest surfaces were 0.049988–0.050042 mm apart. When a controller ray or whole input source went away on the locker trips, 8 additional held observations had no visible action glove. These did not count toward the contact result. Each hand made three entries and exits and ended with the stack. The input, sound and night event tapes matched. There were 22 pairs with a changed pixel and 17 unchanged pairs.

Each row here is the first visible hold on that route, with triangle numbers in the stored index order:

| Route | Glove triangle | Mug triangle | Part | Surface | Gap in mm |
| --- | ---: | ---: | --- | --- | ---: |
| tilt-left | 1120 | 647 | middle | rim | 0.05 |
| tilt-right | 1120 | 653 | middle | rim | 0.04999 |
| left | 1120 | 647 | middle | rim | 0.05 |
| right | 1120 | 653 | middle | rim | 0.04999 |
| toss | 1120 | 647 | middle | rim | 0.05 |
| low | 1120 | 647 | middle | rim | 0.05 |
| high | 1120 | 647 | middle | rim | 0.05 |

## Letting go

MEASURED: the [release check](../../tools/lib/rim-check.mjs) compared the last hold to the first free step in tracked grip coordinates, removing the player's swing. The largest glove-root motion on that step was 0 mm and 0 degrees. The largest skinned vertex motion was 0.001423 mm. The first 12 rendered object transforms on each release followed the actual launch vector, one gravity update per body step, with at most 0.0018747 mm of position error. None of those 60 samples crossed the glove. The original and new recordings agree on the object positions at all 237 airborne observations and at the first break.

| Test | Release step | First broken step | Airborne steps | Crash registered |
| --- | ---: | ---: | ---: | ---: |
| Left drop | 501 | 530 | 29 | 9 s |
| Right drop | 501 | 530 | 29 | 9 s |
| Throw followed by locker entry | 491 | 540 | 49 | 9 s |
| Low throw in pursuit | 4091 | 4140 | 49 | 69 s |
| High throw in pursuit | 4091 | 4172 | 81 | 69.75 s |

The two still drops began with a 2.725 mm fall. No extra horizontal step. For a swing, the check starts at the live grip on the release step, not the hand position one step earlier. The later locker trigger, tracking gaps and kept poses are part of the comparison.

### Return to the normal hand pose

MEASURED in an [offline reconstruction](../../tools/lib/rim-poses.mjs): on each run the last held pose and first 12 released poses matched the captured vertices exactly after rounding each coordinate to the nearest micrometre. The replay followed the hand for 42 steps from release, including 30 later steps without a captured vertex comparison. It compared the glove with a second glove given the same inputs but no mug. That matters when the player squeezes again at the locker. A return means that the largest vertex difference fell to 0.005 mm or less and stayed there for the rest of the replay.

| Route | Initial difference in mm | Largest single step in mm | Return, counting release as 1 | Game step |
| --- | ---: | ---: | ---: | ---: |
| tilt-left | 283.9471 | 20.5277 | 35 | 535 |
| tilt-right | 264.95572 | 17.63379 | 35 | 535 |
| toss | 288.45427 | 36.91563 | 28 | 518 |
| low | 288.45427 | 36.91563 | 28 | 4118 |
| high | 288.45427 | 22.25467 | 30 | 4120 |

On the two fixed wrists, the remaining difference never increased beyond the comparison tolerance. During the swings the player moved and squeezed again. The largest single step, 36.91563 mm, came when that second squeeze ended on the toss and low routes, not on the mug release. The table measures the farthest-moving vertex relative to the grip, not a shift of the tracked controller. The hand settled on all five runs. This check does not measure comfort or whether a person would notice the later change. Return record: 834bd24dbc52d4dabd7ed774b41c1cd1db470c27dc33aaedaa2aa1886e24ae68.

## What the Listener heard

MEASURED: every release produced one landing and one thrown noise. Both [pursuit throws](lead-1072-office-mugs.md#what-the-listener-heard) left the hand at movement step 4091 and hit the same floor tile. The higher arc kept the stack airborne for 81 steps rather than 49. It changed when the Listener heard the crash, not when the guard let go.

- Low arc: the Listener went for the crash at 69 s, heard the locker at 69.75 s and caught the guard inside it at 70.5 s.
- High arc: the loud crash and the quieter locker reached the same game update at 69.75 s. The Listener followed the crash, searched at 71.25 s and resumed patrol at 81.25 s.

The guard was still hidden when the high-arc recording stopped at 82 s. This was not a dawn win. These are the Listener stand-in's decisions from game events, not a listening test.

## Reproduction record

[Grip and release commands](../../FLOWS.md#replay-the-grip-comparison). The left column is a local folder stem, not a shipped file. Each hash is for the compressed original or candidate capture, with the picture buffers checked separately.

| Visit | Original SHA-256 | New SHA-256 |
| --- | --- | --- |
| tilt455/tilt-left | a407ac1497181550da6a7168434e6a008a9f7647fad6898bd488a3e9f6eae435 | da2a7871b3456dbe60561c0b2cc4b01443fc26d501d9c0be57537b820ebc3a9a |
| tilt455/tilt-right | 5d483abbd2af06402ce61fde435c1d32cf6abb0a01f84e307442aa3de3b5f845 | c69ade17371a99904151543d939365d0805736714f1cdaa52b5c6d41f0fae18a |
| carry455/carry-left | cfd69ffd0ee4bce0b85dc8d665b0c5e431710172fe4b21d316b9d8e0d3063e20 | ad780fce893804cd0b18bb4a12a4619cb61c9966e116853460998c084df9713a |
| carry455/carry-right | 90fbab6970794cb8175cf77f29c0a5e3e92a339608c4acfee5ca49881e71d41e | e487ce98d7518819862db6ad14f539d56c6a5458aa2d76985f5854f59713a34e |
| toss455/toss-left | d249b3fc5bb63567be3ad1ac869500d691ca3df076be039d84d16c3995f06bb3 | 11d6f39d7ca7b3c434907dc629e3eee06644fbc2db1dad081644008ad1512572 |
| arc455Low/low | abceff31a81b3f796a68ba44cb7f9b1b8f3be0cf833c8b72b07b2fb25ee9f22f | 9c5a46e818c41a617f36909089341fc4584e78d93971041c2060f95c27987ea0 |
| arc455High/high | 84860b4a56955f62b1a27c3c0c05bc88e9b10163375c56523450b0f63a247600 | cbabc2a4246ce772ca9e2b4c0e50bb35f9bfa5b5e703e2cc6f19883594bf6276 |

- MEASURED: game 9e66da0cf1b5fa1e9407ccdf0039286593749f28, tree e167af8f19cc4e44f7ecf28c0cd1fb2f87292ab1, parent d2cf30e323b77d16a139e8bdf59791c4dc8fcc50. Original game 89c523203152dbb042401def3fbed9366f995a5b. VR hand delivery A, patch 7b344c6b17b18061692fdf822e41568dc82569a55d7cdafced0d068800337fc9, accepted file hashes ab27d69c0a264f76261401033a1806f72ef79c6bcb4c05b1a259c37b0b6b41cc. Hand code blob adb425619acb49422a659a3b0076b03b2dbbaffc, hand settings blob 3fc04e5a526ea0c374eb9c2544ea214121798dbd. Only the action glove changes. No new prop asset. The whole mug model remains 72b6ddb857d9f4d6cd75a9d9e390ec61ce481e55c60cd24ef2b1785c5e4434e3.
- MEASURED: 23/23 approved pictures, gate, ownership test, all 18 VR board checks, desktop smoke and standard browser client. Inspected the desktop night image, SHA-256 a96891bb8322c1424787ab283d287553eb043a5c051d338d8559b83161688de7. On the isolated commit, five sampled Film frames matched in reverse order and on a fresh page. The rows matched 16 previous checks. No new full movie. Frame hashes: 0: 8d2d679286eddc0c, 45: 8cd2bfe6ba7f0bf6, 123: 81d21b5a14ed4a24, 240: db2257d64ee3976e, 359: 4ca2247e431a0520.
- MEASURED: 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver), IWER 2.9.2. Game bundle 27d5c136581056b0e9c2594a1d4a086d4d3933bf2534559740908cbc751659a5, entry 5ce653f60f550fca22209f0d362c931998f517b3143c4354fe4b081aa1c79932. 854 recorded requests, 1,000 observations, 921 night updates and 39 stereo pairs. Dry contact d73a6dd2dde9c371d64e4c0cb5e1eaf7fb06e613c1f3639550a69b687d9bb3b8, seven-visit result e3422d4e9380b21412b5964195520f418e0925141dc1f4c17437ef765bdc03a3, release receipt 889cec9a2f24e88297a2f170048614bf3a43e64771ced2704df487c3d89f6849, pictures af40222bb9aeec50fe19b74becb6d53cf24e8ce0eeb4bc959e631eb73b910345, installed record ded2473d5d265ac69fc9a61714eae9bb6158801d8176a1a6d04dd1361c8833e0.
- UNKNOWN: physical controller alignment and feel, movement between sampled positions, other wrist paths, actual Quest frame rate, comfort and the final look. A grip on one object says nothing about the other jars. The green posts and simple locker pull remain rough. The flashlight can still wash out the ceramic. No change to provisional darkness 3.

The first two offline checks stopped before measuring the pose. The small trial checkout lacked night-xr-inputs.json and then wrist-tap.json. The corrected reader uses the unchanged fixtures in the project root and only reads the two proposed XR files from the trial. The same patch then passed the dry check and the repeat. Neither missing fixture was a failed playthrough.

## Next playable step

R598. Check the separate broken mugs on the floor before installing them. Verify the source, every placement, the load path and all eight unchanged jar breaks. Match the old landing, noise and hunt on both throws and keep both whole grips. Show the first impact and the view after stepping back out of the locker.

Keep the two views separate. The [outside flight](lead-1072-office-mugs.md#carrying-and-letting-go) in flight454/flight-right follows the right-hand throw through steps 603 and 604, the last whole and first broken frames. The left-hand throw in toss455/toss-left faces the locker at the break, then shows the floor at step 728 after the guard comes out. Use the [flight route](../../tools/lib/office-flight.mjs) for the first view, not a substitute frame from hiding. Check that the [broken copy lookup](../../src/game/things.js#L472) returns the new shape and that the floor receives it [instead of the fallback patch](../../src/game/things.js#L525). The map still uses the shatter sound and behaviour.

MEASURED: Play 305 corrected the two outdated comments about the jar shards and the order of the models. Forward and reverse checks passed. All non-comment lines matched. Use the corrected source in r598-notes455, blob 2eed5de894b772931c95d5eba263371249caa8d0, SHA-256 4e29f41b995b31011c87464f83caaad08e6b2951201011f1e375349ea7e0c16c. The original trial export is still in r598-incoming455.

STATED by Room builder B: the fresh export with the corrected comments matched the first trial's prop list and all 37 models byte for byte. MEASURED here: the report contains the hashes of the corrected source, the prop list, the whole mugs and the new debris checked locally. Report SHA-256 232b24b8e2d00ca119c060ec4572a990cc89059bfe476468d0a89047364c58a9.

The staged model has 1,008 vertices, 504 triangles and a maximum horizontal radius of 231.295 mm. The base starts at 0 mm. The separate rim, the main bars of the three handles and four flat pieces start 0.5 mm above the plane. This is a file measurement, not a landing check. Look for a visible gap or clipping in the game. The older comparison in [office-compare](../../tools/lib/office-compare.mjs#L141) deliberately expects the ninth jar break. Keep this control intact and check the new placement in a separate comparison.

STATED by Room builder B: two Blender 4.5.3 LTS exports from the Play 303 source matched. MEASURED here: the trial in r598-incoming455 has a new 36,552-byte model with 252 quads in the record. One placement moved from shatter_broken to mugs_broken: N31/broken. Removing that change restores the entire existing index. The game still uses the jar debris. No trial file is in this game commit.

- Before the comment fix: trial loose.py blob ffe09e0e1bd196597e38f51fa7092f14f2768a3d from b25abd19ac4cb250927b674bfa5dcd6d0b755808. SHA-256 0a10b7782850f21bc3fed9f63fcb7381b4a5a274eacbc5fe9c2e8317ce3857df.
- Trial props.json SHA-256 75eff8ca2f5666af71592c8ffe62a5759dd29d2d7fec75feb77939df4f542c99.
- Trial mugs_broken.glb SHA-256 4a603fc273cef1b46cf6a52d44560591cc453dd1a0f6bea09446c60df455f64c.
