# play-53 from the Play settings builder: the count of things drawn through what stands in front, and the cure of the leaf glass

Dec 14, 4:50 PM MT (clock read with `TZ=America/Boise date` when this was written). Answers RULING 2 of mail 231 and
rulings A, C and E of mail 258. HIGH.

## What is sent

`play-53.bundle`, 21,299 bytes, sha256 `d11851a429658eb08956d7b8666cb35bdef72e57ed96ff3af687c2042ac5b2e6`, made with `git bundle create out/work/bundles/play-53.bundle
origin/build..team/play` over build `e9e1af7`. **It stands on tip `c05435e`.** It holds:

| commit | what |
|---|---|
| `97a33ce` | `measure --through`: the count of the pixels where a seen thing is drawn through what stands in front of it (RULING 2 of mail 231; recorded, no gate). `tools/measure.mjs`, `src/world/visible.js`, `src/core/pipeline.js` |
| `4ea5d94` | merge of my side branch p52 into team/play |
| `835b0e9`, `265c3b0`, `4d4d23d` | merges of build 88e4839, 4764ec9, 110605b |
| `1de3ce2` | `--through` opens one page at a time when `--jobs` is not given; its words in the head of the tool |
| `5c3106a` | THE CURE OF RULING A, a commit of its own: the glass of the leaves is always drawn after the rooms' panes. One line in `src/world/copies.js` (`renderOrder` 2.001 where it was 2) |
| `fbd2ceb` | merge of build e9e1af7 (night-37, rooms-c-28b, check-88, check-89, creatures-07 and -08, the records) |
| `c05435e` | the records of this bundle: `out/measure-start.json` (made on `fbd2ceb`) and `out/measure-through.json` (made on `4d4d23d`, before the cure and before the merge; it says its commit) |

Game files of mine that change against build: `src/core/pipeline.js`, `src/world/visible.js`, `src/world/copies.js`;
and the tool `tools/measure.mjs`. No built file changes: bytes of built files 0. Nothing over 50 MB; no cache or
intermediate committed. `data/props.json`, `data/rooms.json` and `pipeline/blender/room.py` are not touched by this
bundle (no fold in it, by ruling E; the folds come with play-54, by mail 273).

## Ruling A: the cure, before and after

THE PICTURE WITH THE JOINS STAYED THE SAME BYTE FOR BYTE. MEASURED: the game's picture as it draws it (with the joins)
from each of the 23 standing points on both settings, 640 by 360, flashlight on, taken on `4d4d23d` before the cure
and on `5c3106a` after it (the same tree but for the one line): `46 pictures: 46 the same byte for byte, 0 differ`.
What changed is the picture WITHOUT the joins (the single panes), which now is the picture with them.

`--same` on the two rows concerned, on one base (before: `265c3b0` Quest, `4d4d23d` desktop, the same game files;
after: `5c3106a`), 1280 by 720:

| row | before the cure | after the cure |
|---|---|---|
| Quest line-galleries | with the joins against without: 879 bytes differ, largest 4 of 255 | 0 bytes: the same byte for byte |
| desktop line-galleries | 576 bytes differ | 0 bytes: the same byte for byte |
| Quest hall-arch | 9 bytes in 3 pixels, drawn through a wall, passed | the same: 9 bytes in 3 pixels, passed |
| desktop hall-arch | 11 bytes in 5 pixels: 4 through a wall, 1 "neither"; the row FAILS | the same: 11 bytes in 5 pixels; the row FAILS |

What the cure costs (STATED in the commit): where a leaf's glass stands behind a pane of a case or behind the court's
glass and lies under it in the picture, the two are blended in this fixed order and no longer from the far one to
the near one; at the one place found that is 4 of 255 at the most (MEASURED, the 879 bytes above); other places
were not looked at. What is left to luck after it: the panes of two rooms that lie over each other in a picture are
sorted by distance as single meshes and are one mesh, in one fixed order, when joined; no row of `--same` shows
that today.

## desktop hall-arch: failed on build `110605b`, passes on the merge with `e9e1af7` (no ruling needed)

Said because my low notes of 3:48 PM and 4:19 PM named it as a failing row. All MEASURED:

| tree | desktop hall-arch | `--same --tier desktop` |
|---|---|---|
| play-52 (11:35 AM) | passed | exit 0 |
| `4d4d23d` (build `110605b` merged, before the cure), in full | 11 bytes in 5 pixels: 4 drawn through a wall, 1 with no left-out thing on any line of sight ("neither") | exit 1, this row and line-galleries |
| build `110605b` itself, side tree, 4:01 PM MT, the one row | the same 11 bytes in 5 pixels | exit 1 |
| `5c3106a` (the cure, before the merge), two rows | the same 11 bytes in 5 pixels | exit 1, this row alone |
| `fbd2ceb` (merge of build `e9e1af7`), in full | 9 bytes in 3 pixels, all 3 drawn through a wall (0.30 m behind the corridor's and the hall's plaster), 0 "neither": passed by RULING 1 | exit 0 |

So the failing row was on build and not from the cure or from `--through`, and it is gone with build `e9e1af7`: the
desktop row is now the same 3 pixels as the Quest row (Storage and the workshop behind the join where the wall
between them meets the corridor's south wall, seen through D11). What on `e9e1af7` moved it is UNKNOWN: between
`110605b` and `e9e1af7` no room model changed (READ from `git diff --stat`: under `public/`, `data/`, `src/` and
`config/` only `config/rules.json`, `data/props.json`, `data/rooms/corridor.json`, three new props,
`src/game/game.js` and `src/game/things.js`); the row has one unit more left out at this point (21 for 20) and 216
triangles more in the whole (106,984 for 106,768). Whether that new thing stands on the two pixels is not looked at.
The two pixels and the "neither" pixel may come back with a later build; the row is one to watch, and I ask no ruling.

## Build moved twice while the checks ran: what play-53 does not hold

play-53 stands on build `e9e1af7`, merged at 4:00 PM MT, and every check below was run on that merge. Build went
to `b00602e` (xr-34, check-91, rec168) and then to `ccd12a1` (chain174: night-38, check-93, rooms-b-36,
rooms-c-28c) while they ran; I saw it at 4:31 PM and 4:49 PM MT. Those two are NOT in play-53: a merge of
`ccd12a1` changes game files (Antiquities and the Great Hall built again, `src/game`, `src/xr`), so by your rule
every check runs again, another 50 minutes, and build would move again under it. The plainest reading I took:
play-53 goes as checked, and the merge of `ccd12a1` is the first commit of play-54 (`541981b`, no conflict,
MEASURED), where every check runs on it. The bundle was made against `origin/build` = `ccd12a1` and names
`e9e1af7` and `110605b` as what it needs. If you would rather not take a bundle that stands one chain behind,
play-54 holds all of play-53 and can be taken in its place.

## Pictures (attached, 1,600 wide, JPG quality 88, each looked at in full)

1. `line-galleries-quest-after-the-cure.jpg`: the game's picture from the standing point line-galleries on the
   Quest setting, flashlight on, after the cure (640 by 360, each pixel drawn 2.5 times as large). It is the same
   byte for byte as the picture before the cure, so there is no second picture to set beside it. What I see: the
   Armour hall with the cannon in front, the lit stand-in block and figure in the middle, two cold lamps and two
   green frames of the night on the right, glass cases left and right. Nothing in it looks changed, and by the
   bytes nothing is.
2. `line-galleries-part-before-the-cure-eight-times-larger.jpg`: where the two pictures of `--same` differed
   BEFORE the cure, Quest, 1280 by 720, the part x 164 to 228, y 407 to 452, each pixel drawn eight times as large
   (the sheet is then brought from 1,576 to 1,600 wide). Left: the single panes. Middle: the joined panes. Right:
   the middle one with every pixel that differs painted red (424 pixels, 879 bytes, the largest difference 4 of
   255; the brightest of these pixels is 60 of 255). The red is a mark of this picture only. What I see: left and
   middle cannot be told apart by eye; the red patch lies on the glass of the case at the left edge of picture 1.
   After the cure the two pictures are the same and there is nothing to mark.

## What `--through` is, and what it does not see (STATED, from the tool's own text; the control MEASURED)

`node tools/measure.mjs --through`: for each standing point of `config/measure.json` (23) and each setting, after
the first sight, flashlight on, the air, the glow and the fringe off: every unit that the table of what is seen
names from there (a room, a placed prop or cast) is left out once; the pixels that change, and that are not the
unit's own or next to them, are asked: lines of sight through the pixel, every 1/8 of a pixel. Where the unit is
met only behind another thing on every such line, the pixel counts as drawn through what stands in front. A
recorded figure and no gate (ruling 2 of mail 231): exit 0 always; written to `out/measure-through.json`.

The control (MEASURED on 265c3b0, same game files): Quest hall-arch with `--force room:workshop` (a room the
table rightly leaves out, made one of the seen) gives 2 pixels drawn through, `--force room:storage` 1 pixel. So
the count answers when a far room is drawn behind a wall.

What it does not see:
- a leak thinner than the 1/8 of a pixel between two lines of sight is counted as drawn through (a hairline
  between two pieces of wall: the lines miss the gap, the drawing does not). That is what most rows below are.
- a leak that covers no sample of any pixel from the standing point is not drawn there and so not counted: the
  count is of these 23 views, not of the building.
- pieces of the same unit drawn through each other are not counted (the unit is left out whole).
- glass is passed by the lines of sight; a thing behind a pane is seen, not drawn through.
- `--cap 300`: at most 300 pixels of one unit are asked at a point; the rest are said as not asked (0 in this run).
- a unit's loose night things are left out with it.
- one page at a time (with three at once the opening of a page ran out of its 30 s twice; why is UNKNOWN).

## The rows as found, and what was looked at (ruling C)

NOTHING BRIGHT AND NO STAND-IN is drawn through a wall or a shut door in any of the 46 rows (MEASURED for the three
largest, lobby, court-west and workshop, by the picture with the unit and without it; the other rows are 1 to 17
pixels of a far room behind plaster and were not looked at one by one; their brightness is UNKNOWN).

- lobby, 95 pixels (both settings): one column, 1 to 3 pixels wide, x 852 to 869, y 262 to 408 of 720: the Sculpture
  court's wall, trim, floor and ceiling behind the lobby's plaster, 0.3 to 0.6 m behind it. By the pixel and the
  distance (19.35 m) it is the lobby's south-west corner, near x 20.15, z 30.2 (COMPUTED). Dark behind dark: the
  brightest of these pixels is 32 of 255, and the largest change when the court is left out is 8 of 255.
- court-west, 64 (both settings): 62 are the lobby in one column (x 635 to 643, y 268 to 329), behind the court's
  wall and trim. Left out one thing at a time, it is the lobby's plaster alone (`lobby_plaster`), 0.36 m behind the
  court's wall face: the far face of the same wall, seen where the court's east wall is met by the lobby's north
  wall (the view's aim is x 20, z 35). Brightest 36 of 255, largest change 6 of 255. Not a leaf of a fire door (none
  stands in the lobby). It looks to be a join of the same kind as the one of ruling B; the wall's shape there was
  NOT looked at (no build).
- workshop, 21 (Quest) and 22 (desktop): 20 are the workshop's own steel cupboard 3 cm behind the green frame that
  the night draws round it (`night things: boxes`), one column 2 pixels wide down the frame's edge; brightest 75 of
  255, largest change 13. Both stand in the workshop in plain view: nothing is seen through a wall. Why the lines
  of sight do not meet the cupboard beside the frame's edge is UNKNOWN.
- court-se 9, court-arch 2 or 3: the Armour hall behind the court's wall: the hairline of ruling B (open item).
- hall-air 7 (Quest) and 17 (desktop), line-galleries 5, line-north 1, corridor 2 or 3, paintings 2 or 1, storage 1:
  a far room behind the plaster of a rough room, 0.002 to 7.5 m behind. Not looked at.
- desktop court-se has 1 pixel that differs with the unit on no line of sight at all ("neither"). Not looked at.

All of these are hairlines that show dark behind dark, for the quality rounds by ruling C. Most are joins in the
plaster of the rough rooms (lobby, hall, corridor, paintings, workshop), which are the room builders' shapes.

## The checks, on `fbd2ceb` (the game files of the tip; the tip adds the two records only)

All software drawing (ANGLE, SwiftShader); the times are this machine's and say nothing about a Quest 3 or a
gaming PC. Run 4:00 PM to 4:48 PM MT, one at a time.

| check | last line | exit |
|---|---|---|
| `node pipeline/rooms.mjs --check` | `data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs` (no fold in play-53, ruling E) | 1 |
| `npm run measure -- --start --size 640x360` | `PASS`. Quest programs 369 at ready, 369 at dawn (361 before the merge of `e9e1af7`; the 8 more came with build), geometries 164 / 164, textures 58 / 58, pictures `5f83ec2b6291c80e`, `15599ae5862c2bb4` (the same as before the merge and before the cure); desktop 214 / 214, 173 / 173, 75 / 75, pictures `6ec9141b11daf390`, `6210dd1c48158bac` (the same); the night ended, the mirror ok, 0 errors on both | 0 |
| `node tools/measure.mjs --same --tier quest` | `23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (9 bytes: quest hall-arch), 0 differ otherwise` | 0 |
| `node tools/measure.mjs --same --tier desktop` | `23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (9 bytes: desktop hall-arch), 0 differ otherwise` | 0 |
| `npm run determinism -- --samples 2` | `DETERMINISM PASS` | 0 |
| `npm run smoke` | `SMOKE PASS` | 0 |
| `node tools/measure.mjs --probe --tier quest` | `PASS`; `BUDGET  a frame for two eyes: triangles 501,769 of 1,300,000 under   draw calls 185 of 200 under` | 0 |
| `node tools/measure.mjs --probe --tier quest --copies all --things night` | `PASS`; `BUDGET  a frame for two eyes: triangles 501,769 of 1,300,000 under   draw calls 185 of 200 under` | 0 |
| `node tools/measure.mjs --probe --tier desktop` | `PASS`; `BUDGET  triangles 846,908 of 2,000,000 under   draw calls 120 of 1,000 under` | 0 |
| `npm run gate` | `GATE FAILED (1)`: five lines PASS (approved pictures 23 of 23 hashes match, file sizes 2418 tracked files none over 50 MB, no keys, free disk, configs), one FAIL, `branch  on team/play` | 1 |
| `node tools/measure.mjs --through` (on `4d4d23d`, 2:17 PM to 3:10 PM MT; not run again on the merge: 53 minutes) | `46 rows: 429 pixels drawn through what stands in front (...); 1 pixels differ with the unit on no line of sight; 0 not asked` | 0 |

The slip named in my note of 4:19 PM: a side-tree run overlapped the `--start` check for 40 seconds; it ended PASS
with the same pictures; its loading times in the record (Quest 56 s for the loading step) may be longer for it.

The five Film hashes, on `fbd2ceb`: `8d2d679286eddc0c`, `8cd2bfe6ba7f0bf6`, `81d21b5a14ed4a24`, `db2257d64ee3976e`,
`4ca2247e431a0520`: the same five as before every change of this bundle, three runs each (MEASURED, frames 0, 45,
123, 240, 359). No file of the Film setting is touched.

The tracked files under `out/` that a run rewrites are put back with `git checkout`; `out/measure-start.json` and
`out/measure-through.json` are committed as the records (`c05435e`).

## What I do not know

- `--through` after the cure and on the merges of `e9e1af7` and `ccd12a1`: not run (53 minutes). The record is of
  `4d4d23d`. With Antiquities and the Great Hall built again its rows for those rooms are out of date.
- What on build `e9e1af7` took the two extra pixels of desktop hall-arch away (above).
- The brightness of the rows not looked at one by one (1 to 17 pixels each).
- Whether any of these hairlines shows in a headset or on a graphics card: all of this is software drawing at
  1280 by 720, one eye.
- What the fixed order of the leaf glass costs at places other than line-galleries: not looked at.

## Where the other mails stand

- play-54 is running since 4:49 PM MT on `541981b` (the merge of build `ccd12a1`): the one program a surface of
  request 3b, then the fold of every record on build (mail 273, 3). A dry fold on the merge (taken back at once)
  changes six entries: antiq, armour, corridor, dock, hall, storage. Armour is rooms-b-35's glass cases, on build
  and not yet folded; I fold it with the rest by mail 273 unless you say otherwise. The mail will say the exit code
  of the rooms check. Near 6:10 PM MT (COMPUTED, not a promise).
- Then, as accepted in mail 273: play-55 (R303 a and b: the torch and the broken shapes; drafted in a side tree),
  play-56 (R311's count, R310, R315), the R312 trial; R311's cure, the J1 fold, R302 and J9 on your word.
- R314: `data/light.json` is left alone.

## Open items, mine

1. Ruling B: the gap in the court wall (x 10.0, z 30.15), court-se 9 and court-arch 2 or 3 pixels: open, no change
   to `room.py` before your word.
2. A second join of the same look at x 20, z 35 (the court's east wall against the lobby's north wall), 62 pixels
   from court-west: the wall's shape not looked at.
3. The lobby's south-west corner (95 pixels from the lobby point) and the other rough-room joins: the room
   builders' shapes; for the quality rounds by ruling C.
4. Why the lines of sight miss the workshop's cupboard beside the night's green frame: UNKNOWN.
5. Older items stand as in play-52.

## NEEDS A RULING

Nothing blocks. One thing to say no to if you wish: play-53 stands on build `e9e1af7` and not on `ccd12a1` (above).
