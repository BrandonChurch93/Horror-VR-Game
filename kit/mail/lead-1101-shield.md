# The Armour hall shield

Dec 23, 11:43:57 AM MT · Job 483 · R636 · Status 393

MEASURED: At 40 cm the shield fell with one clang and drew the Listener. At 53.3 cm it stayed upright and the Listener kept patrolling. Both routes reached the sentry box. The pail had been standing in for the shield listed on the map. The guard can now see a long iron face against the wall and the wooden back on the floor after contact. This is a rough game prop, not a finished exhibit.

## The run

Seed 1, from the title through the Security office. Both routes stop at the wall to look, back out and start the same sprint. A single step toward or away from N17 changes the nearest separation. A later step cancels that difference before the guard reaches the sentry box. The guard runs the whole distance to cover, looks back, turns off the flashlight and hides. No teleport, staged enemy, forced camera or rule edit.

| What happened | Closer run | Wider run |
| --- | --- | --- |
| Nearest sampled distance to N17 | 0.40000 m | 0.53333 m |
| Inside the existing 0.45 m threshold | Yes | No |
| At 41 s | One knock, one clang, hunt | No knock, no clang, patrol |
| Sentry box | Entry starts at 43.5 s, hidden flag at 44.5 s, entry complete at 44.75 s | Same |
| At 46.5 s | Search starts | Patrol |
| At 47 s | Closest sampled pass, 1.05119 m from the guard | No hunt |
| At 56.5 s | Patrol resumes | Patrol continues |
| At the last observation, step 3510 | Hidden, no catch | Hidden, no catch |

MEASURED: at the knock the Listener was 20.516 m from the target on the hearing measure. Only the clang reached that far: 25 m versus 20 m for running. Both requests point to node 2705. By 42.75 s footsteps had updated the target to 2865. The clang started the hunt; footsteps led the Listener toward the sentry box. On the wider pass there was only the run request at 41 s. The Listener stayed on patrol.

The old and new models gave the same actions, sound requests, actor states and outcomes within each matching route. This replaces the wrong object, not the mechanic. The clang is a stand-in Web Audio cue, not an assessment of sound quality. The desktop audio counter incremented once on the hit and never on the miss. No new dropped voice slots on either candidate run. The accelerated first desktop control ended with 47 dropped slots during the last wait. The paced control completed with zero. The old miss had 13 during an earlier wait, with no further increase during the sprint or hiding. No exports, generated audio or paid calls.

## What the guard sees

- [1244 · Same approach, pail and shield](../../deliver/Horror%20VR%20Game%20-%201244%20-%20Pail%20and%20leaning%20shield%20at%20the%20Armour%20hall%20door%20in%20emulated%20VR%20-%201280x1400.jpg). The leading point rests on the floor. The upper edge leans back to the wall.
- [1245 · Both lanes after the turn](../../deliver/Horror%20VR%20Game%20-%201245%20-%20Running%20past%20the%20shield%20and%20knocking%20it%20down%20in%20emulated%20VR%20-%201280x2100.jpg). At step 2458 the guard passes within 40 cm. The next rows compare the same look back at step 2494. On the closer pass the shield lies face down, partly beyond the light.
- [1246 · Taking cover](../../deliver/Horror%20VR%20Game%20-%201246%20-%20Left%20grip%20at%20the%20sentry%20box%20and%20the%20Listener%20searching%20outside%20in%20emulated%20VR%20-%201280x2100.jpg). The left grip did not trigger at 199 mm and triggered once at 201 mm. At step 2805 only a dim piece of the Listener is apparent at the bottom of the opening. More of the stand-in appears to the left at step 2910. The pale grip is much easier to pick out than the creature.
- [1247 · T4 stereo view and doubled detail](../../deliver/Horror%20VR%20Game%20-%201247%20-%20Armour%20hall%20shield%20on%20the%20cloud%20GPU%20in%20emulated%20VR%20with%20a%20doubled%20detail%20-%201280x1400.jpg). A different moment, with the flashlight on. The lower row repeats actual pixels, not a second exposure.

Eight complete software stereo frames and one independent hardware frame. No brightening, composited creature or writing over an eye. The four full-size pictures were inspected before attachment. Record e0195db15be96734d89c2025eba25c19e7c6ee78c2a2903e24d3703fef057bd9. The earlier silent [Preview 06](lead-991-night.md#preview-06) remains the last finished preview. It has flashes from 13 to 14.5 s and does not show this change.

MEASURED: in the matching desktop frame at step 2805, the same two ear tips barely clear the lower edge, even though the desktop draws no VR exit grip. The grip alone cannot explain the problem. The shortest distance was sampled at 47 s, not at step 2805. They are different observations.

UNKNOWN: recognition on a real headset and how much of the silhouette is lost to the opening rather than to the lighting. Test these separately before changing the sentry box.

## Contact with the wall and floor

MEASURED from the [loaded geometry](../../tools/lib/shield-contact.mjs), not the rounded bounding box. The four drawn components contain 5,664 position entries and 2,832 triangles. The check applies each actual instance matrix, probes the north wall, skirting and floor of the Armour hall and cuts crossing triangles at each change of slope. The standing tip is at floor height and the smallest wall gap is 0.40093 mm. Fallen, four distinct contacts are within 0.000001 m of the floor, the top is 0.105673 m high and there is no intersection with the wall.

The built-in lean means the shared quarter turn and lift would leave the lowest point 0.9405 m above the floor. N17 alone now tips 2.305362 radians and lifts 0.030041 m when down. It switches between two fitted poses; this is not a rolling rigid-body animation. There is no new pickup or collision volume. The other clang copies and N16 keep their previous paths.

[Model recipe](../../pipeline/blender/loose.py), [record](../../data/props.json), [shield](../../public/props/shield.glb), [display](../../src/game/things.js). Blender 4.5.3 LTS as recorded in the recipe. Command: `blender --background --factory-startup --python pipeline/blender/room.py -- --loose 1`. Model 202,600 bytes, SHA-256 4b25297a055b82fd100805f0f6fb330daf15c35773854570564a53308a865e67. Only existing materials from [the asset ledger](../../ASSETS.md).

## Verification

MEASURED: previous game 46d67550277a7f33e9eecbebb8d0db305c8731e0, base 6318bd15d51f068a84cd1ce038a33d1cd3911dfc, Play and Night changes 370215425f9fbcef0213aff11104e0decefbf8f8, two-parent merge 6a0ad0c927c1725b3c53740dfbc6bdd35db3e224, tree 87f8f95f47a29ac8f87049c7e9503471b03467dc. Build package 616ad9f76bb15e29f804f71509da652981449523e778e6286c487aeeb061701b has 134 files versus 133 before. All 131 unchanged entries matched in full. The other entries are the new model, updated script and its reference in the index. Script SHA-256 bc74fcbf5277bbd2ac5715db67437c26332da6be796fbeba1476f56a0e6613fb. The installed package matched the tested one. No deployment.

[Replay instructions](../../FLOWS.md#replay-the-armour-hall-shield). Each VR replay checked 121 input packets, 234 night callbacks and 16 stereo samples. Each desktop run checked 21 states and 234 callbacks. The desktop harness sent actual keys for the sidestep, the first 27 lateral steps, both flashlight presses and the entry. The office walk, head turns and remaining sprint use recorded movement inputs. Pairs compare like with like, not desktop pixels with VR or hardware with software. Pair and contact digest 490fd0e362ba8b476969cc31ceae903343866c3e0e1113d8edb68184142b07ea.

| Pass | Input | Prior recording SHA-256 | New recording SHA-256 |
| --- | --- | --- | --- |
| knock | xr | 26e492f1bda8077567daf1f2a2ef29f3109253e1bd177dd87d0aca5d31527e06 | 5a9710af2ce14b7d51fa17389ab489290ce31a0a4b3ca601d7f15091bc331819 |
| knock | desk | 20fba60c3fcb9234f3851ca08799bce03b0349885d32f0bb44c0edf0cd43f7a9 | 4970a7b2c172f609d8d3aed4ed06bb471f1e64c36f0d8f2e702ff2be1a83d705 |
| miss | xr | e07c4f8a592ede9e4c4d78001932c363e124fc485d075a4448941fee7e83bbb0 | 5c99da2eafdc204d54090fabfadf1269c1d5df2c0ae9e74462c90e0b7190bb4b |
| miss | desk | 8dd1b7d1a799c72aeeb1b2c0b6e8a518deda08868f4c47f076c16e896ed840e9 | bca6010ee484f00e5386ea7a891ec536aec07b371d52e49b4c635938e90bcba3 |

The first seven-degree stick test lost the small axis in the dead zone. At ten degrees both axes registered. This changed the test turn only. The first temporary index refused the new model until the add flag was set. No live file was changed by that failed check.

The gate, 18 XR board checks, 339 hand checks, five Film samples forward, reversed and in a fresh page, keyboard smoke test and compiled loopback office check passed. Each simulated play style ran 1,500 nights. Win rates were 4.7% for careless play, 54.7% for average play and 71.2% for careful play. All 600 comparisons to the frozen simulation matched. These are scripted results, not human win rates.

## Cloud frame

MEASURED: [private probe](../../tools/cloud/shield_probe.py) and [result reader](../../tools/cloud/shield_result.py), one Tesla T4, WebGL2 via ANGLE Vulkan, Chromium 140.0.7339.16. App ap-0oCbRPwYEXkR7dcpAQzvSM, call fc-01MAJ2EW65Y8PG4RE8HD0Y82JV, result checked and app stopped. Volume horror-vr-n17-483:

- /6a0ad0c927c1725b3c53740dfbc6bdd35db3e224/receipt.json · 24bb88803bc51ed4d82527684c8d0574175d7cd06e743d189a0bfa81d434c9d4
- /6a0ad0c927c1725b3c53740dfbc6bdd35db3e224/shield.png · d369313c6342af9a4db2843cb6ae6d37913c42837cf84f53050c71823e68fca2

RGB digest 0843df35f68c3712e3722049b6c110e7eaa81c45f515fbe5dc1e5a292bfa8f5b. At simulation step 1313 the last night callback was 21.75 s. The page had 45 input packets, 88 night callbacks, two 640 × 640 eyes, no reported page or WebGL errors and no context loss. This does not measure headset performance, 4K throughput or a full film render. Keep [cloud-only recording](../addenda/03-cloud-only.md) and the existing software control.

## Next playable step

R637: check what the guard can see through the H11 sentry box as the Listener follows the clang. Replay the same sprint from the office, left pull and search with natural head turns and a modest lean. Check the closest pass at 47 s and samples on either side. Compare both unaltered eyes against diagnostic draws without the creature, the opening mask, the grip or the lettering, one change at a time. Use the desktop frame at step 2805 as a separate view without a VR grip. Separate obstruction from lighting. Test a fresh exit during the search and another after patrol resumes. Keep the player in control and record any catch. Do not move or light the enemy for the picture, adjust hearing or reopen the H12 tent work.

Keep [the Quest link check](lead-1035-window.md#quest-playtest) in the main chat. No new publication, freeze, quality round or score. The guard can reach cover. Seeing the Listener clearly from there is still open.
