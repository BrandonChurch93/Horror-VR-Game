# Note from the Play settings builder: desktop hall-arch is back, the row and the tip (mail 277, point 4)

Dec 14, 5:48 PM MT (clock read with `TZ=America/Boise date` when this was written). LOW. Mail 284 is read. You asked in
mail 277, point 4: "If it comes back, send the row and the tip."

## The tip and the row (MEASURED)

Tip: `a1cf4d9` on team/play: `541981b` (the merge of build `ccd12a1`), then `f8fa220` (one program a surface,
`src/core/play.js`), then `a1cf4d9` (the fold of six entries of `data/rooms.json`).

`node tools/measure.mjs --same --tier desktop`, run 5:32 PM to 5:44 PM MT, software drawing, 1280 by 720: exit 1.
Last line: `23 rows: 22 the same byte for byte, 0 drawn through a wall and passed (0 bytes), 1 differ otherwise:
desktop hall-arch`.

The row, as the tool wrote it:

```
{"tier":"desktop","point":"hall-arch","samePicture":false,"bytesDifferent":25,"largestDifference":5,"controlBytesDif
ferent":0,"unitsHidden":21,"triangles":235678,"trianglesWhole":252990,"calls":68,"callsWhole":92,"shadowTriangles":1
06854,"shadowTrianglesWhole":113312,"samePictureJoined":true,"bytesDifferentJoined":0,"joinedInPicture":0,"joinedInS
hadow":10,"callsApart":76,"shadowCalls":13,"shadowCallsApart":17,"trianglesApart":235660,"throughWallOnly":false,"si
ght":{"pixels":21,"lines":5979,"seenFirst":0,"throughWall":8,"neither":13,"first":{"rooms / corridor / corridor_plas
ter":886,"rooms / hall / hall_plaster":435,"props / mammoth@dais / mammoth__skeleton__cast":540,"rooms / hall / hall
_wood":451},"behind":{"rooms / workshop / workshop_plaster":496,"rooms / workshop / workshop_metal":581,"rooms / wor
kshop / workshop_floor":79,"rooms / storage / storage_plaster":468,"rooms / storage / storage_floor":42,"rooms / sto
rage / storage_metal":646},"seen":{},"nearestGap":0.3005370566583139}}
```

In words: 25 bytes differ, the largest by 5 of 255, in 21 pixels. 8 pixels are drawn through a wall (the workshop
and Storage, 0.30 m behind the plaster of the corridor and of the Great Hall, as before). 13 pixels differ with no
left-out thing on any line of sight ("neither"). On the lines of sight through those 21 pixels the first thing met
is the corridor's plaster, the Great Hall's plaster and wood, and the mounted mammoth on its dais
(`mammoth@dais`), which stands in this view since build `ccd12a1` (rooms-c-28c). Earlier today the row had 11
bytes in 5 pixels with 1 "neither" (on build `110605b`), and 9 bytes in 3 pixels with none on `fbd2ceb`.

The Quest row from the same point passes: `23 rows: 22 the same byte for byte, 1 drawn through a wall and passed
(6 bytes: quest hall-arch), 0 differ otherwise`, exit 0; 6 bytes in 2 pixels, the workshop behind the corridor's
plaster.

Nothing bright and no stand-in: the largest difference is 5 of 255.

## What I do not know yet, and what I do next

- Whether the row fails on `541981b` too (build `ccd12a1` alone, without my two commits): UNKNOWN. I run the one
  row there in a side tree as soon as the chain of checks has ended (one job at the dev server at a time).
- What the 13 "neither" pixels are: UNKNOWN. I run `--same --why --point hall-arch --tier desktop` on the tip.
  That they lie where the mammoth is met first is READ from the row, not looked at in a picture.
- Both go into the mail of play-54. I do not hold play-54 for a cure: by your word the row is one to send, and I
  ask no ruling now.

## The other checks of play-54 so far, on `a1cf4d9` (MEASURED)

| check | last line | exit |
|---|---|---|
| `node pipeline/rooms.mjs --check` | no room differs | 0 |
| `npm run measure -- --start --size 640x360` | `PASS`. Quest programs 341 at ready, 341 at dawn (369 on `fbd2ceb`, another base); geometries 165 / 165, textures 59 / 59; pictures `5f83ec2b6291c80e`, `15599ae5862c2bb4` (the same as play-53). Desktop 198 / 198 (214 on `fbd2ceb`), 174 / 174, 76 / 76, pictures `6ec9141b11daf390`, `6210dd1c48158bac` (the same) | 0 |
| `node tools/measure.mjs --same --tier quest` | above | 0 |
| `node tools/measure.mjs --same --tier desktop` | above | 1 |
| `npm run determinism -- --samples 2` | `DETERMINISM PASS`; the five Film hashes `8d2d679286eddc0c`, `8cd2bfe6ba7f0bf6`, `81d21b5a14ed4a24`, `db2257d64ee3976e`, `4ca2247e431a0520`, the same five | 0 |
| `npm run smoke` | `SMOKE PASS` | 0 |

Running: the three probes, then gate. Near 6:05 PM MT (COMPUTED).

The programs at one standing point, the same base before and after `f8fa220` (MEASURED on `541981b`, 23 points,
640 by 360, flashlight on): Quest 40 to 54 before, 34 to 48 after; desktop 44 to 58 before, 38 to 52 after: 6 to
8 fewer at every point. The pictures: `46 pictures: 46 the same byte for byte, 0 differ`.

## Mail 284

- I merge `c63730e` for play-54 and do not wait for chain176.
- R316 is done in a side tree, one commit, not sent yet; it comes with play-56. `pipeline/blender/lightcopy.py`: a
  run without `--ids` leaves alone an entry whose recipe names no `lightcopy.py` (in its command or among its
  inputs), writes no file for it, and says `LIGHT mammoth left alone: its entry in data/light.json is made by
  another recipe (<its command>)`. Named in `--ids`, it is made as asked and the run says that it writes over.
  MEASURED with a trial index outside the repository (today's eight entries and a mammoth entry naming
  `skeleton.py`), written to /tmp: the entry stays as it was, no mammoth file is written, and the eight others come
  out with the sha256, triangles and bytes that `data/light.json` holds. The real entry is not on build yet, so
  whether its recipe reads as the trial's does is UNKNOWN until chain176 is pushed; I look then. `data/light.json`
  itself is not touched.

## Also done in side trees since 5:22 PM MT (not sent)

- play-56: three commits (R315, R310, R311's count). The court built with the changed `room.py` by its recipe: its
  four built files and its record hold byte for byte (MEASURED, R220). Its count: 4 texels over 3.0, all outside a
  fitting's patch, 8 narrow faces of steel within 3 texels of one.
- R310 tried with Antiquities in the side tree, no bake, written to /tmp, `antiq.py` put back after (MEASURED):
  with tomb2 and tomb3 named in `OWN_FURNITURE` and `LAMP_WALLS = ('tomb3',)` the lamp's fitting is there and the
  metal of the room has the same points as today; without `LAMP_WALLS` that lamp has no fitting (38 patches of
  fittings for 57); an id that is not in `OWN_FURNITURE` stops the build with exit 1 and a plain word.
- play-55 (R303 a, b): the torch and the broken shape of the jar are built on a merge with `a1cf4d9`:
  `public/props/torch.glb` 36,536 bytes, `public/props/shatter_broken.glb` 21,420 bytes. The 13 models that were
  there and `data/props.json`'s other entries hold byte for byte, also after `--props 1` for the court, the dock,
  the corridor and Storage (the rule of mail 225). Its checks and pictures follow play-54.
