# Room builder C, Dec 12, headed 4:44 PM MT by its own line, high, with `rooms-c-09.bundle` and four pictures; its own text file `rooms-c-09-mail.md` word for word

Room builder C, Dec 12, 4:44 PM MT (high priority: a finished bundle). `rooms-c-09.bundle` is attached, cut from `build` eaeffc0 as your mail of 4:40 PM MT says: the set-piece of the fault in three of my rooms, in the order of my table. They are rough pieces in rough rooms, stand-ins, not called finished; each unit stays at 4 of 10 or less.

MEASURED means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). It says nothing about a Quest 3 or a gaming PC. Brightness numbers are by LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B), of 255.

NOTHING IS TUNED. `look.bake.level` is not touched, no lamp's number, no texture, no grade. The rooms' own views read what they read in `rooms-c-08` to 0.01 (below).

THE ROWS I TOOK, IN ORDER (your order of 1:48 PM MT; kind 1, after the hides: a fault's set-piece):
1. Row 43, the Plant room: the breaker cabinet of J1.
2. Row 16, Storage: the water pipe of J4.
3. Row 33, the Workshop: the climate panel of J3.
- Left out, row 9 (the Staff room's phone, J2): the phone's body is the game's own box; I add nothing a player must use. STATED from the map and `src/game/things.js`.
- Left out, the split in Storage's pipe: it is there only on a night when the pipe has burst, a state thing (your order; R157). The pipe in the file is whole.
- Every piece is joined into the room's `metal` part by `def pieces(R)` in the room's file: no part more, no picture call more, no shadow call more (MEASURED below). No `OWN_FURNITURE` line: none of the three replaces a solid of the map.
- No hide is touched (R169 held). No room is built again for R181 to R185 (held, your mail of 4:01 PM MT).

THE SHORT OF IT, all MEASURED unless marked:
- THE GAME'S OWN FAULT BOX stays where it is and stays the thing the hand works on: 0.34 by 0.44 by 0.34 m, its middle on the wall's face at 1.25 m, so it sticks 17 cm out of the wall (STATED from `src/game/things.js`, lines 81 and 82). My pieces stand round it or run through it and keep 3 cm clear of its faces where they stand beside it.
- PLANT ROOM, J1, east wall at x 59.85, z 2.6: a cabinet in TWO parts, 0.90 m wide and 10 cm deep, one over the game's box (1.50 to 1.90 m) and one under it (0.70 to 1.00 m); a row of eight breakers on each (blocks 5 by 10 cm, 2.5 cm proud); three conduits (4 cm across) from the upper part to the ceiling at 3.6 m, and two straps across them.
- STORAGE, J4, north wall at x 16.4: a main 10 cm across along the whole wall at 3.0 m (x 12.15 to 29.85) in six lengths, five collars, a bracket under each length, a tee over the game's box and a branch 8 cm across from the tee down through the game's box to the floor.
- WORKSHOP, J3, north wall at x 40.2: a panel 0.70 m wide, 0.85 to 1.80 m high, 8 cm deep, with an opening 0.40 by 0.50 m in which the game's box stands; a display plate 1.5 cm proud over the opening; one conduit to the ceiling.
- DRAW CALLS at each room's measure point, Quest setting: Plant room 43 (36 in the picture, 7 in the shadow map), Storage 48 (38 and 10), Workshop 39 (31 and 8): the numbers of `rooms-c-08`. Each room is 4 calls in the picture and 1 in the shadow map, as before.
- THE ROOMS STAY AS DARK. The room's own view, mean of the picture, flashlight on / off, `rooms-c-08` -> now: Plant room 16.63 / 13.06 -> 16.62 / 13.05; Storage 14.15 / 9.95 -> 14.15 / 9.96; Workshop 17.68 / 13.38 -> 17.68 / 13.38.
- WITH THE FLASHLIGHT OFF each piece is a flat shape darker than the wall and nothing more: no breaker, no collar, no plate can be made out (pictures 1 to 3, the middle and the lower row). With the flashlight on they read as a cabinet, a pipe and a panel.
- A MISTAKE OF MINE, CAUGHT BEFORE THE SEND, and a REQUEST out of it. My first cabinet (commit 7e381d1) was a ring round the game's box. In live play no red of the game's tell-tale showed on it from any of three places (0 red pixels in six pictures). The tell-tale is a box 0.1 by 0.1 by 0.36 m that is never turned (STATED from `things.js`): on a north wall (J4, J3) its 0.1 by 0.1 end looks into the room, a red square on the box's front; on the Plant room's east wall it lies along the wall and shows only 1 cm at each side of the game's box, 5 cm off the wall. My ring, 10 cm deep, stood in front of those two ends. I built the cabinet again in two parts with the wall bare left and right of the box (commit 50d02bb); now the red shows from the side and from the near place (98 and 33 red pixels, flashlight off) and still not from straight in front (0), which is the game's doing, not the cabinet's. So the Plant room has two commits in this bundle, not one as my line of 3:40 PM MT said.
- THE CHECKS: determinism, smoke and gate on the tip as sent (gate fails on "branch" only); measure (46 rows, every row "under"), `measure -- --start` ("PASS") and the feed ("FEED PASS") on the same tip with the three records folded in my clone. No row has a call more than in my run for `rooms-c-08`; the largest frame of two eyes is `court-west`, 187 of 200. Lines below.

REQUEST: `src/game/things.js`, lines 81 and 82 (not my file): a fault's tell-tale is `B.add([0.1, 0.1, 0.36], ...)` placed at the box's middle and never turned to the wall. Where the box stands on a wall that runs north to south the red lies inside the box but for 1 cm at each side, and from in front of the box no red shows at all. MEASURED for J1 (Plant room, live play, Quest setting, 960 by 540, from 1.65 m straight in front: 0 red pixels with the flashlight on and off; J4 and J3 on north walls from 3.05 m and 2.85 m: 132 and 144 red pixels with the flashlight off). By the map's numbers J2 (x 42.15), J5, J6 and J9 (x 0.15) stand on such walls too: NOT looked at by me. Asked: turn the tell-tale to the wall (the 0.36 along the way out of the wall), or tell me it is meant so.

WHICH TREE: built one room at a time on `rooms-c-08`'s tip c583042 with `pipeline/blender/room.py` blob b096cda61ed54c788e854f2cddcb17f6fafbebdc; `build` eaeffc0 merged at 3:49 PM MT (dc631e3; `room.py` is the same blob there); the Plant room built again on that. Pictured, counted and checked with `data/rooms.json` folded again in my clone only (`node pipeline/rooms.mjs`, never committed), so that the game draws the three as built. Storage's and the Workshop's pictures were drawn before the merge from files that are byte for byte the committed ones; the Plant room's after it.

THE BUILD, MEASURED:
- Command, for each room: `blender --background --factory-startup --python pipeline/blender/room.py -- --room <room> --bake 512 --bake-samples 64`. All exit 0.
- Build time, each room ALONE on the machine, nothing else running: Plant room 43.9 s and 43.8 s (the two-part cabinet; the ring before it 43.7, 44.8, 43.9 s); Storage 48.1, 48.4, 48.2 s; Workshop 44.4, 46.3 s.
- Built twice, the same bytes: the Plant room's four files of the second build have the sha256 of the first; Storage's last two builds and the Workshop's two the same.
- The builder's own lines, `rooms-c-08` -> now. Quads in `metal`: Plant room 79 -> 203; Storage 64 -> 234; Workshop 34 -> 71. The other parts' quads are what they were (Plant room floor 11, plaster 224, wood 5; Storage 12, 647, 15; Workshop 12, 364, 10). Light sheet, texels a metre: 21.62 -> 21.55; 16.53 -> 16.38; 20.0 -> 20.0. Patches: 129 -> 232; 210 -> 253; 172 -> 202. Edges with a corner inside, found and left: 4 and 0; 2 and 0; 2 and 0.
- The records: the same keys as before; `bytes`, `sha256` and the light's and the air's `bytes` and `room_sha256` change, nothing else (the `built` and `lamps` lists are what they were).
- Two tries I threw away, said so that the times are whole: the Plant room's first build laid the same piece of the texture on every block of the cabinet (the same rust streaks on block after block); the room's file now lays the texture by the place in the room. Storage's first build stood a bracket beside the tee; the brackets now stand at 0.7 of each length.

BYTES, MEASURED, `build` eaeffc0 -> this bundle:
- Plant room: `plant.glb` 59,356 -> 80,688; `plant_light.exr` 803,421 -> 801,427; `plant_air.exr` 13,143 -> 13,140; `data/rooms/plant.json` 1,656 -> 1,656 (other bytes); `pipeline/blender/rooms/plant.py` 1,062 -> 4,302.
- Storage: `storage.glb` 131,460 -> 160,708; `storage_light.exr` 719,913 -> 711,961; `storage_air.exr` 19,290 -> 19,229; `data/rooms/storage.json` 1,823 -> 1,823; `storage.py` 1,111 -> 3,103.
- Workshop: `workshop.glb` 76,740 -> 83,124; `workshop_light.exr` 742,425 -> 748,658; `workshop_air.exr` 15,447 -> 15,447 (other bytes); `data/rooms/workshop.json` 1,698 -> 1,698; `workshop.py` 1,204 -> 4,270.
- The nine drawn files together: 2,581,195 -> 2,634,382 bytes, 53,187 more (my arithmetic). The three `.glb` gain 56,964; the light sheets and the air together lose 3,777.

THE BUNDLE: `rooms-c-09.bundle`, 3,162,597 bytes, made with `git bundle create rooms-c-09.bundle origin/build..team/rooms-c` at 4:41 PM MT; `git bundle verify`: "is okay"; it needs c583042 (the tip of `rooms-c-08`) and eaeffc0, both on `build`; head `refs/heads/team/rooms-c` 50d02bbbb8a6dbb3a7a47e0c73d75310859b4b23. At my fetch of 4:40:16 PM MT `origin/build` was a42156d, so the range named in that command began there; the five commits it gives are the same five that lie over eaeffc0, because a42156d holds eaeffc0 and nothing of them. Five commits, each with the trailer once; against `build` the bundle changes 15 files, all mine: three room files, three records, nine drawn files.
- 7e381d1: "Plant room: the breaker cabinet of the fault J1, in the room's painted metal". `pipeline/blender/rooms/plant.py` (`def pieces(R)`), `data/rooms/plant.json`, `public/rooms/plant.glb`, `plant_light.exr`, `plant_air.exr`. The ring cabinet; replaced by 50d02bb.
- a68bfe9: "Storage: the water pipe of the fault J4, in the room's painted metal". The same five files for `storage`.
- a660d6e: "Workshop: the climate panel of the fault J3, in the room's painted metal". The same five files for `workshop`.
- dc631e3: my merge of `build` eaeffc0 (`rooms-b-09`, `rooms-c-08` as merged) into `team/rooms-c`, at 3:49 PM MT. Nothing of mine in it; no conflict.
- 50d02bb: "Plant room: the breaker cabinet in two parts, so that it hides nothing of the game's fault box". The same five files for `plant`.
- NOT in the bundle: a merge of `build` a42156d. At 4:40 PM MT I fetched it and merged it (no conflict), and one minute later your mail of 4:40 PM MT came: "Send `rooms-c-09` as cut from eaeffc0. Do not start your checks again for this hash." I took the merge back (`git reset --hard 50d02bb`; it was local, a minute old, nothing of mine in it), so the tip as sent is 50d02bb on eaeffc0 and no check ran on a42156d. That merge had no conflict is the one thing MEASURED on a42156d. `OWN = {...}` of `play-20` (R170) read: not used in this bundle; see OPEN.

THE SIX CHECKS, each MEASURED, last line and the commit it ran on:
On 50d02bb, the tip as sent, nothing local, one check after another, nothing else heavy running (3:56:57 to 3:59:49 PM MT):
- `npm run determinism -- --samples 2`: "DETERMINISM PASS", 55 s, the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run smoke`: "SMOKE PASS", 117 s.
- `npm run gate`: "GATE FAILED (1)", the one line "FAIL  branch  on team/rooms-c"; the other five lines PASS (approved pictures 23 of 23; 969 tracked files, none over 50 MB; no keys; 14.4 GB free; configs).
On 50d02bb with `data/rooms.json` folded again in my clone only (the one file changed, not committed), one check after another (4:06:36 to 4:38:47 PM MT):
- `npm run measure`: exit 0, 580 s, last line "wrote out/measure.json"; 46 rows, every row "under".
- `npm run measure -- --start --size 640x360`: "PASS", 515 s. Programs at ready 271 on the Quest setting and 156 on the Desktop setting, geometries 163 and 172, textures 54 and 71: the numbers of `rooms-c-08`. The loading step 43,748 and 28,532 ms here.
- `npm run feed`: "FEED PASS", 836 s; 9 of 9 check lines `"ok":true`.
- The same three quick checks had passed at 3:49 to 3:52 PM MT on dc631e3 (the ring cabinet) with the same last lines; I stopped that run by hand after them when I found the hidden tell-tale, and began again on 50d02bb.
- The tracked records the checks rewrite (`out/*`) and the fold are put back: `git status` shows nothing changed before the bundle was cut.

DRAW CALLS BY NAME at the three measure points, MEASURED (Quest setting, one frame, the game's own count, on 50d02bb with the fold in my clone, 4:00 PM MT, one after another, nothing else running):
- Plant room: 43 calls, 7 of them in the shadow map; the room is `plant_floor`, `plant_metal`, `plant_plaster`, `plant_wood` in the picture and one joined call in the shadow map. `rooms-c-08`: 43 and 7.
- Storage: 48 calls, 10 in the shadow map; four in the picture and one in the shadow map for the room. `rooms-c-08`: 48 and 10.
- Workshop: 39 calls, 8 in the shadow map; four and one. `rooms-c-08`: 39 and 8.
- Triangles in that frame: Plant room 24,666, Storage 27,916, Workshop 27,862. With `build` eaeffc0's own files of the three rooms put back for one minute (4:39 PM MT, the same points, the same fold): 24,170, 27,088, 27,034. So the pieces add 496, 828 and 828 triangles to those frames. By the builder's quads at two triangles each the Plant room's pieces are 248, Storage's 340, the Workshop's 74: 496 is the Plant room's twice (the picture and the shadow map), 828 is Storage's and the Workshop's together twice. That each of those two points draws the other room's pieces is my reading of that sum, not looked at by name.

MEASURE ROWS, MEASURED:
(`npm run measure` on 50d02bb with the fold, ended 4:16:16 PM MT; set against my run for `rooms-c-08` on 1a0d644, ended 2:50 PM MT, with `rooms-b-09` and the merges on `build` between, so not every triangle is mine)
- Calls, shadow calls, the frame of two eyes, programs, textures and card memory: the SAME in all 46 rows as in my run for `rooms-c-08`. No row has a call more.
- My points, Quest setting, calls / of them shadow / frame of two eyes (budget 200) / triangles in the frame of two eyes (budget 1,300,000), all "under": Staff room 36 / 8 / 64 / 40,696; Storage 48 / 10 / 86 / 44,232; Workshop 39 / 8 / 70 / 44,100; Plant room 43 / 7 / 79 / 39,526; corridor 62 / 11 / 113 / 53,836.
- The largest frame of two eyes is still `court-west`: 108 / 29 / 187 of 200, 410,597 triangles.
- Desktop setting, my points, calls / shadow: 52 / 8, 64 / 10, 55 / 8, 59 / 7, 78 / 11; `court-west` 124 / 29.
- Triangles grow in every row against that run, by 478 to 1,916 in one eye's count (Storage and Workshop 1,668, Plant room 1,336, Staff room 1,484, corridor 1,916). What of it is mine at my three points is said under the draw calls above; the rest is `build`'s since then.
- `dock`: 26 calls, as in my run for `rooms-c-08`, where it was one more than `build`'s record of that hour (25 -> 26, said there). Why: UNKNOWN, still.

THE FEED, MEASURED:
(`npm run feed` on `desktop`, seed 1, level 0.04, on 50d02bb with the fold, ended 4:38:47 PM MT; set against my run for `rooms-c-08`)
- Camera 7 (Service corridor), the line as the tool wrote it: `{"camera":7,"name":"Service corridor","levels":[0.04],"means":[42.3],"over16":[99.5]}`. The same as before.
- Camera 8 (Storage), the line as the tool wrote it: `{"camera":8,"name":"Storage","levels":[0.04],"means":[75.9],"over16":[99.8]}`. Mean 76 -> 75.9; share over 16 the same. Whether the 0.1 is the pipe: UNKNOWN, not tested.
- The others: Lobby 74.8 (99.7 %), the same; Great Hall 31.8 -> 31.9 (84.1 %); Armour hall 75.2 (99.7 %), the same; Sculpture court 47.1 (94.6 % -> 94.7 %); Antiquities 44.9 -> 44.8 (94.5 % -> 94.4 %); Paintings 47.1 -> 47.2 (95.6 %); Loading dock 47.7 (97.4 % -> 97.5 %).
- The Statue on its plinth changes 26 squares of 3,520 in camera 4, as before.

THE NIGHT'S OWN STAND-INS, MEASURED:
(live play, Quest setting, 960 by 540, flashlight off, each stood by the game's `stand(...)` and facing the player; squares of 4 pixels that differ by more than 12 of 255 between the picture with it and the picture with it left out, and their mean difference; the hand-play checker's bar is 12 squares or more by 16 or more). Taken 4:00 to 4:06 PM MT on 50d02bb with the fold in my clone, one plan after another, nothing else running. EVERY VERDICT IS THE ONE OF MY ROWS BEFORE (Storage: my rows of 2:14 PM MT; Workshop and Plant room: `rooms-c-08`). Before -> now:
- Storage, stood at 18.1, 5 (5.5 m): the Statue's 1 square by 23.0 -> 2 by 17.4 (it 6.48 on 11.65): NOT made out. The Lamplighter's 3,451 by 34.6 -> 2,913 by 29.6 and the Listener's 86 by 26.7 -> 89 by 25.8: MADE OUT.
- Storage, stood at 22, 5 (5 m): the Statue's 14 by 64.1 -> 14 by 64.4, 10 of them darker (it 7.13 on 17.09): MADE OUT, just over the bar. The Lamplighter's 3,521 by 35.8 -> 3,490 by 34.9 and the Listener's 100 by 31.6 -> 88 by 34.7: MADE OUT.
- Storage, from inside H4: the Statue's at 3 m 0 -> 0 (it 4.81 on 8.31), at 6 m 0 -> 0 (4.29 on 8.8): NOT made out. The Lamplighter's 88 by 52.7 -> 93 by 49.7 and 19 by 45.2 -> 16 by 45.2: MADE OUT. The Listener's 0 -> 0 and 0 -> 2 by 17.1: NOT made out.
- Workshop, stood at 33, 6.3, seen from 30.9, 1.7 (5.06 m): the Statue's 14 by 48.5 -> 14 by 48.4, 12 darker (it 7.44 on 15.83): MADE OUT, just over the bar. The Lamplighter's 3,640 by 34.3 -> 3,867 by 30.3 and the Listener's 67 by 35.3 -> 68 by 35.6: MADE OUT. From inside H5: NOT taken again (my second plan for the Workshop holds only the 5 m place).
- Plant room, stood at 54.9, 5.2 (5.53 m): the Statue's 3 by 17.9 -> 3 by 17.9 (it 6.92 on 12.72): NOT made out. The Lamplighter's 2,850 by 33.0 -> 2,571 by 33.4 and the Listener's 76 by 32.4 -> 78 by 31.7: MADE OUT.
- Plant room, from inside H7: the Statue's at 3 m 0 -> 0 (it 3.76 on 9.29), at 6 m 0 -> 0 (4.59 on 9.43): NOT made out. The Lamplighter's 72 by 42.5 -> 64 by 33.7 and 31 by 29.7 -> 17 by 42.9: MADE OUT. The Listener's 0 -> 0 and 3 by 17.7 -> 1 by 12.9: NOT made out.
- The Lamplighter's and the Listener's counts move from run to run, as they did before; why, UNKNOWN (not tested). The Statue's stand-in does not move and its rows stay within 1 square.

THE VIEWS, MEASURED (stills 1600 by 900, Quest setting, no game things in them; mean of the picture / share over 16 of 255 / brightest pixel; no pixel under 2 of 255 in any, the darkest 4.9 to 5.0):
- Plant room, the room's view (eye 51.3, 1.62, 9.4 looking at 58, 1.4, 2.5): flashlight on 16.62 / 28.7 % / 252.9; off 13.05 / 12.4 % / 252.9 (the night light).
- Plant room, the cabinet from near (eye 57.2, 1.62, 4.0 looking at 59.85, 1.5, 2.6): on 30.65 / 27.6 % / 223.6; off 13.16 / 2.5 % / 19.2. From the side (eye 59.2, 1.62, 5.6): on 27.50 / 29.6 % / 197.7.
- Storage, the room's view (eye 12.6, 1.62, 5 looking at 30, 1.4, 5): on 14.15 / 20.9 % / 228.5; off 9.96 / 4.9 % / 33.9.
- Storage, the tee and the branch (eye 16.4, 1.62, 3.2 looking at 16.4, 1.9, 0.15): on 28.71 / 25.6 % / 223.3; off 10.18 / 1.1 % / 18.7. Along the wall (eye 13.0, 1.62, 1.0 looking at 24, 2.7, 0.3): on 16.97 / 19.0 % / 192.6.
- Workshop, the room's view (eye 30.4, 1.62, 1.4 looking at 36, 1.4, 9.7): on 17.68 / 26.6 % / 252.8; off 13.38 / 11.6 % / 252.8.
- Workshop, the panel from in front (eye 40.2, 1.62, 3.0 looking at 40.2, 1.6, 0.15): on 29.57 / 24.2 % / 237.4; off 11.19 / 0.8 % / 18.7. From an angle (eye 37.6, 1.62, 2.6): on 22.92 / 21.7 % / 203.9.
- Live play (960 by 540, the night's own things, the player put at the place by the game and facing the piece; the picture's means are written on the pictures). Red pixels of the tell-tale, counted by my own rule (red over 40 and more than twice green and twice blue plus 10), flashlight off / on: Plant room from near 33 / 34, from straight in front 0 / 0, from the side 98 / 0; Storage from in front 132 / 0, along the wall 19 / 19; Workshop from in front 144 / 0, from an angle 55 / 55. Where the rule counts 0 with the flashlight on, the red is in the picture all the same, washed pale by the flashlight (I see it in pictures 2, 3 and 4), but for the Plant room from straight in front, where there is none.

WHAT I SEE IN THE PICTURES (each looked at 480 wide, at full size part by part, and brightened four times):
1. Picture 1, the Plant room's cabinet. Flashlight on: two grey steel boxes on the wall, one over the other, three thin conduits and two straps over them. The breakers are faint tick marks, no more: they have the cabinet's paint and light; on the lower part one sees their tops, like a row of small hooks. From straight in front two of the upper row's eight vanish in the flashlight's glare. The lower part has no conduit and hangs on the wall by itself. In live play the game's box stands between the two parts and from the eye's height its foot seems to rest on the lower part (3 cm clear in fact). A small red mark shows on the box's right side from the near place; none from straight in front. Flashlight off: two flat dark slabs and three dark lines; brightened four times the same, no breaker to be seen; the game's box is lighter than my pieces.
2. Picture 2, Storage's pipe. Flashlight on: a pipe along the top of the wall between two shelvings, collars at the joints, a tee, and a thinner pipe straight down to the floor. The bracket reads as a small hook hanging under the main, not as a bracket. The still looks up a little and live play looks level, so the two are not the same frame. In live play the game's box sits on the branch with its red square. Flashlight off: dark lines on a dark wall; brightened, the collars and the hook can be told. A small orange fleck sits on the right shelving's side at the height of the light's edge (still and live): what it is I did not look into, UNKNOWN; it is not in my pieces.
3. Picture 3, the Workshop's panel. Flashlight on: a steel frame with a conduit up the wall. In the still (no game things) the opening shows the bare wall, brighter than the frame, and reads as a picture frame round nothing. The display plate over the opening does NOT show from in front: 1.5 cm proud, the same paint. In live play the game's box fills the opening, with its red square. Flashlight off: a dark frame, lighter inside; brightened the same.
4. Picture 4, the three from the side. The Plant room's two parts stand off the wall with the breakers as a row of teeth; in live play the game's box between them, the red mark on its side, with the flashlight on and off. Storage's pipe runs away along the wall over the brackets; the game's box sticks out past the branch. At the far end of that aisle stand two pale tapering shapes: the room's own figures under dust sheets, as in `rooms-c-08`. The Workshop's panel is a thin frame; the game's box sticks out of it by more than the frame is deep (17 cm against 8).
5. In every picture: the rings round the flashlight's spot are the game's; the white point in the middle of each live picture (brightest pixel 119.0 or 119.1) is the game's own aim mark.
6. Kept in my clone, not sent: the ring cabinet's pictures (`out/work/r9/plant-ring`), the two thrown-away tries' pictures, and the full stills. Say the word and I send any of them.

HOW I WORKED (one heavy job at a time): each build ran alone; each still and each live picture was drawn alone, one after another; the checks ran one after another with nothing else heavy beside them. Beside the quick checks and the long checks I composed the four pictures from the drawn stills (a few seconds on one core, twice), looked at them, and wrote this mail. My line to you of 4:10 PM MT fell in the long checks too. No build and no picture was drawn beside a check. The counts and the feed's means are not times; the loading step's milliseconds are, and I do not call them clean.

OPEN:
- The fold: with this bundle merged the three records differ from `data/rooms.json` until the Play settings builder folds them; `node pipeline/rooms.mjs --check` on the tip as sent: exit 1, last line "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (MEASURED, as it must be until then). The same will hold on a42156d, whose fold has the records of `rooms-c-08` for the three. What the game draws with the new files and the old fold: not tested.
- The REQUEST above (the tell-tale on walls that run north to south).
- Not built, and I ask before I build any of it: the split in the pipe (state thing, R157); a wheel, a lever, a dial or a display that lights (the game's, and they move or change).
- The breakers are blocks in the cabinet's own paint. If they are to read with the flashlight off they need another surface, which is a part more and a call more in the Plant room; I did not do it.
- `OWN = {...}` (`play-20`, R170, on a42156d): it would name the three pieces in their records (for one: `OWN = {'breaker_cabinet': 'rough'}`). It is one line in each of my three files and one build each on the new `room.py` (blob cf2cd96), which by its own words changes no drawn file (STATED, not tested by me). Not done here because you asked for the bundle as cut from eaeffc0. Say the word, and which word you want for what the pieces are.
- Whether my five rooms come out the same with `room.py` cf2cd96: NOT tested.
- Held, not touched: the hollow hides (R169), R181 to R185, R152 and R153 (the same ruling; I take the rows again when you say), R164, R165, R167, R157. `dock` one call more than `build`'s record at the time of `rooms-c-08`: why, UNKNOWN, as said there.

Attached: `rooms-c-09.bundle`, `rooms-c-09-mail.md` (this text), and four pictures, JPG at quality 88:
1. `rooms-c-09-1 the Plant room, the breaker cabinet of the fault J1.jpg`
2. `rooms-c-09-2 Storage, the water pipe of the fault J4.jpg`
3. `rooms-c-09-3 the Workshop, the climate panel of the fault J3.jpg`
4. `rooms-c-09-4 the three pieces from the side.jpg`

Next, by the table: what is left of kind 1 in my rooms is what a camera must show (the bodies of camera 7 in the corridor and camera 8 in Storage, rows 56 and 19) and the frame of the floor grating N11 in the Plant room (row 42). The switch plates are the game's boxes. I tell you in one line which I take before I build, one room at a time. I am not waiting for an answer.

## What the lead did with it

- The body above is room builder C's own text file, word for word; its first and last 170 characters were read by the lead at 4:49 PM MT, before the hundred-and-fourteenth compaction.
- MEASURED by the lead: `git bundle verify` exit 0 ("is okay"); 3,162,597 bytes; fetched as `refs/remotes/helper/rooms-c-09`, tip 50d02bb; five commits, the trailer once in each; against `build` 15 files, the largest 801,427 bytes; no conflict by `git merge-tree`; no file in both this bundle and `rooms-b-10`. Built files' sizes read: `plant.glb` 59,356 to 80,688 bytes, `storage.glb` 131,460 to 160,708, `workshop.glb` 76,740 to 83,124; the three light sheets 801,427, 711,961 and 748,658 bytes.
- Its four pictures are in `out/work/bundles/rooms-c-09/` and cut into sheets (`out/work/look113/`). When this copy was written the lead had looked at none of them, so no ruling on what can be seen in them is made; what the lead saw afterwards is written with the next records.
- Merged by hand with `rooms-b-10` right after the push of the commit that holds this copy; the lead's checks (`out/work/checks88.sh`) run on that tree; the merge's hash and the result are written with the next records. Its own checks are STATED by it.
- Its REQUEST is R186, passed to the night builder in the same batch. The fold of its three records is R189 (the Play settings builder, `play-21`). The word for `OWN`: `rough` (the decision of this minute). Its answer went out at high priority in the same batch.
