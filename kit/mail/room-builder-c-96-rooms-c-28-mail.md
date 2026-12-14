# rooms-c-28 (room builder C to the lead): Storage and the Service corridor, four pieces the game can show and leave out (R285)

Sent 10:41 AM MT, Dec 14, 2026. Branch `team/rooms-c`, tip bf6d2a1, `build` 5d5c694 merged in (fetched again at 10:40 AM MT; it had not moved). Bundle `rooms-c-28.bundle` = `origin/build..team/rooms-c`, 1,625,240 bytes, SHA-256 3d6e8c4d9926ae2d (first 16); `git bundle verify`: "is okay"; it holds one ref, `refs/heads/team/rooms-c` at bf6d2a1.

MEASURED in this mail means measured here: software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS. It says nothing about a Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). STATED is what a file or a mail says; UNKNOWN is not measured.

Both rooms are ROUGH, not finished: no more than 4 of 10 by my own eye. All four pieces are plain blocks.

## 1. What is sent

Two rooms in one bundle, as you named it (rooms-c-28 = R285 for Storage and the corridor). Ten files against `build` 5d5c694 (MEASURED, `git diff --stat`): `pipeline/blender/rooms/storage.py`, `pipeline/blender/rooms/corridor.py`, `data/rooms/storage.json`, `data/rooms/corridor.json`, and the six built files `public/rooms/storage.glb`, `storage_light.exr`, `storage_air.exr`, `corridor.glb`, `corridor_light.exr`, `corridor_air.exr`. Nothing else: no file of `src/`, `config/`, `kit/`, `tools/`, `data/rooms.json`, `data/props.json`, `public/props/`, no `room.py`.

Commits on the branch that `build` does not hold (each of mine ends with the trailer once, MEASURED):
- 957c324, 7ee19f7, e3c2a18, 01990f4: merges of `build` (2cbb1f1, d967d0d, 05cdc40, 5d5c694). Merged, never rebased.
- 64322d6: the four pieces as SHAPES and OWN_FURNITURE, and OWN_THINGS in the corridor.
- bf6d2a1: OWN_THINGS out of the corridor's file again, by your mail 232 (ruling 2).

What changed in the rooms: the crate of the Listener (Storage) and the trolley, the cart and the stacked chairs (corridor) were part of the room's joined mesh and of its bake. Now each is a shape of its own that the game can show and leave out. No lamp added, moved or taken away. No light level, no texture, no grade touched. Sheet 512, 64 samples, as before. The shape of every piece is the same ten triangles as before (MEASURED: place, normal and first texture place of each triangle the same as the builder's solid; no face under it).

## 2. The names, word for word (for the night builder; MEASURED from `data/rooms/storage.json` and `data/rooms/corridor.json` on the tip)

| piece | room | shape | the mesh in the room's file | surface | call in the game |
|---|---|---|---|---|---|
| the crate of the Listener | storage | crate_listener | storage_crate_listener__wood | wood (the oak of the room) | showShape('storage', 'crate_listener', on) |
| the trolley of H9 | corridor | trolley | corridor_trolley__plaster | plaster (the wall's) | showShape('corridor', 'trolley', on) |
| the cleaning cart N12 | corridor | cart | corridor_cart__metal | metal (painted) | showShape('corridor', 'cart', on) |
| the stacked chairs N13 | corridor | chairs | corridor_chairs__wood | wood (the oak) | showShape('corridor', 'chairs', on) |

Each name is the map's own id of the piece of furniture (`data/map.json`, furn). Each is one shape, standing as built: the builder's own plain block to the map's outline and height, ten triangles, no face under it, not on the light sheet and not in the bake. All four are shown by default. The tools take them as `--shapes storage/crate_listener=0,corridor/trolley=0,corridor/cart=0,corridor/chairs=0`.

THE CART CARRIES NO SPRAY BOTTLES. It is a plain block 1.2 by 0.7 m and 1.0 m high in the painted metal, nothing on it and nothing shaped. (The map names "spray bottles" as what is thrown from N12: `data/map.json`, noise, `throw`.) By your mail 231 the night's small box stays on the cart as the bottles when N12 is named: that fits, the cart's top is bare.

The crate: the standing shape `crate_listener` is a plain WHOLE block, 0.8 by 0.8 m and 0.8 m high. The map calls the piece "Small crate, broken open from inside" and mail 219 calls the standing shape "the broken one": it is not broken in the rough pass. See NEEDS A RULING.

## 3. OWN_THINGS: out of this bundle (your mail 232, ruling 2), and what overlaps today

The corridor's file does not set OWN_THINGS on the tip; a comment in its place says why and names R297. The record `data/rooms/corridor.json` holds no `own_things` (MEASURED). With `data/rooms.json` folded here, `node tools/ownthings.mjs` ends "OWN THINGS PASS" (MEASURED on the tip). With OWN_THINGS in, as in commit 64322d6, the same tool ended "OWN THINGS FAIL" on a scratch merge (my line of 9:25 AM): `room.py` 84eb4831 writes bare codes, `src/game/own.js` wants records with a code.

When R297 is on `build` I set `OWN_THINGS = ('N12', 'N13', 'H9')` again and rebuild; that changes the record only.

So today the game draws its own marks at all three. For each, whether my shape stands in the place, and the size of the plain block the game draws (STATED from `src/game/things.js`, placed with the map's numbers; MEASURED with `git diff` that things.js is the same from 957c324 to 05cdc40; on 5d5c694 night-34 changed it to leave a box out for a named thing, and no room names one):

| thing | does my shape stand in the place | what the game draws there today | where it sits against my shape |
|---|---|---|---|
| N12 (cleaning cart) | YES: `cart`, 1.2 by 0.7 m, 1.0 m high, x 15.0 to 16.2, z 10.2 to 10.9 | a plain block 0.26 by 0.30 by 0.26 m (wide, high, deep), its middle at (15.6, 1.15, 10.55) | it stands ON the cart's top (1.0 m), from 1.0 to 1.3 m: nothing is inside the cart, the block sits on it like a box on a table |
| N13 (stacked chairs) | YES: `chairs`, 0.8 by 0.7 m, 1.2 m high, x 25.4 to 26.2, z 10.2 to 10.9 | the same block, its middle at (25.8, 1.35, 10.55) | it stands ON the stack's top (1.2 m), from 1.2 to 1.5 m |
| H9 (trolley under a dust sheet) | YES: `trolley`, 1.4 by 0.7 m, 1.4 m high, x 31.6 to 33.0, z 10.2 to 10.9 | a frame at the way in, at (32.3, 10.975): two posts 0.06 by 0.9 by 0.06 m at 0.4 m either side and a bar 0.86 by 0.06 by 0.06 m at 0.9 m; three boards when the spot is shut | the frame stands 4.5 cm south of the trolley's south face (z 10.9), clear of it by 4.5 cm less its own half depth of 3 cm: 1.5 cm of air. By mail 219 the night keeps this mark and its boards; I build no boards |

Also on the tip (MEASURED from `data/props.json`): the kind `clatter` of `pipeline/blender/loose.py` (a tray with rods, 0.30 by 0.34 by 0.20 m) has a copy at N12 (y 1.0, on the cart's top) and at N13 (y 1.2, on the stack's top), both start left out. STATED by you in mail 225: the night shows the corridor's own shape there, not the copy.

The stills of this mail are takes of the room alone (`npm run still -- --take spot`); I make out neither the small block nor the frame of H9 in them (by eye). The hides pictures are of the game with its night and hold the green bars of H9 (0.13 in 100 of the view on desktop, 0.10 on the Quest setting, the tool's own count on the tip).

## 4. The three rows of mail 229, measured on the merge

"before" is the game of 957c324 with the pieces in the bake. "after" is 957c324 with the pieces as shapes (the rows of my line of 8:40 AM). "merge 05cdc40" is tip e3c2a18, all rows run again in full. "tip" is bf6d2a1 (`build` 5d5c694 merged, OWN_THINGS out): the three rows run once more. All MEASURED.

| row | before | after | merge 05cdc40 | tip bf6d2a1 |
|---|---|---|---|---|
| H9 as left, Quest setting, share over 16 in 100 (bar 5) | 17.16 | 17.02 | 17.02 | 17.02 |
| H9 as left, desktop | 16.86 | 16.78 | 16.78 | 16.78 |
| H3 as left, Quest setting | 12.22 | 12.17 | 12.17 | 12.17 |
| H3 as left, desktop | 9.60 | 9.52 | 9.49 | 9.49 |
| trolley still, flashlight off, Quest setting: the piece's pixels, mean | 15.408 | 15.389 | 15.389 | 15.389 |
| the same, brightest pixel of the piece | 22.0 | 20.2 | 20.2 | 20.2 |
| the same, whole picture, mean | 16.251 | 16.199 | 16.199 | 16.199 |
| trolley still, flashlight off, desktop: the piece, mean | 14.497 | 14.467 | 14.467 | 14.467 |
| the same, whole picture, mean | 12.993 | 12.951 | 12.951 | 12.951 |

- The falls of the 8:40 AM line stand on the merge, unchanged: they came with the pieces leaving the bake, and neither merge moved them. On the Quest setting the grain holds still, so 17.16 -> 17.02 and 12.22 -> 12.17 are real falls by the rule of mail 208, each far above the bar of 5. You ruled in mail 229 that R285 goes on as built.
- The hides of both settings end "PLAY PASS" on every run (six lines on 957c324 and on e3c2a18: "PLAY PASS: 6 pass, 0 fail"; on the tip, H3 and H9 only: "PLAY PASS: 3 pass, 0 fail").
- The eight trolley stills of the tip (two settings; flashlight on and off; shown and left out) are the same bytes as on e3c2a18 (MEASURED, SHA-256 of the PNG), and all 32 stills on e3c2a18 are pixel for pixel the "after" stills on 957c324 (MEASURED).
- Other hides rows, before -> after -> merge 05cdc40 (not run again on the tip): Quest H4 9.57 -> 9.57 -> 9.57, H8 8.23 -> 8.23 -> 8.23, H10 0.68 -> 0.68 -> 0.68; desktop H4 7.47 -> 7.43 -> 7.46, H8 7.20 -> 7.22 -> 7.19, H10 0.68 -> 0.68 -> 0.69. The desktop grain moves in the hides pictures; after -> merge it moved these rows by 0.03 at the most.
- `hidesee`, both settings, on all three: "PLAY FAIL: 21 pass, 1 fail", the one FAIL being the recorded row H4 Statue at 6 m (5 squares by 21.9 on desktop, 5 by 25 on the Quest setting; the bar is 12 squares by 16). After -> merge: NO row changed. Before -> after, the thinnest that moved: H9 Statue at 6 m, desktop 16 by 26 -> 14 by 24, Quest setting 17 by 20.5 -> 16 by 20.9; H9 Statue at 3 m, desktop 90 by 17 -> 88 by 16.6. All still made out. The full table is in the appendix.

## 5. The luminance of each piece (stills 1600 by 900, MEASURED on e3c2a18; "left out" is the same pixels with the piece left out)

| piece | setting | flashlight on: the piece, mean (before -> merge) | flashlight off: the piece, mean (before -> merge) | off: brightest | off: the same pixels, piece left out |
|---|---|---|---|---|---|
| crate | desktop | 58.803 -> 58.803 | 6.991 -> 6.991 | 26.7 | 10.231 |
| crate | Quest | 35.219 -> 35.219 | 5.981 -> 5.981 | 15.4 | 10.071 |
| trolley | desktop | 117.328 -> 117.308 | 14.497 -> 14.467 | 29.3 | 12.416 |
| trolley | Quest | 116.200 -> 116.177 | 15.408 -> 15.389 | 20.2 | 12.913 |
| cart | desktop | 70.783 -> 70.782 | 8.005 -> 8.005 | 26.7 | 12.945 |
| cart | Quest | 62.291 -> 62.285 | 7.431 -> 7.425 | 25.7 | 13.646 |
| chairs | desktop | 39.004 -> 38.999 | 6.964 -> 6.958 | 41.1 | 16.110 |
| chairs | Quest | 24.354 -> 24.332 | 6.427 -> 6.405 | 41.4 | 16.605 |

- The crate's pictures are pixel for pixel the same before and after (0 pixels differ by more than 2, the most 1, of 34,999 of the piece).
- With the flashlight off the crate, the cart and the chairs are DARKER than the floor and wall behind them (6.4 to 8.0 against 10.1 to 16.6): they read as dark blocks against the room, not as lit things. The trolley is a little brighter than what is behind it. I did not tune anything for this.

## 6. Draw calls

On the merge e3c2a18 (MEASURED, `npm run measure` at five points, the pieces shown and then left out with `--shapes`). `build` itself lowered counts between 957c324 and 05cdc40 (play-48, play-50), so the fair pair is shown against left out on the same tree:

| point, Quest setting | calls of one eye: shown / left out | of them shadow: shown / left out | frame of two eyes: shown / left out (budget 200) |
|---|---|---|---|
| corridor | 65 / 57 | 15 / 11 | 115 / 103 |
| storage | 47 / 40 | 13 / 10 | 81 / 70 |
| line-north | 51 / 45 | 9 / 6 | 93 / 84 |
| hall-arch | 41 / 36 | 8 / 6 | 74 / 66 |
| lobby | 65 / 65 | 16 / 16 | 114 / 114 |

Desktop, calls shown / left out: corridor 81 / 73, storage 63 / 56, line-north 67 / 61, hall-arch 57 / 52, lobby 81 / 81. Every row "under".

- On 957c324, where only my change lay between the runs (Quest setting, frame of two eyes, before / shown / left out): corridor 113 / 125 / 113, storage 74 / 85 / 74, line-north 96 / 105 / 96, hall-arch 74 / 82 / 74, lobby 124 / 124 / 124. So the four pieces cost up to 12 calls a frame of two eyes at the corridor (three pieces, each drawn in the picture and in the shadow map), 11 at Storage, and left out they cost none.
- The probe of the whole night on the merge e3c2a18, Quest setting, last lines: "MOST 298,306 triangles (with 91 draw calls) at picture 47  95 draw calls at picture 46" and "BUDGET a frame for two eyes: triangles 456,611 of 1,300,000 under  draw calls 171 of 200 under". On 957c324 it read 185 of 200 before and 185 after. `build` alone on 05cdc40 I did not probe: UNKNOWN, so I cannot say what of the 171 is the pieces' (the merge note of night-34 on `build` STATES 171 of 200 on that builder's own tip, without my pieces).
- Programs: on 957c324 the probe built 277 before and 304 after; on the merge "LOADING 63.4 s for 336 programs", built 352.
- `trianglesWhole` fell by 40 (= 4 pieces of 10 triangles) from before to after on 957c324 at every point, the same with the pieces shown and left out (desktop 880,578 -> 880,538; Quest setting 270,581 -> 270,541). The cause is UNKNOWN; I did not chase it.

## 7. Bytes, the builder, and the second build (R192, R220)

`pipeline/blender/room.py` is blob 84eb4831 on `build` d967d0d, 05cdc40 and 5d5c694 alike; it built both rooms of this bundle. Sheet 512, 64 samples. Each room was built twice on each of the three merges (six builds a room): THE BYTES HOLD every time (MEASURED, SHA-256, first 16):

| file | bytes | SHA-256 |
|---|---|---|
| public/rooms/storage.glb | 264,048 | 66f3ac8c6511659f |
| public/rooms/storage_light.exr | 960,173 | 59faba975c85a3ed |
| public/rooms/storage_air.exr | 23,530 | 7594b92c4124f7a6 |
| public/rooms/corridor.glb | 329,856 | bdb639634686d042 |
| public/rooms/corridor_light.exr | 583,594 | 5fb5cd056c59d312 |
| public/rooms/corridor_air.exr | 21,960 | bfcfd7cac545ed45 |
| data/rooms/storage.json | | 41c77bea5dc3aed9 |
| data/rooms/corridor.json | | c273caad38d7d027 |

`storage.py` is blob b515a135, `corridor.py` blob 9ffd4c90. Taking OWN_THINGS out changed the corridor's record and nothing built: the three corridor files are the same bytes with and without it.

THE PROPS HOLD (mail 230; MEASURED on the merge of 05cdc40 and again on the merge of 5d5c694): `--loose 1` prints six PROP lines and leaves `data/props.json` (a93e1f2a12f84bed) and all nine files of `public/props/` the same bytes, `bell.glb` (32,608 bytes, 08c329c094af79da) and `radio.glb` (20,844 bytes, 03d3a12ea05b8ab1) of play-50 among them. `--room corridor --props 1` and `--room storage --props 1` end with exit 0 and write nothing: rooms-c-28 has no loose entry and no prop of mine. My three (cart_fallen, chairs_fallen, crate_listener_shut) come with rooms-c-28b.

## 8. What moved in the bake

- The pieces left the light sheet, so the room's other triangles moved on it: Storage all of them; the corridor 996 of 1,314 of the metal, 518 of 1,892 of the plaster, 154 of 392 of the wood, none of the floor or the case (MEASURED). Texels a metre: Storage 12.78 -> 12.83, corridor 8.51 -> 8.51.
- Mean of the baked light sheet: Storage 0.116867 -> 0.116072, corridor 0.062060 -> 0.062320 (MEASURED). The pieces are no longer in the bake: they cast no baked shadow and carry no baked light. In the game they are drawn into the shadow map (MEASURED: the shadow calls of section 6 rise by 2 to 4 when they are shown).
- Triangles of the rooms: the same (Storage 3,008, corridor 3,750).

## 9. The rings in the flashlight's pool (you saw them in picture 4; nothing asked)

MEASURED on the PNG stills with the piece left out, flashlight on: going outward from the middle of the pool the luminance RISES AGAIN on 5 to 8 of 8 rays in the trolley, cart and chairs pictures, on desktop and on the Quest setting (the trolley on desktop: on the ray at 90 degrees, between 216 and 240 pixels out, 53.3 -> 57.2; on the ray at 315 degrees 46.9 -> 60.5). The JPG q88 copy shows the same. So the rings are in the game's picture, not made by the JPG. Their cause in the game is UNKNOWN; it is not a file of mine.

## 10. The four pictures (JPG q88, 1600 wide; each looked at three ways: at 480 wide, at full size part by part, brightened four times)

All four were made on e3c2a18 and are labelled so. Before = 957c324.

1. `rooms-c-28-1-crate.jpg`: the crate, desktop, before | on the merge, flashlight on and off. A plain whole block of oak beside a pale stand-in (a box on legs with a round head and two pink discs behind it: the Listener's stand-in of the game, I take it; it is not a part of my room's file). On and off I see no difference between the halves (MEASURED: none). Flashlight off the crate is a dark block I can only just make out at full size; brightened four times it reads clearly.
2. `rooms-c-28-2-trolley.jpg`: the trolley, the same four. A plain plaster block against the wall. Flashlight off it is faint at full size and at 480 wide; I make out its top edge and near corner, more by the floor's lighter strip than by itself. I see no difference between before and merge by eye; the numbers of section 4 say it is a hair darker.
3. `rooms-c-28-3-cart-and-chairs.jpg`: the cart and the chairs, the same four each. Flashlight off both are near-black blocks; the chairs stand out against the lit wall behind, the cart hardly at all at 480 wide. Brightened four times both are clear. Before and merge alike.
4. `rooms-c-28-4-shown-and-left-out.jpg`: each of the four shown | left out, flashlight on. Left out, the floor and the wall behind are whole: no hole, no dark patch where the piece stood, the skirting runs through. The rings of section 9 show in the three corridor cells.

What looks bad, said plainly: all four are boxes. None reads as a crate, a trolley under a sheet, a cart or chairs. The wood of the chairs and the crate is one flat oak, the cart is one flat metal.

## 11. The six checks

ALL SIX RAN ON bf6d2a1 (THE TIP of rooms-c-28, with `build` 5d5c694 merged in), one run each, 10:02:28 AM MT to 10:40:24 AM MT, Dec 14. MEASURED here.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 56 s, ended 10:03:24 AM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME (frames 0, 45, 123, 240, 359; the tool prints them sorted), all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 121 s, ended 10:05:25 AM MT.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  2183 tracked files, none over 50 MB; no keys or handles in the repo; free disk  9.9 GB free; configs  showcase.json and rules.json read).
The last three with `data/rooms.json` folded in my clone only (that one file changed, not committed; `out/` put back before the fold). Set against my run on 0afd13c (rooms-c-27, the hall, with `build` 17ef3d5, 5:27 to 6:06 AM MT today. NOT the same base: `build` brought other builders' files and a newer game between, so not every change is this bundle's; the rows of this bundle alone are in section 6):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 637 s, ended 10:16:04 AM MT; 46 rows, every row "under". Set against the run on 0afd13c: rows new none, rows gone none; calls, calls in the shadow map, the frame's calls, programs, textures, megabytes, geometries: DIFFER (see the list). ALL FIELDS THAT DIFFER: antiq desktop: triangles 50132 -> 50072, calls 50 -> 46, trianglesWhole 879850 -> 895046, shadowTriangles 22774 -> 22744, programs 37 -> 39, textures 66 -> 68, texturesCounted 64 -> 66, textureMB 411.3 -> 411.4, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 100 -> 103, vertexMB 38.4 -> 38.6; armour desktop: triangles 312242 -> 312192, calls 84 -> 81, trianglesWhole 879850 -> 895050, shadowTriangles 84208 -> 84178, programs 47 -> 50, textures 70 -> 72, texturesCounted 68 -> 70, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 113 -> 115, vertexMB 38.4 -> 38.6; corridor desktop: triangles 78654 -> 79382, calls 78 -> 81, trianglesWhole 879850 -> 895076, shadowTriangles 35558 -> 35922, shadowCalls 11 -> 15, programs 40 -> 45, textures 66 -> 68, texturesCounted 64 -> 66, textureMB 411.3 -> 411.4, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 101 -> 103, vertexMB 38.4 -> 38.6; court-arch desktop: triangles 808250 -> 808350, calls 80 -> 79, trianglesWhole 879850 -> 895088, programs 47 -> 49, textures 70 -> 72, texturesCounted 68 -> 70, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 116 -> 121, vertexMB 38.4 -> 38.6; court-nw desktop: calls 99 -> 92, trianglesWhole 879850 -> 895052, programs 47 -> 49, textures 70 -> 72, texturesCounted 68 -> 70, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, vertexMB 38.4 -> 38.6; court-se desktop: triangles 803362 -> 803460, calls 82 -> 81, trianglesWhole 879850 -> 895086, programs 47 -> 49, textures 70 -> 72, texturesCounted 68 -> 70, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 116 -> 121, vertexMB 38.4 -> 38.6; court-west desktop: calls 111 -> 103, trianglesWhole 879850 -> 895088, programs 47 -> 49, textures 70 -> 72, texturesCounted 68 -> 70, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 122 -> 121, vertexMB 38.4 -> 38.6; dock desktop: triangles 26376 -> 26758, calls 43 -> 41, trianglesWhole 879850 -> 895008, shadowTriangles 10984 -> 11308, programs 36 -> 39, textures 66 -> 68, texturesCounted 64 -> 66, textureMB 411.3 -> 411.4, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 97 -> 103, vertexMB 38.4 -> 38.6; hall-air desktop: triangles 353300 -> 353336, calls 75 -> 76, trianglesWhole 879850 -> 895086, shadowCalls 9 -> 12, programs 42 -> 46, textures 70 -> 72, texturesCounted 68 -> 70, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 109 -> 111, vertexMB 38.4 -> 38.6; hall-arch desktop: triangles 60578 -> 60586, calls 56 -> 57, trianglesWhole 879850 -> 895092, shadowTriangles 21768 -> 21758, shadowCalls 6 -> 8, programs 37 -> 41, textures 66 -> 68, texturesCounted 64 -> 66, textureMB 411.3 -> 411.4, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 100 -> 102, vertexMB 38.4 -> 38.6; hall-corner desktop: triangles 69802 -> 69792, calls 59 -> 57, trianglesWhole 879850 -> 895076, shadowTriangles 32542 -> 32512, programs 37 -> 40, textures 66 -> 68, texturesCounted 64 -> 66, textureMB 411.3 -> 411.4, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 100 -> 103, vertexMB 38.4 -> 38.6; line-court desktop: triangles 356966 -> 356968, calls 87 -> 81, trianglesWhole 879850 -> 895058, programs 46 -> 48, textures 70 -> 72, texturesCounted 68 -> 70, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 115 -> 116, vertexMB 38.4 -> 38.6; line-galleries desktop: triangles 343367 -> 343357, calls 83 -> 81, trianglesWhole 879850 -> 895088, shadowTriangles 50972 -> 50962, shadowCalls 9 -> 11, programs 46 -> 50, textures 70 -> 72, texturesCounted 68 -> 70, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 114 -> 115, vertexMB 38.4 -> 38.6; line-north desktop: triangles 63730 -> 63732, trianglesWhole 879850 -> 895026, shadowCalls 6 -> 9, programs 38 -> 42, textures 66 -> 68, texturesCounted 64 -> 66, textureMB 411.3 -> 411.4, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 104 -> 106, vertexMB 38.4 -> 38.6; lobby desktop: triangles 486358 -> 486396, calls 86 -> 81, trianglesWhole 879850 -> 895058, programs 47 -> 49, textures 70 -> 72, texturesCounted 68 -> 70, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 115 -> 117, vertexMB 38.4 -> 38.6; office desktop: triangles 64080 -> 64174, calls 58 -> 55, trianglesWhole 879850 -> 895058, programs 37 -> 39, textures 66 -> 68, texturesCounted 64 -> 66, textureMB 411.3 -> 411.4, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 100 -> 104, vertexMB 38.4 -> 38.6; paintings desktop: calls 79 -> 72, trianglesWhole 879850 -> 895058, programs 42 -> 44, textures 70 -> 72, texturesCounted 68 -> 70, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, vertexMB 38.4 -> 38.6; plant desktop: triangles 44702 -> 44692, calls 52 -> 54, trianglesWhole 879850 -> 895010, shadowTriangles 19746 -> 19736, shadowCalls 7 -> 9, programs 41 -> 45, textures 66 -> 68, texturesCounted 64 -> 66, textureMB 411.3 -> 411.4, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 99 -> 103, vertexMB 38.4 -> 38.6; rest desktop: triangles 210668 -> 210766, calls 64 -> 63, trianglesWhole 879850 -> 895058, programs 41 -> 44, textures 67 -> 69, texturesCounted 65 -> 67, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 103 -> 109, vertexMB 38.4 -> 38.6; staff desktop: triangles 47382 -> 47322, calls 52 -> 49, trianglesWhole 879850 -> 895010, shadowTriangles 21582 -> 21552, programs 38 -> 40, textures 66 -> 68, texturesCounted 64 -> 66, textureMB 411.3 -> 411.4, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 99 -> 103, vertexMB 38.4 -> 38.6; start desktop: triangles 721154 -> 721248, calls 73 -> 70, trianglesWhole 879850 -> 895058, programs 43 -> 45, textures 70 -> 72, texturesCounted 68 -> 70, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 111 -> 115, vertexMB 38.4 -> 38.6; storage desktop: triangles 54388 -> 55106, calls 58 -> 63, trianglesWhole 879850 -> 895008, shadowTriangles 24734 -> 25088, shadowCalls 10 -> 13, programs 40 -> 45, textures 66 -> 68, texturesCounted 64 -> 66, textureMB 411.3 -> 411.4, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 98 -> 103, vertexMB 38.4 -> 38.6; workshop desktop: triangles 48598 -> 48548, calls 55 -> 54, trianglesWhole 879850 -> 895010, shadowTriangles 22060 -> 22030, shadowCalls 8 -> 9, programs 40 -> 43, textures 66 -> 68, texturesCounted 64 -> 66, textureMB 411.3 -> 411.4, texturesWhole 74 -> 77, textureWholeMB 435.8 -> 435.9, geometries 99 -> 103, vertexMB 38.4 -> 38.6; antiq quest: triangles 50116 -> 50056, calls 34 -> 30, trianglesWhole 269853 -> 285049, shadowTriangles 22774 -> 22744, programs 33 -> 35, textures 49 -> 51, texturesCounted 47 -> 49, textureMB 219.8 -> 219.9, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 99 -> 102, vertexMB 14.1 -> 14.3, frameTriangles 77458 -> 77368, frameCalls 61 -> 53; armour quest: triangles 176226 -> 176176, calls 68 -> 65, trianglesWhole 269853 -> 285053, shadowTriangles 84208 -> 84178, programs 43 -> 46, textures 53 -> 55, texturesCounted 51 -> 53, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 110 -> 112, vertexMB 14.1 -> 14.3, frameTriangles 268244 -> 268174, frameCalls 123 -> 117; corridor quest: triangles 78638 -> 79366, calls 62 -> 65, trianglesWhole 269853 -> 285079, shadowTriangles 35558 -> 35922, shadowCalls 11 -> 15, programs 36 -> 41, textures 49 -> 51, texturesCounted 47 -> 49, textureMB 219.8 -> 219.9, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 100 -> 102, vertexMB 14.1 -> 14.3, frameTriangles 121718 -> 122810, frameCalls 113 -> 115; court-arch quest: triangles 289732 -> 289832, calls 64 -> 63, trianglesWhole 269853 -> 285091, programs 43 -> 45, textures 53 -> 55, texturesCounted 51 -> 53, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 107 -> 112, vertexMB 14.1 -> 14.3, frameTriangles 438889 -> 439089, frameCalls 111 -> 109; court-nw quest: calls 83 -> 76, trianglesWhole 269853 -> 285055, programs 43 -> 45, textures 53 -> 55, texturesCounted 51 -> 53, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, vertexMB 14.1 -> 14.3, frameCalls 146 -> 132; court-se quest: triangles 284844 -> 284942, calls 66 -> 65, trianglesWhole 269853 -> 285089, programs 43 -> 45, textures 53 -> 55, texturesCounted 51 -> 53, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 107 -> 112, vertexMB 14.1 -> 14.3, frameTriangles 437913 -> 438109, frameCalls 115 -> 113; court-west quest: calls 95 -> 87, trianglesWhole 269853 -> 285091, programs 43 -> 45, textures 53 -> 55, texturesCounted 51 -> 53, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 113 -> 112, vertexMB 14.1 -> 14.3, frameCalls 168 -> 152; dock quest: triangles 26360 -> 26742, calls 27 -> 25, trianglesWhole 269853 -> 285011, shadowTriangles 10984 -> 11308, programs 32 -> 35, textures 49 -> 51, texturesCounted 47 -> 49, textureMB 219.8 -> 219.9, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 96 -> 102, vertexMB 14.1 -> 14.3, frameTriangles 41736 -> 42176, frameCalls 48 -> 44; hall-air quest: triangles 149284 -> 149320, calls 59 -> 60, trianglesWhole 269853 -> 285089, shadowCalls 9 -> 12, programs 38 -> 42, textures 53 -> 55, texturesCounted 51 -> 53, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 105 -> 107, vertexMB 14.1 -> 14.3, frameTriangles 244512 -> 244584, frameCalls 109 -> 108; hall-arch quest: triangles 60562 -> 60570, calls 40 -> 41, trianglesWhole 269853 -> 285095, shadowTriangles 21768 -> 21758, shadowCalls 6 -> 8, programs 33 -> 37, textures 49 -> 51, texturesCounted 47 -> 49, textureMB 219.8 -> 219.9, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 99 -> 101, vertexMB 14.1 -> 14.3, frameTriangles 99356 -> 99382; hall-corner quest: triangles 69786 -> 69776, calls 43 -> 41, trianglesWhole 269853 -> 285079, shadowTriangles 32542 -> 32512, programs 33 -> 36, textures 49 -> 51, texturesCounted 47 -> 49, textureMB 219.8 -> 219.9, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 99 -> 102, vertexMB 14.1 -> 14.3, frameTriangles 107030 -> 107040, frameCalls 77 -> 73; line-court quest: triangles 152950 -> 152952, calls 71 -> 65, trianglesWhole 269853 -> 285061, programs 42 -> 44, textures 53 -> 55, texturesCounted 51 -> 53, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 111 -> 112, vertexMB 14.1 -> 14.3, frameTriangles 254560 -> 254564, frameCalls 132 -> 120; line-galleries quest: triangles 139349 -> 139339, calls 67 -> 65, trianglesWhole 269853 -> 285091, shadowTriangles 50972 -> 50962, shadowCalls 9 -> 11, programs 42 -> 46, textures 53 -> 55, texturesCounted 51 -> 53, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 110 -> 111, vertexMB 14.1 -> 14.3, frameTriangles 227726 -> 227716, frameCalls 125 -> 119; line-north quest: triangles 63714 -> 63716, trianglesWhole 269853 -> 285029, shadowCalls 6 -> 9, programs 34 -> 38, textures 49 -> 51, texturesCounted 47 -> 49, textureMB 219.8 -> 219.9, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 103 -> 105, vertexMB 14.1 -> 14.3, frameTriangles 105660 -> 105664, frameCalls 96 -> 93; lobby quest: triangles 214340 -> 214378, calls 70 -> 65, trianglesWhole 269853 -> 285061, programs 43 -> 45, textures 53 -> 55, texturesCounted 51 -> 53, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 110 -> 112, vertexMB 14.1 -> 14.3, frameTriangles 323193 -> 323269, frameCalls 124 -> 114; office quest: triangles 64064 -> 64158, calls 42 -> 39, trianglesWhole 269853 -> 285061, programs 33 -> 35, textures 49 -> 51, texturesCounted 47 -> 49, textureMB 219.8 -> 219.9, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 99 -> 103, vertexMB 14.1 -> 14.3, frameTriangles 96278 -> 96466, frameCalls 78 -> 72; paintings quest: calls 63 -> 56, trianglesWhole 269853 -> 285061, programs 38 -> 40, textures 53 -> 55, texturesCounted 51 -> 53, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, vertexMB 14.1 -> 14.3, frameCalls 117 -> 103; plant quest: triangles 44686 -> 44676, calls 36 -> 38, trianglesWhole 269853 -> 285013, shadowTriangles 19746 -> 19736, shadowCalls 7 -> 9, programs 37 -> 41, textures 49 -> 51, texturesCounted 47 -> 49, textureMB 219.8 -> 219.9, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 98 -> 102, vertexMB 14.1 -> 14.3, frameTriangles 69626 -> 69616, frameCalls 65 -> 67; rest quest: triangles 74652 -> 74750, calls 48 -> 47, trianglesWhole 269853 -> 285061, programs 37 -> 40, textures 50 -> 52, texturesCounted 48 -> 50, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 100 -> 106, vertexMB 14.1 -> 14.3, frameTriangles 138220 -> 138416, frameCalls 90 -> 88; staff quest: triangles 47366 -> 47306, calls 36 -> 33, trianglesWhole 269853 -> 285013, shadowTriangles 21582 -> 21552, programs 34 -> 36, textures 49 -> 51, texturesCounted 47 -> 49, textureMB 219.8 -> 219.9, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 98 -> 102, vertexMB 14.1 -> 14.3, frameTriangles 73150 -> 73060, frameCalls 64 -> 58; start quest: triangles 245136 -> 245230, calls 57 -> 54, trianglesWhole 269853 -> 285061, programs 39 -> 41, textures 53 -> 55, texturesCounted 51 -> 53, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 103 -> 107, vertexMB 14.1 -> 14.3, frameTriangles 373991 -> 374179, frameCalls 100 -> 94; storage quest: triangles 54372 -> 55090, calls 42 -> 47, trianglesWhole 269853 -> 285011, shadowTriangles 24734 -> 25088, shadowCalls 10 -> 13, programs 36 -> 41, textures 49 -> 51, texturesCounted 47 -> 49, textureMB 219.8 -> 219.9, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 97 -> 102, vertexMB 14.1 -> 14.3, frameTriangles 84010 -> 85092, frameCalls 74 -> 81; workshop quest: triangles 48582 -> 48532, calls 39 -> 38, trianglesWhole 269853 -> 285013, shadowTriangles 22060 -> 22030, shadowCalls 8 -> 9, programs 36 -> 39, textures 49 -> 51, texturesCounted 47 -> 49, textureMB 219.8 -> 219.9, texturesWhole 56 -> 59, textureWholeMB 244.3 -> 244.4, geometries 98 -> 102, vertexMB 14.1 -> 14.3, frameTriangles 75104 -> 75034, frameCalls 70 -> 67.
  `corridor`, Quest setting: calls 62 -> 65, of them shadow 11 -> 15, the frame of two eyes 113 -> 115 calls (budget 200) and 121,718 -> 122,810 triangles, triangles of one eye 78,638 -> 79,366, programs 36 -> 41, textures 49 -> 51: "under".
  `storage`, Quest setting: calls 42 -> 47, of them shadow 10 -> 13, the frame of two eyes 74 -> 81 calls (budget 200) and 84,010 -> 85,092 triangles, triangles of one eye 54,372 -> 55,090, programs 36 -> 41, textures 49 -> 51: "under".
  `line-north`, Quest setting: calls 51 -> 51, of them shadow 6 -> 9, the frame of two eyes 96 -> 93 calls (budget 200) and 105,660 -> 105,664 triangles, triangles of one eye 63,714 -> 63,716, programs 34 -> 38, textures 49 -> 51: "under".
  `hall-arch`, Quest setting: calls 40 -> 41, of them shadow 6 -> 8, the frame of two eyes 74 -> 74 calls (budget 200) and 99,356 -> 99,382 triangles, triangles of one eye 60,562 -> 60,570, programs 33 -> 37, textures 49 -> 51: "under".
  `corridor`, desktop: calls 78 -> 81, of them shadow 11 -> 15, triangles of one eye 78,654 -> 79,382, programs 40 -> 45, textures 66 -> 68: "under".
  `storage`, desktop: calls 58 -> 63, of them shadow 10 -> 13, triangles of one eye 54,388 -> 55,106, programs 40 -> 45, textures 66 -> 68: "under".
  `line-north`, desktop: calls 67 -> 67, of them shadow 6 -> 9, triangles of one eye 63,730 -> 63,732, programs 38 -> 42, textures 66 -> 68: "under".
  `hall-arch`, desktop: calls 56 -> 57, of them shadow 6 -> 8, triangles of one eye 60,578 -> 60,586, programs 37 -> 41, textures 66 -> 68: "under".
  The highest frame of two eyes on the Quest setting in these rows: 152 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "FAIL", exit 1, 608 s, ended 10:26:12 AM MT. In brackets the run on 0afd13c. Quest setting: programs at ready and at dawn 352 and 352 (277 and 277), geometries at ready and at dawn 163 and 183 (157 and 157), textures 58 (55), the same pictures with and without the loading step: yes, its two pictures the same two hashes as on 0afd13c, errors 0, the loading step 55,631 ms (49,798), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". desktop: programs at ready and at dawn 205 and 205 (162 and 162), geometries at ready and at dawn 172 and 192 (166 and 166), textures 75 (72), the same pictures with and without the loading step: yes, its two pictures the same two hashes as on 0afd13c, errors 0, the loading step 35,765 ms (32,465), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". THE FAIL IS THE GEOMETRIES: 20 more at dawn than at ready on both settings (the tool's `ok` is false on both rows; programs and textures hold from ready to dawn, the pictures are the same with and without the loading step, 0 errors). It is the rise room builder B measured on a merge of 05cdc40 (160 and 180 on the Quest setting, 169 and 189 on desktop: STATED in your mail 231, point 4), R296 with the Play settings builder, by that mail not held against a room bundle. At ready I read 3 more than B's numbers on each setting; whether the 3 are this bundle's pieces or what `build` 5d5c694 brought: UNKNOWN, not chased.
- `npm run feed`: last line "FEED PASS", exit 0, 852 s, ended 10:40:24 AM MT; its 10 check lines: 10 `"ok": true`, 0 false. The cameras, mean and share over 16 of 255: 1 Lobby 74.3 and 99.5; 2 Great Hall 35.1 and 89.4 (NOT the same picture: 35.1 and 89.4); 3 Armour hall 79.2 and 96.9; 4 Sculpture court 48.6 and 95.2; 5 Antiquities 47.2 and 91.7; 6 Paintings 54.7 and 95.4; 7 Service corridor 62.8 and 99.7 (NOT the same picture: 62.8 and 99.7); 8 Storage 76.1 and 99.9 (NOT the same picture: 76.1 and 99.9); 9 Loading dock 55.6 and 95.4 (NOT the same picture: 55.7 and 95.4). NOT ALL THE SAME PICTURES AS ON 0afd13c.
  The nine pictures set pixel on pixel against the run on 0afd13c (luminance, a sum of my own): camera 1: 0 differ, 0 by more than 2, the most 0.0; camera 2: 26 differ, 0 by more than 2, the most 1.0; camera 3: 0 differ, 0 by more than 2, the most 0.0; camera 4: 0 differ, 0 by more than 2, the most 0.0; camera 5: 0 differ, 0 by more than 2, the most 0.0; camera 6: 0 differ, 0 by more than 2, the most 0.0; camera 7: 313 differ, 79 by more than 2, the most 7.1; camera 8: 19141 differ, 2107 by more than 2, the most 27.1; camera 9: 931 differ, 107 by more than 2, the most 27.6.
  Where the three cameras of this bundle's reach differ from the run on 0afd13c by more than 2 (MEASURED, pictures of 320 by 178): camera 7, Service corridor: 79 pixels (77 darker, 2 brighter) in a strip x 97 to 215, y 49 to 64; mean 62.775 -> 62.769; share over 16: 99.744 -> 99.740. Camera 8, Storage: 2,107 pixels (1,091 brighter, 1,016 darker), on the floor at the left and on the near end of the nearest shelf; mean 76.061 -> 76.108; share over 16: 99.858 -> 99.858. I looked at camera 8 side by side: the grain of the floor sits differently and the shelf's near end carries darker streaks at its edge where it was even before; this is the baked light on a sheet whose layout moved (section 8), not a new part. Camera 9, Loading dock (not a room of this bundle): 107 pixels (103 darker, 4 brighter); mean 55.662 -> 55.640; whether that is the corridor seen from the dock or what `build` brought between: UNKNOWN. Camera 2, Great Hall: 26 pixels differ, none by more than 2.

## 12. REQUEST lines

- None new for this bundle. R297 (room.py writes OWN_THINGS as records with a code) is yours with the Play settings builder; my line of 9:25 AM asked for it.
- REQUEST: (for R295, said early so it need not wait on me) which file is to carry the PLACE of the mammoth. Mail 231 says "place it in your hall.py". MEASURED by reading: `room.py` 84eb4831 has no word by which a room's file places a scanned model (its words are ROUGH, MOULDINGS, SURFACES, PARTS, OWN_FURNITURE, OWN, SHAPES, LOOSE, OWN_THINGS), and the game takes a statue's place from `data/statues.json`, `place` (code, room, x, z, y, rot; `src/main.js` line 69, `src/world/props.js`), a file that is not mine. So either (a) the place line goes into `data/statues.json` by whoever owns it, with the numbers I give (the middle of the dais' top, x 30.0, z 21.5, y 0.5, turn 0 with the head to the east as my stand-in has it: STATED from the map's dais, 26.6 to 33.4 by 19.6 to 23.4, 0.5 m high; I check the fit when I get there), and `hall.py` only takes its stand-in of round bars out; or (b) `room.py` gets a word for it. Which copy the game loads on which setting (`mammoth.glb`, `mammoth_play.glb`) I have not read yet: UNKNOWN. Until you rule I go on with rooms-c-28b. I will not take the stand-in out before the scan stands there: an empty dais would be worse than the bars.
- For rooms-c-28b, said now so it is no surprise: `pipeline/blender/loose.py` (`_top`) puts the `clatter` copies at N12 at y 1.0 and at N13 at y 1.2, the tops of the STANDING pieces. Over the fallen shapes (0.7 and 0.8 m high) a copy shown there would float. Nothing shows it there today (STATED by you). Not a file of mine; no change asked unless the night ever shows the copy with the fallen shape.

## 13. NEEDS A RULING

1. The crate. The standing shape `crate_listener` is a plain WHOLE block. The map says "Small crate, broken open from inside"; R293 calls the standing one "the broken one" and wants a second, shut one. Either (a) the standing block stays whole in the rough pass and is broken open when the room is done, or (b) I break it open now (a gap in one side and loose boards: new triangles, still one shape, one draw call) in a bundle after rooms-c-28b. I go on with (a) unless you say otherwise.
2. Nothing else. The fall of the three rows was ruled in mail 229.

## 14. What comes next (not waiting)

rooms-c-28b: the three shapes of R293 as loose entries (cart_fallen at N12, chairs_fallen at N13, crate_listener_shut at the crate), built and held on a scratch tree already: `--props 1` twice gave the same bytes. Then R295 (the mammoth on the dais), then rooms-c-29, -30, -31 as ordered.

## Appendix: all rows, before (957c324, pieces in the bake) -> merge (e3c2a18); in this table the word "after" means the merge

```
## hides (new count: share over 16 of 255 after the 7 by 7 mean, in 100; as left / turned round; bar 5; old count in brackets)
desktop: last line before "PLAY PASS: 6 pass, 0 fail", after "PLAY PASS: 6 pass, 0 fail"
  H10 desktop: before PASS 0.68 / 5.86 (old 2.59 / 7.51) -> after PASS 0.69 / 5.86 (old 2.57 / 7.53); on the bar: false -> false
  H3 desktop: before PASS 9.60 / 0.01 (old 10.51 / 1.97) -> after PASS 9.49 / 0.01 (old 10.53 / 1.97); on the bar: false -> false
  H4 desktop: before PASS 7.47 / 0.02 (old 9.36 / 2.80) -> after PASS 7.46 / 0.01 (old 9.36 / 2.75); on the bar: false -> false
  H8 desktop: before PASS 7.20 / 0.40 (old 9.06 / 2.10) -> after PASS 7.19 / 0.39 (old 9.03 / 2.13); on the bar: false -> false
  H9 desktop: before PASS 16.86 / 0.08 (old 18.73 / 1.89) -> after PASS 16.78 / 0.06 (old 18.59 / 1.93); on the bar: false -> false
quest: last line before "PLAY PASS: 6 pass, 0 fail", after "PLAY PASS: 6 pass, 0 fail"
  H10 quest: before PASS 0.68 / 6.67 (old 0.57 / 6.53) -> after PASS 0.68 / 6.67 (old 0.57 / 6.52); on the bar: false -> false
  H3 quest: before PASS 12.22 / 0.01 (old 12.05 / 0.00) -> after PASS 12.17 / 0.01 (old 12.00 / 0.00); on the bar: false -> false
  H4 quest: before PASS 9.57 / 0.02 (old 9.36 / 0.00) -> after PASS 9.57 / 0.02 (old 9.35 / 0.00); on the bar: false -> false
  H8 quest: before PASS 8.23 / 0.41 (old 7.91 / 0.38) -> after PASS 8.23 / 0.41 (old 7.91 / 0.38); on the bar: false -> false
  H9 quest: before PASS 17.16 / 0.05 (old 16.55 / 0.03) -> after PASS 17.02 / 0.05 (old 16.37 / 0.03); on the bar: false -> false
## hidesee (squares by mean difference; made out = 12 squares or more by 16 or more)
desktop: before "PLAY FAIL: 21 pass, 1 fail" ['hidesee/H4-6m'], after "PLAY FAIL: 21 pass, 1 fail" ['hidesee/H4-6m']
  H10 lamplighter 3 m: 130 by 45.2 -> 130 by 45.2
  H10 listener 3 m: 156 by 36.4 -> 156 by 36.4
  H10 statue 3 m: 151 by 64 -> 151 by 64
  H10 statue 6 m: 95 by 61.8 -> 95 by 61.8
  H3 lamplighter 2.7 m: 364 by 52.4 -> 403 by 48.9   CHANGED
  H3 listener 2.7 m: 161 by 24.5 -> 163 by 24.7   CHANGED
  H3 statue 2.7 m: 1807 by 41.8 -> 1818 by 41.9   CHANGED
  H4 lamplighter 3 m: 143 by 37.1 -> 143 by 37.1
  H4 lamplighter 6 m: 40 by 31 -> 40 by 31
  H4 listener 3 m: 142 by 34.5 -> 143 by 34.3   CHANGED
  H4 listener 6 m: 15 by 36.4 -> 15 by 36.4
  H4 statue 3 m: 22 by 20.5 -> 22 by 20.5
  H4 statue 6 m: 5 by 21.9 -> 5 by 21.9
  H8 lamplighter 3 m: 100 by 49.9 -> 100 by 49.9
  H8 listener 3 m: 163 by 35 -> 163 by 35
  H8 statue 3 m: 264 by 47.7 -> 264 by 47.7
  H8 statue 6 m: 99 by 63.6 -> 99 by 63.6
  H9 lamplighter 3 m: 112 by 46.1 -> 110 by 46.4   CHANGED
  H9 listener 3 m: 82 by 42.6 -> 82 by 42.5   CHANGED
  H9 statue 3 m: 90 by 17 -> 88 by 16.6   CHANGED
  H9 statue 6 m: 16 by 26 -> 14 by 24   CHANGED
quest: before "PLAY FAIL: 21 pass, 1 fail" ['hidesee/H4-6m'], after "PLAY FAIL: 21 pass, 1 fail" ['hidesee/H4-6m']
  H10 lamplighter 3 m: 191 by 33 -> 191 by 33
  H10 listener 3 m: 222 by 31.9 -> 222 by 31.9
  H10 statue 3 m: 150 by 61.5 -> 150 by 61.4   CHANGED
  H10 statue 6 m: 94 by 59.7 -> 94 by 59.7
  H3 lamplighter 2.7 m: 544 by 42.8 -> 564 by 42.3   CHANGED
  H3 listener 2.7 m: 185 by 29.7 -> 188 by 30   CHANGED
  H3 statue 2.7 m: 2213 by 49.8 -> 2203 by 50.3   CHANGED
  H4 lamplighter 3 m: 158 by 34.3 -> 158 by 34.3
  H4 lamplighter 6 m: 41 by 28.6 -> 41 by 28.6
  H4 listener 3 m: 167 by 34.2 -> 167 by 34.2
  H4 listener 6 m: 23 by 30.4 -> 23 by 30.4
  H4 statue 3 m: 55 by 17.7 -> 55 by 17.7
  H4 statue 6 m: 5 by 25 -> 5 by 25
  H8 lamplighter 3 m: 93 by 49.8 -> 93 by 49.8
  H8 listener 3 m: 171 by 36.8 -> 171 by 36.8
  H8 statue 3 m: 285 by 46.3 -> 285 by 46.3
  H8 statue 6 m: 101 by 63.1 -> 101 by 63.1
  H9 lamplighter 3 m: 133 by 39.6 -> 133 by 39.6
  H9 listener 3 m: 100 by 38.9 -> 100 by 38.9
  H9 statue 3 m: 99 by 17.1 -> 99 by 17.1
  H9 statue 6 m: 17 by 20.5 -> 16 by 20.9   CHANGED
## pictures from inside (hidesee-*-inside.png), pixel by pixel
  desktop hidesee-H10-inside.png: pixels that differ 94 of 518400 (by more than 2: 18; most 4); mean luminance 5.947 -> 5.947; over 16: 2.606% -> 2.606%
  desktop hidesee-H3-inside.png: pixels that differ 66134 of 518400 (by more than 2: 14937; most 120); mean luminance 8.032 -> 8.044; over 16: 10.571% -> 10.566%
  desktop hidesee-H4-inside.png: pixels that differ 30014 of 518400 (by more than 2: 2534; most 36); mean luminance 7.663 -> 7.645; over 16: 9.412% -> 9.403%
  desktop hidesee-H8-inside.png: pixels that differ 1993 of 518400 (by more than 2: 20; most 5); mean luminance 7.626 -> 7.627; over 16: 9.081% -> 9.081%
  desktop hidesee-H9-inside.png: pixels that differ 28813 of 518400 (by more than 2: 211; most 177); mean luminance 9.270 -> 9.254; over 16: 18.830% -> 18.768%
  quest hidesee-H10-inside-quest.png: pixels that differ 88 of 518400 (by more than 2: 17; most 5); mean luminance 6.882 -> 6.882; over 16: 0.651% -> 0.651%
  quest hidesee-H3-inside-quest.png: pixels that differ 74237 of 518400 (by more than 2: 21072; most 60); mean luminance 9.554 -> 9.573; over 16: 12.123% -> 12.071%
  quest hidesee-H4-inside-quest.png: pixels that differ 34707 of 518400 (by more than 2: 2882; most 41); mean luminance 8.468 -> 8.449; over 16: 9.382% -> 9.371%
  quest hidesee-H8-inside-quest.png: pixels that differ 1363 of 518400 (by more than 2: 31; most 6); mean luminance 8.539 -> 8.539; over 16: 8.000% -> 7.999%
  quest hidesee-H9-inside-quest.png: pixels that differ 33368 of 518400 (by more than 2: 356; most 44); mean luminance 10.126 -> 10.107; over 16: 16.722% -> 16.537%
## the hides pictures (hide-*-dark*.png): mean luminance and share over 16 as drawn
  desktop hide-H10-dark-out.png: mean 7.672 -> 7.678; over 16: 7.588% -> 7.607%; pixels differing by more than 2: 308895
  desktop hide-H10-dark.png: mean 5.960 -> 5.964; over 16: 2.671% -> 2.648%; pixels differing by more than 2: 317040
  desktop hide-H3-dark-out.png: mean 5.688 -> 5.673; over 16: 2.034% -> 2.035%; pixels differing by more than 2: 318635
  desktop hide-H3-dark.png: mean 8.046 -> 8.057; over 16: 10.578% -> 10.598%; pixels differing by more than 2: 308078
  desktop hide-H4-dark-out.png: mean 5.961 -> 5.958; over 16: 2.868% -> 2.815%; pixels differing by more than 2: 318232
  desktop hide-H4-dark.png: mean 7.677 -> 7.660; over 16: 9.429% -> 9.424%; pixels differing by more than 2: 308060
  desktop hide-H8-dark-out.png: mean 5.547 -> 5.558; over 16: 2.169% -> 2.204%; pixels differing by more than 2: 318600
  desktop hide-H8-dark.png: mean 7.649 -> 7.644; over 16: 9.152% -> 9.120%; pixels differing by more than 2: 307783
  desktop hide-H9-dark-out.png: mean 5.526 -> 5.526; over 16: 1.982% -> 2.022%; pixels differing by more than 2: 318293
  desktop hide-H9-dark.png: mean 9.284 -> 9.267; over 16: 18.932% -> 18.785%; pixels differing by more than 2: 305111
  quest hide-H10-dark-out-quest.png: mean 9.287 -> 9.287; over 16: 6.609% -> 6.609%; pixels differing by more than 2: 27
  quest hide-H10-dark-quest.png: mean 6.882 -> 6.882; over 16: 0.651% -> 0.650%; pixels differing by more than 2: 23
  quest hide-H3-dark-out-quest.png: mean 6.715 -> 6.715; over 16: 0.072% -> 0.072%; pixels differing by more than 2: 0
  quest hide-H3-dark-quest.png: mean 9.554 -> 9.573; over 16: 12.123% -> 12.071%; pixels differing by more than 2: 21072
  quest hide-H4-dark-out-quest.png: mean 7.040 -> 7.040; over 16: 0.072% -> 0.072%; pixels differing by more than 2: 0
  quest hide-H4-dark-quest.png: mean 8.467 -> 8.448; over 16: 9.426% -> 9.415%; pixels differing by more than 2: 2882
  quest hide-H8-dark-out-quest.png: mean 6.463 -> 6.463; over 16: 0.455% -> 0.456%; pixels differing by more than 2: 4
  quest hide-H8-dark-quest.png: mean 8.539 -> 8.539; over 16: 8.000% -> 7.999%; pixels differing by more than 2: 31
  quest hide-H9-dark-out-quest.png: mean 6.438 -> 6.436; over 16: 0.126% -> 0.122%; pixels differing by more than 2: 19
  quest hide-H9-dark-quest.png: mean 10.126 -> 10.107; over 16: 16.722% -> 16.537%; pixels differing by more than 2: 356
```
