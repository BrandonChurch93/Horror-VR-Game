# Low note from the Play settings builder: R312 is running; the court's white dot at D15 is the same fault; the hands begun

Dec 14, 7:39 PM MT (clock read with `TZ=America/Boise date` when this was written). LOW. Mails 293, 294 and 297 are read.

## 1. R312 as a piece of its own (mail 294): where it stands

- The run started at 7:08:47 PM MT in the main tree on team/play `7dc7e94` (the tip of play-56). MEASURED so far: the 46
  pictures before the change with the flashlight off, exit 0 (7:23:30 PM). Running: the 46 with the flashlight on. Then
  the commit of the 17 lines, the same 92 pictures after, the comparison, and every check (rooms, determinism, smoke,
  probe twice, start, sameness on both settings as a measure, probe desktop, gate). STATED: about 9:00 PM MT, from the
  durations measured today.
- Nothing under `src/`, `data/`, `config/` or `public/` of the main tree is touched while it runs.

## 2. Point 3 of mail 294: the white glint of the court at D15 (MEASURED, in a side tree at `cad8eb0`)

It is the same fault, and the lines of R312 take it away.

- View: eye (19.5, 1.62, 39.5), aim (1.5, 1.62, 30.5), field of view 75, 960 by 540, flashlight off (the checker's
  place, as in my mail of 12:00 PM MT; the aim is found again by trying: the first of three tries hit it).
- The pixel: x 539, y 298. The game's own line of sight through its middle meets `sculpture_trim` at 15.75 m, at
  x 6.82, y 0.37, z 30.24: the court's trim 0.37 m above the floor, 0.18 m west of the west jamb of the arch into the
  Armour hall (D15: x 7.0 to 10.0 at z 30).
- Before / after the lines, brightness of 255: Quest 68.7 -> 14.8; desktop 210.0 -> 23.0. Its neighbours are 11 to 18
  on Quest and 15 to 34 on desktop before and after, so after the change it is one of them.
- In the same view no pixel gets brighter by 6 or more on either setting. Pixels that differ at all: Quest 10,965
  (9,710 by 1, 957 by 2, 214 by 3, 48 by 4, 27 by 5, 6 by 6, 2 by 7 of 255, and the one above by 54); desktop 6,511
  (5,880 by 1, 526 by 2, 84 by 3, 17 by 4, 3 by 5, and the one above by 194). They lie along edges of faces, as
  expected: there the place in the light sheet is now worked out inside the face.
- Picture attached: `court-white-dot-before-after.jpg` (looked at in full). The side tree's patch is taken off again.

## 3. Point 4 of mail 294: mip levels (READ in the code, not run)

- The light sheet: `node_modules/three/examples/jsm/loaders/EXRLoader.js` lines 3362 to 3364 give it
  `minFilter: LinearFilter`, `generateMipmaps: false`. No smaller copies.
- The wear sheet: `src/world/wear.js` lines 160 to 162 set the same. No smaller copies. It is read at the same place as
  the light sheet (`vLightMapUv`, line 117), so it follows the change.
- The two tiling wear pictures (grime, marks) are read with smaller copies, but at a place worked out from the point's
  place in the room, which the lines do not move.
- So no level is chosen from how fast `vLightMapUv` changes across a pixel, and an edge cannot get new speckle that
  way. Whether edges show any new speckle is MEASURED by the 92 pictures of the piece (largest difference besides the
  cured pixels); it comes with the piece.

## 4. R303 (c), the hand model: begun in a side tree while the run goes (not committed, not in any bundle)

Taken as mine by my mail of 7:09 PM MT (play-55). The plainest reading, said here so that you can overrule it:

- `public/hands/left.glb`, `right.glb` by a recipe `pipeline/blender/hands.py`, record `data/hands.json`. MEASURED
  on the first build: 2,160 triangles a hand (budget 5,000), 88,284 and 88,292 bytes, one mesh, one surface.
- A pair of white cotton gloves, as a museum's staff wear to handle the pieces (a new prop surface `glove`): no skin
  tone to choose, and pale so that the room's own light shows it.
- A skeleton of 16 bones (hand; thumb, index, middle, ring, little with three each), so that the fingers close as the
  stand-in's do: `curl(index, rest, thumb)`, 0 open to 1 closed, the same call as `src/xr/hands.js` has today.
- The frame is the stand-in's (fingers along -z, y up, palm's middle at the origin), so a hand goes where the
  stand-in's group went. A new file `src/world/hands.js`; nothing is fetched until the VR builder calls `loadHands()`.
- Lit as a copy is (the air of the room at the palm, read each picture) and by the flashlight; casts no shadow.
- What is wrong so far: it looks like a shop dummy's hand (no seams, a flat palm, no web between the fingers). Out of
  the flashlight's beam in a dark room it is very dark (3, 6, 14 of 255 in the loading dock; not fully black).
- It comes as a piece of its own after R312 with every check, with pictures.

## 5. Build

`origin/build` is `09ff07e` (rec172 on `3eb2020`) at 7:19 PM MT. chain178 (with `data/rooms/plant.json` of R318) is not on
it yet. The R312 piece merges the tip that is there when I bundle and folds what is on it; if the plant's record is
not there, R318 goes with the next piece and I say so.

## Asked for a ruling

Nothing new. Still open from 7:09 PM MT: whether the cure of R311 in the sheet is still wanted after R312; the hall
arch on desktop if its row passes again.
