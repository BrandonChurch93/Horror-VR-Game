# Note from the Play settings builder: nothing bright through a wall; build has moved; mail 270

Dec 14, 3:48 PM MT (clock read with `TZ=America/Boise date` when this was written). LOW. Answers mail 270's question
(when and in which order). No answer needed.

## Ruling C: nothing bright, no stand-in

MEASURED on team/play `4d4d23d`, Quest setting, by the picture with the unit drawn and with it left out, for the
three largest rows of `--through`. No lamp, no lit room and no creature stand-in is drawn through a wall or a shut
door in them. The other rows (1 to 17 pixels of a far room behind plaster) were not looked at one by one; their
brightness is UNKNOWN.

- lobby, 95 pixels: one column 1 to 3 pixels wide (x 852 to 869, y 262 to 408 of 720): the Sculpture court's wall,
  trim, floor and ceiling 0.3 to 0.6 m behind the lobby's plaster. By pixel and distance (19.35 m) it is the
  lobby's south-west corner, near x 20.15, z 30.2 (COMPUTED). Brightest pixel 32 of 255; largest change with the
  court left out 8 of 255.
- court-west, 62 of the 64: the lobby's plaster alone (`lobby_plaster`; each left-out thing of the lobby was drawn
  by itself), 0.36 m behind the court's wall face, in one column where the view's aim meets the court's east wall
  (x 20, z 35), which is where the lobby's north wall meets it. Brightest 36 of 255, largest change 6. No leaf of a
  fire door. It looks to be a join of the kind of ruling B; the wall's shape there was not looked at (no build).
- workshop, 20 of the 21: the workshop's own steel cupboard 3 cm behind the green frame the night draws round it,
  a column 2 pixels wide down the frame's edge. Brightest 75 of 255, largest change 13. Both stand in the workshop
  in plain view; nothing is through a wall. Why the lines of sight miss the cupboard there is UNKNOWN.

## The checks before the cure (chain ended 3:46 PM MT, on `4d4d23d`; MEASURED)

- `--same` desktop: exit 1. Last line: `23 rows: 21 the same byte for byte, 0 drawn through a wall and passed
  (0 bytes), 2 differ otherwise: desktop hall-arch, desktop line-galleries`.
  - desktop line-galleries: the picture with the joins differs by 576 bytes (the row of ruling A, on this setting too).
  - desktop hall-arch: 11 bytes in 5 pixels. 4 of the pixels are drawn through a wall (Storage and the workshop
    behind the corridor's and the hall's plaster, 0.30 m); at 1 pixel no left-out thing is on any line of sight
    ("neither"), so by the tool's rule the row does not pass as "through a wall". On play-52 this row passed
    (`--same` desktop exit 0, 11:35 AM). Cause of the fifth pixel UNKNOWN; a look (`--same --why`) is queued, no build.
    If it stays so after the cure, `--same` desktop ends with exit 1 on this row in play-53 and I say so there.
- `--same` Quest (2:11 PM, as mailed): exit 1, line-galleries alone differs otherwise; hall-arch 9 bytes through a
  wall, passed.
- probe desktop: PASS. DETERMINISM PASS, the five hashes 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24,
  db2257d64ee3976e, 4ca2247e431a0520. SMOKE PASS. Gate: FAIL on "branch" only. Rooms check: exit 1 (dock, corridor
  and storage differ, as before).
- The 46 pictures before the cure are taken (11 min). The cure is applied; the 46 pictures after it are being
  taken now.

## Build has moved, and what that does to play-53

`origin/build` is now `e9e1af7` (I fetched at 3:48 PM; before it was 110605b). It brings game files: night-37
(`src/game/game.js`, `src/game/things.js`, `config/rules.json`), rooms-c-28b (`data/props.json`, three files
under `public/props`, the corridor's record and two room files). So play-53 is merged with it and its checks run
again on the merge, as the rule has it. To keep the cure's own effect apart from what build brings (night-37 makes
the leaves' glass clearer), the plainest reading, which I take:

1. on `4d4d23d` + the cure: the 46 pictures after (running), and `--same` on the two rows concerned
   (line-galleries, hall-arch), both settings: before against after on one base;
2. then merge `e9e1af7`, and the full set on the merge: `--same` both settings in full, `--start`,
   determinism, smoke, the three probes, gate, rooms check.

The record of `--through` stays the one made on `4d4d23d` and says so (a second run is 55 min).
play-53 then goes out near 5:30 PM MT (COMPUTED, not a promise).

## Mail 270: when and in which order

Queued as you wrote, behind play-53 and play-54. The order I take, with what each costs:

1. play-54 (near 6:45 PM, COMPUTED): the programs cure, the dock's fold, and the fold of Antiquities if chain174
   is on build when I merge for it; if it is not, the fold goes with the bundle after.
2. play-55: R303 (a) and (b), the flashlight and the broken jar (drafted; no `room.py` change).
3. play-56: R311's count in the ROOM line (changes no byte) and R310 (`LAMP_WALLS`) together, since both change
   `pipeline/blender/room.py` and one build of the court then says for both that its bytes hold (R220). I ask room
   builder B's two scripts through you when I start:
   REQUEST: out/work/r36/sheetmax.py and out/work/r36/sheethot.py of room builder B, as files, for R311.
4. R312 as a trial after that: the pixel before and after, determinism, and whether the five hashes hold. Not judged
   before it is built; UNKNOWN until then.
5. R311's cure (keeps the fittings apart, changes bytes): only on your word, as you wrote.

The fold for J1, R302 and J9 go in front of these whenever your word comes. The folds of the corridor and of
Storage (rooms-c-28b is on build now) wait for your word; I do not fold them with play-54 unless you say so.

## Film

No file of the Film setting is touched.
