# Looking left under the trolley

Dec 22, 7:58:52 PM MT. Job 462. Lead 1080. R604 and the start of R605. Rough game, not a quality round.

MEASURED in the compiled game. The player turned left while the Lamplighter passed less than a metre from the hiding place. The stand-in was then in front of both eyes but completely hidden by the opaque wall used to draw the inside of the hiding place. The trial opening revealed part of the lower body in both eyes, but no head signal at the three close samples. It stays out of the game.

## What the player sees

[1170 · The closest pass](../../deliver/Horror%20VR%20Game%20-%201170%20-%20Closest%20pass%20under%20the%20trolley%20looking%20ahead%20then%20left%20in%20the%20game%20and%20trial%20in%20emulated%20VR%20-%201280x2100.jpg) at 85.5 seconds, [1171 · A quarter second later](../../deliver/Horror%20VR%20Game%20-%201171%20-%20Lamplighter%20stand-in%20beside%20the%20trolley%20in%20the%20game%20and%20side%20opening%20trial%20in%20emulated%20VR%20-%201280x2100.jpg) and [1172 · Crossing the front](../../deliver/Horror%20VR%20Game%20-%201172%20-%20Lamplighter%20stand-in%20moving%20toward%20the%20front%20of%20the%20trolley%20in%20emulated%20VR%20-%201280x2100.jpg) at 86.25 seconds compare three views. Top: original game, looking straight out. Middle: original game, looking left. Bottom: same look with the trial opening. [1173 · Turning back](../../deliver/Horror%20VR%20Game%20-%201173%20-%20Turning%20back%20to%20the%20front%20grip%20under%20the%20trolley%20in%20the%20side%20opening%20trial%20in%20emulated%20VR%20-%201280x2100.jpg) shows the trial only, with 45°, 23⅓° and 0° left to turn. Both eyes are shown side by side, 640 × 640 each. All are player views. Labels are outside the picture. No light lift, comparison redraw or change to the original room.

At the closest pass, look low against the amber floor. The dark legs in the bottom row of 1170 are missing from the two rows above. A quarter second later the forward view catches the bulb at the upper left. The side opening still shows only the lower body. In 1172, facing forward shows more of the figure and the bulb, but the turned view leaves a fragment at the right edge. On the way back in 1173 the first sampled head signal in both eyes is at 87 s, 45° left. The next view is at 87.25 s. By 88.25 s the guard faces the front grip. Nothing in these views establishes whether someone would recognise the creature in time.

## What blocked the view

Use [the earlier walk](lead-1079-trolley.md#same-approach-different-outcomes) for the forward control, not the later catch or the sprint. At 85.5 s the rules put the Lamplighter 0.913 m from the spot. The drawn position still lagged by 0.350 m. It was 1.032 m away at 112.5° left of the original view. A tracked quarter turn put it 22.5° left of centre. The guard did not move. At 85.75 s the drawn base was at the earlier rules position. Bearings are not a measure of what could be seen.

MEASURED: on the closest sample, removing the stand-in changed **no RGB pixel** in either eye looking ahead or looking left. To distinguish a dark figure from a blocked one, take out just the VR hiding shell on the exact left-facing pose. Compare the stand-in present and absent again, then restore the same image. Now the stand-in changed 79,408 / 81,288 pixels above the contrast threshold. The corridor, trolley model, exit lettering, handle and lighting stayed. No diagnostic image was passed off as a player view.

Time in night | Body step | Drawn base relative to turned view | Looking ahead | Looking left | Left, shell omitted for test | Left, trial | Head signal in trial
---|---:|---:|---:|---:|---:|---:|---:
| 85.5 | 5,131 | 22.49° | 0 / 0 | 0 / 0 | 3,166 / 3,171 | 290 / 341 | 0 / 0 |
| 85.75 | 5,146 | 2.96° | 153 / 154 | 0 / 6 | 2,504 / 2,608 | 25 / 59 | 0 / 0 |
| 86.25 | 5,178 | -40.06° | 694 / 478 | 419 / 647 | 1,691 / 1,914 | 571 / 810 | 0 / 0 |

All pairs are left / right. The four view columns count complete 4 × 4 blocks. The last counts changed pixels in the projected head area, not eyes, teeth or recognition. The [existing measure](../../tools/lib/trolley-pass-eyes.mjs) uses absolute change in the mean of the colour channels. Pixels over 3 levels count. A block requires a mean change over 12. Each eye needs at least 12 qualifying blocks with their mean at least 16. A figure may clear the block count and still have no head signal. This test cannot show that a human recognises the final creature.

## One fixed opening

The [proposal](../../tools/lib/trolley-turn-pane.mjs) uses the south face of H9, x 31.6 to 33 m, and the entry line at z 11.4 m. A top of 0.8 m at z 10.9 m was inferred from the grip height. It was not measured from a hem. The eye is 1 m high. The window is in the left wall, fixed to the trolley. It never follows the creature or the head. It adds no lamp and changes neither the front nor the other 22 hiding places. The existing darkening is retained.

MEASURED from the installed room. This trolley is still a closed-looking placeholder, not hanging cloth. There are ten outward triangles on five faces, no bottom, no opening or physical hem. From inside, 538 of 576 sample rays hit the back of a trolley face. The grip measured at entry was x 32.3, y 0.8, z 10.95 m, 50 mm out from the south face. The south side is where the guard came in. It is not evidence for a gap in the back or either end.

Trace 101 positions at 1 cm intervals from the floor to 1 m on the vertical through each of the three drawn bases, from each eye. At the closest sample the trial lets more light through up to 0.51 m on that line in both eyes. A quarter second later it reaches 0.53 m. At 86.25 s the trial changes nothing on that line. Some edge rays cross the south face as high as 0.8184 m, above the assumed edge. This is a projection through a soft border, not a physical cut in the model. These 606 rays are not image measurements.

MEASURED: the old code, the proposed code with the old settings and the complete trial were compared at all 23 spots plus four return placements. Only the three H9 placements differed. The unchanged settings reproduced the original geometry at all 27 placements. The trial used the same source blobs as the VR builder's two-file proposal. The proposal was not merged.

Time | Step | Degrees left | Figure pixels gained | Lost | Player pixels changed | Outside opening | On word panel | On grip
---:|---:|---:|---:|---:|---:|---:|---:|---:
| 79.75 | 4,792 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 81 | 4,875 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 81.25 | 4,878 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 81.5 | 4,895 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 83 | 4,981 | 45 | 0 / 0 | 0 / 0 | 36,167 / 34,676 | 0 / 0 | 0 / 0 | 0 / 0 |
| 84.25 | 5,058 | 90 | 0 / 0 | 0 / 0 | 70,444 / 70,435 | 0 / 0 | 0 / 0 | 0 / 0 |
| 85.25 | 5,116 | 90 | 11,102 / 11,566 | 0 / 0 | 70,312 / 70,191 | 0 / 0 | 0 / 0 | 0 / 0 |
| 85.5 | 5,131 | 90 | 13,615 / 14,558 | 0 / 0 | 70,286 / 70,260 | 0 / 0 | 0 / 0 | 0 / 0 |
| 85.75 | 5,146 | 90 | 10,998 / 12,194 | 0 / 0 | 70,262 / 70,127 | 0 / 0 | 0 / 0 | 0 / 0 |
| 86.25 | 5,178 | 90 | 10,471 / 10,087 | 0 / 0 | 70,262 / 70,127 | 0 / 0 | 0 / 0 | 0 / 0 |
| 87 | 5,223 | 45 | 0 / 0 | 0 / 0 | 36,159 / 34,670 | 0 / 0 | 0 / 0 | 0 / 0 |
| 87.25 | 5,238 | 23.33 | 0 / 0 | 0 / 0 | 16,900 / 14,292 | 0 / 0 | 0 / 0 | 0 / 0 |
| 88.25 | 5,298 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 100 | 6,015 | 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

Each change is checked against the actual indexed triangles of the opening, including the sloped corners. If a pixel centre misses, check its corners and report that separately. The protected word panel is a rectangle larger than the printed letters. The grip check uses the bar's projection. Figure pixels measure a change attributable to the stand-in, not a difference between any two images.

MEASURED: 94,591 additional figure pixels across 14 pairs of eyes, none lost. Both eyes met the contrast measure in seven pairs instead of four. The extra three were at 85.25, 85.5 and 85.75 seconds. At 85.5 s, 13,615 / 14,558 pixels passed the figure threshold. This is only the lower part of the stand-in. At 85.75 s the left eye only just cleared the mean contrast requirement, 16.6 against 16. At 86.25 s the forward control shows a head signal, but neither turned view does, even with the shell removed.

MEASURED: 875,570 pixels changed between actual player views, including the floor and walls. Of these 874,417 centres fell inside the new opening and 1,153 pixels touched its edge. Zero outside it, zero touching the projected grip or panel. Six forward pairs were identical. The initially strict numeric comparison found a difference of 2.220446049250313e-16 between the browser and offline side coordinates. The replacement checks exact 32-bit vertex positions including the soft edges, one fixed set of coordinates across all hidden displays and exact agreement everywhere else. A tiny deliberate displacement and a change outside the opening still fail. Both original recordings were retained.

## Finding the way out

MEASURED: 200 hidden displays. The exit instruction appeared on the front for 55 displays, the left for 81 and the front for 64 more. The whole panel fitted in both eyes at all those displays. This is a projection check, not a reading test. At full turn the physical grip was outside both views. It came back to its original place on the return. On the forward control the last printed pixel was on row 561 and the first edge pixel on row 566. Four rows were clear. The approach is separate: the switch and entry panels still crossed the top of both eyes on six earlier displays.

The smallest clearance between the board and the opening was 10 mm at the front and 70.8109 mm at the left in the trial. The forward bounding boxes of the panel and the grip overlap in a coarse projection, but the visible letters do not cover the grip. The panel changes sides as the guard turns. That does not move the physical grip.

## Back to the breaker

MEASURED offline. [The exit](../../tools/lib/trolley-leave.mjs) keeps the first 326 packets, all 6,015 body steps and 401 night callbacks as they were. The left glove reaches the edge. Only the squeeze differs on two packets. At step 6,046 it requests the exit. The body starts coming out at 6,061 and is free at 6,106. The guard rises and walks a metre using the stick. The open hand follows the same path without requesting an exit. The guard stays hidden through step 6,240. Neither tape produces an alert or a catch on that stretch.

[Two further routes](../../tools/lib/trolley-breaker.mjs) keep those first 350 exit packets. Both head by way of the Staff room to the tripped Plant breaker. These are timing controls. The guard still faces back toward the lane while moving mostly backwards. They are not a recommended camera path.

On the walk, 941 of 945 moving steps pointed back on the stick. The closest pre-movement check was 4.836 m at 117.5 s. No sight through 121.5 s. In the sprint, 468 of 472 pointed back. The guard reached the last corner at step 6,712 and was already still when the Lamplighter saw the guard. At 112.25 s it had a clear line and the distance before moving was 4.393 m, inside its 4.5 m limit. The distance reported after the move was 3.595 m. Contact at 113.25 s ended the night. The [sight check](../../tools/lib/trolley-breaker-sight.mjs) verifies both distances on every update. This is not evidence that the noise of a sprint caused the hunt.

The [forward route](../../tools/lib/trolley-repair.mjs) turns 173.23° with the right stick before travelling. The left stick points forward on 920 of the next 947 moving steps. With the installed lever model, the left glove starts at the handle and completes J1 at 126.75 s. The substitute lever would report 126.5 s. Only the grip button differs across 51 packets on the open-hand control. That hand fixes nothing. Of 213 held steps, 143 count as work and 70 leave the hand more than 30 mm below the handle. The last step of each 15-step group determines credit. Twelve updates count, including the one that clears the fault. A matching sound request is not evidence of audible playback.

The [forward sprint](../../tools/lib/trolley-repair-check.mjs) shares the first 354 packets with the forward walk. One walking step, one stick click and 473 running steps bring the guard to the panel, followed by the same 66 packets. The 450-packet run repairs J1 at 119 s. Cutting 150 stationary steps after the head turns back, with no skip in game time, leaves 448 packets. The same 845 steps from departure through arrival now lead to a repair at 116.5 s. Neither run ends in a catch. The earlier run is not the backwards sprint. At 112.25 s the Lamplighter is at (59.0493, 7.15) m with a clear line to both stops. The forward stop is 4.5792 m away, the backwards one 4.3933 m. The different positions straddle the sight limit. Do not attribute that comparison to facing or sound.

MEASURED twice offline: split the first two steps at the panel on the earlier forward sprint. Both runs move right on step 6,711. Only the horizontal stick value at step 6,712 differs. One stops and the other keeps moving right for one more step, a difference of 6.67 cm. At 112.25 s the patrol point and guard navigation cell agree. The two distances before the Lamplighter moves are 4.51255 m and 4.44589 m, on opposite sides of 4.5 m. The first guard fixes J1 at 116.5 s. The second triggers a hunt at 112.25 s and is caught at 113.25 s. This isolates a real consequence of the stick input on this seed, not a requirement for human precision or a reason to retune the encounter. Neither branch has been recorded in the compiled game.

## Reproduction record

[Commands and controls](../../FLOWS.md#replay-the-turn-under-the-trolley). MEASURED: Chromium 159.0.8154.6, IWER Quest 3, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Software comparisons, not a hardware or frame-rate test. No sound output. Game 5f2dfc410eb895698785cab0af681222b18d7a36, tree 785846fe7d07575a5c4e857e0f3fdd9358be4b86, previous records 245cab3a3fb0829c4191e265b26f6bcb5472896a. Installed script 3ef6356368303ae665929f2f1759115820a5fa432a4ecc5f2435da46d6c10212, manifest 040e1ab4ff45d2a4f2a010e092762c67a9a6604af017bf2d3e2827781bd04e20. Trial script f976a12b17a81fabac7d2d1f3be2e184e34c0a314c8dfb8f7eaba12ca6b29da7, manifest 3b349e4a06c060028e5e060909e0b23ffc4a0a6fc75d3456734e202d5786cdf5. Both used corridor dea3a729a361881bdd15c4a0b4151d85b288d4197303f2d31642d69609c8f8e5. Only the bundled script and the HTML pointing to it changed between packages.

Start from the title, seed 20. Left grip at 4,792, first hidden display at 4,878 and clear at 4,895. Turn only the head. The yaw differs on steps 4,937 to 5,267. The first fully turned and returned packet ends are 5,058 and 5,298. Of 150 original packets, 148 after the first two title displays match the control by step. Six shared sampled pairs at the original heading match its pixels. Compare the two turns one for one. All 401 rules updates and the final state must agree. Only the initial loading hands may start in either of two known states. All subsequent hands have to match. Each of the three stopped shell omissions must match between packages in both actor states.

Visit | Packets | Last step | Callbacks | Player eye pairs | Image readings | Local replies
---|---:|---:|---:|---:|---:|---:
| Installed turn | 326 | 6015 | 401 | 14 | 51 | 123 |
| Side opening trial | 326 | 6015 | 401 | 14 | 51 | 123 |

- Tracked inputs: 97a023c84146233049ddd48988db4b7e2413d3887d5ff9a8801e881321908f34. Original turn: 29b374208d3ea82d7d89ec98f6e151e462d38037dfa3a4db69d46870855684b4. Trial: 860efaabf7171125890cadb563ddf205f3a63175484b34de195e7c2669ae7090. No page error, failed request, blocked request, network fallback, interrupted game or forced encounter.
- Straight versus turned: dcd48f32908ce0d23b18ae0f19ae95a52b068ddc200ae43872cd56aa7cba9934. Paired turn and low opening: 82f6392d4120c2d657c3d4e60dca18f9afb3c5649fe850e6a339a6bedd4fd8a9. Projection: cfd5ef1759d2ce0bde685c08fbc6f2fbea6669f4b98a03b558cfae509a3df776. Picture receipt: e9fdff51fcf6a6f4f9277a0456ac204ee6d0f518efd741c6d423225104f07a88.
- Route receipts: exit 0ff4cb844c12e67d9ce7ca5e28396e31e5664dd31ceeb688c850a219deee6fec, walk and run e3a35d4ff81c3f56b0c36e6f88249fa532a2735b2aef4cac9eacb29d79578836, pre-movement check ecb44c161174dc8c25f8dfd03b2203626fb2352ae85628e6f7f0d6b61ea1891a. Forward tape report 633ef07384ba25b4edb91eecb39d987d949152e2de67105523ede6ee8d87a6c5. Lever asset d1ffbcebc6b03fada103b4204483c591682fdabfc1882e1e871ae701d03530ef. Hand test 398d7973445138766b6ce357256959cf8b3fabfab4f9c8644a3b7b007775de00.
- Forward start comparison 7cb5fa3ed3df781f40ef90e398e821bb93b3532c4b23ddaca3ce452e8ea02f07. Last stride ccd0db096589c86474c1fb1932291344ec0ebff691aad49ff61fba72faddd34c. One step right: 817a7830c96f4c9c67137d3b7033c4b0683435b9bacc555ef1351a735dceb2a4. Two steps right: 5bcdec975c895a757dbe4404e4105e051a7af1a389e7a09c8a018713e61d3e83. Both sequences are regenerated from the controller plan, not by editing the player's position.
- The separate general game client reached sculpture at x 13.672, z 38.004. Inspected its 1280 × 720 image dd62ed0ef1566752ea7dd75e7fa46dc547c7db6031de86f526d81c15abf36892. It does not validate the VR view.
- The first schedule check used the end of each head movement as a display time. Those steps fall within packets. The second check used the actual display ends without changing the inputs. The first ray test admitted solid corners of the side wall. The indexed version rejected both false positives in 16,000 test rays, with 1,374 in the low opening. Neither check required a second recording.
- UNKNOWN: actual headset visibility, physical reach, recognition in motion and the look with the final creature. No publication, new score, quality round, paid sound or final render.

## Next playable step

Record the two forward sidestep runs from the title in the compiled game, seed 20, with the installed trolley, level 3 and breaker. Use sidestep(early(rush(repair(exit))), n) in trolley-repair-check.mjs, n = 1 and 2, where exit is the out plan in trolley-leave.mjs. Keep the tracked look and the shorter wait. Only the stick at step 6,712 differs. Compare both eyes at the exit, on the rise, at the doors, just before detection and through repair or lunge and cut. Check the actual hand and lever against the saved offline results. Keep the open hand as an exit control. Do not steer the head toward an actor, move a creature, teleport, brighten a frame or change the rules.
