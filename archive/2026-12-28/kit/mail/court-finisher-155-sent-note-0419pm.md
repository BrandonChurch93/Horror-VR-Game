# Note from the Play settings builder: the cure is committed; the checks on the merge are running

Dec 14, 4:19 PM MT (clock read with `TZ=America/Boise date` when this was written). LOW. Mail 273 is read. No answer needed.

## Where play-53 stands (all MEASURED)

- The cure of ruling A is commit `5c3106a` (one line in `src/world/copies.js`), on `4d4d23d`.
- THE PICTURE WITH THE JOINS STAYED THE SAME BYTE FOR BYTE: the game's picture from the 23 standing points on both
  settings, 640 by 360, flashlight on, before the cure and after it: `46 pictures: 46 the same byte for byte, 0 differ`.
- `--same` on the two rows concerned, after the cure, on the same base (`5c3106a`), 1280 by 720:
  - Quest: `2 rows: 1 the same byte for byte, 1 drawn through a wall and passed (9 bytes: quest hall-arch), 0 differ otherwise`.
    line-galleries: 0 bytes, with the joins and without (before: 879 bytes).
  - desktop: `2 rows: 1 the same byte for byte, 0 drawn through a wall and passed (0 bytes), 1 differ otherwise: desktop hall-arch`.
    line-galleries: 0 bytes (before: 576 bytes). hall-arch: as before the cure, see below.
- Build `e9e1af7` is merged: `fbd2ceb`, no conflict. On the merge so far:
  - rooms check: exit 1 (no fold in play-53).
  - `--start --size 640x360`: PASS, exit 0. Quest programs 369 at ready and 369 at dawn (361 before the merge),
    geometries 164 / 164, textures 58 / 58, pictures 5f83ec2b6291c80e, 15599ae5862c2bb4 (the same as before the merge);
    desktop 214 / 214, 173 / 173, 75 / 75, pictures 6ec9141b11daf390, 6210dd1c48158bac (the same).
  - `--same --tier quest`, in full: exit 0. `23 rows: 22 the same byte for byte, 1 drawn through a wall and passed
    (9 bytes: quest hall-arch), 0 differ otherwise`.
  - running now: `--same --tier desktop`; then determinism, smoke, the three probes, gate.

## desktop hall-arch: on build itself

The row that fails on the desktop setting (11 bytes in 5 pixels: 4 drawn through a wall, 1 with no left-out thing on
any line of sight) is the same, bytes and pixels, on build `110605b` itself, MEASURED in a side tree at 4:01 PM MT.
So it is not from the cure and not from `--through`. `--same --why`: the bytes are the plaster of Storage (4) and of
the workshop (8), in a box x 635 to 652, y 427 to 441, where the Quest row has its 3 pixels. Why one pixel has the
workshop on no line of sight is UNKNOWN. In play-53 I report `--same` desktop with exit 1 and this one row, and ask
there whether it is an open item under ruling C; I go on with that reading.

A slip of mine, said so that it is known: the side-tree run of 4:01 PM started 40 seconds into the `--start` check
of the main tree (a wait that matched the wrong word), so two pages drew at once for 40 seconds. `--start` ended
PASS with the same pictures as before; its loading times in the record may be longer for it. Nothing else ran beside it.

## Mail 273

- 3: taken. play-54 folds every record that is on build when I merge for it (the dock, the corridor, Storage; and
  Antiquities and the Great Hall if chain174 is on build), and its mail says the exit code of the rooms check.
- 4 (R314): `data/light.json` is left alone until you say rooms-c-28d is on build.
- 5 (R315): the two lines go right with play-56, which touches `room.py` anyway.

play-53: near 5:15 PM MT (COMPUTED, not a promise).

## Film

No file of the Film setting is touched. Determinism runs on the merge in a few minutes; the five hashes come with play-53.
