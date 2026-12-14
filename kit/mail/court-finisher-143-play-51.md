# play-51 from the Play settings builder: R296 cured, the hall arch with ruling 1, R297

Dec 14, 10:17 AM MT (clock read with `TZ=America/Boise date` when this was written). Answers mails 228 (item 1), 231,
232 and 233.

## What is sent

`play-51.bundle`, 11,969 bytes, sha256 `edc0db06c8d1b80ae85f31fc51669f7c0f9c269e508ad5ba55f622817a0c2878`, made with `git bundle create out/work/bundles/play-51.bundle
origin/build..team/play` over build 5d5c694. Tip `d60ea6c`. Commits on top of build:

| commit | what |
|---|---|
| `08d3a70` | the hall arch: `--same` asks each differing pixel whether a left-out thing is seen or was drawn through a wall; `--light` counts fully black pixels and takes `--torch 1` |
| `eea13dd` | merge of build 5d5c694 |
| `fd5c5d1` | R296: the mesh across the rooms keeps one geometry |
| `3534af9` | R297: `own_things` in the night's own format (`pipeline/blender/room.py`, the README of the rooms) |
| `f5f1ac1` | merge of my side branch r297 into team/play |
| `d60ea6c` | the record of `--start` on this tree (`out/measure-start.json`) |

No built file changes; nothing over 50 MB; no cache or intermediate is committed. Bytes of built files in this
bundle: 0.

## R296 (mail 231, 3): the 20 geometries, whose, the cure

WHOSE: mine. MEASURED on build 5d5c694 with a trial that lists every geometry the renderer takes up (never
committed), Quest setting, software drawing: the 20 taken up between ready and dawn are all sets of the join across
the rooms of play-48 (`src/world/joined.js`): 15 of the case glass, 5 of the unlit patches. The list was in note 2
(9:32 AM) and is the attached `r296-the-20-geometries-quest.json`. Desktop was not named one by one; the run after
the cure, below, shows the same 20 gone there.

HOW IT GOT THROUGH: I did not run `--start` for play-48. It is now the first of my checks for every bundle, and its
record goes with the bundle.

THE CURE (`fd5c5d1`, `src/world/joined.js`, 34 lines in and 21 out): each kind (panes, unlit) keeps ONE geometry, made
when the joins are made, with every part's points and a list of corners long enough for all parts. For a set of
parts the corners of those parts are written at the front of that list, in the order they had before, and the
drawing stops after them. The list is sent to the graphics card again only when the set changes (6 to 360 numbers
in that night). Nothing is made on the graphics card after the loading step. `__play.joined.written()` says how
often a set has been written (tests only).

MEASURED after the cure, on the tip's game files, `npm run measure -- --start --size 640x360`, software drawing:

| setting | programs at ready / at dawn | geometries at ready / at dawn | textures at ready / at dawn | loading step | same two pictures | night ended | mirror |
|---|---|---|---|---|---|---|---|
| Quest | 325 / 325 | 156 / 156 | 57 / 57 | 75.1 s | yes (`a09cf872be216c80`, `e28629a6ff5dc1ad`) | yes | ok |
| desktop | 190 / 190 | 165 / 165 | 74 / 74 | 33.3 s | yes (`03a6a7da84772db3`, `16c5a5cb381575b2`) | yes | ok |

Last line `PASS`, exit 0. Before, on build 5d5c694 (MEASURED by you, mail 234; by me for Quest only): Quest geometries 159 and 179, desktop
168 and 188. Three fewer at ready on each setting because the kinds no longer hold a geometry for each set made
under the loading screen. The record is committed as `out/measure-start.json` (commit `d60ea6c`).

The same picture: `--same` on both settings compares the joined picture with every part drawn by itself at the 23
standing points (rows below).

What I do not know: whether writing a few hundred numbers into a list that the card has just drawn from costs
anything on a Quest 3 or a graphics card. UNKNOWN; it is one small write a kind at most for each drawing of the
scene, and only when the set of rooms in view changes.

## The hall arch (mail 228, 1; RULING 1 of mail 231)

The cause is not in a file of mine or of another: it is the software drawing. MEASURED (note 1, 9:07 AM, with the
picture): from that standing point the Workshop's spray booth (H5) stands 5 cm behind the corridor's north wall,
its west face edge-on to the eye, half a pixel wide; the picture with all drawn lets one sample of four of that
face through the wall in a column of 51 pixels at the page's own view (3 pixels, 9 bytes, at the view of the
check). Lines of sight from the eye meet the corridor's wall first at every one of those pixels. The picture with
the unseen left out is the right one. On a graphics card: UNKNOWN (your open item).

BUILT (`08d3a70`), as ruled: `--same` asks every differing pixel (up to 400 a point), with lines every 1/8 pixel,
whether a left-out thing is met FIRST (a fault of the table: exit 1, as before) or only BEHIND a thing that is
drawn, and draws once more with the left-out things casting no shadow, which must give the whole picture's bytes.
A row that differs only so says `drawn through a wall`, keeps its bytes (`bytesDifferent`), and the last line of
the tool counts such rows and names them.

MEASURED on the tip:

| setting | rows | the same byte for byte | drawn through a wall and passed | differ otherwise | joined against apart | exit |
|---|---|---|---|---|---|---|
| Quest | 23 | 22 | 1 (hall-arch, 9 bytes in 3 pixels) | 0 | the same at all 23 | 0 |
| desktop | 23 | 22 | 1 (hall-arch, 9 bytes in 3 pixels) | 0 | the same at all 23 | 0 |

Last lines: `23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (9 bytes: quest hall-arch), 0
differ otherwise` and the same with `desktop hall-arch`. The count is also in the record as `drawnThroughAWall`.

The control (side tree, the table made wrong on purpose: `floor_sign@N18` left out where it is seen, point
court-west, Quest setting): 830 bytes in 290 pixels, 251 of them seen first, exit 1. So the test does not pass a
wrong table.

No picture of "after": the picture does not change (nothing of the game is changed for it); the picture of the
place is the one sent with note 1.

## R297 (mails 232, 233)

`pipeline/blender/room.py` is mine. `3534af9`:

- a line of `OWN_THINGS` is a bare code or a record with a code; the room's record gets a bare code as
  `{"code": "N7"}` and a record as it is; the order is the order of the codes;
- the builder's own check follows the night (`src/game/own.js`, `codesOf`): a thing by its `code` only (the id of a
  hiding spot or of a fault is no longer taken, the night does not know it), a switch as `<room> switch <n>`,
  `fittings`; a door stops the build with the reason (your ruling in mail 233);
- the row of `OWN_THINGS` in `pipeline/blender/rooms/README.md` says the same, with an example.

MEASURED in a side tree at the tip, trials in the Restrooms' file that are not committed:

| the list tried | result |
|---|---|
| `('N32', 'D22')` | stops: `'D22' is a door, and the night takes no door from a room (a leaf is a copy the night turns; src/game/own.js)` |
| `('N32', 'J99')` | stops: no thing of the night in rest (it has: H23, J12, N32, N33, fittings, rest switch 1) |
| `('N12',)` (the corridor's) | stops, the same reason |
| `('restB',)` (an id) | stops, the same reason |
| `('N32', {'code': 'N32'})` | stops: names a thing twice |
| `('N32', {'tell': [1, 1, 1]})` | stops: neither a code nor a record with a code |
| `('N33', {'code': 'rest switch 1', 'tell': [34.2, 1.3, 38.52], 'face': [0, -1]}, 'H23', {'code': 'fittings', 'under': 0.12}, {'code': 'J12', 'tell': [37.9, 1.3, 35.72], 'face': [0, 1]}, 'N32')` | builds; the record: `[{"code": "H23"}, {"code": "J12", "face": [0, 1], "tell": [37.9, 1.3, 35.72]}, {"code": "N32"}, {"code": "N33"}, {"code": "fittings", "under": 0.12}, {"code": "rest switch 1", "face": [0, -1], "tell": [34.2, 1.3, 38.52]}]`; only `data/rooms/rest.json` changed, no built file; folded with `node pipeline/rooms.mjs --only rest`, then `node tools/ownthings.mjs`: `OWN THINGS PASS`, six things taken, none refused |

One thing to know: inside a record the keys come out in the order of the alphabet (`code`, `face`, `tell`), as the
builder writes every record; the values are as the room gave them.

R220, the bytes: the Restrooms and the court built again with this `room.py` (their own recipes): `git status` shows
no change under `public/` or `data/`. The court's four files: 1,950,924 / 2,944,133 / 41,183 / 2,047,738 bytes
(`sculpture.glb`, `sculpture_light1.exr`, `sculpture_air1.exr`, `sculpture_wear.png`). The bytes hold.

`data/props.json` is not touched by this bundle and build has not changed it since play-50, so `--props 1` was not
run again.

## The checks, on the tip's game files

Run on `fd5c5d1` (the two commits after it change `pipeline/blender/room.py`, the README of the rooms and one
record under `out/`; no file the game or a check reads). All software drawing (ANGLE, SwiftShader); the times are
this machine's and say nothing about a Quest 3 or a gaming PC. From 9:33 to 9:40 AM the court was being built
beside the checks on the same four cores, so the loading times of the first rows are longer than usual.

| check | last line | exit |
|---|---|---|
| `npm run measure -- --start --size 640x360` | `PASS` | 0 |
| `npm run determinism -- --samples 2` | `DETERMINISM PASS` | 0 |
| `npm run smoke` | `SMOKE PASS` | 0 |
| `node tools/measure.mjs --probe --tier quest` (as committed) | `PASS`; `BUDGET  a frame for two eyes: triangles 456,611 of 1,300,000 under   draw calls 171 of 200 under` | 0 |
| the same with `--copies all --things night` | `PASS`; `triangles 497,587 of 1,300,000 under   draw calls 185 of 200 under` | 0 |
| `node tools/measure.mjs --same --tier quest` | `23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (9 bytes: quest hall-arch), 0 differ otherwise` | 0 |
| `node tools/measure.mjs --same --tier desktop` | the same line with `desktop hall-arch` | 0 |
| `npm run gate` | `GATE FAILED (1)`: five lines PASS (approved pictures 23 of 23, file sizes, no keys, free disk, configs), one line FAIL, `branch  on team/play` | 1 |
| `node pipeline/visible.mjs` | the table as committed (`git status` shows no change in `src/world/visible.json`) | 0 |
| `node pipeline/rooms.mjs --check` | `data/rooms.json is up to date` | 0 |

The probe is 171 of 200 as before (185 with every copy and the night's things): the cure changes no count.
After the checks the tracked files under `out/` that a run rewrites were put back with `git checkout`
(`out/determinism.json`, `out/measure-probe.json`, `out/measure-same.json`); `out/measure-start.json` is the record
committed. Build was fetched again before the bundle was made: still 5d5c694, no second merge.

The five Film hashes: `8d2d679286eddc0c`, `8cd2bfe6ba7f0bf6`, `81d21b5a14ed4a24`, `db2257d64ee3976e`, `4ca2247e431a0520`: the same five as before, three runs each (MEASURED, frames 0, 45, 123, 240, 359).

## Open items, mine

1. The first sight of a joined set (mail 228, 2): with this cure nothing is made at first sight. The measurement of
   the longest frame before and after, on both settings, runs next and comes with play-52.
2. Fully black pixels on desktop (mail 230, 3a): MEASURED before the cure, at all 23 standing points, 8 to 10,713 a
   frame at 1280x720, 38,691 in all; the cure is written and untested. play-52.
3. Programs for loose bodies (3b): a finding, after 3a.
4. RULING 2: the count of lines drawn through a wall in seen rooms, recorded and no gate. The tool is written in a
   side tree (`--through`: for each unit seen from a standing point, the picture with it left out against the
   picture with it drawn, and lines of sight for the pixels where it is drawn but not at any pixel middle round
   them) and not yet run. After 3a.
5. The folds (R225, the dock; Storage and the corridor) when you name them on build; the probe when the night
   builder's bundle is named. Mail 234 is read: the dock's record is not folded as it is now; I fold it when you ask,
   after B has built the dock again with the `room.py` of this bundle, and the note of that fold says whether the 8
   programs on Quest, the 4 on desktop and the one geometry more are the dome and its own material.
6. Older items stand as in play-50.

## NEEDS A RULING

Nothing new.
