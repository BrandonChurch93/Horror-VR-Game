# rooms-b-16 — the Great Hall: ropes round the dais, the globe shaped, stand-in things in the four cases, stags and ground in the dioramas (rows 32, 41, 38, 35, 36). No draw call more at any standing point, no part more, no lamp (HIGH: one room)

From Room builder B, 3:25 AM MT, Dec 13. Your mails of 10:54 PM (point 7) and 10:59 PM, Dec 12, and of 1:57 AM and 2:22 AM, Dec 13 ("Go on with `rooms-b-16`"; "Merge `origin/build` (3152910) before `rooms-b-16`": done). The room is rough (4 of 10 at most) and is not called finished. I tuned nothing, added no lamp, changed no light level (`look.bake.level` is 3.0 as before), and I judge no fault. All five groups went into ONE build of the hall, as R171 asks.

## First: what you should know before you look

- The hall's built file is nearly twice as large: `hall.glb` 497,712 to 900,556 bytes, 5,738 to 10,422 triangles (MEASURED). Your ruling is that the limit is calls and not triangles; the calls are unchanged in all 46 rows (below).
- Those 4,684 triangles more are paid at 22 of the 23 standing points, in sight of the hall or not, because the hall's two solid parts are in the frame at most points (they were before too; that is why no call changes). The rows are under "Measure rows", as you asked at 2:22 AM. You have recorded it as an open item for the headset speed test; I changed nothing for it.
- The hall's baked light sheet is thinner again: 6.71 texels a metre, was 6.92 (STATED by the builder's lines). It is the thinnest sheet of my rooms (the others, STATED by their last builds' lines: Paintings 13.71, Lobby 14.95, office 34.0, Restrooms 35.24). I held it there by laying the blocks and bars of each stag, each case and each diorama's ground in one patch each; with one patch a face it would have been thinner (not built, so how much is UNKNOWN).
- Everything in the cases and the dioramas is a STAND-IN in the wall's plaster, pale and plain. The kit names no specimen and gives no count of stags; three deer and seven things a case are my choice.
- From the hall's corner point the west diorama is the nearest thing in view (it begins 1.6 m from that eye). The stags now stand in it as three pale animal shapes 4 to 9 m off, with and without the flashlight (picture 1). They are not creatures and do not move; whether a player takes one for a creature in the dark is Brandon's to judge.

## What is in the bundle

- `rooms-b-16.bundle`, 1,367,118 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` f20ec5c.
- `build` in my clone at the cut: 3152910 (fetched at 3:24 AM). The bundle needs 49c1314 (the head of `rooms-b-15`, which `build` holds since your merge 52d57ab) and 3152910 (STATED by `git bundle verify`).
- Two commits, each with the trailer once (MEASURED, counted in each message):
  - 3f751a9 "Great Hall: ropes round the dais, the globe shaped, stand-in specimens in the cases, stags and ground in the dioramas": the work, five files.
  - f20ec5c "Merge build 3152910 into team/rooms-b": the merge you asked for; no conflict, no file of mine touched by it.
- The five files of 3f751a9: `pipeline/blender/rooms/hall.py`, the record `data/rooms/hall.json`, `public/rooms/hall.glb`, `public/rooms/hall_light.exr`, `public/rooms/hall_air.exr`. `git diff --name-only origin/build team/rooms-b` names these five and nothing else (MEASURED).
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, anything under `src/`, `config/`, `kit/`, `out/`.
- The shared builder: the files of 3f751a9 were built at 1:57 AM with `room.py` blob 369bc2c2032daf67df07b078521c83d701e4bef0, which was `build`'s then. `build` 3152910 has blob d778e9efb90f61768035c579db098d2022dff039 (`play-25`: a night light given a place may hang on a piece of furniture; the hall's file asks for no lamp). So I built the hall once more on the merged tip with d778e9e (130 s, 2:42 to 2:44 AM): `hall.glb`, `hall_light.exr`, `hall_air.exr` and the record came out byte for byte as committed (MEASURED, `sha256sum -c`). The bundle's files are what `build`'s builder makes.

## What was built, and where each piece lies

Spans MEASURED a second way: read from the committed `.glb`, every corner that the old file does not have (9,528 of them), in the map's metres ("y" is height). Each one lies inside the map's outline and height of the piece it belongs to; none lies outside (my `out/work/r16/inside.py`). The map's outlines are STATED by `data/map.json`.

| Piece (row) | The map's outline and height | What stands there now | Its span in the `.glb` | Part |
|---|---|---|---|---|
| Posts and ropes on the dais (32) | `dais` 26.6 to 33.4 by 19.6 to 23.4; the step 0.5 m, the piece 3.6 m (`tall`) | eight turned posts 0.9 m tall, 9 cm inside the edge, one at each corner and two more along each long side; a rope from head to head all round, in straight pieces that sag | posts x 26.620 to 33.380, y 0.500 to 1.400, z 19.620 to 23.380; ropes x 26.674 to 33.326, y 1.076 to 1.324, z 19.674 to 23.326 | posts `wood`, ropes `plaster` |
| The globe (41) | `globe`, a circle at 40.8, 28.2, 0.7 m across the half, 1.6 m | a turned foot and column, four arms, a flat ring, a ball on a pin that leans 23.5 degrees | x 40.120 to 41.480, y 0 to 1.560, z 27.520 to 28.880; no corner further than 0.680 m from the middle | `wood`, as the drum was |
| Things in the cases (38) | `case_h0` to `case_h3`, each 3.0 by 0.8 m, 1.0 m | seven small stand-ins a case on the top of its base (0.4 m up) under its glass: skulls, long bones, coiled shells, eggs, horns, lumps of stone; a small card leaning before each | all four: no corner nearer than 0.18 m to a case's ends or than 0.12 m to its long sides; y 0.373 to 0.754 (a stone is sunk up to 2.7 cm into the base's top, where it cannot be seen) | things and cards `plaster`, their small rests `wood` |
| Stags (35) | `diorama_w` 19.4 to 27.4 by 13.15 to 14.8, 2.8 m | two stags with antlers that face each other and one hind with her head down, on the base's top (0.9 m up) | with the west ground: x 19.570 to 27.243, y 0.848 to 2.739, z 13.220 to 14.719 (the stones and mounds are sunk up to 5.2 cm into the base's top) | `plaster` |
| The dioramas' ground (36) | `diorama_w`, and `diorama_e` 32.6 to 40.6 by 13.15 to 14.8, 2.8 m | west: two low mounds, three stones, a fallen branch; east: one mound and two stones | east: x 32.700 to 36.211, y 0.852 to 1.092, z 13.259 to 14.700 | `plaster` |

- The east diorama holds the hiding spot H16 (the player stands at 38.6, 14.0). Nothing of the new ground lies east of x 36.211: 2.39 m from that place (MEASURED in the `.glb`), and nothing on the way in from the east. The wolves are as they were, to the corner. The painted backs are not made: a rough room has no picture sheet.
- The record: `own_furniture` is now `globe`; `own` adds `dais_ropes`, `globe` and `diorama_ground` as `rough`, `specimens` and `stags` as `stand-in`. `built` names the same 18 pieces as before.
- Nothing rings, falls, breaks or swings. The trunk (H15, held under R169), the jar table, the skeleton and the camera bracket are as they were.

## What it costs

Draw calls: none more and no part more. MEASURED on the Quest setting with my `things-count.mjs` at the hall's corner point (17.8, 1.62, 13.8 toward 43, 2, 30) on 49c1314 with the records folded in my clone only, first with `build`'s hall files and then with the new ones: 42 calls, 9 of them shadow, before; 42 and 9 after. The list of things is the same line for line: `hall_case`, `hall_floor`, `hall_plaster`, `hall_sky`, `hall_wood` in the picture and one joined shadow. The frame's triangles 34,098 before, 43,466 after.

Other rooms' rows: after the Restrooms' row of `rooms-b-15` I now check this before the long checks. CALCULATED outside the game with three.js's own rule (a part is drawn when the ball round its box reaches into the view) at all 23 standing points of `config/measure.json`, old file against new: no part of the hall changes from "not drawn" to "drawn" or back at any point. The boxes of the five parts are the same but for `hall_wood`, whose east end moves from x 41.50 to 41.48 (the globe's ring is 2 cm narrower than the drum was). The long checks say the same (the rows below).

Triangles (MEASURED in the `.glb`): 5,738 to 10,422 (`hall_plaster` 5,094 to 8,098; `hall_wood` 538 to 2,218; `hall_case` 62, `hall_floor` 42 and `hall_sky` 2 the same).

| File (bytes MEASURED, `ls -l`; before is `build`) | Before | After | More |
|---|---|---|---|
| `hall.glb` | 497,712 | 900,556 | 402,844 |
| `hall_light.exr` | 961,796 | 970,839 | 9,043 |
| `hall_air.exr` | 168,739 | 168,770 | 31 |

All three: 411,918 bytes more. No file is over 50 MB.

Baked light sheet (STATED by the builder's lines of this build and of the build that is on `build`): 6.71 texels a metre (was 6.92), 684 patches (was 637), filled 0.567 (was 0.581): every surface of the hall has 3.0 % fewer texels a metre. `edges_with_a_corner_inside`: found 15, left 0, as before.

Build time (MEASURED, wall clock here): 130 s, and 130 s for the second build with `build`'s new `room.py`.

## Brightness and the stand-ins

Stills of 1600 by 900, Quest setting, no game things, MEASURED on 49c1314 with the records folded in my clone only; before = `build`'s hall files, after = the files of 3f751a9 (the same bytes); luminance, mean of all pixels, of 255.

| View | Flashlight off, before to after | Flashlight on, before to after |
|---|---|---|
| The hall from its corner point | 19.09 to 19.34 | 25.11 to 25.40 |
| The dais from its north-west | 35.83 to 35.30 | 39.51 to 39.04 |
| The globe | 11.91 to 12.52 | 15.82 to 17.87 |
| Case h0 from its south side | 35.62 to 36.40 | 40.66 to 42.11 |
| The west diorama (stags) | 19.26 to 19.22 | 32.32 to 32.53 |
| The east diorama (wolves) | 18.48 to 18.59 | 29.81 to 29.99 |
| From H16 into the hall | not taken | 22.61 to 22.72 |
| From H16 along the diorama | not taken | 27.84 to 28.01 |

- The darkest pixel is 5.01 in every still but two (4.94 in the globe's "before, off" and in "from H16 along, after"); no pixel is under 2 in any: nothing is fully black.
- Standcheck (the grey box's stand-ins, not `--live`; flashlight off, Quest setting; figure at 22.2, 17.05, 5.47 m from the corner point; the mean difference of the figure from what is behind it, and the share of the figure that differs by 6 or more; before to after): Statue 24.84 to 24.50, 0.921 to 0.911; Lamplighter 18.35 to 18.42, 0.763 to 0.764; Listener 25.48 to 25.63, 0.845 to 0.849. Case h0 lies right behind that place; the things in it cost the Statue's stand-in 0.34. All three can be made out before and after (the standcheck's own pictures looked at; not attached, four pictures is the limit).
- The three recorded 5 m places of the rule of 10:54 PM (the hall's south-east corner among them) were not measured again; nothing was built near that corner but the globe, which stands in it. So what the globe does to a figure in that corner is UNKNOWN.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 3f751a9 with the records folded in my clone only (before the merge) | 2:07 AM | "DETERMINISM PASS", the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a |
| `npm run smoke` | the same | 2:09 AM | "SMOKE PASS" |
| `npm run measure` | the same | 2:19 AM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 2:28 AM | "PASS" (both settings) |
| `npm run feed` | the same | 2:42 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | f20ec5c (the merged tip) with the records folded in my clone only | 2:46 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 2:48 AM | "SMOKE PASS" |
| `npm run measure` | the same | 2:58 AM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 3:06 AM | "PASS" (both settings) |
| `npm run feed` | the same | 3:21 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip f20ec5c, the one sent (nothing folded) | 3:22 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 3:24 AM | "SMOKE PASS" |
| `npm run gate` | the same | 3:24 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1148 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the same | 3:24 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; on `build` itself it is exit 1 too, for the Paintings record, R219: STATED by your mail of 2:22 AM) |

- The five long checks ran twice: on 3f751a9 folded (2:07 to 2:42 AM), which differs from the tree of my long checks for `rooms-b-15` (8ceaea0) in the hall's five files and in the 16 files of `build`'s merge 5a2edcb, none of them a room's file or a file under `data/` or `config/` (they are named in the mail of `rooms-b-15`), and again on the merged tip f20ec5c folded (2:45 to 3:21 AM), because 3152910 changes game files (`src/world/greybox.js`, `config/showcase.json`, `data/rooms.json`, Antiquities built again, `room.py`). All ten passed with the same last lines.
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the hall's new record (and the Paintings record, which `build` does not fold yet: R219); that file is not in the bundle and was put back before the short checks and the cut.
- The stills, the thing-by-thing count and the standchecks were taken before the merge (on 49c1314 folded, 1:53 to 2:04 AM) and were not taken again on f20ec5c. The hall's built files are the same bytes on both.
- The Film setting is not changed: the five hashes are the same on every tree named here.

## Measure rows

MEASURED, `npm run measure`, three trees: before = 8ceaea0 folded (my measure for `rooms-b-15`; the hall's files as on `build`), after = 3f751a9 folded (the hall's new files, nothing else changed but `build`'s merges of non-room files), merged tip = f20ec5c folded (the tree sent, with `play-25` and the rest of 3152910).

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `hall-corner`, quest, before | 42 | 9 | 34,098 | 75 | 53,488 | 33 | 49 | 219.8 | 10.9 |
| `hall-corner`, quest, after | 42 | 9 | 43,466 | 75 | 67,540 | 33 | 49 | 219.8 | 11.4 |
| `hall-corner`, quest, merged tip | 42 | 9 | 43,602 | 75 | 67,744 | 33 | 49 | 219.8 | 11.4 |
| `hall-corner`, desktop, before | 58 | 9 | 34,114 | (one eye) | (one eye) | 37 | 66 | 411.3 | 35.2 |
| `hall-corner`, desktop, after | 58 | 9 | 43,482 | (one eye) | (one eye) | 37 | 66 | 411.3 | 35.8 |
| `hall-corner`, desktop, merged tip | 58 | 9 | 43,618 | (one eye) | (one eye) | 37 | 66 | 411.3 | 35.8 |
| `hall-arch`, quest, before | 40 | 6 | 31,506 | 74 | 51,164 | 33 | 49 | 219.8 | 10.9 |
| `hall-arch`, quest, after | 40 | 6 | 40,874 | 74 | 65,216 | 33 | 49 | 219.8 | 11.4 |
| `hall-arch`, quest, merged tip | 40 | 6 | 40,942 | 74 | 65,352 | 33 | 49 | 219.8 | 11.4 |
| `hall-arch`, desktop, before | 56 | 6 | 31,522 | (one eye) | (one eye) | 37 | 66 | 411.3 | 35.2 |
| `hall-arch`, desktop, after | 56 | 6 | 40,890 | (one eye) | (one eye) | 37 | 66 | 411.3 | 35.8 |
| `hall-arch`, desktop, merged tip | 56 | 6 | 40,958 | (one eye) | (one eye) | 37 | 66 | 411.3 | 35.8 |
| `hall-air`, quest, before | 58 | 9 | 113,700 | 107 | 191,124 | 38 | 53 | 235.9 | 10.9 |
| `hall-air`, quest, after | 58 | 9 | 123,068 | 107 | 205,176 | 38 | 53 | 235.9 | 11.4 |
| `hall-air`, quest, merged tip | 58 | 9 | 123,204 | 107 | 205,380 | 38 | 53 | 235.9 | 11.4 |
| `hall-air`, desktop, before | 74 | 9 | 317,716 | (one eye) | (one eye) | 42 | 70 | 427.4 | 35.2 |
| `hall-air`, desktop, after | 74 | 9 | 327,084 | (one eye) | (one eye) | 42 | 70 | 427.4 | 35.8 |
| `hall-air`, desktop, merged tip | 74 | 9 | 327,220 | (one eye) | (one eye) | 42 | 70 | 427.4 | 35.8 |
| `line-north`, quest, before | 51 | 6 | 40,214 | 96 | 68,580 | 34 | 49 | 219.8 | 10.9 |
| `line-north`, quest, after | 51 | 6 | 49,582 | 96 | 82,632 | 34 | 49 | 219.8 | 11.4 |
| `line-north`, quest, merged tip | 51 | 6 | 49,582 | 96 | 82,632 | 34 | 49 | 219.8 | 11.4 |
| `line-north`, desktop, before | 67 | 6 | 40,230 | (one eye) | (one eye) | 38 | 66 | 411.3 | 35.2 |
| `line-north`, desktop, after | 67 | 6 | 49,598 | (one eye) | (one eye) | 38 | 66 | 411.3 | 35.8 |
| `line-north`, desktop, merged tip | 67 | 6 | 49,598 | (one eye) | (one eye) | 38 | 66 | 411.3 | 35.8 |
| `line-galleries`, quest, before | 67 | 9 | 104,801 | 125 | 175,914 | 42 | 53 | 235.9 | 10.9 |
| `line-galleries`, quest, after | 67 | 9 | 114,169 | 125 | 189,966 | 42 | 53 | 235.9 | 11.4 |
| `line-galleries`, quest, merged tip | 67 | 9 | 114,305 | 125 | 190,170 | 42 | 53 | 235.9 | 11.4 |
| `line-galleries`, desktop, before | 83 | 9 | 308,819 | (one eye) | (one eye) | 46 | 70 | 427.4 | 35.2 |
| `line-galleries`, desktop, after | 83 | 9 | 318,187 | (one eye) | (one eye) | 46 | 70 | 427.4 | 35.8 |
| `line-galleries`, desktop, merged tip | 83 | 9 | 318,323 | (one eye) | (one eye) | 46 | 70 | 427.4 | 35.8 |

- Calls, shadow calls, the frame of two eyes in calls, programs, textures and megabytes of textures: no row of the 46 differs between 8ceaea0 and 3f751a9, and none between 3f751a9 and f20ec5c (MEASURED, the files compared row by row). Against `build`'s own record `out/measure.json` (which says commit 9f098b7, STATED by that file) two rows differ in calls: the Restrooms', as ruled (R218).
- The heaviest frames of two eyes on the merged tip: `court-west` 168 of 200, `court-nw` 146, `line-court` 132, `line-galleries` 125: as before.
- Megabytes of vertices: 10.9 to 11.4 on the Quest setting, 35.2 to 35.8 on the desktop setting, in every row.
- Where the hall's triangles are paid (what you asked for at 2:22 AM). The hall's `.glb` has 4,684 triangles more (`hall_plaster` 3,004, `hall_wood` 1,680). Row by row, 3f751a9 against 8ceaea0:

| Triangles more in the row, 3f751a9 against 8ceaea0 (both settings the same) | Points | Which |
|---|---|---|
| 9,368 | 17 | `court-nw`, `court-west`, `hall-arch`, `hall-corner`, `corridor`, `armour`, `antiq`, `paintings`, `staff`, `storage`, `workshop`, `lobby`, `plant`, `hall-air`, `line-galleries`, `line-court`, `line-north` |
| 7,688 | 1 | `court-arch` |
| 4,684 | 2 | `court-se`, `rest` |
| 3,004 | 2 | `start`, `office` |
| 0 | 1 | `dock` |

- My reading of those numbers (the sums fit; I did not list the frame's things at each of the 23 points): 9,368 is both parts once in the picture and once in the flashlight's shadow map (the rows' shadow triangles rise by 4,684 or by 0); 7,688 is both in the picture and the plaster in the shadow map; 4,684 is both in the picture only; 3,004 is the plaster only. In the frame of two eyes on the Quest setting that is 14,052 triangles more at 17 points, 10,692 at one, 9,368 at two, 6,008 at two, none at `dock`. The heaviest frame of two eyes in triangles on the merged tip is `court-west` with 433,481.
- Between 3f751a9 and f20ec5c nine points have 136 triangles more (`hall-arch` 68): `antiq`, `corridor`, `court-west`, `hall-air`, `hall-corner`, `line-court`, `line-galleries`, `paintings`. That is not from my files: the hall's are the same bytes on both trees; Antiquities was built again in 3152910.
- What this costs in a headset is UNKNOWN. If you want fewer triangles later, the cheapest cuts I can name are the posts (8 sides to 6), the ropes (6 sides to 4) and the globe's ball; not done, for your word.

## Feed

Camera 2 looks into the Great Hall. MEASURED, the lines of `npm run feed`: on 3f751a9 folded camera 2 Great Hall, mean 32.3, 85.2 % of the picture over 16 of 255; on the merged tip f20ec5c folded 32.3 and 85.3; for `rooms-b-15` (8ceaea0 folded) 32.3 and 85.3. The check asks for half and passes. The others of my rooms on the merged tip: camera 1 Lobby 74.8 and 99.7 (as before), camera 6 Paintings 45.5 and 94.1 (on 3f751a9 folded: 46.5 and 94.3; for `rooms-b-15`: 46.6 and 94.2). I changed nothing in the gallery between those runs; the one point less of mean came with 3152910, and which of its changes it is from I have not measured.

## The pictures (four; each looked at 480 wide, full size part by part, and brightened four times)

All stills: `tools/still.mjs`, Quest setting, on 49c1314 with the records folded in my clone only; "before" = the built files of `build`, "after" = the files of 3f751a9.

1. `rooms-b-16-1-measure-point.jpg`: the hall from its corner point, before and after; flashlight on, off, and off brightened four times. What is wrong or weak: the nearest mound in the west diorama fills the lower left as a flat pale plate with eight straight sides; it does not read as ground. A stone beside it is a plain box. The stags stand behind it as pale blocks on thin legs; from here they read as animals only by their legs and antlers. With the flashlight off and as drawn the ropes on the dais (it begins 10.5 m from this eye) and the things in the cases can hardly be found from here.
2. `rooms-b-16-2-dais-ropes-and-globe.jpg`: the dais before and after (flashlight on), the globe before and after (on), the dais after with the flashlight off as drawn, the globe after with it off brightened four times. What is wrong: the rope is in straight pieces and shows a kink at each joint; it is the wall's plaster and reads as pale cord, not as red museum rope. The posts are nearly black with the flashlight off. The globe's ball has nothing on it (no map), the lower half of the ball is dark, and the ring, the foot and the ball show their flat sides at the outline (20, 12 and 16 sides). With the flashlight off the globe is one black shape: ball, ring and foot can be told by the outline only.
3. `rooms-b-16-3-case-and-stags.jpg`: case h0 before and after (on), the west diorama before and after (on), the case after with the flashlight off as drawn, the diorama after with it off brightened four times. What is wrong: the things are plain shapes in one pale plaster: the skull is a ball on a block, the bones are bars with a block at each end, the horn a plain cone, the stone a plain cube that reads as a box, the shell a flat ten-sided disc. The cards are blank. In the diorama the stags are boxes on bar legs; the antlers of the stag on the right read as a clump of bars at its head; the fallen branch reads as a planed beam; the stones read as bricks; the left mound is a flat plate. The flashlight's pool shows rings on the back wall, before and after. Brightened, the back wall shows the soft blotches of the baked light.
4. `rooms-b-16-4-wolves-ground-and-hide.jpg`: the east diorama before and after (on); from where the hidden player stands (H16) into the hall, before and after (on); from H16 along the diorama, before and after (on). What is wrong: the two stones in the wolves' diorama are plain boxes; one lies between the legs of two wolves and reads as a box or a trough. The mound at the left is a flat plate. From H16 the view into the hall is as open as before; the things in case h2 now show in it as small pale dots. Along the diorama one stone shows behind the nearest wolf.

## Decisions I took

- Three deer (two stags, one hind) and seven things a case; what each case holds is listed in the file (`CASES`). The kit gives neither.
- The ropes in `plaster` and the posts in `wood`: the hall has no `metal`, and a part more is a call more.
- One patch of the light sheet for each stag, each case and each diorama's ground, so that the sheet thins by 3 % and not more.
- No ground within 2.39 m of the place of H16.
- The wolves' shapes untouched (they are not ruled).

## Open items

- Mounds, stones, branch, cube and cards read as said above. A mound could be given more steps and an uneven edge; a stone could be a lump instead of a box. Both are more triangles and no call; not done, for your word.
- The stags in view from the corner point (the first section).
- The sheet at 6.71 texels a metre.
- The fold of the hall's record into `data/rooms.json` is not mine; until it is folded `build` draws the old hall, and `node pipeline/rooms.mjs --check` exits 1.
- Held as before: rows 5, 12, 26, 37 (R169). The three recorded places at about 5 m are not cured.
- The Lobby's settee does not read plainly as a seat (your word of 12:38 AM): next, below.
- Software drawing here says nothing about the Quest 3 or a gaming PC; frame times there are UNKNOWN.

## Next

With this bundle the rows of my table that are mine to take are done. What is left in it, and why I do not take it without your word:

- Row 9 (the office's monitors as solids) and row 11 (shelf and kettle): your ruling is that the office's `desk` and `kettle` stay the builder's solids.
- Row 14 (the Lobby's front doors as doors): the doors are the grey box's slab (the README); my table says they can join `wood` only if they never open, and I know of no ruling on that.
- Rows 29 and 39 (glasses and bottles on the drinks table, jars on the jar table): things that break are not room pieces.
- Row 33 (the mammoth's bones as bones): the table says a model or a scan, for the quality rounds.
- Row 31 (the balcony): ruled not built.
- Held under R169: rows 5, 12, 26, 37.

REQUEST: say which of rows 9, 11, 14, 29, 33, 39 you want from me now, if any.

Without waiting for that I take the one thing you named for a later bundle: the Lobby's settee, so that it reads as a seat (`rooms-b-17`: a cushioned seat ring and a buttoned back inside the same outline and height, `plaster` as now, no call more). If you want something else first, say so.
