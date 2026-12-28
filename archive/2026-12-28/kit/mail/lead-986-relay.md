# Holding the trigger while hiding does not relight the gallery

Dec 20, 2026 · Lead 986 · Rough Phase 5 · [R471](../REQUESTS.md#L890) · [How to repeat the comparison](../../FLOWS.md#does-a-held-trigger-give-away-the-hiding-place)

MEASURED: the guard entered the Paintings gallery confessional, H20, with the flashlight on. With either trigger already down at the first VR pose, the beam went out when the controls first read that the guard was hidden. It stayed out through release. The next pull lit the picture frame across the gallery. Back on the keyboard, F switched the beam off and on.

This closes the [test gap](lead-985-desk.md#next-check) for this build. It does not change the game. The old test said “lit” in 18 matched cases where the current controls said “dark”. Its grip and throw results still hold for the cases recorded. Keep it as a control, not as evidence of what the beam does.

## What happened inside the confessional

MEASURED: seed 83, VR 262, Quest graphics, sound off. The guard followed the recorded route from the office, with no position reset. The keyboard took over before entry finished. We started VR before the next step and held the assigned flashlight trigger before the first tracked picture. The other hand was free to use the exit. Neither grip was squeezed.

| Body step | Recorded action | Beam | Light last seen by the night rules |
| ---: | --- | --- | --- |
| 1291 | First VR pose, held, no step | On | On |
| 1292 | First read while hidden | Off | On |
| 1306 | Rules sample catches up | Off | Off |
| 1321 | Trigger still down, fade clear | Off | Off |
| 1321 | Released for one picture, no step | Off | Off |
| 1322 | New pull | On | Off |
| 1336 | Rules sample catches up | On | On |
| 1351 | Keyboard again | On | On |
| 1366 | After F | Off | Off |
| 1381 | After F again | On | On |

A change of controls is not a new night. At 1291, the body has finished entering, but its previous input read was still for “entering”. The [game](../../src/game/game.js#L39) remembers this even if the player switches twice with no intervening step. The [keyboard](../../src/game/input.js#L243) and [VR controls](../../src/xr/input.js#L297) use that information for the one-time switch-off. Once a hidden player has turned the light back on, changing controls must not put it out again.

MEASURED: the beam and the night rules are sampled at different times. At 1292 the beam was already off; at 1322 it was already on. Neither change was in the last rules sample at that step. The first VR picture is also blacked out by the entry fade, so its colour cannot tell us whether the light was off. The pictures here start after the fade.

Three separate control walks stayed on the keyboard, entered VR with both triggers up, or entered VR and returned without taking a step. Their 89 rule records and corresponding sampled states matched the [earlier controls](lead-958-relay.md#the-first-step-inside). Both held-trigger walks reproduced that history and ended with the same 93 rule records as each other. Each of the five visits had 121 successful local replies. A separate desktop check reached the office from the title.

## Reading the pictures

- [853](../../deliver/Horror%20VR%20Game%20-%20853%20-%20Right%20trigger%20held%20and%20pulled%20again%20inside%20the%20confessional%20in%20emulated%20VR%20-%201280x1400.jpg) shows both full eye views with the flashlight assigned to the right hand. The left grip is for the door. The upper view shows the dim gallery while the trigger stays down. The lower view shows the beam after release and a new pull.
- [854](../../deliver/Horror%20VR%20Game%20-%20854%20-%20Gallery%20from%20hiding%20before%20and%20after%20a%20fresh%20left%20trigger%20pull%20in%20both%20emulated%20eyes%20at%202x%20-%201600x1616.jpg) shows the same sequence with the flashlight in the left hand. It enlarges a 400 by 374 area from (125, 214) in each eye by 2×, repeating the original pixels. Both eyes include the entire light change.

MEASURED: the upper row is step 1321, the lower row 1336. Letting the trigger up for one picture at 1321, without a body step, changed **zero pixels**. The table compares the uncompressed 640 by 640 eyes before and after the fresh pull. Bounds include both ends, from the upper left. Every changed pixel had a larger sum of red, green and blue.

| Eye | Pixels changed by the pull | Horizontal bounds | Vertical bounds | Pixels differing between hands while dark |
| --- | ---: | ---: | ---: | ---: |
| Left | 44,094 | 206 to 467 | 238 to 475 | 17,434 |
| Right | 43,996 | 198 to 462 | 238 to 475 | 17,422 |

The two hand assignments do not give identical pictures. The yellow grip marker changes sides and the exit instruction names the opposite hand. The signed change in every colour channel at every pixel was identical for either flashlight hand. The camera and head stayed fixed. The labels sit outside the pictures. No change of exposure or room lighting was made to present the comparison.

UNKNOWN: comfort, tracking, contrast, visibility of enemies and performance on a physical Quest. No creature was awake at these samples. This is a control test in IWER on SwiftShader, not an enemy visibility check or a hardware benchmark.

## What the old test missed

MEASURED: [the original driver](../../tools/xredge.mjs#L69) creates a VR source without the game's switch-off setting. Its keyboard supplies a blank request, and a source that takes over gets only the seed. [The comparison](../../tools/lib/grip-relay.mjs) runs that version unchanged in memory apart from compressed output. It then runs the same cases with the game's [input switch](../../src/game/game.js#L39), keyboard reader and [VR source](../../src/xr/index.js#L85). The Node stand uses event targets in place of the page. It keeps the original scripted pickup and throw requests, not simulated mouse clicks. It does not supply the light value.

The two new complete reports matched each other byte for byte. After removing only the leading pair of revision fields, each also matched both archived reports from job 337: 21,916,983 bytes. Each contains 81 passing checks and 19 notes across 2,274 histories with 62,206 retained samples. The throwable subset is 452 histories with 12,012 samples. These reports did not record the flashlight state needed to settle R471.

[The additional cases](../../tools/lib/grip-relay-cases.mjs) record the incoming arguments, the phase at the last read, the requested light, the body's actual light and the last rules sample separately. A switch or picture can have no body step. The old stand has no keyboard event reader, so compare its 32 cases only with their exact counterparts among the 68 current cases, not with the entire set.

| First read with a different light | Cases | Old stand | Current controls |
| --- | ---: | --- | --- |
| Entered lit, automatic switch-off due | 6 | On | Off |
| Already dark upon entering | 8 | On | Off |
| Already dark in the open | 2 | On | Off |
| Already dark just before a restart | 2 | On | Off |

The six lit entries include staying on the same controls, switching once and switching twice without a step, with either hand. The eight dark entries include both settings of automatic switch-off. The two differences before restart are **before** the new night, not after it. A fresh night starts lit. The extra current cases include keyboard entry with E, a deliberate F press and relighting inside before changing controls.

## What stayed the same in the hand

MEASURED: a separate set of 648 matched cases per version covered nine throwable objects, either grip, light on or off, three grip histories, zero, one or five intervening keyboard steps and an open or closed returning hand. One grip history stayed closed. In the second, the hand closed and reopened across the pickup step. In the third, the player opened after pickup but before another step could process it.

- In 72 cases the release was still due, the hand returned open and no keyboard step had intervened. The object dropped once at zero speed on the first returning step.
- In the other 576 the object stayed in hand until a deliberate opening. It also dropped exactly once. No change to grip timing, item identity or release speed in any pair.
- The light differed at the first returning grip read in 324 cases, exactly those that started dark. The old test had turned it on. Do not mistake identical object handling for identical light.

The [independent reader](../../tools/lib/grip-relay-check.mjs) checked the combinations, not just their count. It rejected 14 altered records. The [browser reader](../../tools/lib/grip-relay-eyes.mjs) rejected 20 more, including a release not reported by the controller, a missed next pull and an incorrect return to F. The recorded walks also agreed with the corresponding short tests at the first read, the rules update, the held picture, release and pull. No second run of a visit was needed to compare those states.

## Reproduction record

MEASURED: the first three identifiers are Git objects. The others are SHA-256 digests. Request order and the frame counter can differ across independent captures. Compare the recorded controls, state transitions, camera transforms and decoded eye pictures, not just the JSON file hashes. The portable reading contains no archive identifiers. The old control and current full reports have the same compressed digest, not just the same history count.

| Record | Identifier |
| --- | --- |
| Records 308 | `d3478b72356b336fafbcbbe2b7cef0f4cd095815` |
| VR 262 | `1ab14c94985096b6dee5687749739d462f3de04c` |
| VR 262 tree | `26944676d2d6adf24b28585d9bc836f2c22ccc0d` |
| VR 262 package | `69b12c338b02a543702401721f5152281e168ebe78fa665792465c960590cb1c` |
| Entry script | `11b7c62cd581dce88541902dc49385dd5d4a8fe677e97b8ef3c9ec3763d75407` |
| H20 route | `f0e95dee8a04a98e3fa5318c7df15ba444b1975584f198f7c405530f7e5d717b` |
| IWER | `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844` |
| Flat start | `f5d5fe3083dfdcbd4be7edfd636abd0e54bc6942376d34066f15842f7d185fe1` |
| Source and captured files | `723712bdece95ca8c36afeeaf2aa7a61ca33fa5004f76e8091a1f8d6e058387a` |
| Browser result | `db896ad8bd13074579417df3b3c9c50de643fa0d9632752a88be55e445139edb` |
| Portable result | `b1eac7eb428768785b7f97e81703f28f332e9b5e94d97bfe153bb56cd54f01ed` |
| Picture record | `459a760d1549e9f7f5bc98f9f683abd7a0ca9f8bccec52982f1f57cad5b5fad5` |
| Compared report bytes | `f7cb682cdc4ae854496eeb0cc6306f88ae680906fe88d21a13ffda122e7ade97` |
| Carry actions without light | `78411bbc72104e611be2499782b2d22915e1be11826bbc2ca6448c7ba5b5c172` |
| `grip368-old.json.gz` | `37c0531036bd02225b111184f6a99ea2ef3aa5ea910b32b02942102f0a72e55f` |
| `grip368-current.json.gz` | `37c0531036bd02225b111184f6a99ea2ef3aa5ea910b32b02942102f0a72e55f` |
| `old337-xredge.json.gz` | `6bb5aebd26925e9a4251730bcb38c160fa76222645f4c7fb68446fcde23ea40a` |
| `new337-xredge.json.gz` | `864649b7ecae2025c9d4784ed6378721d325ae401e2c85e4f8f5ec092817be0e` |
| `grip368-old-light.json.gz` | `010b5536becc328e87f9840c2b6d96eba36ec38d7b893d5321d14a69f0c1675d` |
| `grip368-current-light.json.gz` | `33bade802985d71389faef53a023881a57c252b8f7349b4c8f45bf3733d3c9c3` |
| keys control | `d0fc8ddefe75e6a625a035fb134869f1732c5fe6d866520d8eba7ea9e61567b0` |
| enter control | `1dc00b53473868f4de5ac0be9dd1ae9559cc4748dfe395236c844e8ce5775830` |
| bounce control | `1a21dd2405452231f7ada1f29da8da6464eb7bad7435937318e6e9952e43e95d` |
| All three control histories | `3a05d3226eb283db6330947f1a1e41d5e4586014f77e111846cbe08a57e1191e` |
| left light, walk | `022fd4b2c05f1a13379d5c2f386cab901e147826f9067ae3b0d43b35e8db8e5a` |
| left light, short case | `dfcdb36096426ceadd090537e00a901a76470dd6fa3e7df77a2736dfbe4d25c6` |
| left light, held and released RGB | `fea0db4d81e45deed4e49d3fe0f5f6d642bdcfa12c1e466d7b5a5e79363669b9` |
| left light, relit RGB | `a225fa0b55f3db3bf0529839a7756ad5016032a16473135f5333b49dc2ac456f` |
| right light, walk | `d46758006ec0a3a6c280f81d8692ac941973a5d2a4b0851475d62004af745805` |
| right light, short case | `5166e7d57ad6f4b76ad146946110f45a50514b10520663c6b3fef188d7959254` |
| right light, held and released RGB | `86ec369ba7632b7aca6ff16af019c2ecc38d9a54c03c4a7decae17617f529c87` |
| right light, relit RGB | `750baf6904822acaaa97b8364617e07e5381927cf01deaa3296516e4dc7e7932` |
| Both held-trigger rule histories | `354f0f66b30a2fa4dc669ed6a6d81baa9b0f2ec4fcc081614b0a1e9bdab5b283` |
| Picture 853 JPEG | `febb63cb1a0e545784d32cbf0ef2a5d112033071fa60a1005be8791d6baf8811` |
| Picture 854 JPEG | `d85315af70e271b155a52f1e32cf118342ca35d4278f4dc294b2d24481cc23a5` |

## Next check

STATED plan: take [R467](../REQUESTS.md#L858) next. The [speed-test board](../../src/xr/probe.js#L100) estimates duration and the interval between views from a nominal refresh rate or target. The [short run](lead-947-probe.md#short-browser-test) displayed “It takes about 1 seconds.” The rate is not elapsed time. Explain that duration depends on drawing speed and that the picture goes black briefly between stationary views. Keep the separate moving-view warning if glide is enabled. Do not substitute a duration from the emulator.

Compare the current board and one isolated wording change using the [existing probe checks](../../FLOWS.md#separate-a-target-from-an-observation). Check the actual words and margins at short and normal lengths, both eyes, the release and fresh trigger guard, both laps, cuts, blackout and result. Do not change the route, timing or any player movement to fix the wording. Keep the open gallery gesture, post, locker contrast and inside prompt issues separate. No new placement trial.
