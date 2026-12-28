# R441 · When the Listener stops following the glass

Rough Phase 5 · Dec 20, 2026 · 6:10:28 PM MT · Lead 1010 · Records 333

MEASURED: the Listener can already be hunting the sound of a thrown jar when it first hears the guard running. The game counted that as a chase and changed the heartbeat but missed the hunt-start signal. The [accepted change](https://github.com/BrandonChurch93/Horror-VR-Game/commit/c11d3240f339a23e2759c1e16c1817900ec92c1f) sends it once. The guard can still make it to the van by running immediately. The same throw with a four-second wait ends with a catch before the guard reaches cover.

## What changed in the game

- [Night](../../src/sim/night.js) already marked the episode as the guard's and counted the chase. At that exact transition it now tells the game of the hunt and, only in range, the sting. A subsequent footstep is not a new hunt. Nothing resets the start of the episode.
- [Session](../../src/game/session.js) routes that one sting separately from the existing timer used for patrol. The regular hunt-start path is unchanged. No extra information goes to the scripted player. Neither the hearing distance nor the time allowed for a catch changed.
- The [cue test](../../tools/lib/dock-handoff-dispatch.mjs) records the sting on the music channel and the hunt start at the Listener's current position. It compares the earlier music requests without those two new cues. This measures commands, not a waveform.

## Three ways to leave the pallets

MEASURED: in the immediate sprint the jar broke at 55.25 s. The Listener was already inside the warning music range. It turned from the glass to the guard at 55.50, entered search at 59.50 and gave up at 69.50. The left grip was squeezed at body step 3460 and the guard was hidden at 59.00. Slowing down led to a catch during entry at 59.25. A sidestep and a stop left the guard outside at the same time.

- [931 · the sprint](../../deliver/Horror%20VR%20Game%20-%20931%20-%20Throwing%20the%20jar%20and%20sprinting%20to%20the%20van%20grip%20in%20emulated%20VR%20-%201280x2100.jpg). The throw, first sprint and left grip, from the earlier compiled run. The labels give rule times, not an audible cue.
- [932 · under the van or outside](../../deliver/Horror%20VR%20Game%20-%20932%20-%20Two%20runs%20at%2059%20seconds%20and%20the%20Listener%20stand-in%20searching%20beside%20the%20van%20in%20emulated%20VR%20-%201280x2100.jpg). Two different runs at 59.00, then the view at 61.50 from under the van. The earlier recordings themselves have the missing warning. Replays on the corrected game match their movement and all other requests within the stated pose limits.
- [933 · the delayed run](../../deliver/Horror%20VR%20Game%20-%20933%20-%20Waiting%20four%20seconds%20before%20sprinting%20and%20getting%20caught%20by%20the%20Listener%20stand-in%20in%20emulated%20VR%20-%201280x2100.jpg). A new run from the title on the corrected game. The stand-in, rough dock and hands are not final artwork. No added light, forced turn, position change, injected catch, or hidden fast travel.

## Four seconds of hesitation

MEASURED on Chromium 159.0.8154.6 with IWER 2.9.2, the Meta Quest 3 stereo profile and SwiftShader, not a physical Quest. The route adds four holds of 60 body steps each immediately before the first sprint click. The plan still contains the later grip attempt; playback stops when the game catches the guard. The first 209 controller samples match the earlier route.

| Rules time | What the game recorded |
| --- | --- |
| 55.25 s | Broken jar. The Listener pursues the noise, not the guard. |
| 59.00 s | The Listener is searching. No personal warning. |
| 59.50 s | Running turns the search into a personal chase. One hunt and one in-range sting, with one request each. |
| 59.75 s | Another selected running sound, no repeat warning. Contact during travel. The game ends the night, shows the catch, goes black, and returns to the title with one report. |

The new visit recorded 219 input samples through contact and 14 further samples, 240 rule updates, 26 stereo checkpoints and 68 image reads including comparisons. 121 local responses for 120 distinct files. No failed or blocked request or page error. The reader checked the full responses, the loaded script against the 130-file compiled package, and the recorded updates against a new, independent playback of the same inputs. The stock browser client also started in the Security office with the flashlight on. The two client-only callbacks went in that test page's HTML, not in the game script or the stereo run.

Headset conversion to single precision has a narrow allowance for poses only: 5e-8 on the three aim components, 1e-8 on the guard coordinates and input y, and 3e-7 on the jar coordinates and the x component of a throw. Observed maxima: `input.fy` `7.448875502524821e-9`; `input.fx` `9.146068347121172e-10`; `input.fup` `1.5114093088186564e-8`; `jar` `2.3345149635645157e-7`; `throw.x` `2.3345149635645157e-7`. Timing, rule decisions, inputs outside those fields, events and cue requests had no tolerance. Five deliberately damaged copies were rejected. Every omitted-actor picture used for analysis was followed by an identical restored view. None of the omitted pictures appear on the three sheets.

## The route checks

MEASURED: 15 programmed paths, 61,117 body steps and 4,081 rule updates. Seven paths converted an existing distraction into a personal chase, three started one directly from patrol, and five never became personal. These are controlled comparisons, not 15 independent people. Across all 56 selected personal sounds only ten chases started. The parent emitted three warning pairs; the new game emitted ten. The test had to reject the parent specifically for the missing sprint event.

| Programmed path | Previous mode | First personal sound (s) | Personal updates | Pairs before | Pairs now | Catch or test end (s) |
| --- | --- | --- | --- | --- | --- | --- |
| `wait` | none | none | 0 | 0 | 0 | alive at cutoff · 72.00 |
| `decoy` | none | none | 0 | 0 | 0 | alive at cutoff · 72.00 |
| `patrol` | patrol | 55.50 | 8 | 1 | 1 | alive at cutoff · 72.00 |
| `outside` | none | none | 0 | 0 | 0 | alive at cutoff · 82.00 |
| `sprint` | hunt | 55.50 | 8 | 0 | 1 | alive at cutoff · 72.00 |
| `brake` | hunt | 55.50 | 6 | 0 | 1 | caught: getting in · 59.25 |
| `carry` | patrol | 55.50 | 5 | 1 | 1 | caught: getting in · 59.50 |
| `walk` | hunt | 57.25 | 8 | 0 | 1 | caught: idle · 59.25 |
| `holdWalk` | none | none | 0 | 0 | 0 | alive at cutoff · 72.00 |
| `sneak` | hunt | 58.50 | 1 | 0 | 1 | caught: travel · 58.50 |
| `quiet` | none | none | 0 | 0 | 0 | alive at cutoff · 72.00 |
| `turn` | hunt | 55.50 | 8 | 0 | 1 | alive at cutoff · 76.25 |
| `stop` | hunt | 55.50 | 8 | 0 | 1 | caught: idle · 59.25 |
| `search` | search | 59.50 | 2 | 0 | 1 | caught: travel · 59.75 |
| `again` | patrol | 70.50 | 2 | 1 | 1 | caught: travel · 70.75 |

The same controller commands, rule inputs, 60 Hz tracks, snapshots and remaining notifications match the parent after removing only the two notices and two requests at each proved conversion. Six earlier compiled visits supplied 1,615 additional updates for this comparison, including R494 and the rejected R495 trial. No replay was asked to match a screenshot by moving a player to a saved location.

- The cupboard check is separate: 12 departures, four restored warnings (including a change from search), two unchanged patrol starts and six quiet cases. The original catches and chase counts match. This check ends outside the cupboard.
- In the sprint the decision distance was 15.623187093882319 m, before that step moved the Listener. Zero and a radius one micrometre shorter produced no sting. Equality, one micrometre longer and the usual 30 m produced one. All five still notified the hunt. Seventeen altered test results were rejected.
- All 74 earlier hearing and catch controls gave the same report, covering 276,269 body steps and 18,458 updates, including 41 catches. This is not a complete manual run.
- Win rates for 1,500 seeds each: careless 4.7%, average 54.7%, careful 71.2%, equal to the Round 15 figures at the reported precision. Separate checks: 600 of 600 complete results identical to the frozen simulator, 600 of 600 scripted input replays identical, and 12 of 12 browser results identical to Node. The five Film comparison rows matched the earlier accepted van game. The desktop smoke checks passed. The game is not frozen.

## What the warning does not prove

UNKNOWN: audibility, masking, physical headset latency, player recognition and comfort. The logging check has no audio device. In the sneak case, the warning and cut both occur at 58.50 s. The delayed run leaves 0.25 s between them, not a promise that a player can react. R446, the [mixed walking and running cadence](lead-925-listener-memory.md), is separate. QA 14 is not closed by this change. QA 16 visibility, the R495 outside prompt and QA 17 keyboard and mouse by hand are still open.

The attached movie is the existing [Preview 06](lead-991-night.md#preview-06), not a recording of this warning. Silent, 26 seconds, 960 × 540 at 30 fps. Flashing lights around 13–14.5 seconds. No new trailer frames, paid sound, or publication.

## Verification and recovery

MEASURED: [parent](https://github.com/BrandonChurch93/Horror-VR-Game/commit/1e0ea443130cf28f605730ca9e16dbb30a1fabe7) and [Night change](https://github.com/BrandonChurch93/Horror-VR-Game/commit/7f27a0380281898f71d72066dfdac555eadcd575) formed the merge. The tested proposal and merge have the same tree. The only game changes are the two files named here. The lead reran the route, distance and cupboard comparisons on the merge. The isolated checkout matched 955 tracked files, the selected local Film textures and the original seven QA scripts. Other than the contact sheet outputs the new files in the records commit are tests, records and instructions. [Commands](../../FLOWS.md#check-the-listener-warning-after-a-distraction).

STATED by the Night owner: 34 checks passed on the proposal, including 23,032 rule steps compared to the parent. The lead retained the log and bundle and ran the separate tests reported here. No second owner, new helper or model change.

- Dec 20, job 392. MEASURED: 392pairedBase exit 1 (d6e5a5583a7eb5637dd162448fd63e5214a92b26a0c373aea78510a1167850f2). The initial control compared the replay with an entire saved row, including a separate comparison object. 392baseFacts checked all shared fields and the comparison metadata separately. No gameplay difference.
- Dec 20, job 392. MEASURED: 392merge exit 2 (b1f8b3211bbdbf15d172603f0cc8efa108303e9c16a3357d92c149ef4cb99658). A loop variable in the local shell checker duplicated the path to the isolated file. The staged tree was intact. Scoped the variable locally, rechecked both files, the tree and both gates in 392mergeResume before committing.

| Item | Identifier |
| --- | --- |
| Base build | `1e0ea443130cf28f605730ca9e16dbb30a1fabe7` |
| Previous tree | `5195a14cf3a5b265c662f284e0c2341458091b39` |
| Night owner | `7f27a0380281898f71d72066dfdac555eadcd575` |
| Merge | `c11d3240f339a23e2759c1e16c1817900ec92c1f` |
| Game tree | `0318b11681d1b692328d17e86a189c5feebf1a74` |
| Bundle | `c130ecb45991d69ebdbc91ad675be843ec41e8e1aaf9a3d1344677ad2a6a4f54` |
| Owner note | `19a4246ebbf93754d939bf6c0de976dac04df31360f801c4888ca01122ae7d22` |
| Compiled package | `d57b4fc9baac2f95f02bac8391f1971250e931da60115a8821ad1d29cca6c481` |
| Game script | `b097e945188cd64fab51a49e2b015447cc97dc7a6493c768af219231bdd22ad5` |
| HTML | `e9dc7e195042b12ca037b8fee68ac2524e47922ad80c2044d9c519ba357a18b3` |
| van-sprint | `f170152a6d1fbe41e4c7b3b128bc1cbdb4a5083ace60d4283f40d7e70e2a00d6` |
| van-walk | `54e8adb234bde9863bf74f1aa75199ad8a5e452a8f52f9292d3689d6f6fa19bd` |
| right-new | `aa525b8b758871fd9ace6833d6569ea80b05eb4b913151b3bbc1abe2f2a92c2c` |
| entry12 | `c4b6555473442eb804c7ea37a0e31fc32c08a8d6e7c992804b232f3f11eac92a` |
| side-35 | `cb1b96cbea67008ca239eddb4d063b5cb5db8fc7f0b6002a8ebba8e4a75c1ea1` |
| side-12 | `275410a0dce618b538edc51faaf68c03ea2a0b8a98d9a03a4276707abd0e9f44` |
| Delayed input | `acd367bb265c94747fa99608d08bada5b4c6e7e8c1d55e6c35192ce6438dae3a` |
| Recorded visit | `76a4db31fc19a2720a4076842d796fa818fe6ee429a48c83ee737b23dc432be0` |
| Early observations | `d16778416206ea8eae75f7404fcc2180d3ad664ee13032167cf7c6342d471904` |
| Rule updates | `e7b55c497ccd8e21d86bd12eae6d604a9ce4fd43f55c4de552075a451406bb45` |
| Stereo reads | `cb10a54e11e8bd40bf837b76e0f36e4aeba28119aca1aeb74c433afafea20b29` |
| Cupboard comparison | `ce5dbc56976ed4e4bcf5e46c09e850a67a388fca8a03f3d7411b013f96aadee1` |
| Listener controls | `7151429080c766f95c59246a85b6258e65eb1daf750cf97234e0a41eabcb5a45` |
| 392before | `cddbd11a173a9fb67ea20a84535acc59b0134ad32017a595bf7e7525451485b2` |
| 392enrichedBase | `b3952aa151ea28c507389fe5bf543f997389d2db8f4bfa1685b01db7511b5880` |
| 392replay | `28d7c87412c26951aa13edff006d341e5e021d9fbc3f136845eedba0476672f2` |
| 392limits | `7173d137442efa2eddfb96f6ee93ab59fecc677156cf7b036a3a2e067f674717` |
| 392cupboard | `390522c7dbfbb3342a635621f1bcdfbcb6ee891ad4fd764012440839f5104b04` |
| 392originalReject | `2e1bbd567e1990efe2a14375b599292eb02c0dfa3396599d8d3da1e27b53a00b` |
| 392ears | `25f85dd3506399412fb4f2e5095c7b3cd7fdb0912384214dd2c1775bd5aa47f1` |
| 392mergeResume | `fb99415294fe4297fd71a4c98149e4aa055dd6668b6ada924aae7784f15bc980` |
| 392balance | `ace16f658a99452506e5574e7141fa9b144f0a4c988b44e799108c52e0d71707` |
| 392balanceTable | `a8b3083324372d5521d428aec5423a70037e9388611c44e2c36344e718ccd9a1` |
| 392human | `2fe867c1a1965fcb3d3407c9a31b91525e8458025c7af29d10669ec24ff7cf86` |
| 392rulesBrowser | `784bc6791ae2c3066a10cd0a73fbe50fcecf81ca9f66b2b41d95398b9e8418bf` |
| 392film | `5efeb63816c90823db2a1df4e858ea5f604a4330569cf13a3cdd3b859fec1a64` |
| 392smoke | `131b5009bff878bb72939034daae083a0f39f73471427e3dabcdf347ad75e876` |
| 392totals | `744a5f8a282647fcd9ed873ee05e8424db62a6a19561f54c10cd1055c9677ec2` |
| 392browserClient | `4a0da8c86549c3140bca2eebff0675d992c91678339f3efc0f953108df658278` |
| 392full | `b8a11274dca24fc607a4a4c726bb776becabf540560b7853ac486e89075d1335` |
| 392port | `bbc9181908d612b1319f45f9074c8f2551dca4a3f2eb8269beab4d701b1ff25b` |
| 392xrDelay | `9521f8acec9534426dda4ca6f5809812bc5f49d67530cd807826628f8669bbbd` |
| 392delayRead | `640750700f7f8fd8d6788a6feb12479090a797034409633ecfa27e8c98f4ed99` |
| 392rebuild | `168144dff78ba817cf818a8a4e5f5a9d0dfa1c9d0172e904d402ea7cf1247cba` |
| 392sent | `e2d6027951cb4d6d3e03ec900dfe2a9bba5f16c4c7d521865eac07e3d70af354` |
| 392previewProof | `25da931653fc3167f53f61b3c2cff74a53f75b1810d96f378666180fba49fc6b` |
| Prior verification | `515b2a94c04d535a1870143e6cd222e6b773da8ac4ae75b861b76785d81b5451` |
| Accepted merge inputs | `162b18ef64b708d0d4e4d07d0d72cf0df75e363d336a971c598e0587ca7240ad` |
| Picture summary | `8f74ce2ed131518645e4430b8dfc67b81fa32c5ffb3bf946b283f23aeaf2d8e1` |
| Preview record | `1d1d8e15ad8587ff345555ad409fd837903e755e5d3abe783a17f749224a36f8` |
| Verification list | `a827ac943aebb5f95d5f433096ff9031d98edd26a4a0488061225cc8815d49bb` |
