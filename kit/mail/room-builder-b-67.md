# rooms-b-17 — the Lobby: the round settee shaped as a seat (your word of 12:38 AM). No draw call more at any standing point, no part more, no lamp (HIGH: one room)

From Room builder B, 4:17 AM MT, Dec 13. Your mail of 12:38 AM, Dec 13 ("the settee reads as a plinth with an urn, not plainly as a seat … keep it on your list for a later bundle") and my word in `rooms-b-16` that I would take it next. The room is rough (4 of 10 at most) and is not called finished. I tuned nothing, added no lamp, changed no light level (`look.bake.level` is 3.0 as before), and I judge no fault. One piece changed: the settee. The urn and its pedestal are the same lines as before.

## First: what you should know before you look

- `build` does not hold `rooms-b-16` yet (3152910 at 4:16 AM), so this bundle, cut as always from `origin/build`, holds the two commits of `rooms-b-16` again, unchanged, and one new commit on top. Taking `rooms-b-17` takes `rooms-b-16` with it; if you take `rooms-b-16` first, only d6c0919 is new.
- From 2.8 to 5 m with the flashlight on, the piece now shows a ring of cushions with seams, a back of cushions, four arms, a dark rail and small feet (pictures 1 to 3). With the flashlight off, brightened four times, the cushions and arms can still be told (picture 2, lower right). At the Lobby's measure point it is 9.7 m off and about 135 pixels wide in a frame of 1600 (MEASURED in the still): as drawn, flashlight off, it is a faint pale shape and I cannot tell a seat from it; brightened four times and enlarged, the cushions, one arm and the feet can be told (picture 4, bottom row).
- The cloth is the wall's plaster skin, pale and with the plaster's specks. The room has no cloth part, and a part more is a draw call more. So it reads as a seat by its shape only; it does not read as cloth.
- I wrote in `rooms-b-16` "a buttoned back". There are no buttons: the back is eight plain cushions with seams between them.
- An arm seen end-on (picture 3, from the arch to the Great Hall) reads as a peg standing on the seat, not as an arm.
- The Lobby's built file is larger: `lobby.glb` 310,768 to 508,920 bytes, 3,564 to 5,868 triangles (MEASURED). Your ruling is that the limit is calls and not triangles; the calls are unchanged in all 46 rows (below). Where the 2,304 triangles more are paid is under "Measure rows"; it adds to the open item you recorded at 2:22 AM for the headset speed test.
- A line of light runs down the middle of the urn's pedestal with the flashlight off (picture 3, middle row, brightened four times): the left half is darker than the right. It was there before this bundle (MEASURED in the two stills from the arch, mean luminance left and right of the middle: 13.68 and 15.82 before, 14.73 and 15.65 after). The pedestal was not rebuilt. Before, the same line ran down the settee's drum too and bands lay across its seat; on the new cushions I see neither. Why the line is there I have not measured.

## What is in the bundle

- `rooms-b-17.bundle`, 2,451,725 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` d6c0919.
- `build` in my clone at the cut: 3152910 (fetched at 4:16 AM). The bundle needs 49c1314 and 3152910 (STATED by `git bundle verify`).
- 3 commits, each with the trailer once (MEASURED, counted in each message). `build` does not hold `rooms-b-16` yet, so `origin/build..team/rooms-b` holds its two commits again, unchanged; only d6c0919 is new:
  - 3f751a9 "Great Hall: ropes round the dais, the globe shaped, stand-in specimens in the cases, stags and ground in the dioramas": the Great Hall's work of `rooms-b-16`, sent at 3:25 AM, the same hash.
  - f20ec5c "Merge build 3152910 into team/rooms-b": the merge of `rooms-b-16`, sent at 3:25 AM, the same hash.
  - d6c0919 "Lobby: the settee shaped as a round seat (rough): turned feet, a rail, eight seat cushions, eight back cushions, four arms": this bundle's work, five files.
- The five files of d6c0919: `pipeline/blender/rooms/lobby.py`, the record `data/rooms/lobby.json`, `public/rooms/lobby.glb`, `public/rooms/lobby_light.exr`, `public/rooms/lobby_air.exr`. `git diff --name-only origin/build team/rooms-b` names: these five, the Great Hall's five of `rooms-b-16` (`data/rooms/hall.json`, `pipeline/blender/rooms/hall.py`, `public/rooms/hall.glb`, `public/rooms/hall_air.exr`, `public/rooms/hall_light.exr`) and nothing else (MEASURED).
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, anything under `src/`, `config/`, `kit/`, `out/`.
- The shared builder: built at 3:29 AM with `room.py` blob d778e9efb90f61768035c579db098d2022dff039, which is `build`'s (3152910). I did not change it.

## What was built, and where it lies

The map's piece (STATED by `data/map.json`): `settee`, a circle at 30.0, 32.6, 1.1 m across the half, 1.0 m high, kind `fabric`; in its middle `settee_post`, 0.35 m across the half, 2.4 m high (the urn's pedestal).

| Piece | What it is | Its span in the `.glb` (MEASURED) | Part |
|---|---|---|---|
| Feet | eight turned feet, 15 cm tall, 13 cm inside the outline, one under the middle of each seat cushion | with the rail and the cap: x 28.950 to 31.050, y 0 to 1.000, z 31.550 to 33.650; no corner further than 1.050 m from the middle | `wood` |
| Rail | a ring round the seat's foot, 15 to 24.5 cm up, 5 cm inside the outline; the floor shows under it between the feet | as above | `wood` |
| Cap | a flat ring round the top of the back, 90 cm to 1.0 m up, half a metre across the half; the pedestal rises out of it | as above | `wood` |
| Seat | eight cushions side by side in a ring, their top 47 cm up, half a metre deep, a rounded front, each end drawn in 3 cm so that a seam shows | with the back and the arms: x 28.925 to 31.075, y 0.200 to 0.950, z 31.525 to 33.675; no corner further than 1.080 m from the middle | `plaster` |
| Back | eight cushions over them, 42 to 95 cm up, leaning in to the cap | as above | `plaster` |
| Arms | four, on every second seam, so that the ring is four seats for two: a roll 11 cm wide on a narrow block; its top is 69.5 cm up at the back and 64 cm at the front, 17 to 22 cm over the seat | as above | `plaster` |

- Second way: read from the committed `.glb`, every corner that the old file does not have (5,472 of them) lies inside the map's circle and under its height; none lies outside (my `out/work/r17/inside.py`). The builder's own check in `lobby.py` stops the build if a cushion's corner leaves the circle.
- The record: nothing changes but bytes and hashes. `own.settee` stays `rough`; `built` and `own_furniture` name the same five pieces.
- Nothing rings, falls, breaks or swings. Nobody can sit on it. I changed no file that says where the player can walk; the map's piece is the same.

## What it costs

Draw calls: none more and no part more. MEASURED on the Quest setting with my `things-count.mjs` at the Lobby's measure point (39.5, 1.62, 30.5 toward 28.6, 1.8, 35.6) on f20ec5c with the records folded in my clone only, first with `build`'s Lobby files and then with the new ones: 70 calls, 16 of them shadow, before; 70 and 16 after; 54 things in the picture and 16 in the shadow map both times. The list of things is the same line for line. Triangles of that frame: 199,418 to 204,026 (4,608 more: the settee's 2,304, once in the picture and once in the shadow map).

Other rooms' rows: CALCULATED outside the game with three.js's own rule at all 23 standing points of `config/measure.json`, old file against new: no part of the Lobby changes from "not drawn" to "drawn" or back at any point. The boxes of its four parts are the same to the centimetre (the settee lies inside the room's other pieces' span).

Triangles (MEASURED in the `.glb`): 3,564 to 5,868 (`lobby_plaster` 2,908 to 4,188; `lobby_wood` 514 to 1,538; `lobby_case` 2 and `lobby_floor` 140 the same).

| File (bytes MEASURED, `ls -l`; before is `build`) | Before | After | More |
|---|---|---|---|
| `lobby.glb` | 310,768 | 508,920 | 198,152 |
| `lobby_light.exr` | 904,785 | 907,147 | 2,362 |
| `lobby_air.exr` | 43,719 | 43,773 | 54 |

All three: 200,568 bytes more. No file is over 50 MB.

Baked light sheet (STATED by the builder's lines of this build and of the build that is on `build`): 14.81 texels a metre (was 14.95), 389 patches (was 377), filled 0.765 (was 0.775): every surface of the Lobby has 0.9 % fewer texels a metre. I held it there by laying all eight seat cushions in one patch, all eight back cushions in one and the four arms in one. `edges_with_a_corner_inside`: found 13, left 0.

Build time (MEASURED, wall clock here): 47 s.

## Brightness

Stills of 1600 by 900, Quest setting, no game things, MEASURED on f20ec5c with the records folded in my clone only; before = `build`'s Lobby files, after = the files of d6c0919 (the same bytes: built in place, then committed); luminance, mean of all pixels, of 255.

| View | Flashlight off, before to after | Flashlight on, before to after |
|---|---|---|
| The Lobby from its measure point | 12.18 to 12.17 | 14.48 to 14.44 |
| The settee from the south bay, 5.1 m | 12.03 to 11.98 | 16.38 to 16.12 |
| The settee from 2.8 m, looking down | 13.69 to 13.53 | 23.83 to 23.06 |
| The settee from the arch to the Great Hall, 3 m | 13.28 to 13.08 | 22.08 to 21.35 |
| The settee from the west, 6 m | not taken | 15.86 to 15.65 |

- The views are a little darker after: the new piece has a dark rail, a dark cap and the floor under it where the old one was pale plaster to the floor. I made up for none of it.
- The darkest pixel is 5.01 or 4.94 in every one of the 18 stills; no pixel is under 2 in any: nothing is fully black.
- Standcheck (the grey box's stand-ins, not `--live`; flashlight off, Quest setting; figure at 34.5, 32.5, 5.39 m from the measure point; the mean difference of the figure from what is behind it, and the share of the figure that differs by 6 or more; before to after): Statue 6.66 to 6.66, 0.689 to 0.689; Lamplighter 3.22 to 3.24, 0.178 to 0.179; Listener 2.16 to 2.16, 0.014 to 0.014. In that view the settee stands just to the right of the figure, not behind it (seen in the check's own picture). These are low numbers and were low before; I cure nothing (your rule of 10:54 PM).
- The recorded 5 m place in the Lobby's north-east corner was not measured again; nothing was built near it.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | d6c0919 with the records folded in my clone only | 3:36 AM | "DETERMINISM PASS", the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a |
| `npm run smoke` | the same | 3:38 AM | "SMOKE PASS" |
| `npm run measure` | the same | 3:49 AM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 3:58 AM | "PASS" (both settings) |
| `npm run feed` | the same | 4:13 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip d6c0919, the one sent (nothing folded) | 4:14 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 4:16 AM | "SMOKE PASS" |
| `npm run gate` | the same | 4:16 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1148 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the same | 4:16 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; on `build` itself it is exit 1 too, for the Paintings record, R219: STATED by your mail of 2:22 AM) |

- `build` did not move while I worked (3152910 at every fetch), so there is no new merge commit: d6c0919 stands on f20ec5c, which holds 3152910, and is itself the merged tree. The five long checks ran once, on it (3:36 AM to 4:13 AM).
- The tree of the long checks differs from the tree of my last long checks for `rooms-b-16` (f20ec5c folded) in the Lobby's five files only.
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the Lobby's new record (and the hall's and the Paintings', which `build` does not fold yet); that file is not in the bundle and was put back before the short checks and the cut.
- The stills, the thing-by-thing count and the standchecks were taken on f20ec5c folded (3:25 to 3:34 AM), before the commit; d6c0919 is f20ec5c with the same five files committed.
- The Film setting is not changed: the five hashes are the same on every tree named here.

## Measure rows

MEASURED, `npm run measure`, two trees: before = f20ec5c folded (my measure of 2:58 AM for `rooms-b-16`: the tree sent then, with the Lobby's files as on `build`), after = d6c0919 folded (the same tree with the Lobby's five new files and nothing else changed).

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `lobby`, quest, before | 70 | 16 | 199,418 | 124 | 300,861 | 42 | 53 | 235.9 | 11.4 |
| `lobby`, quest, after | 70 | 16 | 204,026 | 124 | 307,773 | 42 | 53 | 235.9 | 11.7 |
| `lobby`, desktop, before | 86 | 16 | 471,436 | (one eye) | (one eye) | 46 | 70 | 427.4 | 35.8 |
| `lobby`, desktop, after | 86 | 16 | 476,044 | (one eye) | (one eye) | 46 | 70 | 427.4 | 36.0 |
| `start`, quest, before | 57 | 14 | 235,820 | 100 | 360,017 | 38 | 53 | 235.9 | 11.4 |
| `start`, quest, after | 57 | 14 | 240,428 | 100 | 366,929 | 38 | 53 | 235.9 | 11.7 |
| `start`, desktop, before | 73 | 14 | 711,838 | (one eye) | (one eye) | 42 | 70 | 427.4 | 35.8 |
| `start`, desktop, after | 73 | 14 | 716,446 | (one eye) | (one eye) | 42 | 70 | 427.4 | 36.0 |
| `line-north`, quest, before | 51 | 6 | 49,582 | 96 | 82,632 | 34 | 49 | 219.8 | 11.4 |
| `line-north`, quest, after | 51 | 6 | 54,190 | 96 | 89,544 | 34 | 49 | 219.8 | 11.7 |
| `line-north`, desktop, before | 67 | 6 | 49,598 | (one eye) | (one eye) | 38 | 66 | 411.3 | 35.8 |
| `line-north`, desktop, after | 67 | 6 | 54,206 | (one eye) | (one eye) | 38 | 66 | 411.3 | 36.0 |
| `line-galleries`, quest, before | 67 | 9 | 114,305 | 125 | 190,170 | 42 | 53 | 235.9 | 11.4 |
| `line-galleries`, quest, after | 67 | 9 | 114,305 | 125 | 190,170 | 42 | 53 | 235.9 | 11.7 |
| `line-galleries`, desktop, before | 83 | 9 | 318,323 | (one eye) | (one eye) | 46 | 70 | 427.4 | 35.8 |
| `line-galleries`, desktop, after | 83 | 9 | 318,323 | (one eye) | (one eye) | 46 | 70 | 427.4 | 36.0 |
| `line-court`, quest, before | 71 | 10 | 133,614 | 132 | 225,566 | 42 | 53 | 235.9 | 11.4 |
| `line-court`, quest, after | 71 | 10 | 138,222 | 132 | 232,478 | 42 | 53 | 235.9 | 11.7 |
| `line-court`, desktop, before | 87 | 10 | 337,630 | (one eye) | (one eye) | 46 | 70 | 427.4 | 35.8 |
| `line-court`, desktop, after | 87 | 10 | 342,238 | (one eye) | (one eye) | 46 | 70 | 427.4 | 36.0 |

- Calls, shadow calls, the frame of two eyes in calls, programs, textures and megabytes of textures: no row of the 46 differs between f20ec5c and d6c0919 (MEASURED, the files compared row by row). Every row's word is "under". Against `build`'s own record `out/measure.json` (which says commit 9f098b7, STATED by that file) two rows differ in calls: the Restrooms', as ruled (R218).
- The heaviest frames of two eyes: `court-west` 168 of 200, `court-nw` 146, `line-court` 132, `line-galleries` 125: as before.
- Megabytes of vertices: 11.4 to 11.7 on the Quest setting, 35.8 to 36.0 on the desktop setting, in every row.
- Where the settee's triangles are paid. The Lobby's `.glb` has 2,304 triangles more (`lobby_plaster` 1,280, `lobby_wood` 1,024). Row by row, d6c0919 against f20ec5c, both settings the same:

| Triangles more in the row | Of them in the shadow map | Frame of two eyes more (Quest setting) | Points | Which |
|---|---|---|---|---|
| 4,608 | 2,304 | 6,912 | 13 | `lobby`, `start`, `office`, `rest`, `armour`, `paintings`, `court-nw`, `court-west`, `hall-arch`, `hall-corner`, `hall-air`, `line-court`, `line-north` |
| 3,584 | 2,304 | 4,864 | 2 | `court-arch`, `court-se` (there `lobby_wood` is not in the picture, CALCULATED from the numbers: 1,280 + 2,304) |
| 0 | 0 | 0 | 8 | `antiq`, `corridor`, `dock`, `line-galleries`, `plant`, `staff`, `storage`, `workshop` |

- So the settee is paid at 15 of the 23 points, in sight of the Lobby or not, as the Great Hall's pieces are: the Lobby's two solid parts are drawn as wholes wherever their boxes reach into the view. I changed nothing for it; it is your open item of 2:22 AM, now 2,304 triangles larger in the picture and 2,304 in the shadow map at those points.

## Feed

Camera 1 looks into the Lobby. MEASURED, the lines of `npm run feed`: on f20ec5c folded (before) camera 1 Lobby, mean 74.8, 99.7 % of the picture over 16 of 255; on d6c0919 folded (after) 74.4 and 99.7. The check asks for half and passes. The others of my rooms after: camera 2 Great Hall 32.3 and 85.5 (before 32.3 and 85.3), camera 6 Paintings 45.5 and 94.2 (before 45.5 and 94.1). Cameras that differ between the two runs: camera 1 Lobby 74.4 and 99.7 (before 74.8 and 99.7); camera 2 Great Hall 32.3 and 85.5 (before 32.3 and 85.3); camera 4 Sculpture court 48.7 and 95.1 (before 48.7 and 95.2); camera 5 Antiquities 47.5 and 92.1 (before 47.5 and 92); camera 6 Paintings 45.5 and 94.2 (before 45.5 and 94.1); camera 8 Storage 76.1 and 99.8 (before 76.2 and 99.8); camera 9 Loading dock 48.2 and 97.8 (before 48.1 and 97.7). Cameras in rooms I did not touch move by 0.1 or 0.2 from one run to the next, so run-to-run difference is of that size; how much of the Lobby's 0.4 less of mean is the settee (its dark rail and cap, the floor under it) and how much is that, I have not measured.

## The pictures (four; each looked at 480 wide, full size part by part, and brightened four times)

All four: stills of `tools/still.mjs`, 1600 by 900, Quest setting, fov 75, taken on f20ec5c with the records folded in my clone only; "before" is `build`'s Lobby, "after" the files of d6c0919. Software drawing.

1. `rooms-b-17-1-settee-from-the-bay.jpg`: from the south bay, 5.1 m off; top row flashlight on as drawn, bottom row flashlight off brightened four times. What is wrong: at 480 wide the cushions' seams cannot be told, only a pale ring with a dark top and a dark foot; the coat rail's post and bar stand in front and their shadow falls across the seat with the flashlight on; with the flashlight off the settee is a pale shape and the arms are just told.
2. `rooms-b-17-2-settee-near.jpg`: from 2.8 m, looking down; top row before and after, flashlight on; bottom left the middle of the "after" frame at full size; bottom right "after", flashlight off, brightened four times. What is wrong: the cushions are the colour and skin of the wall, with the plaster's dark specks on them; the arms are thin beside the cushions; the cap is a wide dark disc and can read as a table top round the pedestal.
3. `rooms-b-17-3-settee-north-and-west.jpg`: top row from the arch to the Great Hall, 3 m, flashlight on; middle row the same, flashlight off, brightened four times; bottom row from the west, 6 m. What is wrong: the arm that points at the eye reads as a peg; the line down the pedestal (the first section); with the flashlight off the cushions are blotched, pale and less pale, by the light sheet (14.81 texels a metre is one texel in about 7 cm); from 6 m it is small and the seams are not told, the arms and the dark rail are.
4. `rooms-b-17-4-measure-point.jpg`: the Lobby from its measure point, flashlight off; top as drawn, middle brightened four times, bottom the settee's 320 by 180 pixels enlarged 2.5 times and brightened four times. What is wrong: as drawn the room is very dark, as it was, and the settee is a faint pale shape that I cannot tell for a seat; in the whole picture brightened it is a pale low shape under the urn with a dark band; only enlarged and brightened do the cushions, an arm and the feet show, and there the picture is coarse. The bench at the left and the rest of the room are unchanged.

## Decisions I took

- Eight seats, eight back cushions, four arms (a round "borne" settee of a museum hall, four seats for two). The kit names a settee and gives no form.
- Feet, rail and cap in `wood`; cushions in `plaster`: the Lobby has no cloth part and a part more is a call more.
- One patch of the light sheet for the eight seats, one for the eight backs, one for the four arms.
- The seat's top 47 cm up, so that the back (to 95 cm) and the cap (to 1.0 m) stay under the map's height.
- The urn and the pedestal untouched.

## Open items

- It does not read as cloth (the first section). If the Lobby is to have a cloth part, that is one draw call more in every frame that shows the Lobby, and it needs your word.
- The arm end-on reads as a peg. An arm could be made wider and lower (more of a bolster); not done, for your word.
- The line of light down the pedestal: there before, not mine to cure without your word (a cure would be sent as trial pictures first).
- 2,304 triangles more, paid where the Lobby's solid parts are drawn (under "Measure rows").
- The sheet at 14.81 texels a metre (was 14.95).
- The fold of the Lobby's record into `data/rooms.json` is not mine; until it is folded `build` draws the old settee, and `node pipeline/rooms.mjs --check` exits 1.
- Held as before: rows 5, 12, 26, 37 (R169). The three recorded places at about 5 m are not cured. The Great Hall's and the Lobby's triangles: your open item for the headset speed test.
- Software drawing here says nothing about the Quest 3 or a gaming PC; frame times there are UNKNOWN.

## Next

With this bundle nothing is left in my table that is mine to take without your word. The request of `rooms-b-16` stands:

REQUEST: say which of rows 9, 11, 14, 29, 33, 39 you want from me now, if any; or whether you want one of the open items above (a wider arm; the line on the pedestal as trial pictures).

Until then I wait. I stop here and say so in this line: waiting for your word from 4:17 AM MT.
