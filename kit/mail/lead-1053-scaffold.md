# Lead 1053 · Dec 22, 2026 · Getting out of hiding and clearing the climate alarm

MEASURED: once the guard had [escaped into the sheeted scaffold](lead-1052-court.md#getting-into-cover), the next problem was when to move quietly. Sprinting out brought the Listener straight back. Sneaking the whole way put the guard in its path in the Service corridor. Walking to the mounted knight and then sneaking got the guard to the Workshop, where a left-hand reset and a wrist turn cleared the fault.

These are three alternatives after the same exit, not successive lives. One route reached the repair. None of these recordings claims dawn or a test on a physical headset.

## What the player sees

- [1074, the alert and the exit](../../deliver/Horror%20VR%20Game%20-%201074%20-%20Workshop%20alarm%20and%20the%20left%20grip%20exit%20from%20the%20scaffold%20in%20emulated%20VR%20-%201280x2100.jpg). On Camera 1 there is no picture. The line under the haze names the Workshop. The guard lowers the tablet, takes the edge with the left hand and slides it aside. The third view is back in the court before the flashlight comes on.
- [1075, sprint](../../deliver/Horror%20VR%20Game%20-%201075%20-%20Sprinting%20out%20of%20cover%20and%20the%20Listener%20stand-in%20lunging%20from%20the%20left%20in%20emulated%20VR%20-%201280x2100.jpg). Look at the extreme left of the first row. There is very little of the Listener in that picture. The next two pictures are already in the catch, 0.05 and 0.30 seconds after contact. The lunge is not advance warning.
- [1076, sneak](../../deliver/Horror%20VR%20Game%20-%201076%20-%20Sneaking%20down%20the%20corridor%20and%20the%20Listener%20stand-in%20catching%20the%20guard%20in%20emulated%20VR%20-%201280x2100.jpg). The last two saved views before contact are one second apart. The third is the first saved catch view, 37 movement steps after contact. These are the frames the visit produced, not a reconstructed close-up.
- [1077, the repair](../../deliver/Horror%20VR%20Game%20-%201077%20-%20Left%20glove%20on%20the%20Workshop%20reset%20and%20dial%20and%20the%20Lobby%20camera%20restored%20in%20emulated%20VR%20-%201280x2100.jpg). The reset is held under the red light, then the left wrist has turned halfway. Camera 1 shows the Lobby again. The tablet reads “Nothing broken right now.” That is not the end of the shift.

Both 640 × 640 eyes are the usual game views from a Quest 3 emulator. The JPGs use the first view at each instant, with labels outside the eyes. No increased exposure, removed creature or replacement game camera. The Listener and hands are unfinished. UNKNOWN: recognition, reach, comfort and frame rate on a real Quest.

## The three routes

MEASURED: first night, seed 19, [fixed input sequence](../../tools/lib/scaffold-xr-route.mjs) from the title in [the compiled game](../../tools/lib/scaffold-xr-live.mjs). No save load, forced enemy, clock jump or steering from game observations. All three visits replayed the 209 original controller packets and 583 rule callbacks through step 8732. At 145.50 seconds the guard was inside H13, the Listener was back on patrol and only the Workshop alarm was outstanding. The first 242 packets and 595 callbacks still matched at 148.50 s, after the exit, flashlight and stick turn. The sprint and sneak had identical departure pictures. Times here are the game's quarter-second readings from midnight unless marked otherwise.

| Stick choice after leaving | What happened |
| --- | --- |
| Full tilt and click to run | At 148.75 s the path from the Listener to the first running footstep was 10.788 m, inside its 20 m range. Contact in the Sculpture court at 149.75 s. |
| Half tilt to sneak | The footstep at 191 s was 2.575 m away. At 191.25 s the next one was 2.069 m away, within 2.5 m. The Listener heard 2 updates. Contact in the Service corridor at 191.50 s. |
| Walk 13.2 m, then half tilt | The nearest walking step was 11.190 m away against a 9 m limit. The nearest sneaking step was 4.157 m away against 2.5 m. No fresh hunt. The guard finished the repair and was alive at the 224.75 s stop. |

The difference was timing, not a detour around the patrol. Walking the first 13.2 m saved 396 movement steps, or 6.6 seconds. From the knight, the two controllers gave the same instructions through the interrupted packet. At the same night times, the Listener's position, node, mode and memory matched for 171 updates from departure until just before 191.25 s. It hunted on the slow crossing but was still patrolling on the mixed one. This is a result for this route and seed, not a recommendation to walk near every creature.

Across 38 matched positions before that interruption, the largest difference in the guard's coordinates was 8.526512829121202e-13 m. The first comparison incorrectly required the pictures at the knight to have identical origins. On this [step-driven recording](../../src/xr/index.js#L283), the [displayed position](../../src/xr/index.js#L449) is one step behind the feet. The final [walking stride](../../src/game/body.js#L201) was twice the sneaking stride. The views were 16.667 mm apart. Checked both against their respective strides. On all 37 later shared packets, displayed coordinates agreed within 8.526512829121202e-13 m.

The [hearing check](../../tools/lib/scaffold-xr-check.mjs) reconstructed the Listener's position between map nodes at the start of each update. It measured the path to the guard at that update, not just the straight line or the distance between nodes. The Listener moves after hearing. At 191 s on the slow route, the path was 2.575 m at the footstep but 2.125 m after the Listener moved. Using the latter would have put the start of the hunt a quarter second too early. On the successful route the closest path after movement was 4.413 m at 182.50 s. There was no second knock, throw or lure after the guard hid.

| Visit | Pace | Moving updates | First s | Last s | Hearing limit m | Closest before move, s | Path there, m | First heard, s |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| quiet | sneak | 166 | 148.75 | 191.5 | 2.5 | 191.5 | 1.342 | 191.25 |
| rush | run | 5 | 148.75 | 149.75 | 20 | 149.75 | 1.884 | 148.75 |
| mixed | walk | 28 | 148.75 | 156.25 | 9 | 149.25 | 11.190 | none |
| mixed | sneak | 237 | 156.5 | 217 | 2.5 | 182.75 | 4.157 | none |

Contact uses the new position, recent hearing, and both path and direct distance. The two catches left the guard travelling, not trying to hide or fix a fault.

| Visit | Contact s | Path after move m | Direct m | Last heard s | Activity |
| --- | ---: | ---: | ---: | ---: | --- |
| quiet | 191.5 | 0.692 | 0.499 | 191.5 | travel |
| rush | 149.75 | 0.694 | 0.400 | 149.75 | travel |

The game asks for warning music when the Listener is within 16 m by path, even if it cannot hear the guard. The table starts with the approach to the original bucket and lists the first and last positive quarter-second updates of each stretch. A warning request can continue while the guard is hidden or the Listener is on patrol. Sound output was disabled. UNKNOWN: what a player would hear or how quickly they would react.

| Visit | Near-music requests, s | New sting and hunt after hiding, s | Scream request, s | Hit delay, s |
| --- | --- | ---: | ---: | ---: |
| quiet | 126–152.75, 180.5–191.5 | 191.25 | 191.5 | 0.4 |
| rush | 126–149.75 | 148.75 | 149.75 | 0.4 |
| mixed | 126–154.75, 178–205.75 | none | none | none |

## One exit

The player pressed the tablet button with the grip open. At 146.25 s the tablet showed “1:13 AM”, Camera 1 of 9, Lobby, “No picture. The cameras see only haze.” and “Broken: Climate alarm (Workshop)”. The alert had started at 30 s. The player lowered the tablet before reaching for the edge. The left fist uses the Touch Plus grip offset. The right flashlight uses the ray origin, not the centre of that grip.

| Motion | Movement step | Hand travel mm | Edge travel mm | Gap mm | Grip | Exit requests so far | Prompt inside L / R |
| --- | ---: | ---: | ---: | ---: | --- | ---: | --- |
| edge | 8810 | 0.000 | 0.000 | 0.000 | open | 0 | yes / yes |
| take | 8811 | 0.000 | 0.000 | 0.000 | closed | 0 | yes / yes |
| middle | 8815 | 80.000 | 80.000 | 0.000 | closed | 0 | yes / yes |
| under | 8818 | 149.000 | 149.000 | 0.000 | closed | 0 | yes / yes |
| leave | 8819 | 151.000 | 150.000 | 1.000 | closed | 1 | yes / yes |
| spent | 8820 | 151.000 | 150.000 | 1.000 | closed | 1 | yes / yes |

At 149 mm there was no request. The next pull reached 151 mm, stopping the edge at 150 mm. It sent exactly one request at step 8819. Holding for another step did not repeat it. The rules accepted the exit at 147 s. The guard moved from x = 1.5 to 3.25 m at z = 31.5 m and became free at 147.75 s. The player switched the right flashlight back on and turned with the right stick. All departures were from the same point and direction.

The prompt to **get back in** is a separate check. Its board extended outside the left eye at step 8899, both eyes at 8911 and the left eye at 8912. Across three visits that made 9 flagged packets. The words themselves look intact in the saved sprint pictures at steps 8911 and 8912. There is no saved picture of 8899. These are board bounds, not a count of cut-off letters. The exit gesture itself and the Workshop instructions passed the recorded bounds checks.

## The Workshop repair

The last half-tilt packet reached the panel at step 13007 while sneaking. Step 13020 was stationary. Both were on the same 216.75 s rule reading. The guard's feet were at x = 40.2, z = 1 m, with the torch still in the right hand. This is actual travel from the office, not a spawned panel test.

- At 217.25 s the index finger touched the reset. The first touch alone gave no credit. Across the held samples the reset moved as far as 9.111 mm. Twelve quarter-second credits from 217.50 through 220.25 s paid for three seconds. The prompt changed from “Hold the reset, then turn the dial back” to “Turn the dial until the light is green”.
- Taking the dial gave no free time. The left wrist turned from 0° to −90° with the grip at the knob. At 221.75 s the wrist was at −45° and the counter had one second left. Eight quarter-second credits from 221 through 222.75 s finished the other two seconds. The hand, requested angle and displayed dial were recorded separately.
- The game credited five seconds in total, cleared J3 and its haze, and first showed green at step 13366, 222.75 s. Opening the grip did not undo the repair. Camera 1 returned at the settled tablet sample at 224.25 s. At 224.75 s the tablet was down, the game clock read 1:52 AM and two further faults had yet to occur.

The first sampled catch in each losing visit came after the game had registered contact. The interrupted controller packet ran through step 3 of the sprint lunge and step 37 of the sneak lunge. The guard stopped travelling at steps 8986 and 11491 respectively. Both visits had black pictures at catch steps 85 and 120, then the title at 180 and 240. The night reports were:

- Sprint: “Night 1: The Listener caught you at 1:14 AM, with 0 of 3 faults fixed.”
- Sneak: “Night 1: The Listener caught you at 1:35 AM, with 0 of 3 faults fixed.”

## Both eyes

MEASURED: for each sampled game view before the cut to black, a second draw omitted the Listener meshes and a third restored them. The [pixel reader](../../tools/lib/van-xr-pixels.mjs) requires identical RGB on restoration. The [contrast grid](../../tools/lib/xr-booth-meter.mjs) uses 4 × 4 pixel squares. A square counts when the mean luma changes by more than 12. At least 12 such squares and mean difference at least 16 clear the grid. A separate [head test](../../tools/lib/stall-xr-pixels.mjs) counts changed pixels inside the projected head, with a strong change requiring more than three levels in the mean of RGB. That projection alone does not prove visibility.

For a possible warning we required both a clear grid and a strong change in the head area in **each** eye, before the catch. Samples meeting both tests after the scaffold hide and before contact or the stop: sprint none; sneak 191 s; mixed 181.5 s. These are discrete samples, not a measurement of the continuous time visible.

- On the sprint at 149.50 s, 14 movement steps before contact, the Listener changed only the leftmost 41 columns of the left eye and 31 of the right, out of 640 per eye. All 52 and 40 counted squares were darker with the figure present. The whole-figure grid passed even when its origin was shifted (15 of 16 alignments on the left and 16 of 16 on the right, including the original). Neither eye contained a projected head pixel. The last saved view before contact does not demonstrate a recognisable warning. Keep this failure open independently of the music request and clear lunge.
- On the slow route at 191 s, 23 movement steps before contact, the Listener was low on the left. There were 5,806 and 4,635 strong changes in the head area. The grid passed all 16 alignments per eye. This sample shows the head, not that the player had time to react.
- On the successful route at 181.50 s there were 232 and 233 strong changes in the head area. At the closest sampled path at 182.50 s the head projected into both views but none of those pixels changed. A change elsewhere on the figure is not enough.
- At 224.25 s the [tablet updated its camera target](../../src/game/tablet.js#L201) during the diagnostic redraw. Offscreen draws were 9, 36 and 9. The second and third RGB buffers were identical. The first differed by 37,352 / 38,437 pixels, all within the feed bounds. Kept all three images, verified the refresh separately, used only the original for the status and excluded this sample from the Listener comparison. No tolerance was added to the other restorations.

Pairs in this table are left / right. The final column is for the grid only. Catch steps refer to the lunge, not the time at which the guard last had control.

| Visit | Sample | Rules s | Catch step | Listener | Projected head px | Changed there | Strong there | Squares | Mean change | Grid |
| --- | --- | ---: | ---: | --- | --- | --- | --- | --- | --- | --- |
| quiet | step-8777 | 146.25 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-8811 | 146.75 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-8818 | 146.75 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-8819 | 146.75 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-8881 | 148 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-8911 | 148.5 | – | patrol | 87 / 87 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-8972 | 149.5 | – | patrol | 78 / 77 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-9283 | 154.5 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-9763 | 162.5 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-10747 | 179 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-10807 | 180 | – | patrol | 31 / 32 | 31 / 32 | 31 / 31 | 8 / 10 | 29.6 / 26.5 | no / no |
| quiet | step-11408 | 190 | – | patrol | 315 / 130 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| quiet | step-11468 | 191 | – | patrol | 5969 / 4771 | 5949 / 4758 | 5806 / 4635 | 527 / 473 | 36 / 36.6 | yes / yes |
| quiet | interrupted | 191.5 | 37 | hunt | 271260 / 272390 | 266642 / 268282 | 266463 / 268107 | 20747 / 21528 | 161.8 / 158 | yes / yes |
| quiet | end-72 | 191.5 | 72 | hunt | 275709 / 272965 | 269363 / 268106 | 266029 / 265162 | 20959 / 21390 | 157.7 / 156 | yes / yes |
| quiet | end-84 | 191.5 | 84 | hunt | 285311 / 282634 | 278819 / 277376 | 275519 / 275395 | 20458 / 20782 | 160.6 / 158.1 | yes / yes |
| rush | step-8911 | 148.5 | – | patrol | 87 / 87 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| rush | step-8912 | 148.5 | – | patrol | 84 / 84 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| rush | step-8972 | 149.5 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 52 / 40 | 16.2 / 16.8 | yes / yes |
| rush | interrupted | 149.75 | 3 | hunt | 61 / 61 | 61 / 61 | 56 / 60 | 1179 / 948 | 72 / 71.3 | yes / yes |
| rush | end-6 | 149.75 | 6 | hunt | 3807 / 3852 | 2012 / 1688 | 2002 / 1685 | 1994 / 1809 | 72.2 / 73 | yes / yes |
| rush | end-18 | 149.75 | 18 | hunt | 82808 / 82831 | 82388 / 82642 | 82068 / 82388 | 7927 / 7641 | 130.9 / 131.8 | yes / yes |
| rush | end-36 | 149.75 | 36 | hunt | 279817 / 276840 | 274038 / 273064 | 273981 / 272952 | 21082 / 21517 | 159.6 / 157.2 | yes / yes |
| rush | end-72 | 149.75 | 72 | hunt | 274713 / 272014 | 268391 / 267201 | 258652 / 259735 | 20377 / 20891 | 160.8 / 158.4 | yes / yes |
| rush | end-84 | 149.75 | 84 | hunt | 283103 / 280302 | 276317 / 275102 | 275086 / 274488 | 20397 / 20317 | 159.4 / 160.3 | yes / yes |
| mixed | step-9367 | 156 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| mixed | step-9763 | 162.5 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| mixed | step-10411 | 173.5 | – | patrol | 29 / 27 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| mixed | step-10892 | 181.5 | – | patrol | 238 / 237 | 238 / 237 | 232 / 233 | 112 / 107 | 74.3 / 77.3 | yes / yes |
| mixed | step-10952 | 182.5 | – | patrol | 787 / 795 | 0 / 0 | 0 / 0 | 101 / 107 | 37.3 / 37.1 | yes / yes |
| mixed | step-12067 | 201 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| mixed | step-12127 | 202 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| mixed | step-12571 | 209.5 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| mixed | step-13035 | 217 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| mixed | step-13050 | 217.25 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| mixed | step-13215 | 220 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| mixed | step-13245 | 220.5 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| mixed | step-13306 | 221.75 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| mixed | step-13351 | 222.5 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| mixed | step-13366 | 222.75 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| mixed | step-13367 | 222.75 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |

## Reproduction record

MEASURED: [commands and inputs](../../FLOWS.md#from-the-scaffold-to-the-workshop). The checker rebuilt the package, regenerated each fixed input tape and replayed the game rules and movement outside the browser. It compared all recorded callbacks, controller packets, contact and report times, hand positions, movement, two-eye poses and sound requests. It also verified the lossless image payloads and original GL readings. It did not change the runtime or the previous court recordings.

| Visit | Packets incl. tail | Tail | Movement steps | Rule callbacks | Stereo samples | Picture draws | Altered copies rejected |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| quiet | 308 | 6 | 11491 | 767 | 20 | 52 | 22 |
| rush | 254 | 9 | 8986 | 600 | 13 | 31 | 22 |
| mixed | 383 | 0 | 13488 | 900 | 17 | 51 | 24 |

Across 3 visits: 945 packets, 33,965 movement steps, 2,267 callbacks, 436 moving updates after hiding, 50 stereo samples, 134 picture draws and 41 paired figure comparisons. The recorder omitted 615 main-canvas draws of repeated packets 3–207 across the three visits, not controller updates, offscreen work or any saved views. All 363 local replies were accounted for, without page errors or failed or blocked requests. The checker rejected 68 altered copies, including missing cues, incorrect grip or movement, missing eye data and false repair credit.

Largest differences against replay: 1.7053025658242404e-13 m on position or range, 1.4210854715202004e-14° on body angles, 2.220446049250313e-16 on beam components and 4.440892098500626e-16 on exit direction. The first comparison missed the effect of this last difference on the [sliding edge](../../src/xr/way.js#L216). Maximum differences were 2.7755575615628914e-17 m in projected travel and 2.220446049250313e-16 m at the handle. Reconstructed each handle exactly in its own coordinates. The end stop and exit requests still matched exactly. The reconstructed distances after creature movement differed by at most 3.552713678800501e-15 m. Largest eye rotation error 0.000006924807659011726°, midpoint 0 m, eye spacing 1.0132830546849547e-9 m.

- Game 5c354f8b51512ca46b83d0f863e8bcfc5b71bdab, tree f9e332d4102893298fee460a1eabf8be7ea01058, previous records f037cc0fcf7d48475dfcb80456f0ff1c64eca8bf. Browser 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Package 0b561d0489e38446cbd69f6a09d8fd7f279d87ddc7684caa58ae767e8c9f9cb2, script d9e7c13cc37b75ce38cc4ad680a2f07c0ca56df86a8dd2978486629effd92fce.
- Matched departure packets 096e003453466e307aaa38398b33dd07173d77c1aca2c73a52229504995740c6, callbacks a3480165f3a8e64581182bcd62b0e8a65ff29ceec133ed32bfe144b9c660b953, departure picture 8c267f306d951a78cc1022f0173a992813e038c275317b850c77da34ab7e181f, common patrol 01d7b24713db0752fa75ce359a91e9784b1796dbed8780841efd06024e0ecaaf. Three-visit replay ed44834b08b8244d05f9a2ce4cea0087fc124ad3f3e67354ca8261c403ebbc91. [JPG assembly](../../tools/lib/scaffold-xr-stills.mjs) e7ee28426e9c453e43a1aa62a8bcf0572658cf3f55361f78c484384a02fca6ea. Evidence list 8d0b5286afb3f74c122f46545b38f4b8f92bb9fc542fc72c93bf377f4b7a3135.
- quiet: bc340a0c50b2459a998ef33481e17ff1203dfc82d603a103ed3b693ca8b038a6 (visit), 157a47f6528c042d0142418e9c9ee37d98cf3999d26261163f8f6f3a3169c354 (observations), 80ff4ab6fc342b078abf5bd5ed8959f3baed4711bc929e3285e30b21bb66bcff (controller tape), ad814c930d0541332a3935035501faef2370bcbfcdbfb8998489948423b5e251 (replay movement).
- rush: 3c923cd3005ab8615251ad82f77d8f952663a67bb3760e163645ceeee5fa9b5b (visit), 57748b6ec08033d90f476543fbce37cb3da86527265465fa08dc6aba4627ce0c (observations), b62847a5827231beb30d372537309b60e326e5beb84d957fc22dcd9f5cc49ff7 (controller tape), ae1ed6a2260fdc2e64c564ef4316c2f4c2686f259d2487b4e95ecb1e72e4e86c (replay movement).
- mixed: 10df96c6b560c6bd93743aa85402a2de338f1676d092673decd940e3e7035e32 (visit), 20f1825e4d4d791abfff69fd7fc0a84e78a92b60a9f2fe693c37f2b1c7ad678c (observations), 0044c444edd7b5e5c3bdf89f1812cfaf508428673ac7217e37c027cc8ad1727e (controller tape), a1708311a2ddc24443f005ba111691b024573e71943c574cc4733e0095655c57 (replay movement).
- Exceptions kept: 435edgePlan (1), 435planTrace (1), 435mixedRead (1), 435mixedPanel (1), 435audibleTrace (1), 435quietControls (1), 435matchedCross (1). The first planner reused a turn name. The pose reader initially treated the torch as a grip. The first panel reader expected a stop on the final sneak packet. The camera refresh failed the first restoration comparison. The first reader of available hides expected one list, not separate open and shut lists. Corrected the readers against the unmodified recordings. No replacement visit.

## Next playable step

MEASURED: the surviving guard is standing in the Workshop with an empty left hand, flashlight on and tablet down. The Listener is on patrol in the Lobby. The Lamplighter and Statue are dormant, scheduled for 270 and 510 s respectively. On this night the Workshop spray booth H5 is shut. The Service corridor trolley under a dust sheet H9 and the riser cupboard H10 are open. The [map](../../data/map.json) gives a crouching approach to the trolley and standing entry to the cupboard. Open does not mean safe.

R578. Preserve all 383 packets of the mixed visit through step 13488. From the same title and repair history, take the Workshop door to the Service corridor and try real cover before the second alert. Compare a sprint and a sneak toward the same available spot. Check the hand action, the view during entry and from cover, each creature's actual movement and the next tablet warning. Retain a catch or failed entry as well as a successful approach. Do not open the spray booth by hand-editing the night, set a creature's position, skip time or change the hearing rules. Outcome UNKNOWN.
