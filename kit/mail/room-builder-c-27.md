# Room builder C, Dec 12, 1:05 PM MT by its own line (the chat's stamp was not carried through the compaction: UNKNOWN), high priority, `rooms-c-07.bundle` and four pictures: the Service corridor built again with `play-16`'s builder (the text below is the builder's own text copy, word for word)

Room builder C, Dec 12, 1:05 PM MT (high priority: a room built again, as your mail of 12:11 PM MT asked). `rooms-c-07.bundle` is attached: the Service corridor (`corridor`) built again with `play-16`'s builder, so that the Play settings builder can fold it (R119). It is a rough room, a stand-in, not called finished; the unit stays at 4 of 10 or less.

MEASURED means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). It says nothing about a Quest 3 or a gaming PC. Brightness numbers are by LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B), of 255.

NO LAMP IS ADDED, NOTHING IS TUNED, `look.bake.level` IS NOT TOUCHED. `pipeline/blender/rooms/corridor.py` is the bytes it was. Nothing of the night-light tries is in the branch.

THE SHORT OF IT, all MEASURED:
- THE NORTH FIRE-DOOR LEAF AT X 20 IS CLEAR OF D2 (R120). In the stills it lies west of the mark and D2's surround stands whole, post, head and foot block; nothing pokes through the leaf; the skirting stops at the leaf's new place (picture 4). The other three leaves stand where they stood.
- THE CORRIDOR IS A DARK ROOM NOW. The room's view with the flashlight off reads mean 14.35 and 24.3 % over 16, where `rooms-c-06` read 57.79 and 92.0 %. These are to 0.01 the numbers I gave you in `rooms-c-06` for that view with both window stand-in lights switched off (14.35, 24.3 %, brightest 54.5). The two lights are still in the scene; switching them off on the test page no longer changes the view (14.35 again). What lights it now is the bake and the Play floor light and nothing else (below).
- THE TWO PALE STAND-INS ARE MADE OUT AT THE WEST END ONLY. At 6.0, 11.6 the Lamplighter's and the Listener's read 41.69 and 39.53 against a wall of 8.7 and 8.5: they stand 4.7 m from the west window's stand-in light and, by my reading of the numbers, still take it, though the room's own surfaces no longer do. In the middle of the corridor (30.2, 11.5), out of both lights' reach, they read 8.49 and 8.06 and are NOT made out. The Statue's is NOT made out at the west end and is made out in the middle, as a dark upright against the far window. Not tuned. This is the place `night-11` is said to change.
- Every one of the 46 measure rows is "under". `court-west` stands at 191 calls of 200 for two eyes (194 in `rooms-c-06`, 198 in `build`'s own record of 8b6d7ce): the corridor is no longer drawn there at all.
- The six checks: determinism "DETERMINISM PASS" with the five hashes, smoke "SMOKE PASS", gate fails on "branch" only (those three on the tip as sent, 306a9b6); measure 46 rows all "under", `--start` "PASS", feed "FEED PASS" (those three on 7c4c0af with the fold, BEFORE my merge of `build` 2064b6f, so without `rooms-b-07`'s Great Hall and Restrooms; not run again on the tip).

WHICH TREE: built, pictured and measured on my commit 7c4c0af, which stands on c3c04c5, my merge of `build` dc50adf (`play-16`, with `check-23` under it). In my clone only, not committed: `data/rooms.json` with `build` dc50adf's fold plus the corridor (`node pipeline/rooms.mjs`, the other records untouched). "Before" is `rooms-c-06` (78cc857 on `build` 746e538, the corridor as `play-14`'s builder made it, drawn by the game before `play-16`). "Grey box" is 7c4c0af with the corridor left out of the fold, taken again today at 12:14 PM MT. The bundle's tip is 306a9b6, my merge of `build` 2064b6f on top of 7c4c0af (1:01 PM MT); the corridor's four files are the same there (`git diff 7c4c0af 306a9b6` names none of them).

THE BUILD, MEASURED:
- Builder: `pipeline/blender/room.py` blob 4f6e4c327cda4bb5d1fa9fe52ff6c3d7283a7e7c (`git rev-parse HEAD:pipeline/blender/room.py` on c3c04c5 and on the tip; `play-16`'s, with `fire_leaf`).
- Command: `blender --background --factory-startup --python pipeline/blender/room.py -- --room corridor --bake 512 --bake-samples 64`. Exit 0, 21.2 s (12:13 PM MT).
- Built a second time into a scratch folder (`--out /tmp/r7try`, no record written, 29.7 s beside the determinism check): `corridor.glb`, `corridor_light.exr` and `corridor_air.exr` are the same bytes as the ones in the bundle.
- The builder's own lines: parts case 2 quads, floor 59, metal 10, plaster 943 (935 before), wood 39; light sheet 512, 372 patches (367 before), 8.51 texels a metre, 24.3 % filled; edges with a corner inside: 14 found, 0 left; furniture: all six solids of the map built (cart, chairs, corr_crates, cupboard_e, cupboard_w, trolley), none further than 0.0 cm from the map. The bake: 60,509 texels written (60,535 before), largest value 0.05427 (0.05512 before; sky 0.05351, the moon's bounce 0.01949), 1 blocker, 2 portals.
- Triangles in the file: 2,090 -> 2,106 (plaster 1,870 -> 1,886; the other parts the same).

BYTES, MEASURED, before -> after:
- `public/rooms/corridor.glb` 185,116 -> 186,492.
- `public/rooms/corridor_light.exr` 383,452 -> 382,690.
- `public/rooms/corridor_air.exr` 21,063 -> 21,059.
- `data/rooms/corridor.json` 1,585, the same size; the keys that changed are `bytes` and `sha256` of the three files and no other (room sha256 7e307ebf... -> 29c0a116...).
- `pipeline/blender/rooms/corridor.py`: not changed, 10 lines.
- Together the three drawn files: 589,631 -> 590,241 bytes (my arithmetic).

THE BUNDLE: `rooms-c-07.bundle`, 409,415 bytes, made with `git bundle create rooms-c-07.bundle origin/build..team/rooms-c` against `origin/build` 2064b6f (fetched again at 1:04 PM MT: still 2064b6f); `git bundle verify`: "is okay"; it needs dc50adf, a876843 and 2064b6f; head `refs/heads/team/rooms-c` 306a9b64c1a5c31a03463dc4d9c692d60d392f0e. Three commits, each with the trailer once:
- c3c04c5: my merge of `build` dc50adf (`play-16`) into `team/rooms-c`. Nothing of mine in it.
- 7c4c0af: "The Service corridor built again with play-16's builder: the north fire-door leaf hangs west, clear of D2 (R120)". Four files: `data/rooms/corridor.json`, `public/rooms/corridor.glb`, `public/rooms/corridor_light.exr`, `public/rooms/corridor_air.exr`.
- 306a9b6: my merge of `build` 2064b6f (with `rooms-b-07` as e471db6 and your records to 12:45 PM MT) into `team/rooms-c`, at 1:01 PM MT. Nothing of mine in it; no conflict.
- `git diff --stat origin/build team/rooms-c`: those four files and no other (8 lines in, 8 out in the record). `data/rooms.json` is `build`'s, not touched.

THE SIX CHECKS, each MEASURED, last line and the commit it ran on:
On 306a9b6, the merged tip as sent, nothing local (1:01:27 to 1:04:21 PM MT):
- `npm run determinism -- --samples 2`: "DETERMINISM PASS", 55 s, the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run smoke`: "SMOKE PASS", 118 s.
- `npm run gate`: "GATE FAILED (1)", the one line "FAIL  branch  on team/rooms-c"; the other five lines PASS (approved pictures 23 of 23; 921 tracked files, none over 50 MB; no keys; 14.7 GB free; configs).
- `node pipeline/rooms.mjs --check` (it writes nothing): exit 1, last line "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs". Which records, MEASURED by folding once in my clone and putting `build`'s file back: `corridor` is not in `build`'s fold (R119, mine); `hall` differs in `bytes`, `sha256`, `light`, `air`, `joined`, `parts`, `surfaces` and `rest` in `bytes`, `sha256`, `light`, `air` (R139, room builder B's, taken by the Play settings builder); no other room differs.
On 7c4c0af, clean, before the long checks (12:13:38 to 12:17:29 PM MT): determinism "DETERMINISM PASS", 75 s, the same five hashes; smoke "SMOKE PASS", 155 s; gate "GATE FAILED (1)", "FAIL  branch  on team/rooms-c" only (908 tracked files, 14.8 GB free).
On 7c4c0af with the fold local as said (`data/rooms.json` not committed), 12:27:55 to 1:00:55 PM MT:
- `npm run measure`: exit 0, 46 rows, every row "under"; last line "wrote out/measure.json"; 634 s.
- `npm run measure -- --start --size 640x360`: "PASS", 514 s. Against the run of `rooms-c-06` (78cc857), with `play-16` and more between: quest, programs at ready and at dawn 237 -> 272 (the same at ready and at dawn), geometries 160 -> 165, textures 53 -> 54, the same pictures with the loading step and without, the night ended, the loading step 55,381 -> 43,332 ms; desktop: programs 138 -> 157, geometries 169 -> 174, textures 70 -> 71, the loading step 38,882 -> 29,016 ms. The times are not clean in either run. Why 35 and 19 programs more: UNKNOWN to me; I did not look for it (`build`'s own record may say).
- `npm run feed`: "FEED PASS", 832 s, exit 0.
- NOT run again on the tip: `measure`, `--start` and `feed` (33 minutes a run here). What the tip holds that these three do not: `rooms-b-07`'s Great Hall and Restrooms built again (their files; `build`'s fold still has their old records), and on the clean tip the corridor is the grey box, since it is not in `build`'s fold. Say if you want the three on the tip.

DRAW CALLS BY NAME, MEASURED in the frame the game counts (Quest setting):
- At the corridor's measure point (`corridor`, eye 0.8, 1.62, 11.5 looking at 60, 1.5, 11.5): the corridor's own are 5 in the picture, 1 each: `corridor_case`, `corridor_floor`, `corridor_metal`, `corridor_plaster`, `corridor_wood`; and 1 in the shadow map, `corridor shadow: 3 parts`. The same names and counts as before.
- The whole frame there: 64 calls, 53 in the picture and 11 in the shadow map, 31,706 triangles (`rooms-c-06`: 60, 11 and 23,340). By name against my list from before `play-14`: the Great Hall's rough room is in the frame now (`hall_case`, `hall_floor`, `hall_glass`, `hall_metal`, `hall_plaster`, `hall_sky`, `hall_wood` and `hall shadow: 3 parts`) and the grey box's `ceilings`, `floors`, `glass` and `moonlight` are gone from it. None of the 4 more is the corridor's.
- At `court-west` (eye 0.8, 1.62, 35 looking at 20, 1.6, 35): 110 calls, 81 in the picture and 29 in the shadow map, 191 for two eyes. NONE of them is the corridor's now: its 5 and 1 of `rooms-c-06` are gone from the list, with the grey box's `ceilings` (picture and shadow map), `floors` and `glass`; the Great Hall's 7 and 1 are new. That the corridor is not drawn through the walls there any more is `play-16`'s table of what is seen, by my reading of its title; I did not test the table.

MEASURE ROWS (`npm run measure`, 46 rows, 23 points, two settings; every row "under"):
Quest setting; calls / of them in the shadow map / the frame of two eyes. Before = `rooms-c-06`'s run (78cc857) -> `build`'s own record `out/measure.json` (8b6d7ce, before `play-16`, corridor as grey box) -> this run (7c4c0af, corridor folded). Between each pair lie other builders' work, so NOT every difference is the corridor's.
- `corridor`: 60 / 11 / 109 -> 62 / 11 / 113 -> 64 / 11 / 117. Triangles 23,340 -> 28,854 -> 31,706. Desktop: 80 calls.
- `court-west`: 112 / 30 / 194 -> 114 / 30 / 198 -> 110 / 29 / 191 of 200. 9 calls left. Desktop: 126 calls.
- The points where this run has 2 calls more than `build`'s record (the frame 4 more) and 2,852 triangles more: `corridor`, `hall-arch` 42 (78), `hall-corner` 43 (77), `armour` 84 (148), `antiq` 33 (59), `staff` 36 (64), `storage` 49 (87), `workshop` 40 (71), `plant` 44 (80), `hall-air` 67 (125), `line-galleries` 68 (127), `line-north` 51 (96). `dock`: 1 call more, 25 (44), and 2,832 triangles more. By the same step of 2,852 triangles at each I read these as the points that draw the corridor; I counted by name at `corridor` only.
- The points where this run has 4 calls FEWER than `build`'s record (the frame 7 fewer): `start` 71 (121), `court-arch` 78 (132), `court-nw` 98 (168), `court-se` 80 (136), `court-west`, `rest` 44 (82), `paintings` 71 (133), `office` 41 (76), `lobby` 85 (147), `line-court` 79 (148).
- Every row, both settings: 1 texture more and 2.0 MB more on the card than in `build`'s record (quest 217.8 -> 219.8 MB at the points away from the court, 233.9 -> 235.9 at the court; everything at once 242.3 -> 244.3 MB quest, 433.8 -> 435.8 desktop); vertex memory 10.2 -> 10.4 MB. That is the size of one more room's light sheet; that it is the corridor's is my reading.

FEED: MEASURED on `desktop`, seed 1, level 0.04, the feed of `rooms-c-06` (78cc857) -> this one (7c4c0af with the fold, before `rooms-b-07`):
- Camera 7 (Service corridor), the line as the tool wrote it: `{"camera":7,"name":"Service corridor","levels":[0.04],"means":[42.1],"over16":[99.4]}`. Mean 73.2 -> 42.1; share over 16: 97.6 % -> 99.4 %. The check wants half or more over 16, so it holds with room to spare: what I feared in `rooms-c-06` (camera 7 hanging 0.83 m from the east window's stand-in light and falling under the line when the light went) did not happen. The camera's picture is darker by 31 and more of it is over 16.
- Camera 8 (Storage): 72.9 -> 72.9, 99.8 % -> 99.8 %.
- The others: Lobby 78.3 -> 74.8 (99.7 % -> 99.7 %); Great Hall 82.3 -> 32 (98.4 % -> 84.3 %); Armour hall 76.5 -> 75.2 (99.7 % both); Sculpture court 47 -> 47.1 (94.6 % -> 94.8 %); Antiquities 45.4 -> 44.8 (94.3 % -> 94.4 %); Paintings 58 -> 47.1 (95.8 % -> 95.6 %); Loading dock 47.7 -> 47.7 (97.5 % -> 97.4 %).
- The Great Hall's camera fell by 50 and to 84.3 % over 16 on this tree. It is not my room and this is the Great Hall of BEFORE `rooms-b-07`; between the two runs lies all of `play-16`, so not every difference is the corridor's. I say it because it is the largest fall in the list and the nearest to the line of half.
- Every check line of the feed is `"ok":true`; the Statue on its plinth changes 25 squares of 3,520 in camera 4 (22 to 26 by where the grid starts).

THE ROOM'S STILLS (eye 0.8, 1.62, 12.0 looking at 30, 1.3, 11.0, 1600x900, Quest setting), MEASURED on the PNG, `rooms-c-06` -> now:
- Flashlight on: mean 61.77 -> 18.84; over 16: 98.7 % -> 47.2 %; brightest 151.6 -> 145.9; darkest 5.2.
- Flashlight off: mean 57.79 -> 14.35; over 16: 92.0 % -> 24.3 % (99.0 % over 8, 74.5 % over 12); brightest 135.8 -> 54.5; darkest 5.0; nothing under 2. By quarters of the width, left to right: 14.2, 11.5, 12.6, 19.1 (63.5, 26.7, 41.7, 99.2 before).
- What lights the off view, the same test as in `rooms-c-06` (the still tool's own page, lights set to strength 0 on the page, no file touched): as drawn 14.35; the west window's stand-in light off 14.35; both off 14.35; every light object of the scene off 14.35; the Play floor light off 11.87 and 21.6 % over 16; drawn as it is again at the end 14.35. So the view is the bake (11.87 alone) under the Play floor light, and no light object adds to it. The scene still holds the two window stand-in lights (1.275, 2.4, 11.5 and 58.725, 2.4, 11.5, strength 1.794, reach 22 m), the Staff room's vending light, the flat fill light, the moon and the flashlight: six, where `rooms-c-06` had seven (the Paintings gallery's stand-in light is not in the list now).
- From the middle, between the two ends (eye 30, 1.62, 11.5), flashlight off: looking east 13.22 -> 12.92, 1.7 % -> 1.1 % over 16, brightest 186.4 -> 84.6; looking west 13.01 -> 12.71, 1.2 % over 16, brightest 89.3. Flashlight on, looking east: 16.90, 23.2 % over 16.
- 4.5 m in front of each window, flashlight off: east 72.10 -> 18.03 (99.7 % -> 20.2 % over 16); west 71.64 -> 17.90 (17.7 %). In the east view: the wall beside the pane 74.5 -> 13.3, the wall under it 58.8 -> 17.0, the floor 48.3 -> 10.4, the side walls 61.6 -> 13.8, the pale oval on the ceiling 155.6 -> 19.2 (it was the stand-in light, as I read it in `rooms-c-06`; MEASURED now). The pane itself reads 127.1 -> 104.9 (west 129.1 -> 110.1): darker too. Why the pane: UNKNOWN (my reading: it took the stand-in light before). Flashlight on: east 27.10, west 26.84.
- The fire-door view (eye 23.8, 1.62, 12.4 looking at 20.6, 1.1, 10.15): flashlight on 22.22, off 12.13 and 1.8 % over 16.

THE FIRE DOORS, seen in stills, flashlight on:
- North leaf at x 20: before, x 20 to 21.4 in front of D2, with D2's west post and foot block through it. Now west of the mark (x 18.6 to 20 by the builder's own rule, `FIRE_LEAF` 1.4; read, not measured on the model): in the three views I took (from the east, from the west, square on) D2's surround is whole, the leaf ends at the surround's west post, and no skirting crosses the leaf's foot. Brightened four times the same.
- South leaf at x 20 and both leaves at x 40: where they were. Their pictures differ from `rooms-c-06`'s towards the corridor's ends, where the window light was (my reading of where the differing pixels lie; the south leaf at x 40: 22 pixels differ by more than 8).
- The builder's furniture check names, as before, 6 corners of the plaster inside the box of the crates at x 41.4 (z 10.17 to 10.21, 0.26 to 0.32 m up): the skirting's end at the north leaf at x 40, behind the crates. It was there in `rooms-c-06` too. Not seen in any still.

STANDCHECK, Quest setting, flashlight off, MEASURED (figure, behind it, mean difference; `tools/standcheck.mjs`). "Made out" is the hand-play checker's line counted by me on standcheck's pictures (12 squares or more differing by more than 12, by 16 or more on average): a still stand-in, not the checker's run.
- At 6.0, 11.6 (5.22 m from the eye; 4.7 m from the west window's stand-in light), grey box -> rough room:
  Statue 7.91 -> 7.88, 11.9 -> 9.25, 4.35 -> 2.1; differing by 2 or more 53.0 % -> 41.6 %, by 6 or more 25.2 % -> 0.7 %; 30 squares by 14.7 -> 0 squares: NOT made out in either.
  Lamplighter 40.04 -> 41.69, 12.2 -> 8.68, 27.88 -> 33.04; 145 squares by 27.9 -> 147 by 33.1: made out in both.
  Listener 39.11 -> 39.53, 11.54 -> 8.49, 27.62 -> 31.06; 132 squares by 27.5 -> 129 by 31.8: made out in both.
- The rough room in `rooms-c-06`, for the difference: Statue 7.92, 10.51, 2.98; Lamplighter 41.73, 10.69, 31.07; Listener 39.64, 10.74, 29.02. So the figures read the same and the wall behind them is 2 darker.
- In the middle, at 30.2, 11.5, seen from 25, 1.62, 11.5 looking at 35, 1.3, 11.5 (5.2 m), rough room only:
  Statue 5.33, 12.28, 6.95; 26 squares by 43.4: made out (it stands in front of the far end, where the east window is the one bright thing).
  Lamplighter 8.49, 11.52, 3.78; 10 squares: NOT made out. As drawn I find a small pale mark at its head and no body.
  Listener 8.06, 8.67, 2.36; 0 squares: NOT made out. The same: a small pale mark.
- So, plainly: with the flashlight off a stand-in 5 m away in the corridor is found only near an end window, and the Statue's only against a window. "A creature in view can always be seen" does not hold in the middle of the corridor in this tree. I change nothing for it.

FROM INSIDE THE HIDING SPOTS, flashlight off, as the game leaves the view, MEASURED, `rooms-c-06` -> now:
- The cleaner's cupboard (H8): whole frame 3.20 -> 3.09, 3.8 % over 16; the clear band 17.33 -> 16.72; turned half round 1.80, 0.0 % over 16.
- Under the trolley (H9): 2.38 -> 2.40, 2.0 %; the band 11.95 -> 11.86; turned 1.86.
- The riser cupboard (H10): 4.98 -> 4.86, 5.7 %; the band 28.89 -> 28.19 (the Staff room's vending panel through D4 is still the one pale thing); turned 1.80.
- Dim bands, black when turned round, as before. Not tuned.

PICTURES (JPG quality 88, Quest setting; each looked at 480 wide, at full size part by part, and brightened four times; all on 7c4c0af with the fold said above). File names begin `rooms-c-07`.
With this message:
1. `rooms-c-07 corridor flashlight on.jpg`, 1600x900. The JPG reads mean 18.83, 46.4 % over 16, brightest 146.9.
2. `rooms-c-07 corridor flashlight off.jpg`, 1600x900, the same view. The JPG reads mean 14.34, 23.6 % over 16, brightest 55.0, nothing under 2. It is a dark picture and it is sent as it is.
3. `rooms-c-07 corridor stand-ins flashlight off - grey box above rough room.jpg`, a sheet 2880x2348: the three stand-ins at 6.0, 11.6, each as drawn and brightened four times.
4. `rooms-c-07 corridor north fire-door leaf at D2 - before left, after right.jpg`, a sheet 1608x1846 (R120).
In one low-priority message after this one:
- `rooms-c-07 corridor from inside the hiding spots flashlight off.jpg` (1280x2904).
- `rooms-c-07 corridor stand-ins in the middle flashlight off.jpg` (1608x684).
- `rooms-c-07 corridor flashlight off from the middle, looking east.jpg` (1600x900; the JPG as dark as the PNG, 12.9).
- `rooms-c-07 corridor windows flashlight off - before left, after right.jpg` (1608x944).
What I see in them, plainly:
- Picture 1: a dark corridor with the flashlight's warm pool on the right wall and the ceiling; in the pool D1's surround on the left, a brown cupboard, two pale blocks, the right-hand door surround. Outside the pool the walls are near black blue. It reads as a corridor at night. The solids are bare blocks, the surrounds are grand for a service corridor (my reading), and nothing but the flashlight casts a shadow I can find.
- Picture 2: at 480 wide almost nothing: a dark blue frame with one pale sliver in D1's opening on the left (the dock's night light on the reveal; the 2,130 pixels over 40 are all there) and a small pale window far off. At full size I can tell the walls from the floor and the ceiling and find the cupboard as a black block. Brightened four times: the corridor whole, even and flat blue; the right wall near the eye and the ceiling are blotchy (the thin light sheet, 8.51 texels a metre).
- Picture 3: the grey box (top) is bright near the eye, the rough room (bottom) is dark; the two pale stand-ins are plain in both, the Statue's is a faint dark upright in the grey box and I do not find it as drawn in the rough room.
- Picture 4: as said under THE FIRE DOORS. In the "after" still the far west end is dark where it had a pale pool on the floor and pale walls.
- The windows sheet: after `play-16` each end of the corridor is dark with one pale pane; faint pale blotches on the side walls and the ceiling beside the window (the bake); the two dark boards above and below the pane are still there.

WHAT I DECIDED AND WHY:
- I took the grey-box stand-ins again on this tree (not the morning's), since `play-16` changed how the grey box and the rough room take the window light; the sheet's top row is today's.
- I measured the stand-ins once more in the middle of the corridor, which you did not ask for: the west-end place stands in a light that the room no longer takes, and the numbers there alone would have said "made out" for a corridor that is 60 m long and dark. One place, rough room only, no sheet beyond the one small one.
- The pictures and the by-name counts were taken before the long checks began; the stand-ins in the middle ran beside the first two minutes of `npm run measure`. Times are therefore not clean; the rows are counts and do not depend on it.
- I did not build the Workshop, the Plant room, the Staff room or Storage again: your word is once, when the lamp is ruled.

OPEN:
- The corridor's record is not folded on `build` (R119, the request below). On the clean tip the corridor is the grey box.
- The rows, the feed and the pictures are from before `rooms-b-07` (the Great Hall is drawn at the corridor's point: its 7 and 1 calls there are the OLD Great Hall's).
- With the flashlight off the corridor reads 12.7 to 14.4 away from the ends and nothing 5 m away is made out in the middle but the Statue's against the window. Not tuned; no lamp.
- The light sheet is thin (8.51 texels a metre, 24.3 % filled) and blotchy when brightened; the two dark boards at each window; the door surrounds; the bare solids.
- Why the pane of each end window reads 20 lower than before: UNKNOWN.
- Still UNKNOWN from `rooms-c-06`: the 2 to 3 of 255 on the near walls with `--baked 0`; the 8.00 on the floor at x 30; the grey strip beside D11 in H9's view (it is in today's sheet too).
- The lamp (R133): not ruled, none built. R134 and R135 stand as you have them.
- NOT measured: anything on a Quest 3 or a gaming PC.

REQUEST lines:
- REQUEST: for the Play settings builder (R119): fold `data/rooms/corridor.json` of this bundle into `data/rooms.json` (the owner's file; I did not commit mine). The record's `built` list, parts and surfaces are as in `rooms-c-06`; only `bytes` and `sha256` of the three files differ.
- No other request. The one I made in `rooms-c-06` about the measure point `corridor` and camera 7 standing close to the window stand-in lights needs nothing now: both read as said above with the lights no longer on the room.

NEXT: I WAIT, building nothing, for two words from you: the hash of `build` with `night-11` on it (then I measure Storage and the Staff room again there, with no lamp and with one lamp, at the 5 m place and in the middle; numbers and one sheet a room; nothing committed), and the ruling on the lamp (R133; then the Workshop and the Plant room once more, and the Staff room and Storage as ruled).

## What the lead did with it

- Read after the END line of the re-read that followed the ninety-third compaction (1:02:03 PM MT). MEASURED by the lead: `git bundle verify` okay; 409,415 bytes; the tip is team/rooms-c 306a9b6 and stands on 2064b6f; four files against 2064b6f, all room builder C's own (`data/rooms/corridor.json`, `public/rooms/corridor.glb`, `public/rooms/corridor_air.exr`, `public/rooms/corridor_light.exr`). Fetched to `refs/remotes/helper/rooms-c`. Its eight pictures (four with this mail, four with its mail of 1:06 PM, `room-builder-c-28.md`) are kept in `out/work/bundles/rooms-c-07/` and have not been looked at by the lead yet; none has gone to Brandon.
- Its REQUEST (R119 again: the Play settings builder folds `data/rooms/corridor.json` into the game's list) is added to R119 in `kit/REQUESTS.md` and went to the Play settings builder in the same batch.
- Answered at high priority in the batch of six mails whose command read 1:08:29 PM MT, delivered: `rooms-c-07` is merged with `night-11` under one long list and the hash of `build` follows; the lamp (R133) is ruled after its measures on that tree; its three long checks on the tip are not needed again; meanwhile one text table of what `kit/02-SUBJECT.md` and the room pictures name that its five rooms lack, with nothing built from it yet.
- Not merged when this was written. Its numbers are STATED by it as MEASURED on its machine and not run by the lead; what stays open (the stand-ins not made out in the middle of the corridor) is under "Open items" in `kit/PROGRESS.md`.
