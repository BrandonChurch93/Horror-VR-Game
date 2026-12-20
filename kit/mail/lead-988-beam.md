# The last repair in the Armour hall

Dec 20, 2026 · Lead 988 · Rough Phase 5 · [R478](../REQUESTS.md#L969)

MEASURED: In two desktop runs of the same night, the guard finished all three repairs. What changed the ending was when the guard switched off the flashlight at the last panel. At four seconds the guard got away. A quarter second later the Lamplighter started hunting and caught the guard at 4:48 AM.

This is one route on seed 32, not a general safe time for the flashlight. No game rules, controls, actors or lighting changed. The recording uses the [accepted game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d), not a staged catch.

## Where the two nights split

[Picture 857](../../deliver/Horror%20VR%20Game%20-%20857%20-%20Flashlight%20timing%20at%20the%20last%20repair%20-%201280x1600.jpg) shows the same view at 570.75 seconds. The player is still holding E. The reset panel says 0.8 seconds left in both pictures. The upper picture is the first step after switching off. The lower picture is still lit. The next rules update, not the difference in the pictures, decides the hunt.

| Elapsed game time | Off after 4.00 s | Off after 4.25 s |
| --- | --- | --- |
| 566.75 s | Tap F to light the panel | Same |
| 568.75 s | Nearby Lamplighter warning signal | Same |
| 570.75 s | Tap F to switch off | Leave on |
| 571.00 s | Light already off, no hunt | Lamplighter sees the light and hunts. Tap F to switch off. |
| 571.25 s | No hunt | It loses sight and heads to the last known position. |
| 571.50 s | Reset finished | Same |
| 575.50 s | Sneak toward the tent | It sees the guard again, even with the light off. |
| 577.25 s | Still moving | Caught. The guard never reaches the tent. |
| 588.00 s | Hidden in the campaign tent | Night over |
| 719.75 s | Final rules update. Three repairs, win, chain drops. | Night over |

[Picture 859](../../deliver/Horror%20VR%20Game%20-%20859%20-%20From%20the%20campaign%20tent%20to%20dawn%20-%201280x1600.jpg) shows the view from the tent and the chain on the floor. The guard entered with E, not a test shortcut. The [hide event](../../src/sim/night.js#L321) uses the word `forced` to count entries with an awake creature within 20 m of path distance. It is a measurement of pressure, not an instruction. The game returned to the title with the correct report on each route.

MEASURED: The other two repairs finished at 47.25 and 341.25 seconds. The complete plans each contain 236 keyboard and mouse events in 191 groups. Only the time of the final F tap differs. The later run ended after 224 events in 183 groups, so the last eight groups did not run.

The rules read input four times a second, before the next body movement. They counted 16 lit updates on one run and 17 on the other. All 34,636 common body records matched except for the flashlight flag on steps 34,246–34,260 inclusive. All 29 shared camera samples matched. The switch pictures differed at 373,100 of 921,600 pixels. By the picture at 571 seconds both beams were off, **after** the extra lit update. The two pictures at that moment matched.

## Seeing the pursuit

[Picture 858](../../deliver/Horror%20VR%20Game%20-%20858%20-%20Looking%20back%20during%20the%20Armour%20hall%20chase%20-%201280x1600.jpg) compares two separate visits 1.75 seconds before the catch. Looking toward the tent shows the glass case and the doorway. Looking back shows the Lamplighter rounding the case. The amber light on the floor moves with it.

MEASURED: When the guard kept looking ahead, the Lamplighter was behind the camera in all 26 samples between the start of the hunt and the last free step. The actor was enabled, outside the camera's view and not drawn. That is different from a creature in front of the player disappearing in the dark. The catch turns the view to the head. Both the turn and impact samples included the head but put the bulb below the frame.

To see the pursuit without changing the first comparison, I made a [separate turn](../../tools/lib/last-beam-glance.mjs) from 574.5 s. The guard kept Z held and switched from W to W+D, D, S+D and S as the mouse turned. No camera replacement or correction of the player's position. The first 34,470 poses were identical to the late run. Through the catch, the maximum difference in floor position was 0.000012786653284553582 m. Detection, warnings, events and title report matched.

The [reader](../../tools/lib/last-beam-review.mjs) checked pixels near the bulb in the actual uncompressed picture, not just where the model should be. At 2, 1.75, 1, 0.5 and 0.25 seconds before the catch it counted 265, 256, 435, 735 and 591 amber pixels in each respective 32 × 32 area. These are colour counts, not scores. On the last free step the head was partly in view but the bulb was not.

## Preview 03

MEASURED: Four seconds of silent, continuous gameplay. I played the turned route again from the title, this time recording every other 60 Hz body step from 575.25 seconds. The full input, path, detections and ending agreed with the turned visit. The file has 120 frames at 960 × 540 and 30 fps. This is the output rate, not a hardware speed test.

- Frame 0 starts after the guard has turned. The flashlight is off. The Lamplighter's own light reveals its approach.
- Frame 60 is the start of the caught state, at two seconds in the clip. Frame 72 is the hit cue, 0.4 seconds later. The test was muted.
- Frame 102 is the last picture of the face. Frames 103–119 are the game's blackout. No duplicate nonblack frames. The title is checked in the separate still visits, not cut into the clip.

The limbs still look like blocks. The close-up washes out to a pale head and a rectangular mouth. Keep the pursuit as a timing reference, not the face as finished art. This is neither a Film render nor the Phase 7 preview. UNKNOWN: physical Quest behaviour, player reaction, audibility and how the final creature will read.

I inspected all four frame grids and native frames 0, 30, 53, 59, 60, 66, 72, 102 and 103. The three pictures use pairs of unbrightened 1280 × 720 views with captions outside the game. I inspected the complete JPEGs, the twelve full-width sections and all three 390 px versions. The small in-game prompts are hard to read on a phone.

FFmpeg 8.0.1 left transfer and primaries unspecified. A [stream copy](../../tools/lib/last-beam-decode.mjs) set BT.709 without encoding the video again. The compressed media and every decoded frame, timestamp and duration stayed the same. Sharing then added 12,855 bytes of provenance metadata and shifted seven media offsets. The attached MP4 has a different file hash but the same media and 120 frame hashes. The attached JPEGs matched their originals pixel for pixel after decoding.

## Reproduction record

MEASURED: [Replay instructions](../../FLOWS.md#what-happens-if-the-last-repair-stays-lit). The base list is the [earlier QA 1 route](lead-938-sunrise.md) without the new taps. The two complete command lists agreed with [lead 987](lead-987-intro.md#next-check) before the new visits. Recorded on Chromium 159.0.8154.6 with SwiftShader. Each visit verified 127 local responses against the 130-file distribution. No external assets or live service needed.

This is automated desktop play, not QA 17 by hand. The harness uses fixed steps. A trusted Enter press starts the night, then synthetic keyboard and mouse events go through the game's input handlers with pointer lock. No player brain, save-state load, selected ending or position changes from the recorder. Lock arrived after Enter release on the late run. The reader allows either order for that release alone, never for movement or the start of play.

The [comparison](../../tools/lib/last-beam-read.mjs) checked the whole paths, rules updates, event logs, endings and views. The replay arithmetic used a blank browser page for trigonometry to account for small differences between engines. Nothing changed in the running game. The [negative checks](../../tools/lib/last-beam-challenge.mjs) rejected 45 altered records and accepted the untouched records before and after. They did not repeat the game captures.

| Git object | Identifier |
| --- | --- |
| Playable source | `2c933e753ff86414a99db8c0cdd0d94e9ebc8b7d` |
| Playable tree | `de2d0d124f377889e7bf4cbf436533475ab5aa27` |
| Accepted merge | `d14515d831d5c7d7eef09f3d071590391dbff706` |
| Parent records | `73f7eca65de487506e5131f46b78a4eac61dbb18` |

| SHA-256 | Identifier |
| --- | --- |
| Distribution | `f1b1775111d01fc4f5476daaee4d08978d259dac8189f6d2dbf808ce968c6986` |
| Compiled script | `e10ca170e327df5cdeaeb3f96534cd82b963af5495f2ed0b92414cf19dca5e77` |
| Base input file | `146fd28fb3c5e72bd690427c7c3cc363a0bb8d23e40bce5a6c154d66d3700219` |
| Earlier pair of plans, compressed | `fbd18a591cd948773687c6ff3d06234bea88746aee11ae0c46069a2ae85c65ef` |
| Complete 4.00 s input | `1b9dba2e9e21953e513d515a83cefc170c6cafcb450cbc022eed0a2d96ffc72b` |
| Complete 4.25 s input | `8114629945c2bebdc5c45cac8fcd4cbf3241eb178b8751b7105c2ea106f7433e` |
| Complete turn input | `80ca4983725375852c18e08c5cd337d8122a61d8cc5178759fd1125387ad5f97` |
| 4.00 s sent commands | `1b9dba2e9e21953e513d515a83cefc170c6cafcb450cbc022eed0a2d96ffc72b` |
| 4.00 s page | `c1354d200150e4554764ddc04d0e65889438ce9043b7beeddbf736cd0756acf7` |
| 4.00 s views | `8b0afa2e135dbde56f54c2cc177466fe0d3b661ea937a6c0004b481e4bcb1d68` |
| 4.25 s sent commands | `03f8354afee6e7503d543ef78d2520afbf6092911535ec241b2b23dfd0a585fc` |
| 4.25 s page | `befe04b842cadaa82aa6693083beae1ac51f07c51be62558a1e6dd7a9f01e539` |
| 4.25 s views | `57f6f17f488408d016c4375678902a32d3c5d459d8b492664400c429ea59829f` |
| Look back sent commands | `754d40168b79b3eb5fb59ed7daa17477bc4edb8bb9902fedbfec93ad5243f12a` |
| Look back page | `e03c2ca511543e207decad85ed28efab1c9b0013062a72e3efdf971014384605` |
| Look back views | `c6e0e0387c874195d345ad1a436feec47bb6b8c0f9d980b677053e89bfa73696` |
| Pair comparison | `deeedbd3fd025dcaf57fdd0f62f3238b2e73afb48897387aa3ea50f1859d9c86` |
| Turn comparison | `f8371274f5a7296e95629f66db07cbb0ce77bf3579a4381af29855d81134a03a` |
| Picture record | `0b12afba87b926554ffa105e2f29755fe9b28e3ad1c422dcccbc1c1a32ad0f21` |
| Frame record | `1cc3a10ea356fe3a2db28f86b6530dd7624c3d13c4386964881a0aa7afe18edd` |
| Original encode | `21f678b5285bad793122178b627db135370516b61740d4a0b4c6a3d1a495d7f4` |
| Reversible colour record | `a4c06f6377de4a3bc8d74ca22667ac3d50313ab29eccfc818c0baac732a8e5dc` |
| Tagged Preview 03 | `72b47c2d524c84db8359b01ec072a30684be5893e5523126d60fd6fd83d1a1a0` |
| Decoded comparison | `d42d4b69afeb4e527fa726f8215e9f13312c288b1e4d5c532e596b10edaf5589` |
| Shared Preview 03 | `4685245235d53955e8732aad451a87cef58cc68530c66b4c9f3e074dbc0ff314` |

## Next check

[R479](../REQUESTS.md#L971): can the guard see the Lamplighter, break into a sprint and still make the tent? The [three forecasts](../../tools/lib/last-beam-sprint.mjs) below use the model only. All reached dawn with three repairs. None has yet been verified in the compiled game.

| Start sprint | First changed step | Hidden in H12 | Lamplighter gives up |
| --- | ---: | ---: | ---: |
| 575.50 s | 34,531 | 579.75 s | 587.00 s |
| 575.75 s | 34,546 | 580.00 s | 588.50 s |
| 576.00 s | 34,561 | 580.25 s | 588.75 s |

Use the latest of the three starts, 1.25 seconds before the recorded catch. The full 192-group input digest is `4af2880c5ef13c2fac7fcbe0b3d46f52d96590c05eaf5e0b86c27a61de2c86da`. Start a new desktop night from the title with those inputs. Compare through step 34,560 and the rules reading at 576 s against the saved turned visit, not a recreated control.

Release S and Z, turn and run with Shift for 2.5 s, then walk for 0.25 s, stop and press E. Check what is actually on screen at the turn, the instant the old catch would have happened, the tent prompt, entry, hiding and the end of pursuit. Verify the chain and title report if the guard survives. Record any failure rather than moving either actor or changing the rules. Keep the saved comparison and Preview 03 intact.
