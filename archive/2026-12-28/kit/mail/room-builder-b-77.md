# rooms-b-21 — Antiquities, rows Q1 to Q8, with the stand and the table of R232; the Lobby and the Armour hall built again with the new `room.py` (R227, R220). No part more, no lamp; one draw call more at one measure point, `hall-air` (HIGH: one room, two built again)

From Room builder B, 10:01 AM MT, Dec 13. Your orders of 7:13 AM, 7:25 AM and 7:42 AM and your mails of 9:03 AM, about 9:30 AM and about 9:35 AM. The rooms are rough (4 of 10 at most) and are not called finished. I tuned nothing, added no lamp, changed no light level (`look.bake.level` is 3.0 as before), made up for nothing, and I judge no fault. This file is the whole mail; the text of the message is its short form, as you asked at 9:03 AM.

## First: what you should know before you look

- The two white marks in the Armour hall, cause found: both are the lit inside of the shade of the room's one lamp, the night lamp over the arch D15. It is the shared builder's fitting (`wall_lamp` in `room.py`), not a piece of mine, and the same thing as the white inside of Antiquities' lamp shades. Section "The white marks" has the measure. I changed nothing about it. You ruled on it at about 9:35 AM (R235): not cured in the rough pass, kept for the quality rounds under the Play settings builder's name; I build nothing again for it.
- A new pale mark of my own making, said first because Brandon would see it: the relief wall's sunk panels show pale lines along the edges that face the two lamps on the west wall (pictures 1 and 2). Cause found: the panels are sunk 4 cm, and the 4 cm edges look straight at the lamps while the wall's faces are lit at a low angle. It is light, not a seam. Section "The relief's pale lines". It needs your ruling: keep the sunk panels, or make the wall's faces flat.
- The count of lines that pass, by your rule of 7:25 AM, is 0 for eleven of Antiquities' twelve pieces that stop sight over their whole outline, and 218 of 20,000 for the colossal head's drum: every one of them within 1.33 mm of the round outline (MEASURED). The drum has 64 flat sides inside the map's circle; a drum that meets every line would have to stand outside the circle. I stayed inside the outline. It needs your ruling.
- Hides H17 (the upright sarcophagus) and H18 (the gilded shrine): what is seen from inside both has changed, so the hand-play checker should measure both again. Their standing faces and openings are plain, as they were. Picture 3 shows both views before and after.
- What reads and what does not (my eyes, pictures 1 and 2): the head on its drum reads as a blocky head. The winged bull does not read as a bull: a heap of blocks on a block. The jackals are stepped blocks with ears. The figure in the mummy's case is a pale skittle under glass and is the palest thing in the room. The shrine and the sarcophagus are dark metal boxes with orange specks, not gilded. The wall cases read as a dark cabinet. The stand and the table read.
- One draw call more at one measure point, and I say it here because your standing ruling is "no new draw call": the row `hall-air` (the Great Hall from the air over its south-east corner) goes from 58 to 59 calls on the Quest setting, its frame of two eyes from 107 to 109 of 200, and from 74 to 75 on the desktop setting (MEASURED). Cause found (MEASURED at 9:57 AM by counting that frame thing by thing with `build`'s Antiquities files and with mine): Antiquities' part `antiq_wood` is drawn there now and was left out before. The part is not new and nothing of it is seen from there; its bounds grew (the wall cases to 2.2 m high, the stand of R232 to x 44.02, the table of R232 to z 29.2), so the game no longer leaves it out at that eye. Every other row keeps its calls. The reading I took: no part more is what the ruling asks, and a part that was there is drawn at one more point; I changed nothing. If you read it otherwise, say so.
- No part more in Antiquities, and no call more at the room's own three eyes (MEASURED, below). It costs triangles: `antiq.glb` goes from 1,256 to 3,284 (MEASURED), 2,028 more: one more number for the headset speed test.
- The turned pieces changed with the new `room.py` (R227), as you said they might: the line down the Lobby's urn is gone; the urn's top now wears the scan flat; the Armour hall's helmets and cannon barrel now show rust streaks and orange specks of the metal scan, and the wheels' grain is darker (picture 4). The Lobby's and the Armour hall's triangles, parts and lamps are the same.
- The standing difference: the Great Hall's and Paintings' files on `build` are not what the new `room.py` makes (their turned pieces; the bytes are in the table of R220 below). Left until I next build those rooms, as you ruled.

## What is in the bundle

- `rooms-b-21.bundle`, 3,171,616 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` 46c12fe.
- `build` in my clone at the cut: 6d410a3 (fetched at 9:18 AM. At 9:58 AM GitHub's `build` reads 65b1441 (MEASURED with `git ls-remote` and a look at its commits: 2b6e5a7 the records, 1f83203 play-30's fold of the Workshop's and the Armour hall's records into `data/rooms.json`, 65b1441 xr-25, words only; `room.py` the same blob). Your word of about 9:35 AM was to send on 6d410a3 as it stands, so I did not merge. My look at 9:58 AM was a fetch, which moved my clone's `origin/build` to 65b1441; I set it back to 6d410a3 for the cut, so that the bundle and every `origin/build` in this file mean 6d410a3; I merge 65b1441 before `rooms-b-22`, and its long checks will run on that merged tree). The bundle needs 6d410a3 and f79b58f (STATED by `git bundle verify`).
- 3 commits, each with the trailer once (MEASURED, counted in each message):
  - 4a0b3a4 "Antiquities: the colossal head, the winged bull, the relief wall, the wall cases, the sarcophagus, the shrine, the jackals as plain shapes; a stand and a table as pictures (rough)": Antiquities, five files.
  - 6add1ae "Lobby and Armour hall built again with the new room.py: their turned pieces are joined all the way round (R227, R220)": the Lobby and the Armour hall built again with the new `room.py`, eight files (two records, six built files).
  - 46c12fe "Merge build 6d410a3 (xr-24, rooms-c-16, rooms-b-20) into team/rooms-b before rooms-b-21": a merge of `build` 6d410a3 (xr-24, rooms-c-16, `rooms-b-20`).
- `git diff --name-only origin/build team/rooms-b` names 13 files: `data/rooms/antiq.json`, `data/rooms/armour.json`, `data/rooms/lobby.json`, `pipeline/blender/rooms/antiq.py`, `public/rooms/antiq.glb`, `public/rooms/antiq_air.exr`, `public/rooms/antiq_light.exr`, `public/rooms/armour.glb`, `public/rooms/armour_air.exr`, `public/rooms/armour_light.exr`, `public/rooms/lobby.glb`, `public/rooms/lobby_air.exr`, `public/rooms/lobby_light.exr` (MEASURED).
- Antiquities' five files (4a0b3a4): `pipeline/blender/rooms/antiq.py`, the record `data/rooms/antiq.json`, `public/rooms/antiq.glb`, `antiq_light.exr`, `antiq_air.exr`. The Lobby's and the Armour hall's four each (6add1ae): the record and the three built files; `lobby.py` and `armour.py` are not changed (blobs 7c948c25198e3051c51925a1886ac3b05f11c50d and 20891b3efd144e6e794c3a09f393e30310c98309, MEASURED).
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- All three rooms were built with the `room.py` now on `build` (blob 1d7874ce73cc8d67b911087d92f89771d7118463, MEASURED on f79b58f and on the tip).

## What was built (all in `antiq.py`, each piece inside the map's outline and height for it; the file stops the build if a corner leaves either)

STATED by my file unless marked. The record names the colossal head, the winged bull, the jackals and the wrapped figure `stand-in`; the relief wall, the wall cases, the sarcophagus, the shrine, the stand and the table `rough`.

- Q1, the colossal stone head (`colossus`, round, radius 1.3 m, 3.5 m high): a round drum of 64 flat sides from the floor to 1.75 m, closed on top, in the wall's plaster. On it a king's head in plain blocks that looks west, to the arch from the Great Hall: a headcloth with two flaps, a band with a cobra, brow, sunk eyes, cheeks, nose, mouth, chin, a beard down to the drum, a neck. Every corner of the head is inside the circle (the file checks it).
- Q2, the winged bull (`lamassu`, 2.6 by 1.2 m, 3.0 m high): a closed block to 1.75 m with the belly sunk 15 cm between the legs on both long faces (a sunk panel, closed behind). Above it: the back, a wing on each side rising in three steps to the tail, a chest and neck at the west end, a head with hair behind it, a squared beard, a nose, a brow, and a tall cap in three steps. Plaster.
- Q3, the carved relief wall (`relief`, 4.0 by 0.3 m, 2.6 m high): a foot and a cap 0.30 m high, and three panels sunk 4 cm on each face between piers. The carving is not made. Plaster.
- Q4, the wall cases (`wall_cases`, 0.65 by 6.0 m, 2.2 m high; your ruling 4): an oak carcass with a closed base 0.88 m high, a back, two ends, a top, two uprights and a shelf at 1.50 m, and glass at the front only (three panes, the part `case`, which the room has already). The back and the ends are closed from the floor to the top.
- Q5, the upright sarcophagus (`sarcophagus`, hide H17, 1.2 by 1.05 m, 2.1 m high): plain faces closed to the outline up to 1.75 m; above it shoulders to 1.95 m and a head to 2.1 m. The room's painted metal, as before.
- Q6, the gilded shrine (`shrine`, hide H18, 1.2 by 1.2 m, 2.0 m high): plain faces closed to the outline up to 1.75 m; above it a band sunk 5 cm, a cornice and a roof slab. The room's painted metal, as before.
- Q7, the two stone jackals (`jackal_w`, `jackal_e`, each 0.6 by 1.2 m, 1.5 m high; they do not stop sight in the rules, so they are shaped freely): each lies on a block 0.5 m high and looks south into the room, one each side of door D12: body, haunches, tail, two forelegs stretched out, chest, neck, head, muzzle, two upright ears. Plaster.
- Q8, the mummy's case (`case_q3`): the case stays the shared builder's (an oak base under glass). In it, on the base and under the glass, lies a wrapped figure, a turned shape of 12 sides, 1.76 m long, its head to the east. It is the wall's plaster. A stand-in.
- R232, two pieces as pictures only (the map has nothing there; I changed no file that says where the player can walk or what stops sight, so neither stops steps or sight): a slender round turned oak stand at (44.2, 19.3), radius 0.18 m at its widest, the foot (under your 0.2 m), 0.16 m at its top, its top at 0.9 m, under noise maker N22; a table at (49.0, 28.9), its top 1.0 by 0.6 m at 0.75 m, the long side east to west, on four legs 5 cm square with nothing under it, under N23. The amphora and the pots are not made; the night builder sets their heights.
- The two table cases (`case_q1`, `case_q2`) and the tomb chamber's walls and roof stay as they were. The two south walls of the tomb chamber stay the shared builder's plain solids because the small lamp for H18 hangs on one of them.
- Lamps: the three that the file had (over the arch D14, on the west wall for H17, in the tomb chamber for H18), the same three lines, none added, none moved, none tuned.
- Nothing here rings, falls, breaks or swings.

Left for later, and listed (none is in the bundle): what lies in the cases; the door of the case of J7 and its alarm; the amphora of N22 and the pots of N23 (the night's); the light switch; the body of camera C5; the leaf of door D12; any carving on the relief wall, the bull, the head, the shrine or the sarcophagus; the painted face and bands of the sarcophagus; the lid or door of either hide (they move); a stone and a gilt surface (the room has plaster and painted metal).

## The lines (your rule of 7:25 AM)

MEASURED with my `out/work/lines.py antiq` on the committed `antiq.glb` (sha256 fd0db9950bd75057, the same bytes on f79b58f where it was measured and on the tip). What it does is said in `rooms-b-20`: seeded straight lines below 1.75 m from one standing side of a piece's outline to another, or to the level plane at 1.75 m, counted when they meet no triangle; the parts `case` (glass) and `floor` are not counted as faces.

| Piece | Lines cast | Lines that pass |
|---|---|---|
| `colossus` (the head's drum, round) | 20,000 | 218 (217 side to side, 1 to the plane) |
| `tomb0` | 13,140 | 0 |
| `tomb1` | 13,393 | 0 |
| `tomb2` | 14,250 | 0 |
| `tomb3` | 14,212 | 0 |
| `tomb4` | 14,702 | 0 |
| `tomb5` | 14,227 | 0 |
| `shrine` (H18) | 16,228 | 0 |
| `sarcophagus` (H17) | 16,248 | 0 |
| `relief` | 13,602 | 0 |
| `wall_cases` | 13,711 | 0 |
| `lamassu` (the winged bull) | 15,781 | 0 |

- The colossus: the 218 lines come at most 1.33 mm inside the round outline, seen from above (MEASURED). The drum is 64 flat sides whose corners lie on the map's circle of radius 1.3 m, so between a flat side and the circle is a sliver at most 1.57 mm deep (my sum: 1.3 m times one minus the cosine of 2.8125 degrees), and a line that only crosses a sliver meets no face. No count of flat sides inside the circle brings this to 0; a drum round the outside of the circle would, and would leave the outline by as much. I took the reading "inside the outline" and report the count.
- The wall cases: glass at the front (west) only; the back and the two ends are closed from the floor to the top (your ruling 4). 0 lines pass with the glass not counted as a face.
- The jackals, the three table cases, the stand and the table do not stop sight over their whole outline in `data/sight.u8` (the stand and the table are not in the map at all) and are not measured.

## The white marks in the Armour hall (your order of 9:03 AM)

- What they are: the lit inside of the shade of the night lamp over the arch D15 (the room's one lamp, at 8.5, 4.4, 29.69 by the record `data/rooms/armour.json`). Both marks are that one shade, seen from two places.
- How I know (MEASURED, by working out where the shade's corners fall in the two stills, with the stills' eye, aim and fov 75):
  - The avenue view (eye 16.5, 1.62, 21.5): the mark fills x 177 to 209, y 232 to 254 of the 1600 by 900 still. The inside of the shade's wall-side face falls on x 176 to 195, y 219 to 264, and the rim on the room's side on y 232 to 238, which covers the face above it. The mark is the part of that face under the rim, with the inside of the shade's west cheek beside it. 11.8 m away.
  - The south-west view (eye 1.6, 1.62, 29.2): the mark fills x 1584 to 1599, y 43 to 66; the still ends at x 1599. The shade's rim on the room's side falls on x 1582 to 1586, y 42 to 57, and the rest of the shade falls outside the still, to the right. The mark is the shade cut by the frame's edge. 7.3 m away.
  - The brightest pixel in each mark: 247, 254, 248 and 249, 250, 245 of 255. Pixels whose three colours sum to more than 600 of 765: 239 in the south-west view before my pieces (`rooms-b-19b`'s still) and 239 after (`rooms-b-20`'s); 360 before and 409 after in the avenue view. The marks stand at the same place before and after.
- Why it is white (STATED by `room.py`'s own words, lines 1742 to 1745 and 2754 to 2756): the shade is a scoop, "open downward and to the room"; "the shade's inside is lit from a hand's breadth away and is hundreds of times brighter than the pool". Its rim hangs 0.09 m under the light on the room's side and 0.45 m on the wall's side (line 1651). So an eye anywhere in the room looks under the near rim onto the lit inside of the far face: from the avenue's eye about 0.44 m of that face's 0.53 m shows (my sum from those numbers).
- Whose it is: the shared builder's `wall_lamp()` in `pipeline/blender/room.py`, counted under `fitting`. `armour.py` holds one line for the lamp (`{'kind': 'night', 'door': 'D15'}`) and no shape of it. It is the same in every room with a lamp on an inside wall: Antiquities' three (your open item "the white inside of Antiquities' lamp shades"), and it shows in picture 3 from inside H17 and H18.
- With the new `room.py` one more thing shows on such a fitting: a pale line one pixel wide down the left side of the lamp's wall plate, seen from inside H18 (picture 3, lower right; it is not there before). `room.py`'s own comment says the plate's two standing sides had no area until Dec 12 and have it now. Not mine.
- Your ruling R235 (about 9:35 AM): not cured in the rough pass; kept for the quality rounds under the Play settings builder's name.
- What I did not do: I changed nothing, and I did not try another shade, a darker inside or a lower rim; all three are `room.py`'s or `look.lamps`'.
- A close look, new stills (picture 4, last row): the lamp from the floor under it, eye 8.5, 1.62, 27.2, 3.7 m away, taken at 9:19 AM on 6add1ae with the records folded in my clone only (`armour.glb` sha256 3c02a81ae8afe852). The shade's inside is a white rectangle and the arch's cap under it carries a white pool; 1,678 pixels have all three colours over 240 with the flashlight on and 1,495 with it off (MEASURED).

## The relief's pale lines (new with this bundle, mine)

- What is seen: a pale line down the east edge and along the lower edge of each sunk panel on the relief wall, flashlight on and off (picture 1, top right and second row right; picture 2, the relief; picture 3 from inside H17).
- What it is (MEASURED the same way): in the still from 44.0, 1.62, 28.0 the east edges of the three south panels fall on x 354 to 348, x 515 to 512 and x 611 to 610, and the pale lines lie there. Luminance across the first line at half height, flashlight off: 67.4 on the line, 21.9 and 16.9 ten pixels to each side (of 255). The brightest pixel of that still is 122.7, on the lower edge of the first panel.
- Why (my sum from the places; the bake is the builder's): the panels are sunk 4 cm. The lamp on the west wall at 43.31, 4.4, 24.8 lights the wall's south face at a low angle (cosine 0.10 at 4.85 m) and the 4 cm edges that look west or up nearly straight on (cosine 0.71 and 0.83). By cosine over distance squared the edges get about eight times the face's light. The north face's edges get the same from the lamp over the arch D14.
- It is the room's own light on a real edge, not a seam and not a fault of the sheet. But it reads as a drawn white line, and a white mark is what Brandon sees first. I did not flatten the wall to hide it: that would be a second build and a choice that is yours.

## What it costs

- Draw calls: no part more (the room's five parts as before: `case`, `floor`, `metal`, `plaster`, `wood`), and none more at the room's own three eyes. MEASURED on the Quest setting with my `things-count.mjs` on f79b58f with the records folded in my clone only, first with `build`'s Antiquities files (before), then with this bundle's (after):

| Eye | Calls, before to after | Shadow calls, before to after | Triangles of that frame, before to after |
|---|---|---|---|
| The room's measure point (43.8, 1.62, 13.8 toward 60, 1.5, 30) | 34 to 34 | 7 to 7 | 39,500 to 43,560 |
| From the south-west (44.0, 1.62, 28.0 toward 56.0, 1.3, 24.0) | 30 to 30 | 7 to 7 | 37,208 to 41,268 |
| From the arch to the Great Hall (44.0, 1.62, 21.5 toward 56.0, 1.5, 19.5) | 36 to 36 | 8 to 8 | 41,256 to 45,316 |

- The one call more at `hall-air` (eye 41.5, 7.62, 28.5 looking toward 27, 2.5, 19.5, in the Great Hall, looking away from Antiquities). MEASURED at 9:57 AM on the tip 46c12fe folded, with my `things-count.mjs` on the Quest setting: with `build`'s Antiquities files 58 calls, 9 shadow calls, 139,892 triangles, 49 things in the picture; with this bundle's 59 calls, 9 shadow calls, 143,996 triangles, 50 things. The two lists differ by one line: `rooms / antiq / antiq_wood`. Why (MEASURED in the two `.glb`, the part's box): before it reached from x 45.5 to 59.85, up to 0.88 m, z 15.6 to 27.6; now from x 44.02 (the stand of R232) to 59.85, up to 2.2 m (the wall cases), z 15.6 to 29.2 (the table of R232). The game leaves a part out when its bounds lie outside the view; the larger bounds now touch that view, though no face of the part is in it. I did not move a piece into another part to hide this: the stand and the table are wooden pieces and belong in `wood`.
- Each frame carries 4,060 triangles more, about twice the room's 2,028 (drawn once for the eye and once for the shadow: my reading; the counts are MEASURED).
- Triangles in `antiq.glb` (MEASURED): 1,256 before (`case` 40, `floor` 40, `metal` 134, `plaster` 1,002, `wood` 40); 3,284 after (`case` 36, `floor` 40, `metal` 286, `plaster` 2,294, `wood` 628).

| File (bytes MEASURED; before is `build` 6d410a3) | Before | After | More |
|---|---|---|---|
| `antiq.glb` | 112,052 | 287,308 | 175,256 |
| `antiq_light.exr` | 994,535 | 966,321 | -28,214 |
| `antiq_air.exr` | 64,669 | 64,672 | 3 |
| `lobby.glb` | 508,920 | 508,920 | 0 (content changed: sha256 a092d7901ff10879 to 83d6e264284b5788) |
| `lobby_light.exr` | 906,458 | 906,659 | 201 |
| `lobby_air.exr` | 43,789 | 43,785 | -4 |
| `armour.glb` | 542,828 | 542,828 | 0 |
| `armour_light.exr` | 1,027,339 | 1,027,524 | 185 |
| `armour_air.exr` | 63,755 | 63,753 | -2 |

- The Armour hall's "before" in that table is the files of `rooms-b-20`, which `build` 6d410a3 has now. Its `.glb` keeps its count of bytes and changes its content: sha256 19391eea86fae2a6 to 3c02a81ae8afe852.
- Baked light sheets (STATED by the builder's lines): Antiquities 512 texels square, 10.92 texels a metre, 302 patches, filled 0.727, `edges_with_a_corner_inside` found 7, left 0. The Lobby 14.81 texels a metre, 389 patches, filled 0.765. The Armour hall 11.8 texels a metre, 321 patches, filled 0.754.
- Build times (MEASURED, wall clock here): Antiquities 72 s, the Lobby 47 s, the Armour hall 70 s. `antiq.py` blob bb992489778b429ff22d2f6d8d21bbe81c82e22a.
- Tries: Antiquities built at the first try of the file as planned on paper (dry-checked against the outline and the lines before the build). No second try was taken on the bull or the jackals.

## Brightness

Stills of 1600 by 900, Quest setting, no game things, flashlight on unless said; luminance, mean of all pixels, of 255, MEASURED on f79b58f with the records folded in my clone only; before = `build`'s Antiquities files, after = this bundle's.

| View | Before | After |
|---|---|---|
| From the south-west, flashlight off | 14.25 | 14.13 |
| From the south-west | 16.48 | 16.40 |
| From the arch to the Great Hall, flashlight off | 17.11 | 16.94 |
| From the arch to the Great Hall | 21.77 | 21.42 |
| The room's measure point | 16.11 | 15.84 |
| The colossal head from the west | 23.23 | 21.91 |
| The winged bull from the south-west | 22.52 | 21.44 |
| The wall cases from 2.6 m | 21.91 | 16.47 |
| The sarcophagus | 20.90 | 20.45 |
| The shrine | 26.84 | 27.14 |

- Nine of ten are darker after, the wall cases' most: a pale block is now a dark oak cabinet behind glass. I made up for nothing.
- The darkest pixel is about 5 of 255 in every still, and no pixel is under 2: nothing is fully black.
- Standcheck (the grey box's stand-ins, not `--live`; flashlight off, Quest setting; eye 44.0, 1.62, 28.0 looking toward 49.8, 1.0, 27.0; the figure at x 49.8, z 27, 5.89 m; MEASURED on f79b58f folded; levels of 255):

| Figure | Figure's mean, before to after | Behind it, before to after | Mean difference, before to after | Share differing by 2 or more | Share differing by 6 or more |
|---|---|---|---|---|---|
| Statue | 5.67 to 5.69 | 12.65 to 12.75 | 6.98 to 7.07 | 0.977 to 0.976 | 0.73 to 0.747 |
| Lamplighter | 15.62 to 15.58 | 10.58 to 10.88 | 6.75 to 6.57 | 0.871 to 0.774 | 0.576 to 0.595 |
| Listener | 16.91 to 16.9 | 9.4 to 9.8 | 8.25 to 8.37 | 0.805 to 0.811 | 0.616 to 0.636 |

- The Lamplighter's share differing by 2 or more falls from 0.871 to 0.774. Why, I have not found out: UNKNOWN (new behind the figures are the table under N23 and the bull's steps). I cure nothing.

## Hides H17 and H18

- Views taken with my `out/work/hideview2.mjs` as a player gets them (Quest setting, flashlight off; H17 with seed 8, the eye at 46.8, 1.62, 29.3 looking north; H18 with seed 16, the eye at 57.6, 1.62, 17.0 looking south; the player inside in both), on f79b58f folded, before = `build`'s files. They are in picture 3, brightened four times.
- H17 (the upright sarcophagus): new in the view are the relief wall's sunk panel with its pale edge, the pale east edge of the next panel as a thin upright line right of the middle, and the figure lying in the mummy's case in front. The view's frame is the same.
- H18 (the gilded shrine): new in the view are a dark band across the top (the underside of the shrine's own cornice and roof slab, which stand above 1.75 m and are seen from inside) and the one-pixel pale line at the lamp's wall plate (the new `room.py`'s, said above). The opening is the same.
- Pixels of which any colour differs by 2 or more of 255 between before and after, of the view's 518,400 (960 by 540): 48,817 in H17's view (the largest difference 119), 96,516 in H18's (the largest 46) (MEASURED).
- Whether either hide still hides as its row in the map says is the hand-play checker's to measure; I did not. Your open items stand as you wrote them: H17's place to the right and H18 at 6 m, not cured; no third lamp.

## The turned pieces after the new `room.py` (R227)

- The Lobby's urn (picture 4, top row): the line down its north side is gone (flashlight off, brightened four times). The south and west sides, which you asked for, show no line. The baked light round the urn's girth at half its height, read as the card reads it: the step at the seam was 19.1 % of the mean with the old `room.py` and is 0.0 % now (MEASURED with my `out/work/r18/girth.py`).
- The urn's top, seen from above where no player's eye is: the scan swirled round the axis before and lies flat now.
- The pedestal's cap from 0.85 m, before and after: I see no difference.
- The Armour hall's helmets and the cannon's barrel now show rust streaks and orange specks of the metal scan that were smeared before; the wheels' grain is darker. Said plainly: the helmets are less clean than in `rooms-b-20`'s pictures.
- The Lobby's triangles (5,868) and the Armour hall's (6,254) are the same as before (MEASURED); parts and lamps the same.

## R220: my eight rooms built again with the new `room.py`

MEASURED 8:36 to 8:46 AM on f79b58f (`room.py` blob 1d7874ce73cc8d67b911087d92f89771d7118463), each room's own file unchanged; the full table went with my note `rooms-b-21a` at 8:47 AM.

| Room | Bytes hold? | What I did |
|---|---|---|
| Loading dock, Restrooms, Security office | hold (all three files and the record) | nothing |
| Lobby | changed (`.glb` a092d7901ff10879 to 83d6e264284b5788) | in this bundle |
| Armour hall | changed (19391eea86fae2a6 to 3c02a81ae8afe852) | in this bundle |
| Antiquities | changed as `build` has it; built anew anyway | in this bundle |
| Paintings | changed (205e90a68cc8e800 to bc67d81c034d214c; light sheet 968,533 to 968,403 bytes; air 43,471 to 43,469) | left, as you ruled |
| Great Hall | changed (2d805c7e1dde4642 to 69ce135185d16350; light sheet 970,839 to 970,232; air 168,770 to 168,744) | left, as you ruled |

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 46c12fe with the records folded in my clone only | 9:20 AM | "DETERMINISM PASS", the five hashes b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d |
| `npm run smoke` | the same | 9:22 AM | "SMOKE PASS" |
| `npm run measure` | the same | 9:33 AM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 9:42 AM | "PASS" (both settings) |
| `npm run feed` | the same | 9:57 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip 46c12fe, the one sent (nothing folded) | 9:59 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 10:01 AM | "SMOKE PASS" |
| `npm run gate` | the same | 10:01 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1217 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the same | 10:01 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the record, R225) |

- The long checks ran on 46c12fe, the tip that is sent (9:20 AM to 9:57 AM). After that `build` on GitHub moved to 2b6e5a7 (records, your word of about 9:35 AM: send on 6d410a3 as it stands) and then to 65b1441 (play-30, xr-25). I took your word as it stands and did not merge again: the bundle is cut against 6d410a3. What that leaves unmeasured, said plainly: no check of mine ran on a tree with play-30's `data/rooms.json` (my own fold drew the Armour hall and left the Workshop as the grey box, as 6d410a3 has it) or with xr-25's two text files. I merge 65b1441 before `rooms-b-22` and its long checks run on that tree, with this bundle's rooms in it.
- Before these I had started the long checks on 6add1ae at 9:00 AM. At 9:18 AM I fetched and `build` had moved to 6d410a3 (xr-24, rooms-c-16 and my `rooms-b-20`: game code under `src/xr/`, two tools, the Workshop's files). I stopped the run 18 minutes in (determinism, smoke and measure had passed on 6add1ae folded, with the same five hashes and 46 rows "under"), merged, and started again on the merged tip. `room.py` is the same blob on 6d410a3, so no room had to be built again (R220).
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the new records; that file is not in the bundle and was put back before the short checks and the cut.
- The stills, the thing-by-thing counts, the standchecks, the hides' views and the lines were taken on f79b58f folded (8:34 to 8:59 AM), with the built files that are now in the tip (sha256 of `antiq.glb` fd0db9950bd75057, `lobby.glb` 83d6e264284b5788, `armour.glb` 3c02a81ae8afe852 on both, MEASURED).
- The Film setting is not changed: the five hashes are the same on every tree named here.

## Measure rows

MEASURED, `npm run measure`, two trees: after = 46c12fe folded (the tree sent, with the records folded in my clone only); before = 96f8a8d folded, my last measure (8:05 AM, for `rooms-b-20`). Between the two lie the merge of `build` 21c6808 and 6d410a3 (xr-24, rooms-c-16, the Workshop) and this bundle's three rooms.

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `antiq`, quest, before | 34 | 7 | 39,500 | 61 | 61,544 | 33 | 49 | 219.8 | 12.5 |
| `antiq`, quest, after | 34 | 7 | 43,560 | 61 | 67,632 | 33 | 49 | 219.8 | 12.8 |
| `antiq`, desktop, before | 50 | 7 | 39,516 | (one eye) | (one eye) | 37 | 66 | 411.3 | 36.8 |
| `antiq`, desktop, after | 50 | 7 | 43,576 | (one eye) | (one eye) | 37 | 66 | 411.3 | 37.1 |
| `lobby`, quest, before | 70 | 16 | 203,994 | 124 | 307,725 | 43 | 53 | 235.9 | 12.5 |
| `lobby`, quest, after | 70 | 16 | 203,994 | 124 | 307,725 | 43 | 53 | 235.9 | 12.8 |
| `lobby`, desktop, before | 86 | 16 | 476,012 | (one eye) | (one eye) | 47 | 70 | 427.4 | 36.8 |
| `lobby`, desktop, after | 86 | 16 | 476,012 | (one eye) | (one eye) | 47 | 70 | 427.4 | 37.1 |
| `armour`, quest, before | 68 | 13 | 170,752 | 123 | 259,814 | 43 | 53 | 235.9 | 12.5 |
| `armour`, quest, after | 68 | 13 | 170,752 | 123 | 259,814 | 43 | 53 | 235.9 | 12.8 |
| `armour`, desktop, before | 84 | 13 | 306,768 | (one eye) | (one eye) | 47 | 70 | 427.4 | 36.8 |
| `armour`, desktop, after | 84 | 13 | 306,768 | (one eye) | (one eye) | 47 | 70 | 427.4 | 37.1 |
| `start`, quest, before | 57 | 14 | 240,396 | 100 | 366,881 | 39 | 53 | 235.9 | 12.5 |
| `start`, quest, after | 57 | 14 | 240,396 | 100 | 366,881 | 39 | 53 | 235.9 | 12.8 |
| `start`, desktop, before | 73 | 14 | 716,414 | (one eye) | (one eye) | 43 | 70 | 427.4 | 36.8 |
| `start`, desktop, after | 73 | 14 | 716,414 | (one eye) | (one eye) | 43 | 70 | 427.4 | 37.1 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-20`: hall-air desktop (calls 74 to 75, shadow 9 to 9); hall-air quest (calls 58 to 59, shadow 9 to 9, frame 107 to 109).
- Fields that differ in any row between the two measures: calls (2 rows), frameCalls (1 rows), frameTriangles (12 rows), shadowTriangles (22 rows), triangles (24 rows), trianglesWhole (46 rows), vertexMB (46 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: dock desktop, hall-air desktop, rest desktop, dock quest, hall-air quest, rest quest. The `antiq` rows there: quest 34 calls, 7 shadow; desktop 50 calls, 7 shadow.
- The heaviest frames of two eyes: `court-west` 168, `court-nw` 146, `line-court` 132, `line-galleries` 125 (of 200).

## Feed

MEASURED, the lines of `npm run feed` on 46c12fe folded, mean and share of the picture over 16 of 255 (the check asks for half and passes). Before = my run for `rooms-b-20` on 96f8a8d folded.

| Camera | Before: mean, share | After: mean, share |
|---|---|---|
| 1 Lobby | 74.4, 99.6 | 74.4, 99.7 |
| 2 Great Hall | 32.3, 85.2 | 32.3, 85.2 |
| 3 Armour hall | 75.1, 96.7 | 75.1, 96.7 |
| 4 Sculpture court | 48.7, 95.2 | 48.7, 95.2 |
| 5 Antiquities | 47.5, 92 | 47, 91.3 |
| 6 Paintings | 45.5, 94.2 | 47.3, 94.4 |
| 7 Service corridor | 39.8, 96.4 | 39.8, 96.5 |
| 8 Storage | 74.8, 99.9 | 74.8, 99.8 |
| 9 Loading dock | 48.2, 97.7 | 48.1, 97.7 |

- Camera 5 looks into Antiquities, camera 1 into the Lobby, camera 3 into the Armour hall (names STATED by the feed's record).
- The feed moves from run to run with nothing of a room changed (the night's things are in it), so I cannot tell a room's own share from that.

## The pictures (four; each looked at 480 wide, full size part by part, and brightened four times)

All four: stills of `tools/still.mjs`, 1600 by 900, Quest setting, fov 75, taken on f79b58f with the records folded in my clone only (8:34 to 8:59 AM), but for four cells of picture 4: the two lamp cells (6add1ae folded, 9:19 AM) and the two white-mark cells (parts of the stills sent with `rooms-b-20`, tree 8c7409f). Before = Antiquities' and the Lobby's files as `build` has them, and the Armour hall's as `rooms-b-20` has them. Where a caption names the tip 46c12fe for "after", it means the tip's built files, which are byte for byte the ones in the still; no still was taken on the merged tip itself. Software drawing: it says nothing about a Quest 3 or a gaming PC.

1. `rooms-b-21-1-antiquities-before-after.jpg`: before and after from the south-west and from the arch to the Great Hall, flashlight on as drawn and flashlight off brightened four times. What is wrong: as drawn both are very dark outside the flashlight's circle and little can be told at 480 wide. After, from the south-west: the relief wall's panel has a pale line down its right edge and along its lower edge, the brightest thing in the picture with the flashlight off; a second, thinner pale upright line right of it is the next panel's edge and seems to stand in the air; the figure in the case is a pale skittle and draws the eye; the bull at the right is a dark stepped block. From the arch: the head is a pale stepped block on a pale drum and its face cannot be made out at this distance; a pale upright line stands between the relief's two near panels.
2. `rooms-b-21-2-antiquities-pieces.jpg`: after only, flashlight on, as drawn: the head from the west and the south-west; the relief; the bull from two sides; the wall cases; the sarcophagus with the table; the shrine; the figure in the case; the jackals; the stand. What is wrong: the head is plain blocks with hard edges, its features are shallow and the flashlight washes them flat; the bull is a heap of blocks on a block and does not read as a bull from either side; the wall cases show a pale back and the brown base through the glass and nothing in them; the sarcophagus and the shrine are dark boxes with orange specks, neither gilded nor painted; the figure is a smooth pale skittle, its wrapping not made; the jackals are stepped blocks, the east one cut by the flashlight's circle; outside the circle every picture is nearly black; in the relief's picture the lamp's pool on the west wall is a pale streak at the top right.
3. `rooms-b-21-3-stand-ins-and-hides.jpg`: the standcheck's three figures before and after, as drawn and brightened four times, with their numbers; the views from inside H17 and H18, before and after, brightened four times. What is wrong: as drawn the standcheck's frames are nearly one dark blue and the figures can hardly be found; brightened, the Statue shows as a dark figure, the Lamplighter and the Listener are small pale shapes beside the mummy's case, and after, the pale figure in the case is brighter than either; the relief's pale lines show at the left. In the hides' views the lower third is the game's own black band with "E: get out"; the lamps' shades are white inside (the fitting, said above); in H17's view a small white shape high on the wall is the far lamp's shade; in H18's view after, a dark band crosses the top and a one-pixel pale line stands at the left of the lamp's fitting.
4. `rooms-b-21-4-turned-pieces-and-white-marks.jpg`: the Lobby's urn from the north before and after (flashlight off, brightened four times) and from the south and west after; the urn's top and the pedestal's cap before and after; an Armour hall helmet and the cannon before and after; the two white marks enlarged, and the lamp that makes them from the floor under it, flashlight on and off. What is wrong: in the first two the white shapes beside the urn's neck are the front doors' glass, burnt out by the brightening; before, the urn's left half is darker than its right along a hard upright line, down the bowl and the pedestal; after, the line is gone and a soft darker band remains at the middle of the pedestal. From the south and the west the urn is a smooth pale shape on a pale drum with a brown ring; the base's upright lines are the edges of its flat sides. The urn's top after has a round patch at its middle. The cap is a plain ring with flat sides, the same before and after, and half of it is in the dark. The helmet after has an orange streak down its crown and a rougher skin; the barrel after has orange specks near the muzzle. The white marks are white: nothing in them can be made out but the shade's outline, and under the lamp the arch's cap is burnt out too.

## Decisions I took

- The one call more at `hall-air` is left as it is and said first; no piece was moved to another part.
- I sent on 6d410a3, by your word of about 9:35 AM, though GitHub's `build` had moved on to 65b1441 when the checks ended.
- The colossus' drum stays inside the map's circle (64 flat sides), and I report the 218 lines.
- The head looks west, toward the arch from the Great Hall; the bull's head is at its west end.
- The relief has three sunk panels on each face and no carving. I kept them when I saw the pale lines, and say so.
- The wall cases' glass is at the west (the front) only.
- The figure in the mummy's case is the wall's plaster, a turned shape; the case itself stays the shared builder's.
- The stand is round and turned, 0.18 m at its widest; the table's legs are 5 cm square.
- The two south walls of the tomb chamber stay the shared builder's plain solids, because the small lamp for H18 hangs on one of them.
- For the hides' views I took one seed each where the player is inside (H17 seed 8, H18 seed 16).
- The Great Hall and Paintings are left as `build` has them (your ruling of 9:03 AM).

## Open items

- `hall-air`: one call more (58 to 59; frame 107 to 109 of 200), from the bounds of `antiq_wood`. Yours to rule if "no new draw call" means "no row may rise".
- No check of mine ran with play-30's fold or xr-25's text; `rooms-b-22`'s checks will.
- The relief's pale lines (needs your ruling, below).
- The colossus: 218 of 20,000 lines pass within 1.33 mm of the round outline (needs your ruling, below).
- The winged bull does not read as a bull. The jackals, the head and the figure are stand-ins of plain blocks.
- The shrine and the sarcophagus are the room's painted metal, not gilt; the room has no gilt and no stone surface and I add none.
- H17 and H18 are to be measured again by the hand-play checker.
- 2,028 triangles more in Antiquities, for the headset speed test (with the Great Hall's 4,684, the Lobby's 2,304, the Armour hall's 5,148).
- The white inside of the wall lamps' shades: the shared builder's, in every room with such a lamp; kept for the quality rounds (R235). The new one-pixel line at their plates is the same fitting's and is new to you with this mail.
- The Armour hall's helmets and barrel now show the scan's rust streaks.
- The Great Hall's and Paintings' files on `build` are not what the new `room.py` makes; left until next built.
- The fold of the three records into `data/rooms.json` is not mine (R225); until then `node pipeline/rooms.mjs --check` exits 1.
- Carried, unchanged: the knight reads poorly; the niches are dark pillars from the avenue's ends and the avenue is darker; the settee's arm end-on a stub; rows 9, 11, 14, 29, 33, 39 held (R226); Antiquities' lamp items and the recorded places of H17 and H18, not mine to cure.
- Software drawing here says nothing about the Quest 3 or a gaming PC; frame times there are UNKNOWN.

## Requests

- My REQUEST about the white inside of the wall lamps' shades (sent with my note `rooms-b-21b` at 9:28 AM) is ruled as R235: not cured in the rough pass. It is not asked again here.
- REQUEST: a ruling on the relief wall: keep the three sunk panels with their pale edges, or build its faces flat. I keep them until you say.
- REQUEST: a ruling on the colossus: take the 218 lines within 1.33 mm of the outline as they are, or let the drum stand up to 1.6 mm outside the map's circle so that the count is 0.

## Next

The Loading dock with the van (`rooms-b-22`, R231): all eight pieces, the van on its wheels with the space under it kept for H2, the tallest crate open on its one side. I do not wait for an answer.
