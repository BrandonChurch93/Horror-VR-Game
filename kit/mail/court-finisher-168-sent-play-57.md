# play-57 from the Play settings builder: R312 as a piece of its own; with it the merge of build 7fcb1d0, the fold of Plant and Antiquities (R318) and two paragraphs of the room records' README (R321, R322)

Dec 14, 9:51 PM MT (clock read with `TZ=America/Boise date` when this was written). Answers mail 294 (R312, its four
points), mail 297 and point 7 of mail 302 (R318), point 6 of mail 302 (R321, R322). Mails 302 and 311 are read. HIGH.

## What is sent

`play-57.bundle`, 8,284 bytes, sha256 `f6f1e83d832ea0c0fa60e788cd239583886dc98c0117755709668ac3001f6f3c`, made with
`git bundle create out/work/bundles/play-57.bundle origin/build..team/play`; `git bundle verify` says it is okay.
**It stands on tip `05d7669`**, which holds build `7fcb1d0`. The trailer `Co-authored-by: Perplexity` stands exactly
once in each of its commits (MEASURED: 7 commits, each counted 1).

| commit | what |
|---|---|
| `245dbb3` | **R312**: 17 lines in `src/world/rooms.js`, `bakedLight()`: the word `centroid` on the place in the light sheet (`vLightMapUv`), in both programs of every surface with baked light |
| `f37d264` | merge of build `25a2743` (named, after `git fetch` and a look at the log) |
| `d60ca2b` | **R318**: `node pipeline/rooms.mjs`: the records of Plant and Antiquities folded into `data/rooms.json` |
| `44b385f` | **R321, R322**: `pipeline/blender/rooms/README.md`, 4 lines in, 3 out; no game file, no builder |
| `e0badf2` | merge of build `85ed0eb` (mail 311) |
| `0b4d406` | the record `out/measure-start.json` of the checks on `e0badf2` |
| `05d7669` | merge of build `7fcb1d0` (named, after `git fetch` between 9:47 and 9:50 PM MT and a look at the log: check-100 and your records rec175; it changes `kit/`, `deliver/` and `out/play.json` only, no game file) |

Bytes of built files of mine in this bundle: 0 (no model, no sheet, no texture is built or changed by me; the built
files of Plant and Antiquities come with the merge and are the room builders'). Nothing over 50 MB, no cache or
intermediate committed. Every record on build is folded: `node pipeline/rooms.mjs --check` ends with exit 0, no room
differs.

## R312, point 1: the 23 standing points with and without the lines (MEASURED on `7dc7e94` against `245dbb3`)

92 pictures before and 92 after, 1280 x 720, both settings, the flashlight off and on; every run exit 0.

| | Quest, flashlight off | desktop, off | Quest, on | desktop, on |
|---|---|---|---|---|
| pictures the same byte for byte | 0 of 23 | 0 of 23 | 0 of 23 | 0 of 23 |
| pixels that differ, of 21,196,800 | 114,826 | 68,498 | 115,994 | 68,209 |
| brighter by 6 of 255 or more | 102 | 96 | 116 | 95 |
| darker by 6 of 255 or more | 185 | 210 | 229 | 191 |

A pixel differs where any of its three colours differs. Brightness, here and below, is 0.2126 red + 0.7152 green +
0.0722 blue of the picture's bytes, 0 to 255 (`picdiff3.py`); "brighter by 6" is by that number. Most differing
pixels differ by less than 6: by that count 182,731 of the 183,324 with the flashlight off and 183,572 of the 184,203 with the flashlight on.

The largest differences are darkenings, pale and white dots going out:

- desktop workshop, x 524, y 379: 239.5 to 7.2 (flashlight off); 239.7 to 23.9 (on)
- desktop paintings, x 1170, y 166 to 168: 231.5 to 9.9, 12.7, 21.5: a white sliver of three pixels at the corner of
  a lamp's lens
- desktop rest, x 1179, y 232: colour [186, 205, 242] to [3, 5, 16]
- desktop corridor, x 650, y 346: [178, 196, 235] to [3, 5, 17]
- desktop armour (flashlight on), x 810, y 284: [230, 234, 248] to [36, 43, 66]
- Quest corridor, x 728, y 275: 73.5 to 9.7; Quest paintings, x 1170, y 166: 73.4 to 11.9; Quest rest, x 1211,
  y 229: 68.8 to 7.3

The largest brightening: desktop workshop, x 955, y 216, 19.0 to 232.7; on the Quest setting the same place, 9.9 to
71.4. It is one pixel on the edge of a lamp's white lens (picture 3, top row): the lens's corner is drawn one pixel
further; not a dot in a dark wall.

### Every pixel brighter by 6 or more: gathered, named with its place, looked at

The 198 brighter pixels with the flashlight off fall into 65 groups of
neighbours (within 3 pixels), the 211 with it on into 72. Each group was cut out, enlarged 8
times, before beside after, on six sheets; I looked at all six in full. Each group's place in the building is
named by a line of sight through its pixel (lists C and D at the end). What they are:

- edges of the lamps' fittings and lenses and of the bright patch beside them: the Armour hall's lamp by D15, the
  lamp of Antiquities, the lamps of Storage and the Workshop
- edges of the wall panels' frames in Paintings, 14.5 m off, 6 to 18 of 255
- edges of door reveals and door frames (Paintings, the corridor, the dock, the Staff room)
- edges of furniture low down (the Great Hall's wood at 15 m; two places in the Armour hall)
- far things seen from Paintings, and one in the lobby 39.8 m off (flashlight off only)
- with the flashlight on also 8 groups on the court's panelling, 6 to 7 of 255

In each of them a pixel on an edge takes the light of the face it belongs to, where before it took the light of a
place beside that face. I saw no new white dot in any group.

**One thing I name, and I correct my note of 8:15 PM MT on it: the faint upright line at the point `start`**
(picture 2). I called it new. It is not: it was there before as a faint darker line, and with the lines of R312 it
is a faint lighter one. MEASURED, column x 655, rows y 158 to 170 (one pixel wide, 13 high; on the Office's plaster
over the door to the court, 3.04 m from the eye, at about (20.15, 2.64 to 2.71, 37.40)); the line less the mean of
its five neighbours on each side:

| | before | after | change of the line itself |
|---|---|---|---|
| Quest, flashlight off | -0.8 (-1.3 to -0.5) | +6.3 (-0.6 to +9.4) | +7.1 (+0.1 to +9.9) |
| Quest, flashlight on | -6.0 (-7.5 to -4.5) | +1.5 (-7.1 to +4.4) | +7.5 (+0.3 to +10.8) |
| desktop, off (the grain is +-5) | -2.6 (-7.6 to +3.9) | +3.5 (-5.3 to +12.4) | +6.1 (0.0 to +11.2) |
| desktop, on | -7.3 (-13.3 to -1.4) | -0.7 (-10.2 to +6.3) | +6.5 (+0.7 to +10.6) |

So with the flashlight on, the line was 6 of 255 darker than the wall before and is near the wall's own value now;
with it off, it was 1 darker and is 6 lighter. It is the one group of brighter pixels that is not on a lamp, a frame
or a reveal. On the Quest setting no other pixel differs in the box x 630 to 679, y 140 to 189.

**What the thing is I have not found: UNKNOWN.** What I measured while looking for it:

- No face of any room's model but the flat plaster (two triangles, 1.4 m by 0.8 m, over the door) lies within
  10 mm of the lines of sight through five of the line's pixels (rows 158, 160, 164, 166, 170), and no point of the
  Office's model falls within 2 pixels of that column between rows 100 and 260 (MEASURED on the room files,
  `ray.py`, `proj.py`, `near.py`).
- Four pictures of the same place from the same eye, enlarged 22 times (field of view 4 degrees), flashlight off
  and on, both settings, on `e0badf2`: no upright thing stands there. Within 100 columns of the middle no column
  differs from its neighbours by more than 0.04 of 255 (Quest, off), 0.13 (Quest, on), 0.5 (desktop, off), 0.16
  (desktop, on). So it is not a thin thing with a width of its own.
- By reckoning from the table, not measured: in each of the 13 pixels about a quarter of the pixel takes no light
  from the flashlight, and takes its baked light from a place that was darker than the wall before and is lighter
  than the wall now. A face seen exactly edge on behaves so; the eye of `start` stands at z 37.4 and the line is at
  z 37.40. Which face, I do not know.

I change nothing. I go on looking and say what I find in my next mail. Whether the line may stay is yours to rule.

## R312, point 2: the checks

### On `245dbb3`, R312 alone on build 9d38107 (first chain, 7:08 to 8:59 PM MT)

| check | last line (MEASURED, from the step logs) | exit |
|---|---|---|
| `node pipeline/rooms.mjs --check` | data/rooms.json is up to date | 0 |
| `npm run determinism -- --samples 2` | DETERMINISM PASS; the five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 | 0 |
| `npm run smoke` | SMOKE PASS | 0 |
| `node tools/measure.mjs --probe --tier quest` | PASS; BUDGET  a frame for two eyes: triangles 493,619 of 1,300,000 under   draw calls 185 of 200 under BUILT   programs: 341 at the start, 341 after lap 1, 341 at the end | 0 |
| the same with `--copies all --things night` | PASS; BUDGET  a frame for two eyes: triangles 493,619 of 1,300,000 under   draw calls 185 of 200 under BUILT   programs: 346 at the start, 346 after lap 1, 346 at the end | 0 |
| `node tools/measure.mjs --start --size 640x360` | FAIL; quest: STOPPED, page.evaluate: Target crashed; desktop: ok True, same pictures True, programs at ready 198 and at dawn 198, geometries 177, textures 76, night ended True, errors 0, pictures 6f139aca7d6f74ce, aac1ed81d78b5e76, loading step 35432 ms, ready with it 48468 ms, without 8254 ms | 1 |
| `node tools/measure.mjs --same --tier quest` | 23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (6 bytes: quest hall-arch), 0 differ otherwise | 0 |
| `node tools/measure.mjs --same --tier desktop` | 23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (7 bytes: desktop hall-arch), 0 differ otherwise | 0 |
| `node tools/measure.mjs --probe --tier desktop` | PASS; BUDGET  triangles 843,032 of 2,000,000 under   draw calls 120 of 1,000 under BUILT   programs: 198 at the start, 198 after lap 1, 198 at the end | 0 |
| `npm run gate` | FAIL  branch  on team/play; GATE FAILED (1) | 1 |

**The start check's Quest row stopped ("Target crashed") and that is my doing.** Between 8:26 and 8:30 PM MT, while
it ran, I took four test pictures of the hands in a side tree, one browser page after another. The machine has
7,957 MB and no swap (MEASURED). That the crash is from memory is a reading, not a measure. The row ran again in the
second chain with nothing beside it and passes; see below.

### On `e0badf2`: everything of this bundle but the record and the last merge (second chain, 9:00 to 9:47 PM MT, no other picture taken beside it)

The two commits on top of `e0badf2` change no game file (the record; the merge of `7fcb1d0`), so the checks were
not run again on `05d7669`; `node pipeline/rooms.mjs --check` was: "data/rooms.json is up to date", exit 0.

| check | last line (MEASURED, from the step logs) | exit |
|---|---|---|
| `node pipeline/rooms.mjs --check` | data/rooms.json is up to date | 0 |
| `npm run determinism -- --samples 2` | DETERMINISM PASS; the five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 | 0 |
| `npm run smoke` | SMOKE PASS | 0 |
| `node tools/measure.mjs --probe --tier quest` | PASS; BUDGET  a frame for two eyes: triangles 493,619 of 1,300,000 under   draw calls 185 of 200 under BUILT   programs: 341 at the start, 341 after lap 1, 341 at the end | 0 |
| the same with `--copies all --things night` | PASS; BUDGET  a frame for two eyes: triangles 493,619 of 1,300,000 under   draw calls 185 of 200 under BUILT   programs: 346 at the start, 346 after lap 1, 346 at the end | 0 |
| `node tools/measure.mjs --start --size 640x360` | PASS; quest: ok True, same pictures True, programs at ready 341 and at dawn 341, geometries 168, textures 60, night ended True, errors 0, pictures aaaf4e55540bfee5, a6e7a2b664ce9a9d, loading step 53831 ms, ready with it 69751 ms, without 7447 ms; desktop: ok True, same pictures True, programs at ready 198 and at dawn 198, geometries 178, textures 77, night ended True, errors 0, pictures 6f139aca7d6f74ce, aac1ed81d78b5e76, loading step 34932 ms, ready with it 49512 ms, without 8071 ms | 0 |
| `node tools/measure.mjs --same --tier quest` | 23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (6 bytes: quest hall-arch), 0 differ otherwise | 0 |
| `node tools/measure.mjs --same --tier desktop` | 23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (7 bytes: desktop hall-arch), 0 differ otherwise | 0 |
| `node tools/measure.mjs --probe --tier desktop` | PASS; BUDGET  triangles 843,032 of 2,000,000 under   draw calls 120 of 1,000 under BUILT   programs: 198 at the start, 198 after lap 1, 198 at the end | 0 |
| `npm run gate` | FAIL  branch  on team/play; GATE FAILED (1) | 1 |

Against the first chain: the probe is the same (185 calls, 493,619 triangles, programs 341 and 346); the start
check counts one geometry and one texture more on both settings (Quest 168 and 60 where the first chain had 167 and
59 at ready, before it stopped; desktop 178 and 77 where the first chain had 177 and 76). By reading, that is the breaker lever the fold
brings; I did not measure it apart. The desktop's two start pictures are the same as in the first chain.

The sameness check as a measure: it compares, on one and the same tree, what is behind walls left out against
everything drawn, and the parts joined against apart. The lines of R312 are in both pictures of each pair, so the
pairs do not differ by design; the numbers are in the two rows above. **The row hall-arch passes on both settings
with R312 in, as drawn through a wall; by ruling 1 of mail 302 it is closed, cause UNKNOWN.**

## R312, point 3: the white glint of the court at D15, before and after (MEASURED, picture 1)

Eye (19.5, 1.62, 39.5), aim (1.5, 1.62, 30.5), 75 degrees, 960 x 540, flashlight off. The dot is pixel (539, 298), on
the court's stone trim 15.75 m away, at (6.82, 0.37, 30.24): 0.18 m west of the west jamb of arch D15.

| | before | after |
|---|---|---|
| Quest setting | 68.7 | 14.8 |
| desktop setting | 210.0 | 23.0 |

No pixel of that view gets brighter by 6 or more. **It is the same fault, and the lines take it away** (your mail
302, point 4, has it so).

## R312, point 4: smaller copies of the sheets (READ, not measured)

Neither sheet is read with smaller copies of itself. The light sheet: three's `EXRLoader.js`, lines 3362 to 3364,
`minFilter: LinearFilter`, `generateMipmaps: false`. The wear sheet: `src/world/wear.js`, lines 160 to 162, the
same; it is read at the same place as the light sheet (line 117), so it follows the lines. The two tiling wear
pictures do have smaller copies, but they are read by where a point stands in the room, which the lines do not
move. So no edge of a face can show new speckle from a wrongly chosen copy; and in the 92 after-pictures I saw
none: the one thing of that kind is the line at `start`, which is one unbroken line, there before and after.

## What it costs on a Quest 3: UNKNOWN

Measured in software drawing only. Draw calls and triangles do not change (185 of 200; 493,619).

## R318: the fold of Plant and Antiquities

- `node pipeline/rooms.mjs` on the merge wrote `data/rooms.json`; `--check` then ends with exit 0 (it was exit 1 on
  build since 1bbcb54).
- Plant brings `own_things` with J1 and the field `move`: body `breaker_lever`, kind `turn`, axis `x`, from 100,
  to 0, grip [0, -0.2758, 0.2314]. (JSON writes 100.0 as 100; the number is the same.)
- Antiquities brings its door light over D12 at (51.5, 3.0, 13.31). By mail 273 every record on build is folded;
  it came with rooms-b-37.
- **The field `move` needs no word in a check of mine**: `pipeline/rooms.mjs` folds a record's fields as they stand,
  and nothing of mine reads `move` (READ: a search of `src/world`, `tools` and `pipeline`).
- `--room plant --props 1` with my `room.py`, on the merge, in a side tree: exit 0 and `git status` names no file:
  `public/props/breaker_lever.glb` (4,928 bytes) and `data/props.json` hold byte for byte (MEASURED). This bundle
  does not touch `data/props.json` or `room.py`.
- Whether the lever shows in the game's pictures I have not looked at: no picture of mine was taken on the merge.

## R321 and R322: the README of the room records

- R321, in the row `OWN_THINGS`: the field `move`, a list, one entry for each loose piece that moves: `body` (a
  name in the room's `LOOSE`), `kind` (`turn` in degrees or `slide` in metres, as you ruled; a pressed button is a
  slide), `axis` (the body's own x, y or z through its origin; a turn about it, right-handed; a slide along it),
  `from` (as the fault leaves it), `to` (where the hand brings it), `grip` (the point the hand takes, in the body's
  own space at `from`). "Right-handed", "as the fault leaves it" and the grip's frame are room builder C's own words
  in `plant.py`; if you rule otherwise for slides, I change the words. The builder writes `move` as given and judges
  none of it.
- R322, the paragraph on lamps: the west-wall lamp of Antiquities is now described by its own height, 4.4 m (the
  height the door light had over D14), and the text says that the door light hangs over the fire door D12 since
  Dec 14.

## The hands (R303 c): where they stand

Two commits in a side tree (`7b43849` the ASSETS line, `b1c3c80` the hands), not merged, not in this bundle. The
worn surface you asked for in mail 302 is written and not committed: two amounts at each point of the mesh
(stained at the fingertips, grimy on the palm and the hem), turned into colour with the rooms' own grime picture,
and a greyer tint. My first two tries with a colour at each point alone did not read as worn in the flashlight (the
hand looked like a shop dummy's, tan and smooth); the third way is not yet seen in a picture. It is the next piece.

## Honest notes

- The start check's Quest row on `245dbb3` alone is missing, by my doing, as said above.
- Earlier test pictures of the hands (about 8:18 to 8:26 PM MT) ran beside the two Quest probes of the first
  chain, which passed.
- Beside the second chain ran two Blender builds of the hands (9:03 to 9:04 PM MT, one thread, no picture): beside
  the smoke check and the Quest probe, which passed.
- By my notes, the first trial build of the hands (begun by 7:39 PM MT) was made before their line stood in
  `ASSETS.md`; the line was
  committed (`7b43849`) before the hands were (`b1c3c80`). Both are in the side tree, not in this bundle.
- The 23 points were not drawn again on the merge: the pictures of point 1 are R312 alone, as asked.
- The place of each group is one line of sight through the group's strongest pixel; a group that spans two
  surfaces is named by the one that line meets.

## Open, under my name

- the faint line at `start`: darker before, lighter with R312: needs your ruling
- the hands: worn surface, then the piece with its checks
- R311's cure: set aside by your ruling 2
- the older list stands as in my mail of 7:09 PM MT (the urn's lid, R235 and R239, R203, R204, R172, R199, R214,
  R243, the bust N19's broken shape, the court's seams, and the rest)

## Pictures (looked at in full)

1. `1-court-white-dot-at-arch-D15-before-after.jpg`: the court's white dot, before and after, both settings
2. `2-faint-upright-line-at-the-start-point.jpg`: the whole view, and the line enlarged 8 times
3. `3-largest-changes-enlarged.jpg`: the largest brightening and three of the dots that go out, enlarged 10 times
4. `4-brighter-pixels-groups-1-to-24-flashlight-off.jpg`: the first of the six sheets: 24 groups, before | after

## List A: the 23 points on each setting, flashlight off

- quest start 4437 pixels differ, largest 14 of 255 at x 655, y 162 ([7, 13, 27] -> [15, 23, 41]); brighter by 6 or more: 9; darker by 6 or more: 0; brightest 253.6 -> 253.6
- quest court-arch 23840 pixels differ, largest 12 of 255 at x 609, y 356 ([18, 17, 25] -> [6, 9, 16]); brighter by 6 or more: 0; darker by 6 or more: 2; brightest 120.9 -> 120.9
- quest court-nw 4943 pixels differ, largest 5 of 255 at x 15, y 523 ([22, 27, 39] -> [18, 23, 34]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 101.3 -> 101.3
- quest court-se 15331 pixels differ, largest 52 of 255 at x 729, y 397 ([61, 66, 75] -> [10, 15, 23]); brighter by 6 or more: 0; darker by 6 or more: 5; brightest 120.2 -> 120.2
- quest court-west 23048 pixels differ, largest 18 of 255 at x 685, y 381 ([23, 29, 43] -> [7, 13, 25]); brighter by 6 or more: 0; darker by 6 or more: 12; brightest 180.0 -> 180.0
- quest hall-arch 6552 pixels differ, largest 10 of 255 at x 761, y 431 ([5, 8, 18] -> [15, 17, 27]); brighter by 6 or more: 1; darker by 6 or more: 1; brightest 117.4 -> 117.4
- quest hall-corner 2538 pixels differ, largest 4 of 255 at x 695, y 434 ([15, 16, 27] -> [13, 13, 23]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 113.6 -> 113.6
- quest corridor 1773 pixels differ, largest 81 of 255 at x 728, y 275 ([62, 74, 102] -> [5, 10, 21]); brighter by 6 or more: 7; darker by 6 or more: 22; brightest 247.1 -> 247.1
- quest dock 2916 pixels differ, largest 21 of 255 at x 911, y 336 ([25, 28, 39] -> [4, 8, 18]); brighter by 6 or more: 1; darker by 6 or more: 1; brightest 251.4 -> 251.4
- quest armour 1622 pixels differ, largest 53 of 255 at x 799, y 286 ([173, 177, 181] -> [226, 230, 229]); brighter by 6 or more: 11; darker by 6 or more: 22; brightest 233.4 -> 233.4
- quest antiq 2706 pixels differ, largest 40 of 255 at x 1178, y 114 ([12, 15, 31] -> [48, 53, 71]); brighter by 6 or more: 11; darker by 6 or more: 12; brightest 252.1 -> 252.1
- quest rest 1003 pixels differ, largest 62 of 255 at x 1211, y 229 ([65, 69, 78] -> [4, 7, 20]); brighter by 6 or more: 0; darker by 6 or more: 9; brightest 253.6 -> 253.6
- quest paintings 2789 pixels differ, largest 62 of 255 at x 1170, y 166 ([67, 74, 86] -> [6, 12, 28]); brighter by 6 or more: 19; darker by 6 or more: 43; brightest 251.2 -> 251.2
- quest staff 1253 pixels differ, largest 13 of 255 at x 336, y 328 ([67, 73, 92] -> [56, 62, 79]); brighter by 6 or more: 1; darker by 6 or more: 10; brightest 250.9 -> 250.9
- quest office 2110 pixels differ, largest 1 of 255 at x 1204, y 34 ([16, 18, 31] -> [15, 18, 31]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 216.0 -> 216.0
- quest storage 1183 pixels differ, largest 43 of 255 at x 1008, y 213 ([37, 42, 56] -> [73, 79, 99]); brighter by 6 or more: 8; darker by 6 or more: 11; brightest 251.9 -> 251.9
- quest workshop 1698 pixels differ, largest 62 of 255 at x 955, y 141 ([186, 192, 192] -> [248, 254, 249]); brighter by 6 or more: 31; darker by 6 or more: 13; brightest 252.4 -> 252.6
- quest lobby 1813 pixels differ, largest 17 of 255 at x 620, y 352 ([22, 28, 42] -> [6, 12, 25]); brighter by 6 or more: 0; darker by 6 or more: 18; brightest 203.8 -> 203.8
- quest plant 377 pixels differ, largest 57 of 255 at x 1185, y 192 ([62, 71, 85] -> [6, 14, 28]); brighter by 6 or more: 0; darker by 6 or more: 1; brightest 246.3 -> 246.3
- quest hall-air 6865 pixels differ, largest 4 of 255 at x 294, y 329 ([16, 21, 30] -> [19, 23, 34]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 208.7 -> 208.7
- quest line-galleries 4099 pixels differ, largest 22 of 255 at x 1126, y 211 ([119, 129, 153] -> [101, 109, 131]); brighter by 6 or more: 3; darker by 6 or more: 3; brightest 250.1 -> 250.1
- quest line-court 774 pixels differ, largest 2 of 255 at x 359, y 459 ([13, 19, 32] -> [12, 17, 32]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 68.6 -> 68.6
- quest line-north 1156 pixels differ, largest 5 of 255 at x 626, y 308 ([11, 17, 29] -> [6, 12, 25]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 217.3 -> 217.3
- desktop start 3107 pixels differ, largest 15 of 255 at x 655, y 161 ([3, 6, 16] -> [7, 12, 31]); brighter by 6 or more: 7; darker by 6 or more: 0; brightest 254.2 -> 254.2
- desktop court-arch 12900 pixels differ, largest 8 of 255 at x 609, y 356 ([17, 18, 38] -> [9, 13, 30]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 136.5 -> 136.5
- desktop court-nw 1410 pixels differ, largest 6 of 255 at x 557, y 380 ([31, 35, 57] -> [34, 39, 63]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 87.4 -> 87.4
- desktop court-se 8045 pixels differ, largest 158 of 255 at x 729, y 397 ([151, 164, 192] -> [10, 21, 34]); brighter by 6 or more: 0; darker by 6 or more: 5; brightest 163.3 -> 126.4
- desktop court-west 12050 pixels differ, largest 17 of 255 at x 685, y 380 ([38, 47, 74] -> [21, 30, 58]); brighter by 6 or more: 0; darker by 6 or more: 6; brightest 214.4 -> 214.4
- desktop hall-arch 1972 pixels differ, largest 7 of 255 at x 529, y 429 ([27, 35, 49] -> [22, 30, 42]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 169.5 -> 169.5
- desktop hall-corner 723 pixels differ, largest 3 of 255 at x 695, y 434 ([24, 32, 49] -> [22, 29, 47]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 157.6 -> 157.6
- desktop corridor 1634 pixels differ, largest 218 of 255 at x 650, y 346 ([178, 196, 235] -> [3, 5, 17]); brighter by 6 or more: 7; darker by 6 or more: 24; brightest 249.2 -> 249.2
- desktop dock 2038 pixels differ, largest 20 of 255 at x 911, y 336 ([22, 26, 38] -> [2, 8, 21]); brighter by 6 or more: 1; darker by 6 or more: 1; brightest 253.4 -> 253.4
- desktop armour 1533 pixels differ, largest 195 of 255 at x 810, y 284 ([230, 234, 248] -> [35, 43, 66]); brighter by 6 or more: 9; darker by 6 or more: 13; brightest 254.4 -> 254.4
- desktop antiq 2508 pixels differ, largest 97 of 255 at x 1177, y 114 ([166, 176, 201] -> [69, 79, 104]); brighter by 6 or more: 13; darker by 6 or more: 25; brightest 253.9 -> 253.9
- desktop rest 1292 pixels differ, largest 226 of 255 at x 1179, y 232 ([186, 205, 242] -> [3, 5, 16]); brighter by 6 or more: 0; darker by 6 or more: 22; brightest 253.9 -> 253.9
- desktop paintings 3392 pixels differ, largest 226 of 255 at x 1170, y 166 ([220, 233, 250] -> [5, 10, 24]); brighter by 6 or more: 18; darker by 6 or more: 42; brightest 253.3 -> 254.1
- desktop staff 993 pixels differ, largest 13 of 255 at x 318, y 279 ([130, 151, 195] -> [118, 138, 183]); brighter by 6 or more: 0; darker by 6 or more: 13; brightest 253.9 -> 253.9
- desktop office 592 pixels differ, largest 1 of 255 at x 1247, y 18 ([68, 73, 91] -> [67, 73, 91]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 214.1 -> 214.1
- desktop storage 1481 pixels differ, largest 71 of 255 at x 1007, y 214 ([141, 152, 177] -> [74, 83, 106]); brighter by 6 or more: 10; darker by 6 or more: 13; brightest 254.2 -> 254.2
- desktop workshop 5044 pixels differ, largest 235 of 255 at x 524, y 379 ([231, 241, 250] -> [2, 8, 15]); brighter by 6 or more: 24; darker by 6 or more: 14; brightest 252.0 -> 252.0
- desktop lobby 1153 pixels differ, largest 17 of 255 at x 629, y 352 ([27, 34, 47] -> [10, 19, 35]); brighter by 6 or more: 1; darker by 6 or more: 18; brightest 214.1 -> 214.1
- desktop plant 756 pixels differ, largest 173 of 255 at x 1185, y 192 ([122, 142, 188] -> [3, 5, 15]); brighter by 6 or more: 0; darker by 6 or more: 5; brightest 253.4 -> 253.4
- desktop hall-air 2337 pixels differ, largest 3 of 255 at x 499, y 401 ([19, 23, 39] -> [22, 25, 41]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 211.8 -> 211.8
- desktop line-galleries 2520 pixels differ, largest 19 of 255 at x 1136, y 216 ([128, 147, 191] -> [111, 128, 172]); brighter by 6 or more: 6; darker by 6 or more: 9; brightest 254.4 -> 254.4
- desktop line-court 205 pixels differ, largest 1 of 255 at x 1117, y 226 ([1, 3, 8] -> [2, 3, 8]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 70.5 -> 70.5
- desktop line-north 813 pixels differ, largest 5 of 255 at x 626, y 308 ([5, 16, 29] -> [3, 11, 25]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 205.2 -> 205.2

## List B: the 23 points on each setting, flashlight on

- quest start 4514 pixels differ, largest 14 of 255 at x 655, y 162 ([28, 26, 33] -> [36, 36, 47]); brighter by 6 or more: 9; darker by 6 or more: 0; brightest 253.6 -> 253.6
- quest court-arch 25045 pixels differ, largest 11 of 255 at x 609, y 356 ([28, 23, 28] -> [17, 15, 18]); brighter by 6 or more: 3; darker by 6 or more: 44; brightest 128.4 -> 128.4
- quest court-nw 4125 pixels differ, largest 5 of 255 at x 15, y 523 ([22, 27, 39] -> [18, 23, 34]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 238.5 -> 238.5
- quest court-se 15749 pixels differ, largest 52 of 255 at x 729, y 397 ([76, 75, 80] -> [25, 24, 28]); brighter by 6 or more: 11; darker by 6 or more: 7; brightest 180.5 -> 180.5
- quest court-west 24205 pixels differ, largest 18 of 255 at x 685, y 381 ([25, 30, 44] -> [9, 14, 26]); brighter by 6 or more: 0; darker by 6 or more: 13; brightest 224.2 -> 224.2
- quest hall-arch 6335 pixels differ, largest 9 of 255 at x 529, y 429 ([14, 19, 27] -> [8, 11, 18]); brighter by 6 or more: 1; darker by 6 or more: 1; brightest 161.6 -> 161.6
- quest hall-corner 2514 pixels differ, largest 4 of 255 at x 695, y 434 ([32, 34, 40] -> [30, 31, 36]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 170.4 -> 170.4
- quest corridor 1675 pixels differ, largest 80 of 255 at x 728, y 275 ([79, 86, 108] -> [23, 23, 28]); brighter by 6 or more: 7; darker by 6 or more: 21; brightest 247.1 -> 247.1
- quest dock 2895 pixels differ, largest 21 of 255 at x 911, y 336 ([26, 28, 39] -> [5, 8, 18]); brighter by 6 or more: 1; darker by 6 or more: 1; brightest 251.4 -> 251.4
- quest armour 1611 pixels differ, largest 53 of 255 at x 799, y 286 ([173, 177, 181] -> [226, 230, 229]); brighter by 6 or more: 11; darker by 6 or more: 22; brightest 233.4 -> 233.4
- quest antiq 2566 pixels differ, largest 40 of 255 at x 1178, y 114 ([12, 15, 31] -> [48, 53, 71]); brighter by 6 or more: 11; darker by 6 or more: 12; brightest 252.1 -> 252.1
- quest rest 1019 pixels differ, largest 62 of 255 at x 1211, y 229 ([65, 69, 78] -> [4, 7, 20]); brighter by 6 or more: 0; darker by 6 or more: 9; brightest 253.6 -> 253.6
- quest paintings 2627 pixels differ, largest 62 of 255 at x 1170, y 166 ([67, 74, 86] -> [6, 12, 28]); brighter by 6 or more: 19; darker by 6 or more: 43; brightest 251.2 -> 251.2
- quest staff 1246 pixels differ, largest 13 of 255 at x 336, y 328 ([67, 73, 92] -> [56, 62, 79]); brighter by 6 or more: 1; darker by 6 or more: 10; brightest 250.9 -> 250.9
- quest office 2080 pixels differ, largest 1 of 255 at x 1204, y 34 ([16, 18, 31] -> [15, 18, 31]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 216.0 -> 216.0
- quest storage 1174 pixels differ, largest 43 of 255 at x 1008, y 213 ([37, 42, 56] -> [73, 79, 99]); brighter by 6 or more: 8; darker by 6 or more: 11; brightest 251.9 -> 251.9
- quest workshop 1650 pixels differ, largest 62 of 255 at x 955, y 141 ([186, 192, 192] -> [248, 254, 249]); brighter by 6 or more: 31; darker by 6 or more: 13; brightest 252.4 -> 252.6
- quest lobby 1807 pixels differ, largest 16 of 255 at x 620, y 352 ([36, 37, 46] -> [21, 22, 30]); brighter by 6 or more: 0; darker by 6 or more: 18; brightest 205.0 -> 205.0
- quest plant 378 pixels differ, largest 57 of 255 at x 1185, y 192 ([62, 71, 85] -> [6, 14, 28]); brighter by 6 or more: 0; darker by 6 or more: 1; brightest 246.3 -> 246.3
- quest hall-air 6733 pixels differ, largest 4 of 255 at x 294, y 329 ([16, 21, 30] -> [19, 23, 34]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 208.7 -> 208.7
- quest line-galleries 4151 pixels differ, largest 22 of 255 at x 1126, y 211 ([119, 129, 153] -> [101, 109, 131]); brighter by 6 or more: 3; darker by 6 or more: 3; brightest 250.1 -> 250.1
- quest line-court 774 pixels differ, largest 2 of 255 at x 359, y 459 ([13, 19, 32] -> [12, 17, 32]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 68.6 -> 68.6
- quest line-north 1121 pixels differ, largest 4 of 255 at x 687, y 371 ([87, 79, 76] -> [90, 82, 80]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 217.3 -> 217.3
- desktop start 3067 pixels differ, largest 14 of 255 at x 655, y 160 ([16, 15, 22] -> [22, 23, 36]); brighter by 6 or more: 9; darker by 6 or more: 0; brightest 254.2 -> 254.2
- desktop court-arch 13496 pixels differ, largest 6 of 255 at x 16, y 382 ([13, 20, 29] -> [8, 15, 23]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 174.3 -> 174.3
- desktop court-nw 1319 pixels differ, largest 5 of 255 at x 557, y 380 ([49, 49, 65] -> [52, 53, 70]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 238.4 -> 238.4
- desktop court-se 8160 pixels differ, largest 114 of 255 at x 729, y 397 ([180, 183, 199] -> [112, 99, 85]); brighter by 6 or more: 0; darker by 6 or more: 5; brightest 183.5 -> 179.3
- desktop court-west 12534 pixels differ, largest 10 of 255 at x 685, y 379 ([137, 126, 117] -> [132, 119, 107]); brighter by 6 or more: 0; darker by 6 or more: 3; brightest 245.0 -> 245.0
- desktop hall-arch 1669 pixels differ, largest 6 of 255 at x 529, y 429 ([51, 52, 60] -> [47, 47, 54]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 199.6 -> 199.6
- desktop hall-corner 634 pixels differ, largest 2 of 255 at x 707, y 387 ([101, 97, 102] -> [102, 98, 104]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 184.0 -> 184.0
- desktop corridor 1322 pixels differ, largest 179 of 255 at x 649, y 346 ([190, 203, 237] -> [76, 65, 58]); brighter by 6 or more: 5; darker by 6 or more: 21; brightest 249.2 -> 249.2
- desktop dock 2111 pixels differ, largest 22 of 255 at x 911, y 336 ([27, 29, 40] -> [5, 11, 22]); brighter by 6 or more: 1; darker by 6 or more: 1; brightest 253.4 -> 253.4
- desktop armour 1619 pixels differ, largest 194 of 255 at x 810, y 284 ([230, 234, 248] -> [36, 43, 66]); brighter by 6 or more: 9; darker by 6 or more: 13; brightest 254.4 -> 254.4
- desktop antiq 2471 pixels differ, largest 97 of 255 at x 1177, y 114 ([166, 176, 201] -> [69, 79, 104]); brighter by 6 or more: 13; darker by 6 or more: 24; brightest 253.9 -> 253.9
- desktop rest 1305 pixels differ, largest 226 of 255 at x 1179, y 232 ([186, 205, 242] -> [3, 5, 16]); brighter by 6 or more: 0; darker by 6 or more: 22; brightest 253.9 -> 253.9
- desktop paintings 3309 pixels differ, largest 226 of 255 at x 1170, y 166 ([220, 233, 250] -> [5, 10, 24]); brighter by 6 or more: 18; darker by 6 or more: 39; brightest 253.5 -> 254.1
- desktop staff 1006 pixels differ, largest 13 of 255 at x 318, y 279 ([130, 151, 195] -> [118, 138, 183]); brighter by 6 or more: 0; darker by 6 or more: 13; brightest 253.9 -> 253.9
- desktop office 604 pixels differ, largest 1 of 255 at x 1227, y 15 ([28, 32, 43] -> [27, 32, 43]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 214.1 -> 214.1
- desktop storage 1434 pixels differ, largest 71 of 255 at x 1007, y 214 ([141, 152, 177] -> [74, 83, 106]); brighter by 6 or more: 10; darker by 6 or more: 12; brightest 254.2 -> 254.2
- desktop workshop 4937 pixels differ, largest 225 of 255 at x 524, y 379 ([232, 241, 250] -> [23, 24, 25]); brighter by 6 or more: 24; darker by 6 or more: 14; brightest 252.0 -> 252.0
- desktop lobby 1071 pixels differ, largest 13 of 255 at x 620, y 352 ([78, 71, 67] -> [69, 61, 54]); brighter by 6 or more: 0; darker by 6 or more: 10; brightest 229.3 -> 229.3
- desktop plant 678 pixels differ, largest 173 of 255 at x 1185, y 192 ([122, 142, 188] -> [3, 5, 15]); brighter by 6 or more: 0; darker by 6 or more: 5; brightest 253.4 -> 253.4
- desktop hall-air 2199 pixels differ, largest 2 of 255 at x 281, y 201 ([10, 17, 23] -> [8, 16, 22]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 211.8 -> 211.8
- desktop line-galleries 2512 pixels differ, largest 19 of 255 at x 1136, y 216 ([128, 147, 191] -> [111, 128, 172]); brighter by 6 or more: 6; darker by 6 or more: 9; brightest 254.4 -> 254.4
- desktop line-court 193 pixels differ, largest 1 of 255 at x 643, y 299 ([18, 22, 31] -> [19, 22, 31]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 171.4 -> 171.4
- desktop line-north 559 pixels differ, largest 3 of 255 at x 626, y 308 ([105, 87, 68] -> [103, 85, 65]); brighter by 6 or more: 0; darker by 6 or more: 0; brightest 205.2 -> 205.2

## List C: the 65 groups of brighter pixels and their places, flashlight off

- 1. 9 pixels, largest 12.7 to 22.6: quest start x 655 y 162: rooms / office / office_plaster at 3.04 m, place 20.15, 2.69, 37.4
- 2. 1 pixel, largest 8.1 to 17.3: quest hall-arch x 761 y 431: rooms / hall / hall_wood at 15.11 m, place 33.75, 0.64, 14.8
- 3. 1 pixel, largest 48.7 to 62.4: quest corridor x 721 y 273: rooms / corridor / corridor_metal at 6.55 m, place 7.15, 2.78, 12.6
- 4. 6 pixels, largest 42.8 to 82.7: quest corridor x 662 y 351: rooms / corridor / corridor_plaster at 28.19 m, place 28.95, 2.07, 12.85
- 5. 1 pixel, largest 29.9 to 38.9: quest dock x 546 y 382: rooms / dock / dock_metal at 6.8 m, place 5.21, 1.25, 6
- 6. 5 pixels, largest 152.7 to 202.7: quest armour x 808 y 285: rooms / armour / armour_plaster at 17.76 m, place 8.3, 4.16, 29.7
- 7. 3 pixels, largest 176.4 to 229.1: quest armour x 799 y 286: rooms / armour / armour_plaster at 17.91 m, place 8.64, 4.16, 29.7 | also: rooms / armour / armour_metal at 17.87 m
- 8. 1 pixel, largest 38.8 to 46.8: quest armour x 842 y 381: rooms / armour / armour_wood at 13.86 m, place 5.91, 0.97, 26.67 | also: rooms / sculpture / sculpture_plinth at 23.67 m
- 9. 2 pixels, largest 20.9 to 37.9: quest armour x 764 y 390: rooms / armour / armour_plaster at 18.5 m, place 10.07, 0.37, 29.76
- 10. 7 pixels, largest 15.5 to 53.2: quest antiq x 1178 y 114: rooms / antiq / antiq_plaster at 7.85 m, place 43.3, 4.15, 21.21
- 11. 1 pixel, largest 128.9 to 140.7: quest antiq x 1173 y 130: rooms / antiq / antiq_plaster at 8.36 m, place 43.3, 4.16, 21.75
- 12. 2 pixels, largest 22.1 to 55.6: quest antiq x 1189 y 136: rooms / antiq / antiq_plaster at 8.16 m, place 43.2, 4, 21.58 | also: rooms / antiq / antiq_metal at 8.13 m
- 13. 1 pixel, largest 15.2 to 22.7: quest antiq x 1166 y 241: rooms / antiq / antiq_plaster at 11.59 m, place 43.15, 3.5, 25.22
- 14. 3 pixels, largest 68.4 to 82.7: quest paintings x 1215 y 228: rooms / paintings / paintings_plaster at 7.13 m, place 59.85, 2.83, 32.48
- 15. 1 pixel, largest 28.4 to 37.6: quest paintings x 1210 y 245: rooms / paintings / paintings_plaster at 7.75 m, place 59.85, 2.77, 31.85
- 16. 3 pixels, largest 111.7 to 161.6: quest paintings x 687 y 306: rooms / antiq / antiq_plaster at 24.29 m, place 43.3, 4.15, 21.58 | also: rooms / antiq / antiq_metal at 24.25 m
- 17. 1 pixel, largest 14.6 to 23.6: quest paintings x 448 y 374: rooms / paintings / paintings_plaster at 14.78 m, place 45.61, 1.08, 34.47
- 18. 2 pixels, largest 14.4 to 30.2: quest paintings x 412 y 375: rooms / paintings / paintings_plaster at 14.48 m, place 45.61, 1.08, 35.46
- 19. 1 pixel, largest 27.3 to 38.1: quest paintings x 420 y 375: rooms / paintings / paintings_plaster at 14.54 m, place 45.61, 1.07, 35.25
- 20. 1 pixel, largest 35.0 to 44.9: quest paintings x 430 y 375: rooms / paintings / paintings_plaster at 14.58 m, place 45.65, 1.07, 34.99
- 21. 1 pixel, largest 42.0 to 52.2: quest paintings x 439 y 375: rooms / paintings / paintings_plaster at 14.66 m, place 45.65, 1.06, 34.74
- 22. 1 pixel, largest 49.9 to 68.0: quest paintings x 392 y 376: rooms / paintings / paintings_plaster at 14.3 m, place 45.65, 1.07, 35.97
- 23. 1 pixel, largest 56.2 to 72.2: quest paintings x 402 y 376: rooms / paintings / paintings_plaster at 14.37 m, place 45.65, 1.06, 35.72
- 24. 1 pixel, largest 22.3 to 28.5: quest paintings x 512 y 378: rooms / paintings / paintings_plaster at 10.8 m, place 49.87, 1.12, 34.62
- 25. 2 pixels, largest 9.9 to 23.9: quest paintings x 270 y 380: rooms / office / office_floor at 39.49 m, place 20.14, 0, 36.83 | also: rooms / sculpture / sculpture_floor at 39.9 m; rooms / sculpture / sculpture_trim at 39.8 m
- 26. 1 pixel, largest 26.2 to 33.2: quest paintings x 302 y 384: rooms / rest / rest_plaster at 25.45 m, place 34.24, 0.37, 36.68
- 27. 1 pixel, largest 31.5 to 37.9: quest staff x 337 y 336: rooms / staff / staff_plaster at 7.52 m, place 49.8, 1.69, 4.15
- 28. 6 pixels, largest 41.9 to 79.2: quest storage x 1008 y 213: rooms / storage / storage_plaster at 4.28 m, place 12.27, 2.57, 4.77
- 29. 2 pixels, largest 116.2 to 128.2: quest storage x 1004 y 225: rooms / storage / storage_plaster at 4.69 m, place 12.27, 2.58, 5.19
- 30. 10 pixels, largest 190.7 to 252.4: quest workshop x 955 y 141: rooms / workshop / workshop_metal at 3.95 m, place 30.42, 2.98, 5.11
- 31. 10 pixels, largest 24.2 to 45.3: quest workshop x 986 y 186: rooms / workshop / workshop_plaster at 3.48 m, place 30.27, 2.55, 4.75
- 32. 5 pixels, largest 10.7 to 29.6: quest workshop x 982 y 203: rooms / workshop / workshop_metal at 5.65 m, place 30.22, 2.99, 6.88 | also: rooms / workshop / workshop_plaster at 3.94 m
- 33. 6 pixels, largest 9.9 to 71.4: quest workshop x 955 y 216: rooms / workshop / workshop_metal at 5.63 m, place 30.42, 2.9, 6.88 | also: rooms / workshop / workshop_plaster at 8.68 m
- 34. 3 pixels, largest 85.5 to 100.3: quest line-galleries x 1153 y 203: rooms / armour / armour_plaster at 11.39 m, place 8.3, 4.12, 29.7
- 35. 7 pixels, largest 7.5 to 18.7: desktop start x 655 y 165: rooms / office / office_plaster at 3.04 m, place 20.15, 2.67, 37.4
- 36. 1 pixel, largest 47.9 to 68.6: desktop corridor x 721 y 273: rooms / corridor / corridor_metal at 6.55 m, place 7.15, 2.78, 12.6
- 37. 6 pixels, largest 60.5 to 114.0: desktop corridor x 662 y 352: rooms / corridor / corridor_plaster at 28.19 m, place 28.95, 2.01, 12.85
- 38. 1 pixel, largest 31.7 to 38.0: desktop dock x 546 y 382: rooms / dock / dock_metal at 6.8 m, place 5.21, 1.25, 6
- 39. 6 pixels, largest 185.7 to 212.9: desktop armour x 808 y 285: rooms / armour / armour_plaster at 17.76 m, place 8.3, 4.16, 29.7
- 40. 1 pixel, largest 34.7 to 51.5: desktop armour x 801 y 291: rooms / armour / armour_metal at 17.97 m, place 8.61, 3.99, 29.8 | also: rooms / armour / armour_plaster at 17.97 m
- 41. 2 pixels, largest 19.5 to 35.8: desktop armour x 764 y 390: rooms / armour / armour_plaster at 18.5 m, place 10.07, 0.37, 29.76
- 42. 10 pixels, largest 130.6 to 204.6: desktop antiq x 1177 y 119: rooms / antiq / antiq_plaster at 7.94 m, place 43.3, 4.13, 21.31
- 43. 1 pixel, largest 115.8 to 128.8: desktop antiq x 1173 y 130: rooms / antiq / antiq_plaster at 8.36 m, place 43.3, 4.16, 21.75
- 44. 2 pixels, largest 10.8 to 49.7: desktop antiq x 1189 y 136: rooms / antiq / antiq_plaster at 8.16 m, place 43.2, 4, 21.58 | also: rooms / antiq / antiq_metal at 8.13 m
- 45. 3 pixels, largest 43.8 to 53.9: desktop paintings x 1215 y 229: rooms / paintings / paintings_plaster at 7.13 m, place 59.85, 2.82, 32.48
- 46. 1 pixel, largest 25.1 to 31.2: desktop paintings x 1210 y 245: rooms / paintings / paintings_plaster at 7.75 m, place 59.85, 2.77, 31.85
- 47. 3 pixels, largest 31.1 to 67.7: desktop paintings x 687 y 308: rooms / antiq / antiq_plaster at 24.4 m, place 43.22, 4.06, 21.49
- 48. 1 pixel, largest 10.5 to 19.3: desktop paintings x 448 y 374: rooms / paintings / paintings_plaster at 14.78 m, place 45.61, 1.08, 34.47
- 49. 2 pixels, largest 19.0 to 32.2: desktop paintings x 412 y 375: rooms / paintings / paintings_plaster at 14.48 m, place 45.61, 1.08, 35.46
- 50. 1 pixel, largest 26.2 to 35.2: desktop paintings x 420 y 375: rooms / paintings / paintings_plaster at 14.54 m, place 45.61, 1.07, 35.25
- 51. 1 pixel, largest 35.9 to 42.9: desktop paintings x 430 y 375: rooms / paintings / paintings_plaster at 14.58 m, place 45.65, 1.07, 34.99
- 52. 1 pixel, largest 39.1 to 46.8: desktop paintings x 439 y 375: rooms / paintings / paintings_plaster at 14.66 m, place 45.65, 1.06, 34.74
- 53. 1 pixel, largest 44.3 to 57.7: desktop paintings x 392 y 376: rooms / paintings / paintings_plaster at 14.3 m, place 45.65, 1.07, 35.97
- 54. 1 pixel, largest 53.0 to 63.9: desktop paintings x 402 y 376: rooms / paintings / paintings_plaster at 14.37 m, place 45.65, 1.06, 35.72
- 55. 2 pixels, largest 14.0 to 21.0: desktop paintings x 271 y 380: rooms / office / office_plaster at 39.39 m, place 20.24, 0, 36.79 | also: rooms / office / office_floor at 39.04 m
- 56. 1 pixel, largest 19.0 to 25.9: desktop paintings x 302 y 384: rooms / rest / rest_plaster at 25.45 m, place 34.24, 0.37, 36.68
- 57. 10 pixels, largest 59.5 to 93.6: desktop storage x 1004 y 224: rooms / storage / storage_plaster at 7.14 m, place 12.15, 3.09, 7.58
- 58. 1 pixel, largest 238.2 to 247.9: desktop workshop x 955 y 140: rooms / workshop / workshop_metal at 3.71 m, place 30.42, 2.9, 4.88
- 59. 12 pixels, largest 173.6 to 192.7: desktop workshop x 985 y 193: rooms / workshop / workshop_plaster at 3.59 m, place 30.27, 2.54, 4.86
- 60. 5 pixels, largest 8.4 to 24.7: desktop workshop x 982 y 203: rooms / workshop / workshop_metal at 5.65 m, place 30.22, 2.99, 6.88 | also: rooms / workshop / workshop_plaster at 3.94 m
- 61. 6 pixels, largest 19.0 to 232.7: desktop workshop x 955 y 216: rooms / workshop / workshop_metal at 5.63 m, place 30.42, 2.9, 6.88 | also: rooms / workshop / workshop_plaster at 8.68 m
- 62. 1 pixel, largest 24.7 to 30.7: desktop lobby x 775 y 384: rooms / sculpture / sculpture_trim at 39.8 m, place 0.21, 0.2, 36.71
- 63. 3 pixels, largest 64.3 to 74.4: desktop line-galleries x 1153 y 203: rooms / armour / armour_plaster at 11.39 m, place 8.3, 4.12, 29.7
- 64. 2 pixels, largest 177.5 to 185.6: desktop line-galleries x 1130 y 210: rooms / armour / armour_plaster at 11.63 m, place 8.65, 4.12, 29.7
- 65. 1 pixel, largest 107.1 to 116.0: desktop line-galleries x 1137 y 217: rooms / armour / armour_metal at 11.63 m, place 8.61, 3.99, 29.79 | also: rooms / armour / armour_plaster at 11.67 m

## List D: the 72 groups of brighter pixels and their places, flashlight on

- 1. 9 pixels, largest 28.2 to 39.0: quest start x 655 y 164: rooms / office / office_plaster at 3.04 m, place 20.15, 2.68, 37.4
- 2. 2 pixels, largest 36.5 to 43.4: quest court-arch x 638 y 379: rooms / sculpture / sculpture_trim at 19.36 m, place 0.17, 0.99, 36.03
- 3. 1 pixel, largest 27.9 to 33.9: quest court-arch x 645 y 382: rooms / sculpture / sculpture_trim at 19.32 m, place 0.17, 0.87, 35.74 | also: rooms / sculpture / sculpture_wall at 19.34 m
- 4. 1 pixel, largest 33.6 to 40.3: quest court-se x 672 y 330: rooms / sculpture / sculpture_trim at 18.08 m, place 3.26, 2.65, 30.16
- 5. 1 pixel, largest 36.8 to 42.8: quest court-se x 672 y 341: rooms / sculpture / sculpture_trim at 18.06 m, place 3.26, 2.23, 30.16
- 6. 2 pixels, largest 37.6 to 44.8: quest court-se x 672 y 346: rooms / sculpture / sculpture_trim at 18.06 m, place 3.26, 2.04, 30.16
- 7. 3 pixels, largest 40.2 to 47.1: quest court-se x 672 y 352: rooms / sculpture / sculpture_trim at 18.05 m, place 3.26, 1.81, 30.16
- 8. 2 pixels, largest 20.9 to 27.6: quest court-se x 682 y 364: rooms / sculpture / sculpture_trim at 17.4 m, place 4.01, 1.35, 30.16 | also: rooms / sculpture / sculpture_wall at 17.41 m
- 9. 2 pixels, largest 32.1 to 39.3: quest court-se x 672 y 379: rooms / sculpture / sculpture_trim at 18.07 m, place 3.26, 0.77, 30.16
- 10. 1 pixel, largest 8.4 to 17.3: quest hall-arch x 761 y 431: rooms / hall / hall_wood at 15.11 m, place 33.75, 0.64, 14.8
- 11. 1 pixel, largest 56.7 to 69.8: quest corridor x 721 y 273: rooms / corridor / corridor_metal at 6.55 m, place 7.15, 2.78, 12.6
- 12. 6 pixels, largest 45.9 to 85.9: quest corridor x 662 y 351: rooms / corridor / corridor_plaster at 28.19 m, place 28.95, 2.07, 12.85
- 13. 1 pixel, largest 37.1 to 46.1: quest dock x 546 y 382: rooms / dock / dock_metal at 6.8 m, place 5.21, 1.25, 6
- 14. 5 pixels, largest 152.7 to 202.7: quest armour x 808 y 285: rooms / armour / armour_plaster at 17.76 m, place 8.3, 4.16, 29.7
- 15. 3 pixels, largest 176.4 to 229.1: quest armour x 799 y 286: rooms / armour / armour_plaster at 17.91 m, place 8.64, 4.16, 29.7 | also: rooms / armour / armour_metal at 17.87 m
- 16. 1 pixel, largest 38.8 to 46.8: quest armour x 842 y 381: rooms / armour / armour_wood at 13.86 m, place 5.91, 0.97, 26.67 | also: rooms / sculpture / sculpture_plinth at 23.67 m
- 17. 2 pixels, largest 20.9 to 37.9: quest armour x 764 y 390: rooms / armour / armour_plaster at 18.5 m, place 10.07, 0.37, 29.76
- 18. 7 pixels, largest 15.5 to 53.2: quest antiq x 1178 y 114: rooms / antiq / antiq_plaster at 7.85 m, place 43.3, 4.15, 21.21
- 19. 1 pixel, largest 128.9 to 140.7: quest antiq x 1173 y 130: rooms / antiq / antiq_plaster at 8.36 m, place 43.3, 4.16, 21.75
- 20. 2 pixels, largest 22.1 to 55.6: quest antiq x 1189 y 136: rooms / antiq / antiq_plaster at 8.16 m, place 43.2, 4, 21.58 | also: rooms / antiq / antiq_metal at 8.13 m
- 21. 1 pixel, largest 15.2 to 22.7: quest antiq x 1166 y 241: rooms / antiq / antiq_plaster at 11.59 m, place 43.15, 3.5, 25.22
- 22. 3 pixels, largest 68.4 to 82.7: quest paintings x 1215 y 228: rooms / paintings / paintings_plaster at 7.13 m, place 59.85, 2.83, 32.48
- 23. 1 pixel, largest 28.4 to 37.6: quest paintings x 1210 y 245: rooms / paintings / paintings_plaster at 7.75 m, place 59.85, 2.77, 31.85
- 24. 3 pixels, largest 111.7 to 161.6: quest paintings x 687 y 306: rooms / antiq / antiq_plaster at 24.29 m, place 43.3, 4.15, 21.58 | also: rooms / antiq / antiq_metal at 24.25 m
- 25. 1 pixel, largest 18.9 to 27.8: quest paintings x 448 y 374: rooms / paintings / paintings_plaster at 14.78 m, place 45.61, 1.08, 34.47
- 26. 2 pixels, largest 16.3 to 31.4: quest paintings x 412 y 375: rooms / paintings / paintings_plaster at 14.48 m, place 45.61, 1.08, 35.46
- 27. 1 pixel, largest 29.5 to 39.5: quest paintings x 420 y 375: rooms / paintings / paintings_plaster at 14.54 m, place 45.61, 1.07, 35.25
- 28. 1 pixel, largest 37.9 to 47.1: quest paintings x 430 y 375: rooms / paintings / paintings_plaster at 14.58 m, place 45.65, 1.07, 34.99
- 29. 1 pixel, largest 45.1 to 55.3: quest paintings x 439 y 375: rooms / paintings / paintings_plaster at 14.66 m, place 45.65, 1.06, 34.74
- 30. 1 pixel, largest 49.9 to 68.0: quest paintings x 392 y 376: rooms / paintings / paintings_plaster at 14.3 m, place 45.65, 1.07, 35.97
- 31. 1 pixel, largest 56.2 to 72.2: quest paintings x 402 y 376: rooms / paintings / paintings_plaster at 14.37 m, place 45.65, 1.06, 35.72
- 32. 1 pixel, largest 27.7 to 34.1: quest paintings x 512 y 378: rooms / paintings / paintings_plaster at 10.8 m, place 49.87, 1.12, 34.62
- 33. 2 pixels, largest 9.9 to 23.9: quest paintings x 270 y 380: rooms / office / office_floor at 39.49 m, place 20.14, 0, 36.83 | also: rooms / sculpture / sculpture_floor at 39.9 m; rooms / sculpture / sculpture_trim at 39.8 m
- 34. 1 pixel, largest 26.2 to 33.2: quest paintings x 302 y 384: rooms / rest / rest_plaster at 25.45 m, place 34.24, 0.37, 36.68
- 35. 1 pixel, largest 31.5 to 37.9: quest staff x 337 y 336: rooms / staff / staff_plaster at 7.52 m, place 49.8, 1.69, 4.15
- 36. 6 pixels, largest 41.9 to 79.2: quest storage x 1008 y 213: rooms / storage / storage_plaster at 4.28 m, place 12.27, 2.57, 4.77
- 37. 2 pixels, largest 116.2 to 128.2: quest storage x 1004 y 225: rooms / storage / storage_plaster at 4.69 m, place 12.27, 2.58, 5.19
- 38. 10 pixels, largest 190.7 to 252.4: quest workshop x 955 y 141: rooms / workshop / workshop_metal at 3.95 m, place 30.42, 2.98, 5.11
- 39. 10 pixels, largest 24.2 to 45.3: quest workshop x 986 y 186: rooms / workshop / workshop_plaster at 3.48 m, place 30.27, 2.55, 4.75
- 40. 5 pixels, largest 10.7 to 29.6: quest workshop x 982 y 203: rooms / workshop / workshop_metal at 5.65 m, place 30.22, 2.99, 6.88 | also: rooms / workshop / workshop_plaster at 3.94 m
- 41. 6 pixels, largest 9.9 to 71.4: quest workshop x 955 y 216: rooms / workshop / workshop_metal at 5.63 m, place 30.42, 2.9, 6.88 | also: rooms / workshop / workshop_plaster at 8.68 m
- 42. 3 pixels, largest 85.5 to 100.3: quest line-galleries x 1153 y 203: rooms / armour / armour_plaster at 11.39 m, place 8.3, 4.12, 29.7
- 43. 9 pixels, largest 15.9 to 26.4: desktop start x 655 y 161: rooms / office / office_plaster at 3.05 m, place 20.15, 2.69, 37.4
- 44. 1 pixel, largest 70.7 to 87.5: desktop corridor x 721 y 273: rooms / corridor / corridor_metal at 6.55 m, place 7.15, 2.78, 12.6
- 45. 4 pixels, largest 134.0 to 160.6: desktop corridor x 662 y 352: rooms / corridor / corridor_plaster at 28.19 m, place 28.95, 2.01, 12.85
- 46. 1 pixel, largest 54.9 to 60.9: desktop dock x 546 y 382: rooms / dock / dock_metal at 6.8 m, place 5.21, 1.25, 6
- 47. 6 pixels, largest 59.7 to 87.0: desktop armour x 806 y 288: rooms / armour / armour_plaster at 17.86 m, place 8.41, 4.07, 29.77 | also: rooms / armour / armour_metal at 17.81 m
- 48. 1 pixel, largest 35.5 to 51.5: desktop armour x 801 y 291: rooms / armour / armour_metal at 17.97 m, place 8.61, 3.99, 29.8 | also: rooms / armour / armour_plaster at 17.97 m
- 49. 2 pixels, largest 24.3 to 39.7: desktop armour x 764 y 390: rooms / armour / armour_plaster at 18.5 m, place 10.07, 0.37, 29.76
- 50. 10 pixels, largest 130.6 to 204.6: desktop antiq x 1177 y 119: rooms / antiq / antiq_plaster at 7.94 m, place 43.3, 4.13, 21.31
- 51. 1 pixel, largest 115.8 to 128.8: desktop antiq x 1173 y 130: rooms / antiq / antiq_plaster at 8.36 m, place 43.3, 4.16, 21.75
- 52. 2 pixels, largest 10.8 to 49.7: desktop antiq x 1189 y 136: rooms / antiq / antiq_plaster at 8.16 m, place 43.2, 4, 21.58 | also: rooms / antiq / antiq_metal at 8.13 m
- 53. 3 pixels, largest 43.8 to 53.9: desktop paintings x 1215 y 229: rooms / paintings / paintings_plaster at 7.13 m, place 59.85, 2.82, 32.48
- 54. 1 pixel, largest 25.1 to 31.2: desktop paintings x 1210 y 245: rooms / paintings / paintings_plaster at 7.75 m, place 59.85, 2.77, 31.85
- 55. 3 pixels, largest 43.1 to 77.3: desktop paintings x 687 y 308: rooms / antiq / antiq_plaster at 24.4 m, place 43.22, 4.06, 21.49
- 56. 1 pixel, largest 20.7 to 28.6: desktop paintings x 448 y 374: rooms / paintings / paintings_plaster at 14.78 m, place 45.61, 1.08, 34.47
- 57. 2 pixels, largest 21.2 to 33.4: desktop paintings x 412 y 375: rooms / paintings / paintings_plaster at 14.48 m, place 45.61, 1.08, 35.46
- 58. 1 pixel, largest 29.6 to 37.7: desktop paintings x 420 y 375: rooms / paintings / paintings_plaster at 14.54 m, place 45.61, 1.07, 35.25
- 59. 1 pixel, largest 38.1 to 45.1: desktop paintings x 430 y 375: rooms / paintings / paintings_plaster at 14.58 m, place 45.65, 1.07, 34.99
- 60. 1 pixel, largest 43.2 to 50.2: desktop paintings x 439 y 375: rooms / paintings / paintings_plaster at 14.66 m, place 45.65, 1.06, 34.74
- 61. 1 pixel, largest 44.5 to 58.4: desktop paintings x 392 y 376: rooms / paintings / paintings_plaster at 14.3 m, place 45.65, 1.07, 35.97
- 62. 1 pixel, largest 54.0 to 64.1: desktop paintings x 402 y 376: rooms / paintings / paintings_plaster at 14.37 m, place 45.65, 1.06, 35.72
- 63. 2 pixels, largest 14.0 to 21.0: desktop paintings x 271 y 380: rooms / office / office_plaster at 39.39 m, place 20.24, 0, 36.79 | also: rooms / office / office_floor at 39.04 m
- 64. 1 pixel, largest 19.0 to 25.9: desktop paintings x 302 y 384: rooms / rest / rest_plaster at 25.45 m, place 34.24, 0.37, 36.68
- 65. 10 pixels, largest 59.5 to 93.6: desktop storage x 1004 y 224: rooms / storage / storage_plaster at 7.14 m, place 12.15, 3.09, 7.58
- 66. 1 pixel, largest 238.2 to 247.9: desktop workshop x 955 y 140: rooms / workshop / workshop_metal at 3.71 m, place 30.42, 2.9, 4.88
- 67. 12 pixels, largest 173.6 to 192.7: desktop workshop x 985 y 193: rooms / workshop / workshop_plaster at 3.59 m, place 30.27, 2.54, 4.86
- 68. 5 pixels, largest 8.4 to 25.0: desktop workshop x 982 y 203: rooms / workshop / workshop_metal at 5.65 m, place 30.22, 2.99, 6.88 | also: rooms / workshop / workshop_plaster at 3.94 m
- 69. 6 pixels, largest 19.0 to 232.7: desktop workshop x 955 y 216: rooms / workshop / workshop_metal at 5.63 m, place 30.42, 2.9, 6.88 | also: rooms / workshop / workshop_plaster at 8.68 m
- 70. 3 pixels, largest 64.3 to 74.4: desktop line-galleries x 1153 y 203: rooms / armour / armour_plaster at 11.39 m, place 8.3, 4.12, 29.7
- 71. 2 pixels, largest 177.5 to 185.6: desktop line-galleries x 1130 y 210: rooms / armour / armour_plaster at 11.63 m, place 8.65, 4.12, 29.7
- 72. 1 pixel, largest 107.1 to 116.2: desktop line-galleries x 1137 y 217: rooms / armour / armour_metal at 11.63 m, place 8.61, 3.99, 29.79 | also: rooms / armour / armour_plaster at 11.67 m
