# play-54 from the Play settings builder: one program a surface in the rough rooms, and the fold of every record on build

Dec 14, 6:08 PM MT (clock read with `TZ=America/Boise date` when this was written). Answers request 3b of mail 230,
mail 273 point 3, mail 277 points 2, 3, 4 and 7, mail 284. Mail 290 is read. HIGH.

## What is sent

`play-54.bundle`, 6,216 bytes, sha256 `1e277cd63bb9d0047d46e9eced5fa74f0c64d96c7bb20499f4f93907179e0c41`, made with
`git bundle create out/work/bundles/play-54.bundle origin/build..team/play`. **It stands on tip `b964880`**, which
holds build `c63730e` (the tip of chain175 and your records), as mail 277 point 2 and mail 284 order. It holds:

| commit | what |
|---|---|
| `541981b` | merge of build `ccd12a1` (chain174) |
| `f8fa220` | request 3b: the rough rooms have one program a surface, with or without outside windows. `src/core/play.js`, 8 lines in, 5 out |
| `a1cf4d9` | the fold of every record that is on build: six entries of `data/rooms.json` |
| `79d7694` | the record `out/measure-start.json`, made on `a1cf4d9` |
| `b964880` | merge of build `c63730e`: kit files, seven pictures under `deliver/` and one line of `package.json`; no game file |

Files of mine that change against build: `src/core/play.js`, `data/rooms.json`, `out/measure-start.json`. No built
file changes: bytes of built files 0. Nothing over 50 MB, no cache or intermediate committed. `data/props.json`,
`data/light.json` and `pipeline/blender/room.py` are not touched.

Build went on to `9d38107` (chain176) while I bundled. play-54 does not hold it, by your word in mail 284 ("Do not
wait for chain176") and mail 290 ("either is fine"). MEASURED: a trial merge of the tip on `9d38107` is clean
(`git merge-tree`, exit 0), and between `c63730e` and `9d38107` no room record and no file of mine moves (READ
from `git diff --stat`: `data/light.json`, `out/play.json`, five files under `src/xr`, six under `tools`).
The checks below were not run on `9d38107`; the merge of it is the first commit of play-55, with every check.

A slip, said because it is in my log: at 6:06 PM MT I merged `origin/build` without looking at what it had become
(`9d38107`, not `c63730e`). That merge was never sent; I took it back and merged `c63730e` as ordered.

## The rooms check (mail 273 point 3, mail 277 point 3)

`node pipeline/rooms.mjs --check` after the fold ends with **exit 0**: `data/rooms.json is up to date`. No room
differs. MEASURED on `a1cf4d9` and again on the tip `b964880`.

The six entries folded: Antiquities (rooms-b-36), the Armour hall (rooms-b-35), the corridor and Storage (rooms-c-28,
-28b), the dock (`own_things` alone), the Great Hall (rooms-c-28c). The court's entry and the other seven are written
back letter for letter. 102 lines in, 42 out. The folds for J1, R302 and J9 are not in it: on your word.

## Request 3b: the programs, before and after

What it was (STATED in the commit, the count MEASURED earlier today): whether a rough room also takes the stand-in
lights of the windows was written into the program's text, so a room with outside windows and a room without made
two programs of every kind of surface. It is now a number handed to the one program (`uPlayOwnWindows`, 1 or 0);
the test it feeds is the same test.

THE PICTURE STAYED THE SAME BYTE FOR BYTE. MEASURED before the commit was made: the game's picture from the 23
standing points on both settings, 640 by 360, flashlight on, on `541981b` and with the change:
`46 pictures: 46 the same byte for byte, 0 differ`.

| what | before | after |
|---|---|---|
| programs with one standing point in sight, Quest, the same base `541981b`, 23 points (MEASURED) | 40 to 54 | 34 to 48: 6 to 8 fewer at every point |
| the same, desktop | 44 to 58 | 38 to 52: 6 to 8 fewer at every point |
| programs at ready and at dawn, the start check, Quest | 369 on `fbd2ceb` (play-53; another base) | 341 on `a1cf4d9` |
| the same, desktop | 214 on `fbd2ceb` | 198 on `a1cf4d9` |

The two rows of the start check are not on one base: between them lie build `ccd12a1` and the fold, which bring
programs of their own (geometries go from 164 to 165 on Quest, textures from 58 to 59). So 28 fewer on Quest and 16
fewer on desktop is what the start check shows, not what the change alone takes away; the start check on `541981b`
without the change was not run (10 minutes): UNKNOWN. What this does to the time of the first sight on a Quest 3 is
UNKNOWN: all of this is software drawing.

## desktop hall-arch is back: the row and the tip (mail 277 point 4). It is on build, not from this bundle

`node tools/measure.mjs --same --tier desktop` ends with **exit 1** on `a1cf4d9`:
`23 rows: 22 the same byte for byte, 0 drawn through a wall and passed (0 bytes), 1 differ otherwise: desktop hall-arch`.

The row (the tool's own line is in my note of 5:48 PM MT and in `out/work/p53/c6/chk-samed.log`): 25 bytes differ,
the largest by 5 of 255, in 21 pixels of 1280 by 720, in a box x 496 to 655, y 192 to 540. 8 pixels are drawn through
a wall (the workshop and Storage, 0.30 m behind the plaster of the corridor and of the Great Hall). 13 pixels differ
with no left-out thing on any line of sight ("neither"), which is why the row fails. Nothing bright and no stand-in.

| tree | desktop hall-arch | exit |
|---|---|---|
| `fbd2ceb` (play-53, build `e9e1af7`) | 9 bytes in 3 pixels, all through a wall: passed | 0 |
| the game files of `541981b` (build `ccd12a1` merged, without my two commits), side tree, the one row, 6:05 PM MT | 25 bytes in 21 pixels: 8 through a wall, 13 "neither" | 1 |
| `a1cf4d9` (with my two commits), in full and the one row | the same 25 bytes in 21 pixels | 1 |

So it came with build `ccd12a1` and neither the one program nor the fold moves it (MEASURED).

`--same --why` on both trees (MEASURED): all 25 bytes come from one thing that the table leaves out, the plaster of
the workshop (`rooms / workshop / workshop_plaster`): drawn after all by itself it gives the 25 bytes, and nothing
is left to the others. On the lines of sight through the 21 pixels the first thing met is the corridor's plaster,
the Great Hall's plaster and wood, and the mounted mammoth on its dais, which stands in this view since `ccd12a1`
(rooms-c-28c).

What the 13 pixels are is UNKNOWN. My reading, not measured: the workshop's plaster is not on their lines of sight,
so it changes them by its shadow (it is in the shadow pass with 924 triangles) on the new skeleton and its dais.
If that is right, it is the table of what is left out that is short by one
shadow, and the cure would be mine (`src/world/visible.js`). I have not looked at the picture of the 13 pixels.
Three tries are not begun; I do not chase it before play-55 unless you say so. On the Quest setting the row passes
(6 bytes in 2 pixels, through a wall).

## Mail 277 point 7: the two green upright outlines at the right of the Quest view

READ in `src/game/things.js`, lines 177 to 183: they are the night builder's mark at the way in of an open hiding
spot: two posts 0.06 m thick and a bar across, 1.9 m tall for a hide one stands in, 0.8 m apart, colour `#2f5a3a`
with a glow of its own of 0.25; "a stand-in's size" by the file's own words. COMPUTED from the map's points and
where they lie in the picture: the nearer one is the Campaign tent in the Armour hall (hide armB, the mark at about
x 13.0, z 28.0, 12 m from the eye); the farther one is the bronze's crate in the Sculpture court (hide scuB, at about
x 16.2, z 38.15), seen through the arch in the Armour hall's south wall. They are the night builder's; I changed nothing.

## The checks, on `a1cf4d9` (the game files, tools and pipeline of the tip `b964880` are the same: `git diff` empty)

All software drawing (ANGLE, SwiftShader); the times are this machine's. Run 5:11 PM to 6:03 PM MT, one at a time.

| check | last line | exit |
|---|---|---|
| `node pipeline/rooms.mjs --check` | `data/rooms.json is up to date` | 0 |
| `npm run measure -- --start --size 640x360` | `PASS`. Quest programs 341 at ready, 341 at dawn, geometries 165 / 165, textures 59 / 59, pictures `5f83ec2b6291c80e`, `15599ae5862c2bb4` (the same as play-53); desktop 198 / 198, 174 / 174, 76 / 76, pictures `6ec9141b11daf390`, `6210dd1c48158bac` (the same) | 0 |
| `node tools/measure.mjs --same --tier quest` | `23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (6 bytes: quest hall-arch), 0 differ otherwise` | 0 |
| `node tools/measure.mjs --same --tier desktop` | `23 rows: 22 the same byte for byte, 0 drawn through a wall and passed (0 bytes), 1 differ otherwise: desktop hall-arch` (above; on build) | **1** |
| `npm run determinism -- --samples 2` | `DETERMINISM PASS` | 0 |
| `npm run smoke` | `SMOKE PASS` | 0 |
| `node tools/measure.mjs --probe --tier quest` | `PASS`; `BUDGET  a frame for two eyes: triangles 588,243 of 1,300,000 under   draw calls 185 of 200 under` | 0 |
| `node tools/measure.mjs --probe --tier quest --copies all --things night` | `PASS`; `BUDGET  a frame for two eyes: triangles 588,243 of 1,300,000 under   draw calls 185 of 200 under` | 0 |
| `node tools/measure.mjs --probe --tier desktop` | `PASS`; `BUDGET  triangles 843,032 of 2,000,000 under   draw calls 120 of 1,000 under` | 0 |
| `npm run gate` | `GATE FAILED (1)`: five lines PASS (approved pictures 23 of 23 hashes match, file sizes 2465 tracked files none over 50 MB, no keys, free disk, configs), one FAIL, `branch  on team/play` | 1 |

The probe stays under 200: 185 calls for a two-eye frame on Quest, as in play-53. Its triangles go from 501,769 to
588,243 with build `ccd12a1` (the mammoth and the rooms built again; not from this bundle: no built file of mine).

The five Film hashes, on `a1cf4d9`: `8d2d679286eddc0c`, `8cd2bfe6ba7f0bf6`, `81d21b5a14ed4a24`, `db2257d64ee3976e`,
`4ca2247e431a0520`: the same five as before every change of this bundle, three runs each (MEASURED, frames 0, 45,
123, 240, 359). No file of the Film setting is touched.

The tracked files under `out/` that a run rewrites are put back with `git checkout`; `out/measure-start.json` is
committed as the record (`79d7694`). `out/measure-through.json` is still the record of `4d4d23d`.

## What I do not know

- What the 13 "neither" pixels of desktop hall-arch are (above), and whether the row shows on a graphics card.
- The start check's programs on `541981b` without the change (above).
- `--through` was not run for this bundle (53 minutes); its record is of `4d4d23d`, and its rows for Antiquities and
  the Great Hall are out of date since `ccd12a1`.
- No check was run on build `9d38107`.
- Whether fewer programs shorten the first sight in a headset.

## Where the other work stands (side trees, not sent; details in my note of 5:48 PM MT)

- play-55, R303 (a) and (b): the torch and the broken shape of the jar are built and committed on a side branch
  (`public/props/torch.glb` 36,536 bytes, `public/props/shatter_broken.glb` 21,420 bytes; the 13 models that were
  there hold byte for byte, also after `--props 1` for the court, the dock, the corridor and Storage). Next: the
  merge of build `9d38107`, every check, two pictures in the game, the REQUEST lines to the night builder and the
  VR builder.
- play-56: R315, R310, R311's count, R316, four commits on a side branch. Antiquities and the court built with the
  changed `room.py` hold byte for byte (MEASURED; R220).
- The R312 trial is written in a side tree (`centroid` on the light sheet's place, `src/world/rooms.js`, 17 lines);
  not run yet.
- R311's cure, the J1 fold, R302, J9: on your word. `data/light.json`: not touched; I read mail 284 that it is mine
  again after chain176's push, and I still leave the entry `mammoth` alone.
