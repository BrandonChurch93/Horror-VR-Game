# Breaking the amphora and hiding in Antiquities

Dec 21, 2026, 4:28:29 AM MT. Lead 1025, job 407, records 348. Rough Phase 5, R509. The accepted game has not changed.

MEASURED: the guard can escape the Listener after breaking the amphora. Walking into the stand brought it running. Sneaking past the same stand did not. From inside the sarcophagus its head could be seen in the saved images immediately before and after the search reached the door, but not at the door itself. That is a failure, not a darker lighting choice.

Keep the walk for the chase, the quiet crossing for comparison and the two missed pulls as controls. R509 is closed on these paths only. R512 covers the blind spot. R511 continues this same night to the next repair. R513 keeps three catches on the way to Storage. Keep R506 for the tablet and R510 for the catch framing.

## Pictures from play

MEASURED: twelve original views with both eyes, enlarged twice. Each group reads from top to bottom. The measurements use the saved lossless views rather than the delivery JPEGs. No brightness adjustment.

- [978](../../deliver/Horror%20VR%20Game%20-%20978%20-%20The%20amphora%20breaking%20on%20a%20walk%20and%20staying%20intact%20in%20the%20same%20view%20while%20sneaking%20in%20emulated%20VR%20-%201280x2100.jpg) · One step before the pot / The amphora breaks / The pot stays intact. 1280 × 2100.
- [979](../../deliver/Horror%20VR%20Game%20-%20979%20-%20Pulling%20the%20sarcophagus%20open%20and%20looking%20out%20after%20the%20pot%20breaks%20in%20emulated%20VR%20-%201280x2100.jpg) · Taking the grip / The grip turns green / Looking out from cover. 1280 × 2100.
- [980](../../deliver/Horror%20VR%20Game%20-%20980%20-%20The%20Listener%20stand-in%20dropping%20out%20of%20sight%20and%20reappearing%20from%20the%20sarcophagus%20in%20emulated%20VR%20-%201280x2100.jpg) · 202 s   /   Left of the case / 203 s   /   Head out of sight / 204 s   /   Back on the left. 1280 × 2100.
- [981](../../deliver/Horror%20VR%20Game%20-%20981%20-%20Sprinting%20to%20the%20sarcophagus%20and%20pulling%20201%2C%20204%20and%20205%20mm%20in%20emulated%20VR%20-%201280x2100.jpg) · 201 mm   /   Still outside / 204 mm   /   Still outside / 205 mm   /   Entry accepted. 1280 × 2100.

Full adjoining bands and phone copies reviewed:

- 978. The unbroken pot is a tall dark shape between the gloves. It is shorter after the break and intact in the matching sneak view. The green wall switch is much brighter. I cannot pick out individual fragments on the phone copy.
- 979. In both eyes the yellow edge turns green as the grey door swings out. The exit grip is a pale bar beside the words. The wall lamp and the outline of the glass case are easier to see than the figure beside it. The small instructions are hard to read on a phone.
- 980. The pale head is low at the left of the case at 202 and 204 seconds. At 203 only a dim fragment shows at the bottom, just above the exit words. I cannot make out the head in either eye. The grip and the lamp stand out much more on the phone copy.
- 981. The first two pulls leave the edge yellow. Only the third turns it green in both eyes. The change of colour reads on a phone, but I cannot distinguish the final millimetre of travel by eye. These are the held positions, not the view inside.

MEASURED: the four sheets were reconstructed against their source frames, then checked again after delivery. Picture manifest `16e68b8bab4809d6b1323f8ed2955358950a0bf9c4b3f495aedab565c9aefb24`. The existing Preview 06 is a separate silent desktop edit, not this VR route. Flashing light at 13–14.5 s. No new film recording.

## The crossing

MEASURED: all five controls start at the title. The guard fixes the case at 122 s. Through step 7,444 (124 s) the same 596 controller packets and 497 rule decisions reproduce the earlier case route. No saved position, teleports or forced hiding. The two full visits share 673 packets through step 11519. The walk travels 27.00 m, the quieter route 27.02 m, before the entry. The full recordings include the walk into cover and the wait, not just the decision to hide.

| Path | Packets | Rule ticks | Body step of break | H17 input | Hidden at, s | Last rule, s | Last phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Walk | 873 | 880 | 11528 | 11910 | 199.75 | 219.75 | hidden |
| Sneak past pot | 902 | 882 | No break | 11940 | 200.25 | 220.25 | hidden |
| Sprint 201 | 868 | 870 | 11528 | None | No | 217.25 | free |
| Sprint 204 | 868 | 870 | 11528 | None | No | 217.25 | free |
| Sprint 205 | 868 | 870 | 11528 | 11760 | 197.25 | 217.25 | hidden |

At the stand, every second sneaking step matches a walking step on the floor. There are 35 such positions, eight with images on both sides. Maximum difference 1.912e-5 mm, maximum normalized stick direction difference 1.639e-8. But the displayed head uses the preceding body position. At equal feet the views are about 16.7 mm apart. Match each walking view to the preceding sneak view instead: four saved pairs, including the last views with unequal feet. Maximum combined position and orientation difference 1.912e-8 in the recorded coordinates. No image was moved or retimed.

The walker went from 456 to 433 mm from N22, across the 450 mm knock radius, and came within 326 mm. The intact amphora gave way to the broken model on body step 11,528. The next rule decision was 11,535 and the response appeared at 11,536. No throw, pickup or second pot break. N23 stayed standing. Sneaking left both standing.

| Walk / sneak step | Intact model footprint, L / R | Changed there, L / R | Shard footprint, L / R | Changed there, L / R | Also outside, L / R |
| --- | --- | --- | --- | --- | --- |
| 11528 / 11536 | 2611 / 2558 | 2548 / 2482 | 997 / 996 | 424 / 414 | 118 / 118 |
| 11535 / 11550 | 4633 / 4359 | 3937 / 3546 | 1181 / 1178 | 332 / 315 | 93 / 88 |
| 11546 / 11572 | 18 / 213 | 18 / 213 | 225 / 230 | 206 / 211 | 28 / 30 |
| 11555 / 11590 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |

These are projected footprints of the actual models, not isolated object IDs. Intact and broken footprints can overlap. Shadows, movement and unrelated changes can fall outside both. At the first break the comparison changed 2548 / 2482 pixels in the intact footprint and 424 / 414 in the shards' footprint, with 118 / 118 outside both. All four comparisons were unchanged when the Listener was omitted from both images.

## What the Listener heard

MEASURED from rule events, not from a speaker. At 192.25 s the bump was 31.29 m away by the navigation graph, within the 40 m hearing radius. Use the distance to the pot before the Listener moves, not the distance to the player afterward. It changed from patrol to hunt, then search at 198.25 s. It heard the hiding action at 199.75 s, hunted again, searched at the door at 203 s and returned to patrol at 213 s.

| Path | Walk / sneak / run steps requested | Heard sources by second | Hunt starts / ends, s |
| --- | --- | --- | --- |
| Walk | 55 / 0 / 0 | N22 192.25 heard; H17 199.75 heard | 192.25 / 213 |
| Sneak past pot | 53 / 4 / 0 | H17 200.25 unheard | None |
| Sprint 201 | 34 / 0 / 11 | N22 192.25 heard | 192.25 / 208.25 |
| Sprint 204 | 34 / 0 / 11 | N22 192.25 heard | 192.25 / 208.25 |
| Sprint 205 | 34 / 0 / 11 | N22 192.25 heard; H17 197.25 unheard | 192.25 / 208.25 |

By the time it reached the hiding node the last sound was 3.25 s old, outside the 2.5 s memory for this catch. Same navigation node does not mean the two bodies are touching. No audio was generated or judged. QA 14 remains open.

## The last millimetre

MEASURED: the game compares the last held hand position to the resting edge, with a 200 mm threshold. The sprint recordings share 746 controller packets and the state through step 11,753. Only the left position in packet 746 (zero based) changes. At step 11,754 the first two miss. The third spends the grip, issues the hide on step 11,760 and reaches cover at 197.25 s. The pictures are of that final held position, not the later hide.

| Path | Start relative to door, mm | Stroke, mm | End relative to door, mm | Spare, mm | Entry |
| --- | --- | --- | --- | --- | --- |
| Walk | 5.405 | 201.000 | 206.405 | 6.405 | Yes |
| Sneak past pot | 3.877 | 201.000 | 204.877 | 4.877 | Yes |
| Sprint 201 | -4.290 | 201.000 | 196.710 | -3.290 | No |
| Sprint 204 | -4.290 | 204.000 | 199.710 | -0.290 | No |
| Sprint 205 | -4.290 | 205.000 | 200.710 | 0.710 | Yes |

The same nominal 201 mm stroke works after walking because the glove starts on the other side of the resting edge. In a separate offline replay of the walk, moving an open hand did not hide the guard. A 194 mm closed pull missed and 195 mm worked. These are route-specific controls, not a proposed one-millimetre precision requirement or a test of real grip comfort.

## Why the head disappears

MEASURED: the guard was hidden by 199.75 s and stayed there through 219.75 s. At 203 s the Listener reached the same navigation node. Its rule position was still 1.251 m from the hidden guard and the rendered base 1.407 m away. The closest rendered base was 1.251 m from the guard at body step 12196. On the quiet route the closest rendered base during the watch was 22.016 m away.

| Route | Saved from cover | Any change in both | Change in head region | Both meet contrast | All grid offsets | Boards not wholly inside |
| --- | --- | --- | --- | --- | --- | --- |
| Walk | 23 | 18 | 14 | 5 | 4 | 18 / 80 |
| Sneak past pot | 23 | 0 | 0 | 0 | 0 | 18 / 74 |

Each original was compared with a redraw without the Listener and a restored original. The head measure counts changes inside the analytic head region, not a judgment of recognition. The contrast check requires both eyes. The stricter check also requires all 16 grid offsets per eye. The board column covers the route's recorded prompts, not only the hidden interval. The quiet watch starts at 200.25 s and ends at 220.25 s. No hunt there is not a visibility pass.

| Rule time, s | Left / right head sites | Under opaque edge | In soft edge | Changes in head area | Over prompt rectangle |
| --- | --- | --- | --- | --- | --- |
| 202 | 338 / 342 | 0 / 0 | 0 / 0 | 338 / 342 | 0 / 0 |
| 203 | 1855 / 1847 | 1855 / 1847 | 0 / 0 | 0 / 0 | 191 / 194 |
| 204 | 462 / 462 | 0 / 0 | 99 / 99 | 462 / 462 | 0 / 0 |

At 203 s the head projected into the image, yet all 1,855 left and 1,847 right samples were 76–260 mm below the fully opaque line. Removing the Listener changed 284 and 280 pixels elsewhere but none in the head region. Only 191 and 194 head samples fell inside the bounds of the exit prompt. The opaque mask alone is sufficient to hide the head. Prompt bounds are not the ink of the letters.

### Why not just lower the edge

MEASURED: VR 287 and the independent layout check agree on this one recorded head pose, repeated across 23 samples. Pitch -6.303 degrees. Of 21 samples with a projected head, 18 fit entirely inside the clear band. In 5 mm steps, lowering just the bottom edge by 310 mm is the first position clearing all 21. With the current gap beneath it, the board fits in both 90-degree emulated eyes only through 228 mm of lowering, tested in 1 mm steps.

At full clearance a 5 mm placement grid found zero positions below and 376 above. Even the lowest upper placement tested at screen centre is whole at -7.6 degrees pitch and clipped at the next tenth of a degree downward. This pitch sweep is geometry, not a new recorded head movement. Do not ship either fixed placement. No other hiding spots were altered. R512 needs a test with the real lettering, grip, normal head motion and both images. Do not aim the camera for the player, brighten the whole museum or reposition the creature.

### The full watch

MEASURED: the offline reconstruction follows the animated stand-in for 1,201 consecutive body steps in each watch. It checks the rendered position and head projection against saved views. It tests rays against 6,536 opaque triangles in Antiquities and the independent hiding mask. Counted rays are for the nearest front-facing surface of the whole figure, not the analytic ellipse above. Unrecorded instants have no measured image counts.

| Step | Rule time, s | Rendered base to guard, m | Whole figure changes, L / R | Head changes, L / R | Rays stopped by a room triangle | Rays in opaque mask | Rays through clear pane |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 11986 | 199.75 | 9.374 | 0 / 0 | 0 / 0 | 158 / 158 | 0 / 0 | 0 / 0 |
| 11987 | 199.75 | 9.335 | 0 / 0 | 0 / 0 | 169 / 166 | 0 / 0 | 0 / 0 |
| 12004 | 200 | 8.677 | 0 / 0 | 0 / 0 | 170 / 172 | 0 / 0 | 0 / 0 |
| 12065 | 201 | 6.251 | 312 / 312 | 74 / 74 | 61 / 69 | 0 / 0 | 268 / 264 |
| 12125 | 202 | 3.758 | 1494 / 1425 | 338 / 342 | 171 / 205 | 0 / 0 | 1296 / 1293 |
| 12185 | 203 | 1.407 | 284 / 280 | 0 / 0 | 14 / 19 | 10533 / 10519 | 22 / 21 |
| 12245 | 204 | 2.048 | 1408 / 1284 | 462 / 462 | 1 / 0 | 3428 / 3425 | 731 / 744 |
| 12305 | 205 | 3.535 | 1542 / 1477 | 170 / 170 | 78 / 105 | 89 / 87 | 1280 / 1272 |
| 12365 | 206 | 4.505 | 1067 / 1064 | 142 / 140 | 63 / 66 | 0 / 0 | 970 / 971 |
| 12425 | 207 | 3.272 | 1405 / 1326 | 0 / 0 | 0 / 0 | 59 / 24 | 1004 / 958 |
| 12485 | 208 | 2.963 | 1921 / 1862 | 505 / 514 | 0 / 0 | 585 / 471 | 1168 / 1157 |
| 12545 | 209 | 3.680 | 1245 / 1253 | 133 / 133 | 363 / 361 | 0 / 0 | 1030 / 1039 |
| 12605 | 210 | 4.238 | 712 / 713 | 83 / 97 | 283 / 277 | 0 / 0 | 551 / 553 |
| 12665 | 211 | 4.120 | 834 / 844 | 131 / 129 | 344 / 336 | 0 / 0 | 649 / 646 |
| 12725 | 212 | 4.026 | 1631 / 1612 | 279 / 279 | 138 / 137 | 0 / 0 | 1470 / 1453 |
| 12785 | 213 | 4.032 | 804 / 878 | 0 / 0 | 0 / 0 | 0 / 0 | 699 / 764 |
| 12845 | 214 | 4.079 | 860 / 857 | 116 / 117 | 282 / 279 | 0 / 0 | 701 / 697 |
| 12905 | 215 | 4.404 | 732 / 741 | 107 / 110 | 189 / 176 | 0 / 0 | 613 / 621 |
| 12965 | 216 | 5.481 | 495 / 474 | 69 / 68 | 88 / 96 | 0 / 0 | 411 / 398 |
| 13025 | 217 | 7.252 | 277 / 276 | 42 / 42 | 6 / 5 | 0 / 0 | 236 / 233 |
| 13085 | 218 | 8.877 | 50 / 49 | 0 / 0 | 191 / 180 | 0 / 0 | 38 / 40 |
| 13145 | 219 | 10.642 | 0 / 0 | 0 / 0 | 150 / 160 | 0 / 0 | 0 / 0 |
| 13186 | 219.75 | 11.835 | 0 / 0 | 0 / 0 | 136 / 136 | 0 / 0 | 0 / 0 |

## Leaving cover for the next repair

MEASURED offline, R511: without further input the guard stays hidden to 459.75 s. The Statue wakes at 270 s and the Storage pipe bursts at 283.75 s. The exit rehearsal starts at the title and preserves the walking route through 13,186. Compare the last held position, the button and the first free step separately. Only the closed 151 mm push starts the exit at 287.5 s and frees the guard at 288.25 s.

| Offline control | Input SHA-256 | Controller packets | Last stroke, mm | Hand acted | At 291.25 s |
| --- | --- | --- | --- | --- | --- |
| short | `d0ed6e657900577cb5116e27d042b8dca646d895b8b976c1fff8cb04e7f8d621` | 1057 | 149.000 | No | hidden |
| push | `539e8f0b6cd95a26f8c313c515851cd86039bb4e3710c891e96a3f54f1f49906` | 1057 | 151.000 | Yes | free |
| open | `909f123fe9507c7b4f9ebc9ad01d36b40078659bec1c4057b75370400daa8407` | 1057 | 151.000 | No | hidden |

The first independent test expected a full metre from one second of forward input. It failed. The guard moved 95 cm. The last three attempts, 58–60, stopped at the mummy case. The two forward corners would enter blocked floor cells (467,272) and (468,272). Check actual positions and the grid. Do not change the path or remove the obstacle. Both the failed test and its correction are preserved.

MEASURED: the short, full and open-hand archives all arrived. Their manifest, controller, observations, image file hashes and title start were checked separately. Archive receipts are not a manual review of the screen.

| Exit | Packets | Rule ticks | Saves | Archive SHA-256 | Visit | Observations |
| --- | --- | --- | --- | --- | --- | --- |
| short | 1057 | 1166 | 24 | `4d78ca09bb09f22f3dc40e78fa59e314a5438b713864e7e1fc6803d968799be0` | `80849dabf06fb3d39172b262bf72d4242c20aa1fc56c037c150c74e9f3e5982a` | `1f6ed41ca3194d2982e1111d3a72d1b557460ae2a5c62397d3e560c9b6bf805b` |
| push | 1057 | 1166 | 24 | `9625d545a303b684276989c39cb10b3d950a137d6d61ad499331e5a4b607452a` | `7528aebc6a6844a3e4746358e1c140ab3f220dddbbfce591c967afe18c0e713e` | `7fc30b26138a78c3bd9f9a4c2cca0c109cb63349dc18229e5007d1fc513d2a10` |
| open | 1057 | 1166 | 24 | `cde073817171966b18eb6973db37d8e7c33474dce48e0f92c26f524d10e25273` | `f0964e1f7eea9ad7210c6a99491abc2c78dcb20a158782495df95ff058aa795c` | `4681c9e98bc5fa37cd6c364bc6c804981e8f780004338769b92a7a509c5dae22` |

MEASURED in emulated VR: all three recordings match the earlier 873 walking packets, 880 rule decisions and last image. They stay together through step 17,232. The two closed grips agree through 17,244. Only the longer closed push triggers the door at 17,245. The exit is black in both eyes on all 45 exiting steps; the guard is free at 17,296. The stick then moves the guard 95 cm, not a metre. The other two attempts end hidden. At the last rule decision, 291.25 s, the pipe is still broken.

The recorded tablet state at 17,056, 17,100 and 17,160 is Camera 1, Lobby, 2:22 AM on the simulated museum clock, with “Burst pipe (Storage)” on the second line. The tablet corners project inside both eyes at each sample. The switch turns off at 17,161, but the slab is still drawn in six samples through 17,176. The next sample at 17,220 has no slab. The test checks the game's lowering curve at body-step resolution, not just the button. Each visit restored all 24 saved views after the comparison redraw. Result digest: `315104864c6e55d8799db942e88b1806cc3e553dfa4608080d8f7ea72990a5d8`.

Next: inspect both images for the actual tablet wording, exit prompt, grip, fade and stop. Test the checker with altered controls and frames. Do not rerender intact recordings. Do not count the geometry as proof the text can be read, or an exit as a completed repair.

## The route to Storage

MEASURED offline, R513: from the first free stop, reconstruct the same nine floor cells with three existing controller plans. The input hashes must match before the game runs. The outcomes, controls and rules must then match the independent reports. No fourth variation of this crossing.

| Pace | Input SHA-256 | Caught by | Second | Straight line left to J4, m |
| --- | --- | --- | --- | --- |
| walk | `89653ccf694d69c5a6831235e1781b44fa1c4d65bf0ae4b28d5cb0f6495972b9` | statue | 300.75 | 22.790 |
| run | `c0892511ac285e9fd3ad16e7fee1ec8b1db2f9e101b2944868dafc44130fabed` | listener | 294.75 | 27.803 |
| sneak | `d7f4470c062292183bf392dd39660ba506700968c67607c31ead736c411c1851` | statue | 308 | 24.699 |

All three catches occurred in transit. None reached the use radius, fixed J4 or used another hiding spot. These attempts are useful chase controls, not proof that reaching Storage is impossible. The original route notes use a provisional R512 label. In the shared register R512 is the H17 blind spot and R513 is this route.

## Verification and recovery

MEASURED: [reproduction instructions](../../FLOWS.md#breaking-the-amphora-and-hiding-in-antiquities). Compiled game and prior records verified separately. Chromium 159.0.8154.6, SwiftShader, IWER 2.9.2, 320 × 320 per eye. Both lead recordings kept the same renderer as their control. The three sprint visits were recorded separately. They include the last grip image, not the two long sets of saved frames.

| Play | Input SHA-256 | Original visit | Unpacked observations |
| --- | --- | --- | --- |
| Walk | `a2d4e7208ec9ec9ad1e81a89bffbbb8d91c7208d6d0c06e5cedd5f0874ea340f` | `6f4b3703d6830db91072a4a7473e62ab79f3e980568ee1a9f2ea5d7e8bb7af3e` | `e3ebbf349bbc7ae231aeed41d29d916b3f0b5686d821f965d9354f7eb807e043` |
| Sneak past pot | `f0d9c2db9f7aedee9a5ec4e8416bc893d6812c9b46b0277b5f143f1085472ea6` | `5288769f2b92e17ddfe1df948bba2343fe22230fca464582f92b10325122ef7c` | `f61a393e3e5892ff9deb8a63fe7b5b2a3ea5c2aa57aafaa53b5b8837b29313bd` |
| Sprint 201 | `ddc3c483f3a874e5b0701966689f56a9906501afd5acb2c793aada710d12f586` | `d9c64780685146cc0ae9f0a96c8d22f0a6c43f291ccd08e34ee674d1ea7d577f` | `b39fed9e7415de2351fdf885a7b501cfd483317a7ebfe19097f0c8fe6bc73140` |
| Sprint 204 | `16edab644856ddcd4ec163639c265686614dd180126510ea1161a31edcb12951` | `d1134b6e8a672374c408e9d80faa5aa8b0c1cd1f777af6001b53cd57b7518b23` | `97e9b0c239d2b33d734026f1b1d10ea3d344499648144fef36dea76bee8e6a7a` |
| Sprint 205 | `fbc81a44009b8476dac96916bcc65e677d8235b695d387847e85c05e059c4473` | `635b0264d0d3d50aca08329c7a269f43c7f9edd2c5e0e3280f2c2d5f5d73f575` | `abb3223a89cbcd642f5ae1c767e8e6bbf143f0f0175f6c102f5b17c1e39060ca` |

Two full recordings: 1775 displays and 1762 rule decisions. 104 saved instants, 312 stereo pairs including redraws, 104 exact restorations. The negative checks rejected 86 altered individual records and two displaced comparisons. Separate controller replay reproduced the choices and outcomes on all five visits. The case-key stance differs by less than one micrometre but maps to cells 4583 and 4582 for 278 decisions, from 114.75 s through 184 s. This changes one quiet step source and some distance, music and heart readings. Keep the two exact histories separate. The timing receipts mark xrSlow 788 s; xrSoft 820 s awake, not a frame-rate test.

| Record | Identifier |
| --- | --- |
| Previous records | `c7e30cf2d7da44a6062e864d51171286ca89d4e1` |
| Previous tree | `1e972c07195bf7a2b0543e4e29273312bebcae75` |
| Accepted game | `a0bdaf5e1c4c3d09959a642442c97397a31e004d` |
| Game tree | `4a6f70cbb41c52139d0683a9ef43a0492699db2c` |
| Compiled manifest | `1add07a775eeb3cc7a0de432f3518ac96ea5805d3c8a7f617ecaff184a5c2ea7` |
| Entry script | `5444d87b3adda08ff59b8aa128943301ac4332db2c122779e1a7e0f4d63f84ba` |
| Requests by file | `c748264f1de1d88356485de3571bcdd89dcdd262a5da498475aa97f4e5eadafb` |
| Matched crossing | `6b2676d595e80199ab202f62ecc628a74189a8e0fe93ff0772b55d757e7a7339` |
| Pottery footprint comparison | `b3387d4417f9647c45498a37320f54839598ad1696edf2d9084af286e7362adf` |
| Input and picture challenges | `eb2f2b9ab18bc35ca44119624d3f29c0a829496dbdf10b2ad96462ced69d9acf` |
| Movement, cues and sprint grips | `2f7b97197105bd19966c2b9f3066f2f98f8a702f92f4a260457588bf32381937` |
| Independent controller replays | `e65069be396d8992fbeadcaf9e741301beef8d5bcc44607c7aa0a36754e43c7d` |
| Antiquities mesh | `167edeb6cedce7ad97807c318cc4f781be43ebe65e75e1151ad5965a627db9b6` |
| Hidden walk views | `66ba9a3bb721fe5a8f0e081205a0d77a93daabe0889f358b24e79a91b9db922e` |
| Hidden sneak views | `bb4546e5aa7fb4aafa086ff013cc039490f91f970b54135881709a9d238bdafb` |
| Opening and prompt | `ca73d282f80eab12e2865cb96dda9a69b1ef11e48feb2caff402518886e0147e` |
| Last shared step of R511 | `ca24bacd6a1c0f097c71078a1217338ad506b2092ec442142098e1d7f9163115` |
| Watch and three exit rehearsals | `597fbade97841afa9c3a233fe58d1625e7898083bd01b416300b53a604d22b12` |
| Three failed approaches to Storage | `a7107bde5ef7b442a929a233ff581411940707e7814370a3c0ab411593a6b7ed` |
| Exit board and opening fit | `22cffb32aa6c8e50c1e0f419f36534b3b051e06e3f5aa029bcbf72382c2cb871` |
| Three browser exits and control replays | `315104864c6e55d8799db942e88b1806cc3e553dfa4608080d8f7ea72990a5d8` |
| ready406.qa | `63c998585fbdbbd689aaddfd40b33d7d8416835be9f24a0dc75d7aa22ccb45aa` |
| accepted405.qa | `00f3e2e8a6bfe9e22156d817cedb830e45de5fb692c48d2ac46da05c3e893d65` |
| owner407-night.qa | `46cc675ea87ce4af2fa2315f4bfff08ad7f2d4b3409f1759e5ac498fd2c3241b` |
| owner407-aisle.qa | `13facc5ac57a2ebc1f2a9d09f87a099988359a648c90b868e1d493eac3d54400` |
| owner407-slit.qa | `4d485102698bfd0cb834860a131ea3c9bda7480ea3950aa28eef6b4dcff5ba17` |
| reserve407.json | `0025dddf90539c469a564d5472627d123c509e167f8fb4bd56b9450e52454331` |
| owner407-fast.qa | `a9aaf2bfa8d1fed3acf84235fc77961a7c0675059237ccc4598932e13faec90f` |
| owner407-fast204.qa | `8d9dc9a3e897ffe5cae28568fd85f8c67f914958084fbb9d0779dd14b2d3de1f` |
| owner407-fast205.qa | `f3740a873d7353133eae66d62a53867c7740a8b2961afae600b30e4a060f69f8` |
| exit407-before/amphora-after-stderr.txt | `df82cf04e47517909b37a852092cf078c3a4d2130d621e227b1b9a4d2685956c` |
| exit407-after/amphora-after-stdout.txt | `163c89c29b97b42ebbe89a445c441429448cf4add33d78f326b998a4ae7319fc` |
| locale407.json | `92438e7a72ecbc5711fb0fe6f69b2660725fc927f5662b3cf42da2d6437689aa` |
| proof317/record.json | `16e68b8bab4809d6b1323f8ed2955358950a0bf9c4b3f495aedab565c9aefb24` |
| preview317.json | `d738cda8a30b0d1700ada1875d26b74a8af653cd41ba50afc852b77d5e63419b` |
| record407-pipe-short.qa | `3b369b31a6f6938b8d0b1843e2fc7b6d2772f17898fe22fff6e8596d252d9c4e` |
| report407-pipe-short/archive.sha256 | `a0983fb1146cddc6e838e1643146f99ba25d34490d94da5b0c684c7465dec357` |
| record407-pipe-push.qa | `722cf48c5cba8b22e8c205173ea264f78c9ce23cfeb9469ad2be4c788b3c33be` |
| report407-pipe-push/archive.sha256 | `05fad28d70fabdb14d5e66040ab33fb583eec01aab2d0ffb569d7eade6cf2633` |
| record407-pipe-open.qa | `680ad7d4b7bcb5fdf020bb2fd233e3599a7298116630ab21ecba16c86e990c17` |
| report407-pipe-open/archive.sha256 | `2ac3390879a9138865fb34a3676c4379e2564b19e000381bb69286535574feff` |

Local evidence set through delivery: `e161cd265d35417fb15fc42889488a37610842e3ddc5b5e31017d6defa96c266`. Verify with `sha256sum --strict --quiet -c out/work/ready407.qa`. Retain the previous evidence, proof317, send317, preview317.json, both full visits, the six owner folders and manifests, the two exit rehearsals, jobs407.log and checks407-*.out. Keep record407-pipe-{short,push,open} with their manifests and report407-pipe-* notes. Never edit through a shared file link.

- `407ownerShort` exit 1. The file filter did not recognise the plain run log suffix. The corrected 407ownerShortLog validated that log, both controller records, the picture and the full list of image digests before copying. No play was repeated. SHA-256 `9a01dc3275e5857517f21efe5314857db79498f33674947e2842b3acdef96d10`.
- `407sight` exit 1. Equal floor positions were not equal rendered heads. Keep the 35 floor matches but compare only four saved image pairs with equal head poses. 407sight2 tested both alignments, with the original tolerances. SHA-256 `4238addde17032453b5b102e107af16aaea3a0c879c3b0c791bcaf6d18273f49`.
- `407replay` exit 1. The case-key stance was on opposite sides of the nearest-cell boundary, 4583 and 4582. 407nodeAudit located the discrepancy. Rebuild both histories from the title, verify the quiet source on the first split, and compute both graph distances rather than loosening the comparison. SHA-256 `2a5908ab7dbc7ceb7a0fab5a8e114b3da3059dad3b6b7860ab05c6cd6e6caecc`.
- `407exitMatch` exit 1. The original watch log included its exit line. Check the local exit status and retain that line in the comparison. 407exitMatch2 then matched both reports. SHA-256 `46ad11e2897571bc972d5bd1deb031063d3be8409b57a08bd7c561003d7c4d46`.
- `407window` exit 1. The graph stores its coordinates in Float32 arrays, not JSON precision. Require the exact Float32 value from the map for the graph only. Keep the separate physical hiding point unrounded. SHA-256 `bb451ad1d2792d9a45b788956e6e612e35a9f9bc63838d4cdf3abdc2360757e6`.
- `407returnDoor` exit 1. The first R511 reader equated the tablet switch with the displayed slab. It missed the lowering animation. Test the requested state, the camera sheet and the body-step trajectory of the slab separately. Preserve all three original recordings. SHA-256 `48860ba34b7b02890427694f622e3aed7092df1a8a06a07e1c0af5b4d7ddc992`.

The project-local, headless Blender installation uses English. Six unused translation dictionaries are archived with locale407 and another nine with reserve407. No game data or English resources were removed. To restore after making space, use `node out/work/locale407.mjs restore 92438e7a72ecbc5711fb0fe6f69b2660725fc927f5662b3cf42da2d6437689aa` and `node out/work/reserve407.mjs restore 0025dddf90539c469a564d5472627d123c509e167f8fb4bd56b9450e52454331` inside an exclusive slot. Both sets were checked by decompression and English headless startup.

UNKNOWN: real Quest recognition, grip comfort and performance, the hosted revision and the finish date. No product change, publication, multiplayer change, new quality round, game freeze, film review or paid sound.
