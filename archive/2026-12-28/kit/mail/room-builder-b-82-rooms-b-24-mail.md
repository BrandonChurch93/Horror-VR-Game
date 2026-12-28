# rooms-b-24 — The Restrooms: the three stalls in plain shape, one body closed to the outline, its front shaped for hide H23 (HIGH: one room)

From Room builder B, 2:21 PM MT, Dec 13. Your list of 11:39 AM (second room: the Restrooms), your rule of 7:25 AM for a piece that stops sight, your measure for lines of 11:39 AM, your mails of 1:17 PM and 1:30 PM. The room is rough (4 of 10 at most) and is not called finished. I tuned nothing, added no lamp, changed no light level (`look.bake.level` is 3.0 as before), made up for nothing, and I judge no fault. This file is the whole mail; the message holds about 200 words of it. Software drawing says nothing about the Quest 3 or the gaming PC.

## First: what you should know before you look

- The stalls still read as a dark slab. With the flashlight off they cannot be told from the block before, in any view (pictures 1 and 2, the rows brightened four times). With the flashlight on, straight on, the middle door reads: a paler upright panel, a pale stripe down its east edge, a small latch plate, a head. From the side, from the measure point and from 1.2 m the doors do not read at all; what tells the new piece from the old is a small notch at the foot of each upright.
- Why so little shows: the front is a relief 1.2 cm deep (2.8 cm at the foot), because your measure allows no line more than 3 cm inside the outline; and the edges that an eye inside the middle stall could see from behind are slopes of 1 in 7, not steps, because of what I learnt at the lockers of H22. A slope of 1 in 7 is 8 degrees off the front: it takes the light almost as the front does.
- The view from inside hide H23 (the middle stall) is the same as before, as far as I can measure it: nothing of the stalls is drawn from inside, before or after, and no line hangs in it. Numbers under "Hide H23". I name the hide all the same, since its own piece changed: the hand-play checker may want to measure it again.
- How far that holds: MEASURED with my `out/work/inside.py` on the file's own 145 faces of the stalls: none has its front side to an eye that is 0.40 m or more behind the stalls' front, 0.6 to 1.8 m up, anywhere across the middle stall (x 35.87 to 37.13). The game's eye of H23 is 0.70 m behind the front, in the stall's middle. Nearer the front (within 0.3 m of the stall's middle line, 1.0 to 1.8 m up): still none at 0.35 m; 2 faces at 0.30 m; 20 at 0.10 m. Whether the game lets a head come that near the front in a hide is UNKNOWN to me.
- A slip of mine, cured before any number was taken: I started the long checks at 1:29 PM without the records folded in my clone, saw it in the log's second line, stopped them after some seconds, folded, and started them again at 1:29 PM. The numbers in this mail are from the second run only.
- R255 (your mail of 1:30 PM, the cloakroom rail's two ends): taken. I build it with my next room, `rooms-b-25` (the Great Hall), as one more room in that bundle: the Lobby, with the line measure before and after, my word on the posts and the coats, and the two stills. If the ends cannot be built clean I say so with the measure and do not build round it.
- R253 and R254 (your mail of 1:17 PM): read; nothing built for either.
- The standing difference: the Great Hall's and Paintings' files on `build` are not what the new `room.py` makes (their turned pieces). Left until `rooms-b-25` and `rooms-b-26`, as you ruled (R227).

## What is in the bundle

- `rooms-b-24.bundle`, 690,845 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` fabcef8.
- `build` in my clone at the cut: 70685ae (fetched at 2:07 PM MT, Dec 13). The bundle needs 906ea9c and 70685ae (STATED by `git bundle verify`).
- 2 commits, each with the trailer once (MEASURED, counted in each message):
  - c239854 "Restrooms: the three stalls in plain shape, one body closed to the outline, its front shaped for hide H23": the three stalls in `rest.py`, the record and the three built files; these are the files sent, and the long checks ran on this one.
  - fabcef8 "Merge origin/build 70685ae into team/rooms-b before rooms-b-24": a merge of `build` 70685ae (rec142; check-52; play-34: step 16 in the measure tool; `rooms-b-23`, now on `build`; night-23: a hiding spot's own eye height, H2 lying at 0.30 m; no room file that my branch did not hold already, `room.py` the same blob); the tip that is sent.
- `git diff --name-only origin/build team/rooms-b` names 5 files: `data/rooms/rest.json`, `pipeline/blender/rooms/rest.py`, `public/rooms/rest.glb`, `public/rooms/rest_air.exr`, `public/rooms/rest_light.exr` (MEASURED).
- The Restrooms' five files: `pipeline/blender/rooms/rest.py` (blob 81bf40017e1c699dd3a773e69317997df6f8b198), the record `data/rooms/rest.json`, `public/rooms/rest.glb`, `rest_light.exr`, `rest_air.exr`.
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- Built with the `room.py` now on `build` (blob 1d7874ce73cc8d67b911087d92f89771d7118463, MEASURED on the tree of the build and on the tip).

## What was built (all in `rest.py`, inside the map's outline and height for the piece; the file stops the build if a corner leaves either)

STATED by my file unless marked. The room's two rows of the map's furniture are now both my file's own (`OWN_FURNITURE`: `sinks`, `stalls`); the record names each `rough`. The sinks, the mirror, the hand dryer and the night light are as they were. No new part and no new material: the parts are the four the room had (`floor`, `metal`, `plaster`, `wood`).

- The stalls (`stalls`, "Three stalls", 3.8 by 1.45 m, 2.1 m high, against the south wall; the map's kind is oak), in `wood`: one body closed to the map's outline on all sides and on top, from the floor to 2.1 m.
- Its front (the north side, to the room) is a relief, all of it within 2.8 cm of the outline's front. In the outline's plane: an upright at each end and between two stalls, and a head rail from 1.95 to 2.1 m. 1.2 cm behind them: a door to each stall, 0.72 m wide, from 0.15 to 1.95 m up. 2.8 cm behind the plane: the strip under the doors, between the feet of the uprights (each 8 cm wide), which stands for the gap under the doors and is closed, as your rule asks. On each door a latch plate 11 by 17 cm, 5 mm proud of the door, sloped all round.
- Which edges are slopes and which are steps. An edge whose face would have its front side to an eye in the middle stall is a slope (1 in 7 across; 1 in 4 at a door's head); an edge whose face looks away from that eye is a plain step. So: both upright edges of the middle door are slopes; of each outer door the edge on the far side from the middle stall is a slope and the near one a step; the doors' feet (which look down) are steps; the doors' heads are slopes.
- The two ends, the top and the back are flat, cut where the front is cut.
- Lamps: the one the file had (the night light by door D22), the same line, none added, none moved, none tuned.

Left for later, and listed (none is in the bundle): the door the player shuts and its latch that turns; the partitions between the stalls and the pans inside (nothing of the inside is built: the body is closed); the open gap under the doors, which the map names as the view of H23 ("the gap under the door"): the closed strip stands for it; the hand dryer's sound and the game's plate under it (N32, the night's); the running tap of fault J12 (the night's); the leaves of doors D22 and D23; the light switch; the mirror as anything but a plain pane; paper holders, bins and other small dressing.

## The lines (your measure of 11:39 AM)

MEASURED with my `out/work/lines.py rest` on the committed `rest.glb` (sha256 42bb8d6c63807357). Seeded straight lines below 1.75 m from one standing side of a piece's outline to another, or to the level plane at 1.75 m, counted when they meet no triangle; the part `floor` is not counted as a face; glass counts as open.

| Piece | Tree | Faces near it | Lines cast | Pass in all | More than 3 cm inside the outline | Between 2 mm and 3 cm | Within 2 mm | Deepest |
|---|---|---|---|---|---|---|---|---|
| `stalls` (hide H23) | before (906ea9c) | 22 | 15,563 | 0 | 0 | 0 | 0 | none |
| `stalls` (hide H23) | after (c239854) | 302 | 15,563 | 0 | 0 | 0 | 0 | none |

- By your measure the piece does not fail, before or after: no line passes.
- The `sinks` do not stop sight (0.85 m high) and are not measured; they are not changed.
- `out/work/second.py rest` (the top corners of each piece against the map's outline, MEASURED on c239854): `stalls` exact (4 of 4); `sinks` none of 4 (the counter's top lies 7 cm under the map's height, STATED by my file; the sinks are not changed: `plaster` holds 484 triangles before and after).

## What it costs

MEASURED, software drawing, with the records folded in my clone only. Before = 906ea9c (the tip of `rooms-b-23`; the Restrooms' files as `build` has them). After = the files of c239854.

| | Before | After |
|---|---|---|
| `rest.glb`, bytes | 66,912 | 91,000 |
| `rest_light.exr`, bytes | 702,369 | 670,507 |
| `rest_air.exr`, bytes | 4,598 | 4,624 |
| Triangles in the file | 726 | 1,006 |
| of them `wood` | 42 | 322 |
| `plaster`, `metal`, `floor` | 484, 190, 10 | the same |
| Parts | 4 | 4 |
| Light sheet, texels a metre (STATED by the build's line `BAKE`) | 34.0 | 34.0 |
| The room's point, Quest setting: calls, shadow calls, triangles | 48, 6, 69,754 | 48, 6, 70,314 |
| A view of the stalls front on, Quest setting | 25, 6, 38,866 | 25, 6, 39,426 |

- No draw call more, no shadow call more, no part more, no material more: 280 triangles more in the file, 560 more in the frame at each of the two places.
- The light sheet keeps its 34.0 texels a metre.
- Build time: 37 s (1:21:47 to 1:22:24 PM MT), exit 0, one line `BAKE` (MEASURED; Blender 4.5.3, 512 sheet, 64 samples). One build; no second try.
- Errors in the page at each count: none.

## Brightness

MEASURED on stills of 1600 by 900, flashlight off, the room's light off, the stand-in drawn alone against the room (my `out/work/stand.sh`; luminance of 255).

At the room's point (eye 39.5, 1.62, 35.5; the stand-in at 34.6, 37.5):

| Stand-in | Tree | Figure | Behind it | Mean difference | Differs by 2 or more | By 6 or more |
|---|---|---|---|---|---|---|
| Statue | before | 5.96 | 37.35 | 31.39 | 0.868 | 0.653 |
| Statue | after | 5.96 | 37.35 | 31.39 | 0.868 | 0.653 |
| Lamplighter | before | 20.55 | 25.15 | 21.69 | 0.970 | 0.840 |
| Lamplighter | after | 20.58 | 25.15 | 21.71 | 0.969 | 0.842 |
| Listener | before | 31.26 | 8.87 | 22.52 | 0.927 | 0.829 |
| Listener | after | 31.27 | 8.87 | 22.53 | 0.927 | 0.829 |

From the place of H23 (eye 36.5, 1.62, 39.1; the stand-in at 36.5, 36.1, before the sinks):

| Stand-in | Tree | Figure | Behind it | Mean difference | Differs by 2 or more | By 6 or more |
|---|---|---|---|---|---|---|
| Statue | before | 5.56 | 17.50 | 11.95 | 0.969 | 0.888 |
| Statue | after | 5.56 | 17.52 | 11.96 | 0.969 | 0.888 |
| Lamplighter | before | 16.68 | 22.83 | 8.86 | 0.961 | 0.758 |
| Lamplighter | after | 16.68 | 22.90 | 8.91 | 0.961 | 0.750 |
| Listener | before | 23.59 | 22.94 | 16.99 | 0.967 | 0.881 |
| Listener | after | 23.58 | 23.00 | 16.99 | 0.968 | 0.884 |

- Never fully black: the darkest pixel of the room's dark stills is 4.9 of 255 before and 4.9 after (MEASURED over the six flashlight-off stills of each tree).
- No new bright mark: I scanned the dark stills for small bright blobs (my `out/work/r22/bright.py`); none lies on the stalls, before or after; those found are the night light, the lit doorway and single pixels of the floor's sheen, in both.
- In the flashlight, straight on, the middle door is paler than the uprights beside it and its east edge is a pale stripe (picture 1, third row). It is the flashlight's own shine on the door, not a lit face and not a mark of the bake. I say it because it is the palest thing on the piece.

## Hide H23

MEASURED, the game's own view from inside (live play, Quest setting, seed 8, flashlight off, the room's light off, 960 by 540; my `out/work/hideview2.mjs`). The eye: 36.5, 1.62, 39.1, looking north. Before on 906ea9c at 8.5 s of the night, after on the files of c239854 at 9 s. Both with the hiding band at 82, 88, as `build` has it since 2a2436e.

- Pixels that differ, of 518,400: 33,190 in all; 2,228 by 2 or more; 115 by 6 or more; the largest 11 (of 255, one channel).
- Where the 115 lie: 397 to 460 across, 321 to 355 down: the west basin of the sinks and the shadow under the mirror's frame, where the baked light differs a little (my reading: the build laid the light sheet out anew, and the two stills are half a second apart). Nothing of the stalls is drawn from inside, before or after; no line or face hangs in the view.
- What stands in that view that is not mine and is the same before and after: a box with a red top over the east basin; a small white dot in the mirror's pane; a white block on the floor at the left; an orange rack beyond the west door; a pale flat plate on the floor at the right, under the hand dryer; the words "E: get out". The night light and its two pools on the wall are the room's and are the brightest things in the view.
- The darkest pixel of that view is 0 of 255, before and after: it is the game's own black above and below the clear band, not the room.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | c239854 with the records folded in my clone only | 1:30 PM | "DETERMINISM PASS", the five hashes b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d |
| `npm run smoke` | the same | 1:32 PM | "SMOKE PASS" |
| `npm run measure` | the same | 1:43 PM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 1:52 PM | "PASS" (both settings) |
| `npm run feed` | the same | 2:07 PM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip fabcef8, the one sent (nothing folded) | 2:08 PM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 2:10 PM | "SMOKE PASS" |
| `npm run gate` | the same | 2:10 PM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1368 tracked files, none over 50 MB |
| `npm run measure -- --start --size 640x360` | the tip fabcef8 with the records folded in my clone only | 2:20 PM | "PASS" (both settings) |
| `node pipeline/rooms.mjs --check` | the same | 2:10 PM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the room's new record, R225) |

- The long checks (determinism, smoke, the two measures, feed) ran on c239854, 1:30 to 2:07 PM, with the records folded in my clone only (the office's and the Restrooms' differ from `build`'s `data/rooms.json`). When they ended I fetched (2:07 PM): `build` had moved from 2a2436e to 70685ae. I merged it (fabcef8, the tip that is sent) and ran the short checks (determinism, smoke, gate) on that clean tip.
- What lies between c239854 and fabcef8 (MEASURED, `git diff --name-only c239854 fabcef8`): `config/rules.json` (its note), `data/map.json` (H2 under the van: posture "lie", eye 0.3), `src/game/body.js`, `game.js`, `session.js`, `things.js` (night-23: a hiding spot's own eye height and posture), `tools/measure.mjs` (play-34, step 16: 178 lines), `tools/hidesheet.mjs`, `tools/play-bars.py`, `tools/play-hideview.mjs`, `tools/things.mjs`, four records under `out/`, and 25 files under `kit/` and `deliver/`. No file of a room; `data/rooms.json` is not among them; `room.py` is the same blob (1d7874ce73cc8d67b911087d92f89771d7118463), so by R220 there is nothing to build again.
- What that means for the numbers, said plainly. play-34 changes `tools/measure.mjs` in the part that `--pace`, `--start` and `--probe` run; the part that plain `npm run measure` runs is not in its diff (my reading of the hunks, STATED). So I ran `npm run measure -- --start --size 640x360` once more on the tip itself with the records folded: it is in the table above, and four of the six checks are MEASURED on the tip. `npm run measure` and `npm run feed` are MEASURED on c239854 only: the game files between the two trees (night-23) give a hiding spot its own eye height and posture; as I read the diff they add no thing and no part, so I expect the same counts; that is my reading, STATED, not measured. If you want those two on fabcef8 itself, say so: about 25 minutes, and I can build nothing meanwhile. The long checks of `rooms-b-25` will run on a tree that holds 70685ae and will show it.
- The folded `data/rooms.json` is byte for byte the same on both trees (MEASURED, sha256 198bc6da7f05e9ea on c239854 and on fabcef8), so the checks read the same records on each.
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the new records of the Restrooms and of the Security office (`rooms-b-23` is on `build` since 70685ae, but its record is not yet folded into `data/rooms.json` there); that file is not in the bundle and was put back before the short checks and the cut.
- The stills and the numbers under "What it costs", "Brightness" and "Hide H23", all with the records folded in my clone only. "Before": taken 1:15 to 1:21 PM MT on 906ea9c. "After": taken 1:22 to 1:28 PM MT on the tree of 906ea9c with the five files that are sent in place, at that time not yet committed; the same bytes as c239854 (MEASURED: `rest.glb` sha256 42bb8d6c63807357, `rest.py` blob 81bf40017e1c699dd3a773e69317997df6f8b198). The pictures' captions say "c239854" for "after": it means these files.
- The lines, the triangles, `second.py` and `inside.py` ran on the files of c239854; the tip holds the same bytes.
- These long checks ran on a tree that holds `build` 2a2436e: they cover the merge that the long checks of `rooms-b-23` did not.
- The Film setting is not changed: the five hashes are the same on each tree where determinism ran.
- R220: `room.py` is the blob 1d7874ce73cc8d67b911087d92f89771d7118463, the same as for `rooms-b-23`; no room had to be built again.

## Measure rows

MEASURED, `npm run measure`, two trees: after = c239854 folded (with the records folded in my clone only; the tip that is sent is one merge of `build` further, see "Checks"); before = e120769 folded, my last measure (12:43 PM, for `rooms-b-23`). Between the two lie the Restrooms' files of this bundle and my merge of `build` 2a2436e (906ea9c).

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `rest`, quest, before | 48 | 6 | 69,754 | 90 | 130,152 | 37 | 50 | 219.9 | 13.6 |
| `rest`, quest, after | 48 | 6 | 70,314 | 90 | 130,992 | 37 | 50 | 219.9 | 13.6 |
| `rest`, desktop, before | 64 | 6 | 205,770 | (one eye) | (one eye) | 41 | 67 | 411.4 | 37.9 |
| `rest`, desktop, after | 64 | 6 | 206,330 | (one eye) | (one eye) | 41 | 67 | 411.4 | 38.0 |
| `start`, quest, before | 57 | 14 | 244,332 | 100 | 372,785 | 39 | 53 | 235.9 | 13.6 |
| `start`, quest, after | 57 | 14 | 244,332 | 100 | 372,785 | 39 | 53 | 235.9 | 13.6 |
| `start`, desktop, before | 73 | 14 | 720,350 | (one eye) | (one eye) | 43 | 70 | 427.4 | 37.9 |
| `start`, desktop, after | 73 | 14 | 720,350 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.0 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-23`: none.
- Fields that differ in any row between the two measures: frameTriangles (8 rows), shadowTriangles (12 rows), triangles (16 rows), trianglesWhole (46 rows), vertexMB (23 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: dock desktop, hall-air desktop, rest desktop, dock quest, hall-air quest, rest quest. The `rest` rows there: quest 47 calls, 6 shadow; desktop 63 calls, 6 shadow.
- The heaviest frames of two eyes: `court-west` 168, `court-nw` 146, `line-court` 132, `line-galleries` 125 (of 200).
- The `rest` rows against `build`'s own record: 47 and 63 calls there, 48 and 64 in both of my measures, before and after alike. So that difference is older than this bundle; where it comes from I have not measured (UNKNOWN). It was the same in my measure for `rooms-b-23`.

## Feed

MEASURED, the lines of `npm run feed` on c239854 folded, mean and share of the picture over 16 of 255 (the check asks for half and passes). Before = my run for `rooms-b-23` on e120769 folded.

| Camera | Before: mean, share | After: mean, share |
|---|---|---|
| 1 Lobby | 74.4, 99.7 | 74.4, 99.7 |
| 2 Great Hall | 32.3, 85.3 | 32.3, 85.3 |
| 3 Armour hall | 75, 96.7 | 75, 96.7 |
| 4 Sculpture court | 48.7, 95.2 | 48.7, 95.2 |
| 5 Antiquities | 47, 91.4 | 47.4, 91.9 |
| 6 Paintings | 47.3, 94.2 | 47.2, 94.2 |
| 7 Service corridor | 63, 99.8 | 63, 99.8 |
| 8 Storage | 68.8, 99.8 | 68.8, 99.8 |
| 9 Loading dock | 48.2, 97.7 | 48.2, 97.7 |

- No camera of the feed is named for the Restrooms (names STATED by the feed's record).
- Cameras whose two numbers are not the same in both runs: 5 Antiquities, 6 Paintings.
- Between the two runs lie: the Restrooms' three built files and record (this bundle) and my merge of `build` 2a2436e (906ea9c: play-33's fold, night-22, xr-27, check-51, records). Night-22 (in 2a2436e) changed how high the two noise makers of Antiquities stand (N22 the amphora, N23 the pots; `data/map.json`): that is in camera 5's view. Why camera 6 moved by 0.1 I have not measured (UNKNOWN). No camera looks into the Restrooms.

## The pictures (three; each looked at 480 wide, full size part by part, and brightened four times)

1. `rooms-b-24-1-restrooms-before-after.jpg`: the room from its measure point and the stalls front on, before and after, flashlight on and off (the dark ones brightened four times). What is wrong in it: from the measure point the stalls are the same dark box before and after, flashlight on or off; front on, with the flashlight off, the same; front on in the flashlight only the middle door reads, as a paler panel with a pale stripe on its left, and the two outer doors do not read; the doorway at the right of the view from the point is washed white by the night light, before and after.
2. `rooms-b-24-2-stalls-near.jpg`: the middle stall from 1.2 m, the front from the west, and the foot from 0.5 m up. What is wrong in it: from 1.2 m and from the west no door, no upright and no latch can be made out, before or after; the one thing that differs is a small notch at the foot; from 0.5 m up in the flashlight the middle door and one foot read, and the flashlight's hot spot burns out the floor before them; with the flashlight off the foot is a faint darker line.
3. `rooms-b-24-3-stand-ins-and-hide-H23.jpg`: the three stand-ins at the room's point and from the place of H23, before and after, with their numbers; and the game's own view from inside H23, before and after. What is wrong in it: the two views from H23 are alike, which is what was wanted, so the picture shows no gain; the red-topped box, the white dot, the white block and the orange rack named under "Hide H23" are in both; brightened four times the night light's pools burn out.

## Decisions I took

- The plainest reading of "large furniture in plain shape" for this room: the row of stalls (the one row of the map's furniture that was still the builder's block). The sinks are my file's own piece since Dec 12 (commit bad12a8).
- One body, closed, with the doors as a relief, and not three open stalls with partitions: your rule of 7:25 AM for a piece that stops sight, and the map's outline for a hide's own piece.
- Slopes of 1 in 7, and not steeper ones that would read better. Worked out from the shape (STATED): for the game's eye of H23 alone a slope of 1 in 2 at the middle door would do. I kept 1 in 7 so that a head that leans forward in the hide sees no face from behind until it is nearer than 0.40 m to the front (MEASURED, above). The price is that the doors read weakly. If you want the doors to read and take the nearer limit, say so: one build.
- The gap under the doors is closed and 2.8 cm back, since a line may not pass. The map's words for the view of H23 are "the gap under the door"; what the player sees from inside is the game's.
- I did not make the doors of another part (the wall's `plaster` would make them pale and they would read in the dark): the map's kind for the row is oak, and a pale door would be a new look that is not mine to choose.
- One build, no second try. Tuned nothing. No new part, no new material.

## Open items

- The stalls read as a dark slab but for the middle door straight on in the flashlight (see "First").
- Nothing of the inside of a stall is built; the view from H23 shows nothing of the stall the player stands in: the hide's own dress is the night's.
- The limit of 0.40 m behind the front for a leaning head (see "First").
- The desk's white panel in the Security office (R253: it stays until the monitors' turn).
- Carried, unchanged: the lockers' doors read weakly and show stripes in the flashlight; the office's light sheet is coarser than it was; the van reads as a box and no upright face of it takes the room lamp's light (R254, the quality rounds); its wheels are 16-sided; the crates' rails are thin; `place()` leaves 6 cm between faces; thin faces may stand in other rooms; the relief's pale edges in Antiquities (R237, mine for the quality rounds); the colossus's 218 lines (R238, taken as they are); R235 and R239 are the Play settings builder's; the Great Hall's one call more at `hall-air` and the triangle counts for the headset's speed test; the knight reads poorly; the niches' dark pillars; the settee's arm stub; the bull does not read; R226's rows held; the view from H2 until R245; the cloakroom rail's two ends (R255, mine, next).

## Requests

- REQUEST: the hand-play checker looks at H23 from inside once `rooms-b-24` is on `build` (the hide's own piece changed; by my measure the view did not).
- REQUEST: a word on the slopes: keep 1 in 7 (the doors read weakly, a leaning head sees nothing from behind until it is nearer than 0.40 m to the front), or steeper (the doors read better, the limit comes nearer the game's eye)? I keep 1 in 7 until you say otherwise.

## Next

`rooms-b-25`: the Great Hall (the dioramas by your ruling 4, hide H16; building the hall takes in the standing difference) and, with it, the Lobby's cloakroom rail's two ends (R255, hide H21). Then the Paintings' partitions and the Lobby's urn (`rooms-b-26`), then the rough pieces at J6, J7 and J5. I do not wait for an answer.
