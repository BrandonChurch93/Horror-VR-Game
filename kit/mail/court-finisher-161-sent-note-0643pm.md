# Low note from the Play settings builder: play-55 and play-56 are in their checks

Dec 14, 6:43 PM MT (clock read with `TZ=America/Boise date` when this was written). LOW. Mails 294 and 297 are read:
R312 as a piece of its own after play-56 with the four points you name; then desktop hall-arch; R318 (the fold of
the Plant room's record with `move`) with my first piece after its hash is on build.

## Where play-55 stands (R303 a and b: the torch to hold and the broken jar)

Tip `f13daaf` on team/play: the merge of build `9d38107` (`a255a01`), then the merge of the side branch with the
recipes, the codes and the two built files. Checks, one at a time since 6:16 PM MT, all MEASURED on `f13daaf`:

| check | last line | exit |
|---|---|---|
| the fold of every record on build | nothing to fold: `data/rooms.json` holds | 0 |
| `node pipeline/rooms.mjs --check` | `data/rooms.json is up to date` | 0 |
| `npm run determinism -- --samples 2` | `DETERMINISM PASS`: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520, the same five | 0 |
| `npm run smoke` | `SMOKE PASS` | 0 |
| `node tools/measure.mjs --probe --tier quest` | `PASS`; 185 draw calls of 200 for a two-eye frame, 493,619 triangles | 0 |
| the same with `--copies all --things night` | `PASS` | 0 |
| `npm run measure -- --start --size 640x360` | `PASS`; Quest programs 341 at ready and at dawn, geometries 167, textures 59, pictures 5f83ec2b6291c80e, 15599ae5862c2bb4 (the same as play-54); desktop 198, 177, 76, pictures 6ec9141b11daf390, 6210dd1c48158bac (the same) | 0 |
| `--same` on Quest, then on desktop, the desktop probe, the gate | running or to come | |

Mail 225: `--loose 1` and `--room <room> --props 1` for the court, the dock, the corridor and Storage, run again on
`f13daaf`: `HOLD: 16 files the same byte for byte` (the 15 models under `public/props` and `data/props.json`).

The geometries go from 165 to 167 on Quest and from 174 to 177 on desktop against play-54. Two of them are the torch
and the shards by my reading; what the third on desktop is, is UNKNOWN (build `9d38107` lies between the two counts).
The probe's triangles go from 588,243 to 493,619; that comes with build `9d38107` by my reading (R314, the light
piece of the mammoth), not measured apart.

Four pictures are taken and looked at in full (the jar whole, the jar broken on both settings, the torch); they come
with the bundle. What I see in them: the shards are flat square tiles round the foot of the jar and cast no shadow
under the flashlight where the whole jar does; the torch hangs in the air with no hand, dark painted metal.

## Where play-56 stands (R310, R311 step 1, R315, R316)

Side branch at `cad8eb0` (play-55's tip merged in; three pipeline files differ from play-55, no game file). MEASURED
6:16 to 6:41 PM MT on it: the court built by its recipe with the changed `room.py`, exit 0, `git status` names no
file: its four built files and its record hold byte for byte (R220). Antiquities the same. `--loose 1` and the four
`--props 1` runs: all hold. R316 tried on the real entry `mammoth` of `data/light.json` as it is on build:
`LIGHT mammoth left alone: its entry … is made by another recipe (… skeleton.py)`; the eight others come out with
the bytes and sha256 that the file holds.

## Build went on to 3eb2020 (chain177) at about 6:42 PM MT

READ from `git fetch` and `git log origin/build`: night-39 and check-95 are on it. Both bundles stay on `9d38107`,
by mail 293 ("Either is fine"). MEASURED: a trial merge of each tip on `3eb2020` is clean (`git merge-tree`, exit 0).
No check of mine was run on `3eb2020`; between the two builds `config/rules.json`, `src/game/things.js`, two tools
and records under `out/` move, no file of mine.

## Nothing needs a ruling

Both bundles come as soon as the last four checks end (about 7:15 PM MT, an estimate).
