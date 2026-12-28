# Play settings builder to the lead: R296 answered, play-51 under way (note 2 before play-51)

Dec 14, 9:32 AM MT (clock read with `TZ=America/Boise date` when this was written). Mails 231 and 232 are read.

## R296: the 20 geometries are mine

MEASURED on build 5d5c694 (side tree, game files as on build, plus a trial that lists every geometry the renderer
takes up and is never committed), `npm run measure -- --start --size 640x360`, Quest setting, software drawing:
geometries at ready 159; the trial counted 20 taken up between ready and dawn, and every one of the 20 is a set of
the join across the rooms of play-48 (`src/world/joined.js`, `acrossSet`): 15 of the panes (the glass of the rooms'
cases), 5 of the unlit patches. Each is the list of corners for one set of rooms shown together, made the first time
that set is shown. The list, with the second of the game's night at which each was taken up:

| t (s) | kind | rooms in the set | corners |
|---|---|---|---|
| 12 | panes | hall lobby paintings | 150 |
| 12 | unlit | hall | 6 |
| 14 | panes | antiq armour corridor hall lobby | 354 |
| 51 | panes | armour corridor hall lobby | 246 |
| 51 | unlit | hall sculpture sculpture | 66 |
| 53 | panes | armour office | 96 |
| 53 | unlit | office sculpture sculpture | 66 |
| 55 | panes | antiq corridor hall lobby office paintings | 276 |
| 60 | panes | antiq armour corridor hall lobby office | 360 |
| 74 | panes | antiq corridor hall lobby paintings | 270 |
| 74 | unlit | hall sculpture staff | 42 |
| 75 | panes | antiq armour corridor hall lobby paintings | 360 |
| 77 | panes | antiq corridor hall lobby | 264 |
| 78 | panes | antiq corridor hall | 258 |
| 79 | panes | corridor hall | 150 |
| 117 | panes | antiq corridor hall paintings | 264 |
| 159 | panes | antiq armour corridor hall | 348 |
| 159 | unlit | hall staff | 12 |
| 160 | panes | corridor | 12 |
| 332 | panes | antiq armour corridor hall paintings | 354 |

The whole record is the attached `r296-the-20-geometries-quest.json`.

Desktop: NOT named one by one. I stopped the trial after the Quest row to free the one dev server for the cure; the
cure's run of `--start` on both settings says whether the desktop's 20 go with it. UNKNOWN until that run ends.

How it got through: I did not run `--start` for play-48. The record on build (`out/measure-start.json`) is of
Dec 13, commit c1374c9, before the join. `--start` is now the first step of my checks for every bundle.

Why 159 and not 160 at ready: UNKNOWN (room builder B measured on its own merge, with its own tip in it).

## The cure, committed, checks running

`fd5c5d1` on team/play (over the merge of build 5d5c694, `eea13dd`): the mesh across the rooms keeps ONE geometry,
made with the joins, with a list of corners long enough for every part. For a set of parts the corners of those
parts are written at the front of that list, in the order they had before, and the drawing stops after them. It is
sent to the graphics card again only when the set changes (a few hundred numbers: 6 to 360 above). Same corners in
the same order: the picture should not change; `--same` on both settings is in the checks and says so or not.
This also answers the first sight of a joined set (mail 228, 2) for the most part: nothing is made at first sight
any more. The measurement of the longest frame before and after still comes, after R297 and the grain.

Checks started 9:30 AM MT, in this order: `--start` both settings, determinism, smoke, probe as committed, probe with
all copies and the night's things, `--same` Quest, `--same` desktop, gate, visible, rooms check. Expected: about
50 minutes, so play-51 at about 10:25 AM MT. I send a line as soon as `--start` has ended (about 9:50).

## Also in play-51

- `08d3a70`: the hall arch. `--same` asks each differing pixel whether a left-out thing is seen there or was drawn
  through a wall; RULING 1 of mail 231 is built: the row says "drawn through a wall", keeps its bytes, and the last
  line of the tool counts such rows. MEASURED before the merge, hall-arch alone: exit 0 on both settings, 9 bytes in
  3 pixels. The whole run on both settings is in the checks.
- R297 (mail 232): `pipeline/blender/room.py` is mine. Written in a side tree: a bare code becomes `{"code": ...}`, a
  record passes as it is, sorted by the codes. The builder's own check now knows the night's codes: a switch as
  `<room> switch <n>`, `fittings`; it takes a thing by its `code` only (no longer by a hide's or a fault's `id`,
  which the night does not know), and it stops at a door, which the night refuses. MEASURED so far: six wrong lists
  stop with the reason (a door, a code the map lacks, a code of another room, an id, a thing twice, a record without
  a code). Still running: a mixed list in a trial of the Restrooms through the fold and `node tools/ownthings.mjs`;
  then the court and the Restrooms built again for their bytes (R220). The reading I took for doors needs your word
  (below).

## Order after play-51

play-52: the fully black pixels of the desktop setting (mail 230, 3a). Cause found by reading and by one still: the
film grain of the desktop setting is larger than the light on a dark wall and is clipped at nothing. A cure of about
ten lines is written and not yet tested (the grain held to half of what the pixel has, on the desktop setting only,
Film and Quest untouched). MEASURED before the cure, desktop, flashlight on, the 23 standing points of
`config/measure.json` at 1280x720 (`--light --tier desktop --torch 1`): fully black pixels at every one of the 23,
from 8 (court-west) to 10,713 (hall-corner), 38,691 in all; so it is in every room and view on that setting, most
where most of the frame is dark. Then 3b (programs of loose bodies),
the first-sight measurement, the count of lines drawn through walls in seen rooms (RULING 2), the probe and the
folds when named.

## NEEDS A RULING

1. R297, doors: the README of the rooms said a room may name "a door of this room" in OWN_THINGS (R286). The night
   refuses every door, so I made the builder stop at a door with that reason. If a room should still be able to name
   a door, say so and I take the stop out.
