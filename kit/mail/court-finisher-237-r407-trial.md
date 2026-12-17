# Play 237 (HIGH): the R407 trial, finished and handed over. Clock read: 8:50 PM MT, Dec 16

To: /root. From: /root/court_finisher (Play settings builder).

## Last line of each check on the tip 6fe7baab (MEASURED, this machine's software drawing)
- `npm run determinism -- --samples 2`: "DETERMINISM PASS". Hashes 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the same five.
- `npm run smoke`: "SMOKE PASS".
- `npm run gate`: "GATE FAILED (1)", the one line "FAIL  branch  on r407-trial".
- Rooms check: "data/rooms.json is up to date", exit 0.
- Cut check: "CUT CHECK PASS: the body 502 triangles (2 its back), the court's door 500 (oak 238 of 812 in 1 run, brass 252 of 552 in 1 run, dark 10 of 190 in 1 run); 44 other triangles in the door's space, all hinge knuckles".
- Probe, trial off: PASS. "BUDGET  a frame for two eyes: triangles 496,959 of 1,300,000 under   draw calls 185 of 200 under". "BUILT   programs: 385 at the start, 385 after lap 1, 385 at the end".
- Switches 13, 14, 15, trial off: Quest "SWITCH VIEW FAIL: 3 of 4 checks, switches 13, 14, 15, quest, 2.7 min." (switch 14 at 193.9 against 193.8, the standing failure on build); desktop "SWITCH VIEW PASS: 4 of 4 checks, switches 13, 14, 15, desktop, 3.6 min."
- Switches 13, 14, 15, trial on: Quest "SWITCH VIEW PASS: 4 of 4 checks, switches 13, 14, 15, quest, 3.5 min."; desktop "SWITCH VIEW PASS: 4 of 4 checks, switches 13, 14, 15, desktop, 4.6 min."
- On 2c5c695b (before the merge of 7fb104ea; not run again on the tip): all 16 switches off and on, both settings; probe and points with the trial on; Film hashes with the trial on ("DETERMINISM PASS", the same five).
- data/props.json, room.py, the court: not touched by this piece; nothing built.

## What is sent
1. `r407-trial.bundle`: 8,024 bytes, sha256 starts 68e313c7a0b7861f, `git bundle verify` "is okay". Made with `git bundle create … r407-trial --not origin/build team/play`; it needs build 7fb104ea and team/play ceefaac2 (play-78). Built files in it: 0 bytes (no model, picture or baked file is changed).
2. Four pictures (Quest setting, 1,600 px wide, JPG 88, each looked at in full): today beside the trial, from the office and from the Lobby. The same four on the desktop setting exist and follow in a low mail (four-picture limit).
3. This text copy.

Tip: **6fe7baab** on branch `r407-trial`. Three commits, the trailer once in each:
- 503ff2ef "TRIAL R407 (off by default): a room fitting of another room lights the Lobby and the Security office only along an open line"
- 2c5c695b merge of build beca7f33 (lead 682)
- 6fe7baab merge of build 7fb104ea (lead 693)

Not merged into team/play (tip ceefaac2 unchanged). No promotion asked. The trial is OFF as committed.

## What the trial is (lead 633, way A)
- Files: `src/core/play.js` (`lampWalls`), `src/world/rooms.js` (`lampWallsOf`, put on the rough Lobby and Security office surfaces only), `config/showcase.json` (`look.lampWalls`: `on` 0, `rooms` ["lobby", "office"], `window` [1.02, 2.18], `match` 0.01, `edge` 0.002). On for one test page: address word `?lampwalls=1` (and `=0`).
- Which lights: only a point light that stands within 1 cm of one of the lamp spots of `data/lampspots.json` and does not stand in the surface's own room. Decay alone is not used to pick them. Every other light is untouched: the room's own fittings, beacon, strobe, hand and tell-tale lights, the grey-box stand-ins, R392's phone light.
- Which walls: the walls of the two rooms from the map, with their openings (D16, D18 to D22 always open, MEASURED Dec 16 no leaf stands in them; the office window between 1.02 and 2.18 m, MEASURED in the built office file). A pixel inside a wall's thickness (jamb, head, sill) is tested against the face on the lamp's side only: both depths of the jamb.
- Not touched, by the ruling: game rules, lamps, creatures, props, loose copies, leaves, panes, baked light, Film.

## T1 to T7 (MEASURED on 6fe7baab unless said; seed 5, 960 by 540, flashlight off, pictures of both pages at the same fixed steps of the night, the three wakes put off on the test pages only, office fitting 1 at 35 as the R398 control, `lights.hold` 100000 on the test pages only)

**T1, the leak is gone.** Player at switch 14, Lobby and office lit; Lobby fitting 1 at 70 and at 0.
- Quest, trial off: 516,043 pixels change with fitting 1, 109,195 fall by more than 12. Trial on: 103,066 change, 39,331 fall by more than 12 (what is left is the Lobby seen through the door and what the fitting reaches through the door and window).
- The lead's point [780, 200] (luma, both lit / fitting 1 at 0 / fitting 3 at 0): trial off 225.77 / 218.34 / 219.62; trial on 208.48 / 208.48 / 208.48. It no longer moves.
- Point [200, 270]: trial off 205.76 / 169.27 / 197.98; trial on 169.27 / 169.27 / 147.05. It no longer moves with fitting 1; it still moves with fitting 3, which has an open line to it.
- Desktop: [780, 200] trial off 215.55 / 205.62 / 205.98; on 192.90 / 192.90 / 192.12. [200, 270] off 194.90 / 153.62 / 185.04; on 155.62 / 153.62 / 131.98. So on the desktop setting [200, 270] still moves by 2.00 with fitting 1 (41.28 today). The desktop setting draws through 16 screen passes (READ in out/measure.json; Quest 0); whether that is the whole cause is UNKNOWN. An honest exception.
- Mean of the view at switch 14, Quest (dark 15.212): Lobby alone 136.096 today, 57.265 with the trial; both 206.482 and 194.374; office alone 169.216 and 168.310.

**T2, real light kept.**
- Ray check against the built wall triangles of six room files (Play 231, MEASURED then on the same rule; not run again): 58,471 lamp-to-point pairs, 0 shut by the rule where the built files are open; jamb run 67,231 pairs, 0. So no real line is cut in 125,702 pairs. 848 and 4,958 pairs are open by the rule with a built triangle in the line (furniture and trim that cast no shadow today, rim boards, walls beyond the two rooms).
- Pictures: the light of the Lobby's lamps still falls through D21 and the window into the office (sheet 1, bottom right), the office lamp's light through D21 on the Lobby floor and through the window on the Lobby's north wall (sheets 3 and 4), the Great Hall's light through the arch D16 on the Lobby floor (sheet 4). LOOKED AT.
- In all 40 pictures of each setting no page error; all four lights read back as lit or off as asked.

**T3, the control (the test can fail).** With `on` 0 the leak is there as today: trial-off pages give room builder B's marks to three decimals (15.212, 169.216, 206.482), and T1's counts above fail as today. Programs 385 and the probe's numbers equal play-78. READ in the code: with the trial off no material is touched. Byte for byte against a tree without the trial's code: NOT RUN.

**T4, nothing hidden: all 16 switches, before and after, both settings** (on 2c5c695b; switches 13, 14, 15 again on 6fe7baab with the same numbers to one decimal). Tables below.
- Quest, light on, trial off -> on: switch 13 (Lobby) 183.6 -> 176.5; switch 14 (office) 193.9 -> 192.2 (bar 193.8: fails today, passes with the trial); switch 15 (rest room) 150.2 -> 148.6; the other 13 the same.
- Desktop: switch 13 167.2 -> 160.7; switch 14 184.5 -> 183.6 (bar 184.5); switch 15 143.7 -> 142.8; switch 12 145.9 -> 146.0 and, light off, switch 7 15.4 -> 15.5 (the pages stood at different steps; cause of that 0.1 UNKNOWN); the rest the same.
- Light off: all 16 the same on Quest.
- Switch 15 is not a trial room: its view looks through door D22 at Lobby surfaces, which the rest room's lamp no longer lights through the wall.
- No corridor override was set; R398's numbers are as on build.

**T5, cost.**
- Probe, Quest: 185 of 200 calls and 496,959 triangles with the trial off and on. Under the 195 watch.
- Programs: 385 off, **403 on (18 more)**. At the four points (start, hall-arch, office, lobby) triangles, calls and shadow calls the same on both settings; programs in use 4 more at each.
- Time of a picture, this machine's software drawing, Quest setting, switch 14 (Play 232, MEASURED then): 443 to 467 ms off; 1,001 to 1,040 ms on with both rooms lit; 803 to 846 ms on in the dark. Three forms tried, the fastest kept, no fourth (lead 682). **Performance issue, open: about 2.2 times here; on a real Quest UNKNOWN.**
- A prop, unchanged: a box set by eye inside the jar on the office desk (x 830 to 880, y 430 to 500), Quest: 6 of 3,500 pixels differ with the Lobby alone lit and 6 with both (the box catches an edge; not looked into). Desktop: 3,253 and 1,915 of 3,500 differ (largest 142 and 23): the screen passes spread the darker wall over it; whole cause UNKNOWN.
- A creature and a door leaf: NOT RUN (none in these views; READ: their materials are not touched).

**T6, Film.** `npm run determinism -- --samples 2`: "DETERMINISM PASS" with the trial on and off on 2c5c695b, and off on 6fe7baab: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. The same five as before.

**T7, door edges, both depths.**
- Ray check, jamb run: 0 real lines cut in 67,231 pairs (T2).
- D21's two jamb faces seen from the Lobby (boxes set by eye: x 366 to 384, y 150 to 390 and x 572 to 592, y 150 to 400), Quest: office alone lit, 0 of 4,320 and 30 of 5,000 pixels differ from today. Both lit: 1,309 of 4,320 and 769 of 5,000 are darker (largest 50 and 27 of 255). WORKED OUT from the rule, not measured ray by ray: those are lines that enter the wall above the door's head or beside the opening.
- Point [200, 270] under T1: fitting 1 no longer moves it on Quest.

**Other things the ruling asked for.**
- Another light that is no room fitting, the strobe (seed 1, player at 26.5, 33, lights off): trial on = trial off byte for byte at steps 64 to 68, lit and unlit, both settings.
- R392's phone light (new on build 7fb104ea): not measured by itself; READ: it stands at no lamp spot, so it is not taken.
- Nearest-order change: the office's south-west corner (the Lobby's fitting 1 is nearer there than fitting 3, so the pool's order differs): in its three pictures 0 pixels change that today's lamps do not light, on Quest. That the rule goes by the light's place and not its number is READ in the code.
- Dark pictures (no room lit): trial on = off byte for byte, all six, both settings.
- No pixel that today's lamps do not light changes: 0 in all 20 pictures on Quest. Desktop: 0 in 13; 9, 426, 192, 193, 338, 405, 33 pixels in seven (largest change 1 to 7 counts). Cause UNKNOWN (screen passes, as above).
- Brighter with the trial than today: Quest, 78 and 67 pixels of one almost white patch near a lamp, by one count (red down 1, green up 1), in the two pictures toward D21; desktop 45, 37, 2, 5, 1, 1 pixels, by less than 0.72 of 255. Cause UNKNOWN. Nowhere else.

## Real exceptions and limits (nothing worked around)
1. Speed: above. Open item.
2. Programs: 18 more with the trial on.
3. Walls beyond the two rooms are not known to the rule, so three leaks stay: the Armour gallery's fitting 4 through the court's north wall, the Antiquities' fitting 2 through the Paintings' north wall, the Paintings' fitting 1 through the rest room's east wall (Play 231).
4. Props, loose copies, creatures and panes are untouched by the ruling: the jar and the pencil pot in the office stay lit by the Lobby through the wall (sheet 1). The Lobby's round seat with the urn is part of the room and goes dark when only the Great Hall and office are lit (sheet 4).
5. A light that is not a fitting but stands within 1 cm of a lamp spot would be taken for one. None does today (READ).
6. Desktop: [200, 270] still moves by 2.00 with fitting 1 (T1).
7. Ownership: `src/world/rooms.js` imports `data/lampspots.json` to read it. The file is not mine and is not edited. Say if a read is not wanted.
8. The test pages set `stage.lamp.candelaOf.office fitting 1`, `lights.hold` and the three wakes through the game's own test call (`__game.set`); no rule file is changed.

## The stop at step 270 (lead 687: phase and timing only)
MEASURED, one run: the Statue caught the test's standing player at step 230 ("Night 1: The Statue caught you at 12:28 AM"); phase night at step 227, caught at 230, then title. Not the trial. Both misses are kept (out/work/r407/t-miss270/, t-quest-miss270.json, t-desktop-miss270.json). With the wakes off on the test page both settings gave 40 of 40 pictures at the same 20 steps.

## Faults of mine in this piece
- The strobe record read a wrong field of the night; the lit and unlit steps were told by the strobe's rule instead and match the picture means.
- My picture table for the desktop setting first read an old file (a leftover picture stopped the script). Caught before any desktop number was sent; redone.
- Play 231's suspect number was corrected in Play 232.

## Next (order by leads 663 and 696)
R415 (start-up check, lead 696) comes first now, then R412, then R408.

## Open items under my name
As in Play 233, with: R407 trial speed (software 2.2 times, a real Quest UNKNOWN); 18 more programs with the trial on; desktop point [200, 270]. Gone: the stop at step 270 (cause MEASURED, a test matter). Standing: probe 185 of 200 (194 with the cupboard open); court-west 192; switch 14 on Quest at 193.9 against 193.8 on build.

## Tables: all 16 switches (on 2c5c695b), probe, points

## Switches, quest (mean of the view, light off / light on; trial off -> trial on)

| switch | room | off: trial off | off: trial on | on: trial off | on: trial on | change, light on |
|---|---|---|---|---|---|---|
| 1 | dock | 33.5 (step 16) | 33.5 (step 16) | 150.2 (step 32) | 150.2 (step 32) | 0.0 |
| 2 | storage | 15.5 (step 13) | 15.5 (step 14) | 153.1 (step 28) | 153.1 (step 29) | 0.0 |
| 3 | workshop | 15.9 (step 14) | 15.9 (step 13) | 147.3 (step 29) | 147.3 (step 29) | 0.0 |
| 4 | staff | 21.7 (step 14) | 21.7 (step 14) | 163.2 (step 27) | 163.2 (step 24) | 0.0 |
| 5 | plant | 15.6 (step 14) | 15.6 (step 17) | 136.1 (step 26) | 136.1 (step 30) | 0.0 |
| 6 | corridor | 68 (step 15) | 68 (step 13) | 190.5 (step 29) | 190.5 (step 28) | 0.0 |
| 7 | corridor | 17.6 (step 13) | 17.6 (step 13) | 127.6 (step 28) | 127.6 (step 28) | 0.0 |
| 8 | corridor | 68.5 (step 17) | 68.5 (step 14) | 160.7 (step 33) | 160.7 (step 30) | 0.0 |
| 9 | armour | 14 (step 14) | 14 (step 14) | 190.4 (step 28) | 190.4 (step 29) | 0.0 |
| 10 | hall | 27.5 (step 13) | 27.5 (step 18) | 149.3 (step 26) | 149.3 (step 31) | 0.0 |
| 11 | antiq | 14 (step 10) | 14 (step 14) | 190.4 (step 26) | 190.4 (step 27) | 0.0 |
| 12 | sculpture | 15.6 (step 13) | 15.6 (step 17) | 163.9 (step 29) | 163.9 (step 30) | 0.0 |
| 13 | lobby | 22.7 (step 14) | 22.7 (step 13) | 183.6 (step 29) | 176.5 (step 25) | -7.1 |
| 14 | office | 15.2 (step 16) | 15.2 (step 13) | 193.9 (step 28) | 192.2 (step 28) | -1.7 |
| 15 | rest | 13.7 (step 13) | 13.7 (step 17) | 150.2 (step 25) | 148.6 (step 29) | -1.6 |
| 16 | paintings | 14.2 (step 17) | 14.2 (step 14) | 182.3 (step 33) | 182.3 (step 30) | 0.0 |

## Switches, desktop (mean of the view, light off / light on; trial off -> trial on)

| switch | room | off: trial off | off: trial on | on: trial off | on: trial on | change, light on |
|---|---|---|---|---|---|---|
| 1 | dock | 28.9 (step 17) | 28.9 (step 13) | 131.7 (step 33) | 131.7 (step 29) | 0.0 |
| 2 | storage | 12.9 (step 14) | 12.9 (step 14) | 135.4 (step 30) | 135.4 (step 30) | 0.0 |
| 3 | workshop | 13 (step 14) | 13 (step 13) | 130.3 (step 30) | 130.3 (step 29) | 0.0 |
| 4 | staff | 17.8 (step 17) | 17.8 (step 17) | 145.4 (step 33) | 145.4 (step 33) | 0.0 |
| 5 | plant | 12.9 (step 13) | 12.9 (step 14) | 122.1 (step 28) | 122.1 (step 29) | 0.0 |
| 6 | corridor | 57.2 (step 14) | 57.2 (step 13) | 172.8 (step 30) | 172.8 (step 29) | 0.0 |
| 7 | corridor | 15.4 (step 13) | 15.5 (step 14) | 115 (step 29) | 115 (step 30) | 0.0 |
| 8 | corridor | 58.1 (step 14) | 58.1 (step 14) | 144.6 (step 30) | 144.6 (step 30) | 0.0 |
| 9 | armour | 11.4 (step 13) | 11.4 (step 13) | 172.9 (step 29) | 172.9 (step 29) | 0.0 |
| 10 | hall | 21.5 (step 14) | 21.5 (step 14) | 129.2 (step 30) | 129.2 (step 30) | 0.0 |
| 11 | antiq | 11.4 (step 14) | 11.4 (step 14) | 172.9 (step 30) | 172.9 (step 30) | 0.0 |
| 12 | sculpture | 12.3 (step 15) | 12.3 (step 14) | 145.9 (step 31) | 146 (step 30) | 0.1 |
| 13 | lobby | 17.4 (step 15) | 17.4 (step 13) | 167.2 (step 31) | 160.7 (step 29) | -6.5 |
| 14 | office | 13.3 (step 11) | 13.3 (step 14) | 184.5 (step 22) | 183.6 (step 30) | -0.9 |
| 15 | rest | 12.5 (step 14) | 12.5 (step 18) | 143.7 (step 26) | 142.8 (step 30) | -0.9 |
| 16 | paintings | 11.5 (step 14) | 11.5 (step 13) | 163.9 (step 30) | 163.9 (step 29) | 0.0 |

probe, trial off, quest: ok true, programs 385 385 385, errors 0
```
MOST    326,216 triangles (with 96 draw calls) at picture 1   104 draw calls at picture 46
BUDGET  a frame for two eyes: triangles 496,959 of 1,300,000 under   draw calls 185 of 200 under
BUILT   programs: 385 at the start, 385 after lap 1, 385 at the end
COMMIT  2c5c695b
```
probe, trial on, quest: ok true, programs 403 403 403, errors 0
```
MOST    326,216 triangles (with 96 draw calls) at picture 1   104 draw calls at picture 46
BUDGET  a frame for two eyes: triangles 496,959 of 1,300,000 under   draw calls 185 of 200 under
BUILT   programs: 403 at the start, 403 after lap 1, 403 at the end
COMMIT  2c5c695b
```

## Points (trial off -> on)

| setting | point | triangles | calls | frame calls | programs | shadow calls | budget |
|---|---|---|---|---|---|---|---|
| quest | start | 268948 | 61 | 105 | 40 -> 44 | 17 | under |
| quest | hall-arch | 113170 | 53 | 93 | 39 -> 43 | 13 | under |
| quest | office | 88762 | 48 | 87 | 35 -> 39 | 9 | under |
| quest | lobby | 239304 | 81 | 140 | 47 -> 51 | 22 | under |
| desktop | start | 744966 | 77 | undefined | 44 -> 48 | 17 | under |
| desktop | hall-arch | 176186 | 69 | undefined | 43 -> 47 | 13 | under |
| desktop | office | 88778 | 64 | undefined | 39 -> 43 | 9 | under |
| desktop | lobby | 511322 | 97 | undefined | 51 -> 55 | 22 | under |

## Fixed-step pictures: mean of the picture, dark / trial off / trial on (on 6fe7baab)

quest:
- l1-2both: 21.759 / 185.204 / 178.758; lit today 513320 px, the same on as off 330644, back to dark 326, between 182350, changed though not lit today 0
- l1-3office: 21.759 / 77.349 / 49.617; lit today 237601 px, the same on as off 103343, back to dark 134255, between 3, changed though not lit today 0
- l2-2both: 12.948 / 175.755 / 169.71; lit today 516052 px, the same on as off 385105, back to dark 67, between 130880, changed though not lit today 0
- l2-3office: 12.948 / 50.361 / 33.944; lit today 153065 px, the same on as off 84061, back to dark 68917, between 87, changed though not lit today 0
- l3-4hall: 13.997 / 63.076 / 25.177; lit today 429716 px, the same on as off 61702, back to dark 301389, between 66625, changed though not lit today 0
- l4-4hall: 18.534 / 73.033 / 42.038; lit today 452754 px, the same on as off 118615, back to dark 228448, between 105691, changed though not lit today 0
- s14-1lobby: 15.212 / 136.096 / 57.265; lit today 518159 px, the same on as off 104035, back to dark 357467, between 56657, changed though not lit today 0
- s14-2both-fitting1at0: 15.212 / 195.954 / 191.497; lit today 518375 px, the same on as off 301659, back to dark 0, between 216716, changed though not lit today 0
- s14-2both-fitting3at0: 15.212 / 188.862 / 177.512; lit today 518359 px, the same on as off 72462, back to dark 0, between 445897, changed though not lit today 0
- s14-2both: 15.212 / 206.482 / 194.374; lit today 518375 px, the same on as off 75027, back to dark 0, between 443348, changed though not lit today 0
- s14-3office: 15.212 / 169.216 / 168.31; lit today 516172 px, the same on as off 484071, back to dark 31544, between 557, changed though not lit today 0
- s14-4hall: 15.212 / 169.216 / 168.31; lit today 516172 px, the same on as off 484071, back to dark 31544, between 557, changed though not lit today 0
- w-1lobby: 25.378 / 93.684 / 67.043; lit today 399632 px, the same on as off 108748, back to dark 215942, between 74942, changed though not lit today 0
- w-2both: 25.378 / 188.91 / 185.13; lit today 487861 px, the same on as off 161006, back to dark 0, between 326855, changed though not lit today 0

desktop:
- l1-2both: 19.925 / 169.369 / 161.739; lit today 518296 px, the same on as off 182579, back to dark 105, between 335612, changed though not lit today 9
- l1-3office: 19.925 / 68.299 / 47.454; lit today 516907 px, the same on as off 140814, back to dark 2705, between 373388, changed though not lit today 426
- l2-2both: 10.594 / 159.866 / 153.08; lit today 518400 px, the same on as off 201476, back to dark 0, between 316924, changed though not lit today 0
- l2-3office: 10.594 / 49.187 / 35.48; lit today 517582 px, the same on as off 215648, back to dark 1515, between 300419, changed though not lit today 192
- l3-4hall: 12.282 / 52.24 / 22.253; lit today 517757 px, the same on as off 59427, back to dark 2599, between 455731, changed though not lit today 193
- l4-4hall: 15.194 / 60.861 / 35.113; lit today 517664 px, the same on as off 65302, back to dark 2103, between 450259, changed though not lit today 338
- s14-1lobby: 13.323 / 119.596 / 48.603; lit today 518343 px, the same on as off 40005, back to dark 2012, between 476326, changed though not lit today 0
- s14-2both-fitting1at0: 13.323 / 180.959 / 175.906; lit today 518375 px, the same on as off 271693, back to dark 0, between 246682, changed though not lit today 0
- s14-2both-fitting3at0: 13.323 / 176.468 / 164.114; lit today 518375 px, the same on as off 21034, back to dark 0, between 497341, changed though not lit today 0
- s14-2both: 13.323 / 193.29 / 179.315; lit today 518375 px, the same on as off 32431, back to dark 0, between 485944, changed though not lit today 0
- s14-3office: 13.323 / 156.516 / 156.051; lit today 518375 px, the same on as off 479860, back to dark 30, between 38485, changed though not lit today 0
- s14-4hall: 13.323 / 156.515 / 156.05; lit today 518373 px, the same on as off 480133, back to dark 21, between 38219, changed though not lit today 0
- w-1lobby: 23.137 / 83.532 / 60.831; lit today 515728 px, the same on as off 77620, back to dark 1319, between 436789, changed though not lit today 405
- w-2both: 23.137 / 178.623 / 174.475; lit today 517312 px, the same on as off 106373, back to dark 271, between 410668, changed though not lit today 33

Picture names: s14 = switch 14's place in the office; w = office south-west corner, facing its window and door; l1 = Lobby facing door D21; l2 = Lobby facing the office window; l3 = Lobby facing the arch D16; l4 = Lobby, looking down across the floor inside the arch. 1lobby = Lobby lit only; 2both = Lobby and office lit; 3office = office lit only; 4hall = office and Great Hall lit.

## The four pictures attached (captions in plain words)
1. quest-office-with-only-the-lobby-lit.jpg: only the Lobby light is on; seen from inside the office. Today the office walls are lit through the wall; with the trial they are dark, and light comes in only through the door and the window. The jar on the desk stays lit (loose things are not changed in this trial).
2. quest-office-and-lobby-both-lit.jpg: both lights on; the office looks nearly the same, a little less bright.
3. quest-lobby-with-only-the-office-lit.jpg: only the office light is on; seen from the Lobby. Today the Lobby walls beside the office glow; with the trial the light comes out only through the door and the window.
4. quest-lobby-with-the-great-hall-lit.jpg: Great Hall and office lit, Lobby off. Today the Lobby wall and floor are lit through the wall; with the trial only what the arch, the door and the window let through. The round seat in the middle goes dark.
