# R669: the Lamplighter comes back

Dec 24, 11:55:16 AM MT Mountain Time. Job 516, lead 1134, status 426. Rough play, not a quality round or a trailer render. [Play the route](../../FLOWS.md#the-lamplighter-at-the-confessional).

MEASURED on the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/4fba1ddfbad12b6c7bd16346b87737934d281e48) with emulated Quest 3 controls: The Lamplighter passed the confessional and came back. Checking the tablet at 80 s led to discovery at 81.25 s and a catch at 81.5 s. Waiting until 84.25 s left the guard hidden through 87 s. The other control never lifted the tablet. It also stayed hidden. These are three attempts at the same search, not three nights played to dawn.

[Moment T8](../12-FILM.md#L16) asks for the lamp to pass the lattice, stop and come back. We got the return through ordinary play. Across 24 quarter-second intervals between approaches, the smallest horizontal displacement was 0.03760 m. That gives a reversal, not evidence of a sustained stop. Keep the movement. Do not freeze the creature for the trailer.

## What changed between attempts

MEASURED on Night 1 with seed 12. The [prewritten commands](../../tools/lib/lattice-route.mjs) start at the title with the flashlight in the right hand. The [first eight legs](lead-1133-jamb.md#route-to-try-not-a-recorded-encounter) lead to the Service corridor. The Lamplighter wakes at 30 s. The Plant room breaker fails at 53 s. The second sprint starts after 60 s. A hunt starts at 60.5 s. The guard runs through Antiquities and the arch into Paintings and takes the door while it is still available. No other enemy wakes on this part of this night.

| Body step | MEASURED input or effect |
| ---: | --- |
| 4379 | The confessional becomes the offered hiding place. |
| 4384 | The sprint ends beside the door. |
| 4418 | Left grip takes the door edge. |
| 4428 | Pull at 199 mm. No entry request yet. |
| 4429 | Command 201 mm. The grip stops at 200 mm and sends one request. The right trigger switches off the beam. |
| 4440–4441 | The rules accept the request at 74 s. The body starts to enter on the following step. |
| 4516 | Hidden at 75.25 s. The game uses H20, internal index 19. |
| 4800 or 5055 | One left X press on the early or delayed run. None on the dark control. |

The controller traces differ from the dark control only at that single press up to the recorded end of each attempt. MEASURED: probe: 1 identical views and 293 matching rule callbacks before the press; read: 5 identical views and 320 matching rule callbacks before the press; wait: 7 identical views and 337 matching rule callbacks before the press. The probe has no X press. Two negative tests inserted a simultaneous right trigger. The [input check](../../tools/lib/lattice-route.mjs) rejected both. The [state check](../../tools/lib/lattice-check.mjs) independently replayed the body, door, events and rules. Comparing state across engines is not a pixel comparison across renderers.

## When the Lamplighter knows

The [entry test](../../src/sim/night.js#L329) asks whether the pursuer saw the guard get in. The [hidden test](../../src/sim/night.js#L268) checks light, distance and line of sight before the enemy moves. The [contact test](../../src/sim/night.js#L750) checks the route distance after movement. These are not image tests.

MEASURED: the last positive sight check on approach was 73.75 s. At entry the Lamplighter did not know the hiding place. During the unlit wait the rules would admit discovery from a lit device at 75.5–78 s and again at 81.25–84 s, inclusive at quarter-second rule samples. Raising the tablet at 80 s leaves it shining as the next window opens. On the delayed attempt the next lit sample is at 84.25 s, outside that window. The Lamplighter resumes patrol at 86.25 s. This is not a promise of safety on other seeds, timings or paths.

| Rule time | Enemy node | Horizontal distance to the guard's eye position | Path distance to H20 entry node | Knows H20 on dark control |
| ---: | ---: | ---: | ---: | --- |
| 76.25 s | 6474 | 1.151 m | 0 m | No |
| 79.25 s | 6464 | 5.752 m | 5.37 m | No |
| 82.25 s | 6472 | 1.751 m | 0.60 m | No |

Distances here use the enemy's rule position after the move. The eye is inside at x 59.2, y 1.62, z 32.2 m. Node 6474 is at the entrance, not at the eye. The gap to the rendered root is a separate horizontal measurement. MEASURED: the three extrema in the sampled rendered path were 76.5 s (4591), 1.151087 m; 79.5 s (4771), 5.751955 m; 82.5 s (4951), 1.750713 m.

## What the guard can see

MEASURED: the [two-eye test](../../tools/lib/lattice-eyes.mjs) uses the moving frame, checks that the held and restored frames have identical RGB, then compares against views with just the bulb mesh removed and with the stand-in removed. The light stays on. Exclude all pixels changed by removing that mesh before measuring the rest of the body. Head means body signal inside the projected head outline, not a facial feature detector. Strong pixels change by more than 3 levels in the arithmetic RGB mean. Values are left / right, never summed across eyes.

The [grid](../../tools/lib/xr-booth-meter.mjs) counts 4 × 4 pixel cells with an absolute mean luma change over 12. A pass needs at least 12 cells and their mean change at least 16. MEASURED: both eyes cleared this body test at 26 of 34 sampled times. At 7 samples at least one eye had zero strong body pixels, including 0 samples where an eye had bulb signal but no strong body reading. At 9 samples at least one eye lacked a strong body pixel in the projected head. A grid miss does not establish invisibility. A pass does not establish headset recognition.

| Time (s) | Body step | Rendered root (m) | Body | Bulb | Head area | Cells | Mean change | Grid pass |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| 75.5 | 4531 | 3.522405 | 5,526 / 5,505 | 205 / 207 | 614 / 621 | 91 / 96 | 32 / 30.5 | yes / yes |
| 75.75 | 4546 | 2.85525 | 8,346 / 8,349 | 402 / 403 | 1,134 / 1,131 | 177 / 177 | 30.9 / 30.7 | yes / yes |
| 76 | 4561 | 2.197974 | 14,143 / 14,184 | 544 / 542 | 1,976 / 1,991 | 197 / 202 | 26 / 25 | yes / yes |
| 76.25 | 4576 | 1.56653 | 18,434 / 18,158 | 814 / 827 | 3,063 / 3,095 | 427 / 433 | 20.3 / 20.1 | yes / yes |
| 76.5 | 4591 | 1.151087 | 27,798 / 27,494 | 160 / 0 | 7,266 / 7,041 | 577 / 548 | 27.1 / 26.5 | yes / yes |
| 76.75 | 4606 | 1.466375 | 24,665 / 24,683 | 673 / 2,925 | 6,862 / 6,796 | 683 / 678 | 32.3 / 31.7 | yes / yes |
| 77 | 4621 | 1.854887 | 14,484 / 14,356 | 400 / 396 | 1,175 / 1,168 | 345 / 369 | 21.6 / 21.2 | yes / yes |
| 77.25 | 4636 | 2.275984 | 11,025 / 10,801 | 232 / 228 | 779 / 774 | 367 / 341 | 28 / 27.2 | yes / yes |
| 77.5 | 4651 | 2.697244 | 8,616 / 8,585 | 142 / 138 | 501 / 487 | 388 / 371 | 36.4 / 34.6 | yes / yes |
| 77.75 | 4666 | 3.114863 | 6,825 / 6,745 | 0 / 2 | 335 / 337 | 323 / 313 | 29.9 / 29.5 | yes / yes |
| 78 | 4681 | 3.525494 | 4,386 / 4,538 | 0 / 0 | 77 / 116 | 210 / 221 | 22.8 / 22.5 | yes / yes |
| 78.25 | 4696 | 3.898265 | 1,006 / 1,267 | 0 / 0 | 0 / 0 | 38 / 53 | 21.5 / 21.8 | yes / yes |
| 78.5 | 4711 | 4.23376 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| 78.75 | 4726 | 4.642686 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| 79 | 4741 | 4.999013 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| 79.25 | 4756 | 5.390321 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| 79.5 | 4771 | 5.751955 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| 79.75 | 4786 | 5.302519 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| 80 | 4801 | 4.871536 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| 80.25 | 4816 | 4.509337 | 53 / 71 | 66 / 78 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| 80.5 | 4831 | 4.164522 | 625 / 655 | 114 / 111 | 354 / 353 | 17 / 19 | 36.5 / 33.3 | yes / yes |
| 80.75 | 4846 | 3.8376 | 3,520 / 3,589 | 154 / 151 | 460 / 452 | 91 / 94 | 33 / 32.6 | yes / yes |
| 81 | 4861 | 3.45 | 6,470 / 6,431 | 247 / 246 | 661 / 651 | 147 / 148 | 30.7 / 30.6 | yes / yes |
| 81.25 | 4876 | 3.033994 | 8,850 / 8,726 | 428 / 421 | 1,098 / 1,080 | 155 / 160 | 29.5 / 29 | yes / yes |
| 81.5 | 4891 | 2.618631 | 12,756 / 12,796 | 155 / 531 | 1,661 / 1,687 | 188 / 191 | 26.7 / 26.4 | yes / yes |
| 81.75 | 4906 | 2.269601 | 12,260 / 12,088 | 675 / 674 | 1,451 / 1,434 | 151 / 184 | 24.4 / 22.6 | yes / yes |
| 82 | 4921 | 1.981236 | 11,243 / 11,054 | 776 / 787 | 1,690 / 1,712 | 356 / 350 | 19.7 / 19.8 | yes / yes |
| 82.25 | 4936 | 1.764527 | 11,777 / 11,774 | 1,160 / 1,188 | 2,393 / 2,412 | 365 / 357 | 21.7 / 21.9 | yes / yes |
| 82.5 | 4951 | 1.750713 | 11,060 / 11,233 | 1,061 / 1,090 | 2,268 / 2,301 | 320 / 315 | 22.2 / 22.5 | yes / yes |
| 82.75 | 4966 | 1.960235 | 10,067 / 10,120 | 191 / 189 | 657 / 656 | 126 / 120 | 19.4 / 19.6 | yes / yes |
| 83 | 4981 | 2.24368 | 9,983 / 9,578 | 0 / 9 | 696 / 682 | 390 / 375 | 22.1 / 21.3 | yes / yes |
| 83.25 | 4996 | 2.587106 | 10,174 / 10,046 | 13 / 0 | 610 / 605 | 535 / 510 | 54 / 51.5 | yes / yes |
| 83.5 | 5011 | 3.014388 | 7,728 / 7,658 | 51 / 65 | 351 / 353 | 417 / 401 | 38.6 / 38.2 | yes / yes |
| 83.75 | 5026 | 3.448765 | 5,470 / 5,452 | 0 / 0 | 262 / 282 | 257 / 260 | 31 / 29.7 | yes / yes |

### What the opening hides

Five diagnostic comparisons remove only the VR hiding shell, not the walls, player or scenery. Off is an explanatory redraw and never counted as play. Strong pixels in the same left / right order:

| Time (s) | Step | Body | Body off | Bulb | Bulb off | Head area | Head area off |
| ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 75.75 | 4546 | 8,346 / 8,349 | 9,239 / 9,231 | 402 / 403 | 402 / 403 | 1,134 / 1,131 | 1,178 / 1,177 |
| 76.25 | 4576 | 18,434 / 18,158 | 28,523 / 28,244 | 814 / 827 | 814 / 827 | 3,063 / 3,095 | 3,099 / 3,127 |
| 79.25 | 4756 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 |
| 81.25 | 4876 | 8,850 / 8,726 | 9,278 / 9,152 | 428 / 421 | 428 / 421 | 1,098 / 1,080 | 1,109 / 1,093 |
| 82.25 | 4936 | 11,777 / 11,774 | 18,144 / 18,183 | 1,160 / 1,188 | 1,160 / 1,188 | 2,393 / 2,412 | 2,430 / 2,469 |

MEASURED: no pixel in either eye changed when the stand-in was removed at the seven quarter-second samples from 78.5 through 80 s. At 79.25 s this was still true without the hiding shell. The [map](../../data/map.json#L1883) puts the third gallery partition between the eye and the root of the figure. Its [solid centre](../../pipeline/blender/rooms/paintings.py#L539) runs from z 31.5 to 36 m at x 56.5 m and is 3 m tall.

The [second reader](../../tools/lib/lattice-guards.mjs) cast rays from each recorded eye through the centres of the pixels in the [projected head](../../src/xr/index.js#L768). All those rays crossed the partition's centre plane within its outline at each of the seven samples. At 79.25 s that was 114 of 114 on the left and 115 of 115 on the right. The gap is consistent with occlusion by the gallery wall. This map test neither removes the wall nor establishes that it is the only obstruction.

### Tablet and catch

MEASURED: the raised tablet covers the first glimpse on the left. At 80.25 s, the unlit run had 119 / 149 strong pixels for the whole figure, including the bulb. The early check left 0 / 149. All 119 lost pixels changed under the tablet. Without the bulb, even the unlit 53 / 71 fell short of the body test. Both eyes next cleared that test at 80.5 s with the tablet down and 80.75 s with it up. No clipped instruction letters were detected in the sampled views. These are samples, not exact thresholds for human vision.

To separate the tablet from the exit words, the [capture](../../tools/lib/valve-glance-live.mjs#L90) omitted only the tablet and left the instruction in place. At steps 4800, 4801, 4816, 4831, 4846, 4861 and 4875 the resulting RGB bytes in both eyes matched the dark run exactly. Removing both the instruction and the tablet matched the dark run with its instruction removed. The head masks, eye transforms, light and figure transforms agreed. At 4876 discovery changed the pose and neither comparison matched. Do not treat later frames as a tablet-only comparison.

MEASURED: both X presses select Camera 1, Lobby, with the broken Plant room breaker on the list. Only the early press produces a catch. The rule clock and body freeze at step 4891. The catch age advances separately. The camera does not update during the lunge. The saved picture on the descending tablet is not evidence of a live refresh. The last sampled view before the black cut is age 84. At 85 both eyes are black.

| Catch age (steps) | View | Body | Bulb | Head area |
| ---: | --- | ---: | ---: | ---: |
| 0 | lit | 12,263 / 12,277 | 1,106 / 1,085 | 2,613 / 2,562 |
| 1 | lit | 9,137 / 11,731 | 1,065 / 1,041 | 2,481 / 2,451 |
| 4 | lit | 8,705 / 10,159 | 954 / 941 | 2,188 / 2,162 |
| 6 | lit | 8,792 / 9,319 | 894 / 888 | 2,063 / 2,038 |
| 12 | lit | 15,676 / 15,331 | 2,990 / 2,994 | 5,929 / 5,940 |
| 16 | lit | 34,652 / 34,255 | 934 / 2,063 | 22,362 / 22,392 |
| 17 | lit | 46,029 / 44,394 | 1,816 / 1,947 | 32,590 / 32,558 |
| 22 | lit | 208,112 / 201,999 | 1,889 / 440 | 199,754 / 196,457 |
| 42 | lit | 248,278 / 247,457 | 1,108 / 145 | 248,274 / 247,455 |
| 83 | lit | 242,633 / 246,895 | 0 / 0 | 242,633 / 245,369 |
| 84 | lit | 239,350 / 242,270 | 0 / 0 | 239,350 / 241,911 |
| 85 | black | 0 / 0 | 0 / 0 | 0 / 0 |

The first eye reader expected one draw of the status strip in each eye. The first projection check assumed an unrelated locker field. Reading the face corners directly showed that at catch ages 12 and 16 the entire strip was below both eyes. The [guard](../../tools/lib/relay-eyes.mjs#L23) now requires that projection for a missing strip on the descending tablet. The first picture check also assumed a camera-outage field absent from this recording. The [corrected check](../../tools/lib/lattice-stills.mjs#L66) reads the active fault, camera number, actual display and repair line. All three corrections used the original capture.

UNKNOWN: ease of reading, creature recognition, reach and comfort on physical Quest hardware. The creature is a stand-in. No approval of creature art, film, darkness or quality.

## Managed GPU

MEASURED: one managed T4 call. Modal client 1.7.0. Checked stop support before launch. Chromium 140.0.7339.16, renderer ANGLE (NVIDIA, Vulkan 1.4.357 (NVIDIA Tesla T4 (0x00001EB8)), NVIDIA). One door view verified before the three visits. Readback e60a3292886d8ea68fe302bce299947ed116268443ea8046780097c9242d575c. The detached submitter stopped waiting for its last log lines. The actual receipt and decoded files, not that console message, establish the result. MEASURED: at Dec 24 11:48:28 AM MT the one stop request for ap-OO5IKRRnlTpArvX61yn2bJ returned “Could not stop managed GPU app: credential resolution denied (404)”. The time-limited call had already returned. Shutdown UNKNOWN. STATED by Partner in reply to the single report: treat this as cleanup, not a blocker. Use a time limit, not another stop after collecting a completed detached result. No retry or relaunch.

| Visit | Packets | End step | Rule callbacks | Stereo samples | Frame records | Feed updates | Last rule time (s) |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| probe | 94 | 4384 | 293 | 1 | 6 | 0 | 73 |
| dark | 181 | 5221 | 349 | 64 | 390 | 0 | 87 |
| read | 173 | 4891 | 327 | 27 | 189 | 7 | 81.5 |
| wait | 181 | 5221 | 349 | 15 | 111 | 6 | 87 |

- App ap-OO5IKRRnlTpArvX61yn2bJ, call fc-01MAMNGXXJJBEJR0HYP7493QEA. Volume `horror-vr-lattice-516`. Receipt `/4fba1ddfbad12b6c7bd16346b87737934d281e48/receipt.json`. The sibling probe, dark, read and wait directories hold the visit logs and named lossless frames. The receipt lists the individual paths, lengths and hashes. Local mirror `out/work/lattice516-cloud/`.
- Package 2dba7e3dc41871d9a7648fac8b0a0ac60cbe96c133d3fb5c406b1ad6b166377f, stage d11a923dcaaaf26fd118a61452f0a86e8f505047a9a89d0348bb7d37c62baa73, programs 03d8da8557a4d0defc86933a8507295413a5dbb16588a54a780b90967deff30a. Same 135 file entries as the installed package. No runtime edit or deployment.
- Receipt 21028594e15b24c4f99118936e57e38da814c11082146287b2a6d4003d985c10. 387 entries, 383 lossless image files, 49,972,736 logical bytes. 696 frame records include 313 references to exact earlier pictures. 0 replay mismatches. These are not FPS measurements.
- Software acc685f22d1960be67d994adacba2751910f6af56397af7073550a39917b5725. [Three browser controls](../../tools/lib/lattice-run.mjs), [GPU verifier](../../tools/lib/valve-glance-cloud.mjs), visit summaries 97af324a951d2f2753ebc7261ef12e0d0dd1bc3fb17c2ff15ea9d9ef97e557cd, pixel record be09b4cee7ed8d0f368167fe09cb7dcd4558aa0990511112d4129f5eeb9e5a5a, findings 2ebe6fd6c44922ee0742851787abe968ba8cdf8df9680889108f50a396604353. [Second reconstruction](../../tools/lib/lattice-guards.mjs) 5298c6e5224e68167e83e0b0bea5501931ffa8c305ed5a24cad4b68178700103. No staff or external reviewer implied.
- One-shot stop receipt 3c7800b54af80a22e9ee3535c5d03a57feb48eca84c613cf7f6b22f38d605813. No Runpod, personal rendering, public release, paid audio or final film.

## Pictures

Each [sheet](../../tools/lib/lattice-stills.mjs) uses the moving views only, both eyes at full captured size. No gain or redraw. Emulated VR with 640 × 640 per eye. Each JPG is 1280 × 2100. Record b6cd5e1fca11d43d949338bc1f440d8090034ae2380252f9be6abb66a49fa8e0.

- [1357](../../deliver/Horror%20VR%20Game%20-%201357%20-%20Sprint%20to%20the%20confessional%20and%20left%20grip%20on%20the%20door%20in%20emulated%20VR%20-%201280x2100.jpg): the sprint, the left grip just short of entry and the first view from inside.
- [1358](../../deliver/Horror%20VR%20Game%20-%201358%20-%20The%20Lamplighter%20stand-in%20passing%20the%20confessional%20and%20doubling%20back%20in%20emulated%20VR%20-%201280x2100.jpg): the first pass, the gap and the return without lifting the tablet.
- [1359](../../deliver/Horror%20VR%20Game%20-%201359%20-%20Early%20tablet%20check%20and%20catch%2C%20then%20the%20later%20check%20from%20hiding%20in%20emulated%20VR%20-%201280x2100.jpg): the early check and catch, then the later check on a different attempt. The last row is not a recovery after being caught.

## Next playable step

R670: leave the Paintings confessional and try to restore power in the Plant room. Replay the delayed tablet check from the title on Night 1, seed 12, through step 5221. Lower the tablet, take the inside edge with a fresh left grip and test 149 mm then 151 mm on one push. Record the first free step. Compare leaving as soon as the tablet is down with waiting longer, changing only the start of the push. Use the sticks to get back through the arch to Antiquities (D17), the Service corridor (D12) and the Plant room (D5). Keep ordinary light, noise, collision and wake rules. Check both eyes on a time-limited managed GPU. Show the actual pursuit or escape. If the guard reaches the breaker, lift its lever by hand and check the fault list. Do not place a creature, skip travel, force a repair or assume a safe return.

MEASURED from the [door settings](../../src/xr/numbers.js#L447) and [inside grip](../../src/xr/way.js#L143): the shut door takes an outward push of 0.15 m, not another pull of 0.20 m. The [map](../../data/map.json) puts the three crossings at (51.5, 30), (51.5, 13) and (55, 10) m. The J1 service point is (59.1, 2.6) m. These are route targets, not a tested exit or a straight line through the exhibits.
