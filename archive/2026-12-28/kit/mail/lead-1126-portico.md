# From the office locker to the last repair

Dec 24, 5:43:37 AM MT, job 508, lead 1126, status 418, R661. Rough Phase 5. MEASURED: The Listener caught the sprint and the Statue caught the quiet exit. Waiting 74 seconds still ended in a catch. Waiting 78 seconds let the guard sneak 56 m, swing the case shut and turn its key. Camera 2 showed no faults at 5:42 AM. The last live view is not a win screen.

This is a playtest of the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/da3dbcd4b1168befa57a5d65c0e06099e1c55837), not a new game revision or a new scene for the film. The room and creature models remain rough. UNKNOWN: real Quest performance, comfort, readability and what revision the private address serves.

## Leaving the office locker

Follow [the same title start](lead-1125-glass.md#two-millimetres-at-the-locker) on night 1180. The guard fixes the Storage pipe at 125.25 seconds and the recorder at 358.25. A 199 mm pull fails to get into the office locker and the Statue catches the guard at 444.25. A 201 mm pull reaches cover. That is the entry, not the exit.

The Statue is patrolling at 26835. The Lamplighter wakes at 510 seconds, then the Antiquities case opens at 517. The guard lifts Camera 2 inside the locker. At steps 32161 and 32221 the two lines are “4:28 AM    Camera 2 of 9: Great Hall” and “Broken: Open case (Antiquities)”. The tablet is down at 32282. For each new attempt, all 937 control packets up to that point are unchanged. The same states, rule records, security exposures and four live stereo samples agree across the five branches.

The exit needs a 150 mm push. The left hand takes the edge, pushes 149 mm and holds it. Releasing there leaves the guard in the locker despite forward stick input. Continuing to 151 mm at 32344 trips the exit once. The handle stops at 150 mm. The hand opens at 32347. The game reads the request at 32355. The normal 45-step slide covers 0.8 m. The immediate branches are free at 32401 and sneaking through the aisle by 32503. The delayed branches wait inside the locker before the reach. There is no position jump, save, skipped night time or forced head turn.

## Four crossings

MEASURED in the same game on the same GPU, starting every attempt at the title. All times in this table are night simulation seconds. The delay is extra time in cover after the shared tablet check, not the total time the player spent hidden.

| Extra wait | Stick after the aisle | Outcome |
| --- | --- | --- |
| None | Run | The Listener starts hunting at 544 s and catches the guard in the Lobby at 546.5 s. |
| None | Sneak | The Statue starts hunting at 577.25 s and catches the guard in Paintings at 577.75 s. |
| 74 s | Sneak | The Listener starts hunting and catches the guard in Paintings at 657.75 s on the same rule tick. |
| 78 s | Sneak | First free step 37081. The guard covers 56 m by stick, reaches Antiquities, locks the case at 683.75 s and remains free at 685.75 s. |

The quiet attempts take the same turns around the settee, through the arch and around the gallery partition. Waiting four more seconds changed the encounter on this night. It is not evidence that any 78-second wait works on another night. The catches use the game's own timer after the night clock stops. The last black frame is not a failure to render.

## What the Listener heard

MEASURED: [independent cue checks](../../tools/lib/portico-hearing.mjs) replayed the actual game inputs and measured the path from the Listener before its move, not the shorter distance after it moved. The sprint first entered the 20 m hearing radius at a footstep 19.183112 m away. After the move the distance was 17.933112 m. No quiet footstep on the successful crossing was inside the 2.5 m radius. The smallest pre-move distance on those 230 step cues was 5.378366 m.

Every work cue, fault, hunt, sting, scream, catch hit and exit was checked against the game events. Deleting the sprint sting, the Statue scream or the final repair cue failed the check. Software and GPU runs are compared on matching game inputs, not a claim of pixel agreement. Only tiny floating point differences in the normalized beam direction are allowed. This checks events, not a sound mix or the listening experience. ElevenLabs 0/0.

## The case and the tablet

MEASURED: at 40774 the right trigger switches the flashlight on. The left glove takes the door at 40831, traces the swing through 40920 and lets go. There are six repair cues, then none at 40935 as the hand changes grip. Taking the key at 40936 and turning the wrist by 90 degrees gives five more work cues. The last rule update produces the completion cue instead of another work cue.

The case still has a red signal and 2.75 seconds of work at 41025. The next step shows the key at 90 degrees, three seconds credited and green. The real repair time is 683.75 seconds. Camera 2 at 41073 and 41103 reads “Nothing broken right now.” at 5:42 AM. The guard lowers it and is still in ordinary play at 41149. The night did not end there.

## What the player could see

MEASURED: on the sprint the Listener was already hunting, but removing it from the same pose changed no pixel in either eye at steps 32719 and 32746. Part of its head projected into each view. Projection by itself does not prove it was visible. At 32776, a quarter-second before contact, the first positive sprint sample in the Lobby had 4,795 left and 4,727 right pixels changing by more than three mean RGB levels. Of these, 969 and 964 fell within the projected head. This is a sample, not a timing claim about the unmeasured frames in between.

At contact on the immediate sneak, the Statue changed 81,297 and 75,579 pixels by that amount, but its head did not project into either eye. Six catch steps later, it did. The close views in picture 1334 cannot establish advance warning. On the successful approach, the Listener left only 87 and 152 strong pixels at step 39480, none on the projected head. Keep the weak approaches open. Do not force a camera turn or count a late lunge as an earlier sighting.

The key had no measurable pixels in either eye at 41024, 41025 or 41026, even with the prompt removed. At 41056 it had 122 in each. The small signal was distinct: 387 left and 400 right lens pixels were red at 41025, then green at 41026. No prompt pixels covered that signal. Both final tablet views had a bright mark in all nine button regions in each eye. This does not prove a player could follow the key turn or read the buttons on a headset.

## The final stretch

MEASURED: [four rules-only continuations](../../tools/lib/portico-after.mjs) each began with exactly the same 1,212 controller samples through step 41149. The flashlight and tablet stayed down. The Listener caught the run back after 7.8 m at 691.25 s. The Statue caught the sneak back after 7.066667 m at 696.25 s. Standing still at the case and turning to watch the aisle each ended in a Statue catch at 701.5 s. All four reported three repairs and no active fault. None reached dawn.

These are game-state tests, not recordings of the last stretch. The shared stereo recording ends with the guard still free at 685.75 s. What a player can see before each of these four possible catches, and whether the ending returns correctly to the title in this browser sequence, remain UNKNOWN.

## Pictures

- [1333: the locker push, the office aisle and the Lobby](../../deliver/Horror%20VR%20Game%20-%201333%20-%20Pushing%20out%20of%20the%20office%20locker%20and%20running%20into%20the%20Lobby%20in%20emulated%20VR%20-%201280x2100.jpg). Steps 32344, 32503, 32659. Top is the short push. The other two are the immediate running attempt, not a recovery from the failed push.
- [1334: three separate catches](../../deliver/Horror%20VR%20Game%20-%201334%20-%20Listener%20and%20Statue%20stand-ins%20catching%20three%20exits%20in%20emulated%20VR%20-%201280x2100.jpg). Steps and catch ages 32791 + 42, 34666 + 42, 39466 + 22. The first two are 42 steps after contact, the last is 22. These are not equivalent instants.
- [1335: the door, the green signal and Camera 2](../../deliver/Horror%20VR%20Game%20-%201335%20-%20Closing%20the%20Antiquities%20case%2C%20green%20signal%20and%20clear%20tablet%20in%20emulated%20VR%20-%201280x2100.jpg). Steps 40876, 41026, 41103. All three are from the quiet crossing after the longer wait.

Each JPG has three unaltered pairs of 640 × 640 eyes with labels above each pair. No frozen diagnostic draw replaces a live view. Inspected each full 1280 × 2100 file before sending, rebuilt all nine rows independently and checked the decoded colour after delivery. Also attached the existing [Preview 06](lead-991-night.md#preview-06), a different night. Silent 26 s at 30 fps, 960 × 540, flashes 13–14.5 s. No new movie or public release.

## Replaying the test

Use the [playtest guide](../../FLOWS.md#from-the-office-locker-to-the-antiquities-case) with [the controller authoring code](../../tools/lib/portico-route.mjs). These commands read the matched build, its stage and the retained recordings in out/work. They do not submit a GPU job, edit an app or start a second recorder. To regenerate the inputs, use [the live schedules](../../tools/lib/portico-live.mjs). The software recorder and stage writer in [portico-run](../../tools/lib/portico-run.mjs) require new output paths and the matched R660 package. Do not overwrite a sealed recording.

```sh
node tools/lib/portico-live.mjs
node tools/lib/portico-run.mjs check out/work
node tools/lib/portico-run.mjs verify out/work
node tools/lib/portico-hearing.mjs control
node tools/lib/portico-hearing.mjs gpu
node tools/lib/portico-eyes.mjs read
node tools/lib/relay-guards.mjs --portico
node tools/lib/portico-stills.mjs read
node tools/lib/portico-after.mjs
```

## Cloud check

MEASURED: one managed T4 job, app ap-w8oK5hQdxnpTF2iy0fnr97, call fc-01MAM01HCYF9H8Q07FW7FH2WK1. The first probe checked hardware, readback and a clear tablet after the valve fix before the later visits. Device ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA), Chromium 140.0.7339.16. Volume horror-vr-portico-508, receipt /da3dbcd4b1168befa57a5d65c0e06099e1c55837/receipt.json. Collected the original call only. No personal machine.

MEASURED: the function completed. The separate stop attempt at 5:38:34–5:38:36 AM MT returned “Could not stop managed GPU app: credential resolution denied (404)”. This was a stop refusal, not the earlier volume read issue. Reported it once to Partner. No retry by this builder, account change or new submission.

STATED by Partner at 5:41 AM MT: the service log reached the committed receipt and Partner's separate stop request returned the same 404. The app ID is logged for support. No more stop attempts. Shutdown UNKNOWN. The app may still run and spend credits despite the completed function. The volume was not deleted.

The eight WebXR visits used 7,393 input records, 247,150 game steps, 16,483 callbacks, 195 sampled stereo poses, 945 frame records including 536 copies, and 82 camera exposures. These totals include repeated title starts, not the length or frame rate of one night. There were 0 moving versus held differences. The [independent decoder](../../tools/lib/relay-guards.mjs) checked 409 images, 15 tablet poses including the probe, 40 Statue control comparisons, 138 pursuer comparisons, 15 case pairs and 11 black pairs. It rejected 15 deliberate changes. Three software controls checked matching rule history without comparing hardware and software colour.

| Record | Commit, tree or SHA-256 |
| --- | --- |
| Previous records | 5c1bbfdc242c6009b8e7504f0b94aa92bab53460 |
| Installed game | da3dbcd4b1168befa57a5d65c0e06099e1c55837 |
| Game tree | 4dcb59a4fb464e720d9f69607cb780dcdadbed63 |
| Package | ad543f02a33d54e978ff9c03483a964c1e192de0e2ce54395e6a284f0da60aca |
| Stage | 6a78ccce37d5f9bb43bf09502d25afbfd27f12a3adc2993a544cce0f827b0f88 |
| Programs | a5e522d9a63da49bfb8b6d117b8b514787a2f64e8c0969190acb19cadd435a6f |
| Locker controls | 18a6ae7d31e8eb83ee10bb8a9fbb307d4110fd09a2f7473322d6d03b9a80f33a |
| Successful controls | 8933d9febae556d681fe3a019136f14b9a59b5f314279d011fd8d95601031d46 |
| Software | 3cc64ebc7ac0546bba272ebd5326af6af5c0eab0a081df32d11e71120b0c76af |
| Card readback | e60a3292886d8ea68fe302bce299947ed116268443ea8046780097c9242d575c |
| Receipt | 3882a915cafade3dacbee1b5ae310cd07816d1be9a290cbec0d2f858c9d13826 |
| Managed visits | 9f00abff2f3d84ecc0387e80b71af50be12d7dbaf8705c42b881ffb4163a2440 |
| Shared stereo samples | 2c52423afbc5cdec5a31c13d8244ee6944ad94cd41895dabfcc2c08a3d61a233 |
| Hearing | b969ca2c5d759a67833382fb376a25f3031125455b92ad89ad29e243878bf548 |
| Pixel checks | 6dcfb2a01ea319236035501e51ad9798ed5d35bff421d982dceaf2af3b48c98c |
| Findings | 628b379a6f70eaa74654f4f3b6e980ceb4d441dbe4217c298b8f251417bc4613 |
| Independent measurements | 3b6fc5c437296ba3508ec2df45db2908cfd411e163762cea26bdada679b7bf8e |
| Rejections | 3d1fdf5701d6ab285da97f3cc975096313b00cb28ed708417997d83024dcfe99 |
| Rules-only endings | 414b00a9862fa12d95f5d6117e118ae3586cff1283248007c0b38472bc293c17 |
| Pictures | 9382a21d22cbbe31d5f783b765dcc97064602f6fc184d605ab2416062a97d592 |

## Keeping the recordings

MEASURED: the first result read reached the local disk guard before writing. The second read of the very same completed call returned the identical receipt and file counts. Both checks kept the 2,101,248 KiB floor. To make room, past508.mjs stored 3,289 detached historical text files under out/work in past508.json.gz (970026e91b9ddf89794ebeb32f36fdb94b067fdadd39a5fc1addc7aece069dc8). After checking file identity, retire508.mjs kept 99 with readers or recovery uses directly available and consolidated the other 3,190. Rechecked all 3,289 from the archive. Preserve both scripts and the archive. Recover with past508.mjs restore and the matching digest under a job lock with enough free space. Do not overwrite an existing path.

MEASURED: 417 returned files, 216 distinct contents and 86,596,414 logical bytes. Of those contents, 39 matched earlier images exactly. The receiver calculated 47,468,544 bytes for the rest rounded to filesystem blocks. Rechecked every path, size and digest. Do not edit the linked files in place.

Preserve [earlier work and recovery data](lead-1125-glass.md#keeping-the-recordings). The Git pack consolidation verified all 860 objects and unchanged refs (out/work/deltas508.json 8b6b8e989e0a300d56db808eb017cee79c6dbb543aad5bb7f190b9dd69bb560d). The native sparse checkout omits another 68 historical JPGs, 1252–1319, on this machine only. All remain tracked, in Git, checked individually (view508.json b8e1b4ee163c2b5b1e3054750b0c699875eb8be8a26bbadb0019c36357c2511a). No remote picture was removed.

Keep out/work/proofpack508.mjs and proofpack508.json.gz 15225c37f3a95f3ac0be4792cd104872e364c874c28b391a17f3b8e03e939fb3. Verified the exact reconstruction of 98 detached proof and transport copies using the committed JPGs and their archived differences. Recover with the restore operation, the matching recorded hash and sufficient free space. Use the matching commit for historical QA.

## Next playable step

R662: take night 1180 through its ending in the installed browser game. Begin at the title and replay all 1,212 successful controller samples through step 41149 unchanged. Continue with the flashlight and tablet down. Compare staying at the case, turning to watch the aisle, running back and sneaking back. Use the actual night and ending clocks. Check any pursuit, first visible danger, last stride, contact, black, dawn doors if earned, report, return to title and one fresh start in both eyes on the managed GPU. Keep a losing branch as well as any win. No forced gaze, teleport, saved state, steering assist, skipped night time, placement, retiming or tuning. Do not count a rules-only result as a rendered win.
