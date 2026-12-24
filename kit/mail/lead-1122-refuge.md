# What the Listener heard after the Storage repair

MEASURED in emulated WebXR, Dec 24, 2:48:44 AM MT. The Listener caught the guard before the grip on the sprint and during entry on the earlier walk. Sneaking for two more simulation steps (1/30 second) kept the next footfall out of hearing. The Listener did not resume pursuit. The guard took cover on a fresh squeeze. On that quieter route, leaving the left hand open also kept the guard alive outside the hide through 157.25 seconds. The test shows when the Listener heard the guard and how to enter cover. It does not show that the grip saved a life.

The [input recording](../../FLOWS.md#leave-the-repaired-storage-valve-under-pursuit) continues the [walk to the valve](lead-1121-flood.md) from the title on seed 1180. These are tests of the existing game. The Listener remains a stand-in. No gameplay, art, sound, difficulty or release change.

## Pictures

MEASURED: three 1280 × 2100 JPGs. Each row is the moving game image in both eyes, not a comparison draw. Read down each sheet. Each starts on a different attempt.

| Picture | What to look for | Game steps from top to bottom |
| --- | --- | --- |
| [1321 · Sprint](../../deliver/Horror%20VR%20Game%20-%201321%20-%20Looking%20back%20on%20the%20sprint%20from%20the%20repaired%20valve%20in%20emulated%20VR%20-%201280x2100.jpg) | The Listener stand-in comes down the lit aisle, passes under the grip prompt and reaches the guard before the left hand closes. | 8013, 8066, 8086 |
| [1322 · Interrupted entry](../../deliver/Horror%20VR%20Game%20-%201322%20-%20Listener%20stand-in%20catching%20the%20guard%20on%20the%20way%20into%20the%20sheets%20in%20emulated%20VR%20-%201280x2100.jpg) | The left glove takes the edge. At first contact the guard faces the figures, not the Listener. Its head fills both views later in the lunge. | 8579, 8611, 8611 + 18 |
| [1323 · Quieter approach](../../deliver/Horror%20VR%20Game%20-%201323%20-%20Left%20grip%20and%20the%20view%20from%20among%20the%20sheeted%20figures%20in%20emulated%20VR%20-%201280x2100.jpg) | A miss, a sidestep and a fresh squeeze. Look low in the opening for the Listener on patrol, above the exit instruction. | 8564, 8580, 9166 |

The [picture builder](../../tools/lib/refuge-stills.mjs) keeps the two 640 × 640 images at their native size and adds captions above, without brightening the picture. The separate silent Preview 06 shows another night. It is not footage of this chase.

## Two steps at a sneak

Here a step means one 60 Hz game update, not a footfall. The two walking starts are 1/30 second apart. The game checks one footfall between them, at step 8325.

MEASURED: the [route](../../tools/lib/refuge-route.mjs) starts at the title, gets out of the cloakroom and turns the Storage valve with the left glove. The same 335 input packets, 7,833 player steps and 523 callbacks bring all four routes to the same place. J4 was fixed at 125.25 s. At step 7637 the second line on Camera 1 reads “Nothing broken right now.” Storage and the Service corridor are dry. At 7833, 130.5 s on the rules clock, the Listener is still hunting. The wardrobe H3 is shut. H4 among the sheets is available.

The guard turns east, runs or sneaks around the end of the rack, sidesteps south and goes east again. On the sprint the guard looks back, compensating with the left stick. The [step check](../../tools/lib/refuge-check.mjs) measured 13.733333 m of free travel before the sprint catch and 13.916667 m on each of the three slower routes. Largest free step: 0.066667 m running and 0.033333 m otherwise. The automatic entry is separate. It moves the guard 0.552593 m on the interrupted entry and 1.283442 m on the successful one. No teleport, saved state, moved enemy, injected use event or skipped approach.

| Action after turning | Dry steps heard / emitted | What the Listener did | Last player step |
| --- | ---: | --- | --- |
| Sprint from 7858 | 15 / 15 | Followed the run to the sheets | Caught before gripping at 8086 |
| Walk from 8324 | 15 / 47 | Searched at 8145, hunted again at 8325 | Caught while entering at 8611 |
| Walk from 8326 | 0 / 47 | Searched at 8145, gave up at 8745 | Hidden at 9436 |
| Same, omit fresh squeeze | 0 / 47 | Same search and return to patrol | Still outside at 9436 |

The [hearing check](../../tools/lib/refuge-pressure.mjs) finds matching rule events through 8310 on both walks. At 8325 the first guard is walking, with a 9 m hearing radius, while the second is still sneaking, with a 2.5 m radius. Only the walk updates the Listener’s target then. At 8340 both walk, but the second guard still goes unheard. The Listener’s last hearing time on both quieter routes stays at 125.25 s. The recorded distances are after movement, not distances at the instant the sound is tested. This is one repeatable difference in pace, not a universal two-step safety window.

Only the completed entry gave a quiet cloth event at 8655. Neither walk started a second chase sting. Both catches scheduled the hit 0.4 s after the scream. These are game events. Sound playback was off.

## The left hand

MEASURED: the first squeeze missed the 0.14 m grip radius. The gap was 0.169967 m. The guard moved 15 cm to the right over nine player steps without changing the controller pose relative to the body. The closed grip did not activate on crossing into range. A release and a new squeeze at a gap of 0.037268 m took the edge. H4 is a quiet grip action, not the cloakroom slide. The grip fires at 8579 on the earlier walk, 8580 on the later one. Both send the request on the 8580 rules update and start entering at player step 8581.

The earlier walk ends in a catch at a separation of 0.679478 m on the 8610 callback. On the later walk the game records a hide at 8655. “Forced” in that event describes a threat within 20 m. The left grip, not a test override, requested the hide. The body becomes hidden at 8656, and the flashlight goes out at 8657. The last view has a real exit prompt: “Left grip on the edge: get out”.

Changing only the left squeeze at 8580 and 8581 kept the guard outside with the light on. The nearest sampled patrol distances after leaving the valve were 3.55662 m at 9165 while hidden and 2.276976 m at 9150 outside. Both guards were alive at 9436. UNKNOWN: what happens next or how this feels on hardware.

## Contact and lunge

MEASURED: [the game](../../src/xr/index.js#L312) already discards a leftover entry fade if the guard is caught at the cloakroom rail. That exception is specific to H21. In Storage the guard was still entering H4 when the night stopped. The last full entry cut on this attempt was at 8606. Five steps later the first catch picture still had 13/18 of the cut. The separate final black was off at age 84 and on at 85. The night clock remained at 143.5 s. Each image is keyed by game step and catch age, not just the frozen night time.

The entry fade darkened the sheets and gloves. The Listener was outside both eye views at contact and one step later. Removing that fade alone would not put it in those frames. Six catch steps in, part of the body reached the lower edge in both eyes. The first sampled head signal was at +12. The fade was gone at +18. On the quieter route, the patrol appeared low in both eyes at 9166. The last sample at 9436 had no Listener pixels even though the model projected into both views. What blocked it there is UNKNOWN.

MEASURED: strong pixels in each eye. The head region is part of the total. Steps after contact refer to the catch animation, not a later time on the stopped night clock.

| View | Entry fade | Listener, left / right | Head region, left / right |
| --- | ---: | ---: | ---: |
| Early walk, 8611 at contact | 13/18 | 0 / 0 | 0 / 0 |
| +1 | 12/18 | 0 / 0 | 0 / 0 |
| +6 | 7/18 | 2,301 / 1,777 | 0 / 0 |
| +12 | 1/18 | 58,187 / 54,839 | 4,967 / 4,965 |
| +18 | 0 | 174,382 / 172,087 | 163,360 / 163,523 |
| Hidden, 9166 | 0 | 4,473 / 4,506 | 639 / 651 |
| Hidden, 9256 | 0 | 713 / 777 | 0 / 0 |
| Hidden, 9436 | 0 | 0 / 0 | 0 / 0 |

On the sprint at 8066 the prompt removed 9 Listener pixels on the left and 8 on the right, none in the head region. It also changed the colour of other pixels. At 8081, 2,201 of 16,384 prompt samples projected past the right edge of the left eye, and 1,211 past the right edge of the right eye. This is a separate issue from the entry fade.

The [image check](../../tools/lib/refuge-pixels.mjs) compares live readback to a held redraw, omits just the subject at that pose and checks the restored picture again. A strong sample means a change greater than three levels in the arithmetic mean of RGB. Head counts use the projected head region, not a claim that a face can be recognized. The [independent counter](../../tools/lib/refuge-guards.mjs) splits the saved pairs again, checks the live scanlines and recounts the Listener and the grip. No diagnostic layer substitutes for a live image.

## Cloud check

MEASURED: one managed Tesla T4. App `ap-JEfhxisBCK8JAX814FS1jS`, call `fc-01MAKPGD6PG3DT0QSHPVJ003PK`. Volume `horror-vr-refuge-504`, receipt `/9b1e0e6375258ff765344459ca96b6fbe2dfdfc0/receipt.json`. The receipt lists every path relative to its own directory. Chromium 140.0.7339.16, ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). The renderer and readback check passed and the first live stereo pair at 7637 verified the raised tablet before the chases. The launcher timed out waiting for its final log lines, not the result. The [collector](../../tools/cloud/glance_result.py) retrieved the original call. No second submission. All files checked and stop confirmed.

Five visits. 1,885 controller packets, 43,206 player steps, 2,885 rules callbacks, 72 stereo poses, 433 frame records including 225 copies, 25 camera updates. 213 returned files, 144 distinct contents, 40,632,436 logical bytes. 5 earlier identical images linked after comparison. New blocks for entries: 32,636,928 bytes. No live-to-held drift. No comparison of software and GPU colours and no claim about Quest frame rate.

Five software controls and five independent rules replays. The first software check stopped on sprint callback 524. Against the independent replay, the maximum body position difference was 1.0658141036401503e-14 m on the software sprint and zero on every other path, including the T4 sprint. The [comparator](../../tools/lib/valve-glance-check.mjs#L145) applies the existing split-replay bound to the guard’s north coordinate and dependent distance on this sprint from 7860, not to game events. Rechecked the original logs without recapture. Thirteen changed records were rejected on each renderer, including a missing release, invented hearing and restored water. The separate view check rejected 10 alterations, including a swap of the left and right eyes and a lunge mislabeled as contact.

The paired check compared 2,885 callbacks. Only the compensated sprint differed in the hearing trace: 16 north coordinates (maximum difference 1.0547118733938987e-14 m) and 14 derived distances (maximum 1.0658141036401503e-14 m). Both raw hashes are retained. All hearing events matched. The check rejected five additional changes: excessive north or distance drift, a change to east, a false hearing event and a north change on the walk.

| Identity | Value |
| --- | --- |
| Previous records | 2a0882d0fd44c9dc7e86e80c90694c96254f4df9 |
| Installed game | 9b1e0e6375258ff765344459ca96b6fbe2dfdfc0 |
| Installed tree | 62890cf48ff63f4ee0f4aadc05340d0dfbbeeaab |
| 135-file package | cc2f657406d8178725fb1bf3949ade325db853abdb22100fa6a460dda31e379f |
| Stage | a6dd1b499bee78ae63f69065bdec3f4c9b3d60140cbee74abb8f55efc79aef25 |
| Controller programs | a3762fed04fdeb7e000c792469e9ff3565725d9a15c3bb10f051e1e6fc21d322 |
| Rules and grips | 76949ce52ce96dd93c62d51f136d36aa9914f136acc7a7a0fb555145082a00e8 |
| Software comparison | b10e8904ccb8781b0a6bb39f8bb4ddd756f14e35686a46bf29a9afd9d54985ac |
| Earlier repaired state | 4925c9c9ecafdb4283a49133840806b859da52ed974154c7154aa46a9c3aa7fb |
| Earlier callbacks | 576b1f61a084d9ca7da1e44168be5e1f6b2765c5170e752eb101c7dfbffd174e |
| Software hearing | 14a214d07ed85c1d75d485f386ad47a7f5e21b5d1e5c0d3356a5fc3d2e70b834 |
| T4 hearing | fb5c5e6bc5be914fe1d0d752c0ab9b394ef96354ef76e3032870958cf416e7ed |
| Paired hearing comparison | 8b2cc20c4c6987b6601079dbf7a6da6e5365491ec005af2aec8702e4639e182c |
| Altered pressure records | d74a3eedcf76e1fa510349aebb70f4cfc5fd8b4e6b883527c881e28049bf7f44 |
| Cloud receipt | c9670f9e64b987f31ffb678e95eeb95c0b6983764c10332d9d9dfc83ec9033ec |
| Visit statistics | b7d2c0f020b26a919d2ccb30322093fe903535954ce7304883c275f2d8b4d2ad |
| Pixel evidence | e3cc53587006bc6bbfdc905f987d59bc4c5bdb76db50252815e7a52d658edfb4 |
| Independent eye counts | 257210a58a2083e48af465984af14e91b968dd708bae0e83e0f8c0127bdd8bcf |
| Rejected view changes | ca4d23eb5ce600a505059224bc4b069a1becd7edf7938b310e91b8c115ba5aa5 |
| Picture record | a8f9190b9965f92212e11a1f222727e57243ed3e4090b10d4b948b1d1f1c09db |

## Keep the earlier runs

MEASURED: checked 303 groups of identical files across 912 scratch paths and 57 groups across 153 more. Retained every path and rechecked 449 and 54 seal entries. Keep the two local catalogues and their scripts. Restore independent copies before any edit. Catalogue SHA-256 values: 385cfdf2b841829c93e9f6d716986e2b01ab00e417efcf759409063931915749 and 40bbc5c533ba84e0f86aba68f6fc909ca8fa41e32c766ab04a7eaa4eae35ba8d. Keep the [previous frozen checkouts](lead-1121-flood.md#keep-the-earlier-runs). All earlier replay programs from hunt496 through flood503 matched their archived hashes.

Packed 557 previously pushed Git objects locally. Reread all objects in full and verified their SHA-1 and SHA-256 digests and unchanged refs. Kept the packing receipt a606b87d2a1c01ab7433b91654365a88f432b65c97b4631ad08694652246c18e. No branch or history rewrite.

## Next playable step

R658: test clearing only the unfinished entry fade when the Listener catches the guard among the Storage sheets (H4). Repeat night 1180 from the title, both walking starts, the miss, the open hand and the sprint. The Listener is outside both eyes at contact. Measure body and head separately at the +6 and +12 samples, not just the bright lunge at +18. Compare both eyes at matching poses on one managed GPU. Preserve all body and safety cuts, normal entry, final black, contact timing and the H21 correction. Recheck the 666 control and other hiding places. Keep the sprint prompt overlap at 8066 and the right-edge clipping at 8081 as separate controls. Keep the original if the trial exposes scenery through a wall, weakens a cut or fails to help the in-view catch. Then continue the surviving night from cover, checking why the patrol disappears at 9436. No forced view, teleport, spawn, copied state, injected event, enemy change, retiming or global light change.
