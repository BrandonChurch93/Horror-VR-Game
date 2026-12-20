# A sprint to the campaign tent

Dec 20, 2026 · Lead 989 · Rough Phase 5 · [R479](../REQUESTS.md#L971)

MEASURED: The guard saw the Lamplighter, turned and ran 1.25 seconds before the earlier catch. This time the guard reached the campaign tent, stayed hidden through the search and made it to 6 AM with all three faults fixed. The guard took the same risk with the flashlight in both runs. The escape did not require a different repair, a new hiding rule or a change to the creature.

This was automated desktop play on seed 32, not a human reaction test. The [earlier catch](lead-988-beam.md#seeing-the-pursuit) is the saved look back, not the straight-ahead flashlight test. I kept that recording and started a fresh night at the title. The player used the game's keyboard and mouse controls. No pose, sight line, camera or outcome was set by the recorder.

## When the guard got away

The inputs matched for 183 groups, 228 events after Enter. All 34,560 preceding movement records, 2,305 rules readings through 576 seconds and 24 common display samples agreed. The guard had already finished the last repair at 571.50 seconds. The Lamplighter was chasing again with the flashlight off.

| Game time | What happened in the sprint |
| --- | --- |
| 576.00 s | The Lamplighter could see the guard. After the rules read that pose the player released S and Z, pressed Shift and D, and turned with the mouse. Movement 34,561 was the first change. |
| 577.25 s | In the old visit the catch began here. In this one the guard was still running, still seen, 3.934 m from the Lamplighter in a straight line. |
| 577.50 s | It lost sight of the guard and went to the last known position. |
| 578.50 s | The player released Shift and walked the last half metre. The tent prompt was visible. |
| 578.75 s | The Lamplighter started searching. The player stopped and pressed E. |
| 579.00 s | The rules received the request to hide in H12. The body began moving into the tent. |
| 580.25 s | Hidden. The prompt changed to “E: get out”. |
| 588.00 s | Closest sampled approach while hidden and hunted: 2.341 m in a straight line, 6.38 m by the walking route. No sight of the guard. |
| 588.75 s | The hunt ended. The nearby warning continued through 595.50 s. |
| 719.75 s | Last rules update of the night. The chain dropped, and the title reported a win with all three faults fixed. |

The 2.5 s sprint covered 9.911 m in 150 moving steps. The next 15 steps covered 0.500 m, then the guard stood still for 15 steps. Entry covered 2.617 m in 72 moving steps out of 75. The first fully hidden step did not shift the guard again. The largest horizontal step in this whole sequence was 0.0667 m, rounded. No teleport.

MEASURED: The game drew 12 parts of the Lamplighter immediately before the turn, including its head and bulb. The three uncompressed 32 × 32 samples at the bulb contained 265, 256 and 308 amber pixels. On the 14 checked views after the turn the creature was outside the picture. This does not test every possible sight line or prove the finished creature is easy to recognise.

The “E: hide in here (Campaign tent)” instruction was on screen at step 34,725, before E went down. Only one hiding request reached the rules. The [`forced` flag](../../src/sim/night.js#L321) counts a completed entry near an awake creature. It does not put the player into hiding. The search continued for 8.5 seconds after entry was complete. No exit input was sent before dawn.

## Preview 04

MEASURED: [The capture](../../tools/lib/last-beam-motion.mjs) starts at 575.25 seconds, with the Lamplighter in sight. It follows the guard into the tent without a cut. It ends inside, while the Lamplighter is still searching. The rest of the night ran to the title in the same session but is not in the clip.

| Frame, starting at zero | What to look for |
| --- | --- |
| 0–22 | The approach. All 23 source pictures match Preview 03 pixel for pixel before compression. |
| 23, 30 | The mouse turns the player about 90° twice to run away. The first turn is where the two previews diverge. |
| 38, 45 | Corrections of about 45° and 15° bring the tent into view. |
| 60 | Preview 03 enters the catch here. In Preview 04 the guard is running down the hall. |
| 95, 105 | The offer to hide appears. Ten frames later the player looks down and presses E. |
| 113, 150 | Entry begins. The game turns the guard to face out. At frame 150 the guard is hidden. |
| 179 | The view still looks out of the tent. The flashlight has stayed off throughout. |

The two big turns look like cuts. The [input comparison](../../tools/lib/last-beam-split.mjs) traced all five changes of view during free movement to individual mouse events. Every pair of consecutive video frames is two movement steps apart. The camera turn during entry belongs to the game, not to a sixth mouse event. The pictures show why a successful escape is not yet a take for the trailer.

- [Picture 860](../../deliver/Horror%20VR%20Game%20-%20860%20-%20Lamplighter%20in%20pursuit%20and%20the%20sprint%20through%20the%20Armour%20hall%20-%201280x1600.jpg) pairs the view just before the first big turn with the view at the old catch time. The amber bulb is clear against the floor. The stand-in has a round head and rectangular limbs.
- [Picture 861](../../deliver/Horror%20VR%20Game%20-%20861%20-%20Campaign%20tent%20prompt%20and%20the%20view%20on%20the%20way%20inside%20-%201280x1600.jpg) shows the invitation to hide and the view while crossing the opening. The green frame is a temporary marker. The entrance is dark, and the prompt is hard to read on a phone.
- [Picture 862](../../deliver/Horror%20VR%20Game%20-%20862%20-%20Hiding%20from%20the%20Lamplighter%20and%20the%20night%20report%20at%20dawn%20-%201280x1600.jpg) shows the Lamplighter outside the tent and, separately, the report at the title. The caption identifies the outcome even when the title's small text is hard to read. There is no jump to dawn in the video.

MEASURED: Six seconds, 960 × 540, 30 fps, silent H.264. The encoder set BT.709. [Decoding](../../tools/lib/last-beam-decode.mjs) found 180 distinct pictures in order, all with the expected presentation times. The largest mean absolute RGB difference between a decoded 64 × 36 thumbnail and its source thumbnail was 1.4053 or less on a 0–255 scale. No second encode or colour repair.

I inspected all 180 frames in six grids and frames 0, 22, 23, 30, 38, 45, 60, 104, 105, 113, 127, 150 and 179 at native size. I checked each complete JPEG, four full-width strips per picture and a 390 px view. Motion was not watched at normal speed. This is a gameplay preview, not the Phase 7 film or a real-time frame-rate measurement.

The original movie was 3,332,737 bytes. The sharing copy is 3,345,592 bytes: a 12,855-byte provenance box and four adjusted media offsets. The compressed media, decoded frame hashes and timings matched. All three shared JPEGs matched the inspected pictures by decoded pixels.

## Reproduction record

MEASURED: [Run instructions](../../FLOWS.md#can-the-guard-still-reach-the-tent-after-looking-back). Chromium 159.0.8154.6, SwiftShader, desktop graphics. Each new visit started with Enter and checked 127 responses. The remaining inputs were synthetic keyboard and mouse events under pointer lock. The game used its own movement, collision and night rules, with no player brain. The stills visit recorded 115 observations and 19 pictures.

The [route check](../../tools/lib/last-beam-escape.mjs) compared the sprint to the saved loss and to the earlier [input forecast](../../tools/lib/last-beam-sprint.mjs). The recording visit independently reproduced all 192 command groups, 247 events after Enter, 43,186 body steps and 2,880 rules readings, including the same detections, history and result. The [negative checks](../../tools/lib/last-beam-escape-test.mjs) refused 31 single changes to the evidence, including a position jump, a hidden prompt, a wrong repair count and a stuck chain. Both original visits passed before and after the changes in memory. No control visit was recorded again.

| Git record | Identifier |
| --- | --- |
| Playable source | `2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d` |
| Playable tree | `de2d0d124f377889e7bf4cbf436533475ab5aa27` |
| Accepted merge | `d14515d831d5c7d7eef09f3d071590391dbff706` |
| Parent records | `c69f326e19d17ea095cecd6f70f4e784d97a2b50` |

| SHA-256 | Identifier |
| --- | --- |
| Distribution | `f1b1775111d01fc4f5476daaee4d08978d259dac8189f6d2dbf808ce968c6986` |
| Compiled script | `e10ca170e327df5cdeaeb3f96534cd82b963af5495f2ed0b92414cf19dca5e77` |
| Saved look back | `f8371274f5a7296e95629f66db07cbb0ce77bf3579a4381af29855d81134a03a` |
| Earlier sprint forecast log | `4e74b8ffb628d840742da8111f31102d222bb49db8ad5d9fe0e36ea438433835` |
| Shared input prefix | `754d40168b79b3eb5fb59ed7daa17477bc4edb8bb9902fedbfec93ad5243f12a` |
| Full sprint inputs | `4af2880c5ef13c2fac7fcbe0b3d46f52d96590c05eaf5e0b86c27a61de2c86da` |
| Sprint page | `d093a3ec4c028d7e7c0a1decb05a519eecacafbfc52137847be13b7a88789d0f` |
| Sprint views | `8e946d9c210c1e5c0a92bd4311a96d66d8bdc1095ffc06f602268e7c00a4cc97` |
| Movement trace | `55b592ea46ca54a096815a076b5f1dfe8b86318df422f69550246de65f751c71` |
| Escape comparison | `639a6db2867d12e70af3a89615583d262480d6196b0c7f38e30c7ae92b0516b8` |
| Negative check log | `6cd19f815958116e9996e0cf2217a5f40a06e1362e9e5ea82061b5719a39f802` |
| Preview 03 frame record | `1cc3a10ea356fe3a2db28f86b6530dd7624c3d13c4386964881a0aa7afe18edd` |
| Preview 04 frame record | `1149063824e189959763f9d760a2d035de7466f159b83ba271be8a210181da03` |
| Source frame and turn comparison log | `99cafb4f2aeba0346b35ae4f66f0d9ae8f91cd6468c2d3715863f87ae45d5431` |
| Original Preview 04 | `42a8a40f6285d53a3acd035ca020c94a174ea8415157be33cbb6ef4de310525c` |
| Decoded comparison | `8139b12849f9a0d748dfd9364458bee40c5f7ab1cf6a5b4cc7fb4c1c22efd4b1` |
| Picture record | `e1153b4ec77edb5d3ced3241b84b1c12e21588dc740a1f1e8af0717dbdf91694` |
| Shared Preview 04 | `f664fed2df1fd6f19b04970d1239e1564fa101a3cb03f3bcd2496e07e167d35a` |
| Attachment check log | `079a09dda295934e8fe1c4b3cae06d3b372cc1cdb65d94d02c2ee3441dcc1619` |

## Next check

[R480](../REQUESTS.md#L973): Can the guard still get away with a continuous mouse turn instead of two instantaneous quarter turns? Keep the saved loss and this escape as controls. Start from the title, match the route through movement 34,560 and the 576 s rules reading, then spread the mouse travel across successive movement steps. Use the game's usual input handlers. Do not rotate the camera separately or interpolate finished frames.

Check the actual heading change between steps, the path around the corner, the moment the Lamplighter loses sight, and whether the tent is offered before E. Record the result even if the guard misses the opening or gets caught. If the guard escapes, verify the search, dawn and title again. This is a test of recorded play for the full-night capture, not a change to how a player's mouse or VR sticks work. Human play and physical Quest comfort remain UNKNOWN.
