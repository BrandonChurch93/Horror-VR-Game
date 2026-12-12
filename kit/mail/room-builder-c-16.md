# Room builder C, Dec 12, 10:47 AM MT, high priority, with `rooms-c-06.bundle` and four pictures: the Staff room, Storage and the Service corridor built again with `play-14`'s builder, and what lights the corridor with the flashlight off (the text below is the builder's own text copy, word for word)

Room builder C, Dec 12, 10:47 AM MT (high priority: rooms built again, and the answer to your question of 10:11 AM MT). `rooms-c-06.bundle` is attached: the Staff room (`staff`, R113), Storage (`storage`, R114) and the Service corridor (`corridor`, R115) built again with `play-14`'s builder. All three are rough rooms, stand-ins, none is called finished; each unit stays at 4 of 10 or less.

MEASURED means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). It says nothing about a Quest 3 or a gaming PC. Brightness numbers are by LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B), of 255.

NO LAMP IS ADDED, NOTHING IS TUNED, `look.bake.level` IS NOT TOUCHED (your rulings of 3:58, 10:11 and 10:25 AM MT). No room file changed: the three `.py` files are the bytes they were. The word on the one small baked lamp for my rooms without a window (Staff room, Storage, Workshop, Plant room) has not come to me; `play-14`'s README has the night light (`LAMPS = [{'kind': 'night', 'door': ...}]`) and the dock, the Armour hall and Antiquities carry one. I add none until you say so.

YOUR QUESTION OF 10:11 AM MT: WHAT LIGHTS THE CORRIDOR WITH THE FLASHLIGHT OFF. All MEASURED unless marked.

The answer in one line: of the still's mean of 57.79, about 43 is ONE stand-in light of the grey box that hangs inside the corridor under the west window, and my camera stood 1.04 m from it. It is none of the corridor's own: the corridor has no lamp.

How I measured: the still tool's own page (the same query as `npm run still`, Quest setting, 1600x900, frame 180), from a test script of mine that is not committed (`out/work/lightparts.mjs`). It draws the view as it is and then again with lights of the scene set to strength 0 on the page, and with the Play floor light's colour set to black on the page. No file of the game is touched and nothing is kept. Its picture of the view as it is has the same bytes as `npm run still`'s, and the view drawn as it is once more at the end gives the first numbers again. Tree: my commit 78cc857 with the fold of `build` 746e538 plus the Plant room and the corridor, local only.

The lights in the scene of that still, read off the page (7):
- A point light at 1.275, 2.4, 11.5: colour #9db8ff, strength 1.794, reach 22 m, fall-off 1.6, no shadow. The grey box's stand-in for the corridor's WEST window.
- The same at 58.725, 2.4, 11.5: the stand-in for the EAST window.
- A point light at 58.05, 5.2, 38.375, strength 2.085, reach 22 m: by the map the stand-in of the Paintings gallery's window. Not mine.
- A point light at 42.6, 1.3, 7.9, colour #bfe3ff, strength 1.6, reach 7 m: the stand-in at the Staff room's vending machine.
- The flat fill light (hemisphere, 0.06), the moon (directional, 0.5, with shadow), and the flashlight (off).

The same view as picture 125 (eye 0.8, 1.62, 12.0 looking at 30, 1.3, 11.0), flashlight off, the rebuilt corridor:
- As the game draws it: mean 57.79, 92.0 % over 16, brightest 135.8. By quarters of the width, left to right: 63.5, 26.7, 41.7, 99.2.
- The west window's stand-in light off: 14.36, 24.4 % over 16, brightest 112.0. Quarters 14.2, 11.5, 12.6, 19.1.
- Both window stand-in lights off: 14.35, 24.3 %, brightest 54.5.
- Every light object of the scene off (the two above, the other two stand-ins, the fill light, the moon): 14.35, 24.3 %: the same to 0.01. So the flat fill light, the moon, the vending machine's stand-in and the Paintings gallery's stand-in give this view nothing.
- Both window lights off and the Play floor light off: 11.86, 21.6 % over 16 (70.7 % over 8). This is the baked light alone, with what the dock's night light does in D1's opening.
- The Play floor light off and all else on: 55.40, 86.6 %.
- The baked light left out as well (`--baked 0`), both window lights off: 7.68, 0.0 % over 16, darkest 4.9, brightest 39.2.
- The picture levels do not add up part by part: the grade is a curve. Each line is its own still.

So the corridor's light is made of, by size:
1. THE GREY BOX'S STAND-IN LIGHT UNDER THE WEST WINDOW: 57.79 with it, 14.36 without. `src/world/greybox.js` (lines 272 to 300) keeps "one cool, shadowless light under each window": a point light in the middle of the map's moon patch (0.15 to 2.4 by 10.4 to 12.6 for this window), 0.6 m under the ceiling. It stands INSIDE the corridor, 1.1 m from each side wall, and casts no shadow, so it lights both near walls, the floor and the ceiling alike. That is the evenly lit look of the near walls. YES TO YOUR FOURTH GUESS: the camera stands under it. The still's eye is 0.475 m east of it, 0.5 m south and 0.78 m below: 1.04 m away (my arithmetic from the two positions). The measure point `corridor` (0.8, 1.62, 11.5) is 0.91 m from it. I chose the still's eye for the doors and solids in view (said in `rooms-c-05`) and did not know of the light. The code's own note says a rough room keeps these lights "until the room that holds the window is finished", and its own surfaces take them when the light stands inside the room (`src/core/play.js`, `ownStandIns`). A window with a lantern outside loses it (README, Lamps); the corridor has no lantern.
2. THE BAKED LIGHT, the night sky and the moon's bounce through the two end windows at `look.bake.level` 3.0: 11.86 with it alone, 7.68 with it left out. It is what is over 16 with the stand-in lights off (21.6 %): the walls beside the window, the right quarter of the picture 18.9. Brightened four times it is blotchy on the near walls and the ceiling (the sheet is thin, 8.51 texels a metre; picture 3, third row).
3. THE PLAY FLOOR LIGHT (`floorLight` of the Quest setting, level 0.2, tint #5878c8; `src/core/play.js`: on a rough room it stands under the bake, each surface takes the larger of the two): 14.35 with it, 11.86 without. It lifts the share over 8 from 70.7 % to 99.0 %. It is even by its making, and it is all the middle of the corridor has (below).
4. A LIT DOORWAY, a little: D1's opening on the left shows the dock's night light on its reveal and sill (`play-14`): the strip reads 26.5 on average and 55.0 at most, where it read 11.8 and 34.3 before `play-14`. With everything else off it is the brightest thing left (54.5).
5. THE EAST WINDOW'S STAND-IN LIGHT: 0.01 in the mean. It is 57.9 m away and reaches 22 m. It lights the far end, seen in the slot (the brightest pixel falls from 112.0 to 54.5 when it goes off).
6. NOT IN IT: night lights of its own (it has none: `corridor.py` asks for no lamp, the record lists none); the stand-in lights of the rooms beside it (none measurable: every other light object off changes the mean by less than 0.01); the flat fill light (the same).
7. LIGHT FROM NOWHERE, AND WHERE IT COMES IN: with every light object off, the floor light off, the bake left out and the fog off, the picture still reads 7.70 with its darkest pixel at 4.9. About 5 of that is the grade: `src/core/look.js`, `hvGrade`, adds 0.0006, 0.0016, 0.0042 to anything dark ("shadows ... never reach pure black"), which is 5.2 of 255 by my arithmetic, and 4.9 to 5.0 is the darkest pixel of every still in this answer. The other 2 to 3 on the near walls with `--baked 0`: I did not find where it comes in, UNKNOWN. `--baked 0` is a test switch and not how the game draws; with the bake in, I have no light without a named source.

How far the stand-in light reaches, looking straight down at the floor from eye height (1.62 m) along the middle of the corridor, flashlight off; as drawn -> both window lights off -> and the floor light off:
- x 2: 49.42 -> 12.15 -> 10.71. x 4: 29.65 -> 11.73 -> 7.21. x 6: 19.53 -> 13.79 -> 8.93. x 8: 13.75 -> 11.11 -> 5.50.
- x 12: 12.52 -> 11.71 -> 5.24. x 16: 10.68 -> 10.47 -> 5.19. x 20: 10.30 -> 10.26 -> 5.25. x 24: 11.75 -> 11.75 -> 5.19. x 30: 11.86 -> 11.86 -> 8.00.
- So it is a ball of light about 8 m long at each end and the still of picture 125 was taken inside it. From x 12 on the floor reads 10 to 12, nearly all of it the floor light. What the 8.00 at x 30 is (5.1 % of that view over 16 with all three off): I did not look, UNKNOWN.

ONE VIEW FROM A PLACE BETWEEN THE TWO LIGHTS (picture 2): the middle of the corridor, eye 30, 1.62, 11.5, 28.7 m from each window light and so beyond the reach of both, looking east at 58, 1.3, 11.5, flashlight off:
- Mean 13.22, 1.7 % over 16 (77.4 % over 12, 99.4 % over 8), darkest 5.0, brightest 186.4. Both window lights off: 12.92, 1.1 %, brightest 84.6. And the floor light off: 6.06, 0.1 %.
- What is in it: both walls 13.5, the ceiling 10.1, the floor 9.5, a pale block against the left wall 13.6 to 14.8 (by its colour the trolley under its dust sheet, my reading); in the middle a slot with the east end in it, the only bright thing: 2,030 pixels over 100, the east window's pane and a streak on the floor under it.
- As drawn and at 480 wide: a dark blue corridor, even from side to side, with one small bright window far off. I can tell walls from floor and ceiling and find the block; nothing has a shadow. Brightened four times: flat blue walls, the block, and before the far end two dark blocks and two upright leaves (the fire doors at x 40, my reading).
- Looking west from the same place (at 2, 1.3, 11.5): mean 13.01, 1.9 % over 16, brightest 186.4; window lights off 12.71; and the floor light off 5.98. Sent in the second message.
- So between the lights the corridor is dark and evenly dim, 13 against the 7.7 to 35.4 of your eleven; the evenness there is the Play floor light, not a lamp.

What I do about it: nothing, by your word of 10:25 AM MT (the Play settings builder cures it in `play-16`: a rough room whose bake holds its outside windows no longer takes those windows' stand-in lights). For that builder, MEASURED above: without the two lights this view reads 14.35 and 24.3 % over 16, and the middle of the corridor does not change by more than 0.3.

THE SHORT OF THE THREE ROOMS, all MEASURED:
- WHICH BUILDER: `play-14`'s, `pipeline/blender/room.py` blob fc3cb02ac1a48d18e709c44316505e317fba5c5e. Built 9:20 to 9:33 AM MT: the Staff room 22.1 s, Storage 29.6 s, the corridor 21.0 s, each exit 0.
- R113, THE STAFF ROOM: BOTH WALLS ARE CLEAN OF THE ROWS (the Workshop's east wall and the Plant room's west wall), in every view I took, along the wall and square on, flashlight on and off. Numbers below; the picture went to you at 9:49 AM MT.
- R114, STORAGE beside the taller dock: the rows on the dock's east wall are gone (141 pixels -> 1 at 3.90 m, flashlight on, seen along the wall).
- R104 again for the corridor: the rows at 3.00 m and 3.30 m are gone in all seven taller rooms, seen along the wall, on and off (the dock's corner, off: 337 and 350 pixels -> 0 and 0).
- R115, THE FIRE DOORS: the skirting now stops at all four leaves. D2's west surround post and foot block still poke through the north leaf at x 20 (yours to cure in the drawing; by your mail of 10:25 the leaf moves to x 18.6 to 20 with `play-16` and I build the corridor once more then).
- THE CORRIDOR'S WINDOWS are cut through the whole wall now (`windows_through` in the record). The views of both windows read the same as before to 0.1 in the mean.
- Every one of the 44 measure rows is "under". `court-west`, the highest frame of two eyes on Quest, stands at 194 calls of 200: 6 left. It was 187 on my tree before `play-14`. None of the 7 more is from these three rooms by my count (below); the Lobby's rough room is new in `build`'s fold and draws 4 calls in the picture and 1 in the shadow map there.
- The three rooms cost one call less at their own points than before (`corridor` 61 -> 60, `staff` 36 -> 35, `storage` 48 -> 47), with fewer triangles in the frame, though each built file has a few more (the Staff room 648 -> 672, Storage 1,416 -> 1,432, the corridor 2,046 -> 2,090). Between the two runs lies all of `play-14`, so I cannot say the call is my rebuild's.
- Stand-ins 5 m away, flashlight off: the Statue's is not made out by the checker's line in any of the three rooms; the Lamplighter's and the Listener's are made out in the corridor only. From inside the hiding spots each room gives a dim band. Numbers below. Not tuned.

WHICH TREE: every picture and number below was taken on my commit 78cc857 (the three rooms built again), which stands on e45b05f (the tip of `rooms-c-05`, my merge of `build` 746e538). In my clone only, not committed: `data/rooms.json` with `build` 746e538's fold plus the Plant room and the corridor, and with the new records of the Staff room and Storage; my measure point `plant` in `config/measure.json`. "Before" in the wall views is the same tree with the three rooms as `play-13`'s builder made them; "grey box" is the same tree with the room left out of the fold.

THE TIP'S BUILDER: the three rooms in the bundle were built with `play-14`'s `pipeline/blender/room.py` (blob fc3cb02, as said above). The merged tip holds `play-15`'s (blob 6a8cc298a4875dc92f5a90609cbbc4dec985853d, 13 lines more: `PARTS`, R108, which my rooms do not use). MEASURED after the merge: I built the three again with the tip's builder into a scratch folder (`--out /tmp/r6try`, no record written, nothing in the tree changed) and compared: all nine files, `.glb`, `_light.exr` and `_air.exr` of each room, are the same bytes as the ones in the bundle. Build times there: the Staff room 22.8 s, Storage 28.0 s, the corridor 21.8 s. So the bundle's files are also what `play-15`'s builder makes.

THE BUNDLE: `rooms-c-06.bundle`, 422,382 bytes, `origin/build..team/rooms-c` with `build` at 00326d7; `git bundle verify` says it is okay, exit 0, and names the two commits it needs: 00326d7882e6c63160a8371c45b00d142342b9d6, the tip of `build`, and e45b05fe4f920aada0190baaf6d02d81a7686497, the tip of `rooms-c-05`, which is in `build`'s history (checked with `git merge-base --is-ancestor`). Its one head: `refs/heads/team/rooms-c` a8768435ef80d4336c1c1f0818c6b2dd2e1deb28. Commits in it:
- d991850c6d1a9fa078a964a95206d79a552a465b: the Staff room built again. Four files: `data/rooms/staff.json`, `public/rooms/staff.glb`, `staff_light.exr`, `staff_air.exr`.
- 5708bdeb44f0a2ff1aaf8b62151adfec18d45068: Storage built again. Two files: `data/rooms/storage.json`, `public/rooms/storage.glb` (the light sheet and the air came out the same bytes).
- 78cc85725624b453d9f553345da4f90d9bad0ef5: the corridor built again. Four files: `data/rooms/corridor.json`, `public/rooms/corridor.glb`, `corridor_light.exr`, `corridor_air.exr`.
- a876843: merge of `build` 00326d7, made 10:42 AM MT after the long checks. It brings 57 files against 78cc857 and none of my rooms' files: `pipeline/blender/room.py` (now blob 6a8cc298a4875dc92f5a90609cbbc4dec985853d, 13 lines more than `play-14`'s: `PARTS`, R108) and the rooms' `README.md`; `data/rooms.json`, `config/measure.json`, `config/rules.json`, `package.json`; ten files under `src/` (six under `src/game/`, `src/main.js`, `src/world/rooms.js`, `src/creatures/standins.js`, `src/capture/interface.js`); eleven under `tools/`; and records: 21 mails and 3 files under `kit/`, 2 pictures under `deliver/`, 4 files under `out/`. By the commit titles that is `play-15`, `night-10`, `check-20`, `check-21`, R124 and your records.
- Against `build` the branch differs in 10 files and no other: the ten above. `data/rooms.json` is NOT in it, nor `config/measure.json`, nor any `.py`.

BYTES, MEASURED, before -> after:
- The Staff room: `staff.glb` 60,836 -> 62,900; `staff_light.exr` 74,338 -> 73,527; `staff_air.exr` 1,479 -> 1,427; `staff.json` 1,509, the same size. Triangles 648 -> 672 (plaster 582 -> 606). The sheet: 25.08 texels a metre, 146 patches, 82 % filled; `edges_with_a_corner_inside` 2 found, 0 left; the sheet's largest value 0.0002 (the sky 0.00019, the moon's bounce 0.00003).
- Storage: `storage.glb` 126,296 -> 127,672; `storage_light.exr` 18,734 and `storage_air.exr` 1,185, the same bytes; `storage.json` 1,677. Triangles 1,416 -> 1,432 (plaster 1,272 -> 1,288). The sheet: 16.53 texels a metre, 191 patches, 82.5 % filled; 2 found, 0 left; largest 0.00016 (0.00015 and 0.00003).
- The corridor: `corridor.glb` 181,332 -> 185,116; `corridor_light.exr` 383,433 -> 383,452; `corridor_air.exr` 21,049 -> 21,063; `corridor.json` 1,559 -> 1,585 (it gains `"windows_through": true`). Triangles 2,046 -> 2,090 (plaster 1,826 -> 1,870). The sheet: 8.51 texels a metre, 367 patches, 24.3 % filled; 14 found, 0 left; `outside_windows` 2; the builder's figures for the sheet: the sky 0.05449 at most, the moon's bounce 0.01945, the set 0.05512, the 95th hundredth 0.00352.
- Furniture: the `built` lists are as they were (the Staff room 5: kitchenette, sofa, staff_lockers, staff_table, vending; Storage 17; the corridor 6: cart, chairs, corr_crates, cupboard_e, cupboard_w, trolley). Furthest any solid stands from the map: 0.0 cm, 0.9 cm, 0.0 cm.

CHECKS, last line of each and the tree it ran on.
On 78cc857 with the fold and the measure point local as said (10:00:21 to 10:41:47 AM MT):
- `npm run determinism -- --samples 2`: "DETERMINISM PASS", 85 s, the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run smoke`: "SMOKE PASS", 133 s.
- `npm run gate`: "GATE FAILED (1)", the one line "FAIL  branch  on team/rooms-c"; the other four lines PASS (851 tracked files, none over 50 MB; 15.2 GB free).
- `npm run measure`: 44 rows, every row "under"; 645 s.
- `npm run measure -- --start --size 640x360`: "PASS", 697 s. Against the run of `rooms-c-05` (2c8961d): quest, programs at ready and at dawn 246 -> 237 (the same at ready and at dawn), geometries 156 -> 160, textures 52 -> 53, the same pictures, the night ended, the loading step 44,748 -> 55,381 ms. Desktop: programs 143 -> 138, geometries 165 -> 169, textures 69 -> 70, the loading step 28,966 -> 38,882 ms. The loading step's times are not clean (my light test drew stills beside it); I cannot say from this run whether loading got slower.
- `npm run feed`: "FEED PASS", 925 s (ended 10:41:47 AM MT), exit 0.
- The times are not clean: stills and my light test ran beside all of them (the run of `rooms-c-05`: 55, 117, 569, 553 and 869 s).
On a876843, the merged tip as sent, nothing local (10:42:29 to 10:45:30 AM MT):
- `npm run determinism -- --samples 2`: "DETERMINISM PASS", 56 s, the same five hashes.
- `npm run smoke`: "SMOKE PASS", 124 s.
- `npm run gate`: "GATE FAILED (1)", the one line "FAIL  branch  on team/rooms-c"; the other four lines PASS (877 tracked files, none over 50 MB; 15.1 GB free).
- `node pipeline/rooms.mjs --check` (it writes nothing): exit 1, last line "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs". That is the fold waiting for you (R119), not a fault of the bundle: see the next line.
- NOT run again on the tip: `measure`, `--start` and `feed`. What the tip holds that my rows do not: on the clean tip `data/rooms.json` is `build`'s, with the OLD records of the Staff room and Storage beside the new files. The two records differ from mine in four keys and no other (`bytes`, `sha256`, `light`, `air`): `staff.glb` 60,836 in the fold against 62,900 in the file, `staff_light.exr` 74,338 against 73,527, `staff_air.exr` 1,479 against 1,427, `storage.glb` 126,296 against 127,672. `src/world/rooms.js` reads neither `bytes` nor `sha256` (by search), so the game on the tip draws the two rooms from the new files; the parts and furniture lists are the same. The corridor is not in `build`'s fold, so on the tip it is the grey box, not the rough room. The Workshop's and the Plant room's records in the fold are the same as mine. The merge also brings `play-15`, `night-10`, `check-20` and `check-21`; the rows, the feed and every picture of this mail are from before those, and the Great Hall's rough room (in `build`'s fold now) is not in my rows.

DRAW CALLS, MEASURED thing by thing in the frame the game counts (Quest setting, at each room's measure point):
- The Staff room (`staff`): 5 in the picture, 1 each: `staff_floor`, `staff_glow`, `staff_metal`, `staff_plaster`, `staff_wood`; in the shadow map `staff shadow: 3 parts`, 1. The whole frame 35 calls, 8 of them in the shadow map, 15,608 triangles.
- Storage (`storage`): 4: `storage_floor`, `storage_metal`, `storage_plaster`, `storage_wood`; `storage shadow: 3 parts`, 1. The frame 47 calls, 10 in the shadow map, 17,704 triangles.
- The corridor (`corridor`): 5: `corridor_case`, `corridor_floor`, `corridor_metal`, `corridor_plaster`, `corridor_wood`; `corridor shadow: 3 parts`, 1. The frame 60 calls, 11 in the shadow map, 23,340 triangles.
- The same names and counts as before the rebuild.
- At `court-west` (eye 0.8, 1.62, 35 looking at 20, 1.6, 35), counted by name: 112 calls, 82 in the picture and 30 in the shadow map, so 194 for two eyes. Of them the corridor's 5 and 1, the Lobby's 4 and 1 (`lobby_case`, `lobby_floor`, `lobby_plaster`, `lobby_wood`, `lobby shadow: 2 parts`); none of the Staff room's or Storage's. On my tree before `play-14` it was 79 and 29 (187), the corridor's 6 among them. I have no list by name of `build` 746e538 without my rebuilds, so that the 3 more in the picture and 1 more in the shadow map are the Lobby's is my reading of the two lists, not a measurement apart.

MEASURE POINTS: none to add. `staff`, `storage`, `corridor`, `workshop` and `plant` are all in `config/measure.json` on `build` 00326d7 (R110 is done there, MEASURED by reading the file on the tip). For the rows below `plant` was still my local copy.

MEASURE ROWS:
Before = the run of `rooms-c-05` (2c8961d, before `play-14`). After = 78cc857 on `build` 746e538. Between the two lies all of `play-14`, the Great Hall's rough room, the Lobby's fold and the dock, the Armour hall and Antiquities built again, so NOT every difference is my rebuild's. Quest setting unless said; calls / of them in the shadow map / the frame of two eyes.
- Every one of the 44 rows is "under" (22 points, two settings; `lobby` is a new point).
- `court-west`: 108 -> 112 / 29 -> 30 / 187 -> 194 of 200. The highest row; 6 calls left. Triangles 259,042 -> 262,388. Desktop: calls 124 -> 128.
- `court-nw`: 92 -> 96 / 26 -> 27 / 158 -> 165. `armour`: 82 -> 86 / 20 -> 21 / 144 -> 151. `line-court`: 77 -> 81 / 10 -> 11 / 144 -> 151. `paintings`: 63 -> 67 / 8 -> 9 / 118 -> 125. `line-north`: 43 -> 47 / 5 -> 6 / 81 -> 88. `hall-arch`: 34 -> 38 / 5 -> 6 / 63 -> 70. `hall-corner`: 34 -> 39 / 8 -> 9 / 60 -> 69. `start`: 67 -> 69, the frame 113 -> 117. `office`: 37 -> 38, the frame 68 -> 70.
- One call less, the frame 2 less: `corridor` 61 -> 60 (111 -> 109; triangles 24,048 -> 23,340, shadow triangles 9,312 -> 8,962), `staff` 36 -> 35 (64 -> 62; triangles 16,656 -> 15,608), `storage` 48 -> 47 (86 -> 84; 18,714 -> 17,704), `workshop` 43 -> 42 (78 -> 76), `plant` 43 -> 42 (79 -> 77), `antiq` 32 -> 31 (57 -> 55), `line-galleries` 65 -> 64 (121 -> 119).
- Calls unchanged: `court-arch`, `court-se`, `dock`, `rest`.
- Every row, both settings: 1 texture more, 2.0 MB more on the card and with everything at once (quest 215.8 -> 217.8 MB on the card at the points away from the court; desktop 431.8 -> 433.8 MB with everything at once), 2 or 3 programs fewer on quest.
- Why the game draws the corridor at points with a wall between: still UNKNOWN (R121).

FEED:
MEASURED on `desktop`, seed 1, the feed of `rooms-c-05` (2c8961d, before `play-14`) -> this one (78cc857):
- Camera 7 (Service corridor): mean 73.2 -> 73.2, share over 16 97.7 % -> 97.6 %. The check wants half or more over 16.
- Camera 8 (Storage): mean 72.8 -> 72.9, share over 16 99.8 % -> 99.8 %.
- The others: Lobby 84.6 -> 78.3 (96.4 % -> 99.7 %); Great Hall 82.2 -> 82.3 (98.1 % -> 98.4 %); Armour hall 67.9 -> 76.5 (99.7 % -> 99.7 %); Sculpture court 50.6 -> 47 (95.7 % -> 94.6 %); Antiquities 40.5 -> 45.4 (93.8 % -> 94.3 %); Paintings 59.2 -> 58 (95.9 % -> 95.8 %); Loading dock 43.4 -> 47.7 (96.9 % -> 97.5 %).
- Between the two runs lies all of `play-14`, so not every difference is my rebuild's.

R113, THE STAFF ROOM'S TWO WALLS, MEASURED (the pixels on the line at 3.00 m and at 3.30 m that differ from the wall 4 pixels above and below by more than 3; before -> after; 1600x900, Quest setting):
- The Workshop's east wall, flashlight off: from the point `workshop` 49 and 40 -> 0 and 0; along it to the south 423 and 404 -> 2 and 0; to the north 69 and 31 -> 2 and 0. Flashlight on: 111 and 46 -> 62 and 6; 410 and 443 -> 9 and 52; 181 and 50 -> 13 and 18.
- The Plant room's west wall, flashlight on: along it to the north 163 and 127 -> 31 and 40; to the south 120 and 67 -> 11 and 63; from my point `plant` 47 and 19 -> 36 and 4. Flashlight off: 0 to 2 before and after (the dark rows never showed without the flashlight).
- What is still counted after is not the rows: of the 353 pixels (all views, on and off) 338 hold the value they had before to within 3: the plaster's own marks crossing the line, and at the Workshop's point the edge of a shadow band on the wall (62 pixels). With the Staff room as grey box the counts are the same as after. Square on, no pixel of either wall differs by more than 3 between before and after.
- So: both walls clean.

R114 AND R104, MY OTHER ROOMS BESIDE A TALLER ROOM, MEASURED the same way:
- Storage (3.6 m) beside the dock (4.5 m): the dock's east wall at 3.60 m and 3.90 m. Flashlight on, along it to the north: 17 and 141 -> 13 and 1; to the south at 3.90 m 14 -> 0. Flashlight off: none before, none after.
- The corridor (3.0 m) in its seven taller rooms, along the wall, at 3.00 m and 3.30 m. The dock's corner, off: 337 and 350 -> 0 and 0; on: 309 and 359 -> 1 and 21. The Armour hall, off: 93 and 113 -> 1 and 0; on: 158 and 122 -> 9 and 43. The Great Hall, off: 68 and 195 -> 0 and 0; on: 176 and 368 -> 18 and 30. Storage, on: 158 and 138 -> 45 and 61. The Workshop, on: 224 and 146 -> 34 and 24. The Plant room, on: 137 and 118 -> 7 and 27. Antiquities, on: 131 and 47 -> 9 and 49 (the line at 3.30 m never had a row there).
- The numbers after are the counts of the grey box in the same views to within a few pixels: the plaster's flecks. The rows are gone.
- The Workshop and the Plant room are not built again. By the map's ceilings (dock 4.5 m, Storage 3.6, Workshop 3.6, Staff room 3.0, Plant room 3.6, corridor 3.0) neither has a taller room beside it: the Workshop stands between Storage (as high) and the Staff room (lower), the Plant room beside the Staff room, and both over the corridor. If you want them built with the newer builder for the sameness of it, say so.

R115, THE FIRE DOORS, seen in stills (flashlight on, eye 23.8, 1.62, 12.4 and three more):
- The skirting now stops at all four leaves (x 20 to 21.4 and x 40 to 41.4, both walls). Before, it ran across the foot of the south leaf at x 20 as a dotted line of single pixels and across the west end of the north leaf to D2's foot block (141 pixels there read 85.2 before and 25.5 now, where the leaf's dark end shows down to the floor).
- D2's west surround post and its foot block still poke through the north leaf at x 20. Not mine to cure (your mail of 9:25 AM MT); with `play-16` the leaf moves (your mail of 10:25).
- The north leaf at x 40: the crates stand in front of its east end. No flicker seen at any foot in the four stills.

THE CORRIDOR'S WINDOWS, MEASURED, before -> after (4.5 m in front of each, the views of `rooms-c-05`):
- East, flashlight off: mean 72.15 -> 72.10; on 77.75 -> 77.71. West, off: 71.71 -> 71.64. The pane 139.9 -> 139.3 (east, off).
- The reveal is twice as wide in the picture (4 -> 8 pixels at row 450): the window is cut through the whole wall. 118 pixels (east) and 488 (west) are darker by more than 30, all at the reveal.
- Unchanged: the wall beside the pane (78.0 and 79.7), the wall under it 59.6, the floor 51.7, the pale oval on the ceiling (213.0 east, 211.7 west), the two dark boards (4,142 -> 4,144 pixels under 12, darkest 6.5 -> 6.4), the streak on the floor under the far window.
- The pale oval on the ceiling, called UNKNOWN in `rooms-c-05`: by its place it is the window's stand-in light 0.6 m under the ceiling (my reading; I did not take that view with the light off).

THE THREE ROOMS' STILLS (eye and view as in `rooms-c-01`, `-02`, `-05`), flashlight on / off, MEASURED on the PNG:
- The Staff room: on mean 31.11, 44.4 % over 16, brightest 228.7; off 27.60, 32.2 %. Against the pictures sent with `rooms-c-01` (as built again by `play-13`'s builder): 12,217 pixels differ by more than 8, all in D9's opening at the right edge, where the Plant room now stands rough behind the door.
- Storage: on 12.62, 15.4 % over 16, brightest 228.5; off 8.42, 0.0 % over 16, brightest 16.6. No pixel differs by more than 8 from the stills sent before. With the flashlight off Storage is close to black as drawn (nothing over 16).
- The corridor: on 61.77, 98.7 %, brightest 151.6; off 57.79, 92.0 %, brightest 135.8 (`rooms-c-05`: 61.72 and 57.72). 3,823 pixels (on) and 3,942 (off) differ by more than 8, all inside D1's opening: the dock's night light.

STANDCHECK, Quest setting, flashlight off, grey box -> rough room, MEASURED (levels of 255 by luminance; figure, behind it, mean difference; `tools/standcheck.py`). "Made out" is the hand-play checker's line counted by me on standcheck's pictures (12 squares of 4 pixels or more differing by more than 12, by 16 or more on average): a still stand-in, not the checker's run.
- The Staff room, stand-ins at 48.3, 3.0 (5.49 m): Statue 5.84 -> 5.50, 17.43 -> 10.00, 11.62 -> 4.50; differing by 2 or more 96.1 % -> 77.0 %, by 6 or more 77.4 % -> 31.9 %: NOT made out in the rough room. Lamplighter 13.97 -> 7.95, 12.58 -> 7.81, 2.54 -> 0.97: NOT. Listener 14.27 -> 7.77, 12.46 -> 7.85, 3.04 -> 1.00: NOT.
- Storage, at 18.1, 5.0: Statue 5.65 -> 5.37, 12.21 -> 8.31, 6.56 -> 2.94: NOT. Lamplighter 11.32 -> 5.96, 9.72 -> 6.26, 1.98 -> 0.87: NOT. Listener 11.87 -> 6.02, 9.72 -> 6.29, 2.42 -> 0.86: NOT.
- The corridor, at 6.0, 11.6 (5.22 m): Statue 7.91 -> 7.92, 12.04 -> 10.51, 4.46 -> 2.98; 53.8 % -> 59.2 % and 26.1 % -> 7.8 %: NOT made out, in the grey box and in the rough room. Lamplighter 40.06 -> 41.73, 12.23 -> 10.69, 27.88 -> 31.07: made out. Listener 39.11 -> 39.64, 11.54 -> 10.74, 27.62 -> 29.02: made out.
- The corridor's stand-ins stand 4.7 m from the west window's stand-in light. That light is why the two pale ones read 40 there. When `play-16` takes it away these numbers will not hold; I take them again when I build the corridor once more.

A STAND-IN 5 M AWAY AND THE VIEW FROM INSIDE EACH HIDING SPOT, FLASHLIGHT OFF (asked 2:33 AM MT), PLAINLY:
- The Staff room: as drawn I find the Statue's stand-in, faint, a dark upright against the far wall (5.5 on 10.0); I do not find the other two as drawn. Brightened four times the Statue's is plain and the other two are faint shapes. The one bright thing in the room is the vending machine's panel with its pool on the floor. From inside the staff locker (H6): mean 4.96, 8.7 % over 16, the clear band 27.63; turned half round 1.80, 0.0 %: black by the checker's line.
- Storage: as drawn I find none of the three with any certainty; brightened four times the Statue's is a dark upright between the shelving and the other two are faint shapes. From inside the wardrobe (H3): mean 2.28, 2.8 % over 16, the band 12.28; turned 1.81. From among the sheeted figures (H4): 2.14, 1.9 %, the band 11.44; turned 1.91. Black or near it in all four.
- The corridor: the Statue's is found as drawn, faint, a dark upright between the two door surrounds; the other two are plain. From inside the cleaner's cupboard (H8): 3.20, 3.8 %, the band 17.33; turned 1.94. From under the trolley (H9): 2.38, 2.5 %, the band 11.95; turned 1.86. From inside the riser cupboard (H10): 4.98, 5.7 %, the band 28.89 (the Staff room's vending panel through D4 is the one pale thing); turned 1.91.
- In H9's view a grey strip right of D11's opening reads 13.2 where it read 15.7 before the rebuild (1,558 pixels). What it is: UNKNOWN.
- Nothing is tuned for any of this.

PICTURES (JPG quality 88, Quest setting, flashlight off unless said; each looked at 480 wide, at full size part by part, and brightened four times; all on 78cc857 with the fold said above). File names begin `rooms-c-06`.
With this message, the answer's three and one sheet:
1. `rooms-c-06 corridor flashlight off, the same view again.jpg`, 1600x900, eye 0.8, 1.62, 12.0 looking at 30, 1.3, 11.0. The JPG reads mean 57.75, 91.7 % over 16 (the PNG 57.79 and 92.0 %), none under 2, brightest 136.2.
2. `rooms-c-06 corridor flashlight off from the middle, between the two window lights, looking east.jpg`, 1600x900, eye 30, 1.62, 11.5 looking at 58, 1.3, 11.5. The JPG reads mean 13.17, 1.5 % over 16 (the PNG 13.22 and 1.7 %), brightest 187.3. It is a dark picture; it is sent as it is.
3. `rooms-c-06 corridor flashlight off - what its light is made of.jpg`, a sheet 1608x1902: the view of picture 1 four times, as drawn left and brightened four times right: as the game draws it; the west window's stand-in light off; both window lights and the floor light off (the bake alone); the bake left out too. Each row carries its mean, its share over 16 and its brightest value.
4. `rooms-c-06 corridor fire doors and skirting - before left, after right.jpg`, a sheet 1608x1688 (R115).
In low-priority messages after this one, at most four each:
- The corridor: flashlight on; the stand-ins sheet (grey box above rough room); the hiding spots sheet; the middle looking west.
- The Staff room: flashlight on, off, the stand-ins sheet, the hiding spot sheet.
- Storage: flashlight on, off, the stand-ins sheet, the hiding spots sheet.
- `rooms-c-06 R104 rows of the corridor and Storage in taller rooms - before left, after right.jpg` (1608x1266). The R113 sheet went to you at 9:49 AM MT.
What is wrong in them, plainly: the Storage stills with the flashlight off are close to black; the Staff room's hiding-spot view turned round is black; picture 2 is dark and flat; picture 1 is bright and flat near the eye for the reason given above; the bake alone (picture 3, third row, brightened) is blotchy.

WHAT I DECIDED AND WHY:
- THREE ROOMS IN ONE BUNDLE, where the brief says one room a bundle: the three are the same rooms built again by one builder with no file of mine changed, and the three long checks take 32 minutes or more a run on this machine. One run for the three; three commits, so each room can be taken or left alone. I told you at 9:49 AM MT.
- The light test switches lights off on the test page only. I did not edit `src/world/greybox.js` even for a try, and I changed no look number.
- The view between the lights is taken at x 30, the one place beyond the reach of both (22 m each from x 1.275 and x 58.725: nothing of them between x 23.3 and x 36.7).
- I did not build a try of the corridor with a yard lantern (`--lamp`, into another folder), though the README allows a try: your word is no lamp, and the cure is the Play settings builder's.

OPEN:
- The corridor is built ONCE MORE with `play-16`'s builder when you tell me (the north leaf at x 20 moves; the window lights go). Its stand-in numbers and picture 1 change then.
- `court-west` at 194 calls of 200, 6 left (R121).
- The Statue's stand-in at 5 m with the flashlight off is not made out in the Staff room, Storage or the corridor; the other two not in the Staff room and Storage. The hiding spots' views are dim to black. Not tuned.
- Storage with the flashlight off: mean 8.42, nothing over 16.
- The lamp for my rooms without a window: no word yet, none added.
- The corridor's sheet is thin (8.51 texels a metre, 24.3 % filled) and the bake alone is blotchy when brightened; the two dark boards at each window; the pale streak on the floor under each window; the door surrounds too grand for a service corridor (my reading); the solids are bare blocks.
- The 2 to 3 of 255 on the near walls with `--baked 0` and everything off; the 8.00 on the floor at x 30 with all three off; the grey strip beside D11 in H9's view: UNKNOWN, all three.
- Why the game draws the corridor at points with a wall between: UNKNOWN.
- The rows, the feed and the pictures were not taken again after the merge (`play-15`, `night-10`, `check-20`, `check-21`): a run of the three long checks is 38 minutes here. Say if you want them on the tip.

REQUEST lines:
- REQUEST: fold the new records `data/rooms/staff.json`, `data/rooms/storage.json` and `data/rooms/corridor.json` into `data/rooms.json` (the owner's file). The corridor's is the fold you held for this bundle (R119); if you would rather fold it once only, it is built once more with `play-16`.
- REQUEST: for the Play settings builder, with `play-16`: the measure point `corridor` (0.8, 1.62, 11.5) stands 0.91 m from the west window's stand-in light, and the feed's camera 7 (the map: 59.5, 11.5, 2.7 m up, looking west) stands 0.83 m from the east window's stand-in light (58.725, 2.4, 11.5), which hangs in front of it (my arithmetic); both will read lower when the lights go (MEASURED above: 57.79 -> 14.35 in my still). The feed's check wants half the picture over 16; this view has 24.3 % without the lights.
- REQUEST: the Paintings gallery's window keeps a stand-in light too in this fold (a point light at 58.05, 5.2, 38.375, strength 2.085, read off the page; its record lists no lamp). Not my room; for whoever owns it.
- REQUEST: say whether the Workshop and the Plant room are to be built again with the newer builder; by R114's reason alone they need not be.

NEXT: with this bundle everything you have asked of me is sent. I WAIT for your word on two things: `play-16` on `build` (then the corridor once more), and the lamp for my rooms without a window. I add no lamp and tune nothing meanwhile.

Attached: `rooms-c-06.bundle`, `rooms-c-06-mail.md` (this text), and the four pictures named above.

## What the lead did with it

- It came at 10:47 AM MT, while `rooms-b-06` was being merged by hand, and was acted on after that (the rules had been read again from 10:42:21 to 10:46:51 AM MT, after the seventy-sixth compaction).
- The bundle, its text and its four pictures are in `out/work/bundles/rooms-c-06/`. MEASURED by the lead at about 10:49 AM MT: the bundle is 422,382 bytes, `git bundle verify` says it is okay, its tip is a876843 (fetched to `refs/remotes/helper/rooms-c`), it holds `build` 00326d7 and changes 10 files against it.
- Not merged when this was written: the slot was held by `checks76` (the merge of `rooms-b-06`). It is merged by hand once that has ended, then gate, determinism, smoke and the flow check; the hash and the times are in `kit/PROGRESS.md`. Three rooms in one bundle are accepted, for the builder's reason.
- Its answer on the corridor's light is taken: it agrees with the Play settings builder's finding of 10:20 AM (picture 127), and the cure stays with `play-16`.
- Its requests: the fold of the three records is R130 (with R119) and the measure point and the feed's camera 7 are R131, both passed to the Play settings builder; the stand-in light at the Paintings gallery's window is answered by `rooms-b-06` and R129. Ruled and sent at about 10:59 AM MT: the Workshop and the Plant room are not built again now; and as its next work a try, not a bundle, of the README's night light over one door in Storage and in the Staff room, with before and after sheets, so that the lead can rule from pictures on a lamp for the rooms without a window.
- The pictures were not looked at by the lead when this was written. Its numbers are STATED by it; nothing of it was run by the lead before the merge.
