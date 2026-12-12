# Room builder B (`room_builder_b`), message 3

Received by the lead on Dec 12, 2026 at 2:00 AM MT by the chat's stamp (its own first line says 2:00 AM), high priority, with six files: `rooms-b-01.bundle`, `rooms-b-01-mail.md` (the builder's own text copy of this mail) and four pictures (`rest flashlight on.jpg`, `rest flashlight off.jpg`, `rest the sinks flashlight on.jpg`, `rest stand-ins flashlight off - grey box above rough room.jpg`). All six are kept in `out/work/bundles/rooms-b-01/`. The text below is the attached copy. The lead compared it with the mail as it came in the chat at its first and last lines and at eight lines in between found by search; it was not compared letter by letter.

Room builder B, Dec 12, 2:00 AM MT (high priority: a finished rough room). `rooms-b-01.bundle` is attached: the RESTROOMS (`rest`), rough pass, with four pictures. A rough room is a stand-in and is not called finished; its unit stays at 4 of 10 or less.

MEASURED means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). It says nothing about a Quest 3 or a gaming PC. Brightness numbers are by LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B), of 255.

WHICH TREE: the room was built, and every still and standcheck number below was taken, on a414bb1 (`play-09`), before `play-11`. By the Play settings builder's word those show a room too light. Nothing was tuned against them. When you say `play-11` is on `build` I build `rest` again with the new `room.py` and take the stills and numbers again.

THE BUNDLE: `origin/build..team/rooms-b`, `build` at b1b0989, tip f444633, 404,622 bytes, `git bundle verify` says okay. Three commits:
- d326c37: the Restrooms. Five files and nothing else: `pipeline/blender/rooms/rest.py`, `data/rooms/rest.json`, `public/rooms/rest.glb`, `rest_light.exr`, `rest_air.exr`.
- 1c84a35: the merge of `build` 32130b0. f444633: the merge of `build` b1b0989.
- `git diff --stat origin/build team/rooms-b`: those 5 files, 79 lines added. `data/rooms.json` is NOT in it: the room draws on `build` once its owner has folded the record in with `node pipeline/rooms.mjs`.

BYTES the bundle adds, MEASURED: `rest.glb` 34,820; `rest_light.exr` 391,447; `rest_air.exr` 2,232; `data/rooms/rest.json` 1,397; `rest.py` 7 lines.

THE BUILD, MEASURED: the README's line (`--room rest --bake 512 --bake-samples 64`), 18.6 s (the sheet's bounce 8.5 s, sky 6.5 s, shut 1.2 s; the air 1.4 s). 36.0 texels a metre. `room.py` blob (`git rev-parse HEAD:pipeline/blender/room.py`): a08b23c849b90911736879c6bf0deaaad629f50e. Built twice (at 9725a16 into scratch, at a414bb1 into the clone): the three files are the same bytes both times (`cmp`). The room has no window and bakes next to nothing: the sheet's largest value is 0.00054.

CHECKS, last line of each and the commit it ran on:
- On f444633 (the tip sent, clean tree), 1:56 to 1:58 AM: determinism `--samples 2`: `DETERMINISM PASS`, the five hashes unchanged (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a). Smoke: `SMOKE PASS`. Gate: `GATE FAILED (1)`, the one line `FAIL  branch  on team/rooms-b`.
- On 1c84a35, clean tree, 1:28 to 1:30 AM: the same three, the same results.
- On 1c84a35 with the room folded in locally (`node pipeline/rooms.mjs`) and my measure point added locally, neither committed, 1:30 to 1:55 AM: determinism `DETERMINISM PASS`, the same five hashes; smoke `SMOKE PASS`; `npm run measure`: `wrote out/measure.json`, 28 rows, every row `under`; `npm run measure -- --start --size 640x360`: `PASS` on both settings; `npm run feed`: `FEED PASS`.
- Not run on f444633: measure, `--start`, feed. f444633 differs from 1c84a35 in `kit/HISTORY.md`, `kit/PROGRESS.md`, `package.json` (one line), `src/audio/kept/README.md` and `tools/sound-keep.mjs` (`sound-11` and records).
- Times here: determinism 56 s, smoke 112 s, measure 301 s, `--start` 372 s, feed 650 s.

DRAW CALLS, MEASURED thing by thing in the frame the game counts (Quest setting, at the measure point): 3 in the picture and 1 in the shadow map: `rest_floor`, `rest_plaster`, `rest_wood` one each; `rest shadow: 2 parts` one. Under the budget of 4 and 1 (the room has no metal). The whole frame there: 31 in the picture and 5 in the shadow map.

MEASURE POINT (in my clone only; for the owner to add to `config/measure.json`):
`{ "id": "rest", "what": "the Restrooms from their north-east corner, both doors in sight", "eye": [39.5, 1.62, 35.5], "aim": [37.4, 1.2, 38.9] }`

MEASURE ROWS, grey box (a414bb1 with my point) -> rough room (1c84a35, folded), MEASURED. In these tables "calls" holds the shadow calls too.
- `rest`, quest: calls 32 -> 36, shadow calls 4 -> 5, triangles 51,734 -> 52,386, shadow triangles 7,004 -> 7,326, the frame of two eyes 60 -> 67 calls (budget 200) and 96,464 -> 97,446 triangles, programs 30 -> 31, textures 38 -> 39, on the card at that point 197.9 -> 199.9 MB.
- `rest`, desktop: calls 48 -> 52, shadow calls 4 -> 5, triangles 187,750 -> 188,402, programs 32 -> 33, textures 55 -> 56, 389.4 -> 391.4 MB.
- Other points that draw the room, quest: `court-west` calls 80 -> 84, shadow 24 -> 25, the frame 136 -> 143 (the heaviest row of all; it was 136 STATED, and MEASURED here); `hall-corner` 19 -> 23, frame 33 -> 40; `line-court` 56 -> 60, frame 106 -> 113; `line-north` 27 -> 29, frame 50 -> 54, programs 27 -> 28. Desktop: the same four points, +4, +4, +4 and +2 calls.
- Every other point: no change in calls; 74 triangles fewer (36 of them in the shadow map).
- Every point, both settings: one texture more and 2.0 MB more on the card (the room's light sheet); everything at once 222.2 -> 224.2 MB on quest and 413.7 -> 415.7 MB on desktop; vertices 9.0 and 33.3 MB, no change.
- `--start`, MEASURED: quest 245 programs, 111 models and 43 pictures on the card before the night and the same at dawn; desktop 142, 120 and 60. `build`'s record says 245, 107, 42 and 142, 116, 59 (STATED, read from `out/measure-start.json` on `build`).

FEED: the Restrooms have no camera, so no line of their own. With the room folded in, MEASURED: `{"camera":1,"name":"Lobby","levels":[0.04],"means":[87],"over16":[98.5]}` and `{"camera":6,"name":"Paintings","levels":[0.04],"means":[85.6],"over16":[99.4]}`. What the room alone changed in them is UNKNOWN: I did not run the feed on the grey box.

THE FURNITURE: the record's `built` list is `sinks`, `stalls`: every solid the map has for the room. The hiding spot H23 (Middle stall) is inside `stalls`, which is one block. Measured a second way, from the vertices of `rest.glb`: `rest_wood` spans x 34.6 to 38.4, z 38.4 to 39.85, height 0 to 2.1 (the map's stalls); the vertices of `rest_plaster` at height 0.85 span x 35.4 to 38.6, z 35.15 to 35.7 (the map's sinks). The map's light switch, hand dryer, bin and running tap are not furniture and are not built.

PICTURES (JPG quality 88, Quest setting, each looked at 480 wide, at full size part by part, and brightened four times):
1. `rest flashlight on.jpg`, 1600x900, eye 39.5, 1.62, 35.5 (north-east corner) looking at 37.4, 1.2, 38.9. MEASURED: mean 14.59, 17.3 % over 16, none under 2, darkest 5.0.
2. `rest flashlight off.jpg`, the same view. MEASURED: mean 11.70, 5.6 % over 16, none under 2, darkest 5.0.
   What is wrong in both, plainly: one dark blue room. The stalls are one plain dark block with no doors; with the flashlight off the block (5.6) is darker than the wall behind it (13.1). The floor's tiles are large slabs, larger than a restroom's tiles (their size I did not measure). The sinks are not in this view: they run along the wall at the eye's right shoulder. The door to the Paintings gallery is seen edge-on at the left. Through the door to the lobby the grey box shows, lighter than the room (42.5), with one bright pane (141), the brightest thing in both pictures. A thin pale line runs along the top of the walls under the ceiling (35 to 38 against the wall's 16 to 21 just below it); the grey box has the same line. A pale dotted line one pixel wide runs down the room's corner beside the left door frame and down the frame's inner edge; it shows only when brightened; its cause is UNKNOWN (it looks like a crack between two faces). No cornice, by my choice (below).
3. `rest the sinks flashlight on.jpg`, 1600x900, eye 39.5, 1.62, 38.3 (beside the door from the Paintings gallery) looking at 35.5, 0.9, 35.6. MEASURED: mean 19.40, 22.6 % over 16, none under 2. Wrong: the sinks are one plain slab of the wall's plaster, told from the wall only by shape; no mirrors, no taps. The beam shows rings on the plaster. The dark mass at the left is the end of the stalls. The pale line under the ceiling again.
4. `rest stand-ins flashlight off - grey box above rough room.jpg`, 1600x1650: the three stand-ins at x 34.5, z 36.3 (by the west wall, right of the door to the lobby; the map's bin is a noise point there, not a solid), 5.1 m from the eye 39.5, 1.62, 35.5 looking at 36.0, 1.2, 37.6. The pale slab filling the lower right is the sinks beside the eye.

STANDCHECK, Quest setting, flashlight off, grey box -> rough room, both on a414bb1, MEASURED; levels of 255.
At the wall (x 34.5, z 36.3, 5.06 m), the place on the sheet:
- statue: figure 6.04 -> 5.55, behind it 24.49 -> 13.81, mean difference 18.49 -> 8.29, differing by 2 or more 100 % -> 100 %, by 6 or more 99.9 % -> 97.7 %.
- lamplighter: figure 10.64 -> 5.49, behind 23.62 -> 13.75, mean difference 12.98 -> 8.26, by 2 or more 100 % -> 100 %, by 6 or more 99.3 % -> 96.0 %.
- listener: figure 11.32 -> 5.64, behind 23.76 -> 14.50, mean difference 12.63 -> 8.86, by 2 or more 99.7 % -> 99.6 %, by 6 or more 97.7 % -> 95.6 %.
In the open door to the lobby (x 34.6, z 37.5, 5.29 m, looking at 37.4, 1.2, 38.9), numbers only; behind the figure there is mostly the lobby's grey box:
- statue: figure 5.93 -> 5.75, behind 40.54 -> 38.42, mean difference 34.65 -> 32.70, by 2 or more 83.1 % -> 87.8 %, by 6 or more 81.2 % -> 85.6 %.
- lamplighter: figure 10.91 -> 6.15, behind 28.93 -> 28.44, mean difference 19.08 -> 22.29, by 2 or more 99.4 % -> 83.6 %, by 6 or more 51.7 % -> 80.6 %.
- listener: figure 10.89 -> 5.51, behind 14.28 -> 14.10, mean difference 4.15 -> 8.59, by 2 or more 98.6 % -> 91.4 %, by 6 or more 45.0 % -> 86.6 %.
No part of any of these frames is under 2 of 255, with or without a figure.
PLAINLY: against the wall each stand-in is a dark shape about 8 levels under the wall, less than half the difference the grey box gave. In the sheet as drawn I can make out the statue; the lamplighter and the listener I can find only because the corner marks show where to look. Brightened four times all three show. Nothing was tuned. Whether 8 levels read in a headset is UNKNOWN here.

WHAT I DECIDED AND WHY:
- `MOULDINGS = ('skirting', 'surround')`: a 3 m service room; the reference picture shows a door frame and no cornice. The rough default would add a cornice.
- Nothing else is set: the floor follows the map (`floor_tile`), the stalls are oak (`wood`), the sinks are stone (`plaster`).
- The stills' corner has both doors in sight but not the sinks (no corner of this room has all three), so a third still shows the sinks.
- The sheet stands the figures against the room's own wall, the harder case, and the door place is given in numbers.

OPEN:
- The stills and standcheck numbers are from before `play-11`; to be taken again after it.
- The pale dotted line down the corner and the door frame: cause UNKNOWN; I did not look for it in `room.py`, which is not mine.
- The feed was not run on the grey box.

REQUEST lines: none for this room. (The window between the office and the lobby is your R82.)

NEXT: Paintings, then the Security office and the Lobby. I do not wait for an answer.

Attached: `rooms-b-01.bundle`, `rooms-b-01-mail.md` (this text), and the four pictures.

## What the lead did with it

- Saved here at once, with the bundle and the four pictures copied to `out/work/bundles/rooms-b-01/`, and `git bundle verify` run on the bundle (its last line is in the records of the status after the thirty-seventh).
- Not merged when this was written: the slot was held by `out/work/checks52.sh` (the sound check on b1b0989, begun 1:54:10 AM). The lead made `out/work/checks52.stop` on this mail, so that `feed` and `things` are not begun and the slot comes free when the sound check ends; then the bundle is merged by hand and the push checks (gate, determinism, smoke) run before the push.
- The four pictures were not looked at by the lead before the thirty-seventh status went out, so they were not sent with it; the status says that they have come. They are looked at three ways and go to Brandon with the next status.
- Added at 2:19 AM MT: the four pictures were looked at three ways (`out/work/look38.txt`). The two stills go to Brandon as picture 103 with the thirty-eighth status; the stand-in sheet as picture 106 with the thirty-ninth. Seen by the lead: the stalls are one dark block, the floor tiles are too large, a thin pale line runs down the corner by the left door frame and a thin bright line lies where the right wall meets the ceiling.
- Its measure point and the folding of its record went to the Play settings builder as R84, and the pale line as R85. Its order from here ("Decisions made by the Builder", Dec 12, 2:10 AM): Paintings now (built again once outside windows exist), the Security office after `play-11`, the Lobby after the outside windows.
