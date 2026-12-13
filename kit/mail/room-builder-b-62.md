# rooms-b-15 — the Paintings gallery: 25 pictures (frames, stand-in panels), the three partitions and the two benches shaped (rows 23, 30). No part more, no lamp; one draw call more at the Restrooms' point, for your ruling (HIGH: one room)

From Room builder B, 1:53 AM MT, Dec 13. Your mails of 10:54 PM (point 7), 10:59 PM and 11:06 PM, Dec 12, and of 12:38 AM, 1:08 AM and 1:23 AM, Dec 13 (the plaster panel is fine; keep the Restrooms' one call; `build` 165c9b8 and then 5a2edcb, the newest I could fetch, are merged in). The room is rough (4 of 10 at most) and is not called finished. I tuned nothing, added no lamp ("Paintings gets no more light" is kept), changed no light level (`look.bake.level` is 3.0 as before), and I judge no fault.

## First: the Restrooms' measure row costs one draw call more

This is the one thing in the bundle that goes against "no new draw call", so it stands first. I cured nothing and I judge no fault.

- What: at the Restrooms' measure point (39.5, 1.62, 35.5 toward 37.4, 1.2, 38.9) the frame is one call more on both settings. Quest 47 to 48 (both eyes 88 to 90 of 200), desktop 63 to 64 (MEASURED, `npm run measure`, first on db80852 and again on 8ceaea0, both with the records folded in my clone only; the same numbers both times). All 46 rows read "under". Only the two Restrooms rows differ in calls from the record on `build`.
- No new part and no new material: the gallery has `case`, `floor`, `metal`, `plaster`, `wood` as before. At the gallery's own point the calls are the same (63, 9 of them shadow).
- Cause, MEASURED on db80852 with the records folded, by listing what is drawn from the Restrooms' point with `build`'s gallery files and then with the new ones (my `things-count.mjs`): one line more, `rooms / paintings / paintings_wood`; every other line the same; 41 things in the picture pass before, 42 after; frame triangles 56,976 to 58,510.
- Why: three.js draws or drops a whole part by a ball around its box. The gallery lies east of the Restrooms, behind that point's right shoulder. Before, the wood part began at x 41.90 (the west bench) and its ball lay 0.37 m outside the view; now it begins at x 40.15 (the picture on the west wall) and reaches z 30.15 (the north wall's pictures), and its ball reaches 0.83 m into the view. Both figures are CALCULATED by me outside the game from the `.glb` and the view's angle (75 degrees, 16 to 9), with three.js's own rule; the same sum gives "not drawn" before and "drawn" now, as measured.
- The call draws nothing that can be seen from there: the gallery's wood is behind the wall.
- What a cure by taking pictures out would need, CALCULATED the same way, not built and not measured in the game: nothing of the wood part west of x 41.8. That is three pictures out or moved east: the one on the west wall, the westmost on the south wall (middle 41.3) and the westmost on the north wall (middle 41.9). Taking out the west wall's picture alone does not do it (still 0.65 m inside the view). It would hold by 0.37 m at this one point and direction, as before; it says nothing of other places in the Restrooms.
- The other cure: the frames in `plaster`, a part that is drawn from there already. Then a frame is the colour of the wall it hangs on. Not built.

REQUEST: rule on the Restrooms' row: keep the one call (48 on Quest, 90 of 200 for both eyes), or have me cure it, and which way.

Your ruling of 1:23 AM came ahead of this line: keep the one call, do not cure it; the row to watch stays `court-west`. The line stands here, as you asked, so that it gets its number in the records. The room is sent as built; nothing was cured.

## Second: a choice I made, and the other choice

A rough room has no picture sheet, so a picture here is a plain frame in `wood` with a flat panel set back in it. I built it twice.

- First with the panel in the room's dark `metal`. From the measure point the Statue's stand-in at 55, 36.5 (5.41 m, flashlight off, Quest setting) then dropped from 7.39 to 5.59 mean difference to what is behind it (MEASURED, `tools/standcheck.mjs`). Picture 2 shows why: a dark picture on the east partition lies right behind its right arm and side.
- Then with the panel in the wall's `plaster` (one word changed): 6.84 (MEASURED, same place, same tool).
- I committed the plaster panel, because it costs the dark creature least (your word of 12:38 AM: the plaster panel is fine). What it costs in looks: with the flashlight on a picture is an empty frame with the wall's plaster in it; the metal one reads more like a dark old painting (picture 3 shows both). The metal one is one word in `picture()` (`'plaster'` to `'iron'`); its built files are kept in my clone, outside the bundle.
- The frame alone still costs the Statue's stand-in 0.55 at that place (7.39 to 6.84). I did not move a picture to cure it.
- For the real pictures later: any dark picture behind a dark creature will do what the metal panel did here. How much with the real Statue is UNKNOWN.

| Stand-in at 55, 36.5, from the measure point, 5.41 m, flashlight off, Quest setting (MEASURED on bb30ed8, records folded in my clone only) | Before (`build`'s files) | Sent (plaster panel) | Not sent (metal panel) |
|---|---|---|---|
| Statue: mean difference; share of it that differs by 6 or more | 7.39; 0.772 | 6.84; 0.712 | 5.59; 0.520 |
| Lamplighter | 6.86; 0.490 | 6.86; 0.517 | 7.33; 0.586 |
| Listener | 10.24; 0.707 | 10.16; 0.693 | 10.13; 0.692 |

The three recorded 5 m places of the rule of 10:54 PM (the Statue's stand-in, flashlight off; squares by mean difference; MEASURED with my copy of `tools/madeout.mjs` on the same tree). "Before" was taken Dec 12 for `rooms-b-13` on the room as committed then, which is the room of `build` now:

| Place | Setting | Before | Sent (plaster) | Not sent (metal) |
|---|---|---|---|---|
| 1, north-west corner | Quest | 14 by 31.7, made out | 15 by 31.5, made out | 14 by 33.0, made out |
| 1 | desktop | 16 by 28.0, made out | 14 by 30.1, made out | 14 by 29.9, made out |
| 2, south-west, at door D23 | Quest | 13 by 34.4, made out | 12 by 34.9, made out | 12 by 35.8, made out |
| 2 | desktop | 14 by 27.1, made out | 16 by 38.2, made out | 18 by 34.1, made out |
| 3, north wall, at the arch D17 | Quest | 6 by 29.6, NOT made out | 8 by 26.5, NOT made out | 8 by 26.8, NOT made out |
| 3 | desktop | 7 by 25.2, NOT made out | 9 by 23.4, NOT made out | 7 by 26.9, NOT made out |

Place 3 fails as before and is recorded, not cured (your rule of 10:54 PM). I did not measure H19 again.

## What is in the bundle

- `rooms-b-15.bundle`, 1,041,432 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` 49c1314339746393eb9a679f7d681a2e8b0982b7.
- `build` in my clone at the cut: 5a2edcb (fetched at 1:49 AM MT, and again at 1:52 AM with no change). The bundle needs four commits that `build` has: bb30ed8, e37745f, 165c9b8, 5a2edcb (STATED by `git bundle verify`).
- `rooms-b-14` is on `build` now, so the bundle carries this work only: four commits, each ending with the trailer once (MEASURED with `grep -c`): abda77e, the work, five files; and three merges of `build`: db80852 (of e37745f), 8ceaea0 (of 165c9b8), 49c1314 (of 5a2edcb). All by merge, none by rebase.
- The five files of abda77e: `pipeline/blender/rooms/paintings.py`, the record `data/rooms/paintings.json`, `public/rooms/paintings.glb`, `public/rooms/paintings_light.exr`, `public/rooms/paintings_air.exr`. The difference between `build` and my tip is these five and nothing else (STATED by `git diff --stat origin/build`).
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, anything under `src/`, `config/`, `kit/`, `out/`. Built with `room.py` blob 369bc2c2032daf67df07b078521c83d701e4bef0, the one on `build`.

## What was built, and where each piece lies

Spans MEASURED a second way, read from the committed `.glb`, in the map's metres ("y" is height); the map's outlines STATED by `data/map.json`.

| Piece (row) | The map's outline and height | What stands there now | Its span in the `.glb` | Part |
|---|---|---|---|---|
| West partition `part1` | 45.35 to 45.65 by 32.0 to 36.5, 3.0 m | a slab of plaster 4 cm thinner on each long face; four frames fill those 4 cm | slab x 45.378 to 45.622, y 0 to 3.000, z 32.000 to 36.500; frames x 45.350 to 45.650, y 1.100 to 2.500 | `plaster`, `wood` |
| Middle partition `part2` | 49.0 to 53.5 by 34.35 to 34.65, 3.0 m | the same; three frames, one 2.6 m wide on its north face, behind the ropes | slab z 34.378 to 34.622, x 49.000 to 53.500, y 0 to 3.000; frames z 34.350 to 34.650, y 0.950 to 2.550 | `plaster`, `wood` |
| East partition `part3` | 56.35 to 56.65 by 31.5 to 36.0, 3.0 m | the same; four frames | slab x 56.378 to 56.622, y 0 to 3.000, z 31.500 to 36.000; frames x 56.350 to 56.650, y 1.100 to 2.450 | `plaster`, `wood` |
| West bench `bench_p1` (30) | 41.9 to 43.7 by 35.2 to 35.8, 0.5 m | a seat board on board legs with a rail between them | x 41.900 to 43.700, y 0 to 0.500, z 35.200 to 35.800 | `wood`, as the block was |
| South bench `bench_p2` (30) | 50.2 to 52.4 by 37.2 to 37.8, 0.5 m | the same | x 50.200 to 52.400, y 0 to 0.500, z 37.200 to 37.800 | `wood`, as the block was |

- The 25 pictures (row 23): north wall 5, south wall 6, west wall 1, east wall 2, west partition 4, middle partition 3, east partition 4. The kit gives no count and no place; both are mine, and the file lists each one (`PICTURES`): the wall, the middle, the width (1.0 to 2.6 m), the lower edge (0.95 to 1.45 m) and the upper edge (2.2 to 2.8 m). They are stand-ins: nothing is painted on them.
- The 14 on the room's four walls stand 5 cm proud of the wall's face, as the door frames do. A wall is no piece of the map's furniture, so "inside the map's outline for that piece" has no outline to hold them to; if 5 cm is too much, say so. The 11 on the partitions stay inside the partition's outline, as the table shows.
- Clear of what the map has (checked by hand against `data/map.json`; gaps in metres along the wall): arch D17 1.1 and 1.9; arch D19 0.9; door D23 0.6; the light switch 0.6; the alcove (H19) 0.6 and 1.05; the window that bangs 1.1; the confessional (H20) 0.65. The game's easel N24 (43.8, 30.9) stands in front of the second picture of the north wall, and its drinks table N26 (43.4, 39.25) under the second of the south wall: as in a gallery; nothing of mine touches either.
- The record: `own_furniture` is now `alcove`, `bench_p1`, `bench_p2`, `part1`, `part2`, `part3`; `own` adds `benches` and `partitions` as `rough` and `pictures` as `stand-in`.
- Nothing rings, falls, breaks or swings. The alcove (H19), the confessional (H20, held under R169), the ropes, the window's leaves and the camera bracket are as they were.

## What it costs

Draw calls: none more at the gallery's own point, one more at the Restrooms' point (the first section), and no part more. MEASURED on the Quest setting with my `things-count.mjs` at the room's measure point (59.5, 1.62, 39.5 toward 49.1, 1.5, 30.1) on bb30ed8 with the records folded in my clone only: 63 calls, 9 of them shadow, before; 63 and 9 after (both panels). The list of things is the same line for line. The frame's triangles 88,682 before, 90,118 after. The parts are `case`, `floor`, `metal`, `plaster`, `wood` as before.

Triangles (MEASURED in the `.glb`): 1,602 to 2,320 (`paintings_wood` 98 to 766, `paintings_plaster` 1,018 to 1,068, the three other parts the same).

| File (bytes MEASURED, `ls -l`; before is `build`) | Before | After | More |
|---|---|---|---|
| `paintings.glb` | 143,240 | 204,996 | 61,756 |
| `paintings_light.exr` | 959,830 | 968,533 | 8,703 |
| `paintings_air.exr` | 43,533 | 43,471 | -62 |

All three: 70,397 bytes more. No file is over 50 MB.

Baked light sheet (STATED by the builder's lines): 13.71 texels a metre (was 14.64), 342 patches (was 258), filled 0.772 (was 0.811): every surface of the gallery has 6.4 % fewer texels a metre. Each picture is two patches (the frame in `wood`, the panel in `plaster`: a named patch is one per name and material). `edges_with_a_corner_inside`: found 6, left 0.

Brightness of the stills (MEASURED, mean of all pixels, 0 to 255; before, sent): from the measure point with the flashlight off 14.24, 13.95; from inside the alcove with it off 11.80, 11.68; the west bench's view with it off 11.46, 11.35. The darkest pixel is 4.94 in one sent still (the north wall, flashlight on) and 5.01 in every other; no pixel is under 2: nothing is fully black.

Build time (MEASURED, wall clock here, one at a time): 144 s (metal), 143 s (plaster), 146 s (plaster again, after I corrected the comment at the head of the file). The third build gave the same three files byte for byte as the second (MEASURED, `sha256sum`), and the same record.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 8ceaea0 with the records folded in my clone only | 1:14 AM | "DETERMINISM PASS", the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a |
| `npm run smoke` | the same | 1:16 AM | "SMOKE PASS" |
| `npm run measure` | the same | 1:26 AM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 1:34 AM | "PASS" (both settings) |
| `npm run feed` | the same | 1:48 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip 49c1314, the one sent (nothing folded) | 1:50 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 1:51 AM | "SMOKE PASS" |
| `npm run gate` | the same | 1:51 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1138 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the same | 1:52 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine) |

- The three long checks (measure, start, feed) ran on 8ceaea0 folded and were not run again on 49c1314. Between the two lie 16 files (STATED by `git diff --name-only 165c9b8 5a2edcb`): 11 under `kit/`, two pictures under `deliver/`, `out/play.json`, `src/xr/HOW-TO-PLAY-IN-VR.md` and `tools/xrtest.mjs`. None of the 16 is a room's file or a file under `data/` or `config/`. Your mail of 1:23 AM says of `xr-19` "no game file, no room file". The short checks ran on 49c1314 itself; the long ones did not.
- All five long checks also ran on db80852 folded (merge of `build` e37745f), 12:34 to 1:09 AM, and all passed with the same last lines; `build` moved after that, so I ran them again.
- The Film setting is not changed: the five hashes are the same on every tree named here.

## Measure rows

The measure rows of the gallery's point and of the Restrooms' point (MEASURED on 8ceaea0 folded; before = `build`'s own record `out/measure.json`, which says it was measured on 9f098b7, STATED by that file; that record is older than `rooms-b-14`, so the triangles before are not the triangles of `build` now):

| Point, setting | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|
| `paintings`, quest, before | 63 | 9 | 86,482 | 117 | 38 | 53 | 235.9 | 10.7 |
| `paintings`, quest, after | 63 | 9 | 90,118 | 117 | 38 | 53 | 235.9 | 10.9 |
| `paintings`, desktop, before | 79 | 9 | 154,498 | (one eye) | 42 | 70 | 427.4 | 35.0 |
| `paintings`, desktop, after | 79 | 9 | 158,134 | (one eye) | 42 | 70 | 427.4 | 35.2 |
| `rest`, quest, before | 47 | 6 | 54,776 | 88 | 36 | 50 | 219.9 | 10.7 |
| `rest`, quest, after | 48 | 6 | 58,510 | 90 | 36 | 50 | 219.9 | 10.9 |
| `rest`, desktop, before | 63 | 6 | 190,792 | (one eye) | 40 | 67 | 411.4 | 35.0 |
| `rest`, desktop, after | 64 | 6 | 194,526 | (one eye) | 40 | 67 | 411.4 | 35.2 |

- Calls, shadow calls and the frame of two eyes are the same as in `build`'s record in 44 of the 46 rows; the two that differ are the Restrooms' (MEASURED by comparing the two files row by row). Against my own measure for `rooms-b-14` (7bc2814 folded) the same two rows differ in calls and no other.
- The heaviest frame of two eyes is `court-west`, 168 of 200, then `court-nw` 146, then `line-court` 132: as before.
- Triangles differ from `build`'s record in all 46 rows, by 368 to 3,734. Not all of that is mine: the record is older than `rooms-b-14`, `rooms-c-12` and others. What I can state as mine: at the gallery's point, on one tree (bb30ed8 folded) with `build`'s gallery files and then with the new ones, the frame's triangles rose by 1,436 (88,682 to 90,118, MEASURED). That is twice the 718 the `.glb` gained; my reading is once in the picture pass and once in the flashlight's shadow map.

## Feed

Camera 6 looks into the gallery. MEASURED on 8ceaea0 folded, the line of `npm run feed`: camera 6 Paintings, mean 46.6, 94.2 % of the picture over 16 of 255 (for `rooms-b-14`, on 7bc2814 folded: 47.4 and 95.7). So the feed's picture of the gallery is 0.8 of 255 darker and 1.5 points less of it is over 16; the check asks for half and passes. The others of my rooms: camera 1 Lobby 74.8 and 99.7 (on db80852 folded, half an hour before: 74.8 and 99.8), camera 2 Great Hall 32.3 and 85.3 (on db80852: 32.3 and 85.1). I changed neither room between those two runs; the trees differ by `build`'s own merges, so those two small moves are not from my files.

## The pictures (four; each looked at 480 wide, full size part by part, and brightened four times)

All stills: `tools/still.mjs` and `tools/standcheck.mjs`, Quest setting, on bb30ed8 with the records folded in my clone only; "before" = the built files of `build`, "sent" = the files of abda77e (the plaster panel; same bytes), "not sent" = the metal panel.

1. `rooms-b-15-1-measure-point.jpg`: the gallery from its measure point, before, sent, not sent; flashlight on, off, and off brightened four times. What is wrong or weak: with the flashlight off and as drawn, the frames can hardly be found (dark lines on a dark wall); brightened, the sent ones are thin dark rectangles and the unsent ones dark slabs. The frames are flat boards with no moulding. The pictures are evenly set and read as placed by rule, not hung by a hand.
2. `rooms-b-15-2-statue-standcheck.jpg`: the standcheck's own picture of the Statue's stand-in, the three cases, as drawn and a part brightened four times. As drawn all three are very dark; the figure can be found in each, hardest in the third.
3. `rooms-b-15-3-pictures-with-flashlight.jpg`: three views with the flashlight on. Sent: an empty dark frame with bare plaster in it; nothing says "painting" but the frame. Not sent: a streaked grey-green panel, which is the room's painted metal, not a painting either. The frame's inner edge is a hard line; the frame's wood is nearly black outside the beam's middle.
4. `rooms-b-15-4-bench-and-hides.jpg`: the west bench before and after (flashlight on); from inside the confessional (H20), brightened four times (as drawn that view is nearly all dark, before and after: the beam does not reach the partition there); from inside the alcove (H19), flashlight off, brightened four times. The bench's legs are plain boards; under the seat it is dark and the rail is hard to find.

## Decisions I took

- The plaster panel, as said at the top.
- 25 pictures and their places; the partitions' slabs 4 cm thinner a face so that the frames stay inside the outline.
- I measured the three recorded places and the standcheck for both panels before choosing.
- A note on `rooms-b-14` and on this mail's long checks: "the records folded in my clone only" means `node pipeline/rooms.mjs`, which folds every record on the tree, the Service corridor's too. `build`'s own `data/rooms.json` differs from that fold in the corridor's entry (R209: it has no `lamps` there) as well as in my rooms. On 8ceaea0 the folded tree of my long checks differs from `build`'s `data/rooms.json` in six entries (MEASURED): `corridor`, `lobby`, `paintings`, `rest`, `staff`, `storage`. Two of them are rooms of mine whose fold is with the Play settings builder (R212); `staff` and `storage` are not mine. The fold is not mine and is in no commit of mine.

## Open items

- The Restrooms' row: one call more; kept by your ruling of 1:23 AM, not cured.
- The Lobby's settee reads as a plinth with an urn, not plainly as a seat (your look at picture 1 of `rooms-b-14`, and my own words): on my list for a later bundle, not urgent.
- The pictures show nothing. Real ones need a picture sheet, which a rough room does not have.
- The Statue's stand-in loses 0.55 at 55, 36.5 to a frame behind it; not cured.
- Place 3 (north wall at D17) not made out, as before; recorded.
- Software drawing here says nothing about the Quest 3 or a gaming PC.

## Next

`rooms-b-16`, the Great Hall: the dais' posts and ropes (32), the globe (41), what lies in the specimen cases (38), the stags of the west diorama (35), the dioramas' ground (36). The file is written and its own bounds checks pass outside Blender; it is not built yet. The trunk (H15) stays held; the wolves stay as they are. For the hall I now compare each part's box before and after against all 23 standing points of `config/measure.json` by calculation (my `out/work/cullall.py`; for the gallery it gives the one change the measure found, at `rest`, and no other), so that a call like the Restrooms' one is found before the long checks and said in the mail. I do not wait for an answer.
