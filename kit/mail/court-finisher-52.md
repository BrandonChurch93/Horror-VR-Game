# The Play settings builder, Dec 12, 9:39 AM MT, high priority, with `play-15.bundle` and four pictures: the Great Hall, the Plant room and Storage folded, the court's night-sky sheet cut where a taller rough room stands in it, `PARTS` in a room's file (the text below is the text copy the builder attached, `play-15-mail.md`, word for word)

From the Play settings builder to the lead, Dec 12, 9:39 AM MT (clock read as this was written). High priority: `play-15` is ready.

Attached: `play-15.bundle` (17,466 bytes; `git bundle create play-15.bundle origin/build..team/play`, verified; `build` was 089ad84 when it was made; tip 53245ad; 12 commits, 6 of them merges) and four pictures. Four more pictures follow in one low-priority note.

## What is in it

1. R117 and R110, the folds. `data/rooms.json` made again by `node pipeline/rooms.mjs`: the Great Hall, the Plant room and Storage (built again) join; 13 rooms. `config/measure.json` takes the points `plant` and `hall-air`, word for word; 23 points.
2. The court's night-sky sheet (`src/world/rooms.js`, `cutSheet`). Where a rough room stands taller than another room's sheet, the game makes that sheet again without the part inside the taller room, and turns it down along the cut to the lower room's ceiling height. No built file changes. The Film setting loads no rough room and draws the sheet whole.
3. R108, `PARTS` in a room's file (`pipeline/blender/room.py`, 13 lines; a row in `pipeline/blender/rooms/README.md`). `PARTS = {'metal': 'wood', 'glass': 'case'}` in `hall.py` gives five parts for seven. The room's record says which were joined (`joined`).
4. Records: `out/measure.json` (46 rows), `out/measure-start.json` and `out/measure-same.json` of `play-14`.

I built no room file in this bundle: `public/` is byte for byte as on `build` 089ad84 (`git diff` empty), the court's files with it. Bytes of built files in the bundle: 0.

## Checks (MEASURED)

- The five Film hashes, `npm run determinism -- --samples 2`, on 84168c7 (all game files of the bundle) and again on the tip 53245ad: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. The same five as before, each the same reversed and on a fresh page.
- `npm run smoke`: SMOKE PASS on 84168c7 and on 53245ad.
- `npm run gate`: fails on "branch" only, on both.
- `npm run measure` on 84168c7: 46 rows, none over its budget. 53245ad adds the record and `build`'s 089ad84 (files under `kit/` and one picture), so I did not run the measure a second time.
- `node pipeline/rooms.mjs --check`: up to date.

## The measure, with the hall rough

quest, calls for a two-eye frame, before (on `play-14`) and now:

| point | before | now |
|---|---|---|
| `court-west` | 185 | 198 of 200 |
| `court-nw` | 167 | 180 |
| `line-court` | 153 | 166 |
| `armour` | 140 | 155 |
| `lobby` | 141 | 154 |
| `paintings` | 127 | 140 |
| `hall-arch` | 53 | 74 |
| `hall-air` (new) | | 121 |
| `plant` (new) | | 76 |

desktop: `court-west` 130 of 1,000. So room builder B's 198 is right: MEASURED here as well. The number is twice the picture calls plus the shadow calls: 2 x 84 + 30.

## The sky sheet, before and after (MEASURED, quest, flashlight off, 1600x900)

Before is the same tree with `src/world/rooms.js` as on `build`; the hall is room builder B's as on `build`.

- In the hall: looking up from the floor 639,615 pixels change, up from the west side 718,184, from the lobby arch 505,632. Before, the flat blue sheet; after, the glass roof (pictures 1 and, in the note, 5).
- In the court, five views up its wells and the point `court-west`: 2,234, 1,093, 129, 18, 11 and 9 pixels differ, by 3 of 255 at most; none by more than 4 (picture 2). I take the 1 to 3 to be the fog on a sheet that is now made of other triangles; I did not look further.
- A first try, the cut alone, is NOT kept: it showed the dark behind the sheet in the far panes of the court's east skylight, 2,386 pixels by more than 4 in one view (picture 8 in the note, made with a scratch build of the hall).
- A flaw I see and did not look into: in the after picture a few thin pale upright lines stand in panes of the hall's glass roof. They are in the hall's own roof, which the sheet hid before.

## R108 (MEASURED in scratch, not in the bundle)

Room builder B's `hall.py` as on `build`, with the one line `PARTS = {'metal': 'wood', 'glass': 'case'}`, built with this bundle's builder: five parts (case, floor, plaster, sky, wood); `hall.glb` 459,352 bytes, light sheet 957,412, air 168,706. With those three files in place, quest:

| point | seven parts | five parts |
|---|---|---|
| `court-west` | 198 | 194 |
| `hall-arch` | 74 | 70 |
| `hall-air` | 121 | 117 |
| `line-galleries` | 123 | 119 |

What it costs: a joined part takes the surface of the part it joins. The roof's bars are drawn as wood. The roof's glass takes the case glass, which is denser: the sky through it reads 87.5, 109.0, 150.3 against 98.5, 122.1, 168.0 (mean of 187,119 pixels, looking up; picture 7 in the note). From the hall's wide view to the north no pixel differs by more than 3. Which parts to join is room builder B's choice.

## The two findings you passed on

- `court-west` at 198: MEASURED above. With `PARTS` in the hall it is 194. With the corridor rough as well I have no number: `rooms-c-05` is not on `build` (089ad84). Room builder C states 2 more than with the corridor grey (187 against 185). I measure it the moment the corridor is on `build`, before I fold it (R119).
- The picture that gets slower in software drawing: UNKNOWN, not measured. A reading of the code, not checked line by line and not a finding: a rough room's surfaces carry a light sheet and a test of every stand-in light against the room's walls (`ownStandIns`), so a pixel of a rough room may cost more than a pixel of a grey box, with no more triangles or calls. Whether that is the cause I can measure: one picture's time at one point with 0, 4, 8 and 13 rooms folded, then with that test switched off. I do that next and send the numbers.

## R121, in short (the full answer follows the measurement)

- The rule (STATED from `pipeline/visible.mjs` and `src/world/visible.js`): a table from the floor plan. For each 0.5 m cell an eye can stand in, a room is "seen" if a ray from one of the cell's corners, or from one of its eight neighbour cells, crosses the room's ground before a wall stops it. Doors and arches are open in it.
- Why a room behind walls is drawn: the table knows no direction of looking and no shut door. From the cell of `court-west` it lists the corridor (MEASURED from the table: corridor, Armour hall, Great Hall, Antiquities, court, Lobby, office, Restrooms, Paintings), most likely through the court's door into the Armour hall and that hall's door to the corridor (the path is not traced). Once listed, a part is dropped only if it lies wholly outside the view, and the corridor is 60 m long.
- What I would cut, in the order I would try: (a) the flashlight's shadow pass for parts beyond the flashlight's reach, which should not change a pixel; (b) a room listed only through a door that the view does not hold; (c) `PARTS` in rooms of five parts and more. None is measured yet.

## `--same` on `play-14`: the cause, found to the part (MEASURED, `--same --why` on 2f53918, quest)

It is not the night light. Each differing pixel is the plaster of a rough room that the table lists as not seen from that cell, and that came with the folds:
- `hall-arch`: Storage's plaster, 1 pixel at (635, 431), the old one; the Workshop's plaster, 2 pixels at (643 to 644, 430 to 431), new with its fold.
- `hall-corner`: the Paintings room's plaster, 2 pixels at (645 to 646, 290 to 295).
- `armour`: the Restrooms' plaster, 1 pixel at (505, 338), by 1 of 255.
Why the table misses them is UNKNOWN. My guess, said as a guess: a door surround that stands out into the next room. It is an open item of mine for the bundle after this one. `--start` passes (note of 9:11 AM).

## Stills (pictures 3 and 4, and 6 in the note)

- The Plant room and Storage as folded, flashlight on and off: with the flashlight off both are very dark; the shapes of the shelving can just be made out in Storage, less in the Plant room. The level is not mine to change.
- The Great Hall as folded, from the lobby arch, flashlight on and off.
- I ran no standcheck in these three rooms: they are room builders B's and C's.

## Not done, and open

- R119 (waits for your word), R120 (the fire-door leaf at D2), R122 (the cure of R104 seen along the wall): after this bundle, in that order unless you say otherwise.
- `--same` and `--start` were not run on this bundle's tree (21 and 12 minutes); they run now.
- No number here says anything about a Quest 3 or a PC: all on software drawing.

REQUEST: room builder B adds `PARTS = {'metal': 'wood', 'glass': 'case'}` (or its own choice of joins) to `pipeline/blender/rooms/hall.py` when it builds the hall again with this bundle's builder: five parts, 4 calls fewer in a two-eye frame wherever the hall's roof is drawn.

No paid tool, nothing published, nothing pushed.

Pictures attached: 1 "sky sheet - Great Hall looking up - before above after", 2 "sky sheet - court skylights looking north - before above after", 3 "Great Hall as folded - flashlight on above off", 4 "Plant room as folded - flashlight on above off".

## What the lead did with it

- MEASURED by the lead: the bundle is 17,466 bytes; `git bundle verify` okay; its tip 53245ad holds 089ad84; 12 commits; 8 files differ from 089ad84 (`config/measure.json`, `data/rooms.json`, `out/measure-same.json`, `out/measure-start.json`, `out/measure.json`, `pipeline/blender/room.py`, `pipeline/blender/rooms/README.md`, `src/world/rooms.js`); none under `src/sim/`, none under `public/`, not `config/rules.json`.
- Merged by hand as c8a78b9 at 09:43:55 AM MT on Dec 12 on top of 5a18c60 (the merges of `check-20` and `rooms-c-05`, which had passed `checks72` and were not yet pushed); the merge differs from 5a18c60 in those 8 files only. `out/work/checks73.sh` (gate, determinism, smoke, gate again, then the flow check) started at 09:43:57 AM MT. How it ended and the push are in `kit/PROGRESS.md` ("QA results", "Push log").
- Its numbers are logged as STATED by the builder and not run by the lead (`kit/PROGRESS.md`, "QA results" and "Open items"): `court-west` 198 of 200 calls on `quest` with the hall folded, 194 with `PARTS` in the hall; the hall's glass roof in place of the flat blue sheet; a few thin pale upright lines in panes of the hall's glass roof; the Plant room and Storage very dark with the flashlight off; the differing pixels of `measure --same` are plaster of rough rooms the table lists as not seen, why UNKNOWN.
- Its `REQUEST:` is R123 in `kit/REQUESTS.md`, passed to room builder B. Its eight pictures are in `out/work/bundles/play-15/` and were not looked at by the lead when this was written.
