# Room builder B: R404 (mail 565), does Lobby fitting 1 light the Security office through the wall?

Dec 16, 1:26 PM MT. HIGH: the item is done. Diagnostic only. No product file changed, no bundle, nothing built, nothing pushed, no credits. rooms-b-48 is unchanged. I judge no fault.

Every number below is MEASURED on my machine unless it says STATED or UNKNOWN. My machine draws in software: this says nothing about a Quest 3 or a gaming PC.

## The tree, exactly

- Branch `team/rooms-b`, tip 99caa18 (the tip of rooms-b-48), on `build` 507d42a. `git status` had no changed tracked file before the run and none after it.
- The records folded in my clone only by `node pipeline/rooms.mjs` (my `out/work/fold.sh`); 14 rooms folded; against `build` 507d42a the records of `dock` and `lobby` differ (my bundles 46 to 48). `data/rooms.json` was put back after the run.
- `config/rules.json` was not touched (it has no entry for the office in `stage.lamp.candelaOf`). The office's 35 was set by the test before the night began, with the game's own call for tests: `window.__game.set('stage.lamp.candelaOf.office fitting 1', 35)`.
- Your bundle (5f7e019 on ce7438b) was fetched into FETCH_HEAD only, to read its one change (`config/rules.json`: `"office fitting 1": 35`). It was not merged and not checked out.
- The same pictures as yours: my three pictures at S14 have the same file marks and pixel marks as the `proposal` rows of your audit: off (file 3a5d7bcf87029655, pixels a4f7dc8f65ce715e, mean 15.212), office alone (pixels 3f8a96c9a4c1ddb5, mean 169.216), both (pixels 1ec09b67ddd2494a, mean 206.482). So what follows was measured on the picture you measured.

## The run (one, 72 seconds, 1:08:54 to 1:10:27 PM MT)

`node out/work/r404/r404.mjs` (my own, not committed; the flow of `tools/switchview.mjs`: same harness, same keys). Seed 5, Quest setting, window 960 by 540, live game, a click starts the night, F puts the flashlight off (read back), the player put on S14's standing place [25.55, 38.05] facing the plate [25.8, 38.5], eye 1.62 m, look yaw -2.6345, pitch 0. E lights the office; the player is put at S13 [26.45, 36.25], E lights the Lobby; put back at S14; the night held at rules step 51 (12.5 s). From there on only one lamp spot's strength is set and set back, by `window.__game.set('stage.lamp.candelaOf.<spot>', value)`; three pictures are drawn; the page's own picture is taken. No page error.

| picture | what | step | mean of 255 |
|---|---|---|---|
| 1 | no room lit | 16 | 15.212 |
| 2 | the office lit, the Lobby dark | 28 | 169.216 |
| 3 (A) | both lit, as the game has them | 51 | 206.482 |
| 4 (B) | Lobby fitting 1 at 0 | 51 | 195.954 |
| 5 | Lobby fitting 1 back at 70 | 51 | 206.482 |
| 6 | control: the office lamp at 0 | 51 | 136.271 |
| 7 | the office lamp back at 35 | 51 | 206.482 |
| 8 | Lobby fitting 3 at 0 | 51 | 188.862 |
| 9 | Lobby fitting 2 at 0 | 51 | 205.791 |
| 10 | all three Lobby lamps at 0, the Lobby still lit | 51 | 169.216 |
| 11 | all back | 51 | 206.482 |

- Exact return: pictures 5, 7 and 11 are picture 3 in every pixel (0 of 518,400 differ; the same file mark db5fe3ca94806b4a).
- The source was isolated: picture 4 differs from picture 3 in 516,043 of 518,400 pixels, the largest step of one colour 75 of 255.
- The control shows that the test's setting works on a held step: with the office lamp at 0 the mean falls by 70.211.
- Picture 10 is picture 2 in every pixel (file mark 8d16ad4b383d96d3): in this view the whole of what the lit Lobby adds (37.266) is the light of its three lamps, nothing else.
- Alone, fitting 1 takes 10.528 off the mean, fitting 3 takes 17.620, fitting 2 takes 0.692. They do not add up to 37.266 because the picture is capped at 255.

## Two points of the office, with Lobby fitting 1 on, off, on

Lobby fitting 1 is at [25, 5, 32.5] (`data/lampspots.json`). The point of a pixel is where the ray from the eye through it first meets a triangle of `public/rooms/office.glb` or `lobby.glb` (field of view 75 degrees up and down, `config/rules.json` `hand.fov`).

Point 1, pixel (780, 200): the office's south wall, [25.186, 1.896, 39.850], face looking north, 7.981 m from the lamp, turned towards it (cosine 0.921).

- Colour at the pixel: on [253, 223, 173], off [245, 216, 163], on again [253, 223, 173]. Mean of 9 by 9 pixels round it: 225.67, 217.89, 225.67. With the Lobby dark (picture 2): [236, 206, 152].
- Built surfaces on the straight line from the lamp to the point, four: the Lobby's south wall, its Lobby face at [25.059, 4.008, 34.850] and its far face at [25.067, 3.881, 35.150] (`lobby_plaster`; this is the wall above the office, the Lobby being 6 m high and the office 3 m); the office's roof at [25.102, 3.300, 36.525] and the office's ceiling at [25.120, 3.000, 37.236] (`office_plaster`).

Point 2, pixel (200, 270): the south side of the doorway D21, the office's half of it, [25.912, 1.620, 38.200], face looking north, 6.689 m from the lamp.

- Colour at the pixel: on [234, 203, 150], off [198, 166, 117], on again [234, 203, 150].
- Built surfaces on the straight line, four: the same wall at [25.376, 3.606, 34.850] and [25.424, 3.429, 35.150], the office's roof at [25.459, 3.300, 35.367], the office's ceiling at [25.540, 3.000, 35.873].

Neither line goes through D21 (the map: in the wall x 26, z 36.8 to 38.2, 2.1 m high) nor through the office's window onto the Lobby (the map: x 21.5 to 24.5 at z 35; cut 1.0 to 2.2 m up): both lines cross z 35 at x 25.1 to 25.4, 3.4 to 4.0 m up.

## The whole view: attribution against a real view through the doorway

A ray from the eye through every second pixel (129,600 rays), each against all 8,950 triangles of the two rooms' built files; then, for the point each ray shows, the straight line from Lobby fitting 1 to it against the same triangles (the two glass panes are not counted as solid; no line met glass and nothing else).

| what the ray shows | on the line from Lobby fitting 1 | rays | fall by more than 12 | mean fall | largest | part of the view's fall |
|---|---|---|---|---|---|---|
| the office's plaster | a solid built surface | 100,207 | 17,898 | 9.76 | 59.3 | 7.545 |
| the office's wood | a solid built surface | 8,063 | 906 | 7.86 | 52.5 | 0.489 |
| the Lobby's plaster (the Lobby's half of the doorway's south side) | a solid built surface | 8,370 | 8,370 | 35.86 | 48.1 | 2.316 |
| the Lobby's plaster through the doorway | a clear line | 9,115 | 0 | 1.13 | 2.0 | 0.080 |
| the Lobby's floor through the doorway | a clear line | 3,845 | 0 | 3.91 | 7.9 | 0.116 |

- The view falls by 10.546 on these rays (10.528 on every pixel).
- No ray that shows an office surface has a clear line from Lobby fitting 1: 108,270 of 108,270 have a solid built surface on it, and the first one from the lamp is the Lobby's plaster for every one of them. They carry 8.034 of the fall.
- A real view through the doorway of something that lamp lights along a clear line carries 0.196 of the fall.
- The rest, 2.316, is the Lobby's own half of the doorway's side, which that lamp also reaches only through the walls above.
- For the Lobby's light as a whole (picture 3 against picture 2, 37.414 on these rays): 20.951 on rays that show the Lobby (16.5 in 100 of the view), 16.463 on rays that show the office.
- Lobby fitting 3 [30, 5, 37.5], for comparison only: of the office-showing rays 93,960 have a solid built surface on its line (they carry 3.700 of that lamp's 17.728) and 14,310 have a clear line (0.851); the Lobby seen through the doorway carries 13.177. At point 1 its line crosses the Lobby's face of the east wall at [26.150, 2.518, 39.379] and the office's at [25.850, 2.324, 39.526], south of D21 and above its head.

## What the code says (read at 99caa18, STATED from reading, not changed)

- `src/game/things.js`: the night's lamps are a pool of `stage.lamp.pool` (8) point lights, reach 13 m, fall-off 2, moved to the lamp spots of the lit rooms nearest the player. None is made with a shadow.
- `src/core/play.js`, `ownStandIns`: a rough room's surface takes a stand-in light only when it stands inside the room, but a light whose fall-off is 1.9 or more (its own words: "the night's lamps, beacon and strobe fall off by 2 and are left alone") is taken by every surface.
- So what I measured is what these lines do: a rough room's surface takes every night lamp within 13 m whatever stands between. Nothing in a room's file, record or built files says which lamps its surfaces take; I have nothing in my rooms to set for this.

## The picture (one)

`rooms-b-r404-1-lobby-fitting-1.jpg`, 1600 wide, quality 88, four panels: A, B, A minus B made 8 times stronger, and what each ray shows. Looked at 480 wide, full size part by part, and brightened four times. What is wrong in it:

- Panels A and B are a lit room close to a wall: pale, with little to tell them apart by eye but the band at ring 2. Brightened four times both are white all over but for the desk.
- In the third panel the south wall shows square steps: the difference there is a few steps of 255 made 8 times stronger.
- In the fourth panel the things that are not in the rooms' built files (the pot, the switch plate, the words "E: light off") have the colour of what stands behind them.
- The fourth panel's orange is "shows a surface of the Lobby's file": its right-hand band is the Lobby's half of the doorway's own south side, not something seen through the doorway.

## Checks and scope

- Not run: the six checks. No tracked file changed (tip 99caa18, tree clean before and after), so the checks of rooms-b-48 stand (mail 500: no needless rechecks).
- One run, one seed, one place, one step, one setting. No switch grid, no feed, no change of a tolerance, a brightness or a room. The R398 owners' tests were not touched or run.
- The ray work reads the two rooms' built files only. Things the game draws that are not in them (the night's boxes, the grey box's door slab, loose things) are not in it; they could only add something on a line, not take a wall away.
- I draw no conclusion from the mean alone: the points, the lines and the per-ray table above carry it.
- UNKNOWN: a real Quest 3. UNKNOWN and not looked at: any other switch or room.
- Carried open, not chased (mail 545): the feed marks of cameras 3 and 9.

Files in my clone, not committed: `out/work/r404/r404.mjs`, `r404.json`, `look.py`, `look2.py`, `look3.py` and their `.out`, `point.out`, `sheet.py`, `pics/` (11 pictures).

I stand down until another scoped room item.
