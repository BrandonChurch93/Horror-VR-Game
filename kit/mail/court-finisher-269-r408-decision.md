# Play 269 (HIGH) · R408 · N3 bottle trial f7127ddd: the comparison finished · 12:24 PM MT, Dec 17

Answers lead 865, 870, 879, 881. Branch `r408-bottle`, tip f7127ddd1770b092cadeb16d7a3e3859250e9100 on build f64655a8. Rejected for build as submitted. Off build, unchanged, no new bundle (the one of Play 266). `dock_bottle` NOT started and held (lead 881). The jar stays the stand-in. Nothing pushed, merged, deployed or paid. No fourth test. No live coin, no catch.

## Correction to Play 266 and 267 (lead 881)
The probe those mails called "cupboard open" was the probe with the night's 24 loose things of build shown, and nothing else. It reads 185 of 200 on build and on line.
Cupboard open with N3 as a bottle: UNKNOWN. Not passed. Not waived. No combined tree was made and none will be. The real J9 open result is owed before any future joint integration. The 195 stop holds in every measurable Quest view.

## The lit page's two extra programs (MEASURED)
Desktop controlled page, flashlight on, after the broken stage: 46 programs on build, 48 on line. Two keys only on the line, none only on build. Both are the renderer's stock depth (shadow) program with instancing, no texture, no instance colour:
- id 18: the lamp-only light set (key fields `…,1,3,0,0,1,0,0,1,0,0,0,0,0,1,0,0,0,3200,8388609,…`). This is the key of the Quest walk and of the desktop walk.
- id 48: the same program for the light set with the flashlight on (`…,1,15,1,1,1,0,0,1,0,1,1,0,0,1,0,0,0,3200,8388609,…`).
Each differs from a key build already holds in one field only: build has the instanced depth program with a texture coordinate (field 7 `uv`) and the one with instance colour (field 54, 8388611), in both light sets; the line adds the plain instanced one in both.
So it is one variant, counted once for every light set the page has drawn: +1 on the Quest walk, +1 on the desktop walk, +1 on the unlit page, +2 on the lit page. A night that draws more light sets would add more: how many, UNKNOWN.
No other key differs anywhere measured: no material program, no `prop_crock` program.

Order-dependent? STATED from three.js 0.187 (WebGLShadowMap, WebGLPrograms), NOT tested: the kind `bottle` is drawn before the textured kinds, so it is the first instanced thing in the shadow pass with no texture and asks for the plain instanced program; on build the jar comes after the textured kinds and is drawn with theirs. The test that would show it (`dock_bottle`) is held.

## Limits of Play 265, one by one, final for this trial
| limit | reading |
|---|---|
| Any Film hash changes | no: the same five (MEASURED) |
| Any program key added or removed | **FAILED**: +1 Quest walk, +1 desktop walk, +1 unlit page, +2 lit page; one variant (above) |
| Probe reaches 195 at a measured place | no: 185 build, 185 line, also with the 24 loose things. Cupboard open: UNKNOWN, not passed, not waived |
| Any other built file's bytes change | no: 34 of 34 equal (MEASURED) |
| N3 a box, twice, or not at all | no, at 12 stages lit and 12 unlit, and at home |
| Hold minus foot not 0.15 m | no: 0.1500000 m on build and line, lit and unlit |
| Lying height not 0.038 m | cannot be reached: a thing that shatters is never drawn lying (things.js 704, STATED). Not measured, not passed |
| Any other thing's picture or rules state changes | no: rules state equal everywhere; the other eight throwables' pictures equal to the last pixel (below) |

Numerically, the program key is the only limit hit among those that could be measured. Two could not be measured (cupboard, lying height). The content failures of lead 881 stand beside it: the bottle cannot be made out on the floor with the flashlight off, and the carried shape is a dark outline only.

## The lit pair again (test v4), build against line
Compiled copies, desktop setting, 1280 x 720, seed 1, Night's controlled page. N3 by index, no search: build = place 0 of `shatter` (9 copies), line = place 0 of `bottle` (1 copy).

### Flashlight on, test v4 (both passes complete; 39 checks each; 1 failed on each, the same one, a wording fault of the test: see below)

| stage | rule step | body step | rules state equal | N3 and shards matrix equal by index | N3 at (x, y, z) | draw calls build/line | triangles build/line | programs build/line | pixels differing build vs line (>2 of 255), and their box | jar: pixels, mean light, behind it | bottle: pixels, mean light, behind it | cut by edge jar/bottle |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| offer | 1 | 1 | yes | yes | 11.3, 0, 8.5 | 56/58 | 74,286/73,614 | 46/48 | 3,553 in [608, 330, 666, 411] | 3,594, 151.88, 145.89, box [608, 330, 666, 411] | 1,148, 138.23, 149.84 | 0/0 |
| offer-near | 1 | 2 | yes | yes | 11.3, 0, 8.5 | 52/54 | 60,266/59,594 | 46/48 | 4,610 in [599, 321, 673, 403] | 4,627, 128.11, 138.53, box [599, 321, 673, 403] | 1,088, 103.29, 145.69 | 0/0 |
| hold | 1 | 3 | yes | yes | 11.51, 1.17, 8.354 | 54/55 | 60,290/59,474 | 46/48 | 32,976 in [175, 0, 492, 203] | 45,629, 10.29, 11.44, box [175, 0, 492, 203] | 15,458, 10.59, 11.56 | 300/101 |
| hold-down | 1 | 4 | yes | yes | 11.51, 1.17, 8.354 | 61/62 | 75,054/74,238 | 46/48 | 47,621 in [245, 140, 512, 447] | 57,842, 11.1, 12.92, box [245, 140, 512, 447] | 16,112, 11.8, 12.76 | 0/0 |
| aim | 1 | 5 | yes | yes | 10.44, 1.17, 8.04 | 57/58 | 74,300/73,484 | 46/48 | 54,908 in [218, 47, 509, 375] | 63,281, 14.09, 13.17, box [218, 47, 509, 375] | 16,776, 15.03, 12.38 | 0/0 |
| drop-1 | 1 | 6 | yes | yes | 10.32, 1.375, 8.29 | 55/56 | 74,276/73,460 | 46/48 | 94,541 in [412, 0, 870, 339] | 112,828, 17.5, 34.13, box [412, 0, 870, 339] | 36,848, 17.31, 38.28 | 459/147 |
| drop-3 | 1 | 8 | yes | yes | 10.5, 1.176, 8.29 | 55/57 | 74,276/73,604 | 46/48 | 43,343 in [538, 13, 740, 331] | 50,008, 15.49, 46.76, box [538, 13, 740, 331] | 13,997, 17.35, 58.2 | 0/0 |
| drop-6 | 1 | 11 | yes | yes | 10.78, 0.8578, 8.29 | 55/57 | 74,276/73,604 | 46/48 | 16,109 in [522, 167, 694, 333] | 18,714, 28.29, 82.54, box [522, 167, 694, 333] | 7,095, 35.93, 85.1 | 0/0 |
| drop-10 | 1 | 15 | yes | yes | 11.15, 0.3951, 8.29 | 55/57 | 74,276/73,604 | 46/48 | 7,568 in [582, 220, 673, 341] | 7,832, 71.64, 104.02, box [582, 220, 673, 341] | 3,103, 63, 104.68 | 0/0 |
| broken | 2 | 19 | yes | yes | 11.53, 0, 8.29 (shards; N3 left out) | 57/57 | 79,460/78,500 | 46/48 | 0 | 2,579, 141.81, 116.62, box [590, 291, 691, 369] | 2,579, 141.81, 116.62 | 0/0 |
| shards | 2 | 20 | yes | yes | 11.53, 0, 8.29 (shards; N3 left out) | 57/57 | 79,460/78,500 | 46/48 | 0 | 3,494, 175.5, 154.86, box [584, 321, 697, 419] | 3,494, 175.5, 154.86 | 0/0 |
| settled | 4 | 46 | yes | yes | 11.53, 0, 8.29 (shards; N3 left out) | 57/57 | 79,460/78,500 | 46/48 | 0 | 3,497, 175.42, 154.8, box [584, 321, 697, 419] | 3,497, 175.42, 154.8 | 0/0 |

Arc of the throw (14 body steps from the release to the break): equal on build and line: True. Sounds equal: True (one `landed` of N3 at body step 30).

### The nine throwables at home, flashlight on, test v4

| thing | drawn as | kind | index build/line | copies build/line | rules state equal | matrix equal by index (16 numbers) | at by index | every other of the nine equal by index | pixels it covers build/line | pixels differing build vs line | PNG sha build / line | draw calls build/line | triangles build/line |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| N3 | copy | shatter/bottle | 0/0 | 9/1 | yes | yes | 11.3, 0, 8.5 | yes | 4091/1229 | 4,076 in [605, 309, 668, 395] | d1d6b1ab1b67bbbb / fa63a5069f78e27b | 55/57 | 74,276/73,604 |
| N7 | copy | clatter/clatter | 1/1 | 10/10 | yes | yes | 38.7, 0, 7.7 | yes | 5556/5556 | 0 | ab352cae22ef98e5 / ab352cae22ef98e5 | 61/61 | 79,566/78,606 |
| N10 | copy | shatter/shatter | 2/1 | 9/8 | yes | yes | 46, 0.75, 5 | yes | 12095/12095 | 0 | 751b223ae57c346a / 751b223ae57c346a | 56/56 | 50,162/49,202 |
| N12 | shape | clatter/clatter | 3/3 | 10/10 | yes | yes | 0, 0, 0 (left out: no size) | yes | None/None | 0 | c7c6997c33ab013a / c7c6997c33ab013a | 63/65 | 81,842/81,170 |
| N16 | copy | clang/clang | 5/5 | 8/8 | yes | yes | 10.9, 0, 28.7 | yes | 5809/5809 | 0 | 0c58445b6fa7195d / 0c58445b6fa7195d | 59/57 | 85,086/76,446 |
| N21 | copy | shatter/shatter | 4/3 | 9/8 | yes | yes | 26.9, 0, 28.6 | yes | 4084/4084 | 0 | c7e5ae262221647f / c7e5ae262221647f | 57/57 | 90,428/89,468 |
| N26 | copy | shatter/shatter | 7/6 | 9/8 | yes | yes | 43.4, 0.9, 39.25 | yes | 15818/15818 | 0 | 652041a83cd27471 / 652041a83cd27471 | 43/43 | 46,818/45,858 |
| N29 | copy | clatter/clatter | 8/8 | 10/10 | yes | yes | 25.5, 0, 34.5 | yes | 5631/5631 | 0 | 378ad9fe02cdeff3 / 378ad9fe02cdeff3 | 71/71 | 125,736/124,776 |
| N31 | copy | shatter/shatter | 8/7 | 9/8 | yes | yes | 25.1, 0.9, 39.5 | yes | 16002/16002 | 0 | 9b155701ec3285f3 / 9b155701ec3285f3 | 58/58 | 59,730/58,770 |

Read from the tables (MEASURED):
- While N3 is whole, build and line differ only inside the box that the jar and its shadow cover (the box of differing pixels lies inside it at all nine stages, lit and unlit). Once broken: 0 pixels of 921,600 at "broken", "shards", "settled".
- The index is proved by the matrix: with N3 out of `shatter`, the four later places move down one (N10 2 to 1, N21 4 to 3, N26 7 to 6, N31 8 to 7) and each reads the same sixteen numbers at its own index in its own tree.
- The other eight at home: the two PNG files are the same file (same sha256) for each of the eight. 0 pixels differ.
- N12 is drawn as the corridor's own shape and its copy has no size, on build and line alike (the known N12 item, untouched).
- Cost, as counted (MEASURED): N3's own stages +1 or +2 draw calls while whole, 336 to 960 fewer triangles. From N12's stand in the corridor 63 to 65 calls and 672 fewer triangles, picture equal. From N16's stand 59 to 57 calls and 8,640 fewer triangles, picture equal. At the other six stands the calls are equal and the triangles 960 fewer.
- What the counts fit (STATED, by the arithmetic, not traced call by call): the bottle is one call of 144 triangles in the eye and one in the flashlight's shadow map where its bound is in view; `shatter` draws 480 fewer a pass with 8 copies; and from N16's stand `shatter` without N3 has a smaller bound and is not drawn at all (2 x 9 x 480 = 8,640).

## The seventh fault of my test (none in the game)
The check "home-N12 … else a matrix of noughts" asked for sixteen noughts; left out is fifteen noughts and a one. I had mended that wording for N3 and missed it for the nine. It fails the same way on build and line (1 of 39 checks each); the values are in the table. Not run again (lead 881: finish only what was under way).

## Picture (attached, looked at in full)
flashlight-on-standing-in-the-dock-from-one-metre.jpg: left today's jar, right the bottle, standing where the game offers it, flashlight on. From here the bottle reads as a bottle; it covers 1,229 pixels where the jar covers 4,091.

## Checks (MEASURED on this tip; nothing changed since)
- Determinism PASS, the same five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- Smoke: PASS. Gate: fails on "branch on r408-bottle" only. Rooms check: exit 0 ("data/rooms.json is up to date").
- Probe Quest: "triangles 495,405 of 1,300,000 under   draw calls 185 of 200 under", PASS.
- Sizes: bottle.glb 11,312 B (sha256 2655fb85…). dist 119,109,364 B build, 119,121,117 B line; 100 modules each; 153 and 154 files; only the index script, index.html and props/bottle.glb differ.

## Attached
- This file. One picture.
- r408-bottle-receipts-269.tgz (66,139 B, sha256 229a0ee663998110…): the test as run (v4), both traces of the lit pair, both comparisons, the tables, the key lists of the desktop walk, and the key differences for the desktop walk and for the lit page. The receipts of Play 268 hold the rest.

## Gaps
- No headset, no two eyes, no pace, no hand drawn: clipping UNKNOWN.
- Cupboard open: UNKNOWN (above). Court-west row and corridor row: not measured again.
- The nine with the flashlight off: not run.
- Whether the key count depends on the kind's name: not tested.
- Night's own things check: Night's to run.
- Build is at 90fbca05; this comparison stays on f64655a8 as told.

## Kept, not on build
- `r408-bottle` f7127ddd in `wt-r408n3`; the earlier trials 3389bd70 and 47c87f6f as they were.
- Open under my name: R408 (content: a bottle shape that reads unlit on the floor and in the hand; program key; cupboard count owed).

Nothing needs a ruling from me now. Standing by.
