# Lead 1055 · Dec 22, 2026 · From the trolley to the Armour hall

MEASURED: the guard got the second repair done without turning on the flashlight. After [the alert under the trolley](lead-1054-trolley.md#from-under-the-trolley), the guard stayed hidden another 18 seconds, walked into the Armour hall, stopped to let the Lamplighter pass and sprinted to the wall. The tracked left index finger pressed 1, 5, 9 and Enter. At 2:53 AM game time the tablet was down again, two faults were fixed and one had yet to arrive.

Leaving as soon as possible was dangerous at all three speeds tested. The Listener caught the sprint in the corridor. The Lamplighter caught the immediate walk and sneak. These are comparisons in the existing game, not changes to its difficulty, clock, lighting or enemies. Only the sprint with the look back and the successful crossing were recorded in the Quest 3 emulator. Neither was a hardware test or a full night.

## What the player sees

- [1082, the Listener](../../deliver/Horror%20VR%20Game%20-%201082%20-%20Looking%20back%20at%20the%20Listener%20stand-in%20before%20the%20Service%20corridor%20catch%20in%20emulated%20VR%20-%201280x2100.jpg). Looking down over the shoulder, the guard sees the head and ears low in both eyes. Four movement steps later the head meets the bottom of the view. The last row is already 0.30 s into the lunge. A pale blank head fills both eyes. This is still a stand-in.
- [1083, the trolley](../../deliver/Horror%20VR%20Game%20-%201083%20-%20Missed%20exit%20grip%20and%20return%20to%20the%20Service%20corridor%20from%20under%20the%20trolley%20in%20emulated%20VR%20-%201280x2100.jpg). The grip is grey at the miss and green after the new squeeze. Most of the lower view is black under the sheet. After the exit the green edge is on the far left and the instruction offers to hide again.
- [1084, the cannon](../../deliver/Horror%20VR%20Game%20-%201084%20-%20Waiting%20for%20the%20Lamplighter%20stand-in%20and%20sprinting%20past%20the%20cannon%20in%20emulated%20VR%20-%201280x2100.jpg). In the bright part of the alarm cycle the Lamplighter is beyond the cannon. At 330 s it crosses the gap in front of the mounted figure. The next row is the run toward the glass case. The flashlight stays off in all three views.
- [1085, the motion sensor](../../deliver/Horror%20VR%20Game%20-%201085%20-%20Pressing%20Enter%20on%20the%20Armour%20hall%20keypad%20and%20checking%20the%20tablet%20in%20emulated%20VR%20-%201280x2100.jpg). With 0.5 s remaining the target ring is still on the red keypad. After the repair the prompt disappears and the grid is green. Camera 1 shows the Lobby and “Nothing broken right now.” The glove and individual keys are hard to distinguish in the dark. The inputs, not this image alone, establish which buttons worked.

Each row contains the ordinary left and right views, 640 × 640 each. No lighting adjustment, crop, pointer or missing-creature redraw is in these pictures. Captions occupy a separate strip. [Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop cut, not a recording of these attempts. Flashing lights at 13–14.5 s in that cut.

## Leaving the trolley

MEASURED: each [controller sequence](../../tools/lib/armour-xr-route.mjs) starts at the title on Night 1, seed 19. All 501 controller packets and 1147 rule updates of the previous survivor match through movement step 17192, 286.50 s. J3 in the Workshop was already fixed at 222.75 s. J6 had started at 285.25 s. The guard was still under [H9](../../data/map.json#L2428), crouched, flashlight off and tablet down.

A left squeeze 160 mm from the grip missed the 140 mm range. Moving the closed hand to the target did not take it. Opening and squeezing on the target produced one use, not a continuing series of uses. The last column gives the prompt board bounds in each eye, not the text size or readability.

| Visit | Sample | Step | Rules s | Gap mm | Left grip | Held | New uses | Board L / R |
| --- | --- | ---: | ---: | ---: | --- | --- | ---: | --- |
| glance | exit-edge | 17210 | 286.75 | 160.000 | open | false | 0 | in / in |
| glance | exit-miss | 17211 | 286.75 | 160.000 | closed | false | 0 | in / in |
| glance | exit-held | 17219 | 286.75 | 0.000 | closed | false | 0 | in / in |
| glance | exit-open | 17221 | 287 | 0.000 | open | false | 0 | in / in |
| glance | exit-grip | 17222 | 287 | 0.000 | closed | true | 1 | in / in |
| glance | exit-spent | 17224 | 287 | 0.000 | closed | true | 1 | in / in |
| glance | exit-release | 17225 | 287 | 0.000 | open | false | 1 | in / in |
| glance | exit-last | 17235 | 287 | 0.000 | open | false | 1 | in / in |
| pass | exit-edge | 18290 | 304.75 | 160.000 | open | false | 0 | in / in |
| pass | exit-miss | 18291 | 304.75 | 160.000 | closed | false | 0 | in / in |
| pass | exit-held | 18299 | 304.75 | 0.000 | closed | false | 0 | in / in |
| pass | exit-open | 18301 | 305 | 0.000 | open | false | 0 | in / in |
| pass | exit-grip | 18302 | 305 | 0.000 | closed | true | 1 | in / in |
| pass | exit-spent | 18304 | 305 | 0.000 | closed | true | 1 | in / in |
| pass | exit-release | 18305 | 305 | 0.000 | open | false | 1 | in / in |
| pass | exit-last | 18315 | 305 | 0.000 | open | false | 1 | in / in |

The exit request reached the rules at 287.25 s or 305.25 s. The guard slid from z = 10.55 m to 11.40 m over 45 movement steps without stick input. The delayed visit's sample at step 18340 was fully black. The first free steps, 17281 and 18361 respectively, had no active grip. At the next sample 15 steps later H9 offered entry again, without another use. The fade was set to 18 steps. Keep the lost view during the exit on the comfort list.

## Five departures

MEASURED: [the input replay](../../tools/lib/armour-xr-trace.mjs) ran the same initial night and compared five paths. The two immediate sprints had identical player foot positions, patrols, events and night reports. Looking back changed the view but did not cause or prevent the catch. The sprint without a look back, the immediate walk and the immediate sneak were measured without drawing the scene.

| Visit | Evidence | Free at s | What the guard did | Result | Rules s | Movement step |
| --- | --- | ---: | --- | --- | ---: | ---: |
| run | Simulation | 288 | Sprint, turn toward door | Listener catch | 295.25 | 17716 |
| glance | Simulation and stereo | 288 | Same sprint, look back on the turn | Listener catch | 295.25 | 17716 |
| walk | Simulation | 288 | Walk west | Lamplighter catch | 300 | 18001 |
| sneak | Simulation | 288 | Sneak west and through D10 | Lamplighter catch | 317 | 19021 |
| pass | Simulation and stereo | 306 | Walk, wait, sprint in two legs, use keypad | Alive, tablet down | 347 | 20827 |

The two recorded attempts took the same 23.8 m line west. All 357 running positions matched every second walking position, maximum separation 1.0371444654695052e-12 m. A separate integration from the recorded axes and body yaw found 1.0371444654695052e-12 m maximum separation. The sprint stopped at (8.50, 11.40), before [D10](../../data/map.json#L331). Contact happened during the turn, not while travelling.

On the delayed route the guard crossed D10 at step 19216 and stopped at (5.90, 18.00) near the cannon. After waiting until 334 s the guard ran twice, easing to half stick before stopping at the panel. The total journey after the exit was 43.3 m: 990 walking steps, 150 running steps and 18 sneaking steps. The wait, pace, stopping point and timing changed together. This does not isolate the benefit of any single change.

| Visit | Marker | Movement step | Rules s | Room | Pace | Position x, z m |
| --- | --- | ---: | ---: | --- | --- | --- |
| glance | level | 17314 | 288.5 | corridor | still | 32.300, 11.400 |
| glance | chairs-west | 17413 | 290 | corridor | run | 25.700, 11.400 |
| glance | cart-west | 17566 | 292.75 | corridor | run | 15.500, 11.400 |
| glance | north-door | 17671 | 294.5 | corridor | run | 8.500, 11.400 |
| glance | last-glance | 17715 | 295 | corridor | still | 8.500, 11.400 |
| pass | level | 18394 | 306.5 | corridor | still | 32.300, 11.400 |
| pass | chairs-west | 18592 | 309.75 | corridor | walk | 25.700, 11.400 |
| pass | cart-west | 18898 | 314.75 | corridor | walk | 15.500, 11.400 |
| pass | north-door | 19108 | 318.25 | corridor | walk | 8.500, 11.400 |
| pass | d10 | 19234 | 320.5 | armour | walk | 8.500, 13.600 |
| pass | cannon-lane | 19444 | 324 | armour | walk | 5.900, 18.000 |
| pass | sentry-away | 20041 | 334 | armour | still | 5.900, 18.000 |
| pass | cannon-past | 20119 | 335.25 | armour | run | 5.900, 23.200 |
| pass | clear-horse | 20129 | 335.25 | armour | sneak | 5.900, 23.350 |
| pass | sensor-near | 20261 | 337.5 | armour | run | 1.100, 23.350 |
| pass | sensor-stop | 20271 | 337.75 | armour | sneak | 0.950, 23.350 |
| pass | after-pad | 20827 | 347 | armour | still | 0.950, 23.350 |

## The patrols

MEASURED: for hearing, the [route check](../../tools/lib/armour-xr-trace.mjs) rebuilt the Listener's position along the current edge before it moved, then measured the path to the guard. At 288.75 s the first sprint sound was 14.637 m away by path, inside the 20 m limit. It heard 25 consecutive running updates, last at 294.75 s. On the 295.25 s update the path was 0.933 m before movement and 0.255 m after it. The rules registered contact after movement.

On the successful crossing none of the 81 movement sound updates reached the Listener. Its nearest walking and running sounds were 19.024 and 32.713 m away by path respectively. These are the nearest updates for each pace, not the first.

| Visit | Pace | Rules s | Path m | Direct m | Hearing radius m | Heard |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| glance | run | 294.75 | 3.432 | 3.432 | 20 | yes |
| pass | run | 336.75 | 32.713 | 28.462 | 20 | no |
| pass | walk | 309.25 | 19.024 | 15.708 | 9 | no |
| pass | sneak | 338 | 32.679 | 29.567 | 2.5 | no |

MEASURED: the Lamplighter's closest direct approach after the delayed exit was 4.950 m at 330 s. Its closest approach with a clear line was 4.950 m at 330 s, outside the 4.50 m light radius. It stayed on patrol. While the tablet was up its nearest distance was 24.200 m, clear line at that instant: false. None of the eight tablet checks triggered a hunt. The game's line-of-sight test does not tell us whether the guard could see the creature's head.

The game requested a sting and a hunt at 288.75 s, then a scream at contact and a hit with a 0.4 s delay. The later route instead requested repair completion at 343.50 s. The warning music requests within the 16 m path range are listed here. Audio output was off on both visits. Audibility, direction and the timing a player would hear remain UNKNOWN.

| Visit | Creature | Warning ranges in rules seconds after 286.50 |
| --- | --- | --- |
| glance | lamp | 289.5–292.5, 293.25–295.25 |
| glance | listener | 286.75–295.25 |
| pass | lamp | 316.75–337.5 |
| pass | listener | 286.75–291 |

## The wall keypad

MEASURED: the guard halted at (0.95, 23.35) in front of [the motion sensor](../../data/map.json#L3059). The [finger and panel checks](../../tools/lib/armour-xr-check.mjs) used 49 hand packets with both sticks centred and all controller buttons up. Each key started with the finger 22 mm in front of its resting face. At 5 mm past the face it did not register. At 10 mm it did. The configured threshold is 6 mm. The separate cap animation has 2 mm of travel available. Neither the depth of the finger nor the visible travel alone gives repair credit.

| Key | Short test step | First press step | Four credited updates in seconds | Lift step | Greatest sampled cap travel mm |
| --- | ---: | ---: | --- | ---: | ---: |
| 1 | 20327 | 20328 | 339, 339.25, 339.5, 339.75 | 20390 | 1.633333 |
| 5 | 20400 | 20401 | 340.25, 340.5, 340.75, 341 | 20465 | 1.633333 |
| 9 | 20475 | 20476 | 341.5, 341.75, 342, 342.25 | 20540 | 1.633333 |
| enter | 20550 | 20551 | 342.75, 343, 343.25, 343.5 | 20615 | 1.333333 |

Each key contributed four quarter-second updates. The lifts between keys earned no extra time. The recorder and the separately driven button model agree across 56 observations, maximum face position difference 1.5199184688619027e-9 m. The last credit came at step 20611. The panel turned green, the alarm and strobe stopped, and the repair prompt disappeared. At 20615 the hand had lifted from Enter. All four caps returned to rest.

Camera 1 was raised at 20646. At that first sample the tablet corners extended beyond both eye views. At 20706 and 20766 the corners fit both views. The last column gives the largest absolute normalised screen coordinate in each eye, where 1 is the edge. No alert remained. The tablet was lowered at 20767 and still down at 20827. This does not establish that someone can read the keys or find the sequence unaided.

| Step | Rules s | Clock | Second line | Feed draw count | Corners L, R |
| ---: | ---: | --- | --- | ---: | --- |
| 20646 | 344 | 2:52 AM | Nothing broken right now. | 4 | 1.918, 1.918 |
| 20706 | 345 | 2:52 AM | Nothing broken right now. | 4 | 0.538, 0.745 |
| 20766 | 346 | 2:53 AM | Nothing broken right now. | 4 | 0.538, 0.745 |

## Both eyes

MEASURED: the [stereo reader](../../tools/lib/armour-xr-sight.mjs) checked 615 displayed rig positions against the replay. The drawn pose can be partway between two rules positions. These are the views around the turn and crossing. The last column is the distance between the drawn position and the current rules position, not a tracking error.

| Visit | Step | Rules s | Eyes x, z | Drawn x, z | Rules x, z | Range m | Bearing relative to view, degrees | Offset m |
| --- | ---: | ---: | --- | --- | --- | ---: | ---: | ---: |
| glance | 17671 | 294.5 | 8.567, 11.400 | 13.182, 11.450 | 11.932, 11.450 | 4.616 | 179.379 | 1.250 |
| glance | 17691 | 294.75 | 8.500, 11.400 | 11.515, 11.450 | 10.682, 11.450 | 3.016 | 105.550 | 0.833 |
| glance | 17701 | 295 | 8.500, 11.400 | 10.682, 11.450 | 9.432, 11.450 | 2.183 | 67.687 | 1.250 |
| glance | 17711 | 295 | 8.500, 11.400 | 9.849, 11.450 | 9.432, 11.450 | 1.350 | 29.377 | 0.417 |
| glance | 17715 | 295 | 8.500, 11.400 | 9.515, 11.450 | 9.432, 11.450 | 1.017 | 22.681 | 0.083 |
| pass | 19234 | 320.5 | 8.500, 13.567 | 3.377, 22.450 | 3.097, 22.450 | 10.255 | -29.973 | 0.280 |
| pass | 19741 | 329 | 5.900, 18.000 | 4.512, 22.950 | 4.861, 22.950 | 5.141 | -15.669 | 0.350 |
| pass | 19756 | 329.25 | 5.900, 18.000 | 4.861, 22.950 | 5.211, 22.950 | 5.058 | -11.849 | 0.350 |
| pass | 19771 | 329.5 | 5.900, 18.000 | 5.211, 22.950 | 5.562, 22.950 | 4.998 | -7.919 | 0.350 |
| pass | 19786 | 329.75 | 5.900, 18.000 | 5.562, 22.950 | 5.912, 22.950 | 4.962 | -3.912 | 0.350 |
| pass | 19801 | 330 | 5.900, 18.000 | 5.912, 22.950 | 6.262, 22.950 | 4.950 | 0.133 | 0.350 |
| pass | 19816 | 330.25 | 5.900, 18.000 | 6.262, 22.950 | 6.612, 22.950 | 4.963 | 4.177 | 0.350 |
| pass | 19831 | 330.5 | 5.900, 18.000 | 6.612, 22.950 | 6.962, 22.950 | 5.001 | 8.180 | 0.350 |
| pass | 19846 | 330.75 | 5.900, 18.000 | 6.962, 22.950 | 7.312, 22.950 | 5.063 | 12.103 | 0.350 |
| pass | 19861 | 331 | 5.900, 18.000 | 7.312, 22.950 | 7.662, 22.950 | 5.147 | 15.916 | 0.350 |
| pass | 20119 | 335.25 | 5.900, 23.133 | 13.016, 21.884 | 13.280, 21.789 | 7.225 | 99.961 | 0.280 |

For each comparison, the [pixel check](../../tools/lib/van-xr-pixels.mjs) used the first ordinary frame, a second draw without the selected creature's meshes and a third with them restored. All restored images matched the original RGB exactly. A strong change in the [projected head](../../tools/lib/stall-xr-pixels.mjs) exceeds three levels in mean RGB. The [contrast grid](../../tools/lib/xr-booth-meter.mjs) counts 4 × 4 squares whose mean luma changes by more than 12. At least 12 such squares with a mean difference of at least 16 pass the grid. Both a strong change in the head area and a grid pass are required in each eye.

- Listener: the only saved pre-contact views that met both conditions were 17711 and 17715. At 60 movement steps per second these samples were about 83 ms and 17 ms before contact at 17716. Earlier samples lacked the head projection. The exact first visible instant between samples and whether the warning was long enough to react are UNKNOWN. The lunge passed at catch steps 0, 6, 18, 36, 72 and 84. Black at 85 and 120. Title at 180 and 240. Report: “Night 1: The Listener caught you at 2:27 AM, with 1 of 3 faults fixed.”
- Lamplighter: both eyes met the conditions at 19234, 19741, 19756, 19771, 19786, 19801, 19816. One eye only: none. The head projected into at least one eye at 18291, 18299, 18302, 18340, 18394, 19234, 19741, 19756, 19771, 19786, 19801, 19816, 19831, 19846, 19861, including times when the view was blocked. At 19831, 19846 and 19861 the whole-view grid still passed but the head area contained no changed pixels. These do not count as head sightings. Nor does a glow by itself.
- Keep [the earlier sprint](lead-1053-scaffold.md#both-eyes), [the Workshop doorway](lead-1054-trolley.md#both-eyes) and the short warning on this turn open. No human reaction time, continuous visibility or physical headset performance was measured. Prompt boards outside the frame in the checked continuation: 0. This is a bounds check, not a test of glyph clarity.

Each pair in the final five columns is left / right. The grid column alone is not a visibility verdict. Samples with a changed camera feed excluded from scoring: none.

| Visit | Sample | Rules s | Catch step | Mode | Projected head px | Strong there | Squares | Mean change | Grid |
| --- | --- | ---: | ---: | --- | --- | --- | --- | --- | --- |
| glance | step-17413 | 290 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| glance | step-17566 | 292.75 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| glance | step-17671 | 294.5 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| glance | step-17691 | 294.75 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| glance | step-17701 | 295 | – | hunt | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| glance | step-17711 | 295 | – | hunt | 9614 / 9705 | 9557 / 9631 | 2046 / 2059 | 41.7 / 41.8 | yes / yes |
| glance | step-17715 | 295 | – | hunt | 17349 / 17415 | 17256 / 17306 | 3210 / 3233 | 44.1 / 44 | yes / yes |
| glance | interrupted | 295.25 | 0 | search | 12103 / 12148 | 12009 / 12002 | 4039 / 3792 | 70.6 / 76.3 | yes / yes |
| glance | end-6 | 295.25 | 6 | search | 3963 / 3961 | 3870 / 3890 | 2668 / 2533 | 65.3 / 68.3 | yes / yes |
| glance | end-18 | 295.25 | 18 | search | 156686 / 157709 | 154137 / 154606 | 10544 / 10676 | 136.8 / 136 | yes / yes |
| glance | end-36 | 295.25 | 36 | search | 290545 / 286646 | 285580 / 282630 | 21853 / 22351 | 168.4 / 161.9 | yes / yes |
| glance | end-72 | 295.25 | 72 | search | 279373 / 273738 | 270302 / 266560 | 21310 / 21931 | 86 / 84 | yes / yes |
| glance | end-84 | 295.25 | 84 | search | 293734 / 289831 | 282077 / 277041 | 19759 / 18082 | 91.9 / 100.5 | yes / yes |
| pass | step-18291 | 304.75 | – | patrol | 21 / 22 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| pass | step-18299 | 304.75 | – | patrol | 22 / 21 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| pass | step-18302 | 305 | – | patrol | 21 / 21 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| pass | step-18340 | 305.5 | – | patrol | 10 / 9 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| pass | step-18394 | 306.5 | – | patrol | 11 / 11 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| pass | step-19108 | 318.25 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| pass | step-19234 | 320.5 | – | patrol | 67 / 67 | 65 / 65 | 39 / 41 | 79.3 / 75.2 | yes / yes |
| pass | step-19741 | 329 | – | patrol | 175 / 173 | 170 / 172 | 170 / 164 | 60.1 / 61.3 | yes / yes |
| pass | step-19756 | 329.25 | – | patrol | 176 / 176 | 176 / 174 | 156 / 155 | 59.2 / 59.3 | yes / yes |
| pass | step-19771 | 329.5 | – | patrol | 172 / 172 | 170 / 170 | 121 / 121 | 25.1 / 25 | yes / yes |
| pass | step-19786 | 329.75 | – | patrol | 179 / 180 | 177 / 177 | 110 / 109 | 24.8 / 24.7 | yes / yes |
| pass | step-19801 | 330 | – | patrol | 182 / 182 | 166 / 169 | 149 / 154 | 62.7 / 61.6 | yes / yes |
| pass | step-19816 | 330.25 | – | patrol | 183 / 183 | 171 / 173 | 145 / 144 | 77.8 / 80.2 | yes / yes |
| pass | step-19831 | 330.5 | – | patrol | 185 / 185 | 0 / 0 | 121 / 124 | 79.5 / 77.9 | yes / yes |
| pass | step-19846 | 330.75 | – | patrol | 196 / 196 | 0 / 0 | 36 / 34 | 17.6 / 18 | yes / yes |
| pass | step-19861 | 331 | – | patrol | 201 / 204 | 0 / 0 | 15 / 16 | 19 / 18.6 | yes / yes |
| pass | step-20119 | 335.25 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| pass | step-20296 | 338.25 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| pass | step-20327 | 338.75 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| pass | step-20356 | 339.25 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| pass | step-20431 | 340.5 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| pass | step-20506 | 341.75 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| pass | step-20581 | 343 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| pass | step-20615 | 343.5 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| pass | step-20766 | 346 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |
| pass | step-20827 | 347 | – | patrol | 0 / 0 | 0 / 0 | 0 / 0 | 0 / 0 | no / no |

## Reproduction record

MEASURED: [commands and controls](../../FLOWS.md#from-the-trolley-to-the-armour-hall). The [recorder](../../tools/lib/armour-xr-live.mjs) ran the compiled game. A separate reader with no game imports decoded each saved eye pair and the lossless differences. It reconstructed the grip gap, stick travel, interpolated patrol positions, fingertip depths, key credit, tablet, catch and both-eye counts.

| Visit | Packets incl. tail | Tail | Movement steps | Rule callbacks | Stereo samples | Picture draws | Altered copies rejected |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| glance | 553 | 9 | 17716 | 1182 | 17 | 43 | 24 |
| pass | 664 | 0 | 20827 | 1389 | 26 | 78 | 38 |

Across 2 visits: 1,217 packets, 38,543 movement steps, 2,571 callbacks, 43 stereo samples, 121 picture draws and 39 comparisons. On 994 repeated packets in total, indices 3–499 in each visit, only the main canvas draws were omitted. The controller, game, offscreen work and saved views still ran. All 242 local responses accounted for. No failed or blocked requests or page errors. The checks rejected 62 altered in-memory copies. Neither recording was remade.

Maximum differences: 0 m on position or range, 1.4210854715202004e-14° on body angles, 2.3592239273284576e-16 on beam components, 7.105427357601002e-15 m on reconstructed post-move ranges. Eye rotation 0.000006924807659011726°, midpoint 0 m, separation 2.4690452321562972e-9 m. Maximum position error from integrating recorded stick inputs 0 m.

- Game 5c354f8b51512ca46b83d0f863e8bcfc5b71bdab, tree f9e332d4102893298fee460a1eabf8be7ea01058, preceding records 637a4fcab3a1597c2f2c2862f34a6b3ff705a060. Browser 159.0.8154.6, ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver). Package 0b561d0489e38446cbd69f6a09d8fd7f279d87ddc7684caa58ae767e8c9f9cb2, script d9e7c13cc37b75ce38cc4ad680a2f07c0ca56df86a8dd2978486629effd92fce.
- [Previous visit](lead-1054-trolley.md#reproduction-record) 47702a089346f3c74a9eaba9d0d0ab24fcfb9c42dda995eb3cf7588210ab3173, inputs 7aa6f7bf671f340fb1abd3173dca4e38dd413abab8e09b46f907f9dc6f3a3b83, poses 6a1833d04a2cc99f335c2445b7e95670b202b9f2bf1b931a7339581caac78b2a, callbacks 93d9162224356dd2f5c6dafdf7d22acaf8c08f2c0768344bce3b8e65c6795510, patrols 8f4122db2e1a3fb4d1a6b8f13443faf537da7fe57cfd244b4a76270bf5db23cd. Displayed positions 802111694a9a9360abb20a9a3c270423cbcecff0b582477b9719324d53213aa5 and 39a1b013e6adec42ef2e631a67f4ca4ec9f2d0f5ae433bf64e494a1a581bd1db. Panel a535c5e850fc3a15272a75ef9d7a6de95bace2218231b19321cf7c3775595682.
- Matched replay d782baeae9bc35472113eee729bf381d9185aef79414f8e719b0eb9b0036d476, independent check 4c80b5f350810dd6179fcb3da922266cd223b26d3985a7784c476db9768ac7a5, [JPG assembly](../../tools/lib/armour-xr-stills.mjs) 16b1512c77c4e926fdf851c3e94876666e5d5620331f7dda85d2357b283ce2bb, evidence 3bf767ec5ab7cb2795fa124b6154156086d7ad869f614fc33adca1de5ebe614a.
- glance: 1932c02909c12056bdfa3b1954915bac17ddf74d0c46ebad18ebb46261fe7bde (visit), db30f28db627112636744b2c5d86574c0ad383448ef530b1cbf3833fa33fe3ef (observations), db1056f581b9d77c634440f8e6a4754ea4ce3cb3f9215122c64e0972174fb759 (inputs), be5f6d11b452e2c9f2685379334d9525fa380434d92ee121b6629769c384b22a (recorder), 3788b2b3837176addc169f9371d354e5e5cb39002ecbda679fb5cf3bff88cb28 (movement), 35751515ff7753d81899bd680756ff29d25e952ed7965a18226dd74958916992 (actors).
- pass: 64ef9612255510baac35142878e5ca56be891fa55dbde9171bffac8125511a78 (visit), 98a8fb951908ad09ae5e1e7e2864ec6c9dbc547adac4367b804c6279e9142bbe (observations), 8068676b8ff95f4caf437da551f13d8dd4ffc983685bfdc68d5afe75de67f67c (inputs), 530a56671a1078f9c2c7f9099eb5180866695eb6a312712f3da75a8f0972d57d (recorder), 34ac9cf4c36fb3b6f540ea750971de8845ced6dcc0a150a6c54d8b61e6be3256 (movement), 090e16b0bfd2b6ba9a9346176ea3b32ab232562ba52cc1513c7acfb4ada7f8ee (actors).
- Exceptions: 437mapApproaches (1), 437glanceData (1). The first route plan reused a label. Renamed it before recording. The first exit check assumed the grip was already available on the first free step. The corrected check requires no active grip then and a separate inward offer at the next sample. Neither change affected the game or the recorded inputs.

## Next playable step

R580. Use all 664 controller packets of the successful route, inputs 8068676b8ff95f4caf437da551f13d8dd4ffc983685bfdc68d5afe75de67f67c. Reach step 20827 from the title with J3 and J6 fixed, both patrols running and one more fault due. With the flashlight off and tablet down, move by stick toward the [sentry box H11](../../data/map.json#L2482). This night has H11 available and the [campaign tent H12](../../data/map.json#L2514) shut. Compare the approach, actual grip, door travel, entry and view through the slit. If the guard reaches cover, keep the night running to the third alert and check the tablet. Preserve any failed attempt or catch. No forced entry, teleport, time jump, reset or changes to the enemies. Result UNKNOWN.
