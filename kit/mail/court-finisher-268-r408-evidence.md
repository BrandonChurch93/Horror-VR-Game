# Play 268 (HIGH) · R408 · N3 bottle trial f7127ddd: the queued evidence, and one thing that cannot be measured · 11:54 AM MT, Dec 17

Answers lead 865, 870, 879. Branch `r408-bottle`, tip f7127ddd1770b092cadeb16d7a3e3859250e9100 on build f64655a8 (the comparison inputs, unchanged; not moved to 90fbca05). Rejected for build as submitted (lead 870). Off build. No new bundle: the tip is the one of Play 266. Nothing pushed, merged or deployed. `dock_bottle` NOT started.

## What needs a ruling
1. **The cupboard-open probe cannot be measured on this line.** The cupboard is the J9 amplifier cupboard: three bodies `amp_door@J9`, `amp_plug@J9`, `amp_face@J9` (commit 34ae121a, on my held R412 line 09359f49). They are not in build f64655a8 (MEASURED: no such name in `data/`, `src/`, `pipeline/`). Lead 865 says "from latest build, no held commits", so this line has no cupboard to open. The 194 of lead 584 was read on held lines.
   **My mistake:** Play 266 and 267 called the queued probe "cupboard open". The list I queued was the night's 24 loose things of build, with no cupboard in it. That probe reads 185 on both (below). The cupboard count with the bottle is UNKNOWN.
   Ways on: (a) take the limit "195 with the cupboard open" as not measurable until J9 is on build; or (b) allow a measuring-only tree (f7127ddd plus the held J9 commits), never sent, never a branch for build. I do neither without your word (mail 523).
2. Lead 870's `dock_bottle` test asks for "both cost walks including the cupboard": the same gap applies to it.

## Is the shadow program the only failing limit? Not yet known
- Quest walk: +1 key (Play 266).
- Desktop walk (same walk, desktop setting), MEASURED now: build 210 programs, line 211. One key only on the line, none only on build. It is the SAME key as on Quest: the renderer's stock depth program with instancing, no texture (id 18, key ends `3200,8388609,8532992,srgb,onBeforeCompile(){}`).
- Desktop controlled page, flashlight off, MEASURED: 59 build, 60 line at the end; the one key only on the line is that same key.
- Desktop controlled page, flashlight on, MEASURED in test v2: 46 build, 48 line: **two more**. The key list of that page is not in yet (the lit pair is running again; fault 4 of Play 267). Until it is, the second program is unexplained, and by lead 879 it is not waived. I do not start `dock_bottle` before it is read.

## Probes on Quest (MEASURED; last lines)
| | draw calls of 200 | triangles of 1,300,000 | programs | end |
|---|---|---|---|---|
| build f64655a8, as committed | 185 | 496,845 | 365 365 365 | PASS |
| line f7127ddd, as committed (Play 266) | 185 | 495,405 | 366 366 366 | PASS |
| build, the night's 24 loose things shown | 185 | 496,845 | 365 365 365 | PASS |
| line, the night's 24 loose things shown | 185 | 495,405 | 366 366 366 | PASS |

Heaviest picture: 326,140 triangles with 96 calls on build, 325,180 with 96 on line (picture 1); most calls 104 at picture 46 on both. 195 is not reached at any measured place. Court-west row and corridor row: not measured again.

## The matched pairs, build against line
Compiled copies (`dist`), desktop setting, 1280 x 720, seed 1, Night's controlled page (`put`, `holdAt`, fixed steps; no live coin, no catch). Twelve stages. "Lit / unlit" is read as flashlight on / off (F pressed once at the start of the unlit pass). "Drop" is read as "in the air after the hand lets go": a thing that shatters breaks when it lands.

N3 is read by index, no search: build = place 0 of kind `shatter` (9 copies, 480 triangles), line = place 0 of kind `bottle` (1 copy, 144 triangles). Broken = place 0 of `shatter_broken` on both.

### Flashlight on (test v2; pictures of the two pages not grain-matched, see faults)

| stage | rule step | body step | rules state equal | N3 matrix equal by index (16 numbers) | N3 at (x, y, z) | shown | draw calls build/line | triangles build/line | programs build/line | pixels differing build vs line (>2 of 255) | jar: pixels, mean light, behind it | bottle: pixels, mean light, behind it | cut by picture edge jar/bottle |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| offer | 1 | 1 | yes | yes | 11.3, 0, 8.5 | True/True | 56/58 | 74,286/73,614 | 46/48 | 3,553 | 3,594, 151.88, 145.89 | 1,148, 138.23, 149.84 | 0/0 |
| offer-near | 1 | 2 | yes | yes | 11.3, 0, 8.5 | True/True | 52/54 | 60,266/59,594 | 46/48 | 728,501 | 4,625, 128.13, 138.55 | 1,088, 103.29, 145.69 | 0/0 |
| hold | 1 | 3 | yes | yes | 11.51, 1.17, 8.354 | True/True | 54/55 | 60,290/59,474 | 46/48 | 729,657 | 45,626, 10.31, 11.45 | 15,458, 10.59, 11.56 | 299/101 |
| hold-down | 1 | 4 | yes | yes | 11.51, 1.17, 8.354 | True/True | 61/62 | 75,054/74,238 | 46/48 | 709,412 | 57,833, 11.08, 12.89 | 16,112, 11.8, 12.76 | 0/0 |
| aim | 1 | 5 | yes | yes | 10.44, 1.17, 8.04 | True/True | 57/58 | 74,300/73,484 | 46/48 | 729,410 | 63,285, 14.09, 13.18 | 16,776, 15.03, 12.38 | 0/0 |
| drop-1 | 1 | 6 | yes | yes | 10.32, 1.375, 8.29 | True/True | 55/56 | 74,276/73,460 | 46/48 | 753,509 | 112,808, 17.45, 34.1 | 36,848, 17.31, 38.28 | 457/147 |
| drop-3 | 1 | 8 | yes | yes | 10.5, 1.176, 8.29 | True/True | 55/57 | 74,276/73,604 | 46/48 | 743,335 | 50,010, 15.48, 46.75 | 13,997, 17.35, 58.2 | 0/0 |
| drop-6 | 1 | 11 | yes | yes | 10.78, 0.8578, 8.29 | True/True | 55/57 | 74,276/73,604 | 46/48 | 737,312 | 18,720, 28.34, 82.57 | 7,095, 35.93, 85.1 | 0/0 |
| drop-10 | 1 | 15 | yes | yes | 11.15, 0.3951, 8.29 | True/True | 55/57 | 74,276/73,604 | 46/48 | 733,465 | 7,834, 71.68, 104.04 | 3,103, 63, 104.68 | 0/0 |
| broken | 2 | 19 | yes | yes | 11.53, 0, 8.29 (shards; N3 left out) | False/False | 57/57 | 79,460/78,500 | 46/48 | 727,964 | 2,580, 141.82, 116.64 | 2,579, 141.81, 116.62 | 0/0 |
| shards | 2 | 20 | yes | yes | 11.53, 0, 8.29 (shards; N3 left out) | False/False | 57/57 | 79,460/78,500 | 46/48 | 731,363 | 3,496, 175.47, 154.84 | 3,494, 175.5, 154.86 | 0/0 |
| settled | 4 | 46 | yes | yes | 11.53, 0, 8.29 (shards; N3 left out) | False/False | 57/57 | 79,460/78,500 | 46/48 | 0 | 3,497, 175.42, 154.8 | 3,497, 175.42, 154.8 | 0/0 |

Arc of the throw (every body step from the release to the break, 14 steps): equal build and line: True. Sounds: [{'what': 'landed', 'thing': 'N3', 'kind': 'shatter', 'name': 'Crate of empty bottles', 'x': 11.53, 'z': 8.29, 'at': 30}]; equal: True.

### Flashlight off (test v4; complete, 29 checks each, none failed)

| stage | rule step | body step | rules state equal | N3 matrix equal by index (16 numbers) | N3 at (x, y, z) | shown | draw calls build/line | triangles build/line | programs build/line | pixels differing build vs line (>2 of 255) | jar: pixels, mean light, behind it | bottle: pixels, mean light, behind it | cut by picture edge jar/bottle |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| offer | 1 | 1 | yes | yes | 11.3, 0, 8.5 | True/True | 44/45 | 39,348/39,012 | 55/56 | 2,282 | 2,565, 13.12, 8.91 | 686, 14.29, 9.81 | 0/0 |
| offer-near | 1 | 2 | yes | yes | 11.3, 0, 8.5 | True/True | 42/43 | 34,954/34,618 | 55/56 | 2,851 | 3,066, 12.58, 9.03 | 631, 12.54, 9.51 | 0/0 |
| hold | 1 | 3 | yes | yes | 11.51, 1.17, 8.354 | True/True | 43/44 | 34,966/34,630 | 55/56 | 32,996 | 45,622, 10.21, 11.35 | 15,458, 10.5, 11.46 | 299/102 |
| hold-down | 1 | 4 | yes | yes | 11.51, 1.17, 8.354 | True/True | 49/50 | 40,114/39,778 | 59/60 | 47,538 | 57,819, 10.8, 12.31 | 16,112, 11.56, 12.5 | 0/0 |
| aim | 1 | 5 | yes | yes | 10.44, 1.17, 8.04 | True/True | 45/46 | 39,360/39,024 | 59/60 | 55,150 | 63,543, 13.89, 12.02 | 16,899, 14.82, 12.02 | 0/0 |
| drop-1 | 1 | 6 | yes | yes | 10.32, 1.375, 8.29 | True/True | 44/45 | 39,348/39,012 | 59/60 | 94,896 | 112,711, 16.85, 12.57 | 36,831, 16.2, 12.96 | 459/147 |
| drop-3 | 1 | 8 | yes | yes | 10.5, 1.176, 8.29 | True/True | 44/45 | 39,348/39,012 | 59/60 | 43,111 | 49,909, 14.42, 13.08 | 13,988, 15.13, 13.45 | 0/0 |
| drop-6 | 1 | 11 | yes | yes | 10.78, 0.8578, 8.29 | True/True | 44/45 | 39,348/39,012 | 59/60 | 11,973 | 13,640, 15.07, 13.51 | 3,852, 15.95, 13.45 | 0/0 |
| drop-10 | 1 | 15 | yes | yes | 11.15, 0.3951, 8.29 | True/True | 44/45 | 39,348/39,012 | 59/60 | 4,314 | 4,861, 15.13, 11.85 | 1,371, 15.76, 11.34 | 0/0 |
| broken | 2 | 19 | yes | yes | 11.53, 0, 8.29 (shards; N3 left out) | False/False | 45/45 | 41,940/41,460 | 59/60 | 0 | 2,240, 11.15, 9.99 | 2,240, 11.15, 9.99 | 0/0 |
| shards | 2 | 20 | yes | yes | 11.53, 0, 8.29 (shards; N3 left out) | False/False | 45/45 | 41,940/41,460 | 59/60 | 0 | 3,082, 10.92, 9.97 | 3,082, 10.92, 9.97 | 0/0 |
| settled | 4 | 46 | yes | yes | 11.53, 0, 8.29 (shards; N3 left out) | False/False | 45/45 | 41,940/41,460 | 59/60 | 0 | 3,109, 10.96, 10 | 3,109, 10.96, 10 | 0/0 |

Arc of the throw (every body step from the release to the break, 14 steps): equal build and line: True. Sounds: [{'what': 'landed', 'thing': 'N3', 'kind': 'shatter', 'name': 'Crate of empty bottles', 'x': 11.53, 'z': 8.29, 'at': 30}]; equal: True.

Read from the tables (MEASURED):
- Rules state equal at all 12 stages, both pairs. All sixteen numbers of the N3 matrix and of the shards' matrix equal at all 12 stages, both pairs.
- Hold point (the game's object "held thing") minus foot: 0.1500000 m on build and on line, both pairs.
- N3 is never a box (`as: copy` at every stage), never drawn twice (kind `shatter` has 8 copies on the line and none at N3), never missing while whole. Broken: N3 has no size on both, the shards are shown on both.
- Flashlight off, the pictures of build and line differ only inside the jar's own outline while N3 is whole, and by 0 pixels of 921,600 at "broken", "shards" and "settled".
- Flashlight on, that picture equality is shown at "offer" only (3,553 pixels, all inside the jar's outline). The later stages wait for the lit pair that is running (fault 2 of Play 267: the two pages drew a different number of pictures, and the grain differed).
- Draw calls: +1 or +2 on the line while N3 is whole (one in the eye, one more where the flashlight's shadow map sees it), +0 once broken. Triangles: 336 to 960 fewer a picture.

## Where the bottle cannot be read (MEASURED, and looked at)
- **Flashlight off, on the floor: the bottle cannot be made out.** 686 pixels (631 near), 14.3 of 255 on a floor of 9.8. The jar is a faint round shape there: 2,565 pixels, 13.1 on 8.9. The words "Click: pick up bottles" still show.
- In the hand, flashlight on or off: bottle and jar are both close to black (10.5 to 15 of 255), about one step of 255 from what is behind them. An outline can be made out against the lit wall; no surface. This is today's dark hand (mail 352), not new; the bottle covers 16,112 pixels where the jar covers 57,833.
- Flashlight on, on the floor from standing height: the bottle is a small pale shape with a shadow, 1,088 to 1,148 pixels (jar 3,594 to 4,625). From above it does not read as a bottle. In the air, side on, it does.
- Cut by the picture's top edge at "hold" and at "drop-1", jar and bottle alike (the thing is above the view).
- Broken: the same shards as the jar's, with the jar's round base ring, about 0.5 m across: more than one bottle would leave (said in Play 265).
- Hand clipping: UNKNOWN. The desktop page draws no hand, and there is no headset here. STATED only: the bottle is 0.038 m in radius at the grip, the jar 0.108 m.

## Pictures (attached, each looked at in full)
1. flashlight-on-on-the-floor-and-in-the-hand.jpg: left today's jar, right the bottle. Top: standing on the floor, offered. Bottom: in the hand.
2. flashlight-on-thrown-in-the-air.jpg: just thrown, and about to land.
3. flashlight-on-broken-on-the-floor.jpg: the shards, from where it was thrown and from close. The same on both sides.
4. flashlight-off-on-the-floor-and-in-the-hand.jpg: the same two moments with the flashlight off.
Pictures 1 to 3 are from the lit pair of test v2 (state and matrices equal; grain not matched).

## Limits of Play 265, one by one
| limit | reading |
|---|---|
| Any Film hash changes | no: the same five (MEASURED, Play 266) |
| Any program key added or removed | **FAILED**: +1 on the Quest walk, +1 on the desktop walk (same key); +2 on the lit desktop page, second key not yet read |
| Probe reaches 195 at a measured place | no: 185. With the cupboard open: **not measurable on this line** |
| Any other built file's bytes change | no: 34 of 34 equal (MEASURED, Play 266) |
| N3 a box, twice, or not at all | no, at 12 stages lit and unlit |
| Hold minus foot not 0.15 m | no: 0.1500000 m |
| Lying height not 0.038 m | **cannot be reached**: a thing that shatters is never drawn lying (things.js 704, STATED). Not measured, not passed |
| Any other thing's picture or rules state changes | rules state: no. The nine at home: **not in yet** (running) |

## Still running (one browser job at a time)
The lit pair again (test v4) with the nine throwables at home and the program lists of the lit page: build pass started 11:53 AM, line pass after. Then Play 269 with: the lit key lists, picture equality at the lit stages, the nine, and whether the shadow program is the only failing limit.

## Checks, unchanged since Play 266 (MEASURED there, same tip)
- Determinism PASS, the same five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- Smoke: PASS. Gate: fails on "branch on r408-bottle" only. Rooms check: exit 0.
- Sizes: bottle.glb 11,312 B. dist 119,109,364 B build, 119,121,117 B line. 100 modules each; 153 and 154 files.

## Attached
- This file. Four pictures.
- r408-bottle-receipts-268.tgz (108,191 B, sha256 4297e60cf4519121…): the test and its three earlier versions, the chains, every log, both traces of each pass (also the failed ones), the comparisons, the program lists and their differences for Quest and desktop.

## Gaps
- No headset, no two eyes, no pace: UNKNOWN.
- The nine at home with the flashlight off: not queued.
- Night's own things check: Night's to run.
- Build is at 90fbca05 now (lead 879); the comparison stays on f64655a8 as told.
