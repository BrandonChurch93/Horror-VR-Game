# rooms-c-39: the Paintings gallery, the row H19-6m cured by moving the room's hung night light (your mails 455-4 and 476; room builder C to the lead), 11:25 PM MT, Dec 15, 2026

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Paintings gallery is
rough (at most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine. READ means
read in a file; WORKED OUT means reckoned from numbers that are READ or MEASURED.

THE FIRST THINGS:
- THE ROW H19-6m PASSES ON BOTH SETTINGS (MEASURED, the check's own tool, run, not edited): desktop 7 squares by 24.4, FAIL
  -> 153 by 22.5, PASS; Quest setting 7 by 27.4, FAIL -> 155 by 25, PASS. Wanted: 12 squares by 16 or more. The last line of
  hidesee for H19 and H20 goes from `PLAY FAIL: 9 pass, 1 fail` to `PLAY PASS: 8 pass, 0 fail` on both settings (the two
  rows fewer: the next point).
- TWO ROWS ARE NO ROWS AFTER, BY THE CHECK'S OWN RULE: `tools/play-hidestood.mjs` takes the Lamplighter and the Listener at
  6 m only where the Statue fails at 6 m. H19-lamplighter-6m and H19-listener-6m passed before and are not taken now. I ran
  the same check with `--at 6@0 --three` as a look in their stead: both are made out by its measure (section 4, picture 3).
- ONE LAMP MOVED, NONE ADDED, NONE TAKEN AWAY, NO STRENGTH CHANGED: the hung night light of the room, the one over the
  aisle the alcove looks down, hangs 3.3 m farther north (47.2, 3.4 up, z 36.8 -> z 33.5). The line went to you first (my
  low note of 9:18 PM MT, Dec 15, which named z 32.0 to 34.0). The flap on its shade's south side is shortened to a lip
  (0.40 m -> 0.145 m under the light), not left off as the note held possible: without it the straight light fell 0.65 m
  into the alcove (WORKED OUT; section 2).
- FOR YOUR RULING, BECAUSE I READ THE STOP RULE OF MAIL 260 ON THE SQUARES: no row of Paintings falls by a quarter in its
  SQUARES, and none stands under 24 squares after a fall. But the STRENGTH (the mean of the squares that differ) falls by
  more than a quarter in these, while their squares rise; each is over the bar of 16:
  H19-lamplighter-3m: desktop 100 by 49.9 -> 270 by 28.3; Quest setting 105 by 46.8 -> 310 by 28.
  H19-lamplighter-6m (before a row, after the look): desktop 24 by 39.5 -> 79 by 24.7 (Quest setting 31 by 32.1 -> 81 by
  26.2, under a quarter).
  H19-listener-6m (before a row, after the look): desktop 17 by 40.4 -> 28 by 22.1 (Quest setting 28 by 31.6 -> 30 by 23.8,
  a fall of 24.7 in 100).
  The count takes in more and weaker squares now (the dark body before the lit floor); the squares at 16 or more rise in
  every one of these rows (section 4). THE LISTENER AT 6 m GAINS LEAST: 16 -> 19 squares at 16 or more on the desktop, its
  strongest twelve weaker by a third (48.5 -> 30.1): a pale small shape before the lit foot of the wall now, where it
  stood before a dark wall. If you read the rule on the strength too, this is the line that rule wants, and the piece
  waits for your word; I go on with 465-1 meanwhile and touch Paintings no more.
- THE VIEW FROM THE ALCOVE AS LEFT FALLS, under a quarter, no stop: desktop 15.73 -> 14.00 in 100 over 16 of 255, Quest
  setting 17.12 -> 14.66 (5 wanted; twice the bar is 10). Turned round to the alcove's back wall 0.01 before and after.
- THE ROOM IS NOT LIGHTER FROM ITS MEASURE POINT, flashlight off (picture 1): mean desktop 11.774 -> 11.658, Quest setting
  13.733 -> 13.564; share over 16 of 255 desktop 15.65 -> 14.80 in 100, Quest setting 12.23 -> 11.04. The brightest 1 in
  100 of the picture rises a little: desktop 47.94 -> 48.74, Quest setting 63.30 -> 65.02.
- A FLAW I SEE AND DO NOT CURE (picture 1): from the measure point the moved lamp hangs right behind the top edge of the
  middle partition; of its lit mouth 2 to 3 bright pixels show (before: a bright bar of about 12 by 3 pixels at 1,600
  wide), its shade and stem a dark shape. From there it does not read as a lit lamp; from the alcove it does (picture 2).
- THE ROW OF THE LATCH OF J8 (a FAIL row, your mail 472-1) IS NOT WORSE: 1 of 186 pixels before (READ in `out/play.json` of
  `build` 507d42a) and after (MEASURED), the same numbers to the digit on both settings (section 6).
- H20 (the confessional): its three rows and its view as left move by 3 squares and 0.20 in 100 at most (section 4).
- DRAW CALLS: none more. `paintings`, Quest setting: the frame of two eyes 139 calls before and after (budget 200); the
  highest of the check on the tip: 192 of 200, at `court-west`, every one of its 46 rows "under" (section 8).
- THE FEED: camera 6, Paintings, is darker than in the feed of rooms-c-38: mean 55.8 -> 48.8 of 255, share over 16 of 255
  94.8 -> 94.3 in 100 (the tool's numbers); `FEED PASS`, 10 of 10 lines ok; the other cameras as they were (section 8).
- BUILT TWICE, THE SAME BYTES (R220): the room's three files. No prop changes.
- H4-6m, H5-6m, H6-6m: recorded, not cured in the rough pass (your mail 476); their numbers on 1862ba2 are in my note of
  9:18 PM MT and again in section 9.

## 1. What is sent
- Bundle `rooms-c-39.bundle`: 2,871,306 bytes, sha256 f06901b0827dc2d383c0e0340a7ec6cbf0ce4339a9257e6278d9c208bdb38f8b; `git bundle verify` says it is okay; it holds `origin/build..team/rooms-c` (`build` at 507d42a), tip 932bbc5; the 5 commits it needs (854d039, c154e95, 8e52e6b, 52b4663, 507d42a) are all on `build` (MEASURED: `git merge-base --is-ancestor`).
- Commits not on `build` (fetched 11:24 PM MT, Dec 15: `build` stands at 507d42a, as at my last merge; nothing to merge):
  `35add17` (on c154e95 and 854d039): Merge origin/build (854d039) into team/rooms-c before rooms-c-37
  `da57606` (on 35add17): Workshop: the control box of the fault J3 and its reset and dial, two loose parts the fix moves
  `6e89ccb` (on da57606 and 8e52e6b): Merge origin/build (8e52e6b) into team/rooms-c before rooms-c-37
  `d967013` (on 6e89ccb and 52b4663): Merge origin/build (52b4663) into team/rooms-c before rooms-c-38
  `84fee09` (on d967013): Storage: the valve of the fault J4 on the water pipe and its wheel, a loose part the fix moves
  `1862ba2` (on 84fee09 and 507d42a): Merge origin/build (507d42a) into team/rooms-c before rooms-c-38
  `932bbc5` (on 1862ba2): Paintings: the hung night light moves 3.3 m north for the row H19-6m
  NEW IN THIS BUNDLE IS THE LAST ONE, 932bbc5, the work (5 files), on 1862ba2, the tip of rooms-c-38, which is my merge of
  `build` 507d42a. `build` has not moved since: there was nothing to merge before this bundle (MEASURED: `git merge-base
  HEAD origin/build` is `origin/build`). The commits before it are rooms-c-37 and rooms-c-38 as you have them, in the
  bundle because they are not on `build` yet; nothing new in them. The trailer stands once in 932bbc5.
- The change of 932bbc5 (MEASURED by `git show --numstat`: these 5 files and no other):
  `pipeline/blender/rooms/paintings.py` (blob a7f4d402, before b41f9dc1): `HUNG` z 36.8 -> 33.5; `FLAP` 0.40 -> 0.145; the
  words over `HUNG` and in `hung_light`. 14 lines in, 6 out.
  `data/rooms/paintings.json`: the place of the lamp, the bytes and hashes of the three files; written by the build. 8
  lines in, 8 out.
  `public/rooms/paintings.glb`, `paintings_light.exr`, `paintings_air.exr`: built again.
- BUILT FILES (MEASURED; `blender --background --factory-startup --python pipeline/blender/room.py -- --room paintings
  --bake 512 --bake-samples 64`; Blender 4.5.3 LTS; `room.py` blob 06fe7808, R192, the same blob on `build` 507d42a). Built
  twice: 151.2 s and 150.5 s; the record after the second build the same as after the first:

| file | bytes | sha256, first 16 | second build | before (on 1862ba2) |
|---|---|---|---|---|
| public/rooms/paintings.glb | 382,316 | 1d1b4e8bfe161b5e | the same bytes | 382,316, 5fd2aacb3496a08a |
| public/rooms/paintings_light.exr | 929,777 | ac7133aa7edb1680 | the same bytes | 939,765, ff1d82e09e83d07d |
| public/rooms/paintings_air.exr | 43,959 | d5682392b56e3170 | the same bytes | 44,040, aab55aacab3368e7 |

  The three files in the tip 932bbc5 have these bytes and hashes, and those of 1862ba2 the ones of the last column (MEASURED now by `git show`).
  The props of the room (`window_leaf`, `window_latch`) and `data/props.json` do not change (MEASURED: built with the room,
  `git status` shows none of them changed).
- NOT IN THE BUNDLE, by the brief: `data/rooms.json` (folded in my clone only for the checks that need it), `out/`.

## 2. What held the row, and what is changed
- WHAT HELD IT (MEASURED in my note of 9:18 PM MT; the reason WORKED OUT): the Statue's body is dark and takes its light
  from the room's air. At the 6 m place (47.6, 33.3) it stood before the north wall, which no lamp reached: on the
  desktop the body read 4.3 to 6.1 from the shoulders to the feet and what was behind it 8.1 to 13.9. A dark body on a dark
  wall; the 7 squares that counted were its pale head alone.
- THE CURE: A LIT GROUND BEHIND A DARK BODY, by a lamp the room already has. The hung night light (a `night` lamp under a
  painted metal shade on a stem from the ceiling, over the aisle the alcove looks up, between the first partition to the
  west and the west end of the middle partition) stood at z 36.8, 2.0 m before the alcove's front and 6.8 m from the
  north wall. It hangs at z 33.5 now: 5.3 m from the alcove's front, 3.5 m from the north wall, 0.2 m to the alcove's
  side of the 6 m place (47.6, 33.3) and 0.4 m west of it: nearly over the place. Same x (47.2), same height (3.4 m),
  same shade (`SHADE` unchanged), same strength (the strength is `config/showcase.json`'s, not mine, not touched).
- WHERE ITS LIGHT FALLS (WORKED OUT from the shade: the mouth 0.21 m out and 0.12 m under the light, the light 3.4 m up):
  on the floor to 5.95 m out from each edge of the shade where nothing stands in the way, so the north wall, 3.5 m off,
  is lit from the floor up to 1.40 m and dark above; the east face of the first partition, 1.55 m off, up to 2.51 m. The
  Statue's legs and hips stand before the lit floor and the lit foot of the north wall; its chest and shoulders stand
  before the dark of the wall above the band, as before; its pale head counts as before.
- THE FLAP. On the south side the shade carries a flap that hangs straight down from the mouth, so that the lamp's straight
  light ends on the floor before the alcove's front and does not shine on its back wall behind a drawn curtain. At 2.0 m it
  had to hang 0.40 m under the light. At 5.3 m the shade's own edge alone would let the light reach 5.95 m, 0.65 m into the
  alcove, on its floor. So a lip stays: 0.145 m under the light, 2.5 cm under the mouth; the straight light ends 4.92 m
  south of the lamp, 0.38 m before the alcove's front (all WORKED OUT; MEASURED is the row of the view turned round to the
  alcove's back wall: 0.01 in 100 before and after, on both settings).
- NOT CHANGED: the other two lamps of the room (the yard light outside the window of J8; the night light on the east wall
  by the confessional), every wall, every picture frame, the partitions, the window, the latch, the alcove.
- I shaped no noise maker, switch plate, lamp fitting or camera body. The shade and its stem are a piece of the room, as
  they were.

## 3. The three tries (MEASURED; the place of the lamp along the aisle, x 47.2 and 3.4 m up in each)
| try | z of the lamp | flap | H19-6m, desktop | H19-6m, Quest setting | H19 as left, desktop | H19 as left, Quest setting | taken |
|---|---|---|---|---|---|---|---|
| before | 36.8 | 0.40 | 7 by 24.4, FAIL | 7 by 27.4, FAIL | 15.73 | 17.12 | |
| 1 | 32.0 | none | 217 by 44.9, PASS | 218 by 49.4, PASS | 9.53 | 10.37 | no |
| 2 | 34.0 | 0.16 | 109 by 19, PASS | not run | 14.53 | not run | no |
| 3 | 33.5 | 0.145 | 153 by 22.5, PASS | 155 by 25, PASS | 14.00 | 14.66 | yes |

- TRY 1 cured the row with the most squares, and I did not take it: the stop rule of mail 260 (c) tripped three times. The
  view as left fell by more than a quarter (desktop 15.73 -> 9.53, under twice its bar; Quest setting 17.12 -> 10.37), and
  H19-listener-3m fell by more than a quarter on the Quest setting (171 by 31.2 -> 120 by 40.8; desktop 142 by 31.9 -> 107
  by 40.8, just under a quarter). I changed the place and sent no line, since the try was not kept; its numbers are here.
- TRY 2 passed the row at 109 squares by 19, a strength 3 over the bar: too near the bar for a row that is to hold with
  squares to spare. Run on the desktop alone, as a look on the way to try 3.
- TRY 3 is sent: every row that passed before passes, the view as left falls by 11 in 100 (desktop) and 14 in 100 (Quest
  setting) of its before, H19-listener-3m rises on both settings.
- The three tries of mail 262 (c) are used. What is left open after them is in section 9.

## 4. The rows of the hides of the room, before and after (mail 262, d)
Before: the tip 1862ba2 (build 507d42a with rooms-c-37 and rooms-c-38), my fold. After: the same tree with the five files
of 932bbc5, my fold. `npm run play -- --only hides|hidesee --who H19,H20 --shots`, on the desktop and with `--tier quest`;
the tool run, not edited. Before 8:28 to 8:52 PM MT, after 10:06 to 10:26 PM MT, Dec 15.

### hidesee: a creature stood in the view from inside the spot, flashlight off (squares by strength, the check's word; MEASURED)

| row | before | after |
|---|---|---|
| desktop H19, 6 m | 7 by 24.4, FAIL | 153 by 22.5, PASS |
| desktop H19, 3 m | 155 by 21.9, PASS | 498 by 26.8, PASS |
| desktop H19-lamplighter, 6 m | 24 by 39.5, PASS | NO ROW |
| desktop H19-lamplighter, 3 m | 100 by 49.9, PASS | 270 by 28.3, PASS |
| desktop H19-listener, 6 m | 17 by 40.4, PASS | NO ROW |
| desktop H19-listener, 3 m | 142 by 31.9, PASS | 156 by 29, PASS |
| desktop H20, 3 m | 35 by 21, PASS | 35 by 21, PASS |
| desktop H20-lamplighter, 3 m | 149 by 49.9, PASS | 148 by 50.2, PASS |
| desktop H20-listener, 3 m | 177 by 39.9, PASS | 174 by 40.3, PASS |
| desktop last line | `PLAY FAIL: 9 pass, 1 fail` | `PLAY PASS: 8 pass, 0 fail` |
| quest H19, 6 m | 7 by 27.4, FAIL | 155 by 25, PASS |
| quest H19, 3 m | 168 by 24.2, PASS | 501 by 28.4, PASS |
| quest H19-lamplighter, 6 m | 31 by 32.1, PASS | NO ROW |
| quest H19-lamplighter, 3 m | 105 by 46.8, PASS | 310 by 28, PASS |
| quest H19-listener, 6 m | 28 by 31.6, PASS | NO ROW |
| quest H19-listener, 3 m | 171 by 31.2, PASS | 180 by 29.3, PASS |
| quest H20, 3 m | 39 by 24.5, PASS | 39 by 24.5, PASS |
| quest H20-lamplighter, 3 m | 174 by 44.9, PASS | 173 by 45.1, PASS |
| quest H20-listener, 3 m | 200 by 42.1, PASS | 198 by 42.3, PASS |
| quest last line | `PLAY FAIL: 9 pass, 1 fail` | `PLAY PASS: 8 pass, 0 fail` |

### hides: the view from inside the spot as left / turned round (share over 16 of 255, grain averaged away, in 100; MEASURED)

| row | before | after |
|---|---|---|
| desktop H19 | 15.73 / 0.01 PASS | 14.00 / 0.01 PASS |
| desktop H20 | 12.81 / 0.01 PASS | 13.01 / 0.01 PASS |
| desktop last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |
| quest H19 | 17.12 / 0.01 PASS | 14.66 / 0.01 PASS |
| quest H20 | 19.22 / 0.01 PASS | 19.35 / 0.01 PASS |
| quest last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |

My own reckoning of the stop rule on these tables (`out/work/jx/cmp.py`, not committed) names four rows to look at, the four that are NO ROW after, and no other.

- THE TWO ROWS THAT ARE NO ROWS AFTER (READ in `tools/play-hidestood.mjs`: the other two creatures are stood at 6 m where
  the Statue fails there). A LOOK IN THEIR STEAD (MEASURED; `npm run play -- --only hidesee --who H19 --at 6@0 --three
  --shots`, both settings; last lines `PLAY PASS: 4 pass, 0 fail` on both; these are not rows of the record):

| at 6 m from H19 | desktop, before (a row) | desktop, after (the look) | Quest setting, before (a row) | Quest setting, after (the look) |
|---|---|---|---|---|
| the Statue | 7 by 24.4, FAIL | 153 by 22.5, PASS | 7 by 27.4, FAIL | 155 by 25, PASS |
| the Lamplighter | 24 by 39.5, PASS | 79 by 24.7, PASS | 31 by 32.1, PASS | 81 by 26.2, PASS |
| the Listener | 17 by 40.4, PASS | 28 by 22.1, PASS | 28 by 31.6, PASS | 30 by 23.8, PASS |

- THE STRENGTH BESIDE THE SQUARES (MEASURED; the check's own second numbers: the squares that differ by 16 or more, and
  the mean of the strongest twelve):

| row | setting | squares by strength | squares at 16 or more | the strongest twelve |
|---|---|---|---|---|
| H19-6m (Statue) | desktop | 7 by 24.4 -> 153 by 22.5 | 6 -> 124 | 17.7 -> 36.2 |
| H19-6m (Statue) | Quest | 7 by 27.4 -> 155 by 25 | 6 -> 142 | 20 -> 40.5 |
| H19-3m (Statue) | desktop | 155 by 21.9 -> 498 by 26.8 | 127 -> 434 | 34.3 -> 116 |
| H19-3m (Statue) | Quest | 168 by 24.2 -> 501 by 28.4 | 139 -> 447 | 39.3 -> 99.7 |
| H19-lamplighter-3m | desktop | 100 by 49.9 -> 270 by 28.3 | 67 -> 191 | 160.7 -> 147.7 |
| H19-lamplighter-3m | Quest | 105 by 46.8 -> 310 by 28 | 74 -> 240 | 161.1 -> 147.2 |
| H19-listener-3m | desktop | 142 by 31.9 -> 156 by 29 | 104 -> 119 | 63.6 -> 58.3 |
| H19-listener-3m | Quest | 171 by 31.2 -> 180 by 29.3 | 121 -> 138 | 67.9 -> 62 |
| H19-lamplighter-6m (after: the look) | desktop | 24 by 39.5 -> 79 by 24.7 | 16 -> 68 | 64.2 -> 48.3 |
| H19-lamplighter-6m (after: the look) | Quest | 31 by 32.1 -> 81 by 26.2 | 19 -> 77 | 59.2 -> 44.8 |
| H19-listener-6m (after: the look) | desktop | 17 by 40.4 -> 28 by 22.1 | 16 -> 19 | 48.5 -> 30.1 |
| H19-listener-6m (after: the look) | Quest | 28 by 31.6 -> 30 by 23.8 | 17 -> 23 | 52.7 -> 33 |

  WHAT THE TABLE SAYS: where the squares rise and the strength falls, more squares count and the new ones are weaker (a
  dark body before the lit floor differs less than a lantern or a pale head before the dark). The strongest
  twelve FALL for the pale parts: the Lamplighter's lantern and the Listener's pale head stand before a lit ground now and
  differ less from it; most for the Listener at 6 m (by 38 and 37 in 100).
- THE STOP RULE (mails 260, 319, 322), read on the squares and on the share of the view as left: no row from PASS to FAIL;
  no FAIL row worse; no PASS row down by more than a quarter; none under twice its bar after a fall. Read on the strength:
  the lines under "FOR YOUR RULING" above.

## 5. The room stays dark (mail 262, d): the measure point, and what I see
- THE MEASURE POINT (picture 1; MEASURED: `npm run still -- --take spot --eye 59.5,1.62,39.5 --aim 49.1,1.5,30.1 --tier
  <setting> --torch 0 --w 1600 --h 900`, before on 1862ba2, after with the five files of 932bbc5; my fold both times):

| setting | mean | share over 16, in 100 | darkest 5 in 100 | brightest 1 in 100 | pixels at 0,0,0 | pixels differing by more than 2 (up, down) | calls | triangles |
|---|---|---|---|---|---|---|---|---|
| quest | 13.733 -> 13.564 | 12.23 -> 11.04 | 5.73 -> 5.73 | 63.30 -> 65.02 | 0 -> 0 | 62922 (18560, 44362) | 129 -> 129 | 390028 -> 390028 |
| desktop | 11.774 -> 11.658 | 15.65 -> 14.80 | 4.08 -> 4.08 | 47.94 -> 48.74 | 0 -> 0 | 59384 (17932, 41452) | 145 -> 145 | 971546 -> 971546 |

  The picture is darker in the mean and in the share over 16 on both settings; more pixels fall than rise (by more than
  2 of 255: 41,452 down and 17,932 up on the desktop, 44,362 down and 18,560 up on the Quest setting, of 1,440,000). The
  brightest 1 in 100 rises by 0.80 (desktop) and 1.72 (Quest setting). No pixel at 0, 0, 0 before or after.
- WHAT I SEE FROM THE MEASURE POINT (picture 1): the room reads as before, dark, the frames on the partitions as dim
  shapes, the window's light on the floor in front as it was. The one lit wall face far off in the middle left of the
  picture (the first partition's east face, with a frame) stands where it stood and is brighter at its top; the wedge of
  light that lay on the south face of the middle partition is gone, and a thin lit edge shows at that partition's west
  end. The lamp itself: before, it hung free before the far wall and its lit mouth showed as a short bright bar; now it
  hangs farther right, right at the top corner of the middle partition: the sight line to the light (3.4 m up) passes
  about 6 cm over that partition's top, the line to the middle of the shade's mouth (3.28 m up) meets the partition
  about 4 cm under its top (WORKED OUT from the eye, the lamp and the partition, 3.0 m tall). 2 to 3 bright pixels show,
  with the shade and the stem a dark shape over them. That is the flaw named above. I did not move the lamp again for
  it: its place is set by the rows, and the three tries are used.
- WHAT I SEE FROM THE ALCOVE (pictures 2 to 4): before, a dim lit wall to the left with two frames, a dark aisle, the
  north wall dark, a wedge of light on the partition to the right; the Statue at 6 m a pale dot of a head. After, the
  lamp hangs in the picture as a lamp: a dark shade on its stem with a bright mouth, top middle. Under it the floor is
  lit in a pool, and the north wall in a band at its foot whose upper edge runs level across the wall, at about the
  height of the Statue's hips as seen from the alcove. The Statue at 6 m: two dark legs and the hips before the lit
  floor and the lit band, the lower arms a little paler beside the hips, the chest and shoulders dark on the dark wall
  above the band and still hard to tell, the head pale. At 3 m its whole body stands dark before the pool and the band.
  THE LEVEL EDGE OF THE BAND on the north wall is the shade's edge; it reads as the light of a shaded lamp, and it is a
  line across the wall that a finished room would soften. The partition to the right of the aisle (the middle one) is
  dark now, with a thin lit edge at its west end, which faces the lamp. The partition to the left is lit higher up.
- THE MEAN OF THE VIEW FROM THE ALCOVE FALLS (MEASURED in the pictures of the row "as left", 960 by 540): desktop 8.86 ->
  8.15, Quest setting 9.82 -> 8.82. The lamp is 3.3 m farther from the alcove and no longer lights the partition to the
  right.
- NO EVEN FILL: one lamp, shaded, the same strength, with a pool and a dark room round it.

## 6. The window of J8: the rows of its buttons (a FAIL row must not get worse)
`npm run play -- --only buttons --who J8 --shots`, both settings, after, on the tree of 932bbc5 with my fold (MEASURED,
10:31 to 10:46 PM MT). Before: READ in `out/play.json` of `build` 507d42a (between that record and my run lie rooms-c-37
and rooms-c-38, which are other rooms, and this piece; I did not run the before myself, the latch's rows after being
the record's to the digit).

| row | desktop, before (READ) | desktop, after (MEASURED) | Quest setting, before (READ) | Quest setting, after (MEASURED) |
|---|---|---|---|---|
| J8-latch-dark-1m | 1 of 186 pixels by 32.3, FAIL | 1 of 186 by 32.3, FAIL | 1 of 186 by 26.6, FAIL | 1 of 186 by 26.6, FAIL |
| J8-latch-lit-1m | 179 of 186 by 35.6, PASS | 179 of 186 by 35.6, PASS | 182 of 186 by 39.3, PASS | 182 of 186 by 39.3, PASS |
| J8-leaf-dark-1m | 20,392 of 30,982 by 86.4, PASS | 20,389 of 30,992 by 86.4, PASS | 20,715 of 30,660 by 99.3, PASS | 20,708 of 30,654 by 99.3, PASS |
| J8-leaf-lit-1m | 23,471 of 30,982 by 82.8, PASS | 23,468 of 30,992 by 82.8, PASS | 23,742 of 30,660 by 96.3, PASS | 23,741 of 30,654 by 96.3, PASS |

Last lines after: `PLAY FAIL: 3 pass, 1 fail` on both settings (the one fail: J8-latch-dark-1m, yours of mail 472-1, not
cured here). The latch in the dark after: it 18.1, behind it 14.9 (desktop); it 10.5, behind it 7.1 (Quest setting).

## 7. Draw calls (MEASURED; `npm run measure -- --point paintings,antiq,line-galleries,line-court`, before and after, the trees of section 4)
The four points from which the room or its doors are seen, 8 rows each. EVERY COUNT THE SAME BEFORE AND AFTER (calls, shadow calls, triangles, programs, textures, geometries, the frame of two eyes), all 8 rows "under" (one number in a cell: before and after the same):

| point, setting | budget | calls | shadowCalls | frameCalls | triangles | frameTriangles | programs | textures | geometries | other counts that differ |
|---|---|---|---|---|---|---|---|---|---|---|
| antiq, quest | under -> under | 49 | 14 | 84 | 81914 | 125140 | 39 | 54 | 127 |  |
| paintings, quest | under -> under | 76 | 13 | 139 | 148724 | 233202 | 44 | 61 | 135 |  |
| line-galleries, quest | under -> under | 82 | 16 | 148 | 196923 | 314138 | 51 | 59 | 136 |  |
| line-court, quest | under -> under | 81 | 16 | 146 | 184562 | 302006 | 46 | 59 | 134 |  |
| antiq, desktop | under -> under | 65 | 14 | - | 81930 | - | 43 | 71 | 128 |  |
| paintings, desktop | under -> under | 92 | 13 | - | 216740 | - | 48 | 78 | 137 |  |
| line-galleries, desktop | under -> under | 98 | 16 | - | 463941 | - | 55 | 76 | 141 |  |
| line-court, desktop | under -> under | 97 | 16 | - | 388578 | - | 50 | 76 | 138 |  |

## 8. The six checks
ALL SIX RAN ON 932bbc5, once each, 10:46:52 PM MT to 11:24:23 PM MT, Dec 15. MEASURED here. Exit codes: determinism 0, smoke 0, gate 1, measure 0, start 0, feed 0. The gate's 1 is its one FAIL line "branch", as the brief says it must be on my branch; every other exit is 0.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 56 s, ended 10:47:48 PM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME, all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 119 s, ended 10:49:47 PM MT; its 9 lines of record: no error and no `"ok": false` in any.
- `npm run gate`: last line "GATE FAILED (1)", exit 1, ended 10:49:48 PM MT; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS.
The last three with `data/rooms.json` folded in my clone only (not committed; the room list of build does not yet hold the records of rooms-c-37, rooms-c-38 and this piece; the tracked files that stood changed when they began, by `git status`: `M data/rooms.json`):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 627 s, ended 11:00:16 PM MT; 46 rows, EVERY ROW "under".
  `paintings`, Quest setting: 76 draw calls, of them 13 in the shadow map, the frame of two eyes 139 calls (budget 200) and 233,202 triangles, 148,724 triangles of one eye, 44 programs, 61 textures: "under".
  `antiq`, Quest setting: 49 draw calls, of them 14 in the shadow map, the frame of two eyes 84 calls (budget 200) and 125,140 triangles, 81,914 triangles of one eye, 39 programs, 54 textures: "under".
  `court-west`, Quest setting: 110 draw calls, of them 28 in the shadow map, the frame of two eyes 192 calls (budget 200) and 531,893 triangles, 348,878 triangles of one eye, 49 programs, 61 textures: "under".
  `paintings`, desktop: 92 draw calls, of them 13 in the shadow map, 216,740 triangles of one eye, 48 programs, 78 textures: "under".
  `antiq`, desktop: 65 draw calls, of them 14 in the shadow map, 81,930 triangles of one eye, 43 programs, 71 textures: "under".
  `court-west`, desktop: 126 draw calls, of them 28 in the shadow map, 867,396 triangles of one eye, 53 programs, 78 textures: "under".
  The highest frame of two eyes on the Quest setting in the 46 rows: 192 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 601 s, ended 11:10:17 PM MT. Quest setting: programs at ready and at dawn 365 and 365, geometries at ready and at dawn 193 and 193, textures 67, the same pictures with and without the loading step: yes, errors 0, the loading step 54,098 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok. desktop: programs at ready and at dawn 210 and 210, geometries at ready and at dawn 203 and 203, textures 84, the same pictures with and without the loading step: yes, errors 0, the loading step 35,415 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok.
- `npm run feed`: last line "FEED PASS", exit 0, 846 s, ended 11:24:23 PM MT; its 10 check lines: 10 ok. The nine cameras, mean and share over 16 of 255 (the tool's numbers): 1 Lobby 73.9 and 99.4; 2 Great Hall 35.7 and 89.6; 3 Armour hall 80.4 and 96.5; 4 Sculpture court 48.2 and 95.2; 5 Antiquities 44.3 and 91.9; 6 Paintings 48.8 and 94.3; 7 Service corridor 45.4 and 95.5; 8 Storage 79.4 and 99.9; 9 Loading dock 72.9 and 99.4.
  Against the measure of rooms-c-38 on 1862ba2, calls, shadow calls, triangles, programs, textures and the frame of two eyes in the 46 rows that both hold (0 rows of the check have no row there): THE SAME IN EVERY ROW.

The feed against the feed of rooms-c-38 on 1862ba2 (MEASURED, the tool's numbers, the same machine): camera 6, Paintings,
mean 55.8 -> 48.8 of 255 and share over 16 of 255 94.8 -> 94.3 in 100, so the camera's picture of the room is darker by 7.0
in the mean; camera 1, Lobby, mean 73.8 -> 73.9; the other seven cameras the same in both numbers. Why the picture of camera
6 falls by this much I have not looked into (UNKNOWN; STATED as my guess only: the lamp stood nearer the middle of that
picture before).

## 9. Decisions
- THE LAMP THAT IS THERE, MOVED; no new lamp asked (mail 262, a and b): the hung light is the one lamp over the aisle of
  the row, and a place of it cures the row.
- ALONG THE AISLE ONLY, the same x and the same height: it stays the lamp over the aisle the alcove looks down, on its
  stem from the ceiling.
- z 33.5 AND NOT FARTHER NORTH: the nearer the lamp to the north wall, the more squares for the Statue and the less light
  for the alcove's own view (try 1). 33.5 is the place where the row has 12 times its bar in squares and 6.5 (desktop) and
  9 (Quest setting) over its bar in strength, and the view as left keeps 2.8 times its bar.
- THE FLAP KEPT AS A LIP, not left off: the alcove's back wall behind a drawn curtain stays unlit by the lamp's straight
  light.
- THE STRENGTH NOT TOUCHED: it is not mine, and a stronger lamp is a lighter room.
- THE OTHER TWO CREATURES AT 6 m LOOKED AT, though the check takes no row of them now: a cure of the Statue's row that
  lost the Listener would be no cure.
- THE BEFORE OF THE J8 ROWS READ, NOT RUN: the after is the record of `build` to the digit in the latch's rows.

## 10. Open items
- NEW, FOR YOUR RULING: the strength of H19-lamplighter-3m and, in the look, of the Lamplighter and the Listener at 6 m
  falls by more than a quarter while the squares rise ("THE FIRST THINGS").
- NEW: from the room's measure point the moved lamp hangs behind the top edge of the middle partition and does not read
  as a lit lamp from there (picture 1). Not cured.
- NEW: the Statue's chest and shoulders at 6 m from H19 are still dark on the dark wall above the lit band; its legs,
  hips and head carry the row (picture 2).
- NEW: the level upper edge of the lit band on the north wall (the shade's edge), for the quality rounds.
- NEW: the Listener at 6 m from H19 passes in the look at 28 by 22.1 (desktop) and 30 by 23.8 (Quest setting): the
  thinnest of the three there, and no row of the record watches it while the Statue passes.
- NEW, A STALE LINE OF MINE IN THE FILE SENT: `paintings.py`, lines 16 and 17, still say of the hung light "Its mouth stands
  above what the view shows". That was so at z 36.8; at z 33.5 the lamp is in the alcove's view (pictures 2 to 4). I saw it
  after the six checks had begun on 932bbc5 and did not make a commit for a comment; I set it right with 472-1, my next
  piece in this room.
- NEW: the older words in `paintings.py` (line 22: H19 "with the hung light 15.71 / 17.10", MEASURED Dec 13) are the
  record of the day the lamp was hung and stay; the numbers of today stand in the lines I added under them.
- RECORDED, NOT CURED IN THE ROUGH PASS (your mail 476; MEASURED on 1862ba2, my note of 9:18 PM MT): H4-6m (Storage)
  desktop 5 by 21.8, Quest setting 5 by 25; H5-6m (Workshop) 7 by 24.1 and 7 by 27.2; H6-6m (Staff room) 5 by 20.5 and 6
  by 21. All FAIL. The same picture as H19-6m was: the pale head alone counts, the dark body differs by 2 to 8 from a dark
  ground. WORKED OUT, not tried: the cure of H19 (a lit ground behind the 6 m place by a lamp the room has) is the kind
  that would fit them; each would be a lamp moved in its room and a line to you first.
- Carried from rooms-c-38, Storage: the two wheels in one place in the headset (REQUEST to the VR builder, sent); the
  wheel a dark ring on a dark wall with the flashlight off; no water, gauge or lettering.
- Carried from rooms-c-37, the Workshop (your mail 489): the one failing line of the VR builder's check for J3 (ruled: I
  change nothing); the reset's push not seen; the beam beside the two parts; the small bright spot at the foot of the
  gap (with a later piece of the Workshop, not alone); the two parts at 1.6 m; no display, lettering or scale.
- Carried from rooms-c-36, the Staff room: no stage of listening; two handsets in the headset (R380); the beam beside the
  phone; the handset black on dark; no cord, no dial.
- Carried, the Paintings gallery: the drinks table (your open list, unchanged); the confessional; the leaf stands and does
  not bang; the window's light on the floor baked without the east leaf; the pull and the latch black in the dark (the
  latch: your mail 472-1, the last of my list); whether the body walks through the open leaf, not tried.
- Carried: the join of the leaf's iron into its wood (your mail 455: kept in my clone, nothing of it sent).
- Carried: the Great Hall (the lens one flat white pane; the skirting's bright strip; the pale smear on camera 2; the
  Listener thin at 6 m), the Service corridor (mail 315), the Plant room (the lever black for a part of the throw; the red
  wash at the present strength).
- NEXT, in the order of your mails 476 and 489: 465-1 (Storage seen through D6 from under the van; a lamp moved gets its
  line to you first, a new lamp waits for your word), then 464-1, then 472-1.

## 11. REQUEST lines
- REQUEST 1: the Play settings builder: the fold of the Paintings gallery's record into `data/rooms.json` (`node
  pipeline/rooms.mjs`). Every row and picture of this mail was measured with my local fold. Without it the record of
  `build` holds the old place of the lamp and the old bytes and hashes of the three files (MEASURED by `git diff` of my
  fold: for Paintings these lines and no other). What the page does with a record that does not fit the files is UNKNOWN to
  me beyond this: determinism, smoke and gate ran on the clean tree, without the fold, and gave what they should. The folds of the Workshop (rooms-c-37) and of Storage (rooms-c-38) are asked in their
  mails and stand.

## 12. Pictures (JPG, quality 88; each looked at 480 pixels wide, at full size part by part, and brightened four times)
- Picture 1, `rooms-c-39-1-paintings-measure-point-flashlight-off-before-after.jpg` (1600 by 986, 150,030 bytes): THE MEASURE POINT OF THE ROOM, FLASHLIGHT OFF, before (left) and after (right), Quest setting above, desktop below;
  stills of 1,600 by 900 shown at 800 by 450. What I see: section 5. At 480 wide: four dark rooms, the lit wall face and
  the window's light on the floor in each; the lamp's bright bar seen before, not seen after. At full size: the lamp after
  as 2 to 3 bright pixels at the top corner of the middle partition; the captions whole. Brightened four times: the room's
  shapes all there, the grain of the desktop setting, no black hole, no banding I can see; the stem of the lamp shows up to
  the ceiling.
- Picture 2, `rooms-c-39-2-h19-statue-at-6m-from-inside-the-alcove-before-after.jpg` (1600 by 986, 139,457 bytes): THE ROW H19-6m: the Statue 6 m up the aisle from inside the alcove, flashlight off, before and after, Quest setting
  above, desktop below; the pictures of the check itself. Before: a pale head and no body to be told. After: the lamp, the
  lit floor and band, the legs and hips dark before them. At 480 wide the Statue after is a thin dark stroke with a pale
  dot, plainly there; before, the dot and a body that hardly parts from the wall. Brightened four times: the body before is there but hardly parts from the
  wall; after, the chest still hardly parts from the wall above the band. The black frame round each view is the
  alcove's opening as the game draws the view from inside a hide; "E: get out" is the game's line.
- Picture 3, `rooms-c-39-3-h19-lamplighter-and-listener-at-6m-before-after.jpg` (1600 by 1926, 263,665 bytes): THE LAMPLIGHTER AND THE LISTENER AT THE SAME 6 m PLACE, before (rows) and after (the look, no rows), both settings.
  The Lamplighter: its lantern and the warm pool it throws on the floor before and after; after, its body stands before
  the lit band. The Listener: a small pale shape low on the floor; before on a dark ground, after before the lit foot of
  the wall, where it parts less from what is behind it (section 4). At 480 wide the Listener is a few pale pixels in each of
  its four pictures; brightened four times it is plain in all four.
- Picture 4, `rooms-c-39-4-h19-statue-at-3m-and-the-view-as-left-before-after.jpg` (1600 by 1926, 258,520 bytes): THE STATUE AT 3 m (the row H19-3m) AND THE VIEW AS LEFT (the row of the hide), before and after, both settings. At 3 m
  after, the whole body stands dark before the pool and the band; a small bright mark at its left shoulder is the lamp's
  mouth behind it. The view as left: the wall to the left lit from farther up the aisle, the wedge of light on the right
  partition gone, the lamp, its pool and the band new. Brightened four times: nothing clipped, the grain of the desktop
  setting, the north wall dark above the band.
- NOT SENT, for the four-picture limit: the pictures of the rows of H20 and of the buttons of J8 (they are in my clone, `out/work/h19/`); the numbers are in sections 4 and 6. No picture is held back because it looks bad.
