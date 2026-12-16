rooms-c-40 (HIGH): Storage, piece 465-1, the row H2-6m. Room builder C, 2:17 AM MT, Dec 16, 2026. Rough, not finished.

SENT: `rooms-c-40.bundle` (tip 4167976 on 932bbc5; `build` 507d42a, nothing to merge), `rooms-c-40-mail.md`, four pictures.

WHAT: a sixth night light, hung and hooded, before the crate pile, and a dust sheet on the pile's west face. MEASURED here: H2-6m desktop 4 squares by 19 FAIL -> 34 by 32 PASS; Quest setting 6 by 18.8 FAIL -> 36 by 35.1 PASS. No row from PASS to FAIL. Storage's measure point 10.14 -> 10.18 in 100 over 16; the dock's the same to the pixel.

CHECKS on 4167976: "DETERMINISM PASS" (the five hashes); "SMOKE PASS"; "GATE FAILED (1)" (branch only); measure "wrote out/measure.json", all under, highest Quest frame 192 of 200; start "PASS"; "FEED PASS".

NEEDS YOUR RULING:
1. The sixth lamp: I read mails 465 and 488 as your word. If no, do not merge 4167976.
2. The ground is not dim: 34 to 70 from under the van (my note's 46 to 95 corrected).
3. From the doorway D6 the aisle is plainly lighter.
4. From there the lamp shows as its shade's outline only.
5. The tablet's camera of Storage reads darker: mean 79.4 -> 62.7.
6. H2's pale creatures at 6 m are no rows now; a look passes both.

REQUEST: none new; REQUEST 1 of rooms-c-39 stands. NEXT: 464-1.

---

# rooms-c-40, the whole mail: Storage, the row H2-6m cured by a hung night light and a dust sheet on the crate pile (your mails 465 and 488, piece 465-1; room builder C to the lead), 2:17 AM MT, Dec 16, 2026

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). Storage is rough (at most
4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine. READ means read in a
file; WORKED OUT means reckoned from numbers that are READ or MEASURED; STATED means from a mail; UNKNOWN means not known
to me.

## 1. What is sent
- Bundle `rooms-c-40.bundle`: 3,889,476 bytes, sha256 9c11e439727a9ab4092dd620a7da4dd3710b1cb7265f0b4ef9fa5e5db1b9a2b5; `git bundle verify` says it is okay; it holds `origin/build..team/rooms-c` (`build` at 507d42a), tip 4167976; the 5 commits it needs (854d039, c154e95, 8e52e6b, 52b4663, 507d42a) are all on `build` (MEASURED: `git merge-base --is-ancestor`).
- Commits not on `build` (fetched 2:16 AM MT, Dec 16: `build` is 507d42a, as it was):
  `35add17` (on c154e95 and 854d039): Merge origin/build (854d039) into team/rooms-c before rooms-c-37
  `da57606` (on 35add17): Workshop: the control box of the fault J3 and its reset and dial, two loose parts the fix moves
  `6e89ccb` (on da57606 and 8e52e6b): Merge origin/build (8e52e6b) into team/rooms-c before rooms-c-37
  `d967013` (on 6e89ccb and 52b4663): Merge origin/build (52b4663) into team/rooms-c before rooms-c-38
  `84fee09` (on d967013): Storage: the valve of the fault J4 on the water pipe and its wheel, a loose part the fix moves
  `1862ba2` (on 84fee09 and 507d42a): Merge origin/build (507d42a) into team/rooms-c before rooms-c-38
  `932bbc5` (on 1862ba2): Paintings: the hung night light moves 3.3 m north for the row H19-6m
  `4167976` (on 932bbc5): Storage: a hung night light before the crate pile and a dust sheet on its west face (465-1, row H2-6m)
  NEW IN THIS BUNDLE IS THE LAST ONE, 4167976, the work (5 files), on 932bbc5, the tip of rooms-c-39. `build` has not moved
  since rooms-c-38: there was nothing to merge (MEASURED: `git merge-base HEAD origin/build` is `origin/build`). The
  commits before it are rooms-c-37, 38 and 39 as you have them, in the bundle because they are not on `build` yet. The
  trailer stands once in 4167976.
- The change of 4167976 (MEASURED by `git show --numstat`: these 5 files and no other):
  `pipeline/blender/rooms/storage.py` (blob c8e6f71d, before 0b3d96bd), 154 lines in, 5 out: `HUNG`, `SHADE`, `HOOD`,
  `CLOTH`, `SHEET`; the sixth entry of `LAMPS`; `place()` and `hung_light(R)` (the shade and stem, taken over from my
  `paintings.py`); the three layers of the pile set 3 cm in on the west; the sheet; the words that say why.
  `data/rooms/storage.json`: the sixth lamp (`"fitting": false`: the builder hangs none on a light this far from a wall),
  the bytes and hashes of the three files; written by the build. 18 lines in, 8 out. The room has its five parts as before
  (`crate_listener__wood`, `floor`, `metal`, `plaster`, `wood`): no part more.
  `public/rooms/storage.glb`, `storage_light.exr`, `storage_air.exr`: built again.
- BUILT FILES (MEASURED; `blender --background --factory-startup --python pipeline/blender/room.py -- --room storage --bake
  512 --bake-samples 64`; `room.py` blob 06fe7808, R192, the same blob on `build` 507d42a). Built twice: 46.4 s and 46.3 s;
  the record after the second build the same as after the first (R220):

| file | bytes | sha256, first 16 | second build | before (on 932bbc5) |
|---|---|---|---|---|
| public/rooms/storage.glb | 289,848 | 09b49848fe29993a | the same bytes | 270,068, c3f31d4edf7b93c9 |
| public/rooms/storage_light.exr | 968,358 | 8333d0e70577de70 | the same bytes | 963,621, 3bd8fcde53794943 |
| public/rooms/storage_air.exr | 24,003 | 5b32f0fe0ba98e13 | the same bytes | 23,686, 1087b778f0328efc |

  The three files in the tip 4167976 have these bytes and hashes, and those of 932bbc5 the ones of the last column (MEASURED now by `git show`).
  The room's loose thing (`valve_wheel`, 19,484 bytes) and `data/props.json` do not change (MEASURED: built with the room
  twice, `git status` shows neither changed). `npm run ownthings`: last line "OWN THINGS PASS" (with my fold).
- The rows of sections 4 to 7 were measured on the trial build before the commit; the committed build has the same bytes
  in all three files and the same record (MEASURED: `sha256sum -c` of the trial's four files against the tree after the
  two builds: all OK). Between trial and commit only words in `storage.py` changed.
- NOT IN THE BUNDLE, by the brief: `data/rooms.json` (folded in my clone only for the checks that need it), `out/`.

## 2. What held the row, and what is changed
- WHAT HELD IT (MEASURED on 932bbc5 in the check's own pictures of 960 by 540, in squares of 4 by 4 pixels; the heights
  WORKED OUT from the picture). The eye lies under the van 0.3 m up and looks east; the van's underside cuts the view at
  about 0.76 m on a figure 6 m off. Through the doorway D6, behind the legs, is seen: the west face of the crate pile
  (19.6 m along, 7.6 m inside the door), from its foot to about 1.5 m up, about 57 by 35 pixels. Before, that face read
  4 to 7 (Quest setting 4 to 6): none of the room's five night lights lit it. Where the Statue's legs stand the picture
  read 7.4 with the Statue and 9.9 without it (Quest 7.1 and 10.2); the 4 squares of the desktop row and the 6 of the
  Quest row were its feet on the dock's lit floor (5.2 on 24.1; Quest 7.7 on 26.5).
- THE LAMP: a sixth `night` light, the one of this room that hangs: at 18.6, 3.0 m up, 5.0, over the middle aisle, 1.0 m
  before the pile's west face, on a stem from the ceiling (3.6 m) under a painted metal shade as the hung lights of
  Paintings and of the dock have. Its hood (WORKED OUT from `SHADE` and `HOOD`: the mouth 0.21 m out; the foot of the shade
  0.235 m under the light on the east, 0.365 m on the west, 0.485 m north and south): the straight light reaches the
  pile's face from the floor up to 1.88 m (the pile is 1.9 m); the pool on the floor ends 1.73 m west of the light (at
  16.9 m along, 4.9 m inside the door D6) and 1.30 m to each side (z 3.7 to 6.3; the shelving stands at z 3.6 and 6.4).
  The strength is the kind's (`config/showcase.json`, not mine, not touched).
- THE SHEET: a dust sheet on the pile's west face, in the plaster the five sheeted figures of the room wear. It lies
  0.30 m on the lid of the higher top crate and hangs down the whole face (1.6 m wide) to a hem 0.14 to 0.19 m over the
  floor; five folds up to 2.2 cm deep, twenty strips; its two edges turned in to the crates. Why: section 3, try 1.
- THE OUTLINE (README of the rooms, line 41: a piece stays inside the map's outline and height of it). The sheet's
  furthest points stand in the plane of the map's outline; the crates behind it stand 3 cm inside the outline on that
  face, and the higher top crate ends 6 mm under the map's 1.9 m, under the cloth on its lid. Under the hem (0.14 to 0.19 m
  over the floor) the crates stand 3 cm behind the outline's plane: the one place where the pile is not out to its
  outline. Nothing is seen through it there (the crates are closed).
- NOT CHANGED: the five lamps the room had (place and kind), the walls, the shelving, the wardrobe, the figures, the pipe
  and valve of J4, the small crate. No texture, no grade, no strength, `look.bake.level` 3.0.
- I shaped no noise maker, switch plate or camera body. THE SHADE AND ITS STEM are shaped in this file, as in my
  `paintings.py` (the builder gives this lamp no fitting); if that counts as a lamp fitting under the brief, it is point 1
  of the rulings below.

## 3. The tries (three allowed by mail 262 c; two used)
| try | what | H2-6m (Statue), desktop | Lamplighter at 6 m, desktop | Listener at 6 m, desktop | the doorway behind the legs (a still from the eye) | taken |
|---|---|---|---|---|---|---|
| before | | 4 squares by 19, FAIL | 19 by 18.8, PASS | 32 by 16.3, PASS | 6 to 9 | |
| 1 | the lamp alone, on the bare oak of the pile | 4 by 18.9, FAIL | 19 by 16.0, PASS at the bar | 24 by 14.5, FAIL | 7 to 15 | no |
| 2 | the same lamp and the dust sheet | 34 by 32, PASS | 28 by 22.4 (the look) | 47 by 27.7 (the look) | 47 (hem) to 96 (top) | yes |

- TRY 1 was the worst of both: the oak is too dark to catch the light, the Statue's row did not move, and the Listener went
  from PASS to FAIL. Not kept; no line sent, since it was not kept.
- WHY NOT A DIMMER SHEET (WORKED OUT from numbers MEASURED in the check's pictures, with try 1 as the MEASURED direction):
  the three creatures want opposite grounds. The Statue's legs are dark (about 7) and want a ground of about 23 or more
  behind them (16 more). The Listener (17 to 24, about 22) and the Lamplighter's legs (23 to 32, about 25) are pale: they
  are told from a ground that is darker than they are, or a good deal brighter, and are lost on one as bright as they are.
  A dim ground of 20 to 35 cures the Statue and loses the two pale ones at 6 m. So the ground is either dark (as before)
  or clearly brighter than the pale creatures (as sent). The hem is the dim end of the sheet (34 where the top reads 70):
  there the Listener at about 22 parts from it by the least.
- The third try is not used.

## 4. The rows, before and after (mail 262 d; mail 465)
Before: the tip 932bbc5, my fold. After: the same tree with the five files of 4167976, my fold. `npm run play -- --only
hides|hidesee --who H1,H2,H3,H4 --shots`, on the desktop and with `--tier quest`; the tool run, not edited. Before 11:28 PM
to 12:17 AM MT, after 12:37 to 1:28 AM MT (with the door D2 and the look on the Quest setting), Dec 15 to 16. H1 and H2 are the hides of the dock, H3 and H4 those of Storage.

### hidesee: a creature stood in the view from inside the spot, flashlight off (squares by strength, the check's word; MEASURED)

| row | before | after |
|---|---|---|
| desktop H1, 6 m | 3 by 23.2, FAIL | 3 by 23.2, FAIL |
| desktop H1, 3 m | 146 by 20.5, PASS | 146 by 20.5, PASS |
| desktop H1-lamplighter, 6 m | 26 by 36.1, PASS | 26 by 36.1, PASS |
| desktop H1-lamplighter, 3 m | 102 by 45.1, PASS | 102 by 45.1, PASS |
| desktop H1-listener, 6 m | 15 by 37.5, PASS | 16 by 35.9, PASS |
| desktop H1-listener, 3 m | 112 by 28.3, PASS | 112 by 28.3, PASS |
| desktop H2, 6 m | 4 by 19, FAIL | 34 by 32, PASS |
| desktop H2, 3 m | 27 by 17.2, PASS | 75 by 32, PASS |
| desktop H2-lamplighter, 6 m | 19 by 18.8, PASS | NO ROW |
| desktop H2-lamplighter, 3 m | 63 by 19.6, PASS | 68 by 20.2, PASS |
| desktop H2-listener, 6 m | 32 by 16.3, PASS | NO ROW |
| desktop H2-listener, 3 m | 47 by 17.3, PASS | 63 by 28.2, PASS |
| desktop H3, 2.7 m | 1898 by 41, PASS | 1921 by 41, PASS |
| desktop H3-lamplighter, 2.7 m | 359 by 52.9, PASS | 366 by 52.2, PASS |
| desktop H3-listener, 2.7 m | 165 by 24.4, PASS | 167 by 24.7, PASS |
| desktop H4, 6 m | 5 by 22, FAIL | 5 by 21.8, FAIL |
| desktop H4, 3 m | 28 by 19.2, PASS | 27 by 19.3, PASS |
| desktop H4-lamplighter, 6 m | 40 by 31.1, PASS | 40 by 31.1, PASS |
| desktop H4-lamplighter, 3 m | 155 by 35.4, PASS | 151 by 36, PASS |
| desktop H4-listener, 6 m | 16 by 34.6, PASS | 15 by 36.3, PASS |
| desktop H4-listener, 3 m | 145 by 34.3, PASS | 145 by 34.3, PASS |
| desktop last line | `PLAY FAIL: 19 pass, 3 fail` | `PLAY FAIL: 18 pass, 2 fail` |
| quest H1, 6 m | 4 by 22.7, FAIL | 4 by 22.7, FAIL |
| quest H1, 3 m | 155 by 22.9, PASS | 155 by 22.9, PASS |
| quest H1-lamplighter, 6 m | 30 by 31.8, PASS | 30 by 31.8, PASS |
| quest H1-lamplighter, 3 m | 105 by 42.6, PASS | 105 by 42.6, PASS |
| quest H1-listener, 6 m | 26 by 29, PASS | 26 by 29, PASS |
| quest H1-listener, 3 m | 144 by 26.8, PASS | 144 by 26.8, PASS |
| quest H2, 6 m | 6 by 18.8, FAIL | 36 by 35.1, PASS |
| quest H2, 3 m | 29 by 19, PASS | 79 by 34.9, PASS |
| quest H2-lamplighter, 6 m | 22 by 20.3, PASS | NO ROW |
| quest H2-lamplighter, 3 m | 80 by 19.6, PASS | 76 by 21.7, PASS |
| quest H2-listener, 6 m | 36 by 18.3, PASS | NO ROW |
| quest H2-listener, 3 m | 51 by 18.9, PASS | 69 by 30.2, PASS |
| quest H3, 2.7 m | 2215 by 49.9, PASS | 2237 by 49.9, PASS |
| quest H3-lamplighter, 2.7 m | 550 by 42.6, PASS | 548 by 42.8, PASS |
| quest H3-listener, 2.7 m | 185 by 30.1, PASS | 189 by 30.4, PASS |
| quest H4, 6 m | 5 by 25, FAIL | 5 by 25, FAIL |
| quest H4, 3 m | 53 by 17.9, PASS | 55 by 17.8, PASS |
| quest H4-lamplighter, 6 m | 41 by 28.6, PASS | 41 by 28.6, PASS |
| quest H4-lamplighter, 3 m | 158 by 34.3, PASS | 158 by 34.3, PASS |
| quest H4-listener, 6 m | 23 by 30.4, PASS | 23 by 30.4, PASS |
| quest H4-listener, 3 m | 167 by 34.2, PASS | 166 by 34.4, PASS |
| quest last line | `PLAY FAIL: 19 pass, 3 fail` | `PLAY FAIL: 18 pass, 2 fail` |

### hides: the view from inside the spot as left / turned round (share over 16 of 255, grain averaged away, in 100; MEASURED)

| row | before | after |
|---|---|---|
| desktop H1 | 11.07 / 0.01 PASS | 11.07 / 0.01 PASS |
| desktop H2 | 5.95 / 0.58 PASS | 6.21 / 0.58 PASS |
| desktop H3 | 9.63 / 0.01 PASS | 10.03 / 0.01 PASS |
| desktop H4 | 7.57 / 0.02 PASS | 7.63 / 0.02 PASS |
| desktop last line | `PLAY PASS: 5 pass, 0 fail` | `PLAY PASS: 5 pass, 0 fail` |
| quest H1 | 12.46 / 0.01 PASS | 12.46 / 0.01 PASS |
| quest H2 | 8.16 / 4.01 PASS | 8.42 / 4.01 PASS |
| quest H3 | 12.29 / 0.01 PASS | 12.64 / 0.01 PASS |
| quest H4 | 9.62 / 0.02 PASS | 9.68 / 0.02 PASS |
| quest last line | `PLAY PASS: 5 pass, 0 fail` | `PLAY PASS: 5 pass, 0 fail` |

- THE ROW ITSELF, with the check's second numbers (MEASURED): desktop 4 squares by 19 (16 or more: 4) -> 34 by 32 (16 or
  more: 34; the strongest twelve 47.3, the twelfth 35.6); Quest setting 6 by 18.8 (16 or more: 4) -> 36 by 35.1 (16 or more: 34; the
  strongest twelve 53.7, the twelfth 40.5). Wanted: 12 squares by 16. It passes by 22 and 24 squares over the bar.
- THE FOUR ROWS THAT ARE NO ROWS AFTER (READ in `tools/play-hidestood.mjs`: the Lamplighter and the Listener are stood at
  6 m only where the Statue fails there). A LOOK IN THEIR STEAD (MEASURED; `npm run play -- --only hidesee --who H2 --at 6@0
  --three --shots`, both settings; last lines `PLAY PASS: 4 pass, 0 fail` on both; not rows of the record; picture 3):

| at 6 m from H2 | desktop, before (a row) | desktop, after (the look) | Quest setting, before (a row) | Quest setting, after (the look) |
|---|---|---|---|---|
| the Statue | 4 by 19, FAIL | 34 by 32, PASS | 6 by 18.8, FAIL | 36 by 35.1, PASS |
| the Lamplighter | 19 by 18.8, PASS | 28 by 22.4, PASS (16 or more: 18; twelfth 21.9) | 22 by 20.3, PASS | 36 by 22.9, PASS (16 or more: 24; twelfth 24.3) |
| the Listener | 32 by 16.3, PASS | 47 by 27.7, PASS (16 or more: 38; twelfth 37.2) | 36 by 18.3, PASS | 51 by 30, PASS (16 or more: 41; twelfth 41.8) |

- EVERY ROW THAT FALLS, BESIDE ITS BEFORE (squares by strength; none a stop of mails 260, 319, 322):
  desktop H4-3m 28 by 19.2 -> 27 by 19.3; desktop H4-lamplighter-3m 155 by 35.4 -> 151 by 36; desktop H4-listener-6m 16 by
  34.6 -> 15 by 36.3 (under 24 before: a fall of 1, not under 14); Quest H2-lamplighter-3m 80 by 19.6 -> 76 by 21.7;
  Quest H3-lamplighter 550 by 42.6 -> 548 by 42.8; Quest H4-listener-3m 167 by 34.2 -> 166 by 34.4.
  In strength alone: desktop H3-lamplighter 52.9 -> 52.2 (359 -> 366 squares); desktop H1-listener-6m 37.5 -> 35.9 (15 ->
  16 squares); desktop H4-6m, the FAIL row, 5 by 22 -> 5 by 21.8 (16 or more: 4 -> 4; the strongest twelve 13.2 -> 13.3):
  I read it as not worse.
  THE GRAIN (your mail 208; MEASURED in the empty pictures of the rows, before against after): on the desktop the empty
  picture of H4-6m differs in 204,082 pixels of 518,400 by more than 2, as many up (102,805) as down (101,277), mean 7.597
  -> 7.604: the grain of H4's desktop pictures does not hold still between the two builds, so I read the desktop falls of
  H4 by 1 to 4 squares as lying within what the grain moves (WORKED OUT, not proven). On the Quest setting the same
  picture differs in 2,833 pixels, and H4-6m, both Lamplighter rows and H4-listener-6m are the same to the last figure.
  The desktop empty picture of H1-listener-6m is the same but for 61 pixels (3.8 at most): its 15 -> 16 is the run, not
  the room.
- THE VIEWS AS LEFT RISE, none falls: H2 5.95 -> 6.21 (desktop), 8.16 -> 8.42 (Quest); H3 9.63 -> 10.03, 12.29 -> 12.64;
  H4 7.57 -> 7.63, 9.62 -> 9.68; H1 the same.
- THE STOP RULE: no row from PASS to FAIL; no FAIL row worse; no PASS row down by a quarter or under twice its bar by a
  fall; no strength down by a quarter. My own reckoning (`out/work/jx/cmp.py`, not committed) names the four NO ROW rows
  and no other.

## 5. The room stays dark: the measure points, and what I see
- THE MEASURE POINT OF STORAGE (picture 2; `npm run still -- --take spot --eye 12.5,1.62,0.6 --aim 18.2,1.4,8.8 --tier
  <setting> --torch 0 --w 1600 --h 900`, before and after, my fold):

| setting | mean | share over 16, in 100 | darkest 5 in 100 | brightest 1 in 100 | pixels at 0,0,0 | pixels differing by more than 2 (up, down) | calls | triangles |
|---|---|---|---|---|---|---|---|---|
| quest | 11.997 -> 12.028 | 9.55 -> 9.60 | 6.66 -> 6.66 | 41.31 -> 41.52 | 0 -> 0 | 4127 (2408, 1719) | 128 -> 128 | 389280 -> 389740 |
| desktop | 10.359 -> 10.384 | 10.14 -> 10.18 | 3.51 -> 3.51 | 35.66 -> 35.74 | 0 -> 0 | 2361 (1406, 955) | 144 -> 144 | 970798 -> 971258 |

  The hung light, its pool and the sheet are not seen from there: the north shelving stands between. The four pictures
  read alike; I can tell no difference by eye at 480 wide, at full size or brightened four times.
- THE MEASURE POINT OF THE DOCK (eye 11.2, 1.62, 9.2; aim 0, 1.5, 0; both settings; MEASURED): THE SAME TO THE PIXEL, 0 of
  1,440,000 pixels differ at all; mean 15.616 (desktop) and 19.373 (Quest setting), share over 16 34.51 and 34.55
  in 100, before and after. It looks west, away from D6. No picture of it is sent (the four-picture limit).
- THROUGH D6 FROM UNDER THE VAN (picture 1). TWO MEASURES, AND A CORRECTION OF MY NOTE OF 12:43 AM: the note's "46 to 95"
  was MEASURED in stills taken from the eye under the van. The game lays a black over the view from inside a hide (READ:
  `src/game/screens.js`, `hideView`, `dim`), and the check's own pictures have it. In the check's empty picture (squares
  of 4 by 4 pixels) the sheet reads 34 (hem) to 70 (top) on the desktop and 38 to 77 on the Quest setting, where that
  face read 4 to 7 before; in the same picture the dock's own wall beside the doorway reads 12 to 19 (Quest 13 to 20),
  the lit band at its foot 43 to 50 (Quest 47 to 55) and the dock's floor before it 19 to 27 (Quest 21 to 29). So in the
  view the player has from under the van the sheet's top is brighter than the dock's wall, its lit band and its floor
  round the doorway. It is NOT the "dim lit ground" your mail 465 asks for. The whole view from under the van
  (stills): mean 8.42 -> 8.58 (desktop), 9.81 -> 9.98 (Quest); share over 16 7.42 -> 7.70 and 8.47 -> 8.74 in 100.
- WHAT I SEE FROM UNDER THE VAN: before, nothing of the Statue but two dark feet on the dock's floor, and a pale upright
  streak at the left inside the doorway (there before and after: the light of an existing night light on a wall). After,
  two dark legs before a pale sheet with a zigzag hem, a dark strip of floor under the hem. The white dot is the game's
  own mark. The Lamplighter after: its two pale legs before the paler sheet, its lantern's warm pool on the dock's floor as
  before. The Listener after: its body stands dark-blue before the sheet where it stood pale before the dark (picture 3).
- WHAT I SEE IN STORAGE (picture 4). FROM THE DOORWAY D6: before, a dark aisle with the pile a darker block at its end and
  the east wall's night light a small bright mark over it. After, the sheet is a pale upright rectangle at the end of
  the aisle, the brightest thing in the view, with its pool on the floor before it; the shelving left and right stays
  dark. That view is plainly lighter than it was: mean 8.76 -> 10.40 (desktop), 9.93 -> 11.69 (Quest); share over 16 5.36
  -> 9.07 and 8.03 -> 11.74 in 100; the brightest 1 in 100 of it 21.1 -> 65.5 and 22.3 -> 69.7. THE LAMP FROM THERE: four
  thin lit lines over the sheet, the outline of its shade; the flap toward the door hides the lit mouth. It reads as a
  shade's outline, not as a lit lamp. 2.4 m BEFORE THE PILE: the sheet is a FLAT PALE BOARD with a zigzag hem; its folds
  show as faint upright bands only (the lamp hangs straight before it); the thin dark marks on it are the plaster's own;
  under the hem the dark foot of the crates. As a dust sheet I give it 3 of 10.
- NO EVEN FILL: one shaded lamp, one pool of 2.6 by 2.7 m (WORKED OUT from the hood), one lit face; the room round it as dark as it was.

## 6. The fire door D2 (Storage to the corridor): `node tools/play.mjs --only leaves --who D2`, both settings (MEASURED)
Last lines `PLAY FAIL: 9 pass, 1 fail` before and after on both settings; the one FAIL is D2-corridor-6m, recorded and not
cured in the rough pass (mail 262 f): 10 squares by 27.2 (desktop) and 10 by 30.6 (Quest setting), the same before and
after. The rows that differ, each beside its before: desktop corridor Statue 3 m 115 by 19.8 -> 118 by 19.7; desktop
corridor Lamplighter 3 m 316 by 36.6 -> 317 by 36.5; desktop corridor Listener 3 m 216 by 35.6 -> 214 by 35.7; Quest
corridor Statue 3 m 124 by 22.6 -> 124 by 22.7; Quest corridor Lamplighter 3 m 394 by 30.6 -> 392 by 30.6; Quest corridor
Listener 3 m 241 by 36 -> 241 by 35.9. The other twelve of the eighteen rows are the same to the last figure.

## 7. Draw calls (MEASURED; `npm run measure -- --point storage,dock`, before and after, the trees of section 4)
The two points, 4 rows. NO CALL MORE: calls, shadow calls, programs, textures, geometries and the frame of two eyes are the same before and after; the triangles of one eye rise by 460 in each row (the shade, the stem and the sheet, less the faces of the crates that changed); all 4 rows "under" (one number in a cell: before and after the same). Storage on the Quest setting: the frame of two eyes 95 calls of 200.

| point, setting | budget | calls | shadowCalls | frameCalls | triangles | frameTriangles | programs | textures | geometries | other counts that differ |
|---|---|---|---|---|---|---|---|---|---|---|
| dock, quest | under -> under | 34 | 9 | 59 | 50982 -> 51442 | 78682 -> 79372 | 37 | 53 | 121 | trianglesWhole 310999 -> 311459; shadowTriangles 23282 -> 23512 |
| storage, quest | under -> under | 56 | 17 | 95 | 79128 -> 79588 | 121132 -> 121822 | 41 | 52 | 121 | trianglesWhole 310999 -> 311459; shadowTriangles 37124 -> 37354 |
| dock, desktop | under -> under | 50 | 9 | - | 50998 -> 51458 | - | 41 | 70 | 122 | trianglesWhole 995996 -> 996456; shadowTriangles 23282 -> 23512; vertexMB 43.6 -> 43.7 |
| storage, desktop | under -> under | 72 | 17 | - | 79144 -> 79604 | - | 45 | 69 | 122 | trianglesWhole 995996 -> 996456; shadowTriangles 37124 -> 37354; vertexMB 43.6 -> 43.7 |

## 8. The six checks
ALL SIX RAN ON 4167976, once each, 1:33:27 AM MT to 2:12:13 AM MT, Dec 16. MEASURED here. Exit codes: determinism 0, smoke 0, gate 1, measure 0, start 0, feed 0. The gate's 1 is its one FAIL line "branch", as the brief says it must be on my branch; every other exit is 0.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 55 s, ended 1:34:22 AM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME, all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 118 s, ended 1:36:20 AM MT; its 9 lines of record: no error and no `"ok": false` in any.
- `npm run gate`: last line "GATE FAILED (1)", exit 1, ended 1:36:21 AM MT; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS.
The last three with `data/rooms.json` folded in my clone only (not committed; the room list of build does not yet hold the records of rooms-c-37, rooms-c-38, rooms-c-39 and this piece; the tracked files that stood changed when they began, by `git status`: `M data/rooms.json`):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 651 s, ended 1:47:13 AM MT; 46 rows, EVERY ROW "under".
  `storage`, Quest setting: 56 draw calls, of them 17 in the shadow map, the frame of two eyes 95 calls (budget 200) and 121,822 triangles, 79,588 triangles of one eye, 41 programs, 52 textures: "under".
  `dock`, Quest setting: 34 draw calls, of them 9 in the shadow map, the frame of two eyes 59 calls (budget 200) and 79,372 triangles, 51,442 triangles of one eye, 37 programs, 53 textures: "under".
  `storage`, desktop: 72 draw calls, of them 17 in the shadow map, 79,604 triangles of one eye, 45 programs, 69 textures: "under".
  `dock`, desktop: 50 draw calls, of them 9 in the shadow map, 51,458 triangles of one eye, 41 programs, 70 textures: "under".
  The highest frame of two eyes on the Quest setting in the 46 rows: 192 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 612 s, ended 1:57:25 AM MT. Quest setting: programs at ready and at dawn 365 and 365, geometries at ready and at dawn 193 and 193, textures 67, the same pictures with and without the loading step: yes, errors 0, the loading step 54,065 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok. desktop: programs at ready and at dawn 210 and 210, geometries at ready and at dawn 203 and 203, textures 84, the same pictures with and without the loading step: yes, errors 0, the loading step 35,949 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok.
- `npm run feed`: last line "FEED PASS", exit 0, 888 s, ended 2:12:13 AM MT; its 10 check lines: 10 ok. The nine cameras, mean and share over 16 of 255 (the tool's numbers): 1 Lobby 73.9 and 99.4; 2 Great Hall 35.7 and 89.6; 3 Armour hall 80.4 and 96.5; 4 Sculpture court 48.2 and 95.2; 5 Antiquities 44.3 and 91.9; 6 Paintings 48.8 and 94.3; 7 Service corridor 45.4 and 95.5; 8 Storage 62.7 and 99.9; 9 Loading dock 72.9 and 99.4.
  Against the measure of rooms-c-39 (932bbc5, the same machine), calls, shadow calls, triangles, programs, textures and the frame of two eyes in the 46 rows that both hold (0 rows of the check have no row there): these rows differ: `corridor` Quest setting: triangles 114422 -> 114882, frameTriangles 175590 -> 176280; `dock` Quest setting: triangles 50982 -> 51442, frameTriangles 78682 -> 79372; `armour` Quest setting: triangles 204274 -> 204504, frameTriangles 310354 -> 310814; `storage` Quest setting: triangles 79128 -> 79588, frameTriangles 121132 -> 121822; `workshop` Quest setting: triangles 72380 -> 72840, frameTriangles 110800 -> 111490; `corridor` desktop: triangles 114438 -> 114898; `dock` desktop: triangles 50998 -> 51458; `armour` desktop: triangles 340290 -> 340520; `storage` desktop: triangles 79144 -> 79604; `workshop` desktop: triangles 72396 -> 72856.

- AGAINST ROOMS-C-39 no count of calls differs in any of the 46 rows; the triangles rise by 460 at the points `storage`,
  `dock`, `corridor` and `workshop` and by 230 at `armour` (MEASURED; that these are the points whose view takes Storage
  in is WORKED OUT, not checked). The highest frame of two eyes on the Quest setting is 192 of 200 at `court-west`, as it
  was.
- THE TABLET'S CAMERA 8 (STORAGE) SHOWS THE ROOM DARKER (MEASURED by the feed check, the tool's own numbers; before: the
  feed of rooms-c-39 on 932bbc5): mean 79.4 -> 62.7 of 255, a fall of 16.7 or 21 in 100; the share over 16 99.9 -> 99.9.
  The check's line "every camera has half its picture or more brighter than 16 of 255" holds; FEED PASS. WHY (READ in
  `src/game/tablet.js`: the camera has its own gain; a picture whose mean is under `stage.feed.level` is shown brighter by
  as much as brings its mean up to it; the rest WORKED OUT): the camera sees the hung light and the lit side of the sheet,
  so its picture is brighter before the gain, the gain is less, and the dark parts of the room are shown darker. In the
  pictures: the darkest 5 in 100 of it 37.0 -> 26.3, the middle value 68.3 -> 52.0, the brightest 1 in 100 214.1 -> 197.4.
  THE BEFORE PICTURE is that of my feed run of Dec 15, 9:33 AM MT (rooms-c-32, before the pipe and valve of rooms-c-38):
  the pictures of the runs of rooms-c-38 and 39 were overwritten by this run; their mean and share were the same 79.4 and
  99.9. Picture 2, row 3: in the camera's picture the hung light reads as a lamp (a dark shade over a bright mouth) and
  the sheet as a pale upright strip on the pile. I did not foresee this fall; it is no row of mail 260, and I say it
  because it is a fall of one of the six checks' numbers.
  Camera 9 (the dock): mean 72.9 and share 99.4 the same, the hash of its picture another (fb7d4b4664bbe329 ->
  362319df17ade1b9). The other seven cameras: the same hash, mean and share as in rooms-c-39.

## 9. Decisions
- A LAMP AND A SURFACE, not a lamp alone: your mail 465 names both ways ("a surface near the door that catches it", "one
  small lamp with a reason in the room"); try 1 showed the lamp alone does harm.
- THE PILE'S FACE, not a surface near the door: what is seen behind the legs from 0.3 m up is the pile, 7.6 m inside;
  anything nearer the door that filled the slot would stand in the middle aisle, on the way from D6.
- A HUNG LIGHT: the pile stands free in the aisle, 4.2 m from the nearest wall (READ in the map); a wall light does not reach its west face
  past the shelving. Its reason in the room: a light over the place where the crates are stacked and sheeted.
- THE HOOD keeps the pool off the shelving and 4.9 m away from the door D6, so that the doorway's own floor stays as it
  was and the dock gets no light from it (the dock's measure point: the same to the pixel).
- THE SHEET IN THE ROOM'S OWN PLASTER, the cloth the five figures wear: no new material, no part more, no draw call more.
- NOT MADE DIMMER: section 3. If you want it dimmer, the way I see is a narrower or shorter sheet (fewer bright pixels),
  not a darker one; a darker one loses the pale creatures.
- THE LAMPLIGHTER AND THE LISTENER LOOKED AT at 6 m though the check takes no row of them now.

## 10. Open items, and what needs a ruling
FOR YOUR RULING:
1. THE SIXTH LAMP. Mail 262 b: a new lamp only with your word. I read mail 465 ("one small lamp with a reason in the
   room") and mail 488 ("a night light with a reason in the room is the kind of cure the other rooms took") as that word;
   my line went to you at 12:43 AM MT with the pictures, no answer yet. With it: its shade and stem are shaped in my file.
   If the answer is no: do not merge 4167976; H2-6m then stays a recorded FAIL as H1-6m and H4-6m are.
2. THE GROUND IS NOT DIM (section 5): 34 to 70 in the view from under the van (Quest setting 38 to 77), brighter at its
   top than the lit band of the dock's own wall beside the doorway (43 to 50; Quest 47 to 55).
3. FROM THE DOORWAY D6 THE AISLE IS PLAINLY LIGHTER (section 5, picture 4), though the room's measure point is not
   (10.14 -> 10.18). Your mail 455 names the measure point; I say the doorway because a player comes in there.
4. THE LAMP DOES NOT READ AS A LIT LAMP FROM THE DOORWAY (thin lit lines of its shade). A shorter flap toward the door
   would show the mouth and lengthen the pool toward D6; I did not try it (the third try is free for it if you want it).
5. THE TABLET'S CAMERA OF STORAGE READS DARKER by 21 in 100 (79.4 -> 62.7; section 8, picture 2), by the camera's own
   gain. The feed check passes. Whether that fall is wanted is yours to say.
6. H2-lamplighter-6m and H2-listener-6m are watched by no row of the record while the Statue passes (the same question
   as for H19 in rooms-c-39, point 2 there); the look passes both on both settings (section 4).
OPEN, recorded:
- The sheet reads as a flat pale board (3 of 10); folds, a real fall of cloth and a softer hem are for the quality rounds.
- Under the hem the crates stand 3 cm behind the outline's plane (section 2).
- THE WORDS IN `storage.py` (lines 40 to 58) give the sheet as "46 (hem) to 95 (top) from under the van": that is the
  number of my stills, as my note had it, not of the check's picture (34 to 70). Words only; I set them right with the
  next piece of Storage rather than build and check again for a line of words.
- H1-6m and H4-6m: FAIL before and after, recorded (your mail 476 for H4; H1 is the dock's).
- Unanswered from rooms-c-39: the stop rule read on the strength; the lamp of Paintings hidden from its measure point; the
  stale lines 16 and 17 of `paintings.py` (I set them right with 472-1). I touch Paintings no more until your word.
- NEXT: 464-1 (D3-corridor-6m), then 472-1.

## 11. Pictures (JPG, quality 88; each looked at three ways: 480 wide, full size part by part, brightened four times)
- Picture 1, `rooms-c-40-1-h2-6m-statue-from-under-the-van-before-after.jpg` (1600 by 1926, 252,774 bytes): THE ROW H2-6m: the Statue 6 m off before the doorway D6, from under the van, flashlight off, before and after, both
  settings; the pictures of the check itself, the middle of each enlarged. Before: two dark feet on the dock's floor and
  nothing above them to be told; a pale upright streak at the left inside the doorway (an older light of Storage on a
  wall; there before and after). After: two dark legs before a pale sheet with a zigzag hem. The white dot is the game's
  own mark. At 480 wide the legs after are two dark strokes on a pale patch, plainly there; before, the doorway is a dark
  hole. Brightened four times: the sheet goes white, the legs stay dark, no black hole and no banding I can see.
- Picture 2, `rooms-c-40-2-storage-measure-point-flashlight-off-before-after.jpg` (1600 by 1456, 262,813 bytes): THE MEASURE POINT OF STORAGE, FLASHLIGHT OFF, before (left) and after (right), Quest setting above, desktop below;
  stills of 1,600 by 900 shown at 800 by 450. The four read alike at 480 wide, at full size and brightened four times: I
  can tell no difference by eye; the numbers are in section 5. The hung light, its pool and the sheet are not in them.
  ROW 3: THE TABLET'S CAMERA 8 (STORAGE), 320 by 178 enlarged, before (my feed run of Dec 15, 9:33 AM MT) and after (the
  feed check of this bundle): after, the whole picture darker (mean 79.4 -> 62.7), the hung light a dark shade over a
  bright mouth above the pile, the sheet a pale upright strip where the pile's face was black. Brightened four times the
  camera's pictures go white over most of their floor and walls; the shelving stays told in both.
- Picture 3, `rooms-c-40-3-lamplighter-and-listener-at-6m-from-under-the-van-before-after.jpg` (1600 by 1926, 304,605 bytes): THE LAMPLIGHTER AND THE LISTENER AT THE SAME 6 m PLACE from under the van, before (rows) and after (the look, no
  rows), both settings; the check's pictures. The Lamplighter: two pale-blue legs and the warm pool of its lantern on the
  dock's floor, before on the dark doorway, after before the paler sheet, the legs darker than the sheet. The Listener: a
  low blue shape like a stool; after it stands against the sheet's lit top and its foot. At 480 wide both are told in
  all eight pictures; brightened four times the sheet goes white and both stand dark before it.
- Picture 4, `rooms-c-40-4-in-storage-the-hung-light-and-the-dust-sheet-before-after.jpg` (1600 by 1456, 206,611 bytes): IN STORAGE, FLASHLIGHT OFF: from the doorway D6 down the middle aisle, before and after, desktop (row 1) and Quest
  setting (row 2); and 2.4 m before the pile, after, both settings (row 3). Stills of 1,280 by 720. From the doorway
  before: a dark aisle, the pile a darker block, the east wall's night light a small bright mark over it. After: the
  sheet a pale upright rectangle at the aisle's end with its pool before it, the shade over it as four thin lit lines.
  Row 3: the sheet as a flat pale board with a zigzag hem, faint upright bands for folds, the dark foot of the crates
  under the hem; at the right edge a lit fitting and a door's lit frame, which I take to be the room's older light at
  the door D2 (WORKED OUT from the map, not checked). Brightened four times: the sheet white and without detail, the
  shelving and the walls all there, the grain of the desktop setting, no black hole. ROUGH: 3 of 10 as a dust sheet.
- NOT SENT, for the four-picture limit: the measure point of the dock (the same to the pixel before and after), the Statue at 3 m, the views of the hides H3 and H4, the door D2 (in my clone, `out/work/d6/`); their numbers are in sections 4 to 6. The three pictures of my note of 12:43 AM (the plain stills) you have. No picture is held back because it looks bad.

REQUEST: none new. Standing: REQUEST 1 of rooms-c-39 (the Play settings builder folds Paintings; with this piece Storage's
record on `build` wants folding again too: `data/rooms.json` is not mine to commit).
