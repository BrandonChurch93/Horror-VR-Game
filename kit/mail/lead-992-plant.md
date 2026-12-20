# Fixing the Plant room breaker and hiding between the boilers

Dec 20, 2026 · Lead 992 · Rough Phase 5 · [R482](../REQUESTS.md#L977)

MEASURED: in one uninterrupted emulated Quest 3 visit, the guard ran from the office, lifted the breaker and got into the gap between the boilers. The tablet cleared and the flashlight went out in cover. The Listener was on patrol, not chasing. The night was still running at the end of the check.

## What the pictures show

Each row shows both eyes at their recorded size. Times are game rules time since the start of Night 1. They are not browser timings or the clock printed on the tablet.

| Picture | What to look for | Seconds |
| --- | --- | --- |
| [869 · The warning](../../deliver/Horror%20VR%20Game%20-%20869%20-%20Past%20the%20mammoth%20to%20the%20Plant%20room%20breaker%20in%20emulated%20VR%20-%201280x2100.jpg) | The mammoth, Camera 1 with “Broken: Breaker (Plant room)”, then the red cabinet across the room. Camera 1 still looks into the Lobby. | 6, 27.5, 38.25 |
| [870 · The left glove](../../deliver/Horror%20VR%20Game%20-%20870%20-%20Holding%20the%20breaker%20still%20and%20lifting%20it%20with%20the%20left%20glove%20in%20emulated%20VR%20-%201280x2100.jpg) | The exposed handle is down. A stationary squeeze leaves the countdown at 2.8 s. With the hand lifting the lever it reads 1.5 s. | 39.75, 42.75, 44.5 |
| [871 · Power back on](../../deliver/Horror%20VR%20Game%20-%20871%20-%20Power%20restored%20and%20the%20alert%20cleared%20from%20the%20tablet%20in%20emulated%20VR%20-%201280x1400.jpg) | Green light, lever up, no repair prompt. The tablet now says “Nothing broken right now.” | 46.5, 47 |
| [872 · The gap](../../deliver/Horror%20VR%20Game%20-%20872%20-%20Sliding%20into%20the%20gap%20between%20the%20boilers%20in%20emulated%20VR%20-%201280x2100.jpg) | The temporary panel and green posts, the glove one millimetre short of the stop, then the view back toward the doorway and lamp. The exit instruction is below the opening. | 50.25, 50.5, 52.75 |

MEASURED: all eleven source pairs and the four whole JPGs were inspected at full size. The sheets were also checked at 390 px. The original two-eye images have no exposure change. The attached copies and the checked JPGs decode to the same pixels. The sheets are for checking play, not final game art or a new film edit.

## Why the route matters

MEASURED in the [route model](../../tools/lib/plant-xr-steps.mjs) on seed 32: the first fault depends on where the guard is. Reaching the Plant room before the alarm gives J4, the Storage valve. Waiting in the office gives the breaker but the Listener catches the guard in the Great Hall at 38.25 s on that route. These are model outcomes, not two more headset visits.

MEASURED in the game: the guard started with the right trigger, ran through the Lobby and Great Hall, and raised the tablet in the Service corridor. At 27 s the breaker tripped. The Listener woke at 31.25 s. At 39.5 s the guard reached the lever. The two legs covered 77.6 m to the cabinet and 6.4 m from there to the hiding place using the sticks. The separate motion into cover was not counted as running. No teleport, position override, forced break or planted creature.

## What moves the lever

MEASURED: the only moving part for J1 in the [Plant room](../../data/rooms/plant.json#L80) is the lever. The running game calls it `breaker_lever@J1`. The hand used that part, not a second handle. Feet stayed planted. A three-second stationary squeeze earned just the first 0.25 s of work. The grip ended 40.026 mm below the rising handle, outside the 30 mm tolerance. The game still showed a red light.

Opening the glove did not erase that first quarter second. On the second grip, following the handle upward earned the remaining 2.75 s. The twelve credited rules readings were at 40 s and every quarter second from 43.5 through 46 s. The game recorded the fix at movement step 2,761, before the green picture at step 2,794. The tablet confirmed it at step 2,825.

MEASURED defect: the instruction in both eyes starts “Open the panel and throw the big lever back up”. There is no separate panel-opening action. The exposed lever is already reachable. The player needs to know to lift it with the free hand, especially after the countdown stops. This is a wording issue, not evidence that the lever cannot be moved.

## Asking for cover is not getting in

MEASURED: the [earlier H7 checks](lead-942-hands.md#which-tests-actually-entered-each-place) included slides in the input and rules modules. The earlier headset check tested aim only. This time the left glove slid the edge in the compiled game after a continuous route from the desk. Feet remained still up to acceptance. The entrance uses a generic sliding edge, not a custom grip built into the boilers.

| Step after movement | Rules time | Observed result |
| ---: | ---: | --- |
| 3,021 | 50.25 s | H7 open and offered. No grip yet. |
| 3,045 | 50.5 s | Controller, grip and edge at 199 mm. No request. |
| 3,046 | 50.75 s | Controller and grip at 202 mm. Edge stopped at 200 mm. One request, still outside. |
| 3,060 | 50.75 s | Glove released. Last free step. |
| 3,061 | 51 s | The rules accepted the request. Entry began. |
| 3,136 | 52.25 s | The hide event named H7. The transition was not yet fully clear. |
| 3,166 | 52.75 s | Both views clear, flashlight off. The game offered the way out. |

The request itself records the step just before movement, 3,045. The new state is observed one step later. Those are the same request. The configured 1.2 s entry took five quarter-second decisions. The guard travelled 2.1 m into the gap. The game turned the view 180° behind a full fade without a turn input. The first hidden sample still had the flashlight on. The next two rules readings had it off.

UNKNOWN: the feel of the automatic turn, hand reach, readability in a physical Quest and frame rate. No exit attempt, pursuer at the opening, unassisted full night or hardware result follows from these pictures.

## Reproduction record

[Commands for saved evidence and a fresh visit](../../FLOWS.md#can-the-guard-restore-power-and-hide-between-the-boilers-in-vr). MEASURED: Chromium 159.0.8154.6, SwiftShader, Meta Quest 3 emulation via IWER 2.9.2, 640 × 640 per eye, muted. Both visits used the [same game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d) as [records 314](https://github.com/BrandonChurch93/Horror-VR-Game/commit/8dda49a9902677af570ca77fa150f9c8240e7dad). Each visit served 121 responses from 120 distinct files. Only the sight table loaded twice. All response hashes matched. No game, data or deployment change.

The first recorder stopped at the wall with “no room handle”. It compared the room file's bare part name against the instance name with its job suffix. This was a recorder error before the first squeeze, not a catch or missing lever. Its three approach pairs are picture 869. The corrected recorder started at the title and ran through cover without interruption. It saved the other eight pairs. The first 58 batches through step 2,378, including all 159 rules readings, matched after removing absolute clock origin and draw counts. No state was transferred.

The completed visit had 160 batches, 3,166 night movement steps and 212 rules readings. The [replay](../../tools/lib/plant-xr-replay.mjs) checked the recorded inputs against a fresh simulation, including the Listener's location and mode. The [failure tests](../../tools/lib/plant-xr-test.mjs) rejected 46 altered observations, including a false chase, a stationary repair, a hidden guard on the request step and a repeated eye. The unchanged records then passed again. The source visits and signed copies are local; the tools and inspected JPGs are in the repo.

| Item | ID or SHA-256 |
| --- | --- |
| Game tree | `de2d0d124f377889e7bf4cbf436533475ab5aa27` |
| Package manifest, 130 files | `f1b1775111d01fc4f5476daaee4d08978d259dac8189f6d2dbf808ce968c6986` |
| Served game script | `e10ca170e327df5cdeaeb3f96534cd82b963af5495f2ed0b92414cf19dca5e77` |
| IWER script | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Route model | `e9f6c287d1e202003e7552119dba88b3304b0419703f228625fa5415cbe6a52c` |
| Approach, plant374/visit.json.gz | `e280c49648864dfb36e654584145d7bba72d54c1873018e9ba48374e7f468ee9` |
| Full visit, lever374/visit.json.gz | `bcaf4b357813c50cd486d351df5ad04c3a35ba80c7041e8a45c241243d7f8ecf` |
| Shared approach rows | `2c64bbc38e4cc994f5a8bfd2d4896b1bfa9b03374c1ff25e2f0205968eb77aa0` |
| Shared rules readings | `efb8065ef8119e9e774cc91b5bd28416aceeba2bf0011a2ff7ff1c89798a6f82` |
| audit374.json | `a250e1944f9182cd3602b439778a5341f0f4895426abc21ef0821ce7ee802cc2` |
| Checks against altered evidence | `45f3a5ba33003f51cc6be69bffe24be067a30664a645002eea4057aaa352091c` |
| proof284/record.json | `49e0455c22f720b3010d04e072e9fcd8cf73066e0f1f0c9b09846d79879a0a07` |
| Post-share pixel check | `959bb8f397b7b5e450b39b652eb538444c84999741b97ec1b8c427e917765068` |

## Next check

[R483](../REQUESTS.md#L979): correct the VR breaker instruction. Test “Lift the lever with your left hand” when the light is on the right and the mirrored line when it is on the left. This is proposed copy, not what picture 870 shows. Keep the seconds remaining and the [no-button rule](../REQUESTS.md#L404). No panel-opening action, change to the lever or change to the rules.

- Night owner: keep the by-hand wording in [the game's prompt path](../../src/game/body.js#L139) and [one table of words](../../src/game/input.js#L100), not a second overlay. Preserve keyboard and other input prompts, other jobs and the map. Check the countdown before touching, when stalled, while lifting, on release and after repair.
- VR owner: verify the working hand for both flashlight assignments, including a change in Settings. Keep [the VR instructions](../../src/xr/HOW-TO-PLAY-IN-VR.md#L61) consistent with the accepted result. No controller remap.
- Lead: compare both eye views, work times, focus, power and tablet state against this record. Keep the pinned baseline and its original test intact. Verify a changed package separately before accepting a change. The placeholder entrance and a real-headset check are still open.

MEASURED in source: [wordsOf](../../src/game/input.js#L128) already selects one of two headset tables. [The game](../../src/game/game.js#L52) passes that table to the body independently of the by-hand flag. The [generic hand test](../../tools/things.mjs#L140) sets a flag but supplies no headset words. That source must not acquire a fictional left or right hand. The [headset test](../../tools/xrtest.mjs#L1128) currently compares a hand prompt to the map, as does the [old module check](../../tools/lib/fault-hand.mjs#L234) for J1. Test each changed hand against its exact expected sentence, not a loose match that also accepts the old instruction.
