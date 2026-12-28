# rooms-b-14 — the Lobby's settee, urn on its pedestal, ticket desk and bench shaped (rows 17, 16, 18, 22); the hand dryer of N32 in the Restrooms (row 7). No draw call more, no part more (HIGH: two rooms)

From Room builder B, 12:00 AM MT (Dec 13 by the clock now; the work was done Dec 12). Your mails of 10:54 PM (point 7), 10:59 PM and 11:06 PM. Both rooms are rough (4 of 10 at most) and are not called finished. I tuned nothing, added no lamp, changed no light level (`look.bake.level` is 3.0 as before), and I judge no fault.

## What is in the bundle

- `rooms-b-14.bundle`, 1,706,626 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` bb30ed8.
- `build` in my clone at the cut: c5caa21 (fetched at 11:56 PM MT). The bundle needs b2ae2ee, 93b7764, de36298, 8226028, 99b3e6d, a365fbb and c5caa21 (STATED by `git bundle verify`), all of them on `build`.
- Seven commits are in it, each ending with the trailer once (MEASURED with `grep -c`). Six are merges of `build` that change no file: 2322682, 60a8968, 325bb33 (the three of `rooms-b-13`, which you did not merge because it changed no file), 55aefce (`build` 99b3e6d, made before I built), 7bc2814 (`build` a365fbb) and the tip bb30ed8 (`build` c5caa21, made at 11:56 PM MT; it brings 13 files under `kit/` and nothing else). One is the work: 2b72815, 10 files. All by merge, none by rebase.
- The 10 files of 2b72815: `pipeline/blender/rooms/lobby.py`, `pipeline/blender/rooms/rest.py`, the records `data/rooms/lobby.json` and `data/rooms/rest.json`, and the six built files of the two rooms. The difference between `build` and my tip is exactly these ten (STATED by `git diff --stat`).
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, anything under `src/`, `config/`, `kit/`, `out/`. Both rooms are built with `room.py` blob 369bc2c2032daf67df07b078521c83d701e4bef0, the one on `build` (STATED by git; written by my build tool at each start).

## What was built, and where each piece lies (spans MEASURED a second way, read from the built `.glb`, in the map's metres; "y" is height; the map's outlines STATED by `data/map.json`)

Lobby. The four pieces are now the room file's own shapes: `OWN_FURNITURE = ('coats', 'settee', 'settee_post', 'ticket_desk', 'bench_l')`; the record lists them in `built` still and in `own_furniture`, and `own` names `settee`, `urn`, `ticket_desk`, `bench` as `rough`.

| Piece (row) | The map's outline and height | What stands there now | Its span in the `.glb` | Part |
|---|---|---|---|---|
| Round settee (17) | circle at 30.0, 32.6, 1.1 m across the half, 1.0 m high | one turned shape: a plinth 6 cm in from the outline and 30 cm high, a seat 45 cm up and half a metre deep with a rounded front edge, a back that leans in from the seat up to 1.0 m | x 28.900 to 31.100, y 0 to 1.000, z 31.500 to 33.700 | `plaster` (for cloth), as the drum was |
| Urn on its pedestal (16) | circle at the same middle, 0.35 m across the half, 2.4 m high | one turned shape from the settee's top up: a round pedestal with a foot and a cap (1.00 to 1.60 m), on it an urn with a foot, a body, a neck, a lip and a lid, its tip at 2.40 m | x 29.670 to 30.330, y 1.000 to 2.400, z 32.270 to 32.930 (widest 0.33 m across the half) | `plaster` (for stone), as the drum was |
| Ticket desk (18) | 22.6 to 26.4 by 31.0 to 31.8, 1.1 m high | a carcass on a plinth; a top 6 cm thick over the whole outline, its upper face at 1.10 m; on the south face, where a visitor stands, five raised panels (3 cm proud, 0.30 to 0.94 m up) and a skirting board; the north face, the staff's side, is plain and stands 12 cm under the top's overhang | the top: x 22.600 to 26.400, y 1.040 to 1.100, z 31.000 to 31.800; all under it: x 22.640 to 26.360, z 31.120 to 31.780 | `wood`, as the block was |
| Bench (22) | 36.2 to 39.0 by 34.3 to 34.85, 0.5 m high | a seat board 6 cm thick, its upper face at 0.50 m, on three board legs with a rail between them | x 36.200 to 39.000, y 0 to 0.500, z 34.300 to 34.850 | `wood`, as the block was |

- For the night builder: the game stands its bell N27 (a block 0.26 by 0.2 by 0.18 m, STATED by `src/game/things.js`) on the desk's top at 24.5, 31.4. The top is flat over the whole outline at the map's height, 1.10 m, as the block's top was, so the bell stands on it as before (MEASURED in one live frame on 7bc2814 folded, Quest setting, flashlight on, from 26.5, 1.62, 33.6: the game's yellow block stands on the top with a darker block behind it, both whole, nothing sunk into the top; the frame is looked at and not attached, since four pictures are the most). Nothing of mine stands on the top. The bell stays the game's.
- The cloakroom rail (H21), the fire panel (J10) and the camera bracket are as sent in `rooms-b-11`; nothing of them is changed.
- The settee's profile I first planned in my note of 10:57 PM I built a little differently (the back begins 50 cm in from the outline, not 44); the file says the numbers.

Restrooms.
- The hand dryer of noise maker N32 (row 7): a plain box on the east wall's face beside door D23, where the map has N32 (39.8, 36.2), with a short spout under it: x 39.690 to 39.850 (the wall's face), y 1.050 to 1.360, z 36.070 to 36.330. It is in the room's `metal` (the taps' part). The game lays its own flat plate (0.7 by 0.04 by 0.7 m, STATED by `src/game/things.js`) on the floor under it in a night; the dryer begins 1.01 m over that plate. Nothing of it sounds or moves: that is the game's.
- The room's file had no `OWN` list; it has one now, which names what the file already made: `{'sinks': 'rough', 'mirror': 'stand-in', 'hand_dryer': 'rough'}`. "stand-in" for the mirror is my word for the pale pane that shows nothing (as the file's head has said since `rooms-b-10`). It changes no built file (STATED by the README).
- The stalls (H23) are the builder's block still (R169). Nothing else is changed.

## What it costs

Draw calls: none more, and no part more. MEASURED on the Quest setting, thing by thing with my `things-count.mjs`, at each room's measure point, before and after both on 55aefce with the records folded in my clone only:

| Point | Before: calls / of them shadow | After |
|---|---|---|
| Lobby | 70 / 16 | 70 / 16 |
| Restrooms | 47 / 6 | 47 / 6 |

The list of things is the same line for line in both. The Lobby's parts are `case`, `floor`, `plaster`, `wood` as before; the Restrooms' `floor`, `metal`, `plaster`, `wood` as before.

Triangles (MEASURED in the `.glb` files): Lobby 2,562 to 3,564 (`lobby_plaster` 2,028 to 2,908, `lobby_wood` 392 to 514, the two other parts the same); Restrooms 706 to 726 (`rest_metal` 170 to 190).

Bytes, file by file (MEASURED, `ls -l`; before is `build`):

| File | Before | After | More |
|---|---|---|---|
| `lobby.glb` | 224,592 | 310,768 | 86,176 |
| `lobby_light.exr` | 890,729 | 904,785 | 14,056 |
| `lobby_air.exr` | 43,782 | 43,719 | -63 |
| `rest.glb` | 65,192 | 66,912 | 1,720 |
| `rest_light.exr` | 705,699 | 702,369 | -3,330 |
| `rest_air.exr` | 4,601 | 4,598 | -3 |

All six: 98,556 bytes more. No file is over 50 MB.

Baked light sheets (STATED by the builder's lines): Lobby 14.95 texels a metre (was 15.18), 377 patches (was 316): the new faces take room on the sheet, so every surface of the Lobby has 1.5 % fewer texels a metre. Restrooms 35.24 (was 35.44), 145 patches (was 135). `edges_with_a_corner_inside`: Lobby found 13, left 0; Restrooms found 0, left 0.

Build times (MEASURED, wall clock here, one at a time): Lobby 45 s, Restrooms 38 s. I built the Lobby twice: after the first build the desk's five panels (1.5 cm proud) could hardly be found in the picture, so I made them 3 cm proud and built again. Only the second build is in the commit.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 7bc2814 with the records folded in my clone only | 11:20 PM | "DETERMINISM PASS", the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a |
| `npm run smoke` | the same | 11:22 PM | "SMOKE PASS" |
| `npm run measure` | the same | 11:32 PM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 11:40 PM | "PASS" (both settings) |
| `npm run feed` | the same | 11:54 PM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip bb30ed8 (nothing folded) | 11:57 PM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 11:59 PM | "SMOKE PASS" |
| `npm run gate` | the same | 11:59 PM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1107 tracked files, none over 50 MB |

- The three long checks (measure, start, feed) ran on 7bc2814 and were not run again on bb30ed8. Between the two lie 13 files under `kit/` only (STATED by `git diff --stat a365fbb c5caa21`): no file the game or a check reads.
- The Film setting is not changed: the five hashes are the same on both trees.

The measure rows of the two rooms' points (MEASURED on 7bc2814 folded; before = `build`'s own record `out/measure.json`, which says it was measured on 9f098b7 with `rooms-b-12` folded, STATED by that file):

| Point, setting | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|
| `lobby`, quest, before | 70 | 16 | 187,082 | 124 | 42 | 53 | 235.9 | 10.7 |
| `lobby`, quest, after | 70 | 16 | 189,282 | 124 | 42 | 53 | 235.9 | 10.8 |
| `lobby`, desktop, before | 86 | 16 | 459,100 | (one eye) | 46 | 70 | 427.4 | 35.0 |
| `lobby`, desktop, after | 86 | 16 | 461,300 | (one eye) | 46 | 70 | 427.4 | 35.1 |
| `rest`, quest, before | 47 | 6 | 54,776 | 88 | 36 | 50 | 219.9 | 10.7 |
| `rest`, quest, after | 47 | 6 | 56,976 | 88 | 36 | 50 | 219.9 | 10.8 |
| `rest`, desktop, before | 63 | 6 | 190,792 | (one eye) | 40 | 67 | 411.4 | 35.0 |
| `rest`, desktop, after | 63 | 6 | 192,992 | (one eye) | 40 | 67 | 411.4 | 35.1 |

- Calls, shadow calls and the frame of two eyes are the same in all 46 rows as in `build`'s record (MEASURED by comparing the two files row by row). The heaviest frame of two eyes is `court-west`, 168 of 200, then `court-nw` 146. (My mails up to `rooms-b-12` said 189 for `court-west`; that was measured on 93b7764. It is 168 in `build`'s record of 9f098b7 too, so the drop is not mine.)
- Triangles differ in all 46 rows, by 194 to 2,276. Not all of that is mine: rows that see neither of my two rooms differ too (`dock` by 194, `corridor` by 232), and the two trees differ by more than my ten files. What I can state as mine: the shadow map's triangles at the `lobby` point rise from 91,551 to 92,573, that is 1,022 = the Lobby's 1,002 and the Restrooms' 20. How the rest of the 2,200 at the `lobby` point splits is UNKNOWN to me.

## The feed

The Lobby's camera 1 looks into the Lobby; no camera looks into the Restrooms. MEASURED on 7bc2814 folded, the line of `npm run feed`: camera 1 Lobby, mean 74.9, 99.8 % of the picture over 16 of 255. On 93b7764 folded (`rooms-b-12`) it was 75.0 and 99.7. The two trees differ by more than my ten files, so I cannot say that the 0.1 is the furniture's. The others of my rooms: camera 2 Great Hall 32.3 and 85.1 (was 32.3 and 85.1), camera 6 Paintings 47.4 and 95.7 (was 47.4 and 95.7).

The hand dryer and the game's plate: MEASURED in one live frame on 7bc2814 folded (Quest setting, flashlight on, from 37.6, 1.62, 37.9): the game's pale plate lies on the floor at the wall's foot beside door D23 and the dryer hangs on the wall straight over it; nothing of the dryer touches the plate. The frame is looked at and not attached.

## Brightness and the stand-ins (stills of 1600 by 900, Quest setting, no game things; MEASURED on 55aefce folded, before = the built files of `build`, after = those of 2b72815; luminance, mean of 255)

| View | Flashlight off, before to after | Flashlight on, before to after |
|---|---|---|
| Lobby from its measure point | 12.06 to 12.18 | 14.46 to 14.48 |
| Lobby, the settee from the south bay | 12.02 to 12.03 | 17.17 to 16.38 |
| Lobby, the ticket desk from the visitor's side | 12.13 to 12.16 | 16.38 to 16.49 |
| Lobby, the bench | 11.49 to 11.56 | 19.29 to 19.94 |
| Restrooms from their measure point | 15.46 to 15.17 | 18.36 to 18.07 |
| Restrooms, the dryer's wall | 12.96 to 12.94 | 24.13 to 23.93 |

- No pixel under 2 of 255 in any of these stills, before or after.
- The Restrooms' measure-point view is 0.29 of 255 darker after, with and without the flashlight. The cause is the dryer itself: the measure point (39.5, 1.62, 35.5) stands 0.9 m from it, and it fills the lower left corner of that view as a dark box (2.2 % of the pixels differ by 6 or more, nearly all of them there; they read 14.9 before and 7.2 after, MEASURED). Picture 4, the two lower rows. I did not move the point.
- With the flashlight on, the settee's view is 0.79 darker after: the shaped settee and urn are less pale surface in the flashlight's pool than the two drums were (my reading of the picture).
- Standcheck (the grey box's stand-ins, not `--live`; the mean difference of the figure from what is behind it, before to after). Lobby, figure at 34.5, 32.5 seen from the measure point (5.39 m): Statue 6.66 to 6.66, Lamplighter 3.23 to 3.22, Listener 2.19 to 2.16. Restrooms, figure at 34.6, 37.5 (5.29 m): Statue 31.40 to 31.39, Lamplighter 21.67 to 21.68, Listener 22.51 to 22.52. So what can be made out of a stand-in at those places is as it was; the Lobby's north-east corner stays one of the three recorded places (your mail of 10:54 PM) and is not cured here.

## The four pictures (each looked at 480 wide, part by part at full size, and brightened four times; Quest setting, software drawing; stills on 55aefce folded, before = `build`'s files, after = 2b72815's)

1. `rooms-b-14-1-lobby-settee-urn.jpg`: the settee and the urn from the south bay (5.1 m), before and after, flashlight on as drawn and flashlight off brightened four times. What is wrong: the settee's back is a broad plain cone and its seat a plain ring, with no cushion, button or seam, and reads as a stone fountain base as much as a seat; the plinth under the seat cannot be seen from here; settee and urn wear the same wall plaster, so cloth and stone cannot be told apart; in the flashlight's pool both burn out to pale cream and the urn's neck and lip run together; with the flashlight off, as drawn, the pair is a faint paler shape and the urn's parts cannot be told; the coat rail's pole crosses the picture in front of them (it was there before); the flashlight's pool shows rings on the wall, before and after alike.
2. `rooms-b-14-2-lobby-ticket-desk.jpg`: the ticket desk from the visitor's side before and after, the desk enlarged, and the desk from behind. What is wrong: at this size the five panels are thin lines and are easy to miss; they show only where the flashlight strikes at a slant; the same worn wood runs across the top, the panels and the ends, so the top reads as a dark slab and not as a counter; nothing stands on it (the bell is the game's and a still holds none of the game's things); from behind the desk is a plain block under an overhang, with no shelf, drawer or kneehole; with the flashlight off (not in this picture) the desk is a dark block as before.
3. `rooms-b-14-3-lobby-bench-restrooms-dryer.jpg`: the bench before and after; the Restrooms' east wall beside door D23 before and after. What is wrong: the bench's legs are plain boards and its rail a plain bar, with no joint or shaping; a pale stripe shows between seat and rail, which is the lit wall's foot seen through the gap (my reading of the picture; the bench stands against the wall); the dryer is a small grey box with a block under it, with no grille, button or maker's plate, and reads as a box on the wall more than as a hand dryer; under the flashlight its metal is pale grey, not dark; it is 66 pixels wide from 2.8 m; the flashlight's pool shows rings.
4. `rooms-b-14-4-measure-points.jpg`: the Lobby and the Restrooms from their measure points, flashlight off, before and after, each as drawn and brightened four times. What is wrong: as drawn both rooms are dark blue and little can be told in them, before and after; in the Lobby the bench at the lower left is a darker bar and its legs are found only by the paler floor between them, the settee and urn stand 9.7 m off as a small paler shape, and the ticket desk is not in this view; in the Restrooms the dryer is a plain dark box cut off by the lower left corner of the frame, 0.9 m from the eye, and cannot be told for a dryer from there; the stalls are one dark plain block (R169); the night light's pool is a white band at the right edge that burns out when brightened; brightened, the walls show the soft blotches of the baked light, as before.

## Decisions I made

- All four Lobby pieces keep the part their plain solid had, so no part and no call more. The urn begins at the settee's top (1.00 m); nothing of it is hidden inside the settee.
- The desk's top stays flat over the whole outline at 1.10 m because the game stands the bell on it; the carcass stands back under it (4 cm at the ends, 6 cm at the front, 12 cm at the staff's side).
- The dryer is 1.10 m up (its spout 1.05 m), my choice; the kit gives no height. It is in `metal`. It stands 0.9 m from the Restrooms' measure point and shows in that view's corner (picture 4).
- The Restrooms' new `OWN` list names the basins and the mirror too, so that the record says what the file makes.

## Open items

- The settee does not read plainly as a seat (picture 1). A rough room has no cloth surface; I changed nothing else.
- The fold of the two records into `data/rooms.json` is not mine; `node pipeline/rooms.mjs --check` exits 1 on my tip until then: "data/rooms.json is NOT what the records give" (MEASURED on the clean tip bb30ed8. It exits 1 with the same line on `build` c5caa21 itself, MEASURED in a second work tree; the two print-outs differ only in the bytes of `lobby` and `rest`. Which record `build` lacks the tool does not say.).
- Held as before: rows 5, 12, 26, 37 (R169). The three recorded places at about 5 m are not cured.

All numbers here come from software drawing (SwiftShader) in my sandbox. They say nothing about a Quest 3 or a gaming PC; frame times there are UNKNOWN.

Next, without waiting: `rooms-b-15`, the Paintings gallery's rows 30 (the two benches on legs) and 23 (pictures: plain frames with a panel set back in each; the count and the places are mine to state and will be in the mail). The room gets no more light. Then `rooms-b-16`, the Great Hall's rows 32, 41, 38, 35, 36.
