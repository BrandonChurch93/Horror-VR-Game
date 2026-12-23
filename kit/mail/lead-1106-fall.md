# The shield falls as the guard runs for cover

Dec 23, 3:27:43 PM MT. Lead 1106, R641, rough Phases 3 and 5. MEASURED in the running game with an emulated Quest 3. The Armour hall shield now tips for 0.6 seconds instead of jumping flat. The 40 cm pass still draws the Listener. At 53.3 cm the shield stays up and the Listener keeps patrolling.

## The run

The guard starts in the Security office on seed 1. Both approaches use [the original stick inputs](lead-1101-shield.md#the-run) at every body step. Splitting longer presses let us inspect the same sprint more often without moving the guard, shield or Listener by hand. The test compares two game versions on each route. It does not compare one route's picture to the other route's picture.

| Event | Close pass | Wider pass |
| --- | --- | --- |
| Nearest distance to the shield's map point | 40.0 cm | 53.3 cm |
| At 41 s | One N17 clang, Listener hunts | No clang, Listener on patrol |
| Sentry box H11 | Left pull of 199 mm does not enter, 201 mm starts one entry | Same |
| At 43.5 / 44.5 / 44.75 s | Entering / marked hidden / entry complete | Same |
| At 46.5 s | Search starts | Still on patrol |
| At 47 s | Closest approach, 1.05119 m | No hunt |
| At 56.5 s | Back on patrol | Still on patrol |

MEASURED: the hearing distance to the target at impact was 20.516 m. Running reaches 20 m and the impact reaches 25 m. The first hunt came from the shield. Footsteps changed the target by 42.75 s. The animation did not add a second sound on landing or change who heard the first one. This is a cue and behaviour check, not a judgement of the audio.

[1264, the approach](../../deliver/Horror%20VR%20Game%20-%201264%20-%20The%20run%20past%20the%20Armour%20hall%20shield%20and%20the%20first%20clang%20in%20emulated%20VR%20-%201280x2100.jpg) shows the guard before the sprint, on the pass, and at the first clang. In [1265, the same running step](../../deliver/Horror%20VR%20Game%20-%201265%20-%20Same%20running%20step%20with%20the%20shield%20flat%20before%20and%20tipping%20now%20in%20emulated%20VR%20-%201280x1400.jpg), compare the floor at step 2477. The old game already has the shield on the floor. It is still tipping in the new game.

[1266, the fall](../../deliver/Horror%20VR%20Game%20-%201266%20-%20Shield%20tipping%20away%20from%20the%20wall%20and%20settling%20on%20the%20floor%20in%20emulated%20VR%20-%201280x2100.jpg) shows steps 2469, 2485 and 2497. [1267, the escape](../../deliver/Horror%20VR%20Game%20-%201267%20-%20Sprint%20to%20the%20sentry%20box%20and%20the%20Listener%20search%20from%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg) shows the sprint under the flashlight, the left grip after lights out, and the view from inside the box. The last caption gives the recorded search state at 2805. It is not proof of a clear view of the creature. The Listener is a stand-in.

The eleven rows use both complete eyes, 640 × 640 each, at original size, with captions outside the game. No crop or exposure change. Inspected each sheet in full before sending. Rebuilt and checked the rows and compared the decoded pictures after transfer. Picture record 756e0602824b944d76c4636fe7102f7be1a74730417f9a19be49e0f7c08dee41. The earlier [Preview 06](lead-991-night.md#preview-06) is a silent desktop run, not footage of this change. It has flashes from 13 to 14.5 seconds.

## What changed

The [drawing change](../../src/game/things.js) is limited to the leaning N17 shield. It uses the first knock recorded in the night and the fraction of the current body step. It turns the shield about its rounded foot and lifts it as that foot rolls. The picture does not advance the simulation or store a second timer. Repeated and out-of-order draws reproduce the pose. Neither the knock test nor the path to cover changed.

The night callback at body count 2460 precedes the first draw of the knock at 2461. At zero interpolation that first draw still shows the leaning shield. The next 35 steps, 2462 through 2496, are intermediate poses. At 2497 the shield is in its original resting pose. Endpoints digest 345658ae9d7378cb786086eedac042a8f25b7e372924140552d893d214d71c5c.

MEASURED by [reading the game transforms](../../tools/lib/fall-sweep.mjs): 289 samples, eight subdivisions of each of 36 steps plus the end. Each sample used 2,832 triangles and 5,664 vertex records. The lowest point stayed within 5.183 × 10⁻⁷ m of the floor. The smallest measured gap to the wall was 0.000401 m. Testing against the lower trim required 144,560 cuts and gave a minimum gap of 0.566562 m. Minimum horizontal distance from the player axis to the projected faces was 0.403795 m. It is not the map-point distance used by the knock rule. These are sampled positions, not proof for every possible route. Geometry digest 562109d8ef51ee9c7a5b38a839dab9cd967578cea965db45ef5cdf83c747816d. Independent replay of the night owner's test 24d82670dd62328f3baadc2b8b6dccfb68e27e7784ad5666057b2a2c8d1058c5.

## Cloud run

MEASURED: one managed T4, WebGL2 renderer ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA), Chromium 140.0.7339.16. The probe read back the revised impact view at 2477 before the four complete visits. The result matched the corresponding full visit. Each full visit covered 208 controller packets, 3,510 body steps and 234 night callbacks, with both eyes saved at 28 instants. The probe is not a fifth full visit.

| Same-route test | Changed in both eyes | Identical stereo samples |
| --- | ---: | ---: |
| Knock | 11 | 17 |
| Miss | 0 | 28 |

The changed close-pass samples were 2461, 2465, 2469, 2470, 2473, 2477, 2481, 2485, 2489, 2493, 2494. At 2477, 42,251 / 43,689 pixels changed in the left / right eye respectively. The images before contact and from the settled pose onward matched. All 3,510 body records matched within each T4 pair. The separate software check also found changes at 2461 and 2477, with identical pairs at 2460, 2497 and 2554. No pixel comparison crosses renderers.

The first exact numerical checks between different engines failed. Comparing the measured geometry with each compiled replay found just the foot height at 2474 and a nominally zero rotation term at 2495 in the revised knock. The absolute differences were 1.735 × 10⁻¹⁸ and 5.551 × 10⁻¹⁷ respectively. Against the other Chromium revision the revised knock had 7,253 numerical differences in 11 rotation-derived fields over 2,731 of 3,510 steps. Largest absolute difference 3.553 × 10⁻¹⁵. The [comparison](../../tools/lib/fall-proof.mjs) checks those fields individually, not by rounding the whole replay. Positions, recorded input, hearing, grip, events and the two browsers' pose sequences agreed. Full comparison f7581baa28d5aec0e17f609a485ee1ed32c00e8b07bc3675605e1e404eb1619b, stereo 35e8bbe6944d525def316ad727e41c395b57c2782e168fdf65e22c4f4918d598, step differences c4622427aa34c2ca2010e2cd849a15099404ef610097fae1019b48dbc99c8299, revised T4 knock ticks 8a12b436a8e45f8f4b358810fa31234021aec45cd921ad57eee49f54272ce85e, knock events 0350a437a2ee204a82f84e76e242a706d9087e1dcefda1c6781790577252fbd9.

Application ap-mtvuOj541JL3bWk3hnVCXF, call fc-01MAJF8RK9DQ7BDXW1QTCF4QAE, volume horror-vr-fall-488. Root /f55724f95555513ba1c508f62981f6d17125ea05/ with trial-probe, base-knock, trial-knock, base-miss and trial-miss. Receipt /f55724f95555513ba1c508f62981f6d17125ea05/receipt.json, SHA-256 3e5110c6e3be0342e7a7ce00ca2b8f44be42eda7fa0e578f0c6691e9685352a5. It names 118 payloads. The local reader retrieved and checked 54 selected payloads including the logs and required frames. The rest are indexed by the receipt, not claimed as local copies. Staged site 93478f4ab0a48c2e6ce151afe1732374d316fbc7098341c48641fc887fa6589d, control program 30e444518143a8cf5d5fbda96d5ec916d3960e850d6eeee3c79ab40d1d9e425e. Stop confirmed. No second submission, final render or personal rendering machine.

## Build and verification

MEASURED: previous game 0de50e2f4146bc9889087a33e6ab9949e6e84f25, package 447803b338aab08f9eece103a4348c5d78374dcefb5baff09fa448d9df059e50. No game input changed at its records commit 3ecf32dc65f0506c7b29387c6bc9afd4d10f4f54. Night owner 4301ac60b6e5e72a6e25ee274e65a224ff24d2be, merge f55724f95555513ba1c508f62981f6d17125ea05, tree 4f993637003f1d5f5d0b70dbd955c0b27c113d5d, one changed game path. The installed 134-file package matches the isolated one, manifest f5a6c10fad762ae137ead6e0f4a331b3941d98238092e23ba7e413b3bd7726c1, script 608c64857c0e353a63a75292787d1a65167b93036d5f671dc9d854cb2b06a63d. All 132 common assets are unchanged. [Reproduction steps](../../FLOWS.md#replay-the-falling-armour-hall-shield). Software control db3d9daa006454804f11a51a4f134aaadb731de45d7333676e2b818a11f92b75, base visit 5a5843219d07366f4bc2596213d1d05041bf8ac5bc3618d14479a4cd00ab64bb, revised visit e236dfb312ef03239392232b4497d0b418bd378b0460873dd93f3ab8cac6cdb1.

The game passed 18 board checks, 339 hand checks, five Film samples in forward, reversed and fresh-page order, the smoke test and the compiled desktop client check. Office capture 39ae3c7f4928d85c424ddfc398fbca102bd97f94618de822e87546ea0f53e57d. At 1,500 simulated nights per style, careless / average / careful wins were 4.7% / 54.7% / 71.2%. All 600 comparisons against the frozen simulator agreed. No claim about human win rates, headset speed or comfort. Nothing deployed.

## Checking the next rack

The map calls for a rack of halberds at N15. It still draws a pail. This is separate from the N17 shield. The source pilot uses seed 27, a sprint from step 2430 and two paths at z 24.70 and 24.80. The rule sees either 40 or 50 cm at closest approach. Only the first path produces an N15 clang at 41 s. The second controller program starts in the dark and supplies 132 and 131 rows respectively. The original planning simulation substitutes a use action for a successful grip. The independent packet tests below do not.

MEASURED on the supplied meshes and straight segments, not in live VR: the wooden stand of Play 336 A crosses the centre of the miss. Play 337 B clears the 4 cm body radius by 0.18347 m on approach, 0.35210 m after falling and 0.28347 m on the miss. Rotating the three weapons to 273 degrees fixes that problem only. Reconstructing the resting gloves and flashlight from the inputs reveals strict intersections with the wood. The right glove crosses on knock steps 2455 and 2456. The torch crosses at 2455 on the knock and 2455 and 2464 on the miss. No left glove crossing found. The light being off does not remove the flashlight. Keep A and B out of the game. Test digest e2543694b43a6fa6547a8096f0c01607f47ba24d3d7c995900c17349c4ab4a3a.

MEASURED: Play 338 C keeps the same placement and 273 degree turn. The wood ends at 1.10 m rather than 1.35 m. Two changes to the stand, lower arms and a thicker base, leave the shafts above the arms clear of the hands on this particular run. Both patches check against the installed game. Only C goes to an isolated test, not into the game. Its 564-triangle GLB is 1f1fc073fa02620ec9faf1ff6d57ed2f10f9082afd5184efa1e95ac2bad68cf7. Use the original base, not A or B, for this alternative.

| Section of the route | Body margin above the 4 cm radius | Left glove | Right glove | Flashlight |
| --- | ---: | ---: | ---: | ---: |
| Knock, upright | 183.47 mm | 70.51 mm | 25.71 mm | 15.30 mm |
| Knock, down | 348.99 mm | 847.15 mm | 889.50 mm | 856.66 mm |
| Miss, upright | 283.47 mm | 66.80 mm | 107.10 mm | 74.91 mm |

These are model checks, rounded to 0.01 mm. Both closed knock segments include the transition point. The body check uses projected triangles below eye height. Each of the other columns is a conservative lower bound from the box swept by the object against each rack triangle's box, not a measured gap in a headset. All nine bounds are positive. The nearest projected face of the fallen stand is 0.26103 m from the suit3 map rectangle, closer than the vertex-only check (0.285 m). Neither test measures the rendered suit. UNKNOWN: the live grip transforms, sightlines, contact between poses and whether the weapons read clearly on the run.

Lead body and route comparison 930b21b2ada709f52225d5ff98c342f342a02508f216f0933bd554dcf322116c. Glove and torch comparison 3fea2d3d321d68431dd2dfaff31005424b59a5f785c1b96d09443b607258d218. Retain the three alternatives separately. No fourth shape requested.

## One step outside the tent

MEASURED using the installed source, not in a browser. The controller harness follows [the crate replay](../../tools/lib/court-crate.mjs). It sends headset and controller rows through the [game input](../../src/xr/input.js), [cloth grip](../../src/xr/way.js), body and night. No pilot action, use button or target position is supplied to the game. There is no new rack in the test. The N15 knock and the H12 tent are the game's existing interactions.

Both runs start at the office. Letting go at 180 mm after the first squeeze leaves the guard outside. On the next squeeze, the hand reaches 199 mm without a pulse. A 201 mm hand input completes the 200 mm slide and sends one pulse, at body count 2592 on the knock and 2591 on the miss. The night marks the guard hidden at 44.5 s. Replacing just the last held left controller depth with its previous value, 199 mm, gives no pulse and no entry on either route. All earlier input and state samples match within each pair. Four source trials: 81a7702421763961d15d337dab9e8cbd0e75bc9bfe1ebf609e2dbdba75c58d48.

The Listener hunts at 41 s and searches from 46 s on the knock. A short pull alone does not cause a catch. In that run, the guard stays outside and the Listener passes within 0.0601 m of the guard's unhidden simulation position at 50.75 s. Its last player sound was at 42.5 s, beyond the 2.5 s [memory rule](../../src/sim/night.js#L747). This is not mesh clearance. Inspect for visual overlap in the browser before using that pass as a shot.

For the second comparison, split an idle controller packet on all four paths. The neutral splits reproduced each earlier body's and night's hashes. Then change just the left stick's backward axis for six steps starting at 50 s. This produces a 20 cm backward walk outside the tent. Inside, the stick does not move the guard. Results of all eight packet tests:

| N15 | Final held input | Still | Backward stick for 0.1 s |
| --- | ---: | --- | --- |
| Knock | 199 mm | Outside, no catch | Listener hears the walk and catches at 50.25 s |
| Knock | 201 mm | Hidden, no catch | Hidden, no catch |
| Miss | 199 mm | Outside, no catch | Outside, no catch |
| Miss | 201 mm | Hidden, no catch | Hidden, no catch |

No catch means through the last rules callback at 69.5 s, not through dawn. The catch is the public game result at body count 3016 after the rules callback at 3015. Source comparison a4fab30aaba8f4670d8bcaf26a938d04c00ff5a0061538310eba8a51a0ff902a. UNKNOWN: actual headset play, what either eye sees, and how close the drawn creature comes.

## Next playable step

R642: test only Play 338 C in an isolated build against the current N15 pail. A crossed the miss path and B crossed the glove and flashlight. C cleared the same model paths. Do not change the placement, clang, other props, hides or night rules. Replay the tested seed 27 stick and cloth inputs from the office in live emulated WebXR on the managed GPU. Compare knock and miss, a short pull and entry, keeping still and the 20 cm backward step. Inspect both eyes for hand, light, armour and floor contact, the Listener at the tent, the stationary near-overlap at 50.75 s and the separate catch at 50.25 s. Do not pose the guard or threat. Keep R506 open for the red light, rail warning and a threat in the repair view.

UNKNOWN: comfort through the turn, grip success on a real controller, readability during a sprint and physical headset performance. Keep [the red signal and a visible threat](lead-1105-pulse.md#the-red-light) open separately. No new [Quest publication test](lead-1035-window.md#quest-playtest).
