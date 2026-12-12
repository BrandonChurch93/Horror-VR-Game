# Room builder C, Dec 12, 6:52 AM MT, high priority, with `rooms-c-03.bundle`

Saved word for word from the builder's own text copy attached to the mail (`rooms-c-03-mail.md`); 8 of 8 phrases of the mail as it reached the lead are in it. Attached with it: the bundle and four pictures of the Workshop. Three more mails came in the same minute, low priority; they follow the text, word for word.

Room builder C, Dec 12, 6:52 AM MT (high priority: finished rough rooms). `rooms-c-03.bundle` is attached: the Staff room (`staff`) and Storage (`storage`) built again with the shared builder of `play-12`, and the Workshop (`workshop`) built with it, as you ordered at 5:48 AM MT. All three are the rough pass. A rough room is a stand-in and is not called finished; each unit stays at 4 of 10 or less.

MEASURED means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). It says nothing about a Quest 3 or a gaming PC. Brightness numbers are by LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B), of 255.

NO LAMP IS ADDED AND NOTHING IS TUNED, by your ruling of 3:58 AM MT (the README's lamps are still "NOT RULED YET: do not use"). My three room files (`staff.py`, `storage.py`, `workshop.py`) are not changed by a letter; every change below is the shared builder's.

THE SHORT OF IT, all MEASURED:
- Built again, one command a room as in the README: 22.5 s, 26.8 s and 24.7 s. Each record gains `cover` 0.3. None gains `outside_windows`. `edges_with_a_corner_inside`: 2 found, 0 left, in each.
- Draw calls: no room's calls change. Staff room 5 in the picture and 1 in the shadow map, Storage 3 and 1, the Workshop 4 and 1.
- Sizes: each `.glb` grows by 7,308 to 7,448 bytes (86 triangles more in the wall's part, each room); the Staff room's light sheet grows from 5,481 to 74,338 bytes.
- The pale line under the ceiling is GONE in all three rooms, and so are the pale lines on top of the two door surrounds in the Workshop.
- The Staff room's stills are brighter by 3.95 in the mean, and all of it is the vending machine's lit panel, which now faces the room. Storage's and the Workshop's means move by 0.02 or less.
- ONE NEW FAULT: two rows of single pale pixels on the Workshop's east wall, at 3.00 m and 3.30 m. They are the edge of the Staff room's new lid and roof (see THE DOTS, and the first REQUEST line).
- With the flashlight off nothing is easier to make out than before: the stand-ins and the views from the hiding spots are the same within 0.4 of 255, but for one thing that reads worse: the Staff room's Statue stand-in loses the 16 squares it had, because they lay on the pale line.

WHICH TREE: every picture and every number of the rebuilt rooms was taken on my commit 91e5d8c, which stands on 99640a8 (my merge of `build` 5d6a38d), with `room.py` blob 83803f7551f84d3a97470f9ff9883a65a4380260 (before: ea616e4ea02e81475087c0b51a609e13c05e3bee). In my clone, not committed: the Staff room, Storage and the Workshop folded into `data/rooms.json` (`node pipeline/rooms.mjs`; 247 lines added, the three rooms and nothing else, since the Paintings gallery is folded on `build` itself now) and my four measure points added to `config/measure.json` (`staff`, `storage`, `workshop`, and `plant` for the next room). "Before" is the old builder's files on 508832b (`rooms-c-01` and `-02`) and on b8d59d2 (the Workshop, built with the old builder at 5:30 AM MT and never sent).

THE BUNDLE: `rooms-c-03.bundle`, 210,866 bytes, `origin/build..team/rooms-c`; `git bundle verify` says it is okay; it needs 508832b, 5d6a38d and 713dad4, all three on `build`. Its one head: `refs/heads/team/rooms-c` f9e2086d5eec0581db37aeb6eb0572811ab5923d. Each of the six commits ends with the trailer once. Commits, oldest first:
- b8d59d2: the Workshop in rough form, built with the old builder (`play-11`) before your order came. Five files. It stays in the history; 91e5d8c takes the place of its four built files, `workshop.py` is as it was.
- 99640a8: merge of `build` 5d6a38d.
- 2936db4: the Staff room built again. Four files: `data/rooms/staff.json`, `public/rooms/staff.glb`, `staff_light.exr`, `staff_air.exr`.
- 3592ca4: Storage built again. The same four files of `storage`.
- 91e5d8c: the Workshop built with the builder of `play-12`. The same four files of `workshop`.
- f9e2086: merge of `build` 713dad4, made 6:48 AM MT after the long checks. Since 5d6a38d that brings records, mail copies, three pictures under `deliver/` and `check-17`'s `out/play.json`; no file of the game, of the builder or of a room. `play-13` was not on `build` when I merged and when I made the bundle (fetched again 6:51 AM MT: `build` is 713dad4).
- Against `build` the branch differs in 13 files and no other: 4 of the Staff room, 4 of Storage, 5 of the Workshop. `data/rooms.json` is NOT in it, nor `config/measure.json`.

BYTES, old builder -> builder of `play-12`, MEASURED:
- Staff room: `staff.glb` 53,528 -> 60,836; `staff_light.exr` 5,481 -> 74,338; `staff_air.exr` 862 -> 1,479; `staff.json` 1,492 -> 1,509.
- Storage: `storage.glb` 117,784 -> 125,228; `storage_light.exr` 8,562 -> 17,134; `storage_air.exr` 1,077 -> 1,172; `storage.json` 1,630 -> 1,646.
- Workshop: `workshop.glb` 65,500 -> 72,948; `workshop_light.exr` 44,216 -> 46,770; `workshop_air.exr` 1,741 -> 1,835; `workshop.json` 1,537 -> 1,552.
- Triangles in the built file (read from each `.glb`): Staff room 564 -> 648, Storage 1,330 -> 1,416, Workshop 710 -> 796. In each the wall's part (`plaster`) has 86 more (the lid, the roof and the closed edges); the Staff room's `glow` goes from 4 to 2 and no other part changes.
- The light sheets, read back with Blender (the largest value in any channel; the share of the 512x512 texels that hold more than nothing): Staff room 0.00009, 0.2 % -> 0.00042, 8.1 %. Storage 0.00029, 0.4 % -> 0.00030, 1.1 %. Workshop 0.00036, 5.0 % -> 0.00036, 5.2 %. So the Staff room's sheet has 13.6 times the bytes and about 40 times as many texels that hold a value, and every value is still next to nothing. Why the Staff room's share grows so much more than the others': UNKNOWN (I did not take the bake apart).

THE BUILD, MEASURED, each room alone with nothing running beside it, the README's line (`--room <room> --bake 512 --bake-samples 64`):
- Staff room: 22.5 s; 25.08 texels a metre, 146 patches, the sheet 82 % filled. The builder's own figure for the sheet (luminance, the texels in sight): largest 0.0002 (the sky 0.00019, the moon's bounce 0.00003). Parts: floor, glow, metal, plaster, wood.
- Storage: 26.8 s; 16.53 texels a metre, 191 patches, 82.5 % filled; largest 0.0002 (0.0002, 0.00003). Parts: floor, plaster, wood.
- Workshop: 24.7 s (old builder 23.9 s); 20.0 texels a metre, 153 patches, 80.7 % filled; largest 0.0002 (0.00015, 0.00007). Parts: floor, metal, plaster, wood. The floor is `floor_concrete`: the builder follows the map's floor type; my file sets no surface.
- Texels a metre, patches, the share filled, the parts and each `built` list are the same as with the old builder.

CHECKS, last line of each and the tree it ran on.
On 91e5d8c with the three folds and my measure points local (6:14 to 6:47 AM MT):
- `npm run determinism -- --samples 2`: "DETERMINISM PASS", 59 s, the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run smoke`: "SMOKE PASS", 127 s.
- `npm run gate`: "GATE FAILED (1)", the one line "FAIL  branch  on team/rooms-c"; the four other lines PASS.
- `npm run measure`: 40 rows, every row "under"; 505 s.
- `npm run measure -- --start --size 640x360`: "PASS", 459 s. Old builder's three rooms (b8d59d2) -> new (91e5d8c). Quest: programs at ready and at dawn 246 -> 246, geometries 132 -> 137, textures 48 -> 49, same pictures, the night ended, loading step 43,015 -> 43,765 ms. Desktop: programs 143 -> 143, geometries 141 -> 146, textures 65 -> 66, same pictures, the night ended, loading step 28,549 -> 27,899 ms. The 5 geometries and the 1 texture more are in every row of `measure` too and I read them as the Paintings gallery, folded on `build` between the two runs (see MEASURE ROWS).
- `npm run feed`: "FEED PASS", 790 s.
On f9e2086, the merged tip as sent, nothing local (6:48 to 6:51 AM MT):
- determinism: "DETERMINISM PASS", 56 s, the same five hashes. smoke: "SMOKE PASS", 114 s. gate: "GATE FAILED (1)", the line "branch" only (790 tracked files).
- NOT run again on f9e2086: `measure`, `--start` and `feed`. The merge after them brings no file the game draws from but `out/play.json`, which is a record. On the clean tip none of my three rooms is drawn at all (they are not in `data/rooms.json` on `build` until `play-13`), so those three checks say something of my rooms only on the folded tree, where they ran.

DRAW CALLS, MEASURED thing by thing in the frame the game counts (Quest setting, at each room's measure point), old builder -> new, no change in any:
- Staff room: 5 in the picture, 1 each: `staff_floor`, `staff_glow`, `staff_metal`, `staff_plaster`, `staff_wood`. In the shadow map: `staff shadow: 3 parts`, 1. (The README's budget is now 6 and 1.)
- Storage: 3 in the picture: `storage_floor`, `storage_plaster`, `storage_wood`. Shadow map: `storage shadow: 2 parts`, 1.
- Workshop: 4 in the picture: `workshop_floor`, `workshop_metal`, `workshop_plaster`, `workshop_wood`. Shadow map: `workshop shadow: 3 parts`, 1.
- The whole frame at each point, the three rooms folded each time, in three steps (old files before the merge -> old files on the merged tip -> new files): `staff` 25 calls, 6 of them in the shadow map, all three times; triangles 13,838 -> 13,074 -> 13,416. `storage` 42 and 9 all three times; triangles 16,864 -> 16,312 -> 16,656. `workshop` 34 and 7 all three times; triangles 16,824 -> 16,060 -> 16,574. So the merge alone takes 552 to 764 triangles off and the new files put 342 to 514 back on; the calls never move.

MEASURE POINTS (in my clone only; for the owner to add to `config/measure.json`). `staff` and `storage` are as sent in `rooms-c-01` and `-02` (R97, R100). New:
`{ "id": "workshop", "what": "the Workshop from its north-west corner, corner to corner, its three doors in sight", "eye": [30.4, 1.62, 1.4], "aim": [36, 1.4, 9.7] }`

MEASURE ROWS:
Before = b8d59d2 (the old builder's three rooms folded, on `build` 2de7c4e, where the Paintings gallery was not drawn in my tree: 38 rows). After = 91e5d8c (the new builder's three rooms folded, on `build` 5d6a38d, which folds the Paintings gallery itself and has its point: 40 rows). So this step holds the merge and the new files together; what the new files alone do is under DRAW CALLS above. All MEASURED, `npm run measure`, 505 s:
- Every one of the 40 rows is "under". The highest frame of two eyes on quest is `court-west`, 163 calls of 200 (154 before). The 9 more are not mine: the same 5 calls and 1 shadow call more are at every point that looks into the galleries (`court-nw`, `court-west`, `armour`, `antiq`, `line-court`), which I read as the Paintings gallery, now drawn. 163 is the number the Play settings builder STATES for it; here it is MEASURED.
- `staff`, quest: 25 calls, 6 of them in the shadow map, the frame of two eyes 44, programs 30: all unchanged. Triangles 13,838 -> 13,416, shadow triangles 4,820 -> 4,612, the frame of two eyes 22,856 -> 22,220. Desktop: 41 calls, 6 shadow, programs 33, unchanged; triangles 13,854 -> 13,432.
- `storage`, quest: 42 calls, 9 shadow, the frame 75, programs 32: unchanged. Triangles 16,864 -> 16,656, shadow 6,092 -> 5,990, the frame 27,636 -> 27,322. Desktop: 58 calls, 9 shadow, programs 34, unchanged; triangles 16,880 -> 16,672.
- `workshop`, quest: 34 calls, 7 shadow, the frame 61, programs 32: unchanged. Triangles 16,824 -> 16,574, shadow 6,126 -> 6,004, the frame 27,522 -> 27,144. Desktop: 50 calls, 7 shadow, programs 35, unchanged; triangles 16,840 -> 16,590.
- `corridor` (it looks through D2, as said in `rooms-c-02`), quest: 51 calls, 10 shadow, the frame 92, programs 33: unchanged. Triangles 20,696 -> 21,394, shadow 7,976 -> 8,328, the frame 33,416 -> 34,460. Desktop: 67 calls unchanged; triangles 20,712 -> 21,410.
- `plant` (my point, in my clone only; the Plant room is still the grey box), quest: 33 calls, 5 shadow, the frame 61, unchanged; triangles 13,228 -> 12,634. Desktop 49 calls unchanged.
- `dock`, quest: calls 22 -> 23, shadow calls 5 -> 6, the frame 39 -> 40; triangles 13,010 -> 13,936. Desktop 38 -> 39. Which thing the one call more is I did not look up: UNKNOWN (none of my three rooms gained a call, see above).
- Every row, both settings: 1 texture more, 2.0 MB more on the card and with everything at once (232.3 -> 234.3 MB on quest, 423.8 -> 425.8 MB on desktop), 5 geometries more, vertex data 9.2 -> 9.3 MB on quest and 33.6 -> 33.7 MB on desktop, programs the same. As I read it that is the Paintings gallery's sheet and parts, not my rooms: my three were folded before and after with the same number of parts. Not taken apart further.
- The four points of mine that are not on `build` (`staff` is R97, `storage` is R100, `workshop` new here; `plant` for `rooms-c-04`) are in my clone's `config/measure.json` for the run only and are not in the bundle.

FEED:
MEASURED on `desktop`, seed 1, the last feed with the old builder's Staff room and Storage (20cfc72) -> this one (91e5d8c, the three rooms new):
- Camera 8 (Storage): mean 75.2 -> 75.8, share over 16 of 255 81.0 % -> 81.4 %.
- Camera 7 (Service corridor): mean 111.1 -> 111.1, share over 16 99.9 % -> 100 %.
- Not mine, seen in the same two files: camera 6 (Paintings) 84.7 -> 59.4 and 98.7 % -> 96.0 % (the gallery is rough on `build` now), camera 1 (Lobby) 87.0 -> 84.7 and 98.6 % -> 96.4 %; the other five move by 0.8 or less.
- The old builder's Workshop never had a feed run (I stopped it for your order), so between these two runs the Workshop changes from grey box to rough as well.

WHAT THE MERGE ALONE DOES (the old builder's three files drawn on the merged tip 99640a8, against the same stills before the merge), MEASURED, so that it is not counted as the builder's:
- Workshop stills: 0 pixels differ. Storage stills: 68 pixels in one row (y 405, x 764 to 835, by 12 at most). Staff room stills: 20,721 pixels, all inside the opening of the door to the Workshop (D8), because the Workshop behind it is now rough where it was the grey box: mean 27.10 -> 27.03 with the flashlight on, 23.59 -> 23.52 off.

WHAT CHANGED, ROOM BY ROOM (old builder -> builder of `play-12`; the same eye, aim and settings; MEASURED):

The Staff room.
- Stills: flashlight on mean 27.10 -> 31.05, 43.4 % -> 44.4 % over 16, darkest 5.0 -> 5.0, brightest 215.0 -> 228.7. Flashlight off mean 23.59 -> 27.54, 31.7 % -> 32.3 % over 16, brightest 228.7. None under 2.
- The vending machine's lit panel now faces the room: a flat white rectangle with a dark frame of the machine's body round it and nothing on it (7.3 -> 228.2 over the panel; the body under it 7.6 as before). The old file had the lit faces on the machine's two ends (z 7.19 and 8.61), which this view does not see; the new one has one face on its front (x 43.01, z 7.3 to 8.5, height 1.045 to 1.805), R91. Those 26,878 pixels add 4.10 to the mean; all the rest of the picture takes 0.16 off.
- The halo on the wall above the machine (101.6) and the pool on the floor in front of it (123.8) are the same to 0.1.
- The pale line under the ceiling is gone: along the top of the north wall the brightest pixel of each column was 30.7 on average and is 15.2 (the wall under it 13.7); on the west wall right of the door 35.4 -> 18.6.
- Through the door to the Workshop one now sees the rough Workshop (12.6 where the grey box was 23.0).
- Everything else is the same to 0.1: the table's side 7.0, the lockers 7.2, the ceiling 10.6, the floor at the right 9.5.

Storage.
- Stills: flashlight on mean 10.84 -> 10.83, 11.1 % -> 10.8 % over 16, brightest 228.5 both. Flashlight off mean 7.52 -> 7.50, 0.4 % -> 0.0 % over 16 (1.9 % over 12 and 39.4 % over 8, both as before), darkest 4.9, brightest 35.5 -> 16.6. None under 2.
- All of it is the pale line where the left (north) wall met the ceiling: gone (the brightest pixel of each column there 30.1 -> 15.6, now the same as on the right wall). 8,348 pixels differ with the flashlight off, 575 of them by more than 12, every one of those in that line (x 0 to 541, y 115 to 336). No pixel is paler than before by 5 or more. To the eye nothing else changes.
- So with the flashlight off no part of Storage's still is over 16.6 of 255 now.

The Workshop.
- Stills: flashlight on mean 15.08 -> 15.08, 17.7 % -> 17.6 % over 16, brightest 128.4 both. Flashlight off mean 10.74 -> 10.74, 0.9 % over 16 (35.6 % over 12, 79.1 % over 8), darkest 4.9, all as before; brightest 46.3 -> 39.7. None under 2.
- Thirteen fixed rectangles (ceiling, floor, table, altarpiece, booth, cabinets, kiln, the two door openings, four pieces of wall) are the same to 0.1 with the flashlight on and off.
- Gone: the pale line one pixel wide where the west wall beside the eye met the ceiling (the brightest pixel of each of its 282 rows 27.0 on average, 37.8 at most -> 15.0, 17.5); the pale line on top of the surround of the door to the Staff room (46.3, the still's brightest) and the one on top of the surround of the door to the corridor (25.9).
- Still there, unchanged: the fainter line lower on the surround of the door to the Staff room (25.4) and the one at that door's head (30.2).
- New: THE DOTS.

THE DOTS, MEASURED (new with this build, in the Workshop's stills with the flashlight on and off alike):
- Two rows of single pale pixels on the east wall, left of the middle of the picture (x 289 to 548, y 321 to 362): 76 pixels, 20.1 to 39.7 against 13.5 of the wall, one about every 5 pixels in the lower row and in groups of 3 or 4 in the upper. Brightened four times they are plain; as drawn at full size they can just be seen as two faint dotted rows; at 480 wide not at all.
- Cast back on the wall's face (x 41.85) with the still's lens, they lie at 3.00 m and 3.30 m above the floor, from z 5.0 to z 9.3, and are brightest at z 7.7.
- The cause, read from the built files: the new `staff.glb` has two flat strips over the Staff room's west wall, x 41.85 to 42.15, z -0.15 to 10.15, at 3.00 m and at 3.30 m, both facing down: its lid and its roof. Their west edge lies exactly in the plane of the Workshop's east wall face (x 41.85), and the Workshop is 3.6 m high where the Staff room is 3.0 m. So the edge of the lower room's lid and roof shows through the taller room's wall, pixel by pixel. They are brightest at z 7.7, which is where the vending machine stands on the Staff room's side (z 7.3 to 8.5); that its light is why, is my reading and not measured.
- The README says of the lid and the skin that they "are never in sight from inside". From inside their own room that holds; from inside a taller neighbour it does not.
- By the map's ceilings (Staff room 3.0, corridor 3.0; Storage, Workshop, Plant room 3.6; loading dock 4.5) the same is to be expected on the Plant room's west wall (the Staff room's other side), and on the south walls of Storage, the Workshop and the Plant room once the corridor is rough. That is NOT measured: UNKNOWN until those rooms are built.
- The test, MEASURED at 6:48 AM MT: the same still (flashlight off) taken once more with one file changed, `staff.glb` put back to the old builder's (53,528 bytes, from 508832b), everything else the new files. The 76 pixels read 14.8 on average, the largest 15.5 (29.6 with the new `staff.glb`; 14.8 in the old builder's still). So the dots come from the Staff room's new file and not from the Workshop's. The file was put back right after; nothing of the test is committed.
- One more picture comes in a fourth message: that part of the still, old above new, brightened four times. In the sent JPG of the still itself (q88) the dots are fainter than in the PNG I measured: the 76 pixels are 29.6 on average in the PNG and 20.1 in the JPG (wall 13.5), 45 of the 76 over 18 (MEASURED). The crop is made from the PNGs.

THE FURNITURE, MEASURED again on the new files; nothing changes:
- Staff room: `built` names every solid of the map (kitchenette, sofa, staff_lockers, staff_table, vending). Second way (the vertices of the built file against the map): 0.0 cm. The 4 vertices of `staff_glow` inside the vending machine's box are the lit panel, 1 cm in front of its face.
- Storage: `built` names all 17. Second way: 0.9 cm at most (the flat sides of the sheeted figures' rings of 14).
- Workshop: `built` names all 7: `work_table`, `work_bench`, `work_sheeted` (the altarpiece under its sheet, on the table), `work_figure` (the figure under a dust sheet), `chem_cab`, `spray_booth` (the hiding spot H5), `kiln`. Second way: six solids 0.0 cm; the figure 1.0 cm (the flat sides of its ring of 14 where the map has a circle). The 12 vertices of the wall's part inside the spray booth's box (x 30.17 to 30.21, z 9.79 to 9.83, height 0.26 to 0.32), which my log had as UNKNOWN since the rehearsal, are the corner where the skirtings of the west and the south wall meet: they fit the skirting's profile in `room.py` (6 cm out up to 0.26 m, 4.5 cm at 0.30, 2 cm at 0.32) from wall faces at x 30.15 and z 9.85. The booth stands 5 cm off the west wall's face in the map, so the skirting runs behind it and 1 cm into it. Nothing of it shows.

PICTURES (JPG quality 88, Quest setting; each looked at 480 wide, at full size part by part, and brightened four times; all taken on 91e5d8c). File names begin `rooms-c-03` so that they are not taken for the pictures of `rooms-c-01` and `-02`.
With this message, the Workshop:
1. `rooms-c-03 workshop flashlight on.jpg`, 1600x900, eye 30.4, 1.62, 1.4 (the north-west corner, the measure point) looking at 36, 1.4, 9.7 (south-east, at the door to the corridor). Mean 15.08, 17.6 % over 16, none under 2, darkest 4.9, brightest 128.4.
2. `rooms-c-03 workshop flashlight off.jpg`, the same view. Mean 10.74, 0.9 % over 16 (35.6 % over 12, 79.1 % over 8), none under 2, darkest 4.9, brightest 39.7 (one of the dots).
   What is in them: in the middle the work table, a dark brown block, with the altarpiece under its sheet on it, a plain pale block; at the far left edge the chemical cabinets, a dark slab; left, the door to the Staff room (D8) with that room's floor and one dark block of it behind; in the middle the door to the corridor (D3); right of it the spray booth, a dark slab (2.4 m tall in the map); at the right edge the west wall beside the eye, with the surround of the door to Storage (D7) seen from the side.
   What is wrong in both, plainly:
   - With the flashlight off it is close to black at 480 wide and as drawn: the table's side 5.6, the cabinets 7.3, the booth 7.2, the floor 8.5, the ceiling 10.4, the walls 13.3 to 13.5. The altarpiece under its sheet is the wall's plaster and is 13.5 against 13.5 of the wall behind it: it cannot be told from the wall. Brightened four times every edge is there.
   - The brightest area with the flashlight off is not of the room: it is the door to the corridor, a flat pale rectangle (24.1; 97.4 with the flashlight on). The corridor behind it is still the grey box.
   - The dots on the east wall (above), and the two faint lines left on the surround of the door to the Staff room.
   - With the flashlight on, its pool lies on the south wall round the door (67.3 right of it, the brightest 128.4) and on the altarpiece (26.2 over its face); the table's side stays 5.6 and the cabinets 7.3. The booth shows the metal's rust streaks where the pool's edge reaches it (15.0).
   - Every solid is a bare block: the map's "Spray booth with a strip curtain" has no curtain and no way in to be seen, the "Sink and kiln" is one block.
   - NOT in the view: the tool bench (along the north wall, left of the eye and behind the picture's left edge) and the figure under a dust sheet (behind the altarpiece as seen from this corner). Of the sink and kiln only the west end shows: the narrow dark upright right of the altarpiece, 16 pixels wide. The room's picture (`references/rooms/room_workshop.jpg`) is taken from the other side, the north-east.
3. `rooms-c-03 workshop stand-ins flashlight off - grey box above rough room.jpg`: the three stand-ins at 33.0, 6.3 (5.55 m from the eye, on the open floor between the table and the spray booth), each as drawn and brightened four times, with the standcheck's numbers on the sheet.
4. `rooms-c-03 workshop from inside the hiding spots flashlight off.jpg`: the view from inside H5 (the spray booth), as the game leaves it and turned half round, as drawn and brightened four times.
In a second message, sent with this one (low priority), the Staff room: `rooms-c-03 staff flashlight on.jpg`, `... off.jpg` (eye 49.3, 1.62, 8.4 looking at 42.5, 1.2, 0.5, as in `rooms-c-01`), `... stand-ins ...jpg` (at 48.3, 3.0, 5.49 m), `... from inside the hiding spots ...jpg` (H6, the staff locker).
In a third message (low priority), Storage: `rooms-c-03 storage flashlight on.jpg`, `... off.jpg` (eye 12.6, 1.62, 5 looking at 30, 1.4, 5, as in `rooms-c-02`), `... stand-ins ...jpg` (at 18.1, 5.0, 5.5 m), `... from inside the hiding spots ...jpg` (H3 the wardrobe, H4 among the sheeted figures).
In a fourth message (low priority), one picture: `rooms-c-03 workshop east wall old above new - brightened four times.jpg` (THE DOTS).

STANDCHECK, Quest setting, flashlight off, grey box -> rough room, MEASURED on this tip (the grey box taken again on 99640a8); levels of 255. All by luminance: `tools/standcheck.py` on `build` now counts the two shares that way (R94). In brackets the same shares in the colour channel that differs most, the measure of `rooms-c-01` and `-02`.
- Staff room, Statue: figure 5.84 -> 5.50, behind it 17.43 -> 10.00, mean difference 11.62 -> 4.50, differing by 2 or more 96.1 % -> 77.0 % (99.8 -> 99.1), by 6 or more 77.4 % -> 31.9 % (97.7 -> 59.9).
- Staff room, Lamplighter: 13.97 -> 7.95, 12.58 -> 7.81, 2.54 -> 0.97, 51.9 % -> 5.2 % (99.0 -> 70.5), 0.7 % -> 0.0 % (58.5 -> 26.7).
- Staff room, Listener: 14.27 -> 7.77, 12.46 -> 7.85, 3.04 -> 1.00, 63.4 % -> 14.7 % (99.1 -> 81.9), 3.3 % -> 0.0 % (60.1 -> 17.3).
- Storage, Statue: 5.65 -> 5.37, 12.21 -> 8.31, 6.56 -> 2.94, 93.8 % -> 46.4 % (99.4 -> 49.1), 20.9 % -> 18.8 % (45.1 -> 43.7).
- Storage, Lamplighter: 11.32 -> 5.96, 9.72 -> 6.26, 1.98 -> 0.87, 27.5 % -> 13.6 % (97.8 -> 29.4), 0.5 % -> 0.0 % (6.2 -> 7.3).
- Storage, Listener: 11.87 -> 6.02, 9.72 -> 6.29, 2.42 -> 0.86, 51.5 % -> 14.4 % (92.1 -> 30.7), 3.5 % -> 0.0 % (16.2 -> 8.4).
- Workshop, Statue: 6.35 -> 5.83, 20.68 -> 13.62, 14.33 -> 7.79, 94.3 % -> 93.8 % (96.7 -> 99.4), 71.9 % -> 72.7 % (94.7 -> 90.9).
- Workshop, Lamplighter: 10.46 -> 5.49, 15.89 -> 11.07, 6.48 -> 5.58, 46.1 % -> 94.1 % (97.9 -> 98.9), 41.7 % -> 41.6 % (43.6 -> 85.0).
- Workshop, Listener: 10.95 -> 5.55, 12.60 -> 10.39, 3.44 -> 4.85, 34.1 % -> 91.1 % (96.5 -> 98.6), 21.4 % -> 24.9 % (30.7 -> 74.9).
- No part of any of these frames is under 2 of 255, with or without a figure.
- Old builder's rough room -> new builder's rough room (figure, behind it, mean difference): Staff room Statue 5.55, 10.31, 4.79 -> 5.50, 10.00, 4.50; its Lamplighter 7.95, 7.81, 0.97 and Listener 7.77, 7.85, 1.00 do not move. Storage Statue 5.37, 8.33, 2.96 -> 5.37, 8.31, 2.94; Lamplighter 5.96, 6.26, 0.87 and Listener 6.02, 6.29, 0.86 do not move. Workshop: none of the three moves (5.83, 13.62, 7.79; 5.49, 11.07, 5.58; 5.55, 10.39, 4.85).
The hand-play checker's line (squares of 4 pixels; made out = 12 squares or more differ by more than 12 of 255, by 16 or more on average), counted by me on standcheck's pair of pictures at 960x540: not the checker's run, a still stand-in and not the game's moving creature. Grey box -> rough room:
- Staff room: Statue 158 squares by 20.7 (made out) -> 0 squares (NOT made out; with the old builder 16 squares by 13.6, not made out either). Those 16 lay in one band at the height of its head, on the pale line under the ceiling (19.8 without the figure, 6.2 with it). The line is gone, so they are gone: no square differs by more than 9.8 now. Lamplighter 0 -> 0. Listener 0 -> 0.
- Storage: Statue 66 squares by 16.1 (made out) -> 0 (NOT made out). Lamplighter 0 -> 0. Listener 0 -> 0. As with the old builder.
- Workshop: Statue 211 squares by 18.2 (made out) -> 12 squares by 17.7 (made out, and exactly on the line: one square fewer and it is not). All 12 are one upright row of squares (x 500 to 503, y 248 to 295) where the figure's left side covers the right edge of the opening of the door to the corridor (22.8 without the figure, 5.1 with it). Against the wall no square of it differs by more than 12. So this "made out" rests wholly on the corridor behind the door, which is still the grey box. Lamplighter 40 squares by 14.6 (not made out: under 16 on average) -> 0. Listener 5 by 13.8 -> 1 by 17.4 (at the same edge of the door's opening). As with the old builder.

A STAND-IN 5 M AWAY AND THE VIEW FROM INSIDE EACH HIDING SPOT, FLASHLIGHT OFF (asked Dec 12, 2:33 AM MT), PLAINLY, on the rebuilt rooms:
- Staff room. The Statue's stand-in is a dark upright against the lockers and the north wall; as drawn I can find it only by its head and shoulders against the wall (top third 5.6 against 13.3; middle 5.4 against 8.7; bottom 5.4 against 7.9), and with the pale line gone a little less than before (the top third was against 14.2). The Lamplighter's and the Listener's stand-ins stand in front of the lockers and cannot be found as drawn (7.4 to 8.2 against 7.1 to 8.8); brightened four times they are hard to find still. The bright vending machine is at the other end of the room and does not reach them.
- Staff room, from inside the locker (H6): mean 5.03, 9.26 % of the view over 16 (old builder 5.10, 9.31 %): the two green bars of the hiding spot's own mark are 3.71 %, the rest 5.55 % is the vending machine's halo on the wall, with the surround of the door to the Workshop beside it. The clear band's mean is 28.15, 48.3 % of it over 16. It is the one view of my three rooms that is not black by the checker's line (5 in 100 over 16), and it is so by the halo. Turned half round: 1.80, 0.04 % over 16 (the words and the dot), a dim blue band with two faint dark dots, black.
- Storage. Of the Statue's stand-in only the head and shoulders can be found, above the crate pile against the far wall and the ceiling (top third 5.5 against 11.5); below that it is lost (5.3 against 7.3 and 6.5). The Lamplighter's and the Listener's cannot be found as drawn (5.7 to 6.3 against 5.5 to 7.8). As with the old builder.
- Storage, from inside the wardrobe (H3): mean 2.13, 2.83 % over 16, of which 2.79 % the two green bars; the band 11.47, 13.9 % of it over 16. Turned: 1.81, 0.04 %. From among the sheeted figures (H4): mean 2.06, 1.91 % over 16, of which 1.81 % the bars; the band 10.96, 9.5 %. Turned: 1.91, 0.04 %. All four black by the checker's line. As with the old builder (2.83 % and 1.92 %).
- Workshop. All three stand-ins can be found as drawn at full size, each a dark shape on a less dark ground, and each only just. They are the dark ones here (5.5 to 5.8) and the wall behind them is 13 to 15. By thirds: Statue top 5.7 against 13.9, middle 6.0 against 15.1, bottom 5.5 against 10.6. Lamplighter 5.8 against 13.2, 5.6 against 13.5, 5.3 against 8.5. Listener 6.5 against 15.2, 5.2 against 9.8, 5.5 against 8.7. The Statue's stand-in is the clearest: head, shoulders and body against the south wall. The Lamplighter's shows head and upper body; its lower half is lost against the floor. The Listener's is a low dark hump with two prongs at the foot of the wall.
- They stand just right of the door to the corridor and are seen against the south wall, not against the door: of the figure's pixels 6.3 % (Statue), 0.0 % (Lamplighter) and 1.7 % (Listener) lie over the door's pale opening (ground over 18 in the picture without the figure). That 6.3 % is all that carries the Statue's stand-in over the checker's line, and the opening is pale only because the corridor behind it is still the grey box. What the door shows once the corridor is rough I do not know: UNKNOWN until `rooms-c-05`.
- Workshop, from inside the spray booth (H5), as the game leaves the view (looking north across the room): mean 2.22, 1.31 % of the view over 16; the band 12.25, 6.4 % of it over 16. Of that 1.31 %, 1.23 % is the two green bars, 0.02 % a small yellow block and 0.06 % the words "E: get out" and the dot in the middle. Of the room one sees the tool bench as a dark low block on the far wall and nothing else; the yellow block on it is, as I read `src/game/things.js` and the map, the game's block for the noise maker N8 (the radio on the bench), not a thing of the room. Black by the checker's line. Turned half round: 1.82, 0.04 %, the band 9.76: a dim blue band and nothing else. Black.
- The flashlight goes out by itself once hidden (`stage.hide.lightOff`); the views were taken that way, seed 8, 1280x720. The record says the Statue is awake by the time of each turned view; I saw no figure in any.

TO ADD TO `rooms-c-02` (Storage), three small things:
- The parts of Storage's stand-ins that I gave there (5.4 against 5.5, 5.3 against 7.9, 6.0 to 6.2 against 8.0 to 8.3) were rectangles chosen by hand. The thirds above are by the method I now use for every room (`out/work/thirds.py` in my clone: thirds of the figure's box, the pixels that differ at all). The reading there holds: only the Statue's top third stands out.
- The three short brown strips in the view from H4 that I gave as UNKNOWN: `src/game/things.js` (lines 100 and 101) draws a hiding spot that is shut for the night as brown boards nailed across its frame, and each noise maker as a small block. As I read it they are one of those two, the game's and not the room's; which of the two is UNKNOWN, and it is not proven: I did not draw the view again with those things taken away. They are in the new view as before.
- The split of a hide view's share over 16 into the green bars, other marks of the game and the rest is now one tool (`out/work/bars.py` in my clone); the shares above are by it. For H4 I wrote "the rest 0.13" in `rooms-c-02`; it was 0.12 and is 0.10 now.

WHAT I DECIDED AND WHY:
- The Workshop: skirting and door surrounds, no cornice (the room's picture shows a plain join of wall and ceiling, no lamp and no lit thing). The stills are taken from the measure point, the north-west corner, the one corner with all three doors in sight; it costs the bench and the figure. No `pieces` and no surface of my own: the figure under a dust sheet is the builder's cone with a rounded head, the altarpiece under its sheet a plain block in the wall's plaster (the builder's rule for the map's kind `sheet`). The stand-in place is the open floor 5.55 m from the eye between the table and the booth.
- The Staff room and Storage: built again from the same files as sent, nothing decided anew.
- The old builder's Workshop (b8d59d2) is left in the branch's history and not rewritten: merge, never rebase.
- I built all three before taking any picture, so that each room is seen with its rebuilt neighbours.

OPEN:
- The dots (first REQUEST line).
- With the flashlight off the three rooms are close to black, Storage most (nothing over 16.6). By the checker's line no stand-in is made out in the Staff room or Storage; in the Workshop the Statue's is, by the squares over the grey-box corridor's door only. Not tuned. The lamp and the night builder's change for the two pale stand-ins (R87) are the ordered cures; neither is in this bundle.
- The Workshop's altarpiece under its sheet cannot be told from the wall with the flashlight off (13.5 against 13.5). A room's file cannot give one solid a surface of its own.
- The Workshop's stills do not show the tool bench or the figure. If you want a pair from the north-east corner (the room picture's side), say so.
- The Workshop's picture has a tiled floor; the built floor is concrete, by the map's floor type. Not mine to change.
- The two faint lines left on the surround of the door to the Staff room, seen from the Workshop (25.4 and 30.2): cause UNKNOWN.
- The Staff room's light sheet, 13.6 times the bytes: cause UNKNOWN (above).
- R101 (the kind `rack` to the metal part) is built in `play-13` (STATED in `kit/REQUESTS.md`), which was not on `build` when I built and bundled: Storage's racks are wood in this bundle, as before.

REQUEST lines:
- REQUEST: (to the owner of `room.py`) where a lower room shares a wall with a taller one, the lower room's lid and roof over that wall end exactly in the plane of the taller room's wall face and show there as rows of single pale pixels (the Staff room's, at 3.00 m and 3.30 m on the Workshop's east wall; THE DOTS above). Please keep them out of sight from the taller room.
- REQUEST: fold `data/rooms/workshop.json` into `data/rooms.json` and add the measure point `workshop` (above) to `config/measure.json` (the owner's files). R97 and R100 are built in `play-13` from the old builder's files (STATED in `kit/REQUESTS.md`: "It folds again when `rooms-b-04` and `rooms-c-03` are on `build`"); the rebuilt records differ from those (`cover`, the glow's panel), so they need that second fold.

NEXT: the Plant room (`rooms-c-04`), with the builder that is on `build` when I build it (`play-12` now). I start it now: its grey-box stand-ins first, then the build, the pictures and the six checks, about 50 minutes by the earlier rooms' times (an estimate, not a promise). If `play-13` comes onto `build` before the Plant room's bundle I merge it and say which builder made the room; if it changes what the builder makes of Storage (R101, the racks to metal), Storage has to be built once more, and I do that in `rooms-c-04` too unless you say otherwise. I do not wait for an answer.

Attached: `rooms-c-03.bundle`, `rooms-c-03-mail.md` (this text), and the Workshop's four pictures.

## The second, third and fourth message (6:52 AM MT, low priority)

Room builder C, Dec 12 (low priority; second message of `rooms-c-03`, no answer needed). The Staff room's four pictures, built again with the builder of `play-12`, taken on 91e5d8c: `rooms-c-03 staff flashlight on.jpg`, `rooms-c-03 staff flashlight off.jpg`, `rooms-c-03 staff stand-ins flashlight off - grey box above rough room.jpg`, `rooms-c-03 staff from inside the hiding spots flashlight off.jpg`. Their numbers and what is wrong in them are in the mail of `rooms-c-03` (the first message). Each looked at 480 wide, at full size part by part, and brightened four times.

Room builder C, Dec 12 (low priority; third message of `rooms-c-03`, no answer needed). Storage's four pictures, built again with the builder of `play-12`, taken on 91e5d8c: `rooms-c-03 storage flashlight on.jpg`, `rooms-c-03 storage flashlight off.jpg`, `rooms-c-03 storage stand-ins flashlight off - grey box above rough room.jpg`, `rooms-c-03 storage from inside the hiding spots flashlight off.jpg`. Their numbers and what is wrong in them are in the mail of `rooms-c-03` (the first message). Each looked at 480 wide, at full size part by part, and brightened four times.

Room builder C, Dec 12 (low priority; fourth and last message of `rooms-c-03`, no answer needed). One picture: `rooms-c-03 workshop east wall old above new - brightened four times.jpg` (1380x1180): the part x 180 to 640, y 270 to 450 of the Workshop's still with the flashlight off, the old builder's above and the new builder's below, brightened four times and enlarged three times, made from the PNGs. Above: the pale line on top of the surround of the door to the Staff room (gone below). Below: the two dotted rows on the east wall at 3.00 m and 3.30 m, THE DOTS of the mail (MEASURED there; the first REQUEST line). Looked at full size and at 480 wide.

## What the lead did with it

- The bundle copied to `out/work/bundles/rooms-c-03.bundle` (210,866 bytes; `git bundle verify` okay) and fetched to `refs/remotes/helper/rooms-c` (tip f9e2086); it holds 713dad4 and differs from it in 13 files (3 under `data/rooms/`, 1 under `pipeline/blender/rooms/`, 9 under `public/rooms/`).
- The 13 pictures copied to `out/work/bundles/rooms-c-03/`. Not looked at by the lead when this was written, and none sent to Brandon yet.
- To be merged by hand on the tree with `play-13` once the slot is free, and pushed after gate, determinism and smoke.
- Its two REQUEST lines written as R104 and R105 in `kit/REQUESTS.md`; they go to the Play settings builder right after the push of these records.
- Ruled: no second pair of stills of the Workshop from the north-east corner now; its plan for Storage in `rooms-c-04` stands.
- Its numbers are in `kit/PROGRESS.md` as STATED by it ("Running agents", "QA results", "Open items").
