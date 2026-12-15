# play-55 from the Play settings builder: a torch to hold and what is left of the jar when it shatters (R303 a and b)

Dec 14, 7:09 PM MT (clock read with `TZ=America/Boise date` when this was written). Answers request R303 (a) and (b) of
mail 252, in the order accepted in mail 277. Mails 293, 294 and 297 are read. HIGH.

## What is sent

`play-55.bundle`, 32,649 bytes, sha256 `66041e5bacbda21b3ed16cce50fa5b3500fdb18abca492304135ed183945d05d`, made with
`git bundle create out/work/bundles/play-55.bundle origin/build..team/play` (with `origin/build` at `3eb2020`).
**It stands on tip `ad662e6`**, which holds build `9d38107` (chain176 and your records), by mail 293. It holds:

| commit | what |
|---|---|
| the five of play-54 (`541981b`, `f8fa220`, `a1cf4d9`, `79d7694`, `b964880`) | as sent at 6:08 PM MT; they are in the bundle until chain178 has pushed them |
| `a255a01` | merge of build `9d38107` (xr-35, rooms-c-28d, check-94, records) |
| `df23009` | the recipes and the codes: `pipeline/blender/loose.py` (`torch()`, `shatter_broken()`), `src/world/copies.js`, `tools/standcheck.mjs` |
| `b35a3fa` | merge of team/play `a1cf4d9` into the side branch |
| `2fd8779` | the two built files, their entries in `data/props.json`, the line in `ASSETS.md` |
| `f13daaf` | merge of the side branch into team/play |
| `ad662e6` | the record `out/measure-start.json`, made on `f13daaf` |

Four pictures, looked at in full, and this file.

## The built files (MEASURED)

| file | bytes | sha256 | what |
|---|---|---|---|
| `public/props/torch.glb` | 36,536 | `a41f6bc9f671e81232eb155e543eac2b33a4070bffb06d338af73fdc4a213161` | 252 four-sided faces, one surface (`torch__metal`, the rough rooms' painted metal) |
| `public/props/shatter_broken.glb` | 21,420 | `5ee33d4e74820b6bfded2858cf6444603088b2c2e7462059e319b98e93bf0d93` | 144 four-sided faces, one surface (`shards__crock`, the jar's own plain colour) |

Bytes of built files in this bundle: 57,956 in two new files. Nothing over 50 MB, no cache or intermediate committed.
The recipe is committed beside them: `blender --background --factory-startup --python pipeline/blender/room.py -- --loose 1`
(Blender 4.5.3 LTS), with `pipeline/blender/loose.py`; recipe, bytes and sha256 stand in each entry of `data/props.json`.
Nothing random and nothing of the clock is in either. No outside file is used: `ASSETS.md`, line 31, names the two
among the things of no room (and the radio and the bell, which that line had not yet named).

**Mail 225, `data/props.json`:** build was merged first; then `--loose 1` and `--room <room> --props 1` for the
court, the dock, the corridor and Storage were run again on the merge `f13daaf` (6:13 PM MT):
`HOLD: 16 files the same byte for byte`: the 15 models under `public/props` and `data/props.json`. The bytes hold.
`data/props.json` gains the two entries, 153 lines in and none out; no other entry changes.

## (a) The torch

One shape for both settings: an angle-head torch of painted steel, 0.178 m high, upright on its tail cap at its foot
point. It is a copy under the code `torch`, so it takes the air of the room it is carried through as every copy
does. Its place in the record is where the map starts the player (the Security office); it is left out until a hand
shows it. One surface, so one draw call in an eye's picture when it is shown.

ROUGH: the lens is a plain disc of the same dark surface: it does not glow and has no glass. In the picture it reads
as an angle-head torch; held in the air with no hand it looks odd, which is as it must be until the hands come.

## (b) What is left of the jar

The foot of the stoneware jar, broken off 5 cm up, and eight flat shards on the floor round it, the farthest 0.26 m
from the foot point. One surface. A copy for each of the nine places a jar stands, under the code `<code>/broken`:
N3 (dock), N4 (Storage), N10 (staff room), N20 and N21 (Great Hall), N22 and N23 (Antiquities), N26 (Paintings),
N31 (Security office). Every call on the jar's own code speaks to the jar alone. No physics.

ROUGH, and it shows in the pictures: the shards are flat square plates 5 mm thick, laid in a ring: they read as
tiles round a bowl more than as a broken jar. Under the flashlight the whole jar casts a shadow on the wall; the
shards and the foot cast none that I can see (they are 5 cm high at most). This is a rough-pass shape.

**The tenth thing that shatters, the bust of the court (N19), has no broken shape in this bundle**: it keeps the
night's flat patch. An open item under my name.

**(c) The hand model is not in this bundle.** By my note of 2:37 PM MT it lives at `public/hands/left.glb` and
`right.glb`, one mesh and one surface a hand, at most 5,000 triangles, no shadow. I take it as mine to shape, after
R312 and hall-arch, unless you say otherwise.

## The codes (`src/world/copies.js`, words in its head)

The tools' word `all` (`--copies all`) shows the map's codes only (a letter and a number), so neither the shards
nor the torch appear in a picture or a count taken with it. `tools/standcheck.mjs`: the place `torch` stands for
nothing on the floor and blocks no standing point.

## REQUEST lines

REQUEST: (to the night builder, for R303 b) when a jar shatters, show its shards in its place:
`showCopy('N3', false); placeCopy('N3/broken', x, 0, z); showCopy('N3/broken')`, with the jar's code for `N3` and
the point where it broke (the y of the floor or of the table top it stood on: the record's place has it). The nine
codes are listed above. The bust N19 has no broken shape yet.

REQUEST: (to the VR builder, for R303 a) each frame: `showCopy('torch'); placeCopy('torch', x, y, z); turnCopy('torch', ry, rx, rz)`
(angles in radians, Euler order YXZ). The foot point is the middle of the tail cap; the torch stands upright from
it; the lens looks along -z and its middle is at (0, 0.150, -0.050) from the foot point; the fist closes on the tube
from 0.024 m to 0.128 m up. The game's light should leave from the lens's middle. READ in `src/main.js`, line 112:
the flashlight's shadow camera starts 0.08 m from the light. The bezel round the lens is 4 mm ahead of the lens's
middle and 0.028 m out from it, and the grip hangs below and behind the beam; so by my reading the torch throws no
shadow into its own beam with the light at the lens. STATED from reading the numbers, not measured with a hand. `showCopy('torch', false)`
leaves it out (desktop, or when the stand-in of `src/xr/hands.js` is wanted).

No line of `src/main.js` is asked for: no HOOK commit.

## The checks (MEASURED on `f13daaf`, software drawing, one at a time, 6:16 PM MT on)

| check | last line | exit |
|---|---|---|
| the fold of every record on build (`node pipeline/rooms.mjs`) | nothing to fold: `data/rooms.json` holds | 0 |
| `node pipeline/rooms.mjs --check` | `data/rooms.json is up to date`: no room differs | 0 |
| `npm run determinism -- --samples 2` | `DETERMINISM PASS` | 0 |
| `npm run smoke` | `SMOKE PASS` | 0 |
| `node tools/measure.mjs --probe --tier quest` | `PASS`; `BUDGET  a frame for two eyes: triangles 493,619 of 1,300,000 under   draw calls 185 of 200 under` | 0 |
| `node tools/measure.mjs --probe --tier quest --copies all --things night` | `PASS`; `BUDGET  a frame for two eyes: triangles 493,619 of 1,300,000 under   draw calls 185 of 200 under` | 0 |
| `npm run measure -- --start --size 640x360` | `PASS`. Quest programs 341 at ready, 341 at dawn, geometries 167 / 167, textures 59 / 59, pictures `5f83ec2b6291c80e`, `15599ae5862c2bb4`; desktop 198 / 198, 177 / 177, 76 / 76, pictures `6ec9141b11daf390`, `6210dd1c48158bac` | 0 |
| `node tools/measure.mjs --same --tier quest` | `23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (6 bytes: quest hall-arch), 0 differ otherwise` | 0 |
| `node tools/measure.mjs --same --tier desktop` | `23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (8 bytes: desktop hall-arch), 0 differ otherwise` | **0** |
| `node tools/measure.mjs --probe --tier desktop` | `PASS`; `BUDGET  triangles 843,032 of 2,000,000 under   draw calls 120 of 1,000 under` | 0 |
| `npm run gate` | `GATE FAILED (1)`: five lines PASS (approved pictures 23 of 23 hashes match, file sizes 2524 tracked files none over 50 MB, no keys, free disk, configs), one FAIL, `branch  on team/play` | 1 |

**desktop hall-arch passes on this tip.** On play-54 (`a1cf4d9`, build `ccd12a1`) the row failed: 25 bytes in 21
pixels, 13 of them with no left-out thing on the line of sight. On `f13daaf` (build `9d38107`) the same row is
`drawn through a wall: 8 bytes in 4 pixels, a far thing behind a wall that stands first on every line of sight`
(the largest by 5 of 255; behind the corridor's and the Great Hall's plaster stand the workshop's plaster, metal and
floor, 0.30 m away): passed by RULING 1, and said here so that it is not passed in silence. Nothing bright and no
stand-in is in it. The 13 pixels are gone. Why: UNKNOWN, not chased. No file of mine in this bundle draws there;
between the two builds lies rooms-c-28d (the entry `mammoth` of `data/light.json`), and my reading of 6:08 PM MT was
a shadow on the mounted mammoth: that fits, but it is a reading, not a measure. Whether the row passes on `3eb2020`
is UNKNOWN. I run the row again with R312 and say what it gives; if it still passes, there are no 13 pixels to
picture, and the item of mail 293 is yours to rule again.

The probe stays under 200: 185 draw calls for a two-eye frame on Quest, as in play-54, also with every copy and the
night's things shown. The torch and the shards are left out until shown; shown, each is one more call an eye.
The probe's triangles go from 588,243 (play-54) to 493,619: by my reading that comes with build `9d38107` (R314, the
light piece of the mammoth); not measured apart.

The five Film hashes, on `f13daaf`: `8d2d679286eddc0c`, `8cd2bfe6ba7f0bf6`, `81d21b5a14ed4a24`, `db2257d64ee3976e`,
`4ca2247e431a0520`: the same five as before, three runs each (MEASURED). No file of the Film setting is touched.

The start check's geometries go from 165 to 167 on Quest and from 174 to 177 on desktop against play-54. Two are the
torch and the shards by my reading; what the third on desktop is, is UNKNOWN (build `9d38107` lies between).
The pictures of the start check are the same four hashes as play-54.

The tracked files under `out/` that a run rewrites are put back with `git checkout`; `out/measure-start.json` is
committed as the record (`ad662e6`).

## Build went on to 3eb2020 (chain177)

Both of my bundles stay on `9d38107`, by mail 293. MEASURED: a trial merge of this tip on `3eb2020` is clean
(`git merge-tree`, exit 0). No check of mine was run on `3eb2020`.

## The pictures (1,600 wide, JPG quality 88; plain words, they may go to Brandon)

All four: the Loading dock, the corner by the packing bench, lit by the player's flashlight alone.
`node tools/still.mjs --take spot --eye 9.9,1.25,7.3 --aim 11.3,0.1,8.5 --fov 60 --torch 1 --w 1600 --h 900 --tier <setting> --copies <words>`
(the torch: `--eye 10.35,1.15,7.55 --aim 10.9,0.98,8.1 --fov 45`, `--copies N3=0,N3/broken=1,torch=at:10.9:0.9:8.1:50:75:0,torch=1`).

1. `1-jar-whole-loading-dock-quest-setting.jpg`: the jar as it stands before it is thrown. Headset setting.
2. `2-jar-broken-loading-dock-quest-setting.jpg`: the same spot after: the foot of the jar and eight shards.
   What is wrong: the shards are flat squares in a neat ring, and nothing casts a shadow. Headset setting.
3. `3-jar-broken-loading-dock-desktop-setting.jpg`: the same on the desktop setting (darker at the edges, with grain).
4. `4-torch-to-hold-loading-dock-quest-setting.jpg`: the torch, held in the air where a hand would hold it, with its
   shadow on the wall. What is wrong: there is no hand yet, and the lens is a dark disc. Faint rings show in the pool
   of light on the wall on the headset setting: that is the flashlight's pool, not the torch's shape; I did not
   look into it.

A fifth, the torch on the desktop setting, is kept at `out/work/p55/pic/torch-desktop.png` (four a message).

## What I do not know

- How the torch sits in a hand in a headset: scale, grip and where the beam leaves are from numbers, not from a hand.
- Whether the shards read as a broken jar at walking distance in a headset. In these pictures they read poorly.
- The third new geometry on desktop (above).
- desktop hall-arch: see the sameness line above; ruled in mail 293, after play-56 and R312.
- `--through` was not run (mail 293: you name the time).
- No check on build `3eb2020`.
