# rooms-b-27 — the Armour hall: the motion sensor of fault J6 and its wall panel as rough pieces in the room's metal (R191) (HIGH: one room)

From Room builder B, 7:07 PM MT, Dec 13. Your order of 11:39 AM, item (5), and your word of 6:08 PM ("Next for you, as you say: J6, J7, J5. No wait."). The room is rough (4 of 10 at most) and is not called finished. `look.bake.level` is 3.0 as before; no flat fill; nothing in a check, a floor or a wall was changed to make up for anything; I judge no fault. This file is the whole mail; the message holds about 200 words of it. Software drawing says nothing about the Quest 3 or the gaming PC.

## First: what you should know before you look

- This is the first of the three rough pieces at the faults that you ordered at 11:39 AM, item (5), by R191. I send one room a bundle, as the brief says: the Armour hall (J6) here, Antiquities (J7) with `rooms-b-28`, the Loading dock (J5) with `rooms-b-29`.
- What is made: on the Armour hall's west wall, where the map has fault J6, a wall panel over the game's own box and a motion sensor above it, joined by a conduit; all in the room's `metal` part. No draw call, no part and no material more.
- What is not made: the strobe. It is the game's light under the ceiling at the hall's middle; it flashes, so by R191 it stays the game's, and I made no body for it. Nothing I made lights, blinks or moves. The game's box and its red band are as they were; the panel stands 3 cm clear over the box.
- In the flashlight the panel is a pale square, paler than the wall round it from 5.3 m: 928 pixels over 200 of 255 in that still, where the bare wall had none (the highest 213 against 192). Front on from 3 m it is as bright as the wall in the flashlight's middle (198.2 against 197.5 on the same pixels before) and its keys do not show; at a slant from 1.2 m they do. It is the room's rough `metal` as it is; I changed no material.
- The sensor reads as a small dark box on a thin line; its lens does not read as a lens. The conduit is a thin straight line with no clips.
- The game's own box is not drawn by the still tool, so the stills show the panel alone. In the game's own view from inside H12 the box and its red band are there, under the panel (picture 2).
- From inside hide H12 (the campaign tent) the far wall now shows the panel, the conduit and the sensor: 155 pixels differ by 6 or more of 255, the largest 11. H11's view: no pixel differs by 6 or more.
- For your question of 6:08 PM on H16 (the Great Hall, `rooms-b-25`): my place is not the middle of the view at 3 m. I stood each stand-in at the map's `look` point of H16 (37.6, 17.8), 3.93 m from the eye, and took the picture with the still tool from the hide's own place at a standing eye (38.6, 1.62, 14.0), 75 degrees, Quest setting, flashlight off; it is not the game's own view from inside. My numbers (0.427 to 0.149, 0.677 to 0.348) are `tools/standcheck.mjs`'s share of the figure's pixels that differ by 6 or more of 255 from the same pixels without the figure; they are not a size of the figure. All MEASURED on my side as said in that mail; nothing new measured for it now.

## What is in the bundle

- `rooms-b-27.bundle`, 1,130,953 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` f85893c.
- `build` in my clone at the cut: dd7fb4c (fetched at 6:54 PM MT, Dec 13). The bundle needs 680460c and dd7fb4c (STATED by `git bundle verify`).
- 2 commits, each with the trailer once (MEASURED, counted in each message):
  - 5a69e40 "Armour hall: the motion sensor of fault J6 and its wall panel as rough pieces in the room's metal (R191) (rough)": the Armour hall: `armour.py`, the record and the three built files (the wall panel, the conduit and the motion sensor of fault J6 in the room's `metal`).
  - f85893c "Merge origin/build dd7fb4c into team/rooms-b before rooms-b-27": a merge of `build` dd7fb4c (`rooms-b-26`, now on `build`; rooms-c-19, xr-30, check-57, night-25; no file under `src/`, no room file of mine, `room.py` the same blob); the short checks and the start check ran on this one.
- `git diff --name-only origin/build team/rooms-b` names 5 files: `data/rooms/armour.json`, `pipeline/blender/rooms/armour.py`, `public/rooms/armour.glb`, `public/rooms/armour_air.exr`, `public/rooms/armour_light.exr` (MEASURED).
- The Armour hall's five files: `pipeline/blender/rooms/armour.py` (blob 2c3ca361a7fcac63e3a2ef42fe4f7cb9a451646c), the record `data/rooms/armour.json`, `public/rooms/armour.glb`, `armour_light.exr`, `armour_air.exr`.
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `data/sight.u8`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- Built with the `room.py` now on `build` (blob 1d7874ce73cc8d67b911087d92f89771d7118463, MEASURED on the tree of the build and on the tip).

## What was built

The Armour hall, fault J6 ("The motion sensor keeps tripping"; "Key in the reset on the wall panel"; STATED by `data/map.json`, `jobs`). The fault's place on the wall is the map's: x 0.15 (the west wall's face), z 23.3, between the wall suits `wsuit2` and `wsuit3`. The game stands its box there, 0.34 by 0.44 by 0.34 m with its middle 1.25 m up (so 1.03 to 1.47 m), and a red band round it at 1.37 m (STATED by `src/game/things.js` on the tree I built on; read, not changed).

Sizes are those my file sets (STATED by `pipeline/blender/rooms/armour.py`, `sensor(R)`):

- The panel: a case 0.40 m wide, 0.40 m high and 6 cm deep, from 1.50 to 1.90 m up, 3 cm clear over the game's box; on its face a display plate 0.30 by 0.10 m, 1 cm proud, and twelve keys in four rows of three, each 4.4 by 3.5 cm and 1.2 cm proud.
- The conduit: a round tube 2.4 cm across, eight-sided, on the wall from the panel's top to the sensor (1.90 to 3.10 m).
- The sensor: a box 0.18 m wide, 0.18 m high and 0.10 m deep, from 3.10 to 3.28 m up, with a lens block 0.11 by 0.09 m, 2.5 cm proud, on its face.
- The room's record names them in `own`: `reset_panel_J6` and `motion_sensor_J6`, both `rough`.
- The file stops the build if the fault is not on the west wall's face or if the panel would stand within 0.2 m of a wall suit.

Nothing else of the room is changed in the file: the same furniture, the same lamp, the same mouldings. The light sheet is laid out anew by the builder (402 patches, 11.67 texels a metre; STATED by the build's line), so single texels of other pieces may differ by a little.

Rough, 4 of 10 at most; not called finished.

## The lines (your measure of 11:39 AM)

MEASURED with my `out/work/lines.py` on the built files, before and after (seeded lines through each piece's outline below 1.75 m; your measure of 11:39 AM). The new pieces are not pieces of the map's furniture and have no outline of their own to measure; they stand on the wall's face, 6 to 12.5 cm out, above 1.50 m.

- Every piece of the Armour hall's furniture that stops sight: lines that pass, counted from 2 mm: 0 before, 0 after; more than 3 cm inside an outline: 0 before, 0 after (the tool's last line both times: "SUM of lines that pass, armour: 0; of them more than 3 cm inside an outline: 0").

## What it costs

MEASURED, software drawing, with the records folded in my clone only. Before = the files as `build` has them (680460c with the records folded in my clone only (the tip of `rooms-b-26`; the Armour hall's files there are the ones `build` has)). After = the files that are sent. Bytes of the built files:

| File | Before (as `build` has it) | After (sent) | Change |
|---|---|---|---|
| `public/rooms/armour.glb` | 542,828 | 557,964 | +15,136 |
| `public/rooms/armour_light.exr` | 1,027,524 | 1,026,647 | -877 |
| `public/rooms/armour_air.exr` | 63,753 | 63,778 | +25 |
| the three together | 1,634,105 | 1,648,389 | +14,284 |

| View, Quest setting | Before: calls, shadow calls, triangles | After: calls, shadow calls, triangles | Things drawn, things in the shadow pass (before, after) | Errors in the page |
|---|---|---|---|---|
| the Armour hall's measure point (eye 0.8, 1.62, 13.8) | 68, 13, 172,544 | 68, 13, 172,896 | 55 and 13, 55 and 13; the two lists of names are the same | none |

- No draw call more and no shadow call more at the room's measure point; the list of things drawn is the same before and after. No part and no material more.
- Triangles in the file: `armour_metal` 3,844 to 4,020 (+176); the other four parts as they were (`case` 30, `floor` 40, `plaster` 834, `wood` 1,506); the file's sum 6,254 to 6,430 (MEASURED in the two `.glb`). In the frame at the measure point: +352 (the part is in the picture and in the shadow pass).
- The light sheet stays 512 texels a side.
- Build time (MEASURED, 512 texels, 64 samples): 72 s.
- Software drawing: none of this says anything about the Quest 3 or the gaming PC.

## Brightness

MEASURED on stills of 1600 by 900, Quest setting, flashlight off, the stand-in drawn alone against the room (my `out/work/stand.sh`; luminance of 255). Before on 680460c with the records folded in my clone only (the tip of `rooms-b-26`; the Armour hall's files there are the ones `build` has), after on the files that are sent.

At the Armour hall's north-east corner (eye 16.2, 1.62, 13.8, aimed at 12, 1.0, 18; the stand-in at 12, 18, 5.94 m off):

| Stand-in | Tree | Figure | Behind it | Mean difference | Differs by 2 or more | By 6 or more |
|---|---|---|---|---|---|---|
| Statue | before | 6.74 | 10.29 | 3.55 | 0.805 | 0.235 |
| Statue | after | 6.74 | 10.28 | 3.53 | 0.786 | 0.235 |
| Lamplighter | before | 10.25 | 12.07 | 1.96 | 0.601 | 0 |
| Lamplighter | after | 10.25 | 12.05 | 1.94 | 0.565 | 0 |
| Listener | before | 12.02 | 13.53 | 1.71 | 0.468 | 0 |
| Listener | after | 12.03 | 13.55 | 1.7 | 0.449 | 0 |

- The stand-ins are as before within what the light sheet's new layout moves: no figure's or background's mean changes by more than 0.02 of 255. I tuned nothing.
- As before, and not new: the Lamplighter and the Listener at this place differ from what is behind them by 6 or more in none of their pixels (0 before, 0 after); the Statue in 0.235 of them.

- Never fully black: the darkest pixel of the three flashlight-off stills (the wall at J6 from 3 m and from 5.3 m, the measure point) is 4.9 of 255 before and 4.9 after, and no pixel of them is under 2 (MEASURED). The darkest pixel of the game's own views from inside H11 and H12 is 0 of 255, before and after: the game's own black above and below the clear band, not the room.
- White marks: I looked for them on the two pictures that are sent (each at 480 wide, at full size part by part, and brightened four times) and counted the pixels over 200 of 255 in every still of both trees (MEASURED). New and pale: the panel in the flashlight (see "First"): 928 pixels over 200 from 5.3 m, the highest 213, where the bare wall had none (192). With the flashlight off nothing new is pale: 71 pixels over 200 before and 70 after in the three dark stills together, all of them the lit face of the night light over D15 seen from the measure point (not new, yours for the quality rounds). In the game's own view from H12, not new and not mine: a white flat shape at the top left (the game's stand-in for a thing that makes noise, as I take it), a white dot on a far suit's case, the red band of the fault's box, a small red point high on the far wall.

## The hides

MEASURED, the game's own view from inside (live play, Quest setting, 960 by 540, flashlight off, my `out/work/hideview2.mjs`), before against after, pixel by pixel; the two captures of a hide were not taken at the same instant of the night (7.75 to 8 s in), so a few pixels may differ for that alone.

- **H12 (the campaign tent)**: its own piece is not changed. Its view looks across the hall at the west wall: 155 pixels differ by 6 or more of 255, the largest difference 11: the panel, the conduit and the sensor, and a few pixels on the arch's pier (the light sheet laid out anew). The share of the picture over 16 of 255: 0.0554 before, 0.0556 after. Named so that the hand-play checker can measure it again if you want it.
- **H11 (the sentry box)**: its own piece is not changed. No pixel differs by 6 or more (the largest difference 5); 0.0103 before, 0.0104 after.
- No hide's own piece, outline or opening is changed by this bundle.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 5a69e40 with the records folded in my clone only | 6:18 PM | "DETERMINISM PASS", the five hashes b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d |
| `npm run smoke` | the same | 6:20 PM | "SMOKE PASS" |
| `npm run measure` | the same | 6:31 PM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 6:40 PM | "PASS" (both settings) |
| `npm run feed` | the same | 6:54 PM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip f85893c, the one sent (nothing folded) | 6:56 PM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 6:58 PM | "SMOKE PASS" |
| `npm run gate` | the same | 6:58 PM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1445 tracked files, none over 50 MB |
| `npm run measure -- --start --size 640x360` | the tip f85893c with the records folded in my clone only | 7:07 PM | "PASS" (both settings) |
| `node pipeline/rooms.mjs --check` | the clean tip f85893c (nothing folded) | 6:58 PM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the room's new record, R225) |

- The long checks (determinism, smoke, the two measures, feed) ran on 5a69e40, 6:17 to 6:54 PM, with the records folded in my clone only. Your second line of 6:28 PM named `build` dd7fb4c; I did not merge before it came, and not while the checks ran. When they had ended I fetched (6:54 PM), merged dd7fb4c (f85893c, the tip that is sent) and ran the short checks (determinism, smoke, gate) on that clean tip.
- What lies between 5a69e40 and f85893c (MEASURED, `git diff --name-only 5a69e40 f85893c`, 18 files): the Plant room's and Storage's five files each (`data/rooms/plant.json`, `data/rooms/storage.json`, `pipeline/blender/rooms/plant.py`, `pipeline/blender/rooms/storage.py`, `public/rooms/plant.glb`, `plant_air.exr`, `plant_light.exr`, `public/rooms/storage.glb`, `storage_air.exr`, `storage_light.exr`), three records under `out/` (`out/hides-held.json`, `out/hides-held.md`, `out/play.json`) and five tools (`tools/play-hidestood.mjs`, `tools/play-lean.mjs`, `tools/play-sheets.py`, `tools/play.mjs`, `tools/xrhides.mjs`). No file under `src/`; no file of a room of mine; `room.py` is the same blob (1d7874ce73cc8d67b911087d92f89771d7118463), so by R220 there is nothing to build again, and the Armour hall's built files are the ones the long checks ran on (the `.glb`'s sha256 read again on the tip).
- What that means for the numbers, said plainly. `npm run measure` and `npm run feed` are MEASURED on 5a69e40 only, as your word of 2:23 PM allows ("my chain checks the merged tree"); the Plant room's and Storage's new files are not in those two runs, so rows that see those two rooms may differ on the tip (not measured by me). I ran `npm run measure -- --start --size 640x360` once more on the tip itself with the records folded: it is in the table above, and four of the six checks are MEASURED on the tip.
- Your note of 7:06 PM says `build` is now 0ecb2c6 (records and one tool on top of dd7fb4c; no file of a room differs; "your tree needs nothing from it": STATED by you). The bundle was cut at 6:58 PM against dd7fb4c and I did not merge 0ecb2c6 into it: the plainest reading of your line. Nothing of mine is MEASURED on 0ecb2c6.
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the new record of the Armour hall; that file is not in the bundle and was put back before the short checks and the cut.
- Which tree each still and number was taken on. Before (stills, the views from inside the hides, the line count, the list of things drawn, the standcheck numbers): 680460c with the records folded in my clone only, 6:04 to 6:08 PM. The build: 6:09 to 6:10 PM on 680460c. After (the same five): 6:10 to 6:14 PM on 680460c with the room's five files in place and not yet committed, the records folded in my clone only; those files are byte for byte the ones committed in 5a69e40 at 6:17 PM (the `.glb`'s sha256 and the bytes of the three built files are checked again by the fill of this mail).
- Between 680460c and 5a69e40 lie only the Armour hall's five files (MEASURED: `git diff --name-only 680460c 5a69e40`).
- The Film setting is not changed: the five hashes are the same on each tree where determinism ran.
- R220: `room.py` is the blob 1d7874ce73cc8d67b911087d92f89771d7118463, the same as for `rooms-b-26`; no room had to be built again for it.

## Measure rows

MEASURED, `npm run measure`, two trees: after = 5a69e40 folded (with the records folded in my clone only; the tip that is sent is one merge of `build` further, see "Checks"); before = 8544d32 folded, my last measure (5:19 PM, for `rooms-b-26`). Between the two lie the Armour hall's five files of this bundle and one merge of `build`, b094f0d (xr-29: seven files under `src/xr/` and `tools/xr*`; MEASURED: `git diff --name-only 8544d32 5a69e40` names those twelve files).

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `armour`, quest, before | 68 | 13 | 172,544 | 123 | 262,624 | 43 | 53 | 235.9 | 13.8 |
| `armour`, quest, after | 68 | 13 | 172,896 | 123 | 263,152 | 43 | 53 | 235.9 | 13.8 |
| `armour`, desktop, before | 84 | 13 | 308,560 | (one eye) | (one eye) | 47 | 70 | 427.4 | 38.2 |
| `armour`, desktop, after | 84 | 13 | 308,912 | (one eye) | (one eye) | 47 | 70 | 427.4 | 38.2 |
| `start`, quest, before | 57 | 14 | 244,652 | 100 | 373,265 | 39 | 53 | 235.9 | 13.8 |
| `start`, quest, after | 57 | 14 | 244,652 | 100 | 373,265 | 39 | 53 | 235.9 | 13.8 |
| `start`, desktop, before | 73 | 14 | 720,670 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.2 |
| `start`, desktop, after | 73 | 14 | 720,670 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.2 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-26`: none.
- Fields that differ in any row between the two measures: frameTriangles (10 rows), shadowTriangles (18 rows), triangles (20 rows), trianglesWhole (46 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: dock desktop, hall-air desktop, rest desktop, storage desktop, dock quest, hall-air quest, rest quest, storage quest. The `armour` rows there: quest 68 calls, 13 shadow; desktop 84 calls, 13 shadow.
- The heaviest frames of two eyes: `court-west` 168, `court-nw` 146, `line-court` 132, `line-galleries` 125 (of 200).

## Feed

MEASURED, the lines of `npm run feed` on 5a69e40 folded, mean and share of the picture over 16 of 255 (the check asks for half and passes). Before = my run for `rooms-b-26` on 8544d32 folded.

| Camera | Before: mean, share | After: mean, share |
|---|---|---|
| 1 Lobby | 74.3, 99.5 | 74.3, 99.5 |
| 2 Great Hall | 35, 89.3 | 35, 89.3 |
| 3 Armour hall | 75, 96.7 | 74.9, 96.7 |
| 4 Sculpture court | 48.7, 95.2 | 48.7, 95.2 |
| 5 Antiquities | 47.4, 91.9 | 47.4, 91.9 |
| 6 Paintings | 47, 94.3 | 47, 94.3 |
| 7 Service corridor | 63, 99.7 | 63, 99.7 |
| 8 Storage | 68.8, 99.8 | 68.8, 99.8 |
| 9 Loading dock | 51.8, 96.7 | 51.8, 96.7 |

- Camera 3 looks into the Armour hall (name STATED by the feed's record).
- Cameras whose two numbers are not the same in both runs: 3 Armour hall.
- Between the two runs lie: the Armour hall's five files of this bundle and one merge of `build`, b094f0d (xr-29: seven files under `src/xr/` and `tools/xr*`); MEASURED: `git diff --name-only 8544d32 5a69e40` names 12 files, those five and those seven.

## The pictures (two; each looked at 480 wide, full size part by part, and brightened four times)

Two pictures, JPG, quality 88, 1600 wide. Stills: `tools/still.mjs`, 1600 by 900, Quest setting, 75 degrees, no game things, software drawing. The game's own view: `out/work/hideview2.mjs`, 960 by 540, live play, Quest setting. Before = 680460c folded (the files as `build` has them); after = the files that are sent (see "Checks" for the trees).

1. `rooms-b-27-1-armour-J6-panel-and-sensor.jpg`: six cells. First row: the west wall at J6 front on from 3 m (eye 3.2, 1.62, 23.3, aimed at 0.15, 1.6, 23.3), flashlight on, before and after. Second row, after: the panel from 1.2 m at a slant (eye 1.2, 1.62, 23.9); from 2.4 m at a slant looking up (eye 1.9, 1.62, 24.9, aimed at 0.15, 2.4, 23.3). Third row, after: the wall from 5.3 m (eye 5.5, 1.62, 23.3, aimed at 0.15, 1.8, 23.3), flashlight on as drawn, and flashlight off brightened four times.
   What is wrong in it, said plainly: front on the panel is a flat pale square in the middle of the flashlight and its keys do not show; from 5.3 m it is the palest thing on the wall. The sensor is a small dark box and its lens cannot be made out. The conduit is a hairline with no clips, and from 5.3 m it nearly vanishes. The game's own box for the fault is not in these stills (the still tool draws no game things), so the panel hangs over a bare wall here; in the game the box is under it. At 480 wide the panel is a dot and the sensor a speck. Brightened four times with the flashlight off, the panel and the sensor are dark squares on the wall, darker than the wall; nothing is white.
2. `rooms-b-27-2-armour-J6-from-H12-and-in-the-dark.jpg`: six cells. First row: the game's own view from inside H12 (the campaign tent; seed 16), flashlight off, brightened four times, before and after. Second row: 360 by 300 pixels of that view, brightened four times, before and after: the game's box with its red band, and after it the panel over the box, the conduit and the sensor. Third row: the wall at J6 front on from 3 m, flashlight off, brightened four times, before and after.
   What is wrong in it: as drawn (not brightened) none of this can be made out from H12; the view is near black, as it was. Brightened, the panel sits right on top of the game's box, so the two read as one tall thing with a red band; 3 cm lie between them. The white shape at the top left, the white dot on a far suit's case and the small red point on the far wall are the game's and were there before.

## Decisions I took

- One room a bundle (the brief), so three bundles for the three faults; I took that reading and did not wait.
- What "rough pieces at the fault" means for J6, the plainest reading I took: the fault's words on the map name a motion sensor and a wall panel, so I made those two and the conduit between them. The strobe flashes, so it is the game's (R191) and I made no body for it.
- The panel stands over the game's box, not round it or in its place: the box and its red band are the game's and show whether the fault is broken; I cover none of it. 3 cm clear (1.47 to 1.50 m).
- All in `metal`, by your word of 10:12 AM (no new part, no new material). A display that glows would be a `glow` part and a call more; I made a plain plate.
- The sensor at 3.10 m: over the suits' cases (STATED by the map: the wall suits are 2.3 m high) and under the cornice, where such a thing hangs; the height is my pick.
- Nothing tuned: no lamp, no surface, no check. The panel's paleness in the flashlight is left as it is and said.

## Open items

- The panel is a pale square in the flashlight, the palest thing on that wall from 5.3 m (928 pixels over 200 of 255, the highest 213); front on its keys do not show. For the quality rounds, or yours to say now.
- The sensor's lens does not read; the conduit has no clips; the panel has no door, no lock, no label.
- The panel sits 3 cm over the game's box; from far off the two read as one thing.
- No strobe body (the game's light hangs free under the ceiling at the hall's middle).
- Whether the hand reaches the game's box under the panel as before I did not try by hand; the panel is 6 cm deep against the box's 17 cm, and no room piece stops a hand or a body (my reading of the game, STATED).
- The fold of the new record into `data/rooms.json` is the Play settings builder's (R225); until it is made the Armour hall draws on `build` as before.
- Carried, unchanged, from `rooms-b-26`: everything under its "Open items".

## Requests

- No new REQUEST.
- Standing, not new: the Play settings builder folds the new record into `data/rooms.json` (R225); until then `node pipeline/rooms.mjs --check` says the file is not up to date.
- H12's view changed by 155 pixels (see "The hides"); it is named there for the hand-play checker.

## Next

The case that stands open in Antiquities (J7) with `rooms-b-28`, then the Loading dock's roller door alarm (J5: hoist button, siren, beacon) with `rooms-b-29`. I do not wait between rooms.
