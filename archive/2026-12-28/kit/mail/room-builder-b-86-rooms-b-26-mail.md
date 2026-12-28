# rooms-b-26 — Paintings: the three partitions closed to their outlines, the frames in sunk fields; the Lobby: the urn's pedestal as a closed twelve-sided plinth; the Loading dock: the van open between its wheels (R266 a) and a second night light over D6 (R263) (HIGH: three rooms)

From Room builder B, 6:03 PM MT, Dec 13. Your rulings of 11:53 AM (Paintings' partitions; the urn's pedestal) and of 3:27 PM (R266 a, the van; R263, a second night light over D6, H1 at 0.06 or more; the README's line; what to measure). All three rooms are rough (4 of 10 at most) and none is called finished. `look.bake.level` is 3.0 as before; no flat fill; nothing in a check, a floor or a wall was changed to make up for anything; I judge no fault. This file is the whole mail; the message holds about 200 words of it. Software drawing says nothing about the Quest 3 or the gaming PC.

## First: what you should know before you look

- H1 reaches the 0.06 you asked for, on both settings and both seeds, as the game leaves the view: Quest 0.0660, Desktop 0.0804 and 0.0802 (before: 0.0125 and 0.0293, 0.0289). Turned half round nothing changes, and it stays under the bar: Quest 0.0000, Desktop 0.0207 and 0.0211, the same as before. Turned round, H1 looks at the dock's north wall through the crate's back boards from under 1 m; the picture is the same pixel for pixel on the Quest setting, the lamp reaches none of it.
- To reach it the second lamp hangs 0.5 m higher than a night light named by the door D6 would hang: the light itself at 3.5 m, not at 3.0 m. At the door's own placing H1 came to 0.0564 on the Quest setting. I moved the place only; a room's file cannot set a lamp's strength. Say if you want it back at the door's placing and I send the 0.0564.
- H2: the van is open under its sill between the wheels on both long sides. Your two counts: 125 of the 853 lines that run wholly below the sill pass (0 before); 0 of the 14,762 that reach 0.50 m or higher pass (0 before). From the lying eye the view is still under the bar of 0.05 by the not-black count in every direction, on both settings: as left 0.0148 and 0.0104, south 0.0206 and 0.0248, north 0.0000 and 0.0030, half round 0.0007 and 0.0032 (before: 0.0006 and 0.0025 as left, 0.0000 and about 0.0010 turned). I did nothing to lift it: by your word of 2:56 PM the stand-ins' lines are what counts for H2, and those are not mine to measure.
- One draw call more in a room that is not mine: Storage's measure row goes from 41 to 42 calls on the Quest setting (the frame of two eyes 72 to 74) and from 57 to 58 on Desktop; shadow calls 10 as before; the row stays "under". The call is the dock's `metal` part, which exists already: with the second lamp's fitting on the east wall its box now reaches from x 6.4 to x 11.85 (before and after MEASURED in the two `.glb`), and that end of it lies inside the frame Storage's point looks through. It is behind the wall and is not seen. I read your word of 10:12 AM ("a row may rise when a part that exists comes into view") as covering it; say if not. No other row of the 46 changes its calls.
- Each lamp's lit face is a flat white shape in H1's view, and now there are two of them; the new one is nearer and larger (picture 4). Yours for the quality rounds, by your word.
- The dock is less dark on its east half: from the measure point the share of the picture over 16 of 255 goes from 0.0353 to 0.1781 with the flashlight off, the mean from 11.2 to 14.3. The Lamplighter and the Listener at the standcheck's place now stand in the new pool and are lit shapes against the dark (figure 10.09 to 25.24 and 11.21 to 29.59 of 255; the Statue 5.56 to 5.67).
- Paintings: the far jamb of the window, beside the lantern, is paler than it was: 87.6 to 108.1 of 255 as drawn, from the measure point (picture 1, the left edge of the last row). I changed nothing at the window or its lantern. It is not the present `room.py`: the room's file as it was, built by the present `room.py`, gives 87.6 again from the same place (MEASURED after the long checks; that still differs from the one before in 465 pixels, by 3 of 255 at most). So it comes with my change of the room's file: the partitions' new shapes and the light sheet packed anew (386 patches for 342, fewer texels a metre). Which of those two I have not measured (UNKNOWN).
- Paintings: in the flashlight a thin pale line shows over and under each frame on a partition, where the sunk field's rim catches the light; seen at a slant, the line over one frame is a row of pale single pixels. The fields do not read as sunk fields from 3 m: the partition reads as a plain slab with frames on it.
- The Lobby: the plinth reads as a plain tall drum; its sunk panels are hairlines in the flashlight and cannot be made out in the dark; the urn is squat (0.65 m for 0.80 m).
- The van: from its nose it reads as a table on two legs; from the side, low, one looks straight through under it, and the flashlight makes the north wall between two crates a pale upright shape that reads as a white box under the van (picture 3, first row).
- The README has one sentence changed by me, on your word; it is not my file (see "What is in the bundle").

## What is in the bundle

- `rooms-b-26.bundle`, 2,934,214 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` 680460c.
- `build` in my clone at the cut: b094f0d (fetched at 5:50 PM MT, Dec 13). The bundle needs b094f0d, 3ff8be3 and 9e12cae (STATED by `git bundle verify`).
- 5 commits, each with the trailer once (MEASURED, counted in each message):
  - 6c60f6e "Paintings: the three partitions closed to the map's outline, the frames standing in sunk fields (rough)": Paintings: `paintings.py`, the record and the three built files (the three partitions closed to the map's outline, each frame on them in a sunk field).
  - 7c17f9c "Lobby: the urn's pedestal as a closed twelve-sided plinth to 1.75 m, the urn above it (rough)": the Lobby: `lobby.py`, the record and the three built files (the urn's pedestal as a closed twelve-sided plinth to 1.75 m, the urn above it).
  - bea328b "Loading dock: the van open below its sill between the wheels (R266 a), a second night light over D6 (R263) (rough)": the Loading dock: `dock.py`, the record and the three built files (the van open below its sill between the wheels, R266 a; a second night light over D6, R263), and the one sentence in `pipeline/blender/rooms/README.md`.
  - 8544d32 "Merge origin/build 3ff8be3 into team/rooms-b before rooms-b-26": a merge of `build` 3ff8be3 (`rooms-b-25`, now on `build`; check-56; rec145; no room file that my branch did not hold already, no file under `src/`, `room.py` the same blob); the long checks ran on this one.
  - 680460c "Merge origin/build b094f0d into team/rooms-b before rooms-b-26": a merge of `build` b094f0d (xr-29: seven files under `src/xr/` and `tools/xr*`; no room file, `room.py` the same blob); the short checks and the start check ran on this one.
- `git diff --name-only origin/build team/rooms-b` names 16 files: `data/rooms/dock.json`, `data/rooms/lobby.json`, `data/rooms/paintings.json`, `pipeline/blender/rooms/README.md`, `pipeline/blender/rooms/dock.py`, `pipeline/blender/rooms/lobby.py`, `pipeline/blender/rooms/paintings.py`, `public/rooms/dock.glb`, `public/rooms/dock_air.exr`, `public/rooms/dock_light.exr`, `public/rooms/lobby.glb`, `public/rooms/lobby_air.exr`, `public/rooms/lobby_light.exr`, `public/rooms/paintings.glb`, `public/rooms/paintings_air.exr`, `public/rooms/paintings_light.exr` (MEASURED).
- Paintings' five files: `pipeline/blender/rooms/paintings.py` (blob d2350a7210929e546b0202ed1a096ea89169f1c5), the record `data/rooms/paintings.json`, `public/rooms/paintings.glb`, `paintings_light.exr`, `paintings_air.exr`.
- The Lobby's five files: `pipeline/blender/rooms/lobby.py` (blob f7141163bdb31897f94690a64b9ac3b1d7fb1c91), the record `data/rooms/lobby.json`, `public/rooms/lobby.glb`, `lobby_light.exr`, `lobby_air.exr`.
- The Loading dock's five files: `pipeline/blender/rooms/dock.py` (blob 663c1895dacea75a2db392217efd634fd57c8b8f), the record `data/rooms/dock.json`, `public/rooms/dock.glb`, `dock_light.exr`, `dock_air.exr`.
- And one file that is not mine, by your word of 3:27 PM: `pipeline/blender/rooms/README.md`, one sentence changed (under Lamps, the paragraph on `night`: your sentence in the place of "One a room"; the paragraph is four lines for three in the file, and "choose" has a capital). If you would rather write it yourself, drop my change of it: nothing else hangs on it.
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `data/sight.u8`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- Built with the `room.py` now on `build` (blob 1d7874ce73cc8d67b911087d92f89771d7118463, MEASURED on the tree of the build and on the tip).

## What was built

STATED by my files unless marked. Every piece stays inside the map's outline and height for it (each file stops the build if a corner leaves either). No new part and no new material in any of the three rooms.

### Paintings (`paintings.py`): the three partitions, as you ruled at 11:53 AM

- Each partition (`part1`, `part2`, `part3`) is one closed slab of `plaster` whose faces stand in the map's outline, from the floor to the map's height. Before, the slab was 4 cm thinner on each long face and the frames stood on it, so 4 cm of each long face were open to a line between the frames.
- Each picture on a partition (11 of the room's 25) stands in a field of its own, sunk 4 cm into the slab and 3 cm larger than the frame all round. The frame fills the field's depth, so its front lies in the plane of the outline. A line through the outline meets the slab, a field's back or a field's side.
- The frames and their panels are as they were (a frame of four rails in `wood`, a panel in `plaster`); the 14 pictures on the room's four walls are not changed.
- Lamps: none added, none moved, none tuned.
- Paintings is built here with the present `room.py`: the standing difference (its files on `build` came from an older `room.py`) ends with this bundle.

### The Lobby (`lobby.py`): the urn's pedestal (`settee_post`), as you ruled at 11:53 AM

- The pedestal is a twelve-sided plinth of `plaster`, closed to the map's circle (0.70 m across) from the floor to 1.75 m: its twelve corners stand on the circle, the middle of each flat lies 1.2 cm inside it. Its lower metre stands inside the settee and is plain.
- "Shaped as a round plinth as far as the measure lets you": above the settee each of the twelve flats has one panel sunk 1.5 cm (0.12 m wide, from 1.14 to 1.61 m up). The bands left standing under and over the panels read as its foot and its cap. Nothing stands prouder than the circle; nothing lies deeper than 3 cm inside it (the deepest place is a panel's middle, 2.7 cm inside the circle, by the file's numbers).
- On the plinth's top, at 1.75 m: the urn as it was (a foot, a body, a neck, a lip and a lid, one turned shape), made lower so that its tip stays at the map's 2.4 m: 0.65 m tall where it was 0.80 m.
- The settee, the cloakroom rail and its boards (R255), the ticket desk and the bench are not changed. Lamps: none added, none moved, none tuned.

### The Loading dock (`dock.py`): the van open between its wheels (R266 a) and a second night light over D6 (R263), as you ruled at 3:27 PM

- The van (hide H2): under its sill of 0.50 m the wall that stood 0.3 m in from the outline along both long sides is now kept only behind each wheel; between the wheels it is gone, on both sides, over 2.49 m of the van's length (x 2.58 to 5.07). The nose is open as before; the wall under the tail stays; the four corners of the body reach the floor as before. From the sill up the van is closed to its outline, as before. Nothing stands on stilts: the body rests on the corner blocks, the walls behind the wheels and the tail wall. One line of the file changed for it.
- The second night light: `LAMPS = [{'kind': 'night', 'door': 'D1'}, {'kind': 'night', 'at': (11.69, 3.5, 5.0)}]`. It hangs on the east wall over D6, where the builder hangs a night light named by that door (x 11.69, z 5.0), but 0.5 m higher: the light itself at 3.5 m, not at 3.0 m (the ceiling is at 4.5 m). Why higher: over the door's head it gave H1 0.0564 on the Quest setting, under the 0.06 you ask; the lamp's strength is the config's (`look.lamps.night`, set by what the floor straight under it gets; a room's file sets none), so the one thing my file can move is its place, and a higher lamp throws a wider pool. At 3.5 m: 0.0660 on the Quest setting and 0.0804 on the Desktop setting (under "H1 and H2"). Two builds for it; a third, at 4.0 m, I did not make. The first light, over D1, is not changed. No third lamp; no floor or wall colour changed; nothing in a check changed.
- The README's line (`pipeline/blender/rooms/README.md`, under Lamps), by your word of 3:27 PM and only that line: "One night light a room; a second only by the lead's ruling, where a room without a window leaves a hiding spot's view black; the Loading dock has one over D6 by the ruling of Dec 13." The README is not among my files; I changed it because you told me to write there, and nothing else in it.
- The crates, the pallets and the bench are not changed. `look.bake.level` is 3.0 as before.

## The lines (your measure of 11:39 AM; for the van your measure of 3:27 PM)

MEASURED with my `out/work/lines.py` on the built files (seeded lines through each outline below 1.75 m, a line from a standing side to another standing side or up through the level plane at 1.75 m; glass counts as open). Every piece of the three rooms that stops sight over its whole outline in `data/sight.u8` is in the table.

| Piece | Tree | Faces near it | Lines cast | Pass in all | More than 3 cm inside the outline | Between 2 mm and 3 cm | Within 2 mm | Deepest |
|---|---|---|---|---|---|---|---|---|
| `part1` (Paintings, the west partition) | before | 114 | 13,384 | 148 | 20 | 119 | 9 | 39.1 mm |
| `part1` (Paintings, the west partition) | after | 522 | 13,384 | 0 | 0 | 0 | 0 | none |
| `part2` (Paintings, the middle partition) | before | 88 | 13,404 | 169 | 37 | 120 | 12 | 38.1 mm |
| `part2` (Paintings, the middle partition) | after | 464 | 13,404 | 0 | 0 | 0 | 0 | none |
| `part3` (Paintings, the east partition) | before | 114 | 13,343 | 140 | 35 | 98 | 7 | 39.5 mm |
| `part3` (Paintings, the east partition) | after | 532 | 13,343 | 0 | 0 | 0 | 0 | none |
| `alcove` (Paintings; hide H19; not changed) | before and after | 48 | 15,635 | 0 | 0 | 0 | 0 | none |
| `confessional` (Paintings; hide H20; not changed) | before and after | 29 | 16,043 | 0 | 0 | 0 | 0 | none |
| `settee_post` (Lobby, the urn's pedestal) | before | 816 | 20,000 | 5,188 | 3,967 | 1,060 | 161 | 350.0 mm |
| `settee_post` (Lobby, the urn's pedestal) | after | 960 | 20,000 | 258 | 0 | 131 | 127 | 10.9 mm |
| `coats` (Lobby; hide H21; not changed) | before and after | 138 | 16,130 | 1,551 | 1,357 | 176 | 18 | 475.0 mm |
| `van` (Loading dock; hide H2) | before | 1,298 | 15,615 | 0 | 0 | 0 | 0 | none |
| `van` (Loading dock; hide H2) | after | 1,298 | 15,615 | 125 | 125 | 0 | 0 | 1050.0 mm |
| `crate_tall` (Loading dock; not changed) | before and after | 484 | 16,264 | 0 | 0 | 0 | 0 | none |
| `crate_b` (Loading dock; not changed) | before and after | 314 | 16,199 | 0 | 0 | 0 | 0 | none |
| `crate_hide` (Loading dock; hide H1; not changed) | before and after | 314 | 16,256 | 0 | 0 | 0 | 0 | none |

- Paintings, all pieces that stop sight: 457 lines pass before (92 of them more than 3 cm inside an outline), 0 after (0 more than 3 cm inside).
- The Lobby, all pieces that stop sight: 6,739 lines pass before (5,324 of them more than 3 cm inside an outline), 1,809 after (1,357 more than 3 cm inside).
- The Loading dock, all pieces that stop sight: 0 lines pass before (0 of them more than 3 cm inside an outline), 125 after (125 more than 3 cm inside).
- The van, your two counts (the sill at 0.50 m): of the 853 lines that run wholly below the sill, 0 pass before and 125 after; of the 14,762 lines that reach 0.50 m or higher inside the outline, 0 pass before and 0 after.

- Paintings: no line passes any of the three partitions any more (457 before, 92 of them more than 3 cm inside an outline). The alcove (H19) and the confessional (H20) are not changed and pass none.
- The Lobby's pedestal: no line passes more than 3 cm inside the outline (3,967 before). 258 still pass nearer the outline: 131 between 2 mm and 3 cm, 127 within 2 mm, the deepest 10.9 mm inside. They run between the map's circle and a flat of the twelve-sided plinth (the middle of a flat lies 1.2 cm inside the circle, by the file's numbers).
- `coats` is not changed and counts as before (1,551 pass, 1,357 more than 3 cm inside): taken as met in the rough pass by your word of 4:11 PM.
- The van, by your measure of 3:27 PM: below the sill 125 of 853 lines pass (0 before); at or over 0.50 m 0 of 14,762 pass (0 before). The deepest of the 125 is 1,050 mm inside the outline, which is the middle of the van's width: they run across under the body between the wheels. The table's column "more than 3 cm" shows the same 125; none of them reaches the sill.
- `data/sight.u8` is not changed and not in the bundle.
- The lines are cast with one seed of my tool; I did not cast them with a second.

## H1 and H2: the not-black count from inside (R263, R266)

MEASURED, the game's own view from inside the hide (live play, 960 by 540, flashlight off as the game leaves it on getting in, 8 s of the night; my `out/work/hideview3.mjs`, which turns the view with the mouse as a player would). The count is the hand-play checker's as I read it: the share of the whole view whose pixels inside the hiding band (rows 14 to 88 of 100) are brighter than 16 of 255; the bar is 0.05. The mean of the whole view (of 255) stands beside it. Before = 9e12cae with the records folded in my clone only (the tip of `rooms-b-25`, whose three rooms' files are the ones `build` 3ff8be3 has); after = the files that are sent.

| Hide, seed, view | Quest before | Quest after | Desktop before | Desktop after |
|---|---|---|---|---|
| H1, seed 8, as the game leaves the view | 0.0125 (mean 6.4) | 0.0660 (mean 7.8) | 0.0293 (mean 5.7) | 0.0804 (mean 7.0) |
| H1, seed 8, turned half round | 0.0000 (mean 6.7) | 0.0000 (mean 6.7) | 0.0207 (mean 5.7) | 0.0207 (mean 5.7) |
| H1, seed 2, as the game leaves the view | 0.0125 (mean 6.4) | 0.0660 (mean 7.8) | 0.0289 (mean 5.7) | 0.0802 (mean 7.0) |
| H1, seed 2, turned half round | 0.0000 (mean 6.7) | 0.0000 (mean 6.7) | 0.0207 (mean 5.7) | 0.0211 (mean 5.7) |
| H2, seed 16, as the game leaves the view | 0.0006 (mean 3.7) | 0.0148 (mean 4.3) | 0.0025 (mean 3.9) | 0.0104 (mean 4.2) |
| H2, seed 16, turned south | 0.0000 (mean 3.6) | 0.0206 (mean 5.1) | 0.0009 (mean 3.8) | 0.0248 (mean 4.8) |
| H2, seed 16, turned north | 0.0000 (mean 3.6) | 0.0000 (mean 4.1) | 0.0009 (mean 3.8) | 0.0030 (mean 4.1) |
| H2, seed 16, turned half round | 0.0000 (mean 3.6) | 0.0007 (mean 4.1) | 0.0011 (mean 3.8) | 0.0032 (mean 4.1) |
| H2, seed 0, as the game leaves the view | 0.0006 (mean 3.7) | 0.0148 (mean 4.3) | 0.0024 (mean 3.9) | 0.0105 (mean 4.2) |
| H2, seed 0, turned south | 0.0000 (mean 3.6) | 0.0206 (mean 5.1) | 0.0010 (mean 3.8) | 0.0249 (mean 4.8) |
| H2, seed 0, turned north | 0.0000 (mean 3.6) | 0.0000 (mean 4.1) | 0.0010 (mean 3.8) | 0.0029 (mean 4.1) |
| H2, seed 0, turned half round | 0.0000 (mean 3.6) | 0.0007 (mean 4.1) | 0.0011 (mean 3.9) | 0.0032 (mean 4.0) |

- H1, as the game leaves the view: Quest 0.0660 on both seeds, Desktop 0.0804 (seed 8) and 0.0802 (seed 2). The aim was 0.06 or more on both settings: met, with 0.0060 to spare on the Quest setting and about 0.020 on the Desktop setting. Two earlier runs on the same built files gave the Desktop setting 0.0807 and 0.0801: that setting's count moves by about 0.0006 from run to run; the Quest setting's gave 0.0660 each time.
- H1, turned half round: Quest 0.0000 before and after, Desktop 0.0207 and 0.0211 after (0.0207 before). The Quest picture is the same pixel for pixel before and after. What the Desktop setting counts there is its grain on a flat dark wall, as I read the picture; I did not measure that.
- H2 from the lying eye of 0.30 m, after: as left (east) Quest 0.0148, Desktop 0.0104 and 0.0105; turned south 0.0206, 0.0248 and 0.0249; turned north 0.0000, 0.0030 and 0.0029; turned half round (west) 0.0007 and 0.0032. All under the bar of 0.05. Before, the wall under the sill filled the view: 0.0006 and 0.0025 as left.
- What H2 sees now (picture 4, brightened four times): as left, between the two front wheels' walls, the east wall with D6 and the new pool, and the pallet stack to the right; turned south, the pallets, D1 with its lamp's light on the wall and the floor to the south wall, over the whole width; turned north, the tall crate's boards 2.5 m from the eye; turned half round, the two rear wheels' walls with the tail wall between them. The top of each view is the underside of the van's body, 0.2 m over the eye.
- The pale squares in H1's and H2's views are the game's stand-ins for things that make noise (STATED by the map's places for them: the pallet jack, the crate of bottles, the oil drum); not mine, not new.
- The second lamp is why H2's views count more than the opening alone would give: I did not measure the opening without the lamp.

## The dock from its measure point, before and after

MEASURED, software drawing, Quest setting, the still tool (1600 by 900, eye 11.2, 1.62, 9.2 aimed at 0, 1.5, 0, no game things; the share is counted over the whole picture, no hiding band) and my `out/work/things-count.mjs` for the calls (the frame the game counts). Before = 9e12cae with the records folded in my clone only (the tip of `rooms-b-25`, whose three rooms' files are the ones `build` 3ff8be3 has); after = the files that are sent. Both settings' rows of `npm run measure` are under "Measure rows".

| The dock from its measure point | Before | After |
|---|---|---|
| Mean of the picture, flashlight off (of 255) | 11.2 | 14.3 |
| Share of the picture over 16 of 255, flashlight off | 0.0353 | 0.1781 |
| Darkest pixel, flashlight off (of 255) | 5.0 | 5.0 |
| Mean of the picture, flashlight on | 13.9 | 17.0 |
| Share over 16, flashlight on | 0.1539 | 0.2843 |
| Draw calls in the picture (Quest setting) | 27 | 27 |
| Draw calls in the shadow map | 6 | 6 |
| Triangles in the frame the game counts | 24,812 | 24,888 |
| `dock.glb`, bytes | 319,624 | 322,892 |
| `dock_light.exr`, bytes | 770,785 | 841,064 |
| `dock_air.exr`, bytes | 19,046 | 19,889 |
| The three files together, bytes | 1,109,455 | 1,183,845 |
| Triangles in `dock.glb` | 3,664 | 3,702 |

- The mean rises by 3.1 of 255 and the share over 16 goes from 0.0353 to 0.1781 with the flashlight off: the second lamp's pool lies on the floor in front of D6, which is the right half of this view. The lamp itself is not in this view (it hangs to the right of the eye, behind the picture's edge); it is in H1's view (picture 4).
- No draw call more in the picture and none in the shadow map (27 and 6 before and after; the room's own are 4 and 1, as before). 76 triangles more in the counted frame; the file gained 38, all in the room's part `metal` (the second fitting and the van's change together). Why the frame counts twice that I did not look up (UNKNOWN; its count may hold the shadow map's triangles too).
- The lamp is baked: nothing of it is live, as the README says of every lamp.

## What it costs

MEASURED, software drawing, with the records folded in my clone only. Before = the files as `build` has them (9e12cae with the records folded in my clone only (the tip of `rooms-b-25`, whose three rooms' files are the ones `build` 3ff8be3 has)). After = the files that are sent.

| | Paintings before | Paintings after | Lobby before | Lobby after | Loading dock before | Loading dock after |
|---|---|---|---|---|---|---|
| the `.glb`, bytes | 204,996 | 308,372 | 510,296 | 522,680 | 319,624 | 322,892 |
| the `_light.exr`, bytes | 968,533 | 955,373 | 910,461 | 934,623 | 770,785 | 841,064 |
| the `_air.exr`, bytes | 43,471 | 43,471 | 43,802 | 43,819 | 19,046 | 19,889 |
| Triangles in the file | 2,320 | 3,522 | 5,884 | 6,028 | 3,664 | 3,702 |
| of them `plaster` | 1,068 | 2,270 | 4,188 | 4,332 | 230 | 230 |
| of them `metal` | 428 | 428 | no such part | no such part | 1,336 | 1,374 |
| of them `wood` | 766 | 766 | 1,554 | 1,554 | 2,076 | 2,076 |
| of them `floor` | 56 | 56 | 140 | 140 | 22 | 22 |
| of them `case` | 2 | 2 | 2 | 2 | no such part | no such part |
| Parts | 5 | 5 | 4 | 4 | 4 | 4 |
| Light sheet, texels a metre (STATED by the build's line `ROOM`) | 13.71 | 13.05 | 14.72 | 14.42 | 14.19 | 14.18 |
| Patches in the light sheet (STATED by the same line) | 342 | 386 | 391 | 393 | 172 | 193 |

| View, Quest setting | Before: calls, shadow calls, triangles | After: calls, shadow calls, triangles | Things drawn, things in the shadow pass (before, after) | Errors in the page |
|---|---|---|---|---|
| the Loading dock's measure point (eye 11.2, 1.62, 9.2) | 27, 6, 24,812 | 27, 6, 24,888 | 21 and 6, 21 and 6; the two lists of names are the same | none |
| Paintings' measure point (eye 59.5, 1.62, 39.5) | 63, 9, 111,878 | 63, 9, 114,570 | 54 and 9, 54 and 9; the two lists of names are the same | none |
| the middle partition front on from the south (eye 51.25, 1.62, 38.0) | 35, 7, 49,098 | 35, 7, 51,646 | 28 and 7, 28 and 7; the two lists of names are the same | none |
| the Lobby's measure point (eye 39.5, 1.62, 30.5) | 70, 16, 209,582 | 70, 16, 212,274 | 54 and 16, 54 and 16; the two lists of names are the same | none |
| the urn from the south-east (eye 32.4, 1.62, 34.2) | 71, 13, 186,633 | 71, 13, 186,921 | 58 and 13, 58 and 13; the two lists of names are the same | none |
| Storage's measure point, not my room (eye 12.5, 1.62, 0.6), on 8544d32 folded with the dock's files of before and of now | 41, 10, 49,648 | 42, 10, 51,060 | 31 and 10, 32 and 10; one name more after: `rooms / dock / dock_metal` | none |

- No draw call more and no shadow call more at any of the five views of my three rooms; the lists of things drawn are the same before and after. No part and no material more in any of the three rooms.
- One call more at Storage's measure point (a room of room builder C's): 41 to 42 on the Quest setting, the frame of two eyes 72 to 74; 57 to 58 on Desktop; shadow calls 10 and 10; triangles 49,648 to 51,060 (the dock's `metal` part, 1,374, and 38 more in the shadow pass). MEASURED twice: by `npm run measure` (against my run for `rooms-b-25`) and by the list of things drawn on 8544d32 folded with the dock's files of before and of now: the one name more is `rooms / dock / dock_metal`. The part's box in the `.glb`: x 1.2 to 6.4, up to 3.19 m before; x 1.2 to 11.85, up to 3.69 m now (MEASURED). It is behind the wall between the two rooms and is not seen.
- Triangles in the files: Paintings +1,202 (the fields' backs and sides and the slabs' faces cut round them, all in `plaster`), the Lobby +144 (the plinth's panels), the Loading dock +38, all in `metal` (the second lamp's fitting and the van's change together; I did not count them apart).
- Bytes of the three built files together: Paintings +90,216 (the `.glb` +103,376, the light sheet -13,160, the air +0); the Lobby +36,563 (+12,384, +24,162, +17); the Loading dock +74,390 (+3,268, +70,279, +843).
- The light sheets stay 512 texels a side. Paintings' has fewer texels a metre than before (13.05 for 13.71; it now holds 386 patches for 342, STATED by the build's line); the Lobby's 14.42 for 14.72.
- Build times (MEASURED, 512 texels, 64 samples): Paintings 141 s, the Lobby 46 s, the Loading dock 40 s (41 s and 41 s for the two tries before it).
- Software drawing: none of this says anything about the Quest 3 or the gaming PC.

## Brightness

MEASURED on stills of 1600 by 900, Quest setting, flashlight off, the stand-in drawn alone against the room (my `out/work/stand.sh`; luminance of 255). Before on 9e12cae with the records folded in my clone only (the tip of `rooms-b-25`, whose three rooms' files are the ones `build` 3ff8be3 has), after on the files that are sent.

At the Loading dock's point (eye 11.2, 1.62, 9.2, aimed at 7.6, 1.0, 4.9; the stand-in at 7.6, 4.9):

| Stand-in | Tree | Figure | Behind it | Mean difference | Differs by 2 or more | By 6 or more |
|---|---|---|---|---|---|---|
| Statue | before | 5.56 | 9.29 | 3.73 | 0.88 | 0.172 |
| Statue | after | 5.67 | 9.38 | 3.71 | 0.846 | 0.179 |
| Lamplighter | before | 10.09 | 8.24 | 2.46 | 0.513 | 0.049 |
| Lamplighter | after | 25.24 | 8.6 | 16.64 | 0.997 | 0.988 |
| Listener | before | 11.21 | 8.15 | 4.01 | 0.685 | 0.163 |
| Listener | after | 29.59 | 8.43 | 21.17 | 0.999 | 0.964 |

At Paintings' point (eye 59.5, 1.62, 39.5; the stand-in at 55, 36.5):

| Stand-in | Tree | Figure | Behind it | Mean difference | Differs by 2 or more | By 6 or more |
|---|---|---|---|---|---|---|
| Statue | before | 5.65 | 12.49 | 6.84 | 0.928 | 0.712 |
| Statue | after | 5.64 | 12.52 | 6.88 | 0.928 | 0.709 |
| Lamplighter | before | 17.76 | 11.48 | 6.86 | 0.834 | 0.517 |
| Lamplighter | after | 17.81 | 11.54 | 6.63 | 0.832 | 0.499 |
| Listener | before | 20.52 | 10.74 | 10.16 | 0.892 | 0.693 |
| Listener | after | 20.59 | 11.11 | 10 | 0.895 | 0.68 |

At the Lobby's point (eye 39.5, 1.62, 30.5; the stand-in at 34.5, 32.5):

| Stand-in | Tree | Figure | Behind it | Mean difference | Differs by 2 or more | By 6 or more |
|---|---|---|---|---|---|---|
| Statue | before | 5.56 | 12.22 | 6.67 | 0.953 | 0.689 |
| Statue | after | 5.56 | 12.22 | 6.67 | 0.953 | 0.689 |
| Lamplighter | before | 5.8 | 9.08 | 3.28 | 0.811 | 0.18 |
| Lamplighter | after | 5.8 | 9.08 | 3.28 | 0.811 | 0.18 |
| Listener | before | 5.79 | 8.03 | 2.24 | 0.682 | 0.014 |
| Listener | after | 5.79 | 8.03 | 2.24 | 0.682 | 0.014 |

- The Loading dock: the Lamplighter and the Listener stand out far more than before (differ by 6 or more: 0.049 to 0.988 and 0.163 to 0.964). The place (7.6, 4.9) lies in the second lamp's pool, and what takes its light from the room's air is lit there: the figures are pale shapes against a darker room (figure 25.24 and 29.59 of 255, behind them 8.6 and 8.43). The Statue is as before (5.56 to 5.67; by 6 or more 0.172 to 0.179). I tuned nothing; whether a figure this much lighter than the room is what is wanted is yours.
- Paintings: the three stand-ins are as before within 0.4 of 255 (the figure's mean, what is behind it and the mean difference); the shares move by 0.018 at most.
- The Lobby: every number is the same before and after.
- Whether a figure reads in a headset is Brandon's to judge; software drawing says nothing about it.

- Never fully black: the darkest pixel of the dark stills (flashlight off) is 4.9 of 255 before and 4.9 after (MEASURED over the 17 flashlight-off stills of each tree: the dock's eight, the Lobby's three, Paintings' six; the darkest is under the van, looking east). The darkest pixel of the game's own views from inside a hide is 0 of 255, before and after: the game's own black above and below the clear band, not the room.
- White marks: I looked for them on the four pictures that are sent (each at 480 wide, at full size part by part, and brightened four times) and counted the pixels over 200 of 255 in every flashlight-off still of both trees (MEASURED). What is new and pale: (1) the second night light's lit face, a flat white shape: 2,417 pixels over 200 in the still that looks at D6 from about 3.4 m (eye 9.0, 1.62, 3.2; 0 before), and in H1's view (picture 4); yours for the quality rounds. (2) Paintings: the window's far jamb beside the lantern is paler (87.6 to 108.1 of 255 as drawn; see "First"). (3) Paintings, flashlight on: a thin pale line over and under each frame on a partition, and at a slant a row of pale single pixels along the top of one frame (see "First"). (4) The dock, flashlight on, low: the north wall seen under the van between two crates, a pale upright shape (picture 3). Not new and not mine: the first night light's lit face; the game's pale stand-ins for the things that make noise; the lit door plates (green); the Lobby's front-door glass and Paintings' window, which go white when a picture is brightened four times; the grey box's pale blue door slab on the far wall behind the van (the roller door, as I take it). The stills that are not in the pictures I did not all look at part by part.

## The hides

Named so that the hand-play checker measures them again (and H1 and H2 the night builder and the VR builder, as you wrote). MEASURED, the game's own view from inside (live play, Quest setting, 960 by 540, flashlight off), before against after, pixel by pixel; the two captures of a hide were not taken at the same instant of the night (7 to 9 s in), so a few pixels may differ for that alone.

- **H2 (under the delivery van)**: the hide's own piece changed, below its sill only, by R266 a. Its outline and height are the map's; the way in is as it was. The view from inside changed in all four directions (88,135 pixels differ by 6 or more of 255 turned south; 23,601 as left).
- **H1 (the crate with a loose side)**: its own piece is not changed. The view from inside changed as the game leaves it: 39,872 pixels differ by 6 or more (the second lamp, its lit face and its pool). Turned half round it is the same pixel for pixel.
- **H19 (the curtained alcove, Paintings)**: its own piece is not changed. The view from inside looks at the partitions: 838 pixels differ by 6 or more, the largest difference 13 of 255. Its not-black count is as before (0.0000 by the band count; it is on record as failing since R208 and R210, not cured, no lamp for the gallery).
- **H20 (the confessional, Paintings)**: its own piece is not changed. 470 pixels differ by 6 or more, the largest 10; the count is as before (0.0002).
- **H21 (the cloakroom, the Lobby)**: its own piece is not changed in this bundle. The view as the game leaves it is the same within 4 of 255 (no pixel differs by 6 or more; 0.0665 before, 0.0666 after). From the same place with the still tool's wider lens (75 degrees) the new plinth stands in the right quarter of the picture (4,307 pixels differ by 6 or more, the largest 16): a player who turns to the right sees it.
- No other hide of the three rooms has a piece or a view changed that I know of. I measured no hide in a neighbouring room (Storage through D6, the corridor through D1): the second lamp's pool ends at the middle of the wall under D6, by the README.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 8544d32 with the records folded in my clone only | 5:06 PM | "DETERMINISM PASS", the five hashes b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d |
| `npm run smoke` | the same | 5:08 PM | "SMOKE PASS" |
| `npm run measure` | the same | 5:19 PM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 5:28 PM | "PASS" (both settings) |
| `npm run feed` | the same | 5:43 PM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip 680460c, the one sent (nothing folded) | 5:51 PM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 5:53 PM | "SMOKE PASS" |
| `npm run gate` | the same | 5:53 PM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1443 tracked files, none over 50 MB |
| `npm run measure -- --start --size 640x360` | the tip 680460c with the records folded in my clone only | 6:03 PM | "PASS" (both settings) |
| `node pipeline/rooms.mjs --check` | the clean tip 680460c (nothing folded) | 5:53 PM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the room's new record, R225) |

- The long checks (determinism, smoke, the two measures, feed) ran on 8544d32, 5:05 to 5:43 PM, with the records folded in my clone only (the Loading dock's, the Great Hall's, the Lobby's and Paintings' differ from `build`'s `data/rooms.json`). When they and two short measures after them had ended I fetched (5:50 PM): `build` had moved from 3ff8be3 to b094f0d. I merged it (680460c, the tip that is sent) and ran the short checks (determinism, smoke, gate) on that clean tip.
- What lies between 8544d32 and 680460c (MEASURED, `git diff --name-only 8544d32 680460c`, 7 files, all of xr-29): `src/xr/FIRST-WALK-IN-VR.md`, `src/xr/HOW-TO-PLAY-IN-VR.md`, `src/xr/hands.js`, `src/xr/index.js`, `src/xr/numbers.js`, `tools/xrhands.mjs`, `tools/xrhides.mjs`. No file of a room; `room.py` is the same blob (1d7874ce73cc8d67b911087d92f89771d7118463), so by R220 there is nothing to build again.
- What that means for the numbers, said plainly. The three game files are the headset's (the hands at rest in a hiding spot that lowers the rig); as I read the diff they run only in a headset's frame, add no thing and no part, and the page my checks draw does not reach them: my reading, STATED, not measured. I ran `npm run measure -- --start --size 640x360` once more on the tip itself with the records folded: it is in the table above, and four of the six checks are MEASURED on the tip. `npm run measure` and `npm run feed` are MEASURED on 8544d32 only, as your word of 2:23 PM allows ("my chain checks the merged tree").
- The feed's own record (`out/feed.json`) of the run on 8544d32 I overwrote by mistake at 5:48 PM with the committed one; the check's printed lines were kept (the last is "FEED PASS") and the table under "Feed" is read from them.
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the new records of Paintings, the Lobby and the Loading dock; that file is not in the bundle and was put back before the short checks and the cut.
- Which tree each still and number was taken on. Before: 9e12cae with the records folded in my clone only, 4:09 to 4:31 PM. After, the stills, the views from inside the hides, the line counts and the draw-call counts: 4:37 to 4:59 PM on 9e12cae with the three rooms' built files in place and not yet committed, the records folded in my clone only; those files are byte for byte the ones committed in 6c60f6e, 7c17f9c and bea328b (sha256 of each `.glb` read before the run and checked again by the fill of this mail). After, the standcheck numbers: 5:00 to 5:05 PM on bea328b folded. The merge of `build` 3ff8be3 that followed changes none of the game's files against 9e12cae (it brings records, mail copies, pictures and three tools of the hand-play checker; MEASURED with `git diff --name-only 9e12cae 3ff8be3`). The second merge, of `build` b094f0d, brings seven files of the headset's hands (see the notes above).
- The H1 tries: the first (the lamp at the door's placing, 3.0 m) and the second (3.5 m) were built and measured on 9e12cae folded, 4:31 to 4:37 PM; the files of the first are not in the bundle.
- After the long checks, 5:43 PM, on 8544d32 folded: the list of things drawn from Storage's measure point with the dock's files of before and of now, and one still of Paintings from its measure point with the room's file as it was, built by the present `room.py` at 8:36 AM in a scratch folder (for the pale jamb). All put back after (the `.glb` hashes read again).
- The Film setting is not changed: the five hashes are the same on each tree where determinism ran.
- R220: `room.py` is the blob 1d7874ce73cc8d67b911087d92f89771d7118463, the same as for `rooms-b-25`; no room had to be built again for it. Paintings, built here, is now what that `room.py` makes: the standing difference ends with this bundle. Every room of mine on my branch is now what the present `room.py` makes of its file (STATED from my log of the builds; not built again here to prove it).

## Measure rows

MEASURED, `npm run measure`, two trees: after = 8544d32 folded (with the records folded in my clone only; the tip that is sent is one merge of `build` further, see "Checks"); before = b31d83c folded, my last measure (3:31 PM, for `rooms-b-25`). Between the two trees lie Paintings', the Lobby's and the Loading dock's files (this bundle) and two merges of `build`: c1d46ec (night-24, play-35, check-54) and 3ff8be3 (check-56, rec145 and `rooms-b-25`, which my branch held already). The rows of `dock`, `paintings`, `lobby` and `start` are in the table.

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `dock`, quest, before | 27 | 6 | 24,812 | 48 | 39,414 | 32 | 49 | 219.8 | 13.7 |
| `dock`, quest, after | 27 | 6 | 24,888 | 48 | 39,528 | 32 | 49 | 219.8 | 13.8 |
| `dock`, desktop, before | 43 | 6 | 24,828 | (one eye) | (one eye) | 36 | 66 | 411.3 | 38.0 |
| `dock`, desktop, after | 43 | 6 | 24,904 | (one eye) | (one eye) | 36 | 66 | 411.3 | 38.2 |
| `paintings`, quest, before | 63 | 9 | 111,878 | 117 | 177,774 | 38 | 53 | 235.9 | 13.7 |
| `paintings`, quest, after | 63 | 9 | 114,570 | 117 | 181,812 | 38 | 53 | 235.9 | 13.8 |
| `paintings`, desktop, before | 79 | 9 | 179,894 | (one eye) | (one eye) | 42 | 70 | 427.4 | 38.0 |
| `paintings`, desktop, after | 79 | 9 | 182,586 | (one eye) | (one eye) | 42 | 70 | 427.4 | 38.2 |
| `lobby`, quest, before | 70 | 16 | 209,582 | 124 | 316,099 | 43 | 53 | 235.9 | 13.7 |
| `lobby`, quest, after | 70 | 16 | 212,274 | 124 | 320,137 | 43 | 53 | 235.9 | 13.8 |
| `lobby`, desktop, before | 86 | 16 | 481,600 | (one eye) | (one eye) | 47 | 70 | 427.4 | 38.0 |
| `lobby`, desktop, after | 86 | 16 | 484,292 | (one eye) | (one eye) | 47 | 70 | 427.4 | 38.2 |
| `start`, quest, before | 57 | 14 | 244,364 | 100 | 372,833 | 39 | 53 | 235.9 | 13.7 |
| `start`, quest, after | 57 | 14 | 244,652 | 100 | 373,265 | 39 | 53 | 235.9 | 13.8 |
| `start`, desktop, before | 73 | 14 | 720,382 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.0 |
| `start`, desktop, after | 73 | 14 | 720,670 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.2 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-25`: storage desktop (calls 57 to 58, shadow 10 to 10); storage quest (calls 41 to 42, shadow 10 to 10, frame 72 to 74). That one call is the dock's `metal` part, drawn behind the wall and not seen (see "What it costs"); triangles of the `storage` row on the Quest setting 49,648 to 51,060.
- Fields that differ in any row between the two measures: calls (2 rows), frameCalls (1 rows), frameTriangles (19 rows), shadowTriangles (38 rows), triangles (38 rows), trianglesWhole (46 rows), vertexMB (46 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: dock desktop, hall-air desktop, rest desktop, storage desktop, dock quest, hall-air quest, rest quest, storage quest. The `dock` rows there: quest 26 calls, 6 shadow; desktop 42 calls, 6 shadow.
- The heaviest frames of two eyes: `court-west` 168, `court-nw` 146, `line-court` 132, `line-galleries` 125 (of 200).

## Feed

MEASURED, the lines of `npm run feed` on 8544d32 folded, mean and share of the picture over 16 of 255 (the check asks for half and passes). Before = my run for `rooms-b-25` on b31d83c folded.

| Camera | Before: mean, share | After: mean, share |
|---|---|---|
| 1 Lobby | 74.3, 99.5 | 74.3, 99.5 |
| 2 Great Hall | 35, 89.3 | 35, 89.3 |
| 3 Armour hall | 75, 96.7 | 75, 96.7 |
| 4 Sculpture court | 48.7, 95.2 | 48.7, 95.2 |
| 5 Antiquities | 47.4, 91.9 | 47.4, 91.9 |
| 6 Paintings | 47.2, 94.2 | 47, 94.3 |
| 7 Service corridor | 63, 99.7 | 63, 99.7 |
| 8 Storage | 68.8, 99.8 | 68.8, 99.8 |
| 9 Loading dock | 48.2, 97.7 | 51.8, 96.7 |

- Camera 1, 6, 9 looks into Paintings, the Lobby or the Loading dock (name STATED by the feed's record).
- Cameras whose two numbers are not the same in both runs: 6 Paintings, 9 Loading dock.
- Between the two runs lie: the three rooms' files of this bundle and two merges of `build`: c1d46ec (night-24, play-35, check-54) and 3ff8be3 (check-56, rec145, `rooms-b-25`, which my tree held already); the files that differ are listed by `git diff --name-only b31d83c 8544d32` (MEASURED: 66 files). The feed's own record of this run I overwrote by mistake at 5:48 PM; the table is read from the lines the check printed, which I kept.

## The pictures (four; each looked at 480 wide, full size part by part, and brightened four times)

All four: JPG, quality 88, 1600 wide; software drawing; the still tool's views are 1600 by 900, Quest setting, 75 degree lens, no game things; the views from inside a hide are the game's own (live play, 960 by 540). Before = the files `build` has (9e12cae folded); after = the files that are sent (see "Checks" for the trees).

1. `rooms-b-26-1-paintings-partitions.jpg` (ten views, before left, after right): the middle partition front on from the south with the flashlight on and, flashlight off, brightened four times; along it from 1.4 m; the west partition from the east; Paintings' measure point brightened four times.
   - At 480 wide: before and after look alike; the partitions read as plain slabs with frames on them.
   - At full size: after, a thin pale line runs over and under each frame, where the field's rim catches the flashlight; along the middle partition at a slant the line over the far frame is a row of pale single pixels, and the near frame's lower rail has a pale line under it. The sunk fields cannot be told from 3 m: a frame looks as it did when it stood on the slab.
   - Brightened four times: the slab's face is even; between the frames it differs from before by under 1 of 255 (13.53 to 13.75, MEASURED on a patch). In the last row the window's far jamb at the left edge is white in both; as drawn it is 87.6 before and 108.1 after (see "First").
   - What is wrong: the pale lines; the pale pixel row; the fields do not read; the pictures have no painting in them, only frames (as before).
2. `rooms-b-26-2-lobby-urn.jpg` (ten views): the urn from the south-east at 2.9 m, flashlight on and, off, brightened four times; the plinth from 1.5 m; the Lobby's measure point; the game's own view from inside H21 brightened four times.
   - At 480 wide: the pedestal is taller and wider than before and the urn smaller; it reads as a pale drum on the settee.
   - At full size: twelve flats, each with one sunk panel drawn as a hairline rectangle; no foot and no cap that one could name, only the plain bands under and over the panels. In the close view the urn above is dark, because the flashlight is aimed at the plinth.
   - Brightened four times: in the dark the panels cannot be made out; the plinth is a plain column a little lighter than the wall behind it. From H21 the two pictures are alike; the plinth is behind the cloakroom's end board at the right.
   - What is wrong: it reads as a drum, not as a plinth with a foot and a cap; the urn is squat; in the flashlight the plinth's middle is close to white (as the old pedestal was).
3. `rooms-b-26-3-dock-van-and-light.jpg` (ten views): the van from the south with the eye 0.4 m up, flashlight on, before and after, and, off, brightened four times; after only: the van from a standing eye and its nose from 0.5 m up; the dock's measure point with the flashlight off, as drawn and brightened four times, before and after.
   - At 480 wide: after, a low slot is open under the van between the wheels and the floor's east half is lighter.
   - At full size: through the slot one sees the crates behind the van and, between two of them, the north wall, which the flashlight makes a pale upright shape: it reads as a white box standing under the van. The walls behind the wheels show as short posts under the sill. From the nose the body stands on its two corner blocks like a table on two legs. The white shape at the upper left of the nose view is the first lamp's lit face.
   - Brightened four times: the slot shows two pale patches of the wall behind; from the measure point the new pool covers the floor's right half, and the lamp itself is outside this view, to the right.
   - What is wrong: the van reads as a box on blocks, more so than before; the pale shape under it; the wheels are 16-sided discs.
4. `rooms-b-26-4-dock-from-H1-and-H2.jpg` (sixteen views): the game's own view from inside H1, as the game leaves it, before and after, as drawn and brightened four times; from inside H2 (the eye 0.30 m up): before, the four directions brightened four times; after, the four directions as drawn (small) and brightened four times (large).
   - At 480 wide: H1 after has a tall white shape at the left of the middle, the new lamp, and a lit floor; H2's views are close to black as drawn.
   - At full size: H1: the new lamp's lit face is a flat white slanted bar with a pale wedge of lit wall under it, and the door's frame under it is lit; the first lamp's face is the smaller white shape to the right. Two pale cubes on the floor are the game's stand-ins for things that make noise. H2 as drawn: only the pool at D6 and D1's lit wall can be made out.
   - Brightened four times: H2 sees out in all four directions under the sill; the walls behind the wheels are rounded dark shapes at the sides; the upper part of each view is the underside of the van. Turned north the tall crate's boards fill the view.
   - What is wrong: the two flat white lamp faces in H1's view; H2's view as drawn is nearly black (0.0148 as left on the Quest setting); the pale cube at the right when turned south (the game's, the oil drum's stand-in) is the brightest thing H2 sees.

## Decisions I took

- The second lamp's place: 0.5 m higher than a night light named by the door would hang (3.5 m for 3.0 m), because at the door's placing H1 came to 0.0564 on the Quest setting, under your 0.06. "By the lamp's strength or place as your builder allows": the builder lets a room's file set the place and not the strength, so I moved the place. Two builds; a third, at 4.0 m, I did not make. The plainest reading of "over D6" I took: on D6's wall, over the door's middle.
- The README's sentence: written as you worded it, in the place where the old sentence "One a room" stood, under Lamps; the paragraph's lines wrapped again (four lines for three) and "choose" given a capital. Nothing else in that file.
- The van: opened between the wheels on both long sides, not on one. Your word was "open below its sill between the wheels"; I took it for both sides, since H2's view turns all round.
- The van's walls behind the wheels and under the tail stay, so that the body does not stand on stilts and the wheels have something behind them. They are below the sill and inside the outline.
- H2's count is under 0.05 in every direction and I did nothing more for it: no third lamp, no colour, nothing in the check (your words of 2:56 and 3:27 PM).
- Paintings: the field is 3 cm larger than its frame all round and 4 cm deep, so that the frame's front lies in the outline's plane (the frames are as they were). I did not make the frames thinner or the fields deeper to make them read.
- The Lobby: twelve flats with their corners on the map's circle (nothing prouder than the circle), one sunk panel a flat, 1.5 cm deep, so that no place lies more than 3 cm inside. The urn made lower (0.65 m for 0.80 m) to stay inside the map's 2.4 m; I did not make it narrower.
- The lines were cast with one seed of my tool; the not-black counts on two seeds, as you asked (16 and 0 for H2, 8 and 2 for H1).
- The stills that are not in the four pictures I did not all look at part by part; the counts over 200 of 255 were taken on all of them.
- A better standing place for the Great Hall's measure point (your mail of 4:11 PM, in words only). By the map alone, not drawn and not measured: every corner of the hall has a tall piece within 2 m of an eye that stands in it (the two dioramas' closed ends in the north corners, the hollow tree in the south-west, the globe in the south-east). The nearest I see: on the west wall just south of the stags' box, about (17.8, 1.62, 15.6), aimed as now at (43, 2, 30). From there the box covers the left 3 degrees of the 75 where it now covers the left 37 (computed from the map's outlines); the first stone pier then stands 2.4 m off and covers about 23 degrees left of the middle (now 17 degrees right of it, 3.6 m off). Whether its rows stay under is UNKNOWN.

## Open items

- H2 (under the van) is under the not-black bar of 0.05 from the lying eye in every direction, on both settings (see "H1 and H2"); R266 stays open with you.
- H1 turned half round is as before: Quest 0.0000, Desktop 0.0207 and 0.0211. The second lamp reaches none of that view.
- The two lamps' lit faces are flat white shapes in H1's view; the new one is the larger (your word: for the quality rounds).
- The Lamplighter and the Listener at the dock's standcheck place now stand in the new pool and are much lighter than the room behind them (see "Brightness"); whether that is wanted is yours.
- Storage's measure row draws one call more (the dock's `metal` part, behind the wall, not seen): 42 calls on the Quest setting, 74 on the frame of two eyes, "under". For room builder C and the Play settings builder to know.
- Paintings: the window's far jamb is paler than it was (87.6 to 108.1 of 255); it is not the present `room.py` (MEASURED); it comes with my change of the room's file, the partitions' shapes or the light sheet's new packing, which of the two UNKNOWN.
- Paintings: pale lines over and under the frames on the partitions in the flashlight, a row of pale single pixels at a slant; the fields do not read as sunk. The frames hold no paintings.
- Paintings: H19 is on record as failing the not-black count (R208, R210); not cured here, no lamp for the gallery.
- The Lobby: the plinth reads as a plain drum; its panels are hairlines; the urn is squat. 258 lines pass nearer the outline than 3 cm (the deepest 10.9 mm), between the circle and the flats.
- The cloakroom rail (`coats`): 1,357 lines more than 3 cm inside, taken as met in the rough pass (R255, 4:11 PM).
- The van reads as a box on blocks; from low one sees through under it to the north wall, a pale upright shape in the flashlight; its wheels are 16-sided.
- The Great Hall, from `rooms-b-25`: the keeper's door reads as a recess, not yet as a door; from H16 the figures stand out less with the boxes closed; the measure point is half covered by the stags' closed end (a place read from the map is named in words under "Decisions"); the dioramas have no painted back, no light of their own and stand-in animals.
- From your mail of 2:23 PM, for the quality rounds: the Restrooms' stalls read as a dark slab (slopes kept at 1 in 7); the limit of 0.40 m for a leaning head stands until R262 is answered.
- Carried, unchanged: the desk's lit panel in the Security office (R253, until the monitors' turn); the first lamp's place in the dock (R254); the lockers' doors read weakly and show stripes in the flashlight; the office's light sheet is coarser than it was; the crates' rails are thin; `place()` leaves 6 cm between faces; thin faces may stand in other rooms; the relief's pale edges in Antiquities (R237, mine for the quality rounds); the colossus's 218 lines (R238, taken as they are); R235 and R239 are the Play settings builder's; the Great Hall's one call more at `hall-air` and the triangle counts for the headset's speed test; the knight reads poorly; the niches' dark pillars; the settee's arm stub; the bull does not read; R226's rows held.
- The fold of the three new records into `data/rooms.json` is the Play settings builder's (R225); until it is made the three rooms draw on `build` as before.

## Requests

- No new REQUEST. R263 and R266 stay open with you until `rooms-b-26` is measured on `build` (your word of 3:27 PM).
- Standing, not new: the Play settings builder folds the three new records into `data/rooms.json` (R225); until then `node pipeline/rooms.mjs --check` says the file is not up to date and the three rooms draw on `build` as before.
- Standing, not new: the hides named under "The hides" are measured again by the hand-play checker (and H1 and H2 by the night builder and the VR builder, as you wrote).

## Next

The rough pieces at the faults, by R191: the Armour hall's motion sensor (J6), the case that stands open in Antiquities (J7), the Loading dock's roller door alarm (J5: hoist button, siren, beacon). I do not wait between rooms.
