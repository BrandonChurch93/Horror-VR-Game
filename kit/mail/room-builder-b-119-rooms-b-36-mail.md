# rooms-b-36 — Antiquities: five of the seven pieces as the room's own (the two table cases, the mummy's case, the tomb's north wall with a false door, the tomb's roof slab), inside the map's outline and height; the tomb's two south walls stay the shared builder's, as you ruled (HIGH: one room)

From Room builder B, 3:36 PM MT, Dec 14. Your mail 208: the seven pieces of Antiquities "each as my own piece inside the map's outline and height"; your mail 238 (12:37 PM): "Go on with Antiquities (36)." and "No wait."; your mail 242 (1:23 PM): "tomb2 and tomb3 stay not taken in the rough pass, and the chamber's night light stays where it hangs. Send 36 with five of the seven."; and your word of Dec 13, 10:12 AM: "no new part and no new material". This is the third build of the room for this bundle; the first two each had a white mark of mine and were not sent (told under "First" and "The three tries"). The room is rough (4 of 10 at most) and is not called finished. `look.bake.level` is 3.0 as before; no flat fill; no lamp was added, moved or changed; nothing was tuned. I judge no fault.

## First: what you should know before you look

1. **One pale pixel is in the bundle that is sent, and it is not cured.** In one view of the ten the stills were taken from (the tomb chamber from the south-west, eye 52.5, 1.62, 24.0; its two stills, flashlight off and on, alike), one pixel at x 176, y 474 of 1600 by 900 reads 71.9 of 255 where it read 12.9 before (MEASURED). It is not on a piece of this bundle: it is the end of a moulding of the shared builder on the north wall, 10.8 m from the eye, seen edge on, and it takes its light from a night light's fitting 22.2 texels off in the light sheet (MEASURED; told under "The three tries", point 4). Picture 3 shows it, enlarged. It came with the third layout of the sheet. Three tries are used (the brief's count), so it is an open item and not a fourth build; the cure I can see is not in a room's file (two REQUESTs under "Your ruling").
2. **Two builds before this one had white marks of mine and were not sent**: a white line on a case's rail (first build; you had the picture at 1:20 PM), then two pale dashes on the tomb's north face (second build). Both are gone in the build that is sent (MEASURED on the same views). Picture 3 shows all three marks.
3. **White marks on the new pieces: none at 250 or more of 255 in any still (MEASURED).** But what lies in the cases is pale in the flashlight's beam: the stone tablet in `case_q2` is a flat blank square of 229 of 255 from 2.65 m (4,738 pixels at 200 or more where there were none) and 236.7 from 1.7 m; the jars reach 236.4 from 1.6 m. With the flashlight off the tablet is a blotchy pale square (mean 25.7 of 255 where the glass read 12.1 before). The pixels at 250 or more that there are, are the lens of the night light on the west wall at (43.31, 4.4, 21.5), before and after alike: 185 and 178 pixels at the measure point (x 1448 to 1471, y 138 to 161), 37 and 36 in the view of `case_q1` (x 1113 to 1124, y 8 to 20). I changed no light.
4. **Never fully black:** no still and no view from inside a hide has a fully black pixel in the room, before or after, on the Quest setting; the views from inside the hides have none on the desktop setting either (the middle of the clear band; MEASURED). The darkest pixel of the stills is 5.0 of 255.
5. **The views from inside H17 (the upright sarcophagus) and H18 (the gilded shrine) change.** Named here so that the hand-play checker measures them again (your word of Dec 13, 7:13 AM). By my count every view falls a little, by 1.05 in 100 at most. **One view was under the bar of 5 before this bundle and is further under it now: H17 turned 40 degrees to the right, desktop setting, 3.25 to 2.66** (Quest 7.37 to 6.51). I made up for none of it: no lamp, no surface. I judge no fault.
6. What lies in the cases are stand-ins in the wall's plaster: the jars read as skittles, the small figures as pegs, the wrapped figure as a bolster, the tablet as a blank card. The false door on the tomb's north wall is shallow and reads as thin lines.
7. Not of this bundle, before and after alike, but in the tables with a bold NO: by the tool's line the Statue is not made out from inside H17 at 3 m, 40 degrees to the right, and not at 5 m in the room, on both settings. The answers are the same 96 before and after; none is lost, none won.
8. `node pipeline/rooms.mjs --check` ends with exit 1 on this tree (known, your mail 230: Antiquities' new record is not folded; the fold is not mine).
9. Rough, 4 of 10 at most; not called finished. Software drawing: nothing here says anything about the Quest 3 or the gaming PC.
10. Two things in the checks that are not the room's: against my measure for `rooms-b-35` every one of the 46 measure rows rose in calls; at `antiq` and at `start` I measured `build` dab7e99 by itself and it gives the same calls as my tip, so there the rise is `build`'s game ("Measure rows"). And `build` moved to e9e1af7 after my long checks; it is merged and the short checks ran again ("Checks").
11. **The feed's picture of the Loading dock (camera 9) is brighter than in my last run: mean 55.6 to 72.8 of 255, share over 16 from 95.4 to 99.4 (MEASURED; "FEED PASS" both times).** The dock is my room, and this bundle does not touch it. Whose the change is: UNKNOWN. I looked at the picture of this run: the floor is lit over most of the room, and a hanging lamp's shade shows dark against the pale rectangle on the far wall; I have no picture of the last run to set beside it. Between the two runs lie, for the dock: its record line of `rooms-b-34b`, folded in my clone for the first time in a feed run, and what `build` took (the dome of the roller door's alarm, R292, among it, STATED by the commit line 8023dc8). Open item 14.

## What is in the bundle

- `rooms-b-36.bundle`, 1,186,986 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` d293057.
- `build` in my clone at the cut: e9e1af7 (fetched at 3:36 PM MT). The bundle needs 71f44c5, dab7e99 and e9e1af7 (STATED by `git bundle verify`).
- 3 commits, each with the trailer once (MEASURED, counted in each message):
  - 5dfd7e9 "Antiquities, rough: the three table cases, the tomb's north wall and its roof slab as the room's own pieces (five of the seven; tomb2 and tomb3 not taken, the chamber's night light stays where it hangs)": Antiquities: `antiq.py`, the record `data/rooms/antiq.json` and the three built files.
  - 9e32bf7 "Merge build dab7e99 into team/rooms-b (rooms-b-34b, check-87, check-88, rooms-c-28b, night-37, creatures-07, records rec164 to rec166)": the merge of `build` dab7e99; the long checks ran on this one.
  - d293057 "Merge build e9e1af7 into team/rooms-b (check-89, creatures-08, records rec167)": the merge of `build` e9e1af7 (check-89, creatures-08, the records rec167); the short checks ran on this one; it is the tip.
- `git diff --name-only origin/build team/rooms-b` names 5 files: `data/rooms/antiq.json`, `pipeline/blender/rooms/antiq.py`, `public/rooms/antiq.glb`, `public/rooms/antiq_air.exr`, `public/rooms/antiq_light.exr` (MEASURED).
- `rooms-b-35` and `rooms-b-34b` are on `build` e9e1af7 by their files (MEASURED: the diff names Antiquities' five files and no other).
- The room's five files: `pipeline/blender/rooms/antiq.py` (blob 9049304bd6e210d79bb6e26f309d891b0afbd825), the record `data/rooms/antiq.json`, `public/rooms/antiq.glb`, `antiq_light.exr`, `antiq_air.exr`.
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `data/materials.json`, `data/sight.u8`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- `room.py` on the tip: blob 4c66a765a8336ea855109b219a65c461d2619d22 (MEASURED); see "The builder and my other rooms".

## What was built

Your mail 208 names seven pieces of Antiquities. **Five are now pieces the room's file shapes itself** (`OWN_FURNITURE`), each inside the map's outline and height of the piece: the two table cases `case_q1` and `case_q2`, the mummy's case `case_q3`, the tomb chamber's north wall `tomb0` and its roof slab `tomb_roof`. **Two stay the shared builder's plain solids: `tomb2` and `tomb3`**, the chamber's two south walls, as you ruled at 1:23 PM (mail 242); why they could not be taken is under "Your ruling of 1:23 PM".

The map has them as `case_q1` "Table case" (x 45.5 to 48.5, z 15.6 to 16.5) and `case_q2` "Table case" (x 45.5 to 48.5, z 18.2 to 19.1), each 3.0 by 0.9 m and 1.0 m high; `case_q3` "Mummy in a case" (x 45.6 to 48.2, z 26.0 to 27.0), 2.6 by 1.0 m and 1.0 m high; `tomb0` "Tomb chamber wall" (x 53.6 to 58.6, z 16.0 to 16.3, 2.6 m high); `tomb_roof` "Tomb chamber roof slab" (x 53.6 to 58.6, z 16.0 to 20.8, at 2.6 m).

Before, the shared builder made each case as an oak block to 0.40 m with a glass box on it to 1.0 m (in `case_q3` my wrapped figure lay under that glass), the north wall as a plain box and the roof as a plain slab from 2.6 to 2.88 m. Now (sizes STATED by `pipeline/blender/rooms/antiq.py`):

- **Each of the three cases** (`case(R, f, show)`): a foot 8 cm high, set back 4 cm all round; on it the body, to the outline, up to the deck at 0.40 m (the height where the shared builder's block ended). On the deck a frame of oak: four corner posts and one post at the middle of each long side, 3.5 cm square; a rail 3 cm high round the deck and round the top; a bar across the top and the deck at the middle. So each case has two bays. The glass: four standing panes and a lid, through the middle of the posts and rails, from the deck to 1.5 cm under the top. It is the room's part `case`, as the cases' glass was.
- **In `case_q1`**: in the west bay four jars 0.40 m high, each with a lid shaped as a head; in the east bay a bowl 30 cm across, a tall jar 0.44 m high and a round pot 0.24 m high.
- **In `case_q2`**: in the west bay five small standing figures 0.35 m high in a row on an oak step 5 cm high; in the east bay a stone tablet 0.44 m wide, 0.42 m high and 5 cm thick, leaning back 18 degrees on an oak rest and facing south, and two small bowls 18 cm across.
- **In `case_q3`**: the wrapped figure, 1.76 m long, lying on the deck with its head to the east, as it was.
- Jars, pots, bowls, figures, tablet and the wrapped figure are stand-ins in the room's `plaster` (the wall's plaster: the room has no stone or clay of its own); frame, step and rest are the room's `wood`.
- **The north wall `tomb0`**: closed to its outline. In its north face, about the wall's middle and away from its ends, a false door: three steps sunk 3, 6 and 10 cm into the 30 cm wall: an outer frame 1.60 m wide from 0.20 to 2.20 m, in it an inner frame 1.00 m wide from 0.20 to 1.80 m, in it a niche 0.44 m wide from 0.20 to 1.50 m, all on a sill 0.20 m high. Its south face (inside the chamber) is plain and whole.
- **The roof slab `tomb_roof`**: in the box the game and the shared builder have it in, from the map's 2.6 m up to 2.88 m: a lower course 12 cm high, set back 5 cm all round, and over it a cap 16 cm high out to the outline. Its underside at 2.6 m is flat.
- The record names them in `own`: `table_cases`, `mummy_case`, `tomb_false_door` and `tomb_roof` (`rough`), `jars_pots_figures_and_tablet_in_the_cases` (`stand-in`).
- The file stops the build if a corner of any of it leaves the piece's outline or height.

Nothing else of the room is changed in the file: the same other furniture, the same three night lights at the same places (MEASURED: the record's `lamps` are the same before and after), the same mouldings, the same parts (`case`, `floor`, `metal`, `plaster`, `wood`). The light sheet is laid out anew by the builder, so texels of other pieces differ by a little.

**How the new pieces lie in the light sheet** (the cure of the two white marks, see "The three tries"; STATED by the file). The five new pieces put their flat faces into a lot, and `put()` lays each lot out as one patch for each surface (`<piece>_flat`):
- A run of faces narrower than 0.2 m in a plane (a post or a rail is 3.5 or 3 cm wide: a third of a texel) is laid 0.2 m wide: two texels at ten texels a metre. A narrow face is laid no longer than 0.6 m along its length. Only the layout in the sheet is widened; the shape in the room is not.
- The planes of a lot lie in rows, 0.2 m apart and 0.5 m in from the patch's two sides, between two large plain faces of the same piece (each 0.25 m high or more) that lie along the patch's foot and head, drawn out to its whole width. So what lies beside a narrow face in the sheet is the piece's own light.
- The file stops the build if a lot has no two such faces.
- The jars, pots, bowls, figures and the wrapped figure are turned shapes made by the shared builder's `lathe`, which lays each out as its own patch; they are not in a lot (see the open items and question (b)).
- My older pieces of the room (the head, the bull, the jackals, the relief wall, the wall cases, the sarcophagus, the shrine, the three tomb walls, the stand, the table) are made by the same lines as before and laid out as before; nothing of them is widened.
- The sheet is 512 texels a side as before. Texels a metre for the whole room (MEASURED, the builder's `BAKE` line): 10.84 before (my rebuild of 11:42 AM for `rooms-b-34b`), 10.45 now: the new faces take room in the sheet, so every piece of the room has a little fewer texels.

Rough, 4 of 10 at most; not called finished.

## The three tries (two builds not sent)

All three builds were made on 71f44c5 with `room.py` 4c66a765, 512 texels, 64 samples, one `BAKE` line each, exit 0 (MEASURED). The shape of the five pieces is the same in all three (the `.glb` is 570,080 bytes each time); what differs is where their faces lie in the light sheet. No lamp, no surface and no shared file was changed between them.

| Build | When (MT) | `antiq.py` blob | `.glb` sha256, bytes of `.glb` / light / air | Texels a metre | What went wrong |
|---|---|---|---|---|---|
| First, **not sent** | 12:41 PM to 12:42 PM (75 s) | bf90db68 | b88dfccbf7d782e3, 570,080 / 973,470 / 64,627 | 10.45 | a white line on the top rail of `case_q2`, flashlight off |
| Second, **not sent** | 1:16 PM to 1:18 PM (74 s) | 9eec5006 | df17a73a3b54e055, 570,080 / 1,003,457 / 64,628 | 10.17 | the rail cured; two pale dashes on the tomb's north face |
| Third, **sent** | 1:59 PM to 2:00 PM (75 s) | 9049304b | 84f5a53a0edd36a1, 570,080 / 986,899 / 64,627 | 10.45 | neither of those marks; **one pale pixel** in one still (point 4) |

1. **First build: a white line, mine.** With the flashlight off the top rail of the table case `case_q2`, seen from the south at 2.65 m, was a pale lavender line: 365 pixels at 200 or more of 255 (x 432 to 508, y 378 to 411 of 1600 by 900), the brightest 240.1, where the picture's brightest was 98.2 before (MEASURED). Cause (MEASURED in the light sheet with my `out/work/r36/sheetmax.py`): a post or a rail is 3.5 or 3 cm wide, a third of a texel; a face that holds no texel's middle gets no texel of its own from the builder and is filled from what lies nearest in the sheet. That was the inside of a night light's fitting, four texels away in the sheet and 11.8 m away in the room. 13 triangles of oak read more than 3.0 there, the brightest 39.81 (before: none, 0.05). You had my note 2 with the picture at 1:20 PM.
2. **Second build: two pale dashes, mine.** I laid every narrow face 0.2 m wide in the sheet, each plane a patch of its own. The rail was cured (the same still: the brightest 100.2, no pixel at 200 or more). But on the tomb's north face two dashes of four pixels each stood out, flashlight off and on: at x 805 to 808, y 370 and x 826 to 829, y 369 of 1600 by 900, luminance 58.7 to 73.7 where the picture's brightest was 22.0 before and in the first build (MEASURED: they are the only pixels of that still that differ by 6 or more from the first build's). They lie on the false door's inner frame at its top: a face 3 cm deep, seen nearly edge on, less than a pixel high in the picture. The sheet under that face itself read 0.000 (MEASURED, `out/work/r36/sheetedge.py`); its patch lay one to three texels from a night light's fitting (values to 81.8). A still drawn from the same place with a field of 8 degrees, flashlight off, shows no pale pixel there (the brightest 15.2). **My reading, not proven:** a face that is narrower than a pixel of the picture is read by the game beside itself in the sheet, and what lay beside it was the fitting. Point 4 measures it on the third build.
3. **Third build, the one sent.** The new pieces' flat faces lie together, one patch a piece and surface, between two large faces of the same piece (told under "What was built"). MEASURED on it:
   - the tomb's north face, flashlight off and on: **not one pixel differs from the first build's stills** (the largest difference 0 of 255), so the dashes are gone (13.5 at their place) and the picture's brightest with the flashlight off is 22.0, as before;
   - `case_q2`, flashlight off: the brightest 105.1, no pixel at 200 or more (before 98.2);
   - in the sheet (`sheetmax.py`): oak the brightest 0.06, plaster 0.10, also when each texel stands for the brightest of itself and its eight neighbours (0.06 and 0.10); no triangle of either over 3.0. The 30 triangles of `metal` over 3.0 are the three night lights' fittings, 30 before;
   - how far the nearest texel over 3.0 lies from each new piece in the sheet (my `out/work/r36/sheethot.py`; first, second, third build): the cases' oak 0.0, 2.0, **74.0** texels; the north wall `tomb0` 16.0, 2.0, **12.0**.
4. **Third build: one pale pixel, in one view of the ten the sixteen stills were taken from. Not cured.** In the still of the tomb's south face and roof from the south-west (eye 52.5, 1.62, 24.0; flashlight off and on alike) the pixel at x 176, y 474 of 1600 by 900 reads **71.9 of 255**; the pixels 3 to 5 round it read 14.8 at most, and the same pixel read 12.9 before and in both earlier builds (MEASURED). It is the only pixel of that still brighter by more than 8 than in the first build. Counted over all the flashlight-off stills with my `out/work/r36/specks.py` (a group of at most 12 pixels more than 25 brighter than the ring round it), two small pale marks are new against the stills before: this one, and one pixel of the floor's stone in the still of the mummy's case (x 319, y 876: 61.9 on a ring of 36.7), which I read as the floor's own fleck.
   - **It is not on a piece of this bundle.** MEASURED with my `out/work/r36/pixout.py` (1,024 lines of sight through that one pixel against the room's file and the light sheet): the pixel holds the east end of a moulding of the shared builder on the north wall, 10.8 m from the eye at (52.45, 2.47, 13.18). The moulding's end face looks east and the eye stands 5 cm east of its plane, so the face is seen edge on: it covers 21 of the 1,024 lines of sight. Its own patch in the sheet is dark. But read at the pixel's middle, which lies off the face, its place in the sheet is 22.2 texels away from the patch, and on the straight line between the two the sheet holds a night light's fitting: up to 67.8 there (the fitting's brightest texel 69.9).
   - A still from the same eye with a field of 6 degrees instead of 75 shows no pale pixel at that place (the brightest of the whole still 19.5). One white sample in four on that wall gives (255 + 3 x 13) / 4 = 73 of 255, which is what the pixel reads. The Quest setting draws straight to the canvas with its own smoothing on (`src/main.js`, `antialias`), the desktop setting with `msaa` 4 (`config/showcase.json`); the Film setting draws with neither (`src/core/pipeline.js`: `samples: film ? 0 : ...`), so by my reading it cannot show this; not measured.
   - **So the reading I gave for the second build is now measured in kind:** where a face seen edge on covers part of a pixel, the game reads the sheet for it at the pixel's middle, off the face, and that can be 20 texels and more from the face's own patch. No gap that a room's file lays round a patch keeps that away from a fitting. The third layout cured the two marks on my pieces and moved this patch of the builder's next to a fitting. A fourth layout would move the chance elsewhere, not remove it. I judge no fault and did not chase it; what to do is yours (question (b) and the REQUEST there).
5. **What else stays open in the third build.** The jars, pots, figures and bowls in the cases are turned shapes that the shared builder's `lathe` lays out, each as a small patch of its own; my file cannot place them. In `case_q2` 20 of their 890 triangles lie within 3 texels of a fitting's texels in the sheet (the nearest 2.2 texels); in `case_q1` none within 3 (the nearest 4.0). Two large triangles of the roof slab lie 2.0 texels from one. In the room as a whole 87 triangles of plaster lie within 3 texels of a texel over 3.0; it had 72 before this bundle (my older pieces and the builder's). I saw no pale pixel on any of them in the stills of this bundle (the one pale pixel of point 4 is on a moulding); the sheet read along their edges is dark (`sheetedge.py`: the brightest 0.028 in `case_q2`'s box). But the second build shows that a still from one place does not prove every place. That is question (b).
6. Three tries are used (the brief's count). I did not go on to a fourth layout.

## Your ruling of 1:23 PM and your two questions (mail 242)

**1. Your ruling (mail 242, point 1): taken as given.** `tomb2` and `tomb3` are not taken; the bundle holds five of the seven. Why they could not be: the chamber's night light at (57.2, 2.31, 20.34) hangs on `tomb3` (x 56.7 to 58.6, z 20.5 to 20.8), and the shared builder hangs a lamp on no piece a room's file shapes itself (`furniture_faces()` in `room.py`, line 1843, leaves out every piece named in `OWN_FURNITURE`). `tomb2` is its pair across the doorway and stays like it. The night light is where it was (MEASURED: the record's `lamps` are the same before and after).

The small change you asked me to name, as a REQUEST (it does not hold this bundle):

- REQUEST: let a room's file name own pieces that still count as a wall for a lamp. In `pipeline/blender/room.py`, `furniture_faces()`, line 1843: `or f['id'] in OWN.get('OWN_FURNITURE', ())` becomes `or (f['id'] in OWN.get('OWN_FURNITURE', ()) and f['id'] not in OWN.get('LAMP_WALLS', ()))`, with a line in the head comment that tells the new name. A room's file that does not set `LAMP_WALLS` takes the same branch as today, so every other room builds byte for byte (my reading of the line; not built, so UNKNOWN until you or I try it: I would build all six of mine again and say). Files touched: `pipeline/blender/room.py` (not mine) and, to use it, `pipeline/blender/rooms/antiq.py` (`LAMP_WALLS = ('tomb3',)`, and `tomb2`, `tomb3` shaped by the file). The file would have to keep the wall's face plain where the light hangs; that would be mine to hold. Whether Antiquities' light then keeps its place and its bytes: UNKNOWN until built.

**2. Your question (a): can the same cause make the swords in the Armour hall read as thin pale lines, or the helmets pale (pictures 295 and 296)?** By what I can measure: **not by nearness in the sheet; by the edge-on reading of point 4 above I cannot rule it out, and did not measure it.** MEASURED on the Armour hall's files of `rooms-b-35` (my `out/work/r36/armourthin.py`):

| Armour hall | Triangles | Narrower than a texel in the sheet | The brightest light the sheet holds under them (with the eight neighbours) | The nearest texel over 3.0 (a fitting) | Triangles within 3 texels of one |
|---|---|---|---|---|---|
| the swords of `case_a1` | 152 | 152 | 0.016 (0.017) | 47.0 texels off | 0 |
| the swords of `case_a2` | 152 | 152 | 0.002 (0.003) | 156.1 texels off | 0 |
| the helmets of `case_a3` | 340 | 340 | 0.024 (0.045) | 4.5 texels off | 0 |
| the oak of `case_a1` | 328 | 310 | 0.056 (0.056) | 13.0 texels off | 0 |
| the oak of `case_a2` | 328 | 310 | 0.015 (0.016) | 12.6 texels off | 0 |
| the oak of `case_a3` (the helmet case) | 456 | 442 | 0.025 (0.025) | 2.0 texels off | 140 |

- So every sword and helmet triangle is narrower than a texel, as the posts were in Antiquities. But the light they take in the sheet is low (0.056 at most, against 13 to 40 on the white rail), and nothing bright lies near the swords in the sheet (47 texels and more). The swords and helmets are pale in pictures 295 and 296 with the flashlight on: that is the beam on the room's painted `metal`, not the baked light. (My reading of the numbers; the surface is not mine to tune.)
- **But the helmet case's frame is in the state of my second build:** 140 of its 456 oak triangles lie within 3 texels of a fitting's texels (the nearest 2.0). I saw no pale mark on it in the stills of `rooms-b-35`.
- And one thing I found now in the stills of `rooms-b-35` and had not said: from the Armour hall's measure point, flashlight off, there are short pale dashes on the top edge of the dark piece in the room's middle, **before `rooms-b-35` and after it**, at other places: before at x 705 to 717, y 434 (to 58.8 of 255); after at x 674 to 677, y 435 (5.7 before, 59.0 after) and x 750 to 751, y 433 (22.4 before, 59.3 after), of 1600 by 900 (MEASURED on the two stills of that bundle, `armour-point`, before and after). They are dim and a few pixels long. They moved when the sheet was laid out anew. That fits the reading of my second build; which piece it is and why: UNKNOWN, I did not look further (you asked for no work now).

- **What the third build adds (point 4 of the tries):** a face seen edge on is read far off its own patch, 22 texels in the one case I measured. A sword's blade is a thin shape with faces edge on to most eyes, so the nearness in the table above does not clear the swords of that second way. Whether it is at work in pictures 295 and 296: UNKNOWN; I do not have the eye and aim of those pictures and measured no pixel of them. If you send me the eye and aim, `pixout.py` says for any one pixel what it holds and what the sheet reads off the face.

**3. Your question (b): does the guard belong in the shared builder?** By my reading: **yes, and a second part belongs in the game's drawing.** The first two failures come from how the shared builder lays out and fills the sheet, and a room's file can only steer round them for the faces it lays out itself: it cannot place the builder's own patches (turned shapes, mouldings, plain solids, the lamps' fittings).

- REQUEST: a guard in `pipeline/blender/room.py` (not mine), in two steps of your choosing. (1) A check that changes no byte: after the sheet is packed, count the faces that hold no texel's middle and the faces narrower than two texels that lie within a few texels of a texel over a bar (I used 3.0), print the count in the `ROOM` line, and stop or warn by your word. My `out/work/r36/sheetmax.py` and `sheethot.py` measure both on a built room from outside and can be read for it. (2) A cure, which changes bytes: keep the lamps' fittings apart from every other patch in the sheet (a wider gap round them, or a corner of their own). Which rooms' bytes change with (2): UNKNOWN without building; every room with a lamp, I expect. I would build my six again and say (R220).
- REQUEST: the second part, in the game's drawing (not mine; `src/`): read the light sheet inside the face, not at the pixel's middle, where a face covers only part of a pixel (in GLSL the word is `centroid` on the sheet's place handed from the corner step to the pixel step; the room's surfaces get the sheet in `src/world/rooms.js`). By my reading the Film setting draws without that smoothing, so its five hashes would hold; UNKNOWN until built, and whose file it is and whether to do it is yours. Until then the one pale pixel of point 4 stands, and others of its kind can stand in any room whose sheet holds a fitting: the Armour hall's dashes may be of this kind (UNKNOWN).
- MEASURED on my other five rooms as my tip has them (`sheetmax.py`): in the Loading dock, the Restrooms, the Security office, the Lobby and the Armour hall the brightest light the sheet holds under any triangle of `wood`, `plaster` or `floor` is 0.21 or less. The triangles over 3.0 are all in `metal`: the Loading dock 30, the Restrooms 10, the Security office 10, the Armour hall 30, ten for each lamp in the room's record (the Lobby's record has none), which I read as the fittings. So I know of no white rail of the first build's kind in them today.

## The lines (your measure of Dec 13, 11:39 AM)

MEASURED with my `out/work/lines.py` on the built files, before and after.

- The 12 pieces of Antiquities that stop sight on the map (`data/sight.u8`), the tomb's six walls among them: **no line runs more than 3 cm inside an outline, before or after** (0 and 0).
- Lines that pass at all (all of them within 3 cm of the outline's edge, seen from above): before `colossus` 218 of 20,000; after `colossus` 218 of 20,000. That is the round stone head, whose outline is a circle and whose block is many-sided; it is not changed in this bundle.
- `tomb0`, the north wall with the false door: 13,140 lines cast, **0 pass**. The door is sunk 10 cm at its deepest into the 30 cm wall; the wall stays closed. `tomb2` and `tomb3` (the shared builder's): 0 pass, as before. `tomb1`, `tomb4`, `tomb5`: 0 pass, as before.
- The roof slab lies above 1.75 m; the measure casts no line at it. The three cases do not stop sight on the map; the measure casts no line at them. They are see-through by the map's own word (kind `glass`) and stay so: glass over a deck at 0.40 m.
- The tool's last line: before "SUM of lines that pass, antiq: 218; of them more than 3 cm inside an outline: 0"; after "SUM of lines that pass, antiq: 218; of them more than 3 cm inside an outline: 0".

## What it costs

MEASURED, software drawing, with the records folded in my clone only. Before = the files as `build` has them (71f44c5 with the records folded in my clone only (the tip of `rooms-b-34b`: `build` 334939a, and on it what `build` does not hold yet of `rooms-b-35` and `rooms-b-34b`; nothing of Antiquities)). After = the files that are sent.

| File | Before (as `build` has it) | After (sent) | Change |
|---|---|---|---|
| `public/rooms/antiq.glb` | 298,832 | 570,080 | +271,248 |
| `public/rooms/antiq_light.exr` | 964,717 | 986,899 | +22,182 |
| `public/rooms/antiq_air.exr` | 64,678 | 64,627 | -51 |
| the three together | 1,328,227 | 1,621,606 | +293,379 |

| Part of `antiq.glb` | Triangles before | After | Change |
|---|---|---|---|
| `antiq_case` | 36 | 36 | +0 |
| `antiq_floor` | 40 | 40 | +0 |
| `antiq_metal` | 286 | 286 | +0 |
| `antiq_plaster` | 2,294 | 4,666 | +2,372 |
| `antiq_wood` | 762 | 1,544 | +782 |
| all | 3,418 | 6,572 | +3,154 |

| View, Quest setting | Before: calls, shadow calls, triangles | After: calls, shadow calls, triangles | Things drawn, things in the shadow pass (before, after) | Errors in the page |
|---|---|---|---|---|
| Antiquities' measure point (eye 43.8, 1.62, 13.8, aimed at 60, 1.5, 30) | 36, 10, 72,680 | 36, 10, 78,988 | 26 and 10, 26 and 10; the two lists of names are the same | none |
| the table case `case_q2` from the south (eye 47, 1.62, 21.3, aimed at 47, 0.7, 18.65) | 32, 9, 65,580 | 32, 9, 71,888 | 23 and 9, 23 and 9; the two lists of names are the same | none |

- No draw call more and no shadow call more at the room's measure point or at the table case `case_q2`; the lists of things drawn are the same before and after (MEASURED, my `out/work/things-count.mjs`, in the frame the game counts). No part and no material more: the file's parts are the same 5 before and after.
- Triangles in the file: `antiq_plaster` 2,294 to 4,666 (+2,372); `antiq_wood` 762 to 1,544 (+782); the others as they were; the file's sum 3,418 to 6,572 (MEASURED in the two `.glb`). In the frame at the measure point: +6,308; at the table case `case_q2`: +6,308.
- The light sheet stays 512 texels a side.
- Build time (MEASURED, 512 texels, 64 samples): 75 s (1:59 PM to 2:00 PM, on 71f44c5 with `room.py` 4c66a765).
- Software drawing: none of this says anything about the Quest 3 or the gaming PC.

## The hides: H17 (the upright sarcophagus) and H18 (the gilded shrine)

**The view from inside H17 and from inside H18 changes with this bundle.** Neither hide's own piece is touched: the upright sarcophagus and the gilded shrine keep their outline and their opening. MEASURED: the triangles of the room's file that lie in the outline of `sarcophagus` (58) and of `shrine` (114) are the same set before and after, corner for corner; and the Quest view from H17 turned half round is the same before and after (no pixel differs by 6 or more).

- H17, as the game leaves the view (north): the mummy's case `case_q3` lies right before the hide. Before it was a pale slab of glass (the lid, seen flat) over a dark block; after it is a dark frame with two bays and a lid that is less pale, and one sees the wrapped figure through it. The count falls: Quest 13.82 to 12.95, desktop 10.62 to 9.87.
- H17 turned 40 degrees to the left: the same case at the right edge. Quest 12.06 to 11.01, desktop 10.41 to 9.63.
- **H17 turned 40 degrees to the right: the case at the left edge; Quest 7.37 to 6.51; desktop 3.25 to 2.66. On the desktop setting that view was under the bar of 5 before this bundle and is under it after; this bundle takes 0.59 more from it.** What falls is the pale glass: where a slab of glass as wide as the outline counted as lit, a dark frame and body stand now. Nothing was made up for it.
- H18, as the game leaves the view (south, to the chamber's doorway): Quest 7.37 to 7.29, desktop 7.19 to 7.10. By eye I see no difference. Pixel by pixel (Quest, 2,121 pixels by 6 or more) the differences lie at the pool under the chamber's night light on the wall: the mean of the patch x 494 to 546, y 252 to 289 is 66.4 before and 63.3 after. The light is the same in the record and the wall it hangs on is the shared builder's `tomb3`, not touched; the light sheet is laid out anew, so the pool's edge falls on other texels. The game's clock stood at 8.25 s before and 8.5 s after (MEASURED in my tool's lines). Why beyond that: UNKNOWN.
- Turned half round both hides look at their own back: 0.01 before and after.
- White in the views: no pixel at 250 or more in the clear band of any of the six views on Quest, before or after; the brightest pixel of the whole picture is 210.3 each time (MEASURED). The lens of the night light and its pool are in the views as they were.
- Fully black pixels in the middle of the clear band (rows 25 to 60 in 100 of the picture): none in any of the six views, on either setting, before or after (MEASURED). The black bars above and below the band are the hide's slit, the game's.
- On the desktop setting every view differs over 121,136 to 126,196 pixels by 6 or more, the two views turned half round too, where the Quest pictures differ by 0 and by 161 pixels. That is the desktop setting's grain, not the room (my reading: it is in views where nothing of the room changed).
- The hand-play checker's own count on this tree: UNKNOWN to me; mine is in the table.

MEASURED, the game's own view from inside (live play, 960 by 540, flashlight off, my `out/work/hideview3.mjs`; H17 seed 8, H18 seed 16), counted with my `out/work/r29/newcount.py` as in `rooms-b-31` (your count of Dec 13, 10:19 PM: each pixel of the clear band by the mean of the 7 by 7 round it, over 16 of 255, of the whole picture, in 100; the bar is 5 in 100, within 0.1 of it no pass). It is my reading of your words, not the checker's tool.

| View from inside, flashlight off | Desktop: before | Desktop: after | Quest: before | Quest: after | Brightest pixel of the band, Quest: before, after | Pixels over 150 of 255, Quest: before, after |
|---|---|---|---|---|---|---|
| H17 (the upright sarcophagus), as the game leaves the view (north) | 10.62 | 9.87 | 13.82 | 12.95 | 187, 187 | 374, 355 |
| H17, turned 40 degrees to the right | 3.25 | 2.66 | 7.37 | 6.51 | 120, 120 | 0, 0 |
| H17, turned 40 degrees to the left | 10.41 | 9.63 | 12.06 | 11.01 | 188, 188 | 500, 499 |
| H17, turned half round | 0.01 | 0.01 | 0.01 | 0.01 | 120, 120 | 0, 0 |
| H18 (the gilded shrine), as the game leaves the view (south) | 7.19 | 7.10 | 7.37 | 7.29 | 190, 190 | 716, 715 |
| H18, turned half round | 0.01 | 0.01 | 0.01 | 0.01 | 120, 120 | 0, 0 |

The same views, pixel by pixel, before against after:

| Hide, view | Quest: pixels that differ by 6 or more of 255; the largest difference; the box they lie in (x, y of 960 by 540) | Desktop: pixels that differ by 6 or more; the largest difference |
|---|---|---|
| H17, as the game leaves it | 8,607; 71; x 5 to 693, y 87 to 456 | 125,361; 67 |
| H17, 40 degrees to the right | 7,376; 55; x 0 to 425, y 334 to 458 | 126,196; 52 |
| H17, 40 degrees to the left | 8,555; 70; x 396 to 959, y 130 to 462 | 125,359; 68 |
| H17, half round | 0; 0; none | 121,136; 15 |
| H18, as the game leaves it | 2,121; 52; x 24 to 951, y 121 to 443 | 122,022; 73 |
| H18, half round | 161; 12; x 896 to 957, y 135 to 243 | 122,423; 15 |

## The three stand-ins, at 6 m and at 3 m, from inside H17 and H18

MEASURED with `tools/madeout.mjs --hides H17 --who statue,lamp,listener --at 6,3 --hold` and the same with `--hides H18`, on both settings (the night held; the places are the tool's own).

The tool's line (STATED by its record): "squares >= 12 and by >= 16". Its second answer: "squares >= 12 and strongest12 >= 16". A cell reads: squares that count (squares that differ at all) by the mean, the line's answer; the strongest twelve (the twelfth), the second answer.

| Hide | Stand-in | Distance: place, degrees off the view's middle | Desktop before | Desktop after | Quest before | Quest after |
|---|---|---|---|---|---|---|
| H17 | Statue | 6 m: (44.75, 23.66), -20 degrees (placed by the rules' sight) | 39 (311) by 21.5, yes; 32.5 (25.5), yes | 28 (293) by 21.8, yes; 29.6 (20.1), yes | 54 (314) by 22.1, yes; 37.6 (28.6), yes | 37 (296) by 22.8, yes; 34.4 (25.1), yes |
| H17 | Statue | 6 m: (48.85, 23.66), 20 degrees (placed by the rules' sight); the other side | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand |
| H17 | Lamplighter | 6 m: (44.75, 23.66), -20 degrees (placed by the rules' sight) | 1145 (2301) by 32.6, yes; 135.7 (130.1), yes | 1052 (2181) by 32.7, yes; 133.7 (126.6), yes | 1221 (2348) by 33.4, yes; 121.7 (115.9), yes | 1124 (2249) by 33.1, yes; 120.5 (113.5), yes |
| H17 | Lamplighter | 6 m: (48.85, 23.66), 20 degrees (placed by the rules' sight); the other side | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand |
| H17 | Listener | 6 m: (44.75, 23.66), -20 degrees (placed by the rules' sight) | 22 (85) by 28.8, yes; 40.3 (20.8), yes | 17 (74) by 31.5, yes; 39.1 (15), yes | 26 (89) by 29.6, yes; 44 (23.9), yes | 18 (75) by 34, yes; 43 (18.4), yes |
| H17 | Listener | 6 m: (48.85, 23.66), 20 degrees (placed by the rules' sight); the other side | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand |
| H17 | Statue | 3 m: (48.73, 27), 40 degrees | 0 (1467) by 0, **NO**; 5.7 (5.5), **NO** | 0 (1472) by 0, **NO**; 5.7 (5.5), **NO** | 0 (1812) by 0, **NO**; 7.8 (7.7), **NO** | 0 (1796) by 0, **NO**; 7.8 (7.6), **NO** |
| H17 | Statue | 3 m: (44.87, 27), -40 degrees; the other side | 1028 (2032) by 32.2, yes; 131.4 (126.4), yes | 1018 (2059) by 32.4, yes; 131.2 (124.9), yes | 1527 (2139) by 33.1, yes; 147.9 (142.8), yes | 1511 (2139) by 33.3, yes; 147.8 (142.1), yes |
| H17 | Lamplighter | 3 m: (48.73, 27), 40 degrees | 229 (1832) by 41.8, yes; 159.7 (159.2), yes | 230 (1789) by 41.7, yes; 159.7 (159.2), yes | 355 (1742) by 34, yes; 161.5 (161.4), yes | 349 (1709) by 34.4, yes; 161.5 (161.4), yes |
| H17 | Lamplighter | 3 m: (44.87, 27), -40 degrees; the other side | 368 (2118) by 46.5, yes; 155.4 (155), yes | 378 (2046) by 45.6, yes; 155 (154.5), yes | 410 (2063) by 46.3, yes; 160.6 (159.9), yes | 418 (1956) by 45.7, yes; 159.7 (159.2), yes |
| H17 | Listener | 3 m: (48.73, 27), 40 degrees | 197 (657) by 27.2, yes; 65 (62.7), yes | 197 (657) by 27.2, yes; 65 (62.7), yes | 278 (681) by 30.5, yes; 85.9 (82.5), yes | 278 (682) by 30.5, yes; 85.9 (82.5), yes |
| H17 | Listener | 3 m: (44.87, 27), -40 degrees; the other side | 150 (528) by 31.3, yes; 56 (55), yes | 154 (525) by 30.7, yes; 56.2 (55.3), yes | 271 (563) by 28, yes; 67.2 (65.7), yes | 265 (564) by 28.2, yes; 67.5 (65.7), yes |
| H18 | Statue | 6 m: (55.06, 22.44), 25 degrees | 12 (268) by 37.2, yes; 37.2 (13.5), yes | 12 (268) by 37.2, yes; 37.2 (13.5), yes | 12 (281) by 36.9, yes; 36.9 (14), yes | 12 (281) by 36.9, yes; 36.9 (14), yes |
| H18 | Statue | 6 m: (60.14, 22.44), -25 degrees; the other side | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand |
| H18 | Lamplighter | 6 m: (55.06, 22.44), 25 degrees | 1176 (2658) by 32, yes; 85.2 (61.3), yes | 1168 (2659) by 32.3, yes; 85.2 (61.3), yes | 1629 (2804) by 31.6, yes; 87.9 (69.4), yes | 1629 (2800) by 31.8, yes; 87.9 (69.4), yes |
| H18 | Lamplighter | 6 m: (60.14, 22.44), -25 degrees; the other side | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand |
| H18 | Listener | 6 m: (55.06, 22.44), 25 degrees | 62 (130) by 23.7, yes; 53.1 (30), yes | 62 (130) by 23.7, yes; 53.1 (30), yes | 77 (136) by 25.4, yes; 61.5 (33.9), yes | 77 (136) by 25.4, yes; 61.5 (33.9), yes |
| H18 | Listener | 6 m: (60.14, 22.44), -25 degrees; the other side | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand |
| H18 | Statue | 3 m: (56.82, 19.9), 15 degrees | 195 (1027) by 20.5, yes; 37.8 (32.9), yes | 177 (1023) by 19.7, yes; 36.2 (31.8), yes | 264 (1042) by 20.7, yes; 42.4 (38), yes | 242 (1036) by 20, yes; 41.2 (37), yes |
| H18 | Statue | 3 m: (58.38, 19.9), -15 degrees; the other side | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand |
| H18 | Lamplighter | 3 m: (56.82, 19.9), 15 degrees | 546 (1425) by 23.2, yes; 114.5 (109.8), yes | 549 (1452) by 23.1, yes; 118.3 (114.1), yes | 602 (1414) by 23.9, yes; 111.6 (107.7), yes | 603 (1418) by 23.9, yes; 115.8 (112.2), yes |
| H18 | Lamplighter | 3 m: (58.38, 19.9), -15 degrees; the other side | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand |
| H18 | Listener | 3 m: (56.82, 19.9), 15 degrees | 240 (395) by 29.8, yes; 78 (74.8), yes | 241 (408) by 29.8, yes; 78 (74.8), yes | 248 (405) by 33.2, yes; 86 (82.9), yes | 248 (403) by 33.3, yes; 86 (82.9), yes |
| H18 | Listener | 3 m: (58.38, 19.9), -15 degrees; the other side | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand | not asked: not free floor with room to stand |

- Answers that are the same before and after: 96. Lost (made out before, not after): none. Won: none.
- The places are the tool's own; the night is held at the tool's step; before and after were taken one after the other with nothing else changed.

### The three stand-ins 5 m off in the room (the place of the room-by-room check)

MEASURED with `tools/madeout.mjs --only antiq --hold` on both settings: the stand-in at (50, 22.5), the eye at (45, 22.5), 5 m, flashlight off. A cell: squares by the mean, the line's answer; the strongest twelve (the twelfth), the second answer; the figure's own mean brightness and that of what is behind it, of 255.

| Stand-in, 5 m off | Desktop before | Desktop after | Quest before | Quest after |
|---|---|---|---|---|
| Statue | 7 by 25.4, no; 18.9 (9.5), no; figure 9.33, behind 13.42 | 7 by 25.7, no; 19.2 (9.4), no; figure 9.22, behind 13.46 | 7 by 29, no; 21.4 (10.8), no; figure 9.29, behind 13.57 | 7 by 29, no; 21.4 (10.8), no; figure 9.28, behind 13.57 |
| Lamplighter | 3805 by 34, yes; 192.5 (182.5), yes; figure 53.72, behind 16.96 | 4057 by 33.4, yes; 196.5 (189.9), yes; figure 50.81, behind 17.63 | 4299 by 35.5, yes; 192.4 (183.9), yes; figure 58.28, behind 20.46 | 4298 by 35.4, yes; 191.6 (182.6), yes; figure 58.51, behind 20.62 |
| Listener | 40 by 35, yes; 72.2 (44.9), yes; figure 24.38, behind 12.39 | 42 by 34.6, yes; 71.2 (48.9), yes; figure 26.01, behind 12.63 | 53 by 31.9, yes; 77.5 (48.8), yes; figure 25.62, behind 12.8 | 55 by 31.1, yes; 77.5 (48.8), yes; figure 25.63, behind 12.77 |

- Lost at 5 m: none. Won: none.

### A stand-in behind a case

The stand-in at (49.8, 27.0), seen from (44.0, 1.62, 28.0) aimed at (49.8, 1.0, 27.0): the mummy's case `case_q3` stands between the eye and the stand-in's feet. Quest setting, flashlight off, luminance of 255 (`tools/standcheck.mjs` by my `out/work/stand.sh`):

| Stand-in | Tree | Figure | Behind it | Mean difference | Median difference | Differs by 6 or more | Pixels of the figure |
|---|---|---|---|---|---|---|---|
| Statue | before | 5.69 | 12.75 | 7.07 | 7.8 | 0.747 | 4351 |
| Statue | after | 5.68 | 12.75 | 7.07 | 7.8 | 0.747 | 4351 |
| Lamplighter | before | 15.58 | 10.88 | 6.57 | 7.86 | 0.595 | 1866 |
| Lamplighter | after | 15.14 | 10.88 | 6.28 | 7.64 | 0.597 | 1866 |
| Listener | before | 16.9 | 9.8 | 8.37 | 10.79 | 0.636 | 1570 |
| Listener | after | 16.39 | 9.79 | 7.96 | 9.93 | 0.627 | 1555 |

- With the mummy's case between the eye and the stand-in's feet the numbers are nearly the same before and after: the Statue's mean difference from what is behind it 7.07 and 7.07 (4,351 pixels of the figure both times); the Lamplighter's 6.57 and 6.28 (1,866 pixels both times); the Listener's 8.37 and 7.96 (1,570 and 1,555 pixels).
- The cases do not stop sight on the map and were not made to (glass counts as open, your word of Dec 13, 7:25 AM).
- I judge no fault.

## Brightness

`npm run measure` holds no brightness. So the room is MEASURED on stills: `tools/still.mjs`, Quest setting, 1600 by 900, 75 degrees, no game things, luminance of 255, the whole picture.

| Still, Quest setting, 1600 by 900 | Mean of 255: before, after | Share over 16 of 255, in 100: before, after | Share under 2, in 100: before, after | Darkest pixel: before, after | Brightest: before, after | Pixels over 150: before, after | Pixels at 250 or more: before, after | The tenth, the middle, the ninetieth pixel in a hundred by brightness: before; after | The darkest and the brightest of twelve fields (4 by 3), their means: before; after |
|---|---|---|---|---|---|---|---|---|---|
| The measure point (eye 43.8, 1.62, 13.8 aimed at 60, 1.5, 30), flashlight off | 13.03, **13.00** | 8.66, **8.46** | 0.00, 0.00 | 5.0, 5.0 | 252, 252 | 763, 747 | 185, 178 | 7.9, 11.0, 15.4; 7.9, 11.1, 15.2 | 8.1 and 20.0; 8.4 and 20.1 |
| The measure point, flashlight on | 15.84, **15.88** | 18.68, **18.02** | 0.00, 0.00 | 5.0, 5.0 | 252, 252 | 763, 773 | 185, 178 | 8.5, 12.5, 28.7; 8.3, 12.2, 28.1 | 10.2 and 32.8; 10.5 and 31.5 |
| The table case `case_q1` from the north, 2.65 m off (eye 47, 1.62, 13.4 aimed at 47, 0.7, 16.05), flashlight off | 12.14, **12.02** | 6.80, **6.28** | 0.00, 0.00 | 5.0, 5.0 | 251, 251 | 861, 850 | 37, 36 | 7.1, 10.7, 15.0; 7.0, 10.9, 14.8 | 8.8 and 19.0; 8.8 and 18.9 |
| The table case `case_q1`, flashlight on | 17.01, **17.46** | 19.64, **19.22** | 0.00, 0.00 | 5.0, 5.0 | 251, 251 | 861, 5803 | 37, 36 | 8.1, 12.9, 34.7; 8.1, 12.9, 33.9 | 9.0 and 39.6; 9.0 and 43.9 |
| The table case `case_q2` from the south, 2.65 m off (eye 47, 1.62, 21.3 aimed at 47, 0.7, 18.65), flashlight off | 16.09, **16.07** | 24.19, **24.90** | 0.00, 0.00 | 5.0, 5.0 | 98, 105 | 0, 0 | 0, 0 | 8.5, 13.7, 29.2; 8.1, 13.7, 28.9 | 10.2 and 30.7; 10.2 and 30.5 |
| The table case `case_q2`, flashlight on | 21.33, **21.79** | 37.14, **36.74** | 0.00, 0.00 | 5.0, 5.0 | 144, 229 | 0, 8042 | 0, 0 | 8.9, 14.5, 41.4; 8.9, 14.5, 40.3 | 10.2 and 39.7; 10.2 and 45.2 |
| The mummy's case `case_q3` from the north-west (eye 44.2, 1.62, 24.8 aimed at 46.9, 0.7, 26.5), flashlight off | 18.76, **18.67** | 37.67, **37.37** | 0.00, 0.00 | 5.0, 5.0 | 89, 88 | 0, 0 | 0, 0 | 8.1, 14.4, 33.0; 8.0, 14.4, 32.8 | 12.0 and 30.2; 11.7 and 30.6 |
| The mummy's case `case_q3`, flashlight on | 22.90, **22.49** | 47.33, **46.94** | 0.00, 0.00 | 5.0, 5.0 | 226, 223 | 6173, 4906 | 0, 0 | 9.7, 15.5, 43.4; 9.6, 15.4, 42.7 | 13.0 and 38.9; 13.0 and 37.2 |
| The tomb's north face from the north-west (eye 54.0, 1.62, 13.4 aimed at 56.6, 1.3, 16.0), flashlight off | 12.90, **12.87** | 0.80, **0.93** | 0.00, 0.00 | 5.2, 5.7 | 22, 22 | 0, 0 | 0, 0 | 8.9, 13.6, 14.7; 8.9, 13.6, 14.7 | 9.8 and 14.1; 9.8 and 14.2 |
| The tomb's north face, flashlight on | 25.57, **25.20** | 21.57, **21.56** | 0.00, 0.00 | 5.2, 5.7 | 214, 205 | 34850, 31340 | 0, 0 | 9.7, 13.7, 64.0; 9.7, 13.7, 64.2 | 11.3 and 99.8; 11.3 and 95.6 |
| The tomb's south face and the roof slab's edge from the south-west (eye 52.5, 1.62, 24.0 aimed at 56.1, 2.4, 20.6), flashlight off | 11.81, **11.85** | 1.01, **1.02** | 0.00, 0.00 | 5.0, 5.0 | 60, 72 | 0, 0 | 0, 0 | 6.7, 12.8, 14.7; 6.7, 12.8, 14.7 | 7.2 and 13.8; 7.2 and 13.8 |
| The tomb's south face and the roof slab's edge, flashlight on | 18.67, **18.74** | 17.89, **17.94** | 0.00, 0.00 | 5.0, 5.0 | 183, 177 | 4944, 5767 | 0, 0 | 7.0, 12.9, 37.1; 7.0, 13.1, 36.9 | 7.2 and 48.1; 7.2 and 48.0 |
| The jars from 1.6 m (eye 46.2, 1.45, 14.5 aimed at 46.6, 0.9, 16.05), flashlight on | 19.09, **19.59** | 27.01, **25.35** | 0.00, 0.00 | 5.0, 5.0 | 249, 249 | 2517, 13935 | 0, 0 | 6.6, 13.2, 42.9; 6.5, 12.9, 40.0 | 8.3 and 56.8; 8.3 and 61.3 |
| The figures and the tablet from 1.7 m (eye 47.6, 1.45, 20.3 aimed at 47.3, 0.9, 18.65), flashlight on | 20.56, **21.01** | 32.06, **31.12** | 0.00, 0.00 | 5.0, 5.0 | 185, 237 | 580, 15975 | 0, 0 | 7.9, 14.3, 40.6; 7.7, 14.1, 37.1 | 9.1 and 54.1; 9.0 and 65.4 |
| The mummy from 1.7 m (eye 46.9, 1.45, 24.9 aimed at 46.9, 0.8, 26.5), flashlight on | 24.85, **23.24** | 34.90, **33.13** | 0.00, 0.00 | 5.0, 5.0 | 237, 238 | 19215, 16688 | 0, 0 | 7.7, 13.8, 50.9; 7.0, 13.7, 46.0 | 9.6 and 75.3; 9.5 and 67.6 |
| Inside the chamber, up at the roof's underside (eye 55.9, 1.62, 19.6 aimed at 55.0, 2.3, 16.4), flashlight on | 25.53, **24.99** | 20.82, **20.57** | 0.00, 0.00 | 5.0, 5.0 | 220, 220 | 38895, 38010 | 0, 0 | 7.7, 11.5, 71.7; 7.7, 11.5, 68.0 | 8.0 and 90.9; 7.9 and 91.0 |

The measure point with the flashlight off, cut into twelve fields (four across, three down), the mean brightness of each, of 255 (MEASURED):

| | Left | | | Right |
|---|---|---|---|---|
| Before, top | 12.0 | 10.5 | 10.6 | 13.6 |
| Before, middle | 13.3 | 14.4 | 18.3 | 20.0 |
| Before, bottom | 10.5 | 8.1 | 9.2 | 15.7 |
| After, top | 12.0 | 10.5 | 10.6 | 13.6 |
| After, middle | 13.3 | 14.1 | 17.8 | 20.1 |
| After, bottom | 10.5 | 8.4 | 9.4 | 15.7 |

- At the room's measure point nothing moves that the eye would tell: the mean 13.03 to 13.00.
- With the flashlight off the means at the cases and at the tomb move by 0.12 at most (`case_q1` 12.14 to 12.02, `case_q2` 16.09 to 16.07, `case_q3` 18.76 to 18.67, the tomb's north face 12.90 to 12.87, its south face 11.81 to 11.85).
- With the flashlight on the two table cases are a little brighter in the mean, because pale things now stand in the beam where there was empty glass (`case_q1` 17.01 to 17.46, `case_q2` 21.33 to 21.79; close to, 19.09 to 19.59 and 20.56 to 21.01), and the mummy's case and the tomb are a little darker (`case_q3` 22.90 to 22.49, close to 24.85 to 23.24; the north face 25.57 to 25.20; inside the chamber 25.53 to 24.99). I made up for none of it.
- The brightest pixel on a case (the picture under row 300, below the night lights' lenses), flashlight on, before and after: `case_q1` from 2.65 m 142.1 and 227.9, from 1.6 m 186.7 and 236.4; `case_q2` from 2.65 m 143.9 and 229.0 (the tablet), from 1.7 m 185.0 and 236.7; `case_q3` 226.2 and 222.7, from 1.7 m 237.2 and 238.4 (the wrapped figure, which was there before). None reaches 250.
- `case_q2` with the flashlight off: the brightest pixel of the still, 98.2 before and 105.1 after, is a fleck of the floor at the picture's left edge (x 84, y 770), not the case; on the case the brightest is 34.8 before and 50.5 after (the tablet and the lid).
- The tomb's south face, flashlight off: the brightest 60 before and 72 after; the 72 is the one pale pixel.
- The tomb's north face, flashlight off: the brightest 22 before and after.
- Stills on the desktop setting were not taken for this bundle: UNKNOWN there.

- Never fully black: the darkest pixel of the six flashlight-off stills (the measure point, the three cases, the tomb's north face and its roof's edge) is 5.0 of 255 before and 5.0 after; the share of pixels under 2 of 255 is 0.0 in 100 at most before and 0.0 after (MEASURED).
- White marks: MEASURED, pixels at 250 or more of 255 in each still, before and after: The measure point, flashlight off: 185, 178 (the brightest 252, 252); The measure point, flashlight on: 185, 178 (the brightest 252, 252); The table case `case_q1` from the north, 2.65 m off, flashlight off: 37, 36 (the brightest 251, 251); The table case `case_q1`, flashlight on: 37, 36 (the brightest 251, 251); The table case `case_q2` from the south, 2.65 m off, flashlight off: 0, 0 (the brightest 98, 105); The table case `case_q2`, flashlight on: 0, 0 (the brightest 144, 229); The mummy's case `case_q3` from the north-west, flashlight off: 0, 0 (the brightest 89, 88); The mummy's case `case_q3`, flashlight on: 0, 0 (the brightest 226, 223); The tomb's north face from the north-west, flashlight off: 0, 0 (the brightest 22, 22); The tomb's north face, flashlight on: 0, 0 (the brightest 214, 205); The tomb's south face and the roof slab's edge from the south-west, flashlight off: 0, 0 (the brightest 60, 72); The tomb's south face and the roof slab's edge, flashlight on: 0, 0 (the brightest 183, 177); The jars from 1.6 m, flashlight on: 0, 0 (the brightest 249, 249); The figures and the tablet from 1.7 m, flashlight on: 0, 0 (the brightest 185, 237); The mummy from 1.7 m, flashlight on: 0, 0 (the brightest 237, 238); Inside the chamber, up at the roof's underside, flashlight on: 0, 0 (the brightest 220, 220). Those pixels are the lens of the night light on the west wall at (43.31, 4.4, 21.5), in the two views that hold it; none is on a piece of this bundle. The one pale pixel of the third build reads 71.9 and so is not in this count: see the first lines of this mail and "The three tries", point 4. In the still it lies in, the tomb's south face with the flashlight off, 14 pixels in all differ by 6 or more from the still before (MEASURED); that one is the only one over 30.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 9e32bf7 with the records folded in my clone only | 2:38 PM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 2:40 PM | "SMOKE PASS" |
| `npm run measure` | the same | 2:52 PM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 3:02 PM | "PASS" (both settings) |
| `npm run feed` | the same | 3:17 PM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip d293057, the one sent (nothing folded) | 3:27 PM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 3:29 PM | "SMOKE PASS" |
| `npm run gate` | the same | 3:29 PM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 2418 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the clean tip d293057 (nothing folded) | 3:33:10 PM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the room's new record, R225) |

- The long checks ran on 9e32bf7, 2:38 PM to 3:17 PM, with the records folded in my clone only. The short checks ran on the clean tip d293057, 3:27 PM to 3:29 PM.
- The start check ends "PASS" (exit 0). Its counts at ready and at dawn, MEASURED on 9e32bf7 folded: Quest: programs 369 and 369, geometries 164 and 164, textures 58 and 58; desktop: programs 214 and 214, geometries 173 and 173, textures 75 and 75. On 570dd26 folded (`rooms-b-34b`, my run of 11:54 AM to 12:04 PM): Quest: programs 361 and 361, geometries 161 and 161, textures 58 and 58; desktop: programs 210 and 210, geometries 170 and 170, textures 75 and 75. **The counts are not the same** (they are the same at ready and at dawn in each run, which is what the check asks). Between the two runs lie Antiquities' five files and what `build` took from 88e4839 to dab7e99, files under `src/` among them. Whose the rise is, is UNKNOWN by this check: I did not run it on `build` by itself. What I did measure: `npm run measure` at `antiq` and at `start` gives the same geometries, programs and textures on `build` dab7e99 by itself and on my tip (see "Measure rows"), and Antiquities' file holds the same 5 parts before and after.
- `node pipeline/rooms.mjs --check` on the clean tip: exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (known, your mail 230: the fold is the Play settings builder's, R225; Antiquities' new record is not folded, as with every bundle of mine).
- `node tools/ownthings.mjs` on the tip with the records folded in my clone only (3:30 PM): "OWN THINGS PASS". On the clean tip (3:30 PM): "OWN THINGS PASS" (`data/rooms.json` there is `build`'s). Antiquities names nothing in `OWN_THINGS`.
- **`build` moved while my long checks ran**: from dab7e99 to e9e1af7 (seen at my fetch of 3:25 PM; check-89, creatures-08 and the records rec167, STATED by its commit lines). I merged it at 3:25 PM as d293057, the tip that is sent. Between dab7e99 and e9e1af7 `git diff --name-only` names 43 files (MEASURED); outside `kit/`, `deliver/`, `out/` and `references/` they are two: `tools/play-eye.py` and `tools/play-leaves.mjs` (tools of the hand-play checker). No file under `src/`, `config/`, `public/`, `data/` or `pipeline/` and not `package.json` differs between 9e32bf7 and d293057 (MEASURED), and `room.py` is the same blob. So the long checks (measure, start, feed) were not run again: they stand for 9e32bf7 and are not measured on d293057. The short checks were run again on the clean tip d293057 (the table). `build` e9e1af7 by itself, checked out in my clone and back again (3:30 PM): "DETERMINISM PASS" with the same five hashes. `build` in my clone is e9e1af7, fetched last at 3:36 PM MT, right before the cut.
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the new record of Antiquities; that file is not in the bundle and was put back before the short checks and the cut.
- Which tree each still and number was taken on. Before (stills, the views from inside the hides, the stand-ins from inside and at 5 m, the line count, the lists of things drawn, the standcheck numbers): 71f44c5 with the records folded in my clone only, 12:14 PM to 12:41 PM. The build: 1:59 PM to 2:00 PM on 71f44c5. After (the same): 2:00 PM to 2:27 PM on 71f44c5 with Antiquities' five files in place and not yet committed, the records folded in my clone only; those files are byte for byte the ones committed in 5dfd7e9 at 2:36 PM (the `.glb`'s sha256 and the bytes of the three files are checked by my mail script against the build's log).
- Between 71f44c5 and 5dfd7e9 lie only Antiquities' five files (MEASURED: `git diff --name-only 71f44c5 5dfd7e9`).
- Both sides were taken with the game and the tools of `build` 334939a.
- After the merge of `build` dab7e99, 7 of the stills were taken again on 9e32bf7 with the records folded in my clone only (3:17 PM to 3:18 PM; the game of dab7e99): `tomb-roof off`, `point off`, `q1 on`, `q3 on`, `tomb-north on`, `tomb-north off`, `q2 off`. Each is the after still pixel for pixel: 0 pixels differ (MEASURED). So the room's stills hold on the game of dab7e99, the one pale pixel with them (the `tomb-roof off` still is among the seven). The views from inside the hides and the stand-ins were not taken again on that game: UNKNOWN there.

## The builder and my other rooms (R220, R297; your mail 225 on `data/props.json`)

- `pipeline/blender/room.py` on the tip is blob 4c66a765a8336ea855109b219a65c461d2619d22 (MEASURED). It is the one of R297 (play-51), and the one I built all six of my rooms again with for `rooms-b-34b` (11:42 to 11:47 AM MT, Dec 14: every `.glb`, light file and air file held its bytes; only the Loading dock's record changed, by its `own_things` line). Antiquities was built for this bundle with the same blob. No newer `room.py` has come with `build` e9e1af7, so R220 asks for no further rebuild.
- `data/map.json`, `data/materials.json` and `pipeline/blender/loose.py` are the same blobs on the tip as on 71f44c5, the tip of `rooms-b-34b` (MEASURED). `look` and the Film setting in `config/showcase.json` are the same; `look.bake.level` is 3.0 (MEASURED).
- The five files of each of my other five rooms (Loading dock, Restrooms, Security office, Lobby, Armour hall) are the same blobs on the tip as on 71f44c5 (MEASURED).
- `data/props.json` (your mail 225): the file on the tip is the blob `build` e9e1af7 has (MEASURED); I changed no entry, so `--props 1` was not run again for this bundle (it held on 6939839, said in `rooms-b-34b`).
- The Great Hall and the Paintings gallery are room builder C's; I did not touch them.
- Antiquities' file names no piece in `SHAPES`, `LOOSE` or `OWN_THINGS`.

## Measure rows

MEASURED, `npm run measure`, three trees, each with the records folded in my clone only. **Tip** = 9e32bf7 (all 46 rows; the tip that is sent is a merge of `build` further, see "Checks"). **Build** = `build` dab7e99 by itself, checked out in my clone and back again (`npm run measure -- --point antiq,start`, 3:23 PM; these four rows only). **Before** = c457c46, my last measure (10:53 AM to 11:03 AM, Dec 14, for `rooms-b-35`; all 46 rows); between it and the tip lie Antiquities' five files, the Loading dock's record line of `rooms-b-34b`, and what `build` took from 5d5c694 to dab7e99 (251 files by `git diff --name-only`, files of the game among them; they are named under "Feed").

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `antiq`, quest, before (c457c46) | 30 | 7 | 50,116 | 53 | 77,458 | 32 | 49 | 219.8 | 14.5 |
| `antiq`, quest, build (dab7e99) | 39 | 11 | 77,352 | 67 | 118,344 | 41 | 51 | 219.9 | 14.5 |
| `antiq`, quest, tip (9e32bf7) | 39 | 11 | 83,660 | 67 | 127,806 | 41 | 51 | 219.9 | 14.9 |
| `antiq`, desktop, before (c457c46) | 46 | 7 | 50,132 | (one eye) | (one eye) | 36 | 66 | 411.3 | 38.9 |
| `antiq`, desktop, build (dab7e99) | 55 | 11 | 77,368 | (one eye) | (one eye) | 45 | 68 | 411.4 | 38.9 |
| `antiq`, desktop, tip (9e32bf7) | 55 | 11 | 83,676 | (one eye) | (one eye) | 45 | 68 | 411.4 | 39.2 |
| `start`, quest, before (c457c46) | 54 | 14 | 245,230 | 94 | 374,179 | 38 | 53 | 235.9 | 14.5 |
| `start`, quest, build (dab7e99) | 61 | 17 | 271,734 | 105 | 413,967 | 46 | 55 | 235.9 | 14.5 |
| `start`, quest, tip (9e32bf7) | 61 | 17 | 271,734 | 105 | 413,967 | 46 | 55 | 235.9 | 14.9 |
| `start`, desktop, before (c457c46) | 70 | 14 | 721,248 | (one eye) | (one eye) | 42 | 70 | 427.4 | 38.9 |
| `start`, desktop, build (dab7e99) | 77 | 17 | 747,752 | (one eye) | (one eye) | 50 | 72 | 427.4 | 38.9 |
| `start`, desktop, tip (9e32bf7) | 77 | 17 | 747,752 | (one eye) | (one eye) | 50 | 72 | 427.4 | 39.2 |

- All 46 rows on the tip: every row's word is "under".
- **Build against tip, the four rows measured on both: calls, shadow calls, the frame of two eyes' calls, programs, geometries, textures and MB of textures are the same.** The fields that differ: `frameTriangles`, `shadowTriangles`, `triangles`, `trianglesWhole`, `vertexMB`. At `antiq` the triangles go from 77,352 to 83,660 on the Quest setting (+6,308) and from 77,368 to 83,676 on the desktop (+6,308); the frame of two eyes from 118,344 to 127,806. At `start` the triangles drawn are the same; the vertices held rise from 14.5 to 14.9 MB (Quest) and from 38.9 to 39.2 MB (desktop). So Antiquities' five files add triangles and no call.
- **Before against tip: 46 of the 46 rows differ in calls or shadow calls**, rooms I did not touch among them. At `antiq` and `start` the rise is `build`'s (the table: the build row and the tip row hold the same calls). For the other 42 rows I did not measure `build` by itself: whose the rise is there is UNKNOWN by measure; the only files of my tip that differ from `build` are Antiquities' five. Every point, before to tip:

| Point | Quest: calls | Quest: shadow calls | Quest: frame of two eyes | Desktop: calls | Desktop: shadow calls |
|---|---|---|---|---|---|
| `antiq` | 30 to 39 | 7 to 11 | 53 to 67 | 46 to 55 | 7 to 11 |
| `armour` | 63 to 76 | 13 to 18 | 113 to 134 | 79 to 92 | 13 to 18 |
| `corridor` | 57 to 76 | 11 to 20 | 103 to 132 | 73 to 92 | 11 to 20 |
| `court-arch` | 63 to 70 | 17 to 20 | 109 to 120 | 79 to 86 | 17 to 20 |
| `court-nw` | 76 to 85 | 20 to 24 | 132 to 146 | 92 to 101 | 20 to 24 |
| `court-se` | 65 to 72 | 17 to 20 | 113 to 124 | 81 to 88 | 17 to 20 |
| `court-west` | 87 to 96 | 22 to 26 | 152 to 166 | 103 to 112 | 22 to 26 |
| `dock` | 26 to 35 | 6 to 10 | 46 to 60 | 42 to 51 | 6 to 10 |
| `hall-air` | 54 to 70 | 9 to 16 | 99 to 124 | 70 to 86 | 9 to 16 |
| `hall-arch` | 36 to 50 | 6 to 12 | 66 to 88 | 52 to 66 | 6 to 12 |
| `hall-corner` | 39 to 51 | 9 to 13 | 69 to 89 | 55 to 67 | 9 to 13 |
| `line-court` | 65 to 74 | 10 to 14 | 120 to 134 | 81 to 90 | 10 to 14 |
| `line-galleries` | 60 to 74 | 9 to 15 | 111 to 133 | 76 to 90 | 9 to 15 |
| `line-north` | 45 to 61 | 6 to 13 | 84 to 109 | 61 to 77 | 6 to 13 |
| `lobby` | 65 to 74 | 16 to 20 | 114 to 128 | 81 to 90 | 16 to 20 |
| `office` | 39 to 46 | 6 to 9 | 72 to 83 | 55 to 62 | 6 to 9 |
| `paintings` | 56 to 65 | 9 to 13 | 103 to 117 | 72 to 81 | 9 to 13 |
| `plant` | 33 to 47 | 7 to 13 | 59 to 81 | 49 to 63 | 7 to 13 |
| `rest` | 47 to 54 | 6 to 9 | 88 to 99 | 63 to 70 | 6 to 9 |
| `staff` | 33 to 42 | 8 to 12 | 58 to 72 | 49 to 58 | 8 to 12 |
| `start` | 54 to 61 | 14 to 17 | 94 to 105 | 70 to 77 | 14 to 17 |
| `storage` | 40 to 56 | 10 to 17 | 70 to 95 | 56 to 72 | 10 to 17 |
| `workshop` | 36 to 47 | 8 to 13 | 64 to 81 | 52 to 63 | 8 to 13 |

- Fields that differ in any row between before and tip: calls (46 rows), frameCalls (23 rows), frameTriangles (23 rows), geometries (46 rows), programs (46 rows), shadowCalls (46 rows), shadowTriangles (46 rows), textureMB (36 rows), textureWholeMB (23 rows), textures (46 rows), texturesCounted (46 rows), texturesWhole (46 rows), triangles (46 rows), trianglesWhole (46 rows), vertexMB (46 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file; that commit lies 755 commits before the tip of `build`, MEASURED: `git rev-list --count`): 46 of the 46 rows differ in calls, shadow calls or the frame of two eyes. The `antiq` rows there: quest 34 calls, 7 shadow; desktop 50 calls, 7 shadow.
- The heaviest frames of two eyes on the tip: `court-west` 166, `court-nw` 146, `line-court` 134, `armour` 134 (of 200).
- `build` dab7e99 by itself, in the same run (3:22 PM): "DETERMINISM PASS" with the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: the five of my tip are the five of its build.
- My two views of "What it costs" (36 calls and 10 shadow calls at the measure point, before and after) were counted with my own tool on the game of `build` 334939a; the rows here are `npm run measure` on the game of dab7e99. The two are not to be set side by side.

## Feed

MEASURED, the lines of `npm run feed` on 9e32bf7 folded, mean and share of the picture over 16 of 255 (the check asks for half and passes). Before = my run for `rooms-b-35` on c457c46 folded.

| Camera | Before: mean, share | After: mean, share |
|---|---|---|
| 1 Lobby | 74.3, 99.5 | 73.7, 99.4 |
| 2 Great Hall | 35.1, 89.4 | 34.7, 89.3 |
| 3 Armour hall | 81.1, 97 | 80.6, 96.5 |
| 4 Sculpture court | 48.6, 95.2 | 48.1, 95.1 |
| 5 Antiquities | 47.2, 91.7 | 47.5, 92 |
| 6 Paintings | 54.7, 95.4 | 55.7, 94.8 |
| 7 Service corridor | 62.8, 99.7 | 63.8, 99.8 |
| 8 Storage | 76.1, 99.9 | 76.1, 99.9 |
| 9 Loading dock | 55.6, 95.4 | 72.8, 99.4 |

- Camera 5 looks into Antiquities (name STATED by the feed's record).
- Cameras whose two numbers are not the same in both runs: 1 Lobby, 2 Great Hall, 3 Armour hall, 4 Sculpture court, 5 Antiquities, 6 Paintings, 7 Service corridor, 9 Loading dock.
- Between the two runs lie: Antiquities' five files of this bundle; the Loading dock's record line of `rooms-b-34b`; and what `build` took between 5d5c694 and dab7e99 (MEASURED: `git diff --name-only 5d5c694 dab7e99` names 251 files, 44 of them under `src/`, `config/`, `public/`, `data/`, `pipeline/`, `tools/` or the file `package.json`: `config/rules.json`, `config/showcase.json`, `data/props.json`, `data/rooms/armour.json`, `data/rooms/corridor.json`, `data/rooms/dock.json`, `data/rooms/storage.json`, `package.json`, `pipeline/blender/room.py`, `pipeline/blender/rooms/README.md`, `pipeline/blender/rooms/armour.py`, `pipeline/blender/rooms/corridor.py`, `pipeline/blender/rooms/dock.py`, `pipeline/blender/rooms/storage.py`, `public/props/beacon_dome.glb`, `public/props/cart_fallen.glb`, `public/props/chairs_fallen.glb`, `public/props/crate_listener_shut.glb`, `public/rooms/armour.glb`, `public/rooms/armour_air.exr`, `public/rooms/armour_light.exr`, `public/rooms/corridor.glb`, `public/rooms/corridor_air.exr`, `public/rooms/corridor_light.exr`, `public/rooms/storage.glb`, `public/rooms/storage_air.exr`, `public/rooms/storage_light.exr`, `src/core/pipeline.js`, `src/game/game.js`, `src/game/things.js`, `src/world/joined.js`, `src/world/visible.js`, `tools/dome.mjs`, `tools/leafangle.mjs`, `tools/leaves.mjs`, `tools/madeout.mjs`, `tools/measure.mjs`, `tools/ownthings.mjs`, `tools/play-eye.py`, `tools/play-leaves.mjs`, `tools/play-lib.mjs`, `tools/play-sheets.py`, `tools/play.mjs`, `tools/things.mjs`).

## The pictures (four; each looked at 480 wide, at full size part by part, and brightened four times)

Four pictures, JPG, quality 88, 1600 wide, six cells each with words under each cell. Pictures 1 to 3 are stills of `tools/still.mjs` (1600 by 900, Quest setting, 75 degrees, no game things, software drawing); picture 4 is the game's own view from inside the hides (live play, Quest setting, 960 by 540, flashlight off, my `out/work/hideview3.mjs`). Before = the files as `build` has them; after = the files that are sent. Trees: see "Checks". Each was looked at 480 wide, at full size row by row, and brightened four times (cells that are already brightened were looked at as drawn too).

1. `rooms-b-36-1-antiquities-the-three-cases-before-and-after.jpg`. Rows, flashlight on, as drawn, before and after: the table case `case_q1` from the north; the table case `case_q2` from the south; the mummy's case `case_q3` from the north-west.
   What is wrong in it, said plainly: everything in the cases is one cream-pale colour, like plaster, and near white in the beam. The jars are skittles with a knob for a lid; no head can be told. The round pot and the tall jar are blobs. The five figures are pegs. **The tablet is a flat blank square** (229 of 255 in the beam): it reads as a lit card, with nothing cut in it. The wrapped figure is a smooth bolster. The frames are thin (3.5 cm posts) and dark; only the posts in the beam show their orange-brown wood. The glass shows as a pale blue sheen on the lids, as the shared builder's glass did. The two white marks at the top right of the first row are the lenses of the night lights, before and after alike. At 480 wide the cases read as glass boxes and what stands in them as pale dots. Brightened four times the beam's middle burns out to white in every cell, before and after alike, and the jars, the tablet and the figure burn out with it.
2. `rooms-b-36-2-antiquities-in-the-cases-close-and-flashlight-off.jpg`. Rows: the jars from 1.6 m and the figures and the tablet from 1.7 m, after, flashlight on; the wrapped figure from 1.7 m, after, flashlight on, and `case_q2` with the flashlight off, brightened four times; the room from its measure point, flashlight off, brightened four times, before and after.
   What is wrong in it: close to, the jars are the same shape four times, smooth, with no lid line and no face. What stands outside the beam's middle is nearly lost: the pot, the tall jar and the bowl in the first cell, the five figures in the second. The tablet is blank and has a paler line along its top edge. The wrapped figure has no wrapping. With the flashlight off (fourth cell) the tablet is a blotchy pale square: the blotches are the light sheet's texels on a small face. From the measure point (last row) the cases are small; after, they are dark frames with pale lids where pale slabs lay, and the jars show as pale shapes. The white marks are the night lights' lenses and their pools, before and after alike; brightened they burn out.
3. `rooms-b-36-3-antiquities-the-marks-of-the-three-builds-and-the-tomb.jpg`. Rows: the first build's white line (as drawn, enlarged) and the second build's two dashes (brightened four times, enlarged), neither sent; the third build, the one sent: the tomb chamber from the south-west with the flashlight off, brightened four times, and the one pale pixel enlarged; the tomb's north wall, flashlight on, before and after.
   What is wrong in it: **the fourth cell shows the pale pixel that is in the bundle**: one pixel, 71.9 of 255, at the end of a moulding on the far wall. In the third cell, the whole view at half size, I cannot find it by eye; at full size and brightened it is one pale dot on a dark wall. The first two cells show marks of mine that were not sent. In the last row the false door is three thin frames on a pale wall, hard to read as a door; a short dark streak lies at its foot (I read it as the baked shadow on the sill; not measured); the roof slab over the wall shows only as a paler line. The tomb's walls are plain and blocky. Brightened four times the beam burns the north wall out to white, before and after alike.
4. `rooms-b-36-4-antiquities-from-inside-H17-and-H18.jpg`. Rows, each brightened four times, before and after: from inside H17 as the game leaves the view; from inside H17 turned 40 degrees to the right; from inside H18 as the game leaves the view.
   What is wrong in it: the black bars are the hide's slit and the words "E: get out" are the game's; the small white dot in the middle of each view is the game's too. From H17 the mummy's case was a pale slab over a dark block and is a dark frame one sees through; the pale glass that is gone is what my count loses. In the second row the case is at the left edge; that is the view that is under the bar on the desktop setting before and after. From H18 I see no difference by eye. The large pale pools and the white lenses are the room's night lights, before and after alike, burnt out to white by the brightening. As drawn (not in the picture) these views are dark; the same views were taken and counted on the desktop setting and are not among the four.

## Decisions I took

- Five of the seven, as you ruled (mail 242): `tomb2` and `tomb3` stay the shared builder's.
- What lies in the cases: the map names them "Table case" (twice) and "Mummy in a case" and says no more. I put jars, a pot and a bowl in one table case and five small figures, a tablet and two bowls in the other; the mummy's case keeps the wrapped figure it had. My pick; yours to turn.
- The cases stay see-through: a body to 0.40 m (where the shared builder's block ended), glass above it to the map's height of 1.0 m. The map has them as kind `glass` and they do not stop sight in `data/sight.u8`.
- No part and no material more (your word of Dec 13, 10:12 AM): the glass is the room's part `case`, as before; frame, step and rest join `wood`; what lies in the cases joins `plaster`, because the room has no stone or clay of its own. That is why it is all plaster-pale. No draw call more (MEASURED).
- The false door is on the north face of `tomb0` only, sunk 10 cm at its deepest into the 30 cm wall; the south face is whole. The wall stays closed to its outline (0 lines pass).
- The roof slab keeps the box the game and the shared builder have it in (2.6 to 2.88 m; `ROOF = 0.28` in the file) and its flat underside at 2.6 m; inside that box it is two courses.
- Three tries (the brief's count): the first two builds were not sent; the third is sent with its one pale pixel said first, as an open item. I did not make a fourth layout: by what I measured it would move the chance and not remove it. Your mail 253: "the third try and the long look are yours to judge".
- Only the new pieces are laid out the new way in the light sheet; my older pieces of the room keep the old lines.
- After the third build a comment in the file was put right and the room built once more: `.glb`, light, air and record came out byte for byte the same (MEASURED, sha256); the file that is sent is the one of that second run.
- No light was added, moved or changed; `look.bake.level` is 3.0; no surface was tuned.
- Desktop stills were not taken (the Quest setting only, as in my bundles before); the views from inside the hides and the stand-ins were taken on both settings.

## Open items

1. **The one pale pixel** of the third build (71.9 of 255; the tomb chamber from the south-west). Not on a piece of this bundle; not cured; the cure I can see is in `room.py` and in the game's drawing (REQUESTs). Others of its kind can stand at other eyes; the sixteen stills are taken from ten.
2. In the light sheet 20 of the 890 triangles of the figures and bowls in `case_q2` (turned shapes the shared builder lays out) lie within 3 texels of a night light's fitting, and two large triangles of the roof slab lie 2.0 texels from one. I saw no pale mark on them. My file cannot place them.
3. **What lies in the cases reads as plaster**: the tablet a blank pale square (229 of 255 in the beam; blotchy with the flashlight off), the jars skittles, the figures pegs, the wrapped figure a bolster.
4. The false door is shallow and reads as thin lines; the roof slab's two courses are hardly told from below.
5. **H17 turned 40 degrees to the right, desktop setting: 3.25 before, 2.66 after, under the bar of 5 both times.** H17 and H18: the hand-play checker's own count on this tree: UNKNOWN (mine is in the table).
6. `tomb2` and `tomb3` are not taken (ruled); a REQUEST names the small change that would let them be.
7. Before and after alike, not of this bundle: by the tool's line the Statue is not made out from inside H17 at 3 m, 40 degrees to the right, and not at 5 m in the room, on both settings.
8. The pool under the chamber's night light, seen from H18, differs a little pixel by pixel (the patch's mean 66.4 to 63.3 of 255): the sheet's new layout by my reading; beyond that UNKNOWN.
9. The Armour hall's short pale dashes, before and after `rooms-b-35` (told under question (a)): which piece and why: UNKNOWN.
10. Desktop stills: not taken, UNKNOWN.
11. The rooms check's exit 1 (known, your mail 230).
12. Carried, unchanged, not chased (your word of Dec 13, 7:11 PM): the pale panel, the keys and the lens of fault J6; the hard edge of the pool at H11 and the large lens at H12 (`rooms-b-31`).
13. The Quest 3 and the gaming PC: nothing here says anything about them (software drawing).
14. **The feed's camera 9 (Loading dock): mean 55.6 to 72.8 between my run for `rooms-b-35` and this one.** Not of this bundle's files; whose: UNKNOWN. To tell, the feed has to run on `build` by itself, once as `build` stands and once with the records folded as my clone folds them (my last two feed runs took 884 s and 888 s, MEASURED). I run the first after the row of your mail 263 has been run once, and say what camera 9 reads in my next mail.

## Requests

Three, each told in full under "Your ruling of 1:23 PM and your two questions". None holds this bundle.

- REQUEST: let a room's file name own pieces that still count as a wall for a lamp (`LAMP_WALLS`; `pipeline/blender/room.py`, `furniture_faces()`, line 1843; to use it, `pipeline/blender/rooms/antiq.py`). Then `tomb2` and `tomb3` can be taken.
- REQUEST: a guard in `pipeline/blender/room.py` for faces narrower than a texel and for patches near a lamp's fitting in the light sheet: first a count that changes no byte, then a cure that keeps the fittings apart.
- REQUEST: in the game's drawing (`src/`, not mine), read the light sheet inside the face where a face covers only part of a pixel (`centroid`). Until then the one pale pixel stands.
- For the hand-play checker, not a request of mine: H17 and H18 are the hides whose view this bundle changes.

## Next

Your mail 263 (the row `D12-corridor-3m` of the hand-play record: the Statue stand-in in Antiquities, 3 m behind the glass of the east leaf of D12, seen from the Service corridor) came while the checks of this bundle ran. I go on with it now, as it says: first the row as it stands on this tip, on both settings; one line to you if it passes on both; if not, the light of a lamp that is there, three tries at most, no new lamp without your word. That row is not measured in this mail.

As your mail 253 says, I start none of the seven of R300 before your mail with the form (J5 the hoist button, J6 the keys of the reset panel, J7 the case door and its key, J8 the window leaf and its latch, J10 the two buttons of the fire panel, J11 the restart button and its light, J12 the tap); R302 (`grip`) comes after them.
