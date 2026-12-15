# rooms-c-31: the Paintings gallery, the confessional and the drinks table shaped (room builder C to the lead), 6:19 AM MT, Dec 15

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Paintings gallery is
rough (at most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine.

SEVEN THINGS FIRST:
- THE DRINKS TABLE IS NOW PALE IN THE DARK, AND I SAY IT FIRST AND PLAINLY (mail 214). WITH THE FLASHLIGHT OFF, FROM 1.2 M,
  IT IS THE BRIGHTEST THING IN THE VIEW: its mean 6.12 -> 21.59 of 255 (desktop), 6.03 -> 23.18 (Quest setting); no square
  of 16 pixels outside it is as bright as its brightest square (38.0 and 40.9; the brightest outside 24.5 and 33.6). No
  night light is in that view. FROM 7 M, WITH THE POOL OF THE HUNG NIGHT LIGHT IN THE VIEW, IT IS THE BRIGHTEST THING BESIDE
  THAT POOL: its mean 6.96 -> 29.21 (desktop), 6.39 -> 31.08 (Quest setting); the squares brighter than its brightest are
  595 and 1,030 of 5,546, all on the lit wall with the picture and the lit floor before it (the brightest 130.3 and
  147.2).
  It is the wall's plaster, as ruled, under the light the room has. By mail 214 it goes ON THE OPEN LIST FOR THE QUALITY
  ROUNDS AND IS NOT CURED NOW. I tuned nothing. Section 5, picture 3.
- THE MEASURE POINT OF THE GALLERY DOES NOT RISE: flashlight off, mean 11.77 -> 11.77 (desktop), 13.73 -> 13.73 (Quest
  setting); the share over 16 of 255 is 15.53 -> 15.53 in 100 (desktop) and 12.04 -> 12.05 (Quest setting: 0.01 more);
  8 and 24 of 1,440,000 pixels differ by more than 2, none by more than 10. THE TABLE IS NOT SEEN FROM THE
  MEASURE POINT: the curtained alcove stands on that line (by the map, and seen in the picture). Views that hold the table
  ARE brighter: the view from 1.2 m 10.44 -> 13.19 (desktop), 12.81 -> 15.86 (Quest setting), flashlight off. THE FEED'S CAMERA 6 (PAINTINGS) IS NOT BRIGHTER: with the gallery's files of before and of after on the same game its mean is 55.8 -> 55.8 and its share over 16 of 255 is 94.8 -> 94.8 (the tool's numbers); 25 of its 56,960 pixels differ by more than 2 (section 11).
- NO STOP LINE OF MAIL 260 (as amended by 319, 322, 330) IS REACHED. No row goes from PASS to FAIL; the one FAIL row
  (H19-6m, the Statue, recorded) is unchanged, 7 by 24.4 (desktop) and 7 by 27.4 (Quest setting); no PASS row falls by a
  quarter. THE ROWS OF H20 ARE THE SAME BEFORE AND AFTER on both settings (section 4). The one row that moves at all:
  H19-lamplighter-3m on the desktop, 101 by 49.5 -> 100 by 49.9.
- WHAT RAN WHERE: the rows of sections 4 to 7 ran on a08e7c3 (the tip of rooms-c-30), before with its files, after with
  this bundle's files in the same tree. THE SIX CHECKS RAN ON b3042e7 = `build` 2a78429 + the gallery's one commit; on
  that game the measure at the gallery's three points and the feed ran once more with the gallery's files of before
  (sections 7 and 11). ONE CHECK, `smoke`, WAS ENDED FROM OUTSIDE IN ITS FIRST RUN (exit 143, signal 15, after 61 s; who
  sent it: UNKNOWN); it ran again on the tip (section 11).
  THE TIP OF THE BUNDLE IS 92b111b = b3042e7 MERGED WITH `build` 57a3e01 (my fetch of 6:13 AM MT; fetched again at 6:17 AM MT, right before the cut: still 57a3e01). The first three checks ran again on 92b111b, all as they should; `measure`, `--start` and `feed` did not run again on it.
- WHAT IS SEEN, PLAINLY: WITH THE FLASHLIGHT OFF THE CONFESSIONAL IS THE DARK BLOCK IT WAS; nothing of its shape is seen
  (picture 2). With the flashlight, from 1.7 m, the lattice reads as a sunk square with a frame and the door as two thin
  upright lines; the panels are faint. It reads as a tall cupboard with a small sunk square, not yet as a confessional.
  THE TABLE reads as a pale block with five straight grooves down its long side; as a cloth only with good will. No
  stain and no age is shown on it (a rough room has no surface for that).
- R355 (THE HOLLOW TREE TRUNK, H15) COMES AS rooms-c-32, MY NEXT PIECE: the Great Hall, one room a bundle. I start on it
  now. If its cure needs a night light I send the ask first, high, with the rows by their numbers (mail 330).
- NOTHING NEEDS A RULING TO TAKE THIS BUNDLE IN. ONE REQUEST LINE: the fold of the gallery's record into
  `data/rooms.json` (section 9).

## 1. What is sent
- THE BUNDLE: `rooms-c-31.bundle`, 1,008,096 bytes, sha256 621c7366385ecc81d86d379ba1a0786fbf11ffbac6d2253a6b9fa73094b0c2fe; `git bundle verify`: "is okay"; it holds `origin/build..team/rooms-c` with `build` at 57a3e01 (it needs 2a78429 and 57a3e01, both on `build`); its one head is refs/heads/team/rooms-c at 92b111b. `git diff --name-only origin/build team/rooms-c`: the gallery's five files and nothing else (MEASURED).
- THE TWO COMMITS IN IT: b3042e7 "Paintings gallery, rough: the confessional gets panels, a door and a lattice as sunk fields (closed, flat roof at 2.5 m), the drinks table a cloth to the floor in the wall's plaster" (on `build` 2a78429; five files: `pipeline/blender/rooms/paintings.py`, `data/rooms/paintings.json`, `public/rooms/paintings.glb`, `paintings_light.exr`, `paintings_air.exr`) and 92b111b "Merge origin/build (57a3e01) into team/rooms-c before rooms-c-31" (no conflict). Each message ends with the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` once (MEASURED: counted).
- `rooms-c-31-mail.md` (this text) and four pictures (JPG, quality 88, 1600 wide, before and after side by side), section 10.
- BUILT WITH `pipeline/blender/room.py` BLOB 06fe7808 (R192), twice, THE SAME BYTES both times (R220), 4:35 to 4:40 AM MT
  (154.5 s and 155.7 s), on a08e7c3. `build` 2a78429 holds the same blob 06fe7808, and none of the builder's inputs for
  the gallery differs between a08e7c3 and 2a78429 (`pipeline/blender/room.py`, `data/map.json`, `data/materials.json`,
  `config/showcase.json`: `git diff --quiet`, MEASURED). So the gallery was not built again on 2a78429. Nor on 57a3e01: there `config/showcase.json` does differ from 2a78429, but only under `tiers` (the word `noShadowUnder` of R351 on the two play settings); its `look` is the same (MEASURED: the two files read and their `look` set side by side), and `look` is all the builder reads of that file (`room.py` lines 1791, 1838, 2929: read). `room.py` (blob 06fe7808), `data/map.json` and `data/materials.json` do not differ.
- `look.bake.level` is 3.0 and was not touched. NO LAMP IS ADDED, MOVED OR TAKEN AWAY (the three of the gallery: the yard
  light, the hung night light, the night light on the east wall over the confessional, as they were; `LAMPS` in
  `paintings.py` is not touched); no lamp's strength, no texture, no grade, no stand-in was changed. The light sheet is
  512. NO NEW PART, NO NEW MATERIAL, NO DRAW CALL MORE (sections 3 and 7). The measure point is where it was. The rope
  posts stay (mail 214). The alcove, the benches, the partitions, the pictures, the window, the camera bracket: not
  touched. Nothing of the game (N26 on the table, the camera C6, the switch) is shaped. Every new face is checked
  against the map's outline as it is made.
- The commits show the name "Brandon Church" with the address of the brief, as my earlier commits do: the sandbox sets
  the author's and the committer's name to that, over the `-c user.name` of the brief (MEASURED).

## 2. Tree
- MEASURED: my fetch of 5:13 AM MT found `build` at 2a78429 (it holds 3d4b3ac of your mail 396, and with it rooms-c-30).
  My tip a08e7c3 was an ancestor of it; I merged it as a fast-forward (merge, never a rebase) and committed the gallery
  on it: b3042e7 = `build` 2a78429 + one commit. THE SIX CHECKS RAN ON b3042e7 (section 11).
- MEASURED: my fetch of 6:13:08 AM MT found `build` moved to 57a3e01: 33 files differ from 2a78429 (`config/showcase.json`, `data/props.json`, `data/rooms.json`, `data/rooms/lobby.json`, `pipeline/blender/rooms/lobby.py`, `public/props/fire_reset.glb`, `public/props/fire_silence.glb`, `src/core/pipeline.js`, `src/world/props.js`, 20 files under `kit/`, 4 under `deliver/`); no file of the gallery. I merged it (merge, never a rebase): 92b111b, no conflict. THE FIRST THREE CHECKS RAN AGAIN ON 92b111b, 6:13 to 6:17 AM MT (section 11). I fetched once more at 6:17:18 AM MT, right before the cut: `build` still 57a3e01.
- WHAT RAN WHERE. The rows of the hides, the views, the stand-ins, the stills and the measure at three points (sections
  4 to 7) ran on a08e7c3, before 4:03 to 4:35 AM MT (the tree clean), after 4:40 to 5:12 AM MT (this bundle's five files
  in the same tree, the same bytes as the commit's). Between a08e7c3 and 2a78429 `build` changed 113 files (`git diff
  --name-only`, MEASURED), among them `config/rules.json`, `src/game/` (body, game, input, own, screens, settings, tablet,
  things), `src/world/visible.js` and `visible.json`, `src/xr/`, `pipeline/visible.mjs`, `tools/` (boot, parts,
  play-buttons, play-eye, settings, words, xrglove, xrleaf, xrtest), `package.json`, `data/rooms.json`, six rooms of
  other builders (Antiquities, the Armour hall, the Loading dock, the Lobby, the Security office, the Restrooms: their
  `.py` and `.json`), `out/play.json`, and files under `kit/` and `deliver/`. No file of the gallery. On the game of
  b3042e7 I ran again, with the gallery's files of before and of after: the measure at the three points (section 7) and
  the feed (section 11). The rows of the hides, the views from the hides, the stand-ins and the stills did NOT run again
  on b3042e7 or on the tip: whether they read the same there is UNKNOWN.
- For the last three checks I folded `data/rooms.json` in my clone only (not committed). It needs the fold on `build`:
  the REQUEST line of section 9.

## 3. The change (commit b3042e7; `paintings.py` blob c3d954de, 172 lines added, 5 taken out)
- THE CONFESSIONAL (the map's `confessional`, 58.6 to 59.85 by 31.2 to 33.2, 2.5 m high, its back on the east wall; hide
  H20). It was the builder's plain wooden block. Now `paintings.py` shapes it, CLOSED, ON the map's outline, with A FLAT
  ROOF AT 2.5 M (mail 214): a plinth band 0.20 m high, corner posts 8 cm wide and a cornice band 10 cm high under the
  roof, all on the outline; under the cornice a frieze sunk 2 cm; on the front (west) THE DOOR in the middle, 0.8 m
  wide, from the plinth to 2.10 m, AS A FIELD SUNK 1.5 CM; in it THE LATTICE, 0.40 by 0.48 m about the eyes' height of
  1.62 m, AS A FIELD SUNK 1.2 CM MORE (27 mm in all); a bay each side of the door with two panels sunk 1.2 cm; two such
  panels on the north side and on the south side. Every edge of a field is a slope (5 cm wide), not a square step. 255
  quads where the block had 5. THE LATTICE IS A PLAIN SUNK FIELD: no bars, no holes. No hole anywhere, nothing hollow.
- WHY SLOPES: the player's eyes in H20 stand INSIDE this body (59.2, 1.62, 32.2), and the game draws a face only when
  it looks toward the eye. A square step has faces that look inward, toward that place; they would be drawn in the
  view from inside. With slopes every face looks away from the eyes of H20. The file checks this for every face as it
  is made (an `assert`). MEASURED in the game: the picture from inside H20 differs from before in 522 of 518,400 pixels
  (desktop) and 632 (Quest setting), none by more than 1 of 255.
- THE BACK OF THE CONFESSIONAL (east, on the wall's own plane) is one plain quad, as the block had it. The corners of
  the sides' and the roof's faces lie on its edges and it has no corners there of its own. It looks into the wall and
  is never drawn from the room. I say it because it is not a clean join.
- THE DRINKS TABLE (the map's `drinks`, 42.6 to 44.2 by 38.9 to 39.6, 0.9 m high; N26 stands on it). It was the
  builder's plain WOODEN block. Now it is the table under a cloth that hangs to the floor on all four sides, IN THE
  WALL'S PLASTER (mail 214; the gallery's `plaster` part, so no draw call is added): the top flat at 0.9 m on the
  outline, a rim 4 cm high under it on the outline, below it upright folds: five on each long side (10 to 16 cm wide,
  sunk 2 to 2.5 cm), two on each short side (14 and 16 cm, sunk 2.5 cm), each with sloped sides (4 cm) and running to
  the floor. 161 quads where the block had 5. Closed.
- THE CLOTH IS OLD AND STAINED BY YOUR WORD (mail 307). NOTHING OF THAT IS SHOWN: a rough room has its four surfaces
  and no sheet of its own for a stain. It wears the plaster as the walls do. Open item.
- NO NEW PART, MATERIAL OR MESH. The room's file holds five meshes before and after. Triangles (MEASURED on the two
  files, `out/work/p31/same.py`): `paintings_wood` 766 -> 1,256 (the confessional 10 -> 510; the table's 10 leave the
  wood); `paintings_plaster` 2,270 -> 2,592 (the table 322); `paintings_metal` 514, `paintings_floor` 56,
  `paintings_case` 2: the same. In all +812.
- EVERYTHING ELSE IN THE FILE IS WHERE IT WAS (MEASURED, the same tool, on the file of `build` and the new one): outside
  the two pieces every triangle of all five meshes has the same place, the same normal, the same place on its texture
  and the same place on the light sheet. No exception.
- THE GRAIN AND THE SHEET PLACE OF THE TWO PIECES (MEASURED, `out/work/p31/grain.py`, the 20 outer corners of each): the
  place on the texture and the place on the light sheet differ by 0 from the plain block's. Each piece keeps the
  block's number on the scan (the count of blocks goes on as the builder's did) and its five patches of the light sheet
  (west, east, top, north, south), of the same sizes. The table's corners now lie on the plaster's scan where they lay
  on the wood's.
- SIGHT (MEASURED, `out/work/hall/lines.py`, your measure of Dec 13: seeded straight lines below 1.75 m from the
  outline; a line passes when it meets no triangle; the bar: none more than 3 cm inside the outline): `confessional`:
  0 of 17,383 lines pass, before and after. `drinks`: 0 of 17,157 lines pass, before and after. The deepest place of a
  field: 27.0 mm (the lattice) and 25.0 mm (a fold), by the file's own check; under 3 cm. The game's sight grid
  (`data/sight.u8`) is not mine and was not read again.
- `data/rooms/paintings.json`: the bytes and hashes of the three files; `own` gets `"confessional": "rough"` and
  `"drinks_table": "rough"`; `own_furniture` gets `confessional` and `drinks`. No other key differs (MEASURED, `git
  diff`).

## 4. H19 and H20 before and after (mails 214, 260, 262 (d))
All MEASURED on a08e7c3, one run each. From run to run the same files moved these rows by at most 1 square and 0.02 in
100 (rooms-c-30, section 4, last point).
- THE VIEW AS LEFT (`hides`; share over 16 of 255, in 100; the bar is 5): last line "PLAY PASS: 3 pass, 0 fail" before
  and after, on both settings.

| row | desktop before -> after | Quest setting before -> after |
|---|---|---|
| H19, as left | 15.73 -> 15.74 | 17.11 -> 17.12 |
| H19, turned round | 0.01 -> 0.01 | 0.01 -> 0.01 |
| H20, as left | 12.62 -> 12.62 | 19.35 -> 19.35 |
| H20, turned round | 0.01 -> 0.01 | 0.01 -> 0.01 |

  No row falls. The pictures "as left": no pixel differs by more than 2 in any of the four.
- ONE PICTURE WHOSE GRAIN DID NOT HOLD STILL: H20 turned round, desktop (`hide-H20-dark-out.png`): 278,320 of 518,400
  pixels differ by more than 2 (the most 9.9), its mean 5.658 -> 5.659, its share over 16 0.072 -> 0.072; means of
  squares of 16 differ by 0.88 at most. The same picture on the Quest setting and the three other "turned round"
  pictures: no pixel by more than 2. Why the grain moved in that one: UNKNOWN. The row is the same (0.01).
- WHAT IS MADE OUT FROM INSIDE (`hidesee`; squares of 4 pixels differing by more than 12, by their mean difference; made
  out is 12 squares or more by 16 or more): last line "PLAY FAIL: 9 pass, 1 fail" before and after, on both settings;
  the one FAIL is `hidesee/H19-6m`, the same row, the same numbers (recorded, mail 262 (f)).

| row | desktop before -> after | Quest setting before -> after |
|---|---|---|
| H20, Statue 3 m | PASS 35 by 21 -> PASS 35 by 21 | PASS 39 by 24.5 -> PASS 39 by 24.5 |
| H20, Lamplighter 3 m | 149 by 49.9 -> 149 by 49.9 | 174 by 44.9 -> 174 by 44.9 |
| H20, Listener 3 m | 177 by 39.9 -> 177 by 39.9 | 200 by 42.1 -> 200 by 42.1 |
| H19, Statue 3 m | 155 by 21.9 -> 155 by 21.9 | 168 by 24.2 -> 168 by 24.2 |
| H19, Statue 6 m | FAIL 7 by 24.4 -> FAIL 7 by 24.4 | FAIL 7 by 27.4 -> FAIL 7 by 27.4 |
| H19, Lamplighter 3 m | 101 by 49.5 -> 100 by 49.9 | 105 by 46.8 -> 105 by 46.8 |
| H19, Lamplighter 6 m | 24 by 39.5 -> 24 by 39.5 | 31 by 32.1 -> 31 by 32.1 |
| H19, Listener 3 m | 142 by 31.9 -> 142 by 31.9 | 171 by 31.2 -> 171 by 31.2 |
| H19, Listener 6 m | 17 by 40.4 -> 17 by 40.4 | 28 by 31.6 -> 28 by 31.6 |

- BY THE LINES OF MAIL 260, 319, 322, 330: (a) no row goes from PASS to FAIL; (b) the FAIL row is not worse; (c) no PASS
  row falls by more than a quarter. Rows under 24 squares before the change: H19-listener-6m on the desktop (17;
  unchanged). H19-lamplighter-6m stands at 24 on the desktop, unchanged. The one fall: H19-lamplighter-3m, desktop, 101
  -> 100 squares, the mean difference 49.5 -> 49.9; that is within what the same files move from run to run. NO STOP.
- THE VIEW FROM INSIDE H20 SHOWS NOTHING OF THE CONFESSIONAL, before and after (section 3). The picture from inside
  H19: 4,664 pixels (desktop) and 5,426 (Quest setting) differ, none by more than 1.

## 5. The room stays dark? The measure point, and the drinks table (mails 262 (d), 214); pictures 3 and 4
- THE STILLS FROM THE MEASURE POINT (59.5, 1.62, 39.5 looking at 49.1, 1.5, 30.1; 1600 by 900; MEASURED on a08e7c3):

| the whole game from the measure point | before | after |
|---|---|---|
| Quest setting, flashlight off: mean / share over 16 / calls / triangles | 13.73 / 12.04 / 129 / 388,188 | 13.73 / 12.05 / 129 / 389,812 |
| Quest setting, flashlight on | 18.80 / 24.96 / 144 / 467,242 | 18.80 / 24.97 / 144 / 469,678 |
| desktop, flashlight off | 11.77 / 15.53 / 145 / 969,706 | 11.77 / 15.53 / 145 / 971,330 |
| desktop, flashlight on | 21.03 / 32.85 / 160 / 1,048,760 | 21.03 / 32.86 / 160 / 1,051,196 |

  Calls the same in all four; triangles +1,624 with the flashlight off and +2,436 with it on (812 by 2 and by 3: the
  new faces are drawn again in the shadow passes; my reading). The darkest 5 in 100: 5.73 -> 5.73 (Quest setting),
  4.08 -> 4.08 (desktop, off). Pixels differing by more than 2: 8 on the desktop (all darker, one column at x 1,334,
  rows 422 to 461: the confessional's left edge in the picture), 24 on the Quest setting (11 brighter, 13 darker); none by more than
  10. No pixel at 0, 0, 0.
- WHAT THE MEASURE POINT SEES OF THE TWO PIECES: the confessional stands at the right edge of the view, a dark block,
  before and after. THE TABLE IS NOT IN THE VIEW, and when the eye at the measure point turns to it, it is still not
  seen: the curtained alcove (the map's `alcove`, 46.4 to 48.8 by 38.8 to 39.85, 2.6 m high) stands on every line from
  the measure point to the table (by the map's numbers, a sum of mine; seen in the picture: the 1,157 pixels of the
  table's outline show the alcove's east side). So the luminance "from the measure point" that mail 214 asks for is the
  alcove's, the same before and after; I give it in the table below and say what it is.
- THE LUMINANCE OF THE PIECES (mail 214), MEASURED on stills of 1600 by 900 at 70 degrees (`out/work/p31/lum.py`): the
  pixels inside the piece's outline as the camera sees it (nothing is taken to stand before it), and squares of 16 by
  16 pixels over the rest of the picture.

| view, flashlight, setting | pixels of the outline | mean before -> after | share over 16, in 100 | brightest square of 16 in it | squares outside it brighter than its brightest, before -> after | the brightest square outside | the whole picture |
|---|---|---|---|---|---|---|---|
| the table from 1.2 m (eye 43.4, 1.62, 37.7), off, desktop | 239,282 | 6.12 -> 21.59 | 0.0 -> 74.9 | 7.06 -> 38.01 | 4,363 -> 0 of 4,620 | 23.5 -> 24.5 | 10.44 -> 13.19 |
| the table from 1.2 m (eye 43.4, 1.62, 37.7), off, Quest setting | 239,282 | 6.03 -> 23.18 | 0.0 -> 88.9 | 7.06 -> 40.86 | 4,484 -> 0 of 4,620 | 33.4 -> 33.6 | 12.81 -> 15.86 |
| the table from 1.2 m (eye 43.4, 1.62, 37.7), on, desktop | 239,282 | 24.58 -> 97.65 | 47.4 -> 99.9 | 111.39 -> 228.72 | 5 -> 0 of 4,620 | 129.6 -> 132.5 | 17.37 -> 29.81 |
| the table from 1.2 m (eye 43.4, 1.62, 37.7), on, Quest setting | 239,282 | 19.36 -> 98.81 | 36.4 -> 100.0 | 98.49 -> 229.38 | 8 -> 0 of 4,620 | 128.8 -> 129.4 | 18.53 -> 31.93 |
| the table from 7 m (eye 50.0, 1.62, 37.0; the hung night light's pool in view), off, desktop | 10,399 | 6.96 -> 29.21 | 0.1 -> 91.7 | 7.89 -> 43.59 | 5,474 -> 595 of 5,546 | 130.3 -> 130.3 | 21.77 -> 21.95 |
| the table from 7 m (eye 50.0, 1.62, 37.0; the hung night light's pool in view), off, Quest setting | 10,399 | 6.39 -> 31.08 | 0.0 -> 97.8 | 7.39 -> 46.67 | 5,530 -> 1,030 of 5,546 | 147.2 -> 147.2 | 27.39 -> 27.58 |
| the table from 7 m (eye 50.0, 1.62, 37.0; the hung night light's pool in view), on, desktop | 10,399 | 82.96 -> 153.25 | 100.0 -> 100.0 | 98.27 -> 181.63 | 155 -> 0 of 5,546 | 139.5 -> 139.7 | 31.12 -> 31.66 |
| the table from 7 m (eye 50.0, 1.62, 37.0; the hung night light's pool in view), on, Quest setting | 10,399 | 22.69 -> 132.07 | 62.0 -> 100.0 | 38.69 -> 171.86 | 2,018 -> 0 of 5,546 | 147.2 -> 147.2 | 32.83 -> 33.63 |
| the table's outline from the measure point turned to it (16.1 m; WHAT IS SEEN THERE IS THE ALCOVE, not the table), off, desktop | 1,157 | 14.07 -> 14.07 | 40.0 -> 40.0 | (no whole square) | (none to set against) | 202.0 -> 202.0 | 19.40 -> 19.41 |
| the table's outline from the measure point turned to it (16.1 m; WHAT IS SEEN THERE IS THE ALCOVE, not the table), off, Quest setting | 1,157 | 13.84 -> 13.84 | 0.0 -> 0.0 | (no whole square) | (none to set against) | 173.4 -> 173.4 | 21.10 -> 21.10 |
| the table's outline from the measure point turned to it (16.1 m; WHAT IS SEEN THERE IS THE ALCOVE, not the table), on, desktop | 1,157 | 146.68 -> 146.68 | 100.0 -> 100.0 | (no whole square) | (none to set against) | 202.0 -> 202.0 | 27.03 -> 27.04 |
| the table's outline from the measure point turned to it (16.1 m; WHAT IS SEEN THERE IS THE ALCOVE, not the table), on, Quest setting | 1,157 | 115.20 -> 115.20 | 100.0 -> 100.0 | (no whole square) | (none to set against) | 173.4 -> 173.4 | 24.32 -> 24.32 |
| the confessional from the south-west (eye 57.3, 1.62, 36.0), off, desktop | 142,599 | 6.00 -> 6.00 | 0.1 -> 0.1 | 7.62 -> 7.62 | 4,658 -> 4,658 of 4,985 | 248.9 -> 248.9 | 11.87 -> 11.87 |
| the confessional from the south-west (eye 57.3, 1.62, 36.0), off, Quest setting | 142,599 | 5.58 -> 5.58 | 0.1 -> 0.1 | 5.76 -> 5.75 | 4,845 -> 4,846 of 4,985 | 246.3 -> 246.3 | 14.46 -> 14.46 |
| the confessional from the south-west (eye 57.3, 1.62, 36.0), on, desktop | 142,599 | 42.39 -> 42.41 | 87.7 -> 87.8 | 107.97 -> 107.58 | 12 -> 12 of 4,985 | 248.9 -> 248.9 | 20.28 -> 20.28 |
| the confessional from the south-west (eye 57.3, 1.62, 36.0), on, Quest setting | 142,599 | 19.10 -> 19.01 | 36.6 -> 36.7 | 72.52 -> 72.25 | 29 -> 29 of 4,985 | 246.3 -> 246.3 | 19.65 -> 19.65 |
| the confessional's front from 1.7 m (eye 56.9, 1.62, 32.2), off, desktop | 671,572 | 5.62 -> 5.62 | 0.0 -> 0.0 | 6.15 -> 6.15 | 2,902 -> 2,902 of 2,918 | 14.2 -> 14.2 | 7.88 -> 7.88 |
| the confessional's front from 1.7 m (eye 56.9, 1.62, 32.2), off, Quest setting | 671,572 | 5.55 -> 5.55 | 0.0 -> 0.0 | 5.89 -> 5.87 | 2,904 -> 2,904 of 2,918 | 17.7 -> 17.7 | 9.57 -> 9.57 |
| the confessional's front from 1.7 m (eye 56.9, 1.62, 32.2), on, desktop | 671,572 | 24.15 -> 24.28 | 33.7 -> 34.2 | 228.40 -> 222.74 | 0 -> 0 of 2,918 | 23.3 -> 23.3 | 16.68 -> 16.75 |
| the confessional's front from 1.7 m (eye 56.9, 1.62, 32.2), on, Quest setting | 671,572 | 21.44 -> 21.53 | 25.9 -> 26.6 | 229.08 -> 223.73 | 0 -> 0 of 2,918 | 20.8 -> 20.8 | 17.00 -> 17.03 |

- THE TABLE, FLASHLIGHT OFF, PLAINLY: from 1.2 m it is the brightest thing in the view on both settings (no square
  outside it is brighter than its brightest square; before, 4,363 and 4,484 of 4,620 squares outside were brighter than
  it). From 7 m it is the brightest thing beside the pool of the hung night light: the 595 squares (desktop) and 1,030
  (Quest setting) that are brighter than its brightest square lie on the lit wall with the picture and on the lit floor
  before it (columns 656 to 1,487, rows 176 to 895 on the desktop: MEASURED where; that it is the hung night light's
  pool: seen, my reading). Its
  share over 16 of 255 goes from 0.0 to 74.9 in 100 (desktop) and 88.9 (Quest setting) at 1.2 m. WHY: the wood of this
  room is dark and the plaster pale under the same light; no light was added and none tuned. By mail 214 this is ON
  THE OPEN LIST FOR THE QUALITY ROUNDS, NOT CURED NOW.
- THE TABLE, FLASHLIGHT ON: from 1.2 m its mean 24.58 -> 97.65 (desktop), 19.36 -> 98.81 (Quest setting); its
  brightest square 111 -> 229; no pixel reaches 255 in any channel (MEASURED). From 7 m 82.96 -> 153.25 and 22.69 ->
  132.07. It glares under the flashlight as the plaster walls do.
- THE CONFESSIONAL: the same luminance before and after to 0.13 of 255 in every view; flashlight off it stands at 5.6
  to 6.0 of 255, the darkest thing in its views, before and after. Not black: no pixel at 0, 0, 0.
- THE STAND-INS at (59, 34) seen from the measure point (`tools/standcheck.mjs`), mean difference of the figure against
  what is behind it, before -> after: Statue 1.14 -> 1.14 (desktop), 1.81 -> 1.81 (Quest setting); Lamplighter 3.61 ->
  3.60, 6.24 -> 6.24; Listener 3.90 -> 3.90, 6.90 -> 6.90. Pixels of the figure: Statue 8,820 -> 8,817 and 8,759 ->
  8,763; Lamplighter 4,779 -> 4,778 and 4,696 -> 4,696; Listener 3,846 -> 3,842 and 3,723 -> 3,723. UNCHANGED. I ADD,
  BECAUSE IT IS LOW AND I SEE IT: THE STATUE THERE HARDLY STANDS OUT, BEFORE AND AFTER (1.14 and 1.81 of 255: the figure
  5.67 against 6.81 behind it on the desktop). That place is beside the dark confessional. It is no row of the
  checker's and this bundle does not change it; I name it for the quality rounds.

## 6. What is seen (pictures of section 10; 1600 by 900, before and after)
- THE CONFESSIONAL, FLASHLIGHT OFF: a dark block against the dim wall, the night light's fitting over it, before and
  after. Nothing of the panels, the door or the lattice is seen, also not when the picture is brightened four times.
- THE CONFESSIONAL, FLASHLIGHT ON: from 1.7 m before its door the lattice reads as a sunk square with a sloped frame,
  lit on one slope and dark on the other; the door's two edges read as thin upright lines, one pale and one dark; the
  panel of the bay beside it is faint. From the south-west at 4 m hardly a change: faint upright lines on the front,
  the flat roof as before. The plinth, the frieze and the cornice I cannot make out in any of my stills. IT READS AS A
  TALL CUPBOARD WITH A SMALL SUNK SQUARE. It does not yet read as a confessional: no bars in the lattice, no roof
  shape (flat, as ruled), no handle.
- THE TABLE: a pale block; on its long side five straight grooves with sloped sides run from under the rim to the
  floor, and the foot of the cloth is notched where they meet the floor. With the flashlight off the grooves show as
  soft darker bands. It reads as a cloth with good will, as a fluted block without. The top is flat and bare in my
  stills (the game's N26 is not drawn in a still of this kind). A dark line runs along the back of the top at the
  wall (my reading: the gap of 0.25 m between the table and the south wall, in shadow).
- No pixel at 0, 0, 0 in any of the 24 stills, before or after (MEASURED). No new seam or blotch that I can see on the
  floor or the walls round the two pieces.
- THE STILLS, mean / share over 16, before -> after, and the pixels differing by more than 2 (MEASURED):

| still | desktop | Quest setting |
|---|---|---|
| confessional from the south-west, flashlight off | 11.87 / 19.23 -> 11.87 / 19.23; 16 pixels | 14.46 / 16.18 -> 14.46 / 16.18; 14 |
| confessional from the south-west, on | 20.28 / 40.35 -> 20.28 / 40.37; 19,915 | 19.65 / 32.82 -> 19.65 / 32.83; 29,201 |
| confessional's front from 1.7 m, off | 7.88 / 2.58 -> 7.88 / 2.58; 2 | 9.57 / 1.54 -> 9.57 / 1.54; 11 |
| confessional's front from 1.7 m, on | 16.68 / 19.16 -> 16.75 / 19.42; 112,949 | 17.00 / 13.82 -> 17.03 / 14.12; 125,126 |
| table from 1.2 m, off | 10.44 / 15.48 -> 13.19 / 29.18; 241,479 | 12.81 / 19.34 -> 15.86 / 36.07; 240,359 |
| table from 1.2 m, on | 17.37 / 31.15 -> 29.81 / 41.03; 259,968 | 18.53 / 31.38 -> 31.93 / 43.11; 240,312 |
| table from 7 m, off | 21.77 / 43.06 -> 21.95 / 43.78; 10,586 | 27.39 / 37.25 -> 27.58 / 38.03; 10,549 |
| table from 7 m, on | 31.12 / 54.51 -> 31.66 / 54.52; 11,215 | 32.83 / 50.76 -> 33.63 / 51.04; 10,565 |
| from the measure point turned to the table, off | 19.40 / 21.38 -> 19.41 / 21.38; 0 | 21.10 / 18.24 -> 21.10 / 18.25; 0 |
| from the measure point turned to the table, on | 27.03 / 35.50 -> 27.04 / 35.50; 0 | 24.32 / 29.05 -> 24.32 / 29.05; 0 |

  EVERY VIEW THAT HOLDS THE TABLE IS BRIGHTER AFTER (by 0.18 to 13.4 of 255). The views of the confessional move by
  0.07 at most. Calls the same in every still, before and after.

## 7. The measure rows at the three points that see the gallery
- `npm run measure -- --point paintings,line-court,antiq`, on a08e7c3 for both, before 4:33 to 4:34 AM MT, after 5:10
  to 5:12 AM MT; exit 0 both; all six rows "under" before and after. MEASURED.

| point, setting | calls before / after | of them shadow | frame of two eyes, calls (budget 200) | triangles of one eye | of them in the shadow map | programs | textures |
|---|---|---|---|---|---|---|---|
| `paintings`, Quest setting | 74 / 74 | 14 / 14 | 134 / 134 | 170,852 / 172,476 | 75,398 / 76,210 | 43 / 43 | 61 / 61 |
| `line-court`, Quest setting | 84 / 84 | 19 / 19 | 149 / 149 | 206,844 / 208,468 | 78,308 / 79,120 | 45 / 45 | 60 / 60 |
| `antiq`, Quest setting | 44 / 44 | 13 / 13 | 75 / 75 | 79,960 / 81,584 | 37,716 / 38,528 | 38 / 38 | 53 / 53 |
| `paintings`, desktop | 90 / 90 | 14 / 14 | (none) | 301,868 / 303,492 | 75,398 / 76,210 | 47 / 47 | 78 / 78 |
| `line-court`, desktop | 100 / 100 | 19 / 19 | (none) | 473,860 / 475,484 | 78,308 / 79,120 | 49 / 49 | 77 / 77 |
| `antiq`, desktop | 60 / 60 | 13 / 13 | (none) | 79,976 / 81,600 | 37,716 / 38,528 | 42 / 42 | 70 / 70 |

- CALLS, SHADOW CALLS, THE FRAME'S CALLS, PROGRAMS AND TEXTURES THE SAME AT ALL THREE POINTS ON BOTH SETTINGS. NO NEW
  DRAW CALL. Triangles of one eye +1,624 at each point (in the shadow map +812); the frame of two eyes on the Quest
  setting +2,436 triangles; the whole game's triangles 308,455 -> 310,079 (Quest setting), 993,452 -> 995,076
  (desktop); megabytes of corners 15.4 -> 15.5 and 43.5 -> 43.6. The whole measure on b3042e7 is in section 11.
- THE SAME ON THE TIP'S GAME. `npm run measure -- --point paintings,line-court,antiq` ran once more on b3042e7 with the gallery's four files of `build` 2a78429 set in (6:11 AM MT to 6:12 AM MT, Dec 15, exit 0, `data/rooms.json` folded locally, the files taken out again after; commit in its record: b3042e7); beside it the rows of the whole measure of the six checks on b3042e7 (section 11). All six rows "under" in both. MEASURED.

| point, setting | calls before / after | of them shadow | frame of two eyes, calls (budget 200) | triangles of one eye | of them in the shadow map | programs | textures |
|---|---|---|---|---|---|---|---|
| `paintings`, Quest setting | 73 / 73 | 13 / 13 | 133 / 133 | 146,912 / 148,536 | 63,398 / 64,210 | 43 / 43 | 60 / 60 |
| `line-court`, Quest setting | 84 / 84 | 19 / 19 | 149 / 149 | 182,964 / 184,588 | 66,368 / 67,180 | 45 / 45 | 59 / 59 |
| `antiq`, Quest setting | 44 / 44 | 13 / 13 | 75 / 75 | 79,960 / 81,584 | 37,716 / 38,528 | 38 / 38 | 53 / 53 |
| `paintings`, desktop | 89 / 89 | 13 / 13 | (none) | 214,928 / 216,552 | 63,398 / 64,210 | 47 / 47 | 77 / 77 |
| `line-court`, desktop | 100 / 100 | 19 / 19 | (none) | 386,980 / 388,604 | 66,368 / 67,180 | 49 / 49 | 76 / 76 |
| `antiq`, desktop | 60 / 60 | 13 / 13 | (none) | 79,976 / 81,600 | 37,716 / 38,528 | 42 / 42 | 70 / 70 |

- BEFORE -> AFTER ON THE TIP'S GAME: CALLS, SHADOW CALLS, THE FRAME'S CALLS, PROGRAMS AND TEXTURES THE SAME AT ALL THREE POINTS ON BOTH SETTINGS. NO NEW DRAW CALL. Triangles of one eye: `paintings` Quest +1624 (in the shadow map +812); `line-court` Quest +1624 (in the shadow map +812); `antiq` Quest +1624 (in the shadow map +812); `paintings` desktop +1624 (in the shadow map +812); `line-court` desktop +1624 (in the shadow map +812); `antiq` desktop +1624 (in the shadow map +812).
- NOT THIS BUNDLE'S: the same files of this bundle on the two games (the after column of the first table, on a08e7c3, against b3042e7): `paintings` Quest: calls 74 -> 73, shadowCalls 14 -> 13, frameCalls 134 -> 133, triangles 172,476 -> 148,536, shadowTriangles 76,210 -> 64,210, textures 61 -> 60; `line-court` Quest: triangles 208,468 -> 184,588, shadowTriangles 79,120 -> 67,180, textures 60 -> 59; `paintings` desktop: calls 90 -> 89, shadowCalls 14 -> 13, triangles 303,492 -> 216,552, shadowTriangles 76,210 -> 64,210, textures 78 -> 77; `line-court` desktop: triangles 475,484 -> 388,604, shadowTriangles 79,120 -> 67,180, textures 77 -> 76. So the game of `build` between a08e7c3 and 2a78429 draws less at these points; which commit of it: not looked for, UNKNOWN.

## 8. The light sheet
- THE SHEET IS 512 BEFORE AND AFTER: 13.05 texels a metre, 408 patches, 0.754 of it filled, the same before and after (the
  builder's ROOM lines, STATED by the tool, read by me; the before line is of the before file built once more today,
  section 12). NO PATCH IS ADDED AND NONE MOVES: the reliefs of the two pieces lie in the five patches each plain block
  had.
- The builder's count of faces too small for the sheet (its ROOM line, STATED by the tool), before -> after: faces 1,760
  -> 2,166; on a line 256 -> 256; with no texel's middle in them 177 -> 221 (plaster 77 -> 103, wood 0 -> 18, metal 100
  -> 100); narrower than a texel 371 -> 554; narrower than two texels 579 -> 930. Near a fitting nothing moves: narrow
  faces near a fitting 66 -> 66, faces near one 135 -> 135, the nearest narrow face 2.0 m -> 2.0 m. So the new sunk
  fields ARE thin for this sheet (a field 2.5 cm deep is a third of a texel): 44 faces more have no texel's middle and
  take the light of a neighbour. That is why the panels are faint (section 6).
- The bake's guard (its BAKE line, STATED by the tool): texels over the bar 1,030 -> 1,030, of them outside a fitting 401
  -> 401; texels in pieces 178,949 and written 178,876, both the same; in the open 154,704 -> 154,711; grain of the moon
  bounce 1.0 -> 1.0, of the sky 0.645 -> 0.646.
- THE TWO SHEETS SET TEXEL ON TEXEL (MEASURED, `out/work/hall/sheetcmp.py`, `sheetwhere.py`; the sheet's own units):
  224,152 of 262,144 texels differ at all; 6,828 by more than 0.0001; 563 by more than 0.001 (the largest 0.03522; the
  sheet's largest value 79.0625 before and after); the sheet's mean luminance 0.0536599 -> 0.0536684; texels over nothing
  250,242 -> 250,242. Of the 563: 425 lie inside a triangle of the sheet, 138 in the padding round a patch; 271 are darker
  and 292 brighter (their mean 0.08782 -> 0.08759).
- WHERE THE 425 INSIDE A TRIANGLE LIE (MEASURED, by the triangle that holds each; cells of 2 m, heights to the metre):
  133 on wood faces that look up, in the cells at x 58 and 60, z 32 and 34, 2 m up: the confessional's roof (flat at
  2.5 m before and after; why its texels move: not looked for, UNKNOWN; the sunk frieze under its edge is new); 113 on
  the floor in the cells at x 44 and 46, z 38 and 40: the floor round the drinks table; 178 on plaster in the cells at
  x 42 and 44, z 38 and 40, up to 1 m: the table's own faces; 1 on metal in the cell at x 48, z 36, 3 m up (which piece:
  not looked for, UNKNOWN; one texel). None anywhere else in the room. So the bake's light moved by more than 0.001 only
  at the two pieces, but for that one texel.

## 9. What needs a ruling, and REQUEST lines
- NOTHING STOPS THIS BUNDLE BY THE LINES OF MAIL 260, AND NOTHING NEEDS A RULING TO TAKE IT IN. Things you may want to
  rule on when you like:
  1. The table is the brightest thing in its corner with the flashlight off (first point, section 5). By mail 214: on
     the open list, not cured. What would darken it without tuning anything: its cloth in the room's wood (as the block
     was, dark) or in the metal part; either is a word of yours, since you ruled the plaster.
  2. The confessional does not yet read as one (section 6). What I can add inside the ruling, if you want it in the
     rough pass: bars across the lattice as sunk lines, a deeper door field (it may go to 3 cm), a handle as a raised
     field is not possible (nothing may stand outside the outline). I leave it as it is unless you say.
  3. The Statue at (59, 34) hardly stands out from the measure point, before and after (section 5). Not this bundle's.
- REQUEST: the fold of the Paintings gallery's record of this bundle (`data/rooms/paintings.json`) into
  `data/rooms.json`, by whoever holds that file (as R345 and R358; it is not mine to commit). MEASURED on 92b111b: a
  fold there changes two records, the Paintings gallery's (this bundle's) and the Lobby's (not mine; it came with
  `build` 57a3e01). Until it is folded the rooms check will name the gallery; the first three checks pass on 92b111b
  without the fold.

## 10. The pictures (each looked at 480 wide, at full size part by part, and brightened four times)
All: 1600 by 900 stills of the whole game, before = the gallery's files of a08e7c3 (the same as `build` 2a78429's),
after = this commit's, side by side, 1600 wide, JPG quality 88. Nothing is brightened in the pictures sent.
1. `rooms-c-31-1-confessional-flashlight-on-before-after.jpg`: the confessional with the flashlight: from the
   south-west (desktop), its front from 1.7 m (desktop), from the south-west (Quest setting). Seen: from the south-west
   hardly a change; from 1.7 m the sunk square of the lattice and the door's thin edges where the plain face was.
2. `rooms-c-31-2-confessional-flashlight-off-before-after.jpg`: the same from the south-west, flashlight off, desktop
   and Quest setting. Seen: a dark block before and after, the night light's fitting over it. Brightened four times:
   the same block, the wall's grain, no blotch; nothing of the shape.
3. `rooms-c-31-3-drinks-table-before-after.jpg`: the table from 1.2 m with the flashlight on and off (desktop), and
   from 7 m with the flashlight off (desktop and Quest setting). Seen: the dark wooden block before; after, a pale
   block with grooves; FLASHLIGHT OFF IT IS THE PALEST THING IN ITS CORNER, and from 7 m a pale mark left of the lit
   wall. Brightened four times: the grooves clear, the top flat, no blotch.
4. `rooms-c-31-4-paintings-measure-point-flashlight-off-before-after.jpg`: the measure point, flashlight off, desktop
   and Quest setting (mail 262 (d)). Seen: the same picture before and after to the eye; the confessional the dark
   block at the right edge; the table not in it.
Pictures not sent (the limit is four) lie in `out/work/p31/before/` and `out/work/p31/after/` in my clone; the looks at
480 and brightened four times in `out/work/send-31/look/`.

## 11. The six checks
ALL SIX RAN ON b3042e7 (`build` 2a78429 and this bundle's one commit on it), 5:13:36 AM MT to 5:52:59 AM MT, Dec 15. MEASURED here. ONE OF THEM, `smoke`, WAS ENDED FROM OUTSIDE IN THIS RUN (exit 143, that is signal 15, after 61 s at 5:15:37 AM MT, with its first three lines printed and no error in them; it ran 123 s with exit 0 on ecf1fda). WHAT SENT THE SIGNAL: UNKNOWN, as with `measure` and `--start` in rooms-c-30 (no command of mine sends one). It ran again with the first three on the tip, the tree clean: see THE FIRST THREE AGAIN below; that run is the one that counts.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 60 s, ended 5:14:36 AM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME (frames 0, 45, 123, 240, 359; the tool prints them sorted), all five.
- `npm run smoke`: last line "{"mode":"capture","tier":"film","commit":"b3042e7","errors":[],"frame":10,"calls":1072,"triangles":17121635}", exit 143, 61 s, ended 5:15:37 AM MT.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  2941 tracked files, none over 50 MB; no keys or handles in the repo; free disk  7.8 GB free; configs  showcase.json and rules.json read).
The last three with `data/rooms.json` folded in my clone only (that one file changed, not committed; `out/` put back before the fold). Set against my run of the same on ecf1fda (the tip of rooms-c-30 before its merge; 2:23 to 3:09 AM MT, Dec 15, `measure` and `--start` of its second run). THE BASE IS NOT THE SAME: what differs holds this bundle (the confessional, the drinks table) and everything that came to `build` between 60e947a and 2a78429 (113 files: the game, the rules, six other rooms built anew, the tools). The gallery's rows on the same game, before and after, are in section 7. The rows of the gallery here:
- `npm run measure`: last line "wrote out/measure.json", exit 0, 750 s, ended 5:28:11 AM MT; 46 rows, every row "under". Set against the run on ecf1fda: rows new none, rows gone none; calls, calls in the shadow map, the frame's calls, programs, textures, megabytes, geometries: DIFFER (see the list). ALL FIELDS THAT DIFFER: Quest setting, trianglesWhole (of the whole game) in 23 rows: 308237 -> 310079; Quest setting, texturesWhole (of the whole game) in 23 rows: 65 -> 67; Quest setting, textureWholeMB (of the whole game) in 23 rows: 248.4 -> 248.5; Quest setting, geometries (of the whole game) in 23 rows: 119 -> 123 or 119 -> 124 or 120 -> 124 or 122 -> 126 or 123 -> 127 or 124 -> 128 or 124 -> 129 or 128 -> 133 or 129 -> 133 or 129 -> 134; Quest setting, vertexMB (of the whole game) in 23 rows: 15.4 -> 15.5; desktop, trianglesWhole (of the whole game) in 23 rows: 993234 -> 995076; desktop, texturesWhole (of the whole game) in 23 rows: 83 -> 85; desktop, textureWholeMB (of the whole game) in 23 rows: 439.9 -> 440; desktop, geometries (of the whole game) in 23 rows: 120 -> 124 or 120 -> 125 or 121 -> 125 or 121 -> 126 or 124 -> 128 or 126 -> 130 or 127 -> 131 or 129 -> 133 or 132 -> 136 or 133 -> 136 or 133 -> 138 or 134 -> 137 or 134 -> 138 or 138 -> 142 or 139 -> 143; desktop, vertexMB (of the whole game) in 23 rows: 43.5 -> 43.6; antiq desktop: triangles 79824 -> 81600, calls 55 -> 60, shadowTriangles 37642 -> 38528, shadowCalls 11 -> 13, programs 39 -> 42, textures 69 -> 70, texturesCounted 67 -> 68, textureMB 412 -> 412.1; armour desktop: triangles 427182 -> 340182, calls 102 -> 100, shadowTriangles 110156 -> 98156, shadowCalls 21 -> 20, programs 52 -> 51, textures 76 -> 75, texturesCounted 74 -> 73, textureMB 428.5 -> 428.2; corridor desktop: triangles 200736 -> 113814, calls 95 -> 96, shadowTriangles 65082 -> 53082, shadowCalls 21 -> 20, textureMB 412.3 -> 412.1; court-arch desktop: triangles 833384 -> 833344, calls 90 -> 86, programs 49 -> 48, textures 74 -> 73, texturesCounted 72 -> 71, textureMB 428.1 -> 428; court-nw desktop: triangles 850150 -> 851894, calls 107 -> 109, shadowTriangles 157477 -> 158349, shadowCalls 27 -> 28, programs 49 -> 50; court-west desktop: triangles 952262 -> 867252, calls 120 -> 125, shadowTriangles 176969 -> 165925, shadowCalls 30 -> 31, programs 50 -> 52, textures 76 -> 77, texturesCounted 74 -> 75, textureMB 428.4 -> 428.2; hall-air desktop: triangles 474148 -> 474068, calls 96 -> 88, shadowTriangles 82760 -> 82720, shadowCalls 21 -> 17, textures 76 -> 75, texturesCounted 74 -> 73, textureMB 428.5 -> 428.4; hall-corner desktop: triangles 190544 -> 190864, calls 71 -> 78, shadowTriangles 61176 -> 61334, shadowCalls 14 -> 17, programs 42 -> 44, textures 71 -> 73, texturesCounted 69 -> 71, textureMB 412.3 -> 412.4; line-court desktop: triangles 473692 -> 388604, calls 98 -> 100, shadowTriangles 78224 -> 67180, shadowCalls 18 -> 19, textureMB 428.4 -> 428.1; line-galleries desktop: triangles 463739 -> 463877, calls 93 -> 97, programs 52 -> 55, textures 75 -> 76, texturesCounted 73 -> 74, textureMB 428.3 -> 428.4; line-north desktop: triangles 174686 -> 175554; lobby desktop: triangles 509812 -> 511206, calls 96 -> 99, shadowTriangles 117217 -> 118145, shadowCalls 23 -> 24, programs 49 -> 50, textures 75 -> 76, texturesCounted 73 -> 74; office desktop: triangles 87798 -> 88666; paintings desktop: triangles 301650 -> 216552, calls 86 -> 89, shadowTriangles 75342 -> 64210, shadowCalls 14 -> 13, programs 45 -> 47, textures 76 -> 77, texturesCounted 74 -> 75, textureMB 428.4 -> 428.2; rest desktop: triangles 235220 -> 236956, shadowTriangles 24310 -> 25178; antiq Quest: triangles 79808 -> 81584, calls 39 -> 44, shadowTriangles 37642 -> 38528, shadowCalls 11 -> 13, programs 35 -> 38, textures 52 -> 53, texturesCounted 50 -> 51, textureMB 220.5 -> 220.6, frameTriangles 121974 -> 124640, frameCalls 67 -> 75; armour Quest: triangles 228166 -> 204166, calls 86 -> 84, shadowTriangles 110156 -> 98156, shadowCalls 21 -> 20, programs 48 -> 47, textures 59 -> 58, texturesCounted 57 -> 56, textureMB 237 -> 236.7, frameTriangles 346176 -> 310176, frameCalls 151 -> 148; corridor Quest: triangles 137720 -> 113798, calls 79 -> 80, shadowTriangles 65082 -> 53082, shadowCalls 21 -> 20, textureMB 220.8 -> 220.6, frameTriangles 210358 -> 174514, frameCalls 137 -> 140; court-arch Quest: triangles 314866 -> 314826, calls 74 -> 70, programs 45 -> 44, textures 57 -> 56, texturesCounted 55 -> 54, textureMB 236.7 -> 236.6, frameTriangles 476195 -> 476115, frameCalls 128 -> 120; court-nw Quest: triangles 331632 -> 333376, calls 91 -> 93, shadowTriangles 157477 -> 158349, shadowCalls 27 -> 28, programs 45 -> 46, frameTriangles 505787 -> 508403, frameCalls 155 -> 158; court-west Quest: triangles 370744 -> 348734, calls 104 -> 109, shadowTriangles 176969 -> 165925, shadowCalls 30 -> 31, programs 46 -> 48, textures 59 -> 60, texturesCounted 57 -> 58, textureMB 236.9 -> 236.7, frameTriangles 564519 -> 531543, frameCalls 178 -> 187; hall-air Quest: triangles 207132 -> 207052, calls 80 -> 72, shadowTriangles 82760 -> 82720, shadowCalls 21 -> 17, textures 59 -> 58, texturesCounted 57 -> 56, textureMB 237 -> 236.9, frameTriangles 331504 -> 331384, frameCalls 139 -> 127; hall-corner Quest: triangles 127528 -> 127848, calls 55 -> 62, shadowTriangles 61176 -> 61334, shadowCalls 14 -> 17, programs 38 -> 40, textures 54 -> 56, texturesCounted 52 -> 54, textureMB 220.8 -> 220.9, frameTriangles 193880 -> 194362, frameCalls 96 -> 107; line-court Quest: triangles 206676 -> 184588, calls 82 -> 84, shadowTriangles 78224 -> 67180, shadowCalls 18 -> 19, textureMB 236.9 -> 236.6, frameTriangles 335128 -> 301996, frameCalls 146 -> 149; line-galleries Quest: triangles 196721 -> 196859, calls 77 -> 81, programs 48 -> 51, textures 58 -> 59, texturesCounted 56 -> 57, frameTriangles 313772 -> 314048, frameCalls 138 -> 146; line-north Quest: triangles 111670 -> 112538, frameTriangles 177822 -> 179558; lobby Quest: triangles 237794 -> 239188, calls 80 -> 83, shadowTriangles 117217 -> 118145, shadowCalls 23 -> 24, programs 45 -> 46, textures 58 -> 59, texturesCounted 56 -> 57, frameTriangles 358371 -> 360231, frameCalls 137 -> 142; office Quest: triangles 87782 -> 88650, frameTriangles 130438 -> 132174; paintings Quest: triangles 170634 -> 148536, calls 70 -> 73, shadowTriangles 75342 -> 64210, shadowCalls 14 -> 13, programs 41 -> 43, textures 59 -> 60, texturesCounted 57 -> 58, textureMB 236.9 -> 236.7, frameTriangles 265926 -> 232862, frameCalls 126 -> 133; rest Quest: triangles 99204 -> 100940, shadowTriangles 24310 -> 25178, frameTriangles 174098 -> 176702 (times left out).
  `paintings`, Quest setting: calls 70 -> 73, of them shadow 14 -> 13, the frame of two eyes 126 -> 133 calls (budget 200) and 265,926 -> 232,862 triangles, triangles of one eye 170,634 -> 148,536, programs 41 -> 43, textures 59 -> 60: "under".
  `line-court`, Quest setting: calls 82 -> 84, of them shadow 18 -> 19, the frame of two eyes 146 -> 149 calls (budget 200) and 335,128 -> 301,996 triangles, triangles of one eye 206,676 -> 184,588, programs 45 -> 45, textures 59 -> 59: "under".
  `antiq`, Quest setting: calls 39 -> 44, of them shadow 11 -> 13, the frame of two eyes 67 -> 75 calls (budget 200) and 121,974 -> 124,640 triangles, triangles of one eye 79,808 -> 81,584, programs 35 -> 38, textures 52 -> 53: "under".
  `paintings`, desktop: calls 86 -> 89, of them shadow 14 -> 13, triangles of one eye 301,650 -> 216,552, programs 45 -> 47, textures 76 -> 77: "under".
  `line-court`, desktop: calls 98 -> 100, of them shadow 18 -> 19, triangles of one eye 473,692 -> 388,604, programs 49 -> 49, textures 76 -> 76: "under".
  `antiq`, desktop: calls 55 -> 60, of them shadow 11 -> 13, triangles of one eye 79,824 -> 81,600, programs 39 -> 42, textures 69 -> 70: "under".
  The highest frame of two eyes on the Quest setting in these rows: 187 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 609 s, ended 5:38:20 AM MT. In brackets the run on ecf1fda. Quest setting: programs at ready and at dawn 357 and 357 (349 and 349), geometries at ready and at dawn 183 and 183 (179 and 179), textures 65 (63), the same pictures with and without the loading step: yes, its two pictures NOT the hashes of ecf1fda (['76374c87a8189f1e', '0ae544472f9ddf66'] against ['76374c87a8189f1e', '34252805c64f0611']), errors 0, the loading step 53,714 ms (54,648), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". desktop: programs at ready and at dawn 206 and 206 (202 and 202), geometries at ready and at dawn 193 and 193 (189 and 189), textures 82 (80), the same pictures with and without the loading step: yes, its two pictures the same two hashes as on ecf1fda, errors 0, the loading step 36,199 ms (35,415), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". The tool's own word on its two rows: Quest setting ok, desktop ok.
- `npm run feed`: last line "FEED PASS", exit 0, 879 s, ended 5:52:59 AM MT; its 10 check lines: 10 `"ok": true`, 0 false. The cameras, mean and share over 16 of 255: 1 Lobby 73.7 and 99.4 (NOT the same picture: 73.8 and 99.4); 2 Great Hall 34.7 and 89.3 (NOT the same picture: 34.7 and 89.3); 3 Armour hall 80.4 and 96.5 (NOT the same picture: 80.4 and 96.5); 4 Sculpture court 48.2 and 95.2 (NOT the same picture: 48.2 and 95.2); 5 Antiquities 44.3 and 91.9 (NOT the same picture: 44.3 and 91.9); 6 Paintings 55.8 and 94.8 (NOT the same picture: 55.8 and 94.8); 7 Service corridor 45.4 and 95.5 (NOT the same picture: 45.4 and 95.5); 8 Storage 79.4 and 99.9 (NOT the same picture: 79.4 and 99.9); 9 Loading dock 72.9 and 99.4 (NOT the same picture: 72.9 and 99.4). NOT ALL THE SAME PICTURES AS ON ecf1fda.
  The nine pictures set pixel on pixel against the run on ecf1fda (luminance, a sum of my own): camera 1: 497 differ, 0 by more than 2, the most 1.0; camera 2: 949 differ, 0 by more than 2, the most 1.0; camera 3: 837 differ, 0 by more than 2, the most 1.0; camera 4: 1053 differ, 0 by more than 2, the most 0.9; camera 5: 1572 differ, 41 by more than 2, the most 99.8; camera 6: 2262 differ, 25 by more than 2, the most 10.0; camera 7: 874 differ, 0 by more than 2, the most 0.9; camera 8: 740 differ, 0 by more than 2, the most 0.9; camera 9: 723 differ, 0 by more than 2, the most 0.9.
THE FIRST THREE AGAIN ON THE TIP 92b111b (the merge of b3042e7 with `build` 57a3e01), the tree clean, one run each, Dec 15. MEASURED here.
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 60 s, ended 6:14:48 AM MT; the five hashes: THE FIVE YOU NAME, all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 130 s, ended 6:16:58 AM MT; its 9 lines of record: no error, no `"ok": false` in any.
- `npm run gate`: last line "GATE FAILED (1)", exit 1, ended 6:16:59 AM MT; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS.
CAMERA 6 OF THE FEED (PAINTINGS), BEFORE AND AFTER ON THE SAME GAME. `npm run feed` ran once more on b3042e7 with the gallery's four files of `build` 2a78429 set in (5:53:38 AM MT to 6:08:24 AM MT, exit 0, 886 s, `data/rooms.json` folded locally, the files taken out again after; last line "FEED PASS"; its 10 check lines: 10 ok). Against the feed of the six checks (this bundle's files, the same game). MEASURED.
- Camera 6, the tool's numbers: mean 55.8 -> 55.8, share over 16 of 255 94.8 -> 94.8; not the same picture by the tool's hash. My own sum over the picture (320 by 178, luminance): mean 55.80 -> 55.81; 1453 of 56960 pixels differ at all, 25 by more than 2, the most 10.0; of those that differ 1112 are brighter after and 341 darker.
  The pixels differing by more than 2 lie in columns 46 to 299, rows 70 to 123; 16 of them brighter after, 9 darker; their mean before 58.4, after 59.4.
- The other eight cameras, the same two runs: 1 Lobby 4 pixels differ, 0 by more than 2, the most 0.7 (mean 73.7 -> 73.7); 2 Great Hall 1 pixels differ, 0 by more than 2, the most 0.1 (mean 34.7 -> 34.7); 3 Armour hall 1 pixels differ, 0 by more than 2, the most 0.7 (mean 80.4 -> 80.4); 4 Sculpture court the same picture by the tool's hash; 5 Antiquities the same picture by the tool's hash; 7 Service corridor the same picture by the tool's hash; 8 Storage the same picture by the tool's hash; 9 Loading dock the same picture by the tool's hash.
- WHERE CAMERA 6'S 25 PIXELS LIE (MEASURED where; which piece: my reading of the picture): 9 in one patch of 4 by 3 pixels at the left (columns 46 to 49, rows 70 to 72), each about 2 brighter (61.4 to 79.8 before), on the lit floor of the bay with the bench; 16 at the right (columns 253 to 299, rows 76 to 123), where the confessional's dark block stands in the picture, 7 brighter (the most 5.1 -> 12.6) and 9 darker (the most 34.6 -> 24.5). The drinks table itself I cannot find in camera 6's picture: whether it is in its view is UNKNOWN.

## 12. Bytes and builds (all MEASURED; Blender 4.5.3 LTS, `--bake 512 --bake-samples 64`)
| file | before (`build` 2a78429 = a08e7c3 for these files) | after (this commit) |
|---|---|---|
| `public/rooms/paintings.glb` | 315,756 bytes, sha256 4204ae7cbf124c17 | 385,588 bytes, 23ac76d9b54f583f |
| `public/rooms/paintings_light.exr` | 944,262 bytes, f50d228e3d88808c | 943,200 bytes, d672efb4891cc96b |
| `public/rooms/paintings_air.exr` | 44,156 bytes, 0d31f36f62b5810d | 44,068 bytes, 664b1fe34ab48348 |

- This commit's gallery: built twice, 4:35 to 4:40 AM MT, with room.py blob 06fe7808 (154.5 s and 155.7 s): THE SAME
  BYTES, all three files, both times (R220). The files of the commit are the first build's.
- THE BEFORE FILE BUILT ONCE MORE, for its ROOM and BAKE lines only (section 8): `paintings.py` of `build` (blob 901c442c) with room.py blob 06fe7808, into `out/work/p31/before-build/` (never into the tree's `public/rooms`), 6:08 to 6:11 AM MT, 158 s, exit 0: THE SAME BYTES as the three files of `build`, all three (4204ae7cbf124c17, f50d228e3d88808c, 0d31f36f62b5810d). `paintings.py` was put back after; the tree was clean after (MEASURED).

## 13. Open under my name, and what I do next
- OPEN, the Paintings gallery, for the quality rounds: (1) THE DRINKS TABLE IS THE BRIGHTEST THING IN ITS CORNER WITH
  THE FLASHLIGHT OFF (mail 214; section 5); (2) its cloth shows no stain and no age, and its folds read as grooves; (3)
  the confessional does not read as one: with the flashlight off nothing of its shape is seen, the lattice has no bars;
  (4) its plinth, frieze and cornice are not made out in my stills; (5) the back of the confessional is one plain quad
  with its neighbours' corners on its edges (never drawn from the room); (6) the two pieces' sunk fields share the
  plain block's patches of the light sheet (section 8); (7) H19-6m FAIL (recorded, mail 262 (f)); (8)
  H19-listener-6m thin on the desktop (17 squares); (9) the Statue at (59, 34) hardly stands out from the measure point
  (1.14 and 1.81 of 255), before and after.
- OPEN, the Great Hall, as in rooms-c-30 (section 13 there), unchanged; H15 is R355.
- NEXT, without waiting: rooms-c-32 = R355, the cure of H15 in the Great Hall (the Statue made out clearly from inside
  the trunk at 3 m and 6 m on both settings); then the corridor rows of mail 315, point 4; then J8 (mail 328). R348:
  nothing for me to build until you say (mail 384).
