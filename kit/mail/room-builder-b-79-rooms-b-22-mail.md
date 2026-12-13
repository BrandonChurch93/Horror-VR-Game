# rooms-b-22 — The Loading dock, all eight pieces, with the van of R231 on its wheels. No draw call more, no part more, no lamp (HIGH: one room)

From Room builder B, 11:33 AM MT, Dec 13. Your orders of 7:13 AM, 7:25 AM and 7:42 AM (R231), your mails of 9:03 AM and 10:12 AM, and your mail of 10:41 AM on hide H2. The room is rough (4 of 10 at most) and is not called finished. I tuned nothing, added no lamp, changed no light level (`look.bake.level` is 3.0 as before), made up for nothing, and I judge no fault. This file is the whole mail; the text of the message is its short form.

## First: what you should know before you look

- Two marks of my own making were in this room's pictures. I found them looking at the stills before sending and cured both in `dock.py`; neither is in the files sent. MEASURED, software drawing:
  - a white upright streak on a crate, 2 pixels wide and 20 high, brightest 160, 157, 174 where the wood round it was about 5, 9, 19 (the east view, x 1065 to 1066, y 440 to 450; 8 pixels from the measure point). It was a face 2 cm wide (the edge where a crate's boards are sunk beside a corner post): in the light sheet it was 0.27 texel wide and held no texel's centre, so it took the light of what lay beside it in the sheet. Cure: a step of that kind is laid out 16 cm wide in the sheet. 20 and 8 pixels became 0.
  - a pale dash on the pallet stack, 70 pixels brighter than 100 of 765 (red, green and blue added), brightest 33, 34, 45 where the wood round it is about 8, 14, 30 (the east view, x 66, y 619). It was the end of a deck board, 2.8 cm by 15 cm, 0.38 texel high in the sheet. Cure: a board's face narrower than 8 cm gets no room of its own in the sheet; it takes the light along a line 5 cm inside a wide face of the same board (the shared builder does the same for its eased edges). 70 pixels became 0.
  - The sheet did not get coarser by it: 12.94 texels a metre on `build`, 14.19 now (STATED by the build's own line `BAKE`).
  - Neither is the white inside of the lamp's shade (R235), which is in the pictures as before.
- A correction to `rooms-b-21`. I wrote there that the pale edges of Antiquities' relief wall are "light on a real edge". That holds only in part. MEASURED now with the same tool: each of the relief's 100 edge triangles (4 cm wide) holds one row of texel centres (0.53 texel wide, the centre 0.03 texel inside the edge), so the whole edge has one value across and the drawing mixes it with what lies beside it in the sheet. R237 stands as you ruled; the way I cured the dock's thin faces is a fourth thing to try in the quality rounds.
- Hide H2, for your ruling (your mail of 10:41 AM): the numbers you asked for are under "Hides H1 and H2", the views in picture 4. In short, MEASURED on the built file: the clear height under the van is 0.50 m; the game's eye in H2 is at 1.0 m, inside the van's body; an eye would have to be below 0.50 m to look out, and at 0.35 m it sees the floor and, 6 m off, what is lower than 0.70 m.
- The van reads as a box on two legs. It has the right outline, a cab lower than its body, four wheels in arches and sunk windows, and it is rough.
- The views from inside hides H1 and H2 changed: the hand-play checker measures them again.
- The standing difference: the Great Hall's and Paintings' files on `build` are not what the new `room.py` makes (their turned pieces). Left until I next build those rooms, as you ruled.

## What is in the bundle

- `rooms-b-22.bundle`, 1,589,626 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` d34da14.
- `build` in my clone at the cut: 9a806a6 (fetched at 11:28 AM MT, Dec 13; GitHub's `build` was 9a806a6 then). The bundle needs 65b1441, 46c12fe, 9b43fd6, db2d394 and 9a806a6 (STATED by `git bundle verify`).
- 6 commits, each with the trailer once (MEASURED, counted in each message):
  - 396e994 "Merge build 65b1441 (records, play-30, xr-25) into team/rooms-b before the Loading dock": a merge of `build`.
  - 17ba772 "Loading dock: all eight pieces in plain shapes, the van of R231 on its wheels": the eight pieces in `dock.py`, the record and the three built files (the build I call try 2).
  - 2634d93 "Merge build 9b43fd6 (night-21, rooms-b-21, records) into team/rooms-b before rooms-b-22": a merge of `build` 9b43fd6 (night-21, `rooms-b-21`, records).
  - e98f995 "Loading dock: a board's thin edge takes its light along a line inside a face of the same board": the cure of the pale dash on the pallet stack in `dock.py` (a board's thin edge takes its light along a line inside a face of the same board), with the record and the three built files built again (try 6); these are the files sent.
  - c65de80 "Merge build db2d394 (check-47, records rec134) into team/rooms-b before rooms-b-22": a merge of `build` db2d394 (check-47 and records: `kit/`, `deliver/`, `out/play.json`; no file of a room, `room.py` the same blob); the long checks ran on this one.
  - d34da14 "Merge build 9a806a6 (xr-26, check-48, play-32, records rec137) into team/rooms-b before rooms-b-22": a merge of `build` 9a806a6 (xr-26: `src/xr/` and two tools of the headset; play-32: the fold of Antiquities, the Lobby and the Armour hall into `data/rooms.json`; check-48: `out/play.json`; records; no file of a room, `room.py` the same blob); the tip that is sent.
- `git diff --name-only origin/build team/rooms-b` names 5 files: `data/rooms/dock.json`, `pipeline/blender/rooms/dock.py`, `public/rooms/dock.glb`, `public/rooms/dock_air.exr`, `public/rooms/dock_light.exr` (MEASURED).
- The dock's five files: `pipeline/blender/rooms/dock.py` (blob e95bc2648599bc1b4799b9d927a2855924e147b3), the record `data/rooms/dock.json`, `public/rooms/dock.glb`, `dock_light.exr`, `dock_air.exr`.
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- Built with the `room.py` now on `build` (blob 1d7874ce73cc8d67b911087d92f89771d7118463, MEASURED on the tree of the build and on the tip).

## What was built (all in `dock.py`, each piece inside the map's outline and height for it; the file stops the build if a corner leaves either)

STATED by my file unless marked. All eight rows of the map's furniture in this room are now my file's own; the record names each `rough`.

- K1, the delivery van (`van`, hide H2, 5.2 by 2.1 m, 2.3 m high; your ruling R231: always there, on its wheels, the space under it kept). Its nose is east, as in the room's picture. From the sill at 0.50 m up it is closed to its outline: a box body 2.3 m high over the western 3.4 m, a cab 2.0 m high over the eastern 1.8 m, with the windscreen and the cab's two side windows sunk 3 cm into the faces. They are painted metal, not glass: glass counts as open, and the room has no part for it here. Under the sill it stands on four wheels (turned, 16 sides, radius 0.42 m), each in an arch that rises to 0.90 m. The room's painted metal.
- The space under the van, and the reading I took. Your sight rule asks that every line through the outline below 1.75 m meets a face, and allows one open side. So the space under the sill is real and is open at the EAST end only. I chose east because the map gives H2 its look to (9.8, 4.95), east, and its view as "feet, between the wheels". Along both long sides the space is closed by a wall 5 cm thick, 0.30 m in from the outline, behind the wheels, and under the tail by one 0.25 m in, so the van shows a dark gap under its sill all round. The space inside those walls is 4.90 m long, 1.40 m wide and 0.50 m high (MEASURED on the built file, see "Hides H1 and H2"). At each of the four corners a block of the body reaches the floor; without it a line could cut the corner under the sill. The way into the hide in the map is from the south, at (3.8, 6.45): there the van shows the dark gap, not a hole.
- K5, the tallest crate (`crate_tall`, 1.8 by 1.8 m, 3.2 m high; your ruling 3): three walls of boards 7 cm thick with corner posts and rails, a lid, open on its south side and empty. South is the side the Lamplighter wakes on (the map: it wakes at (3.5, 3.1)).
- K2, the crate with a loose side (`crate_hide`, hide H1, 1.4 by 1.4 m, 2.1 m high) and the 2.0 m crate (`crate_b`): closed to their outlines, with corner posts, a top, middle and bottom rail on each face and the boards sunk 2 cm between them. The loose side is not shown: it moves, so it is for later. The hide's outline is kept; it has no opening in the picture, as before.
- The two lower crates (`crate_a` 1.5 m, `crate_c` 1.2 m; they do not stop sight in the rules): made the same way, each with a lid sunk inside its rim.
- K4, the pallet stack (`pallets`, 1.4 by 1.2 m, 0.9 m high): six pallets, each a deck on three bearers on three foot boards; the top one's deck is seven boards with gaps.
- K6, the packing bench (`dock_bench`, 2.1 by 0.65 m, 0.9 m high): a top, four legs, a low shelf.
- The crates, the pallets and the bench are in the part `wood`, which this room draws with the kit's `boards` surface, as before (the line `SURFACES` is unchanged). The walls keep a skirting and nothing else, as before.
- How thin faces lie in the light sheet (new in this file; the cure of the two marks said under "First"): a step narrower than 12 cm in a crate or in the van is laid out 16 cm wide in the sheet; a face of a board narrower than 8 cm gets no room of its own and takes the light along a line 5 cm inside a wide face of the same board; a board that has only narrow faces has its longest face laid 16 cm wide, and that one holds the others. No face of the room moved by it; only where a face reads its light.
- Lamps: the one the file had (over door D1), the same line, none added, none moved, none tuned.
- Nothing here rings, falls, breaks or swings.

Left for later, and listed (none is in the bundle): the roller door's slats (the shared builder draws the door); the hoist button, the siren and the amber beacon of J5; the pallet jack N1, the oil drum N2 and the crate of bottles N3 (the night's); the light switch; the body of camera C9; the leaves of doors D1 and D6; the loose side of the crate of H1 and the removed side of the tallest crate (they move or lie loose); glass in the van's windows, its lamps, mirrors, doors and number plate; the boards that close the space under the van on a night when H2 is shut (the map's word for that, new with night-21, is "boarded up underneath"; they are there on some nights only, so they are the night's); lettering on the crates.

## The lines (your rule of 7:25 AM)

MEASURED with my `out/work/lines.py dock` on the committed `dock.glb` (sha256 26d3c8d90e3a79f5). What it does is said in `rooms-b-20`: seeded straight lines below 1.75 m from one standing side of a piece's outline to another, or to the level plane at 1.75 m, counted when they meet no triangle; the part `floor` is not counted as a face.

| Piece | Faces near it | Lines cast | Lines that pass |
|---|---|---|---|
| `van` (K1, hide H2) | 1,298 | 15,615 (side to side 10,652; side to the level plane at 1.75 m 4,963) | 0 |
| `crate_tall` (K5), open on its south side | 484 | 16,264 (11,187; 5,077) | 0 |
| `crate_b` | 314 | 16,199 (11,188; 5,011) | 0 |
| `crate_hide` (K2, hide H1) | 314 | 16,256 (11,170; 5,086) | 0 |

- Sum of lines that pass in the dock: 0. No outline here is round, so your rule of 2 mm (R238) is not used.
- These four are the pieces whose whole outline stops sight in `data/sight.u8`; the two lower crates, the pallets and the bench do not stop sight in the rules and are not counted.
- The van: the space under it is open at the east end only, so a line that enters there ends on the wall under the tail or on a side wall. The wheels' backs are open, and the walls behind them meet those lines.

## What it costs

- Draw calls: none more, no part more. MEASURED on the Quest setting with my `things-count.mjs` on two trees that differ in records only (after: the tree of e98f995; before: c65de80 with `build`'s dock files put in place; see "Checks") with the records folded in my clone only; before = `build`'s dock files, after = this bundle's:

| Eye | Calls, before to after | Shadow calls, before to after | Triangles of that frame, before to after |
|---|---|---|---|
| The room's measure point (11.2, 1.62, 9.2 toward 0, 1.5, 0) | 27 to 27 | 6 to 6 | 17,552 to 24,140 |
| From the east (11.4, 1.62, 6.3 toward 3.0, 1.2, 4.6) | 27 to 27 | 6 to 6 | 17,552 to 24,140 |

- Triangles of the room's file, MEASURED with my `out/work/tris.py`: 370 on `build` (floor 22, metal 48, plaster 230, wood 70), 3,664 now (floor 22, metal 1,336, plaster 230, wood 2,076): 3,294 more: 1,288 more in `metal` (the van and its wheels) and 2,006 more in `wood` (the crates, pallets and bench). They go on the list for the headset speed test.
- No part more, no material more: the room has the four it had (`floor`, `metal`, `plaster`, `wood`).

| File (bytes MEASURED; before is `build` 9a806a6) | Before | After | More |
|---|---|---|---|
| `dock.glb` | 36,296 | 319,624 | 283,328 (sha256 fc08c2549ab3435b to 26d3c8d90e3a79f5) |
| `dock_light.exr` | 787,788 | 770,785 | -17,003 |
| `dock_air.exr` | 19,038 | 19,046 | 8 |

- The build that is sent: 38 s (MEASURED, 10:35:44 to 10:36:22 AM MT, sheet 512, 64 samples, Blender 4.5.3, on 2634d93 with `room.py` blob 1d7874ce73cc8d67b911087d92f89771d7118463). The `dock.py` in that tree was the one committed after as e98f995 (blob e95bc2648599bc1b4799b9d927a2855924e147b3). The other inputs the build's record names (`pipeline/blender/room.py`, `data/map.json`, `data/materials.json`, `config/showcase.json`) are the same in 2634d93 and in the tip (MEASURED: `git diff --name-only 2634d93 d34da14` names none of them).
- The light sheet: 14.19 texels a metre, 0.744 of it filled (STATED by the build's lines). On `build`: 12.94.
- Six builds were made; one is sent:

| Build | What | Sheet, texels a metre | `dock.glb` sha256 | Kept |
|---|---|---|---|---|
| 1 (10:06 AM, 30 s) | the eight pieces | 12.94 | not kept | no: the white streak on a crate |
| 2 (10:17 AM, 33 s) | a thin step of a crate or the van laid 16 cm wide in the sheet | 12.94 | b1a243ff4f20bfdb | committed as 17ba772; the pale dash on the pallets still in it |
| 3 (10:20 AM, 23 s) | every thin board face laid 16 cm wide | 9.06 | 60a0073454f105c2 | no: the whole room's sheet got coarser |
| 4 (10:22 AM, 28 s) | the same at 10 cm | 11.27 | f7aee6e2e3fdf131 | no: the same |
| 5 (10:23 AM, 33 s) | build 2 again | 12.94 | b1a243ff4f20bfdb | the same bytes as build 2: the build repeats |
| 6 (10:36 AM, 38 s) | a thin board face takes its light along a line inside a wide face of the same board | 14.19 | 26d3c8d90e3a79f5 | yes: committed as e98f995, the files sent |

- That is three tries on the board edges (builds 3, 4 and 6); the third held.
- Faces that hold no texel's centre in the light sheet, MEASURED with my `out/work/r22/thin.py`: on `build` 58 (all in `plaster`, the shared builder's own); in build 2: 390 (plaster 72, metal 128, wood 190); in the files sent: 278 (plaster 58 as on `build`; metal 0; wood 220, each of them laid as a line on purpose, as said above).

## Brightness

Stills of 1600 by 900, Quest setting, `--take spot` (the night does not run; one thing of the game's stands in two views, see picture 2), flashlight on unless said; luminance, mean of all pixels, of 255, MEASURED on two trees that differ in records only (after: the tree of e98f995; before: c65de80 with `build`'s dock files put in place; see "Checks") with the records folded in my clone only; before = `build`'s dock files, after = this bundle's.

| View | Before | After |
|---|---|---|
| From the east (eye 11.4, 1.62, 6.3) | 16.44 | 16.26 |
| From the east, flashlight off | 11.55 | 11.64 |
| The room's measure point | 13.99 | 13.93 |
| The room's measure point, flashlight off | 11.22 | 11.23 |
| The van from the south-east | 17.62 | 17.68 |
| The van from the south-east, flashlight off | 12.94 | 13.05 |
| The van's south side from 2.6 m | 21.16 | 21.05 |
| The van's south side, flashlight off | 11.42 | 11.59 |
| The van's tail from the south-west | 20.87 | 20.68 |
| The van's tail, flashlight off | 14.14 | 14.18 |
| The tallest crate from the south | 23.71 | 19.38 |
| The tallest crate, flashlight off | 9.81 | 9.78 |
| The crates along the north wall | 21.80 | 21.73 |
| The crates along the north wall, flashlight off | 10.25 | 10.25 |
| The pallet stack | 25.80 | 25.91 |
| The pallet stack, flashlight off | 16.96 | 16.94 |

- After only (flashlight on, off): crouched before the van's nose 19.08, 10.36; the van's north side 14.46, 9.02; the crate of H1 23.07, 11.52; the low crate 20.19, 11.61; the bench 23.09, 11.95; from the place of H2 with the eye at 0.45 m 10.62, 7.00; at 0.35 m 11.43, 7.09; at 0.25 m 11.79, 7.23.
- The tallest crate is darker with the flashlight on (23.71 to 19.38): the flashlight now falls into an empty crate, on its back wall about 1.7 m further off (STATED by my file: the crate is 1.8 m deep, its boards 7 cm), where it fell on a closed front before. The pale figure in front of it is the game's (see picture 2). I made up for nothing.
- The darkest pixel is about 5 of 255 in every still, and no pixel is under 2: nothing is fully black.
- Flashlight-off stills searched for bright spots (my `out/work/r22/bright.py`: every group of pixels whose red, green and blue add to more than 150). In the 13 "after" stills the only groups with a pixel over 240 are: the lamp's shade and its glow on the wall (the east view and the measure point; brightest 254, 252, 248; R235, not mine); and a pale sheen on the skirting beside the door in the south-east corner (the pallets' view, x 1078 to 1185, y 488 to 554, and the van's view, x 0 to 69, y 611 to 672). The sheen is in `build`'s files too and is a little brighter now: brightest 74, 82, 100 before and 83, 90, 111 after in the pallets' view; 73, 78, 97 and 82, 87, 108 in the van's. The skirting is the shared builder's. Why it is brighter I have not found out: UNKNOWN (the sheet is finer now and the pallets beside it are new). The wide lighter band at the left edge of the tail's view is the same before and after (26,486 pixels both times).
- Standcheck (the grey box's stand-ins, not `--live`; flashlight off, Quest setting; eye 11.2, 1.62, 9.2 looking toward 7.6, 1.0, 4.9; the figure at x 7.6, z 4.9, 5.61 m; levels of 255):

| Figure | Figure's mean, before to after | Behind it, before to after | Mean difference, before to after | Share differing by 2 or more | Share differing by 6 or more |
|---|---|---|---|---|---|
| Statue | 5.55 to 5.56 | 9.24 to 9.29 | 3.69 to 3.73 | 0.844 to 0.88 | 0.173 to 0.172 |
| Lamplighter | 10.08 to 10.09 | 8.28 to 8.24 | 2.4 to 2.46 | 0.515 to 0.513 | 0.048 to 0.049 |
| Listener | 11.22 to 11.21 | 8.16 to 8.15 | 4.04 to 4.01 | 0.698 to 0.685 | 0.163 to 0.163 |

- What can be made out (picture 4): the Statue is a thin dark upright shape against the crates and the wall; the Lamplighter is hard to find as drawn, and half of it differs from what is behind it by less than 2 of 255; the Listener is a small round shape on thin legs, low down, a little paler than the floor behind it. It was so before. I tuned nothing; whether they read in a headset is Brandon's to judge.

## Hides H1 and H2

- Views taken with my `out/work/hideview2.mjs` as a player gets them (Quest setting, flashlight off, the player inside in both): H1 with seed 8, the eye at 10.9, 1.62, 1.1 looking south; H2 with seed 16, the eye at 3.8, 1.0, 4.95 looking east. They are in picture 4, brightened four times.
- H1 (the crate with a loose side): the eye is inside a closed crate, as it was inside a closed block before; the room is seen through the crate's faces from behind, which are not drawn. New in the view are the crate's corner posts and rails, seen from inside as dark upright bars at the left and right, and the pieces of the room in their new shapes (the bench, the pallets, the van's nose).
- H2 (under the van): the game puts the eye at 1.0 m (MEASURED: `eye` 1 in the game's own state, both before and after). The sill is at 0.50 m. So the eye is inside the van's body and sees the room through its faces from behind; parts of the van (the blocks at its corners, the wheels, the walls under the sill) stand in the view as dark shapes. Before, the eye was inside `build`'s closed block in the same way.
- The numbers you asked for at 10:41 AM, MEASURED on the committed `dock.glb` by ray casts (my `out/work/r22/under.py`):
  - Clear height between the dock's floor and the van's underside: 0.500 m, over the whole space.
  - The space: from x 1.50 (the wall under the tail) to x 6.40 (the nose, open), 4.90 m long; from z 4.25 to z 5.65, 1.40 m wide. The hide's place (3.8, 4.95) is on its middle line, 2.30 m from the wall under the tail and 2.60 m from the opening, 0.70 m from each side wall.
  - The opening at the east end: 1.40 m wide (z 4.25 to 5.65), 0.50 m high.
  - Where the eye would have to be: below 0.50 m. Looking east from the hide's place, the sill cuts the view above; the floor is seen all the way. Sideways the opening spans 15.5 degrees to each side.

| Eye's height | Highest line that leaves the van, above level | Highest thing seen at 6.0 m east (x 9.8, the map's look-at point) |
|---|---|---|
| 1.00 m (the game's now) | none: the level line meets the cab's front from behind after 2.60 m | none |
| 0.45 m | 1.1 degrees | 0.57 m |
| 0.40 m | 2.2 degrees | 0.63 m |
| 0.35 m | 3.3 degrees | 0.70 m |
| 0.30 m | 4.3 degrees | 0.75 m |
| 0.25 m | 5.4 degrees | 0.82 m |
| 0.20 m | 6.6 degrees | 0.89 m |
| 0.15 m | 7.7 degrees | 0.96 m |

  - The map's words for H2's view are "feet, between the wheels". An eye at 0.25 to 0.35 m gives that: the floor and what stands on it up to about knee height at 6 m. Three stills from the hide's place with the eye at 0.45, 0.35 and 0.25 m are the last row of picture 4 (they are stills, not the game: no hide's band, no game things).
  - A man lying on his front has his eyes at about 0.2 to 0.3 m: STATED from general knowledge, not measured.
- Pixels of which any colour differs by 2 or more of 255 between before and after, of the view's 518,400 (960 by 540), MEASURED: 25,020 in H1's view (14,111 by 6 or more), 63,032 in H2's (13,838 by 6 or more). The largest difference is 184 in both, and it is the game's own: the red light on the camera's body is on in one shot and off in the other (the shots were taken at 8 s and 7.75 s of the game for H1, at 7.5 s and 7.75 s for H2). Without those pixels the largest is 46 in H1's view and 51 in H2's; in H2's view the van's parts also stand in front of two small white boxes of the game's that were seen before.
- The hide's band is black above and below in both views, before and after (the darkest pixel is 0): that is the game's, not the room's.
- Whether either hide still hides as its row in the map says is the hand-play checker's to measure; I did not.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | c65de80 with the records folded in my clone only | 10:52 AM | "DETERMINISM PASS", the five hashes b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d |
| `npm run smoke` | the same | 10:54 AM | "SMOKE PASS" |
| `npm run measure` | the same | 11:04 AM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 11:14 AM | "PASS" (both settings) |
| `npm run feed` | the same | 11:28 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip d34da14, the one sent (nothing folded) | 11:30 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 11:32 AM | "SMOKE PASS" |
| `npm run gate` | the same | 11:32 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1276 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the same | 11:32 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the record, R225) |

- The long checks ran on c65de80 (my merge of `build` db2d394), 10:52 to 11:28 AM, with the records folded in my clone only. When they ended I fetched (11:28 AM): `build` had moved to 9a806a6. I merged it (d34da14, the tip that is sent) and ran the short checks on that clean tip.
- What lies between c65de80 and d34da14 (MEASURED, `git diff --name-only c65de80 d34da14`): seven files under `src/xr/` (xr-26: the buzz in the controllers), `tools/xrtest.mjs`, `tools/xrhides.mjs`, `data/rooms.json` (play-32's fold), `out/play.json` and records under `kit/` and `deliver/`. No file of a room; `room.py` is the same blob (1d7874ce73cc8d67b911087d92f89771d7118463), so by R220 there is nothing to build again.
- Why I did not run the long checks a second time. `data/rooms.json`: folded in my clone, the file is byte for byte the same on both trees (MEASURED, sha256 35ce44ccec6638f7 on each), so the five long checks read the same records. `src/xr/`: `tools/measure.mjs` says in its own words that its counts are those of the scripted night's page, "which does not make the headset's things (src/xr)" (STATED by that file; I did not test it). None of the five runs `xrtest` or `xrhides`. So I read the long checks as holding for d34da14; that is my reading, STATED. The short checks on d34da14 are MEASURED. If you want the long ones on d34da14 itself, say so: about 37 minutes.
- Before these I had started the long checks on 2634d93 at 10:33 AM and stopped them at 10:34 AM (determinism had passed, the same five hashes) when I found the second mark; see "Decisions".
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the new record; that file is not in the bundle and was put back before the short checks and the cut.
- The stills and the numbers under "What it costs", "Brightness", "Hides H1 and H2" and in the pictures, all with the records folded in my clone only. "After": taken 10:37 to 10:45 AM MT on the tree of e98f995 (2634d93 with the five files that are sent in place, at that time not yet committed; the same bytes, MEASURED: `dock.glb` sha256 26d3c8d90e3a79f5, `dock.py` blob e95bc2648599bc1b4799b9d927a2855924e147b3). "Before": taken 10:46 to 10:51 AM MT on c65de80 (my merge of `build` db2d394, the tip at that time), with `build`'s five dock files put in place for the run and the tip's put back after (MEASURED after: a clean tree, `dock.glb` 26d3c8d90e3a79f5). The two trees differ in 10 files, all under `kit/`, `deliver/` and `out/` (MEASURED: `git diff --name-only e98f995 c65de80`); none is a file of the game or of a room.
- The lines, the triangles, `thin.py` and `under.py` ran on the committed `dock.glb` of e98f995; c65de80 and the tip d34da14 hold the same bytes (MEASURED: sha256 26d3c8d90e3a79f5 in each).
- The pictures' captions say "c65de80" for "after": they were made while c65de80 was the tip. It means the built files of c65de80, which are byte for byte those of the tip d34da14 and those in the stills. No still was taken on d34da14 itself: it differs from c65de80 in `src/xr/`, two tools of the headset, `data/rooms.json` (the same bytes once folded) and records only.
- The marks under "First" were measured on the stills of builds 1, 2 and 6 as each was made (on 396e994 and 2634d93, records folded); the trees differ from the tip's in records and in `build`'s merges only.
- The Film setting is not changed: the five hashes are the same on each tree where determinism ran (2634d93 folded, before I stopped that run; c65de80 folded; the clean tip d34da14).
- R220: `room.py` is the blob 1d7874ce73cc8d67b911087d92f89771d7118463, the same as for `rooms-b-21`; no room had to be built again.

## Measure rows

MEASURED, `npm run measure`, two trees: after = c65de80 folded (my merge of `build` db2d394, with the records folded in my clone only; the tip that is sent, d34da14, is one merge of `build` further, see "Checks"); before = 46c12fe folded, my last measure (9:33 AM, for `rooms-b-21`). Between the two lie, on `build`: `night-21` (the feed's pictures taken with the night held; `tools/feed.mjs`, `src/game/game.js`, `src/game/tablet.js`, `src/capture/interface.js`, four words in `data/map.json`), `xr-25` (words only), `play-30` (the fold of the Workshop and the Armour hall into `data/rooms.json`), `check-47` and the records; and this bundle's five dock files.

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `dock`, quest, before | 27 | 6 | 17,552 | 48 | 28,524 | 32 | 49 | 219.8 | 12.8 |
| `dock`, quest, after | 27 | 6 | 24,140 | 48 | 38,406 | 32 | 49 | 219.8 | 13.2 |
| `dock`, desktop, before | 43 | 6 | 17,568 | (one eye) | (one eye) | 36 | 66 | 411.3 | 37.1 |
| `dock`, desktop, after | 43 | 6 | 24,156 | (one eye) | (one eye) | 36 | 66 | 411.3 | 37.5 |
| `start`, quest, before | 57 | 14 | 240,396 | 100 | 366,881 | 39 | 53 | 235.9 | 12.8 |
| `start`, quest, after | 57 | 14 | 240,396 | 100 | 366,881 | 39 | 53 | 235.9 | 13.2 |
| `start`, desktop, before | 73 | 14 | 716,414 | (one eye) | (one eye) | 43 | 70 | 427.4 | 37.1 |
| `start`, desktop, after | 73 | 14 | 716,414 | (one eye) | (one eye) | 43 | 70 | 427.4 | 37.5 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-21`: none.
- Fields that differ in any row between the two measures: frameTriangles (3 rows), shadowTriangles (6 rows), triangles (6 rows), trianglesWhole (46 rows), vertexMB (46 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: dock desktop, hall-air desktop, rest desktop, dock quest, hall-air quest, rest quest. The `dock` rows there: quest 26 calls, 6 shadow; desktop 42 calls, 6 shadow.
- The heaviest frames of two eyes: `court-west` 168, `court-nw` 146, `line-court` 132, `line-galleries` 125 (of 200).

## Feed

MEASURED, the lines of `npm run feed` on c65de80 folded, mean and share of the picture over 16 of 255 (the check asks for half and passes). Before = my run for `rooms-b-21` on 46c12fe folded.

| Camera | Before: mean, share | After: mean, share |
|---|---|---|
| 1 Lobby | 74.4, 99.7 | 74.4, 99.7 |
| 2 Great Hall | 32.3, 85.2 | 32.3, 85.3 |
| 3 Armour hall | 75.1, 96.7 | 75, 96.7 |
| 4 Sculpture court | 48.7, 95.2 | 48.7, 95.2 |
| 5 Antiquities | 47, 91.3 | 47, 91.4 |
| 6 Paintings | 47.3, 94.4 | 47.3, 94.2 |
| 7 Service corridor | 39.8, 96.5 | 62.9, 99.7 |
| 8 Storage | 74.8, 99.8 | 68.8, 99.8 |
| 9 Loading dock | 48.1, 97.7 | 48.2, 97.7 |

- Camera 9 looks into the Loading dock (name STATED by the feed's record).
- The test itself is not the same in the two runs: `night-21`, merged into `build` between them, changed `tools/feed.mjs` so that each picture is taken with the night held at a set step (STATED by that file's own words: two runs on one machine then give the same marks). So a difference between the two columns may come from the test, from the night's things or from the room, and I cannot tell a room's own share from that. The largest differences are at camera 7, the Service corridor (39.8 to 62.9), and camera 8, Storage (74.8 to 68.8); neither room is touched by this bundle. I ran the new test once only, so whether two runs of it agree on my machine is UNKNOWN to me.

## The pictures (four; each looked at 480 wide, full size part by part, and brightened four times)

All four: stills of `tools/still.mjs`, 1600 by 900, Quest setting, fov 75, taken on two trees that differ in records only (after: the tree of e98f995; before: c65de80 with `build`'s dock files put in place; see "Checks") with the records folded in my clone only (after: 10:37 to 10:45 AM MT on the tree of e98f995; before: 10:46 to 10:51 AM MT on c65de80 with `build`'s dock files put in place; the two trees differ in records only, see "Checks"). Before = the dock's files as `build` has them. Where a caption names c65de80 for "after" (the tip when the pictures were made), it means that commit's built files, which are byte for byte those of the tip d34da14 and the ones in the still. Software drawing: it says nothing about a Quest 3 or a gaming PC.

1. `rooms-b-22-1-loading-dock-before-after.jpg`: before and after from the east and from the room's measure point, flashlight on as drawn and flashlight off brightened four times. What is wrong: the van from the east is a pale box with a notch cut under it: it reads as a box on two legs, not as a van; its windscreen is hardly seen and its wheels are not seen from here at all in the east view, and only one, as a ring, from the measure point. Outside the flashlight's circle the room is nearly black as drawn; the crates are dark shapes. The lamp's shade is white inside and throws a white patch on the wall under it (R235, not mine). With the flashlight off and brightened four times, the pale floor before the roller door is burnt out to white; that is the brightening, and it is so before too. The pallet stack, low on the left, is dark and no longer has the pale dash.
2. `rooms-b-22-2-van-and-tall-crate.jpg`: the van before and after, from four sides and crouched before its nose; the tallest crate before and after. What is wrong: from the south-east the van is a box with a lower front, a dark gap under it and a wheel as a 16-sided ring; no glass, no lamps, no doors; the cab's side window shows as a darker rectangle and the windscreen only as a line. Crouched before the nose, the space under it reads as a square tunnel and its two front corner blocks as legs. The south side from 2.6 m is a plain dark wall with part of a wheel; nothing there says "way in". From the north the body is nearly black and only the cab's corner is lit. In the tail's view the wheel is a grey ring with flat sides. A pale upright thing with a slanted rod in the north view, and the pale figure with an orange top in both pictures of the tallest crate, are the game's own (I take them for the Lamplighter's stand-in at its waking place, 3.5, 3.1; MEASURED: the rays of those pixels meet only the floor and the wall in `dock.glb`); the figure's shadow falls on the crate's back wall. The tallest crate reads as an open, empty box only because the flashlight reaches its back wall; its side walls and lid are nearly black. The wide lighter band at the left edge of the south and tail views is the roller door's side of the room, the same before and after.
3. `rooms-b-22-3-crates-pallets-bench.jpg`: the crates along the north wall before and after; the crate of H1; the low crate's lid; the pallet stack; the bench. What is wrong: the crates read as boxes of boards; their corner posts are hardly told from the boards and the middle rail is only a thin line. The crate of H1 looks like the others: nothing shows which side is loose. The low crate's picture is half hidden behind the tallest crate's corner, which stands close to the eye as a dark upright edge; the lid is seen only as a darker rim. The pallet stack reads as a pallet stack; its lower five pallets are plain slabs with gaps between them, and the skirting behind it catches the flashlight as a pale strip (the shared builder's). The bench is a top, four legs and a shelf, and nothing lies on it. Everything outside the flashlight's circle is nearly black as drawn.
4. `rooms-b-22-4-stand-ins-and-hides.jpg`: the standcheck's three figures before and after, as drawn and brightened four times, with their numbers; the views from inside H1 and H2, before and after, brightened four times. What is wrong: as drawn, the three figures' pictures are nearly black and the figures hard to find; brightened, the Statue is a thin dark upright shape, the Listener a small round shape on thin legs, the Lamplighter hard to find at all. Before and after look alike. In the view from H1 the crate's posts stand as dark upright bars at the sides and the room is seen through the crate. In the view from H2 after, the eye is inside the van's body: the room is seen through the van, and the van's corner blocks, a wheel and the walls under the sill stand in it as dark shapes that make no sense as a place to hide in; this is the matter for your ruling. The small white boxes and the orange ladder-like thing are the game's. The last row is not the game: three stills from the hide's place with the eye at 0.45, 0.35 and 0.25 m; each shows a low slot with the floor, the foot of the east wall and a door; they are very dark even brightened four times. The sheet is long (2,988 pixels high) and its captions are small at 480 wide.

## Decisions I took

- The van's shape, the open east end of the space under it, the walls 0.30 m in along both sides and under the tail, the four corner blocks: said above under "What was built". The reading is mine; the reasons are the map's look for H2 (east) and your rule that at most one side is open.
- The van's sill is at 0.50 m, as a van's is. The game puts the eye in H2 at 1.0 m. I did not raise the sill to clear that eye (the van would stand on stilts) and did not cut a pocket into the body for it (that is a play matter). It is a REQUEST below.
- The windows are sunk metal, not glass: glass counts as open under your rule of 7:25 AM, and the room has no part for glass here; a part more would be a draw call more.
- The tallest crate is open on its south side: the map says only "open and empty"; south is the side its moment and the Lamplighter's waking place are on.
- The wheels are 16-sided and their backs are left open (they are not seen from outside the arch); the walls behind them close the space, so no line passes there.
- The pallets are six, each with a deck, three bearers and three foot boards; only the top deck is seven boards with gaps, the five under it are one slab each where they are not seen from above.
- Two marks of my own making, found in the pictures before sending and cured in `dock.py` only (see "First"). Six builds were made on the way; what each was is in the table under "What it costs". The cure changes how my pieces lie in the light sheet, nothing else: no lamp, no level, no part, no material, no face moved.
- I stopped my long checks once (10:34 AM, after determinism had passed on 2634d93) when I found the second mark, and ran all of them again on c65de80. `build` moved once more while they ran (to 9a806a6); I merged it and ran the short checks on the merged tip, not the long ones a second time (see "Checks" for why).
- I took the "before" numbers and stills a second time, on c65de80, so that before and after stand on trees that differ in records only.

## Open items

- Hide H2: the eye at 1.0 m is inside the van's body (sill 0.50 m). Awaits your ruling (REQUEST below).
- The van reads as a box on two legs from the east and as a plain wall with a wheel from the south; its windscreen is hardly seen; it has no glass, lamps, mirrors, doors or number plate. Rough.
- The wheels are 16-sided discs. Each wheel's shoulder ring is 0.53 texel wide in the light sheet; it lies in the wheel's own round patch (the builder's `lathe`), between the tread and the tyre's wall, so what lies beside it is the same wheel. No mark seen from it.
- The crates' middle rails read only as a thin line; the loose side of the crate of H1 and the removed side of the tallest crate are not shown.
- The faces of the pallets and the bench lie 6 cm apart in their patch of the light sheet (0.85 texel at 14.19 texels a metre), as my pieces do in the Armour hall and Antiquities. A face's edge may take a little light of its neighbour of the same piece. No mark seen from it in these stills.
- The same thin-face cause may stand in my other rooms: `out/work/r22/thin.py` counts faces of `antiq.glb` that hold no texel centre (MEASURED: 272 triangles in `antiq_wood`, 298 in `antiq_plaster`; how many of the plaster ones are the builder's own mouldings is UNKNOWN). I saw no white or pale mark from them in the stills of `rooms-b-21` other than the relief's edges. I build nothing again for it unless you say so (R227: no sweep).
- The relief wall's pale edges (R237, mine, quality rounds): corrected under "First"; the dock's way of laying a thin step wider is a fourth thing to try then.
- The dock adds 3,294 triangles to its file: for the headset speed test with the others (hall 4,684, lobby 2,304, armour 5,148, antiq 2,028).
- The fold of the record into `data/rooms.json` is not mine (R225); until then `node pipeline/rooms.mjs --check` exits 1.
- Carried, unchanged: the relief's pale edges (R237: mine, for the quality rounds); the colossus' 218 lines (R238: taken as they are); the white inside of the wall lamps' shades (R235) and the one-pixel line at a lamp's plate (R239), both the Play settings builder's; one draw call more at `hall-air` (accepted at 10:12 AM, on the list for the headset speed test); the knight reads poorly; the niches are dark pillars from the avenue's ends and the avenue is darker; the settee's arm end-on a stub; the bull does not read as a bull; rows 9, 11, 14, 29, 33, 39 held (R226); the Great Hall's and Paintings' files on `build` are not what the new `room.py` makes.
- Software drawing here says nothing about the Quest 3 or a gaming PC; frame times there are UNKNOWN.

## Requests

- REQUEST: a ruling on hide H2. The game puts the eye there at 1.0 m (posture "crouch"; MEASURED from the game's own state in my hide view). The van's sill is at 0.50 m. Three ways, none of them mine to choose: (a) the eye in H2 goes below 0.50 m (lying down; the night builder's or the VR builder's file); (b) I raise the sill above 1.0 m (the van then stands on stilts, and its wheels no longer fill their arches); (c) I cut a closed pocket into the van's floor over the hide's place, so that the eye at 1.0 m sits in dark metal and sees out only downward, under the sill (the outline and the count of lines stay as they are). Until you rule, the van stays as built.
- REQUEST: the hand-play checker measures H1 and H2 again (the view from inside both changed).

## Next

My list of 7:13 AM is done with this bundle (the Armour hall, Antiquities, the Loading dock). I stop here and wait for your word; what stands open under my name is in "Open items".
