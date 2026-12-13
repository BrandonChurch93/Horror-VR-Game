# rooms-b-18 — the Lobby: the settee's arms wider and lower; the line down the urn's pedestal: its cause, and trials as pictures only. No draw call more, no triangle more, no part more, no lamp (HIGH: one room)

From Room builder B, 5:38 AM MT, Dec 13. Your mail after the 4:24 AM push ("Yes to one small bundle, `rooms-b-18`: the settee's arm wider and lower; the line of light down the urn's pedestal, its cause first, a cure as trial pictures"). The room is rough (4 of 10 at most) and is not called finished. I tuned nothing, added no lamp, changed no light level (`look.bake.level` is 3.0 as before), and I judge no fault. One thing is committed: the four arms. The pedestal is not changed in the bundle; its trials are pictures only.

## First: what you should know before you look

- The arm (pictures 1 and 2). Each of the four arms is now 20 cm wide (was 11) and its top lies 15 cm over the seat at the back and 11 cm at the front (was 22.5 and 17) (STATED by my file; its span MEASURED below). End-on, from the arch to the Great Hall at 3 m, it no longer reads as a peg; it reads as a short thick stub with a flat front, which can be taken for the end of a bolster or for a block. From the side and from above it reads as a low arm rest lying on the seat. It is still the wall's plaster skin and does not read as cloth.
- The same count of triangles as `rooms-b-17`: 5,868 in `lobby.glb`, and the file has the same size, 508,920 bytes (MEASURED). The 2,304 you recorded for the headset speed test hold. (My first shape had 160 triangles more; I threw it away for that reason.)
- The line down the pedestal has two causes, both found, both MEASURED below. One: the baked light sheet is not joined where the unrolled piece's two ends meet, and that seam faces north, the one side of the pedestal where the bake is brighter than the Play settings' floor of light. Two: the plaster's scan is cut at the same seam, which leaves a fainter line with the flashlight on.
- In the bundle the line is still there, and today it is plainer than in `rooms-b-17`: the step at the seam in the sheet is 19.1 % (it was 4.4 % in `rooms-b-17` and 31.5 % before it). It moves with every rebuild of the room, because the grain of the bake from one texel to the next is about as large as the step. Rebuilding for the arm moved it; I did nothing to it.
- Trial D (seam turned to the east, and the scan laid once round the girth) shows no line from the north or from the east in my stills, flashlight on or off (pictures 3 and 4). It hides the sheet's seam under the floor of light; it does not join it. Trial A (seam turned only) leaves a faint line on the east. Trials B and C (three times the texels) are worse: the bake's grain shows as blotches.
- The lasting cure is in the shared builder, not in my file (the REQUEST lines at the end).

## What is in the bundle

- `rooms-b-18.bundle`, 3,425,552 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` d54c336.
- `build` in my clone at the cut: acec389 (fetched at 5:37 AM). The bundle needs 49c1314, 3152910 and acec389 (STATED by `git bundle verify`).
- 5 commits, each with the trailer once (MEASURED, counted in each message). `build` does not hold `rooms-b-16` and `rooms-b-17` yet (your hand merge 7bd4835 is not on it), so `origin/build..team/rooms-b` holds their commits again, unchanged; new are the merge and d54c336:
  - 3f751a9 "Great Hall: ropes round the dais, the globe shaped, stand-in specimens in the cases, stags and ground in the dioramas": the Great Hall's work of `rooms-b-16`, sent at 3:25 AM, the same hash.
  - f20ec5c "Merge build 3152910 into team/rooms-b": the merge of `rooms-b-16`, sent at 3:25 AM, the same hash.
  - d6c0919 "Lobby: the settee shaped as a round seat (rough): turned feet, a rail, eight seat cushions, eight back cushions, four arms": the settee of `rooms-b-17`, sent at 4:17 AM, the same hash.
  - 4e4e06d "Merge build acec389 into team/rooms-b": my merge of `build` acec389 (no room file, no `src/` in it).
  - d54c336 "Lobby: the settee's arms wider and lower (rough)": this bundle's work, five files.
- The five files of d54c336: `pipeline/blender/rooms/lobby.py`, the record `data/rooms/lobby.json`, `public/rooms/lobby.glb`, `public/rooms/lobby_light.exr`, `public/rooms/lobby_air.exr`. `git diff --name-only origin/build team/rooms-b` names: these five, the Great Hall's five of `rooms-b-16` (`data/rooms/hall.json`, `pipeline/blender/rooms/hall.py`, `public/rooms/hall.glb`, `public/rooms/hall_air.exr`, `public/rooms/hall_light.exr`) and nothing else (MEASURED).
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, anything under `src/`, `config/`, `kit/`, `out/`. No trial file is in it.
- R220: the merge of acec389 brought no new `pipeline/blender/room.py` (blob d778e9efb90f61768035c579db098d2022dff039 before and after, MEASURED), so no rebuild of my other rooms was due. The Lobby was built with that blob at 4:39 AM and again at 4:57 AM after I corrected one word in a comment: the four built files had the same bytes both times (MEASURED, sha256).

## The arm: what was built, and where it lies

- In `settee()` of `lobby.py`, the arm's block and two lines of the header (16 lines in, 18 out; MEASURED, `git show --numstat`). Each arm is one padded shape on every second seam, pointing east, south, west and north: a flat-round top over two upright sides, drawn in a little at its front, with a flat front face. Its foot is at 42 cm, under the seat's top (47 cm), so no gap shows.
- Its span, read from the committed `.glb` (MEASURED, my `out/work/r18/inside.py`): the 608 corners that the old file does not have lie from x 28.995 to 31.005, y 0.420 to 0.620, z 31.595 to 33.605; none lies outside the map's circle (30.0, 32.6, 1.1 m across the half) or over its height (1.0 m). The builder's own check in `lobby.py` stops the build if a corner leaves the circle.
- The record: nothing changes but bytes and hashes. `own.settee` stays `rough`.
- Nothing rings, falls, breaks or swings. I changed no file that says where the player can walk.

## What it costs

- Draw calls: none more, no part more. MEASURED on the Quest setting with my `things-count.mjs` at the Lobby's measure point (39.5, 1.62, 30.5 toward 28.6, 1.8, 35.6) on 4e4e06d with the records folded in my clone only, first with the Lobby files of `rooms-b-17`, then with the new ones: 70 calls, 16 of them shadow, both times; the list of things is the same line for line; triangles of that frame 204,026 both times.
- Other rooms' rows: CALCULATED outside the game with three.js's own rule at all 23 standing points, old file against new: no part of the Lobby changes from "not drawn" to "drawn" or back at any point; the boxes of its four parts are the same.
- Triangles (MEASURED in the `.glb`): 5,868 before and after (`lobby_plaster` 4,188, `lobby_wood` 1,538, `lobby_floor` 140, `lobby_case` 2).

| File (bytes MEASURED, `ls -l`; before is `rooms-b-17`, d6c0919) | Before | After | More |
|---|---|---|---|
| `lobby.glb` | 508,920 | 508,920 | 0 |
| `lobby_light.exr` | 907,147 | 906,458 | -689 |
| `lobby_air.exr` | 43,773 | 43,789 | 16 |

- Baked light sheet (STATED by the builder's lines): 14.81 texels a metre, 389 patches, filled 0.765: all three as in `rooms-b-17`. `edges_with_a_corner_inside`: found 13, left 0.
- Build time (MEASURED, wall clock here): 47 s.

## Brightness

Stills of 1600 by 900, Quest setting, no game things, MEASURED on 4e4e06d with the records folded in my clone only; before = the Lobby files of d6c0919, after = the files of d54c336 (the same bytes: built in place, then committed); luminance, mean of all pixels, of 255.

| View | Flashlight off, before to after | Flashlight on, before to after |
|---|---|---|
| The Lobby from its measure point | 12.17 to 12.17 | 14.44 to 14.44 |
| The settee from the south bay, 5.1 m | 11.98 to 11.98 | 16.12 to 16.10 |
| The settee from 2.8 m, looking down | 13.53 to 13.54 | 23.06 to 23.02 |
| The settee from the arch to the Great Hall, 3 m | 13.08 to 13.08 | 21.35 to 21.25 |
| The settee from the west, 6 m | 11.98 to 11.98 | 15.65 to 15.61 |
| One arm from 1.9 m, the eye 1.15 m up | 13.60 to 13.61 | 25.92 to 25.76 |

- The darkest pixel is about 5 of 255 in every one of the 24 stills and no pixel is under 1: nothing is fully black. I made up for nothing.
- Standcheck (the grey box's stand-ins, not `--live`; flashlight off, Quest setting; figure at 34.5, 32.5, 5.39 m from the measure point; the mean difference of the figure from what is behind it, and the share of the figure that differs by 6 or more; before to after): Statue 6.66 to 6.66, 0.689 to 0.689; Lamplighter 3.24 to 3.24, 0.179 to 0.179; Listener 2.16 to 2.16, 0.014 to 0.014. Low numbers, as they were; I cure nothing (your rule of 10:54 PM).

## The line down the pedestal: its cause

What the piece is (STATED by `lobby.py` and by `room.py`, which I only read): the urn and its pedestal are one turned shape of 16 sides in `plaster`, made by the shared builder's `lathe()`. That function unrolls the whole piece as one patch, for the baked light sheet and for the plaster's scan alike, starting at north and going round by the east. So the patch's two ends meet in one upright line on the north side, the side that faces the arch to the Great Hall (MEASURED in the committed `.glb` with my `out/work/r18/girth.py`: the seam is at 0.0 degrees from north).

Cause one, the light sheet (MEASURED from the built `.glb` and `_light.exr`, no game):

- Round the pedestal's shaft the patch is 24.42 texels long (texel 29.58 to 54.00 of the 512): one texel is 14.7 degrees of the girth, 1.53 texels a facet.
- Inside the patch the card blends each texel with its neighbour, so the light changes smoothly from facet to facet. At the seam the neighbour is on the other end of the patch, 24 texels away in the sheet, and the texels just outside each end hold values like that end's own, not the other end's (in this bundle's sheet, in thousandths: 2.98, 3.24 outside the start beside 3.18, 2.97 inside it; 3.78, 3.71 outside the end beside 3.97 inside it). So each side of the seam shows its own end and the difference between the two ends is a hard line.
- The step at the seam, read at the middle of the shaft as the card reads it (bilinear), as a share of the two values' mean: 31.5 % in the build before `rooms-b-17` (0.00308 and 0.00423); 4.4 % in `rooms-b-17` (0.00352 and 0.00368); 19.1 % in this bundle (0.00330 and 0.00400). The pedestal's own lines were the same in all three. The step moves because the bake's grain from one texel to the next is of that size: near the shaft's brightest place four neighbouring texels read 4.21, 3.95, 4.06, 4.45 thousandths (trial B, MEASURED), and every rebuild that changes anything near shuffles it. In `rooms-b-17` I wrote the two halves' means in the still as 14.73 and 15.65; I took that for the line unchanged. It was a smaller step by luck of the grain.
- Why it shows at the north and nowhere else (CALCULATED from the sheet, from `config/showcase.json` and from `src/world/rooms.js` and `src/core/play.js`, which I only read): on the Play settings a rough room's surface shows the bake only where the bake is over the floor of light, each colour by itself. On an upright face the floor is red 0.0146, green 0.0282, blue 0.0866; the bake is the sheet times pi times 3.0. Round the shaft, read every 7.5 degrees: the bake's green is over the floor only from 330 degrees through north to 37 degrees (at north 1.05 times the floor, at 352 degrees 1.32 times); its red from 300 degrees through north to 52 degrees and, less, on the south from 172 to 202 degrees; its blue nowhere. From 60 to 165 degrees and from 210 to 292 degrees no colour of the bake is over the floor, and the floor stands (at the east the bake is 0.42, 0.29 and 0.17 of the floor in red, green and blue). So the sheet's seam can be seen on the north side, in red alone on the south, and nowhere else; and north is where the builder puts it.
- A check of that in the game's own drawing (MEASURED in stills, flashlight off): with three times the texels on the piece (trial B against the control) the shaft's pixels differ by 1.478 of 255 on average seen from the north and by 0.087 seen from the east: on the east the sheet hardly reaches the picture.
- The Film setting names no floor of light, but it does not draw rough rooms (STATED by `src/world/rooms.js`), so this is about the Play settings only.

Cause two, the plaster's scan (found in the trials):

- The scan `plastered_wall_04` repeats every 3.2 m (STATED by `data/materials.json`); the shaft's girth is 1.63 m (CALCULATED, 2 pi times 0.26). So the scan's picture does not meet itself at the seam either.
- MEASURED in stills with the flashlight on (where the bake is a small share of the light), the largest jump between two neighbouring pixel columns across the middle of the shaft, of 255, with the shaft at about 195: 3.86 from the north in this bundle (seam north); 1.11 from the north in trial A (seam east; that is the flashlight's own smooth fall); 3.05 from the east in trial A (seam east); 1.47 from the east in trial D (seam east, scan joined), and there the largest jump is no longer at the seam's column.

What I did not look at: the pedestal from the south and the west; the urn's body by numbers (in picture 3 the line runs down the urn, the cap, the shaft and the foot in the bundle's build, and I see it on none of them in trials A and D from the north); other turned pieces. The settee's wooden cap, rail and feet are turned pieces of the same function with the same seam to the north; in the stills I cannot tell a cut from the wood's own grain (jump 1.84 to 1.94 of about 63 with the flashlight on, the same in every build). Every turned piece in every room has such a seam where the builder starts it; whether it shows elsewhere I have not looked: UNKNOWN.

## The trials (pictures only; none is in the bundle)

Each trial is `lobby.py` of d54c336 with one thing more: a function of its own in my file, `turned()`, that makes the urn and pedestal as `lathe()` does, with the seam at an angle I give, the patch laid larger if I say so, and the scan laid once round if I say so. Each was built in place (47 s each), photographed, and the committed files put back (their sha256 checked after). The trial files are kept in my clone under `out/work/r18/` and are in no commit. Same triangles and the same `lobby.glb` size (508,920 bytes) in every trial; no call more.

All MEASURED. "Step in the sheet" is as above. The four columns of jumps are from stills at 2 m, 1600 by 900, Quest setting: the largest jump between two neighbouring pixel columns across the middle of the shaft (rows 400 to 500, columns 790 to 810), of 255.

| Build | Seam | Step in the sheet at the seam | North, off | North, on | East, off | East, on | What I see |
|---|---|---|---|---|---|---|---|
| In the bundle | north | 19.1 % (0.00330, 0.00400) | 1.69 | 3.86 | 0.08 | 1.13 | a line from the north, down urn, cap, shaft and foot; none from the east |
| Control (my function, nothing changed) | north | 18.0 % | 1.84 | 3.13 | 0.05 | 0.91 | the same as the bundle |
| Trial A: seam turned | east | 45.2 % (0.00078, 0.00124) | 0.17 | 1.11 | 0.53 | 3.05 | no line from the north; a faint line from the east, on and off |
| Trial B: three times the texels | north | 10.4 % | 0.81 | 2.95 | 0.05 | 0.91 | the line fainter from the north; blotches of grain on shaft and urn |
| Trial C: seam turned, three times the texels | east | 12.8 % | 0.18 | 1.11 | 0.53 | 3.05 | no line from the north but blotches; a faint line from the east |
| Trial D: seam turned, scan once round | east | 46.0 % (0.00078, 0.00124) | 0.11 | 0.90 | 0.19 | 1.47 | no line from the north; none made out from the east |

What each costs, said plainly:

- Trial A and trial D do not join the sheet. The step is still in the sheet, and larger as a share (45 %) though smaller as light (0.00046 against 0.00070), on a side where the floor of light now covers it. If the floor of light is ever lowered, or the room is drawn without it, the line shows on the east.
- Trial D lays 3.2 m of the plaster's scan round a girth of 1.63 m at the shaft: the scan's marks are about half as wide there as on the walls (CALCULATED), and less squeezed where the urn is wider. In the stills at 2 m I cannot make that out; it is there.
- Trials B and C take room in the sheet from every other surface of the Lobby: 14.81 to 14.52 texels a metre (STATED by the builder's line), and `lobby_light.exr` grows from 906,458 to 915,847 bytes (MEASURED). They look worse than the bundle.
- I stopped at four trials and a control.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | d54c336 with the records folded in my clone only | 4:58 AM | "DETERMINISM PASS", the five hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a |
| `npm run smoke` | the same | 5:00 AM | "SMOKE PASS" |
| `npm run measure` | the same | 5:11 AM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 5:19 AM | "PASS" (both settings) |
| `npm run feed` | the same | 5:34 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip d54c336, the one sent (nothing folded) | 5:35 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 5:37 AM | "SMOKE PASS" |
| `npm run gate` | the same | 5:37 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1175 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the same | 5:37 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until R225 is done, STATED by your mail) |

- `build` did not move while I worked (acec389 at every fetch), so there is no new merge commit: d54c336 stands on 4e4e06d, my merge of acec389, and is itself the merged tree. The five long checks ran once, on it (4:58 AM to 5:34 AM).
- The tree of the long checks differs from the tree of my last long checks for `rooms-b-17` (d6c0919 folded) in what acec389 brought (no room file, no `src/`) and in the Lobby's five files.
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the Lobby's new record (and the hall's, which `build` does not fold yet); that file is not in the bundle and was put back before the short checks and the cut.
- The stills, the thing-by-thing count and the standchecks were taken on 4e4e06d folded (4:33 to 4:56 AM), before the commit; d54c336 is 4e4e06d with the same five files committed (sha256 checked).
- The Film setting is not changed: the five hashes are the same on every tree named here.

## Measure rows

MEASURED, `npm run measure`, two trees: before = d6c0919 folded (my measure of 3:49 AM for `rooms-b-17`), after = d54c336 folded (that tree with build acec389 merged, which brought no room file and no `src/`, and the Lobby's five files of this bundle).

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `lobby`, quest, before | 70 | 16 | 204,026 | 124 | 307,773 | 42 | 53 | 235.9 | 11.7 |
| `lobby`, quest, after | 70 | 16 | 204,026 | 124 | 307,773 | 42 | 53 | 235.9 | 11.7 |
| `lobby`, desktop, before | 86 | 16 | 476,044 | (one eye) | (one eye) | 46 | 70 | 427.4 | 36.0 |
| `lobby`, desktop, after | 86 | 16 | 476,044 | (one eye) | (one eye) | 46 | 70 | 427.4 | 36.0 |
| `start`, quest, before | 57 | 14 | 240,428 | 100 | 366,929 | 38 | 53 | 235.9 | 11.7 |
| `start`, quest, after | 57 | 14 | 240,428 | 100 | 366,929 | 38 | 53 | 235.9 | 11.7 |
| `start`, desktop, before | 73 | 14 | 716,446 | (one eye) | (one eye) | 42 | 70 | 427.4 | 36.0 |
| `start`, desktop, after | 73 | 14 | 716,446 | (one eye) | (one eye) | 42 | 70 | 427.4 | 36.0 |

- All 46 rows, every number of every row compared (22 fields a row): no number differs between d6c0919 and d54c336. Every row's word: "under".
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: rest desktop, rest quest (the Restrooms' one call more, as ruled, R218).
- The heaviest frames of two eyes: `court-west` 168, `court-nw` 146, `line-court` 132, `line-galleries` 125 (of 200).

## Feed

Camera 1 looks into the Lobby. MEASURED, the lines of `npm run feed`: on d6c0919 folded (before, my run for `rooms-b-17`) camera 1 Lobby, mean 74.4, 99.7 % of the picture over 16 of 255; on d54c336 folded (after) 74.4 and 99.6. The check asks for half and passes. The others of my rooms after: camera 2 Great Hall 32.3 and 85.2 (before 32.3 and 85.5), camera 6 Paintings 45.6 and 94.2 (before 45.5 and 94.2). Cameras that differ between the two runs: camera 1 Lobby 74.4 and 99.6 (before 74.4 and 99.7); camera 2 Great Hall 32.3 and 85.2 (before 32.3 and 85.5); camera 4 Sculpture court 48.7 and 95.2 (before 48.7 and 95.1); camera 5 Antiquities 47.5 and 92.2 (before 47.5 and 92.1); camera 6 Paintings 45.6 and 94.2 (before 45.5 and 94.2). This bundle changes no file of any room but the Lobby, and the cameras of rooms it does not touch move by 0.3 at most between the two runs; the Lobby's own change is 0.1. So the feed changes from one run to the next by that much with nothing changed, and I cannot tell the arm's share from it.

## The pictures (four; each looked at 480 wide, full size part by part, and brightened four times)

All four: stills of `tools/still.mjs`, 1600 by 900, Quest setting, fov 75, taken on 4e4e06d with the records folded in my clone only. Software drawing: it says nothing about a Quest 3 or a gaming PC.

1. `rooms-b-18-1-arm.jpg`: before (`rooms-b-17`) and after. Top two rows from the arch to the Great Hall, 3 m, an arm end-on, flashlight on, whole frame and its middle at full size; third row from 2.8 m looking down, flashlight on; bottom row the same, flashlight off, brightened four times. What is wrong: end-on the arm is a short thick stub with a flat face and hard edges, not plainly an arm; from above the four arms read as pale rolls lying on the seat; all of it is the wall's plaster colour and skin; with the flashlight on the settee is far brighter than anything round it; at 480 wide the change from before to after is hard to tell except end-on.
2. `rooms-b-18-2-settee-bay-west-measure-point.jpg`: before and after. From the south bay at 5.1 m and from the west at 6 m, flashlight on; the Lobby from its measure point, flashlight off, as drawn; bottom row the settee in that picture enlarged 2.5 times and brightened four times. What is wrong: from the bay the rope post and its shadow stand in front of the settee; at 5 and 6 m the arms are small and the change is slight; from the measure point, as drawn, the room is very dark and the settee is a faint pale shape that I cannot tell for a seat, before or after; only enlarged and brightened do cushions and arms show.
3. `rooms-b-18-3-pedestal-from-the-north-trials.jpg`: TRIAL pictures. The pedestal from the arch to the Great Hall, 2 m: the bundle's build, trial A, trial B, trial D; top row flashlight off, brightened four times; second row flashlight on, as drawn; bottom row the whole frame, flashlight off, as drawn, for the bundle's build and trial D. What is wrong: in the bundle's build the line runs down the urn, the cap, the shaft and the foot, the left half brighter than the right, and it can be told with the flashlight on too; trial B is blotched; in every build the shaft is plain and its 16 flat sides show at the cap and the foot; as drawn (bottom row) all of it is very dark and the line can only just be told in the bundle's build.
4. `rooms-b-18-4-pedestal-from-the-east-trials.jpg`: TRIAL pictures. The same from the east, 2 m: the bundle's build, trial A, trial C, trial D. What is wrong: trials A and C show a faint line down the middle of the shaft, on and off; trial D shows none that I can make out; the bundle's build has two dark specks low on the shaft (the plaster's wear); the east side is flat and dull in every build, because the floor of light and not the bake lights it.

## Decisions I took

- The arm a low bolster, 20 cm wide, 15 to 11 cm over the seat. You gave "wider and lower" and no numbers.
- The same count of triangles as before, so that your recorded number holds.
- The pedestal left as it is in the bundle. Your word was trial pictures.
- For the trials the seam went to the east: of the two darkest sides of the shaft (east, about 90 degrees, and west-south-west, about 255 degrees) the east is the darker (MEASURED in the sheet: 0.89 against 1.16 thousandths). Which side a player sees least I do not know.

## Open items

- The line down the pedestal is in the bundle's build, plainer than in `rooms-b-17` (19.1 % against 4.4 %), and will move again with any rebuild of the Lobby.
- The arm end-on is a stub with a flat face. The settee does not read as cloth; the cap can read as a table top (as said in `rooms-b-17`).
- The fold of the Lobby's and the hall's records into `data/rooms.json` is not mine (R225); until then `build` draws the old pieces and `node pipeline/rooms.mjs --check` exits 1, as you said is expected.
- Held as before: rows 5, 12, 26, 37 (R169); rows 9, 11, 14, 29, 33, 39 (R226). The three recorded places at about 5 m are not cured. The Great Hall's and the Lobby's triangles: your open item for the headset speed test; this bundle adds none.
- Software drawing here says nothing about the Quest 3 or a gaming PC; frame times there are UNKNOWN.

## Requests

REQUEST: say whether trial D (or trial A) goes into `lobby.py` as it is, a function of about 50 lines in my file and nothing else, or whether the pedestal waits for the shared builder. I do neither without your word.

REQUEST: for whoever keeps `pipeline/blender/room.py`: a turned piece's patch of the light sheet is not joined at its two ends (the padding there is filled from the same end, not from the other end), and its first UVs do not go a whole number of the scan's repeats round. Both leave an upright line at north on every turned piece that is lit there. I have not changed `room.py` and will not.

## Next

Nothing else in my table is mine to take without your word. I stop here and say so in this line: waiting for your word from 5:38 AM MT.
