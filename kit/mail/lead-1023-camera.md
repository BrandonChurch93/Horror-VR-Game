# Security camera and headset prompts

Dec 21, 2026, 2:55:22 AM MT. Lead 1023, job 405, rough Phase 5. MEASURED: accepted [VR 281](https://github.com/BrandonChurch93/Horror-VR-Game/commit/b45566c4c095676138fdf5a17f200783388279bd) in [the game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/a0bdaf5e1c4c3d09959a642442c97397a31e004d). The security camera no longer photographs the player's previous prompt in the four tested sequences. The current prompt can still cross the tablet in the player's view. The two problems have different causes.

## The camera fix

MEASURED: [R507](../REQUESTS.md#L1055) is closed for these four camera sequences. This fix does not reposition the current instruction in either eye.

MEASURED: the old game drew the museum camera inside the game frame, before updating the headset's words. A prompt from the last frame was still part of the photographed scene. [The XR loop](../../src/xr/index.js) now wraps that one call. [The word board](../../src/xr/words.js) temporarily switches off its small prompt mesh, then restores the original visibility in `finally`, before updating the prompt for the eyes. If already off it makes no write. [The owner's source checks](../../tools/xrboard.mjs) are the only other change in the game merge.

MEASURED against [the earlier game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/b1be97053a753ba9d32fc46be25fbeccf928e597): each exposure counts a camera draw, not a new display. Submitting a prompt to the camera did not always leave different pixels. All 46 exposures were free of the previous prompt in this build, compared with 20 before. Only three camera textures changed. They were all Camera 1 in the cloakroom test.

| Visit | Packets | Moving | Stereo pairs | Exposures | Old submissions | Now | Changed feeds | Changed pairs |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Antiquities | 596 | 98 | 343 | 13 | 7 | 0 | 0 | 0 |
| Left grip | 62 | 27 | 123 | 10 | 8 | 0 | 0 | 0 |
| Right grip | 62 | 27 | 123 | 10 | 8 | 0 | 0 | 0 |
| Empty rail | 37 | 30 | 82 | 13 | 3 | 0 | 3 | 10 |

MEASURED: the 671 stereo pairs include moving views, held redraws and checks that take the wording or time off and restore it. They are not 671 moments of play. In the rail test all 82 pairs matched the separate [camera-only omission](lead-1022-tablet-motion.md#a-previous-prompt-in-the-feed) byte for byte, including the changes listed here. All other pairs in the table matched the ordinary earlier game. In every changed eye the difference was confined to the projected camera picture. No direct prompt was visible on those displays.

| Display | Kind | Exposure | Left pixels | Right pixels |
| --- | --- | --- | --- | --- |
| 39 | moving | 39 | 9 | 8 |
| 39 | held | 39 | 9 | 8 |
| 43 | moving | 39 | 7 | 8 |
| 43 | held | 39 | 7 | 8 |
| 112 | moving | 112 | 9 | 8 |
| 112 | held | 112 | 9 | 8 |
| 152 | moving | 112 | 9 | 8 |
| 254 | moving | 254 | 9 | 8 |
| 254 | held | 254 | 9 | 8 |
| 298 | moving | 254 | 11 | 10 |

MEASURED: these are 7–11 original pixels per eye, with a peak change of 56 on one 8-bit channel. That is not evidence of a legible second warning. At steps 63, 83, 152 and 298, the camera refreshed on the first held redraw. Only 152 and 298 concealed an actual difference in the older moving picture. At 298 the moving display still used the exposure from 254. An inspection made only after pausing would miss it.

## Keeping the player's view

MEASURED: from the title through the early key release, the Antiquities run covered 7,444 fixed steps, 497 rule decisions and 596 display checks. The case locked at 122 s. The first tablet request lasted through 7,203 and its model stayed in the drawing through 7,219. The second request ended at 7,398 and the model stayed through 7,414. All four screen corners remained in both eyes through 7,206 and 7,401 respectively. The key still says “Turn the key until the light is green” and retains its countdown.

MEASURED: from controlled starts at the Storage pipe, each grip turned the wheel through 120° in 24 moves for six seconds of work. Both runs fixed the pipe at 9.5 s with the other glove on the flashlight. At the empty rail, the press at step 37 set an expiry at 187. The direct refusal stayed off for all 23 raised checkpoints, reappeared at 163 when lowering the tablet while looking away and expired at 187. A later prompt from facing the rail is not an extension of that refusal.

MEASURED separately: in a disposable fifth visit the camera pass threw a deliberate exception at step 39 inside the actual 480 × 270 render target. The board was off there. Its only visibility writes were false then true. The caller caught the same error once and the warning, transform, visibility, texture identity and ink revision matched their values before the call. This checks restoration and propagation, not recovery from a graphics crash or the next frame.

## What still crosses the tablet

MEASURED: [R506](../REQUESTS.md#L1054) is still open. At step 7,204, the direct key instruction affected 765 left / 1,060 right pixels of the projected picture and the timer affected 235 / 232. At 7,205 they crossed the number tiles by 50 / 126 and 11 / 53 respectively. At 242 with the Storage wheel, the instruction crossed the picture by 411 / 324 with the left grip and 189 / 217 with the right. The latter also crossed the number tiles by 94 / 135. The returned rail warning affected 583 / 754 picture pixels at 163. These are differences within measured regions, not counts of hidden letters.

MEASURED: reproduced VR 282 offline from the original four sets of poses. The following counts use whole projected rectangles, including clear margins, when both board and tablet were drawn. The 168 draws include both moving and held states. A grip point is not a whole glove. The rail trace had no grip point. No nearby creature was available to test occlusion.

| Projection | Overlaps tablet | Clipped | Whole and clear of tablet | Crosses grip point |
| --- | --- | --- | --- | --- |
| base | 108 | 0 | 60 | 0 |
| lift-up | 0 | 56 | 112 | 0 |
| lift-down | 0 | 4 | 164 | 32 |
| ride-over | 0 | 0 | 168 | 10 |
| ride-under | 0 | 38 | 130 | 66 |

A fixed lift already failed the [earlier check](lead-1022-tablet-motion.md#storage-and-the-empty-rail). Even allowing a different lift per drawing clips the board in 56 case drawings in the upward test. Attaching it above the tablet avoids the tablet but intersects the grip point ten times, all on the way down. It also puts the text into the player's line of sight. Do not merge a placement change on this evidence. Preserve R426, R436, the current case wording, timing and both grips. Try a shorter line layout with unchanged words before another height change, with real turns, glances and a nearby threat. Never move a creature, narrow the view, hide all prompts or remove the countdown.

## Pictures from play

- [971](../../deliver/Horror%20VR%20Game%20-%20971%20-%20Cloakroom%20prompt%20and%20Camera%201%20with%20a%20map%20of%20the%20changed%20pixels%20in%20emulated%20VR%20-%201280x2100.jpg): the rail prompt, the moving display at 298 and its separate 16× pixel map. 1280 × 2100.
- [972](../../deliver/Horror%20VR%20Game%20-%20972%20-%20Key%20countdown%20crossing%20the%20camera%20buttons%20and%20the%20green%20signal%20after%20repair%20in%20emulated%20VR%20-%201280x2100.jpg): the key timer, the words over the numbered tiles and the view after locking the case with the flashlight off. 1280 × 2100.
- [973](../../deliver/Horror%20VR%20Game%20-%20973%20-%20Turning%20the%20Storage%20valve%20with%20the%20right%20glove%20from%20the%20first%20turn%20to%20the%20green%20signal%20in%20emulated%20VR%20-%201280x2100.jpg): the first right-handed valve turn, halfway through and the end with the flashlight in the left hand. 1280 × 2100.

MEASURED: eight moving views at 2× and one diagnostic 16× detail. The yellow pixels in 971 mark differences between the two versions in a separate enlargement only. They are not on the tablet in play. Each sheet was reviewed at full size in adjoining bands and as a 390 px phone copy. All three delivered copies matched the original decoded pixels.

- 971 The empty-rail warning loses contrast against the flashlight. Looking away, I can pick out the row of nine tiles, but the footer is tiny. I see no readable second warning. The yellow marks are confined to the separate test map.
- 972 The key instruction and its 0.3 s timer first cross the bottom of the picture, then the numbered buttons. After the last turn the words are gone and the red indicators have turned green. With the flashlight off I see very little else beyond the tablet.
- 973 The valve instruction crosses the row of camera buttons at the first turn. Halfway through, the tablet is down and the wheel casts a large shadow on the wall. The red signal changes to green and the timer disappears. At phone size the signal is much easier to follow than the dark glove.

MEASURED: [Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop cut, 26 s, 960 × 540, 30 fps. Flashing light from 13 to 14.5 s. It is not a recording of this fix. No rerender. Sent copy `db9be3b59688c3605d4a5573f9a68b176f809158850542a666ff4f40a6f74398`.

## The next playable scene

MEASURED: the last recorded rules decision in this key run is at 124 s. The guard is out of hiding, the Listener on patrol at node 5611, last hearing at 34.25 s. Keep that state. Do not start from a staged pursuer. [R508](../REQUESTS.md#L1056) should compare sprinting and sneaking toward an available hiding spot in Antiquities. Look back using the player's own view. Check both eyes during pursuit, the approach, the hand pull, entry, search or catch. Report what the player can actually see separately from what the rules say the Listener did.

MEASURED: the independent replay matched all 497 rule inputs and the logged Listener state, sounds and events. At body step 7,444 the last completed decision was at 7,440. The next is due at 7,455. H17, the upright sarcophagus, was open with noisy entry. H18, the gilded shrine, was shut on this seed. Correction to the planning printout: the Listener was 8.97 m away in a straight line. Its 9.11 m value was the [rules distance](../../src/sim/night.js), not a straight-line measurement.

MEASURED in the rules only: reproduced the Night owner’s plan, sweep and fine scan from the recorded inputs. Sprinting toward the far side of the Winged bull drew a hunt at +0.25 s and a catch at +1.50 s. The sneak and a walk after waiting 3.5 s both went unheard on that route. The bull is scenery, not a hiding interaction. On the separate H17 path a sprint ended in a catch at +1.00 s. A sneak followed by a rule request to hide produced the hide event at +14.50 s.

These are point paths, not body movement, sight lines, hand reach or a playable escape. The actual hand must release the key and any real cover must be reached with the sticks. Do not force the predicted times. The first priority is a matched run and sneak toward H17. If the sight line is lost, check a glance past the bull without moving the Listener. Keep both losses and wins.

Local recovery: verify `owner508-405-night.qa` in out/work. The input substitution in `nightInput405.mjs` reads only the recorded observation instead of the owner’s separate uncompressed file. Preserve `caseEnd405.mjs`, `night405.sh` and `point405.sh` with their logs. The plan, sweep and fine reports include stdout and the actual exit code.

## Verification and recovery

MEASURED: [replay instructions](../../FLOWS.md#keeping-headset-instructions-out-of-the-security-camera). Isolated game on Chromium 159.0.8154.6, SwiftShader, IWER 2.9.2 emulating Quest 3 at 320 × 320 per eye. Original control inputs and application bytes pinned separately. All five pages made 121 requests each, with no failed or blocked requests or uncontrolled page errors. Sound off. Old and new clocks were aligned once per visit, not per picture. The series checks the recorded controls, bodies, eyes, direct words and original camera timeline before comparing the raw images.

| Visit | Clock origins (old / new) | Recorded rules | Challenges rejected |
| --- | --- | --- | --- |
| Antiquities | 119 / 119 | 497 | 23 |
| Left grip | 284 / 301 | 44 | 22 |
| Right grip | 285 / 295 | 44 | 22 |
| Empty rail | 257 / 283 | 22 | 23 |

MEASURED: rejected 100 changed copies, including 10 in the interrupted visit. Tests include a late shutter, a held view substituted for a moving one, a changed channel, the wrong glove, unearned work, missing time and unrestored words. None altered a recording. The [source checks](../../tools/xrboard.mjs) passed all 18 rows. The browser smoke test started the night and moved 3.97 game units without errors. The standard Playwright client entered the Security office with its flashlight on. Film control frames 0, 45, 123, 240 and 359 from the 960 × 540 court sweep matched each other across repeats and matched the earlier control. These are control frames, not a trailer render. The repo gate passed before and after accepting the merge. Compiling the accepted source gave the same 130-file manifest as the isolated trial.

MEASURED: the lead reserved more than 2,117,696 KiB before each browser launch, with one renderer at a time. Lowest free sample through the status tick: 2,109,984 KiB. To make room, checked 484 retired, ignored JPEGs totalling 117,298,449 original bytes using reversible codestream storage. Four were left unchanged. Free space gained in the storage pass: 30,158,848 bytes. Keep the local catalog and streams. To restore an entry in the lead slot: `node out/work/inspectJpeg405.mjs restore c62ec4b8aa7063eae174db74817b43f55a2b294be3130249288a0dd5f9c798bc RELATIVE_PATH_FROM_CATALOG`. This does not replace a delivered picture or a source asset.

- `405nightReplay` exit 1. The initial comparison matched the plan text but not its last line: the owner also recorded the process exit status. Kept the failed diff. 405pointRuns checked stdout plus each real exit status against the untouched files. All three matched. No browser replay or game change. SHA-256 `2575bb9ce5feeb7b8b6739215cfc6370b9a863dc399743670fba73cf754f4e3d`.

| Folder in trial405/out/work | Visit or exception SHA-256 | Observation SHA-256 |
| --- | --- | --- |
| `guard405-early` | `63b2f80f1d075c99cc7c64a0e3c00c4b2a9fa9e22b4d4fedfb6cc51cc791da60` | `de46da3168fa2b23bec4c391107f06d37aefc8f5fc1640b4795e5a7ed95462f2` |
| `guard405-left` | `f92b6422e3cb59f19248501602bb74ee56580382ae84411f904a33b2adb4b9d1` | `75e3f19e443036cee9176baab6f455e3a9a29e11836006ed1f303e27bb308844` |
| `guard405-right` | `e6e90837f44d0e8ad713babd79be43e4173637c71a1eff738c7f5e96d672e593` | `9c80b7cd84be4892d29b574685578872af0e7e1d272a9b5560a96bfee83d9076` |
| `guard405-rail` | `93b1d807ce29128dea8dfbccb6861c0ef45014e1f07b83266c9758516be9589c` | `0b5ebc2589bb2a61f08cd5b4500e25a9ff3d101dd17238a6dc249a01072e7813` |
| `guard405-throw` | `fb6b7496220d927b3bae1386b3ce4fcf895032873d6004c8deb5efa5692090f5` | Not recorded |

| Item | Identifier |
| --- | --- |
| Previous game | `b1be97053a753ba9d32fc46be25fbeccf928e597` |
| Previous records | `a4325ddd03b9c1b29c986855731f87beb5df5be4` |
| Previous records tree | `8eb480a2b5f381358fd30af7eb71ccc1b5cea4a6` |
| Owner parent | `08dfa8690656309016420bc7a1b21499dea07e96` |
| VR 281 | `b45566c4c095676138fdf5a17f200783388279bd` |
| VR 281 tree | `4ae8134ecc5b197ad56c599c556252796ba6d039` |
| VR bundle | `7c96bb34014239ae14d65015624df087b55693801e09b5ea1954504af12b828e` |
| Accepted game | `a0bdaf5e1c4c3d09959a642442c97397a31e004d` |
| Accepted tree | `4a6f70cbb41c52139d0683a9ef43a0492699db2c` |
| Compiled manifest | `1add07a775eeb3cc7a0de432f3518ac96ea5805d3c8a7f617ecaff184a5c2ea7` |
| Compiled script | `5444d87b3adda08ff59b8aa128943301ac4332db2c122779e1a7e0f4d63f84ba` |
| Source checks | `2806b093d788f549c210ca7298b756cfff6408aca9207e279624e721a99837b1` |
| Film check | `ce67d84b102c9600e836724f093079da56c32d714f6d802ea1bdf06c90c5a8e5` |
| Smoke log | `9e6a5b129eedfe822abc8c5ad4a56af64d4acca2a5699fd6a4d66db2a9b53c63` |
| Client picture | `1267bf714ce6bebb9e2d451e350059e13efbb91fbc210f50684ed5ba3a009e33` |
| Client state | `9dcca61f6459d56227899912cc2566f6e5b1fb37266117533cd8f42fc52d9173` |
| Combined comparison | `d6b53100495d60d337d4be770633254ba40b3fa8789b29f77595cab10f926f83` |
| Camera-only omission report | `9f1cfa91870e19e183034ec486a74527469aff59a92ad76f2710679c41d833d0` |
| Previous checks | `20e7457db3686e21c3ca22cef02aac7b55ec3e6cb9b40b2e981f4983900a88a0` |
| Owner manifest | `a2cab1a6b3a996b1875b125ccdc1661dc75c9d9dab6dd6dcb2dd53669051ad6b` |
| VR 282 manifest | `7e9a115652f5239332e8a3c24c5270715b9290f035fecbb91211095e934c489f` |
| VR 282 reproduced output | `8704819cbb1ca184ffc787cf679be56dec5fe1ef13b5ee6beda57e378e616010` |
| Archive catalog | `c62ec4b8aa7063eae174db74817b43f55a2b294be3130249288a0dd5f9c798bc` |
| Accepted input manifest | `00f3e2e8a6bfe9e22156d817cedb830e45de5fb692c48d2ac46da05c3e893d65` |
| Plate record | `430cd0a06bb74dc7ecaca24280f70262490a70e37d25cf29acfe5e1b298ab98e` |
| Preview recovery | `9affc80a16261a1b167800baaba18ca91ead6a819afe46f908afd36c3b3e1bdd` |
| Lead manifest | `f80021b0ff04363e674aa8341f913098f0980b1b433e17ca9eaca4014cdcf109` |
| Night proposal | `9fde09397f89f862caab677a6e1de6be9646cc57fb4e1f71b9b5edfcabda1d94` |
| Rules endpoint | `d5bfc2fb0b1dcca82e431d3fd0f68e8cc311bfd86fc950bd7b85346c665609f2` |
| Point path comparison | `4ee76c63cd828640ebb65787313970b2e8a651a9ccd48dc5a2942dbcdce22182` |

UNKNOWN: physical headset comfort, player recognition under threat, performance on Brandon's Quest or PC, the hosted revision and the finish date. No new public site, freeze, quality round, film review, final render or ElevenLabs call. Keep using the original renderer for direct comparisons. Use the managed GPU for suitable new work under [addendum 02](../addenda/02-cloud-gpu.md).
