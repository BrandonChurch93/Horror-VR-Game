# The first burst pipe: run for cover or keep quiet

Dec 21, 2026, 4:00:38 PM MT. Lead 1041, job 423, records 364. Rough Phase 5. R550–552 follow [the first pipe alarm](lead-1040-seam.md#the-first-pipe-alarm). [How to play](../../README.md#try-the-same-first-alarm-twice) and [how to reproduce these checks](../../FLOWS.md#the-first-pipe-alarm).

MEASURED: the guard can repair the first leak two ways from the same title screen. Hold your ground after turning the valve, or run to the tree first, hide, then sneak back. A later sprint got as far as the hiding prompt but the Listener caught the guard getting in. This is keyboard and mouse on Quest graphics, not VR. The changes are a player guide, checks, captures and notes. They do not alter play or rebalance the creature.

## The choice in the Great Hall

Five separate starts of the compiled game used seed 666, real keyboard events and integer mouse movement. The routes were written before opening the page. No camera, guard, creature, cue or rule state drove the browser input. Time below is in seconds of the night. The body reads 60 inputs per second; the rules run four times a second. Capture pauses and bursts are not real-time play.

- At 26 s the office tablet showed “Broken: Burst pipe (Storage)”. Water affected Storage and the corridor. The guard left at 26.5 s. The Listener woke at 30 s. The moving routes agreed for 2,355 body steps. The first music request was at 39 s. Awareness followed at 39.25 s.
- Quiet route: hold Z from step 2370. The wheel prompt was present at step 4728, the rules clock showing 78.75 s. At 82 s the repair had 3.0 s left. The last unfinished sample was at 84.75 s. At 85 s the pipe was fixed and both water effects cleared. At 86.5 s the tablet said “Nothing broken right now.” Turning around without walking exposed the approaching Listener. The guard lived through 105.25 s.
- Run: start sprinting at step 2355. At 2518 the guard faced the hollow tree in the Great Hall with “E: hide in here (Hollow tree trunk)” fully on screen. Entry began at 42 s, hiding at 43.25 s. The Listener was still searching at 47.5 s and gave up at 53.75 s. At 62 s the guard was alive inside with the pipe still broken.
- Later run: begin the sprint at 2370. At step 2518 there was no prompt. At 2552 the same prompt was offered, and E was pressed. The Listener caught the guard during entry at 43.75 s, not after a successful hide. At the same rules time the earlier guard was already hidden. The direction and time of the approach both matter here.

### Pressing E one step later

MEASURED in a separate Node replay: keep all movement, steering and key duration unchanged and shift only the press and release of E. All 61 presses at steps 2518–2578 were offered H15. The last survival through 62 s was step 2534. The first catch was step 2535, at 43.75 s. The rules first saw entry at 42.25 versus 42.5 s. This boundary belongs to one fixed approach. It is not a universal reaction window or evidence that a player can manage that turn with a controller.

### Standing still at the valve

MEASURED: at 89.5 s the two positions in the quiet visit were 0.1011 m apart on the floor. That is not a skin clearance measurement. The last player noise was at 85 s, older than the 2.5 s memory required for a catch under the [Listener rule](../../src/sim/night.js#L740). Its 0.8 m touch distance alone was not enough.

At 88 s in the separate replay, adding a half-metre forward step caused a catch at 89 s both walking and sneaking. The Listener heard the walk at 88.25 s and the sneak at 88.5 s. At 92 and 100 s a walk was still caught but a sneak survived to the end of the test. This control started from the office each time. It is not a claim that sneak always works.

### Back out to repair

The return visit replayed the run from the title. Through 62 s it matched 3,724 poses, 249 rules updates, 234 browser inputs and all four shared pictures. At 102 s the player pressed E to get out. The guard was free with the flashlight off at 103 s. Mouse input corrected for the view facing out of hiding. Pressing F restored the beam at 103.25 s. All 2,974 moving steps counted between leaving cover and taking the valve were sneaking.

The guard held E at 154.25 s. The Listener hunted at 154.75 s. The pipe was fixed at 160.5 s, the tablet was clear at 161.5 s, and the Listener gave up again at 178.75 s. The guard was free and alive at 180.75 s. This tests the first repair, not dawn or all three jobs.

## What the player could see

At 39 and 39.25 s the engine submitted the Listener for drawing. Removing it for the comparison changed zero pixels. At those poses, all 2,255 and 3,096 sampled rays across the projected bounds met opaque wood or plaster of the Great Hall display first. That obstruction explains these two samples. It does not justify an invisible enemy in an open sightline.

At the Storage wheel, the stand-in changed 9,223 pixels at 88 s and 5,801 at 92.25 s. The latter view had a negative grid visibility result even though the creature affected the picture. The grid cannot substitute for the rendered comparison. From H15 the four sampled comparisons changed 21,424, 20,081, 8,833 and 10,204 pixels. The body is dim in the view from cover. The two later looks back on the return route changed zero pixels at 164.25 and 171.25 s. Their cause is UNKNOWN; do not apply the Great Hall explanation to those views.

The four JPEGs show complete player views at the original exposure. Each caption sits outside the 1,280 × 720 view. Inspection at full size and checks of the eight source rows, the saved JPEGs and their delivered copies are separate from deciding whether the art is good enough.

- [1030: alert and wheel](../../deliver/Horror%20VR%20Game%20-%201030%20-%20Burst%20pipe%20on%20the%20office%20tablet%20and%20turning%20the%20valve%20in%20Storage%20-%201280x1560.jpg). The small tablet line identifies Storage. The repair instruction crosses the wheel.
- [1031: clear tablet and turn](../../deliver/Horror%20VR%20Game%20-%201031%20-%20Clear%20tablet%20and%20the%20Listener%20stand-in%20approaching%20the%20repaired%20valve%20-%201280x1560.jpg). The stand-in comes around the shelf on the left. The body and ears are still simple shapes.
- [1032: hide and catch](../../deliver/Horror%20VR%20Game%20-%201032%20-%20Hiding%20in%20the%20hollow%20tree%20and%20the%20Listener%20catch%20on%20the%20later%20run%20-%201280x1560.jpg). The earlier player looks out past the mammoth. The later player sees the creature beside the green frame. These are two outcomes, not consecutive frames.
- [1033: corridor and repair](../../deliver/Horror%20VR%20Game%20-%201033%20-%20Sneaking%20back%20through%20the%20Service%20corridor%20and%20fixing%20the%20pipe%20after%20hiding%20-%201280x1560.jpg). The player has already left hiding. The last view shows a green signal, with the wheel low in the beam.

## What the audio engine scheduled

MEASURED: all four moving visits requested the same three Listener loops at 39 s. The first gain target was about 0.296, the other two zero, with an initial time constant of 0.1 s. The hunt sting came at 39.5 s on the escape and return, 39.75 s on the later sprint and 79.25 s on the quiet route. An independent uninterrupted walking control requested music at 38.25 s, awareness at 38.5 s, a sting at 40.5 s and ended in a catch at 42.5 s. That walker takes a different path from the whole-pixel mouse input. Do not combine these clocks.

| Visit | Browser starts | Omitted starts | Late updates | Even-clock starts | Peak short voices on even clock |
| --- | ---: | ---: | ---: | ---: | ---: |
| alarm | 6 | 0 | 1 | 6 | 1 |
| quiet | 1350 | 41 | 2 | 1391 | 10 |
| flee | 617 | 24 | 2 | 641 | 11 |
| late | 338 | 0 | 2 | 338 | 10 |
| return | 2044 | 565 | 0 | 2609 | 11 |

The browser was muted. Each saved visit was compared with the production scheduler running silently on a steady clock with the actual buffer lengths. The browser started 4,355 sources and omitted 630 short starts. All omissions matched the missing names and counts in the ordered per-update comparison. They include clicks, claws and footsteps. There were no omissions at the checked first warning, pipe, hunt sting, repair and catch cues. The even-clock controls omitted none, peaking at 11 simultaneous short voices against a limit of 48. The bursty clock in these captures is not a reliable sound test for a real headset. Keep the sound limits unchanged. Player audibility is UNKNOWN. No new recording, mix, generation or paid call.

## The hollow tree in VR

STATED by VR 343, confirming 339–341: using ideal hand points on one seed, either hand slid 0.20 m to enter but 0.19 m did not. Staying closed for 12 s did not force an exit. An outward push of 0.15 m worked and 0.14 m did not. The earlier blocker report was withdrawn. The cloth rests 0.124–0.137 m in front of the bark. An alternate grip near the bark is only a suggestion. The helper saw no front-facing bark triangle from inside in its geometry check. There was no rendered view or timed approach. These results are not lead measurements or a pass in a physical headset.

## Storage visibility

STATED by Rooms C in the direct R546 comparisons: before = the five Storage files from 45adddf1; after = 5393667e. Room-share rows passed the 5% test but fell. The H3 wardrobe changed from 9.63% to 9.47% on desktop and from 12.29% to 12.24% on Quest graphics. H4 changed from 7.57% to 6.45% on desktop and from 9.62% to 7.29% on Quest graphics. These are staged views, not [the earlier 18.75 s approach](lead-1040-seam.md#looking-out-in-the-dark).

The direct comparisons are now complete. The count is the number of squares in which the stand-in can be made out, not a count of people who could spot it. The criterion for this check is 12 squares. Values are before to after, flashlight off.

| Hiding place | Creature | Distance | Desktop | Quest graphics |
| --- | --- | ---: | ---: | ---: |
| Wardrobe | Statue | 2.7 m | 1,898 to 1,865 | 2,215 to 2,190 |
| Wardrobe | Lamplighter | 2.7 m | 373 to 364 | 551 to 548 |
| Wardrobe | Listener | 2.7 m | 165 to 164 | 185 to 182 |
| Sheeted figures | Statue | 3 m | 27 to 17 | 53 to 18 |
| Sheeted figures | Statue | 6 m | 5 to 5 | 5 to 5 |
| Sheeted figures | Lamplighter | 3 m | 147 to 148 | 155 to 155 |
| Sheeted figures | Lamplighter | 6 m | 40 to 40 | 41 to 41 |
| Sheeted figures | Listener | 3 m | 145 to 136 | 167 to 146 |
| Sheeted figures | Listener | 6 m | 15 to 17 | 23 to 23 |

Every set had nine passes and one failure. At 3 m the H4 Statue still passes, but the loss on both settings triggers [mail 260, point 4(c)](lead-260-room-builder-c.md). The owner saw cloth over the shins and the floor in the brightened Quest pair, with the head and body still visible. At 6 m the same five squares failed before and after on both settings. Keep the supported fold for the rough grip only. Do not close visibility, move a light, rebake or repeat a finished view. The cause of the smaller H3 change remains UNKNOWN. No physical Quest was tested.

## Reproduction record

MEASURED: Chromium 159.0.8154.6, SwiftShader, flat Quest graphics. 600 checked GET requests, 1,341 recorded input events, 1,677 rules updates, 73 full pictures and 10 actor comparisons. Each recorded visit had zero failed requests and zero logged errors. A separate local Vite check verified the guide URL, title, Enter, office, F and C without the simulation distance table.

| Visit | Input events | Rules updates | Pictures | End in seconds | SHA-256 of retained visit |
| --- | ---: | ---: | ---: | ---: | --- |
| alarm | 6 | 106 | 5 | 26.25 | 5f9ae5dcb883be012f0a9fac3a384f2ab9312df348ba1b91fb8567b88f3db75a |
| quiet | 330 | 422 | 20 | 105.25 | 81cf37b678ba4302ef64076d9fac511aa9520769d9fa2968c364788727197b46 |
| flee | 234 | 249 | 17 | 62 | 42a6f7aeb417e1eb9d7f74fa1cfdc5d3027d081d02007f2ad0ca875c32bfed89 |
| late | 251 | 176 | 15 | 43.75 | aad9275218a6e25be48c191aba0fe4de47535f9dcb43f2cbcb1ef6c1a9dd4b32 |
| return | 520 | 724 | 16 | 180.75 | bac3cbb8043413f26ffefeca83eef78081805b6e884c88836bb31cdb69c4f4be |

- Game c78ae0f1c8d836d2df1fe1da9e394ca7d6f44651, tree a144035236a794623077fb1ce7fc8e633657109e. Compiled manifest a50dbce497c2829b607b04f28b0897a423917cb30256f6c3228ef82a6da5598c; JavaScript 839dad813d227209c4bf22444d33f8735caa108c1c4c2fc5fd95e0520ffef0ae. Prior records ba81eebcecf2191085ad932b710e2889ce535b81.
- First four visits 51d94829f1024638e199f5c0babcaab8d9c74f05ab8bc2ce3487a66be9436845; all five 819a9ba95b92b64e6d018ebaaa36f468a238c07254ef029e58fffc34d30a99eb. Quiet sightline ae28f7a3c43c8664939588391ba15c59cf5e7db1dfb2c0e1467f07a8bc6b62c3. E-only responses 3428dc872a79c691a6cabd28c86659b9f2a6b501c1f5c0bcb45fb53b2016e861. Step controls eb1b13b0e4983e4a5667f73fc6df26f3499448dde70f9341ffba706195a0a64d.
- First four audio comparisons fb54bbd8e012adc49cf085c13d61e03c653f35b8b1ee57098c53e6dfd47f38a3; all five e87dff6bdcd59499d5035db6997f8c1af5b2659b9f3c7237be19ca4a2702a848. Picture index 4d9627ffc70926d7d558131901889fe41b294dcc630e388b80783851517f674a. Evidence manifest 02f6bf748b4a4355b434e650590ff5634802f55a6f983fbb84328dbf90562728.

The first check of the later catch expected the rules index to be 176. The terminal update calls finish before advancing that index. The saved browser record shows index 175 and 176 sound updates. The corrected check requires both, with no update during the continuing catch shot. It passed against the original visit. No new render or product change was needed.

## Next playable step

Follow the same first warning in emulated VR with continuous stick movement and a free hand. From the title, sprint for H15 and try an early and a later slide. Record the approach, first usable grip, view back at the Listener, entry or catch, the held grip and a deliberate exit. Check both eyes. Compare the actual hand to the bark before considering any grip move. Keep the keyboard route as a control, not an input substitute.

STATED proposal from Rooms C, not built: a grip at [20.34, 1.05, 28.22] and a shallow ridge made by moving one existing corner of the trunk at −9 degrees to radius 1.1366 m. That point serves one side of the opening. Test both hands before changing the room. No new mesh, bake or lighting change is approved by this note.
