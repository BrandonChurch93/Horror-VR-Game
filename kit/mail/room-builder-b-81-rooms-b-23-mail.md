# rooms-b-23 — The Security office: the desk, the lockers and the shelf in plain shape, in the parts the room has; the lockers' front shaped for hide H22. R249 in words (HIGH: one room)

From Room builder B, 1:14 PM MT, Dec 13. Your list of 11:39 AM (first room: the Security office), your rulings of 11:53 AM, your mail of 12:31 PM (R249: words with this bundle). The room is rough (4 of 10 at most) and is not called finished. I tuned nothing, added no lamp, changed no light level (`look.bake.level` is 3.0 as before), made up for nothing, and I judge no fault. This file is the whole mail; the message holds about 200 words of it. Software drawing says nothing about the Quest 3 or the gaming PC.

## First: what you should know before you look

- The view from inside hide H22 (the middle locker) changed. The hand-play checker measures it again. Numbers under "Hide H22".
- A fault of my own making, found before sending and cured; it is not in the files sent. My first shape of the lockers (commit 2f8bcaa, which is in the bundle's history) had its doors sunk 1.2 cm between uprights, louvres as bars and grips as small blocks. The game puts the eye of H22 inside the lockers' body, and a face is drawn from its front side only: so from inside H22 the body itself was not drawn, but the small faces of that front that look inward were. MEASURED by eye on the game's own view from H22 (seed 8, flashlight off, 960 by 540): two thin dark upright lines, some level ones and small dark blocks at the left hung in the air, and one crossed the desk's white panel. Cure (commit e120769, the files sent): the front is a relief in which no face has its front side to an eye inside the middle locker. MEASURED on the file's own faces: 0 of 564 (the eye taken anywhere within x 20.95 to 21.45, 1.0 to 1.8 m up, z 39.40 to 39.80; the game's eye is at 21.2, 1.62, 39.5). In the view taken again the lines are gone.
- The same holds for every hide whose eye is inside its own piece: the Restrooms' middle stall (H23, next bundle) and the wolf diorama (H16) are built by that rule from the start.
- The desk's lit panel is a flat white bar, before and after. It is the shared builder's stand-in for the monitors, kept at its size; it is the brightest thing in the room and in the view from H22. A REQUEST line asks what it should be.
- A correction to my note `rooms-b-23a`: I wrote there that the desk's lit panel is "on its two long faces". That is wrong. It is ONE panel, on the south face only, the one that looks into the room (the north face stands against the wall).
- R249, short: (a) the black piece at the right of H1's view is the van's nose; it is black because the game hangs the room's one lamp over the van's cab, 0.4 m behind the plane of the nose, so no upright face of the van is turned to it. (b) the pale sheet is the roller door, seen through the van's body from an eye that stands inside it; from the lying eye of 0.25 to 0.35 m it is not in view (0 of 4,800 lines reach it). All under "R249".
- The standing difference: the Great Hall's and Paintings' files on `build` are not what the new `room.py` makes (their turned pieces). Left until `rooms-b-25` and `rooms-b-26`, as you ruled (R227).

## What is in the bundle

- `rooms-b-23.bundle`, 1,663,281 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` 906ea9c.
- `build` in my clone at the cut: 2a2436e (fetched at 1:10 PM MT, Dec 13). The bundle needs e51985e, d34da14, 395aee1 and 2a2436e (STATED by `git bundle verify`).
- 5 commits, each with the trailer once (MEASURED, counted in each message):
  - 3adfcb1 "Merge origin/build e51985e into team/rooms-b before the Security office's furniture": a merge of `build` e51985e (before the office; no file of a room of mine).
  - a04268c "Merge origin/build 47c01ea into team/rooms-b before the Security office's furniture": a merge of `build` 395aee1 (rec139: `rooms-c-17`, `rooms-b-22` and check-50 on `build`). Its title names 47c01ea, which is the merge under 395aee1: a slip of mine in the title, left as it is, since a commit is not written again.
  - 2f8bcaa "Security office: desk, lockers and shelf in plain shape, in the parts the room has": the desk, the lockers and the shelf in `office.py`, the record and the three built files (the first shape of the lockers, which left dark lines in the view from H22).
  - e120769 "Security office: the lockers' front shaped so that none of it is drawn from inside hide H22": the lockers' front as a relief that no eye inside H22 sees from behind, with the record and the three built files built again; these are the files sent, and the long checks ran on this one.
  - 906ea9c "Merge origin/build 2a2436e into team/rooms-b before rooms-b-23": a merge of `build` 2a2436e (play-33: the fold of the Plant room, Storage and the Loading dock into `data/rooms.json`; xr-27; check-51; night-22: the amphora on its stand, the pots on their table, the hiding band at 82, 88; records; no file of a room, `room.py` the same blob); the tip that is sent.
- `git diff --name-only origin/build team/rooms-b` names 5 files: `data/rooms/office.json`, `pipeline/blender/rooms/office.py`, `public/rooms/office.glb`, `public/rooms/office_air.exr`, `public/rooms/office_light.exr` (MEASURED).
- The office's five files: `pipeline/blender/rooms/office.py` (blob 7517bb37be9fa7112c3e944444a6a3d34a480915), the record `data/rooms/office.json`, `public/rooms/office.glb`, `office_light.exr`, `office_air.exr`.
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- Built with the `room.py` now on `build` (blob 1d7874ce73cc8d67b911087d92f89771d7118463, MEASURED on the tree of the build and on the tip).

## What was built (all in `office.py`, each piece inside the map's outline and height for it; the file stops the build if a corner leaves either)

STATED by my file unless marked. The room's four rows of the map's furniture are now my file's own (`OWN_FURNITURE`: `desk`, `office_lockers`, `kettle`, `recorder`); the record names each `rough`. The recorder rack is as it was in `rooms-b-17`. No new part and no new material: the parts are the six the room had (`case`, `floor`, `glow`, `metal`, `plaster`, `wood`).

- The desk (`desk`, 3.6 by 0.8 m, 0.75 m high, against the north wall), in `wood`: a top 4 cm thick that stands 2 cm over each end; two pedestals 1.1 m wide, each with two drawer fronts sunk 1 cm between rails and a pull on each; between them a kneehole 0.41 m high and 1.4 m wide, open to the room, closed behind by a back 4 cm thick; a foot set back 3 cm under each pedestal. Across the front under the top, from 0.41 to 0.71 m: the lit panel (the part `glow`), 3.4 m long, the size the shared builder gave it. It stood 1 cm in front of the map's outline in the shared builder's block (z 36.01); in my file it lies in the outline's plane (z 36.00), because a piece of mine stays inside the outline. It gives no light in the bake, before or after.
- The lockers (`office_lockers`, hide H22, 1.8 by 0.7 m, 1.9 m high, against the south wall), in `metal`: one body closed to its outline, three doors. The front is a relief, all of it within 2.5 cm of the outline's front: the body's front 1.4 cm behind the outline; a door panel to each locker 1 cm proud of that (0.52 m wide, 0.10 to 1.84 m up); across each door three low louvres and five at eye height, cut 4 mm into the panel; a pull plate 5 by 16 cm on each door, rising to the outline; a foot 10 cm high set back 2.5 cm. By the rule said under "First", a face that would look toward an eye inside the middle locker is a slope instead of a square step (1 in 4, the low louvres' sills 1 in 7): the edge of each outer door next to the middle door, the louvres' sides, the pull plates' sides. Nothing opens: the door that the player shuts behind them is later.
- The shelf (`kettle`, 1.4 by 0.65 m, 0.9 m high, the south-east corner), in `wood`: an open unit of two bays: two sides, a top, a foot, an upright and one shelf set back 2 cm, a back. The game stands its kettle and mugs (N31) on it as before.
- The recorder rack (`recorder`): unchanged.
- Lamps: the one the file had (the night light by door D20), the same line, none added, none moved, none tuned.

Left for later, and listed (none is in the bundle): the monitors on the desk and what they show; the desk chair N30 (the night's); the kettle and mugs N31 (the night's); the locker door that opens and shuts; the leaves of doors D20 and D21; the light switch; the glass of the window to the lobby as anything but the builder's pane; small dressing (papers, a phone, a key board).

## The lines (your measure of 11:39 AM)

MEASURED with my `out/work/lines.py office` on the committed `office.glb` (sha256 431eba533aa6fa60). Seeded straight lines below 1.75 m from one standing side of a piece's outline to another, or to the level plane at 1.75 m, counted when they meet no triangle; the part `floor` is not counted as a face; glass counts as open. Two of the room's four pieces stop sight over their whole outline in `data/sight.u8`; the desk and the shelf do not and are not measured.

| Piece | Faces near it | Lines cast | Pass in all | More than 3 cm inside the outline | Between 2 mm and 3 cm | Within 2 mm | Deepest |
|---|---|---|---|---|---|---|---|
| `office_lockers` (hide H22) | 1,145 | 15,551 | 21 | 0 | 9 | 12 | 10.4 mm |
| `recorder` | 248 | 16,206 | 3 | 0 | 3 | 0 | 8.5 mm |

- By your measure neither piece fails: no line runs more than 3 cm inside an outline.
- The lockers' 21 lines pass in front of the body's front, which stands 1.4 cm behind the outline between the door panels and beside them. My first shape (2f8bcaa) had 0 lines that pass; the relief that cures the view from H22 costs these 21.
- The recorder's 3 are those of `rooms-b-17` (its front stands inside the outline's front); the piece is not changed.
- `out/work/second.py office` (the top corners of each piece against the map's outline, MEASURED): `desk`, `recorder`, `kettle` exact; `office_lockers` 2 of 4 (the two front corners stand 1.4 cm inside the outline).

## What it costs

MEASURED, software drawing, with the records folded in my clone only. Before = a04268c (my merge of `build` 395aee1, the builder's blocks). After = the files of e120769.

| | Before | After |
|---|---|---|
| `office.glb`, bytes | 80,052 | 249,308 |
| `office_light.exr`, bytes | 739,958 | 781,199 |
| `office_air.exr`, bytes | 4,647 | 4,698 |
| Triangles in the file | 860 | 2,828 |
| of them `metal` | 284 | 1,402 |
| of them `wood` | 44 | 894 |
| `plaster`, `floor`, `case`, `glow` | 506, 22, 2, 2 | the same |
| Parts | 6 | 6 |
| Light sheet, texels a metre (STATED by the build's line `BAKE`) | 34.0 | 29.79 |
| The room's point, Quest setting: calls, shadow calls, triangles | 42, 6, 57,724 | 42, 6, 61,660 |
| The start, Quest setting | 57, 14, 240,396 | 57, 14, 244,332 |
| A view of the desk, Quest setting | 56, 8, 96,064 | 56, 8, 100,000 |

- No draw call more, no shadow call more, no part more, no material more: 3,936 triangles more at each of the three places.
- The light sheet is coarser than before (34.0 to 29.79 texels a metre): the lockers' sides, back and top, the desk's back and the insides of the shelf take room in it. The first shape gave 29.05.
- Build time: 34 s (12:20:12 to 12:20:46 PM MT), exit 0, one line `BAKE` (MEASURED; Blender 4.5.3, 512 sheet, 64 samples).
- Errors in the page at each count: none.

## Brightness

MEASURED on stills of 1600 by 900, flashlight off, the room's light off, the stand-in drawn alone against the room (my `out/work/stand.sh`; luminance of 255).

At the room's point (eye 20.55, 1.62, 35.55; the stand-in at 25.3, 38.5):

| Stand-in | Tree | Figure | Behind it | Mean difference | Differs by 2 or more | By 6 or more |
|---|---|---|---|---|---|---|
| Statue | before | 5.55 | 13.41 | 7.86 | 0.983 | 0.874 |
| Statue | after | 5.55 | 13.41 | 7.86 | 0.983 | 0.874 |
| Lamplighter | before | 9.01 | 13.61 | 4.82 | 0.862 | 0.137 |
| Lamplighter | after | 8.98 | 13.61 | 4.84 | 0.858 | 0.139 |
| Listener | before | 9.65 | 14.07 | 5.04 | 0.945 | 0.300 |
| Listener | after | 9.65 | 14.07 | 5.03 | 0.944 | 0.299 |

From the place of H22 (eye 21.2, 1.62, 39.5; the stand-in at 21.2, 36.5, before the desk):

| Stand-in | Tree | Figure | Behind it | Mean difference | Differs by 2 or more | By 6 or more |
|---|---|---|---|---|---|---|
| Statue | before | 5.85 | 31.33 | 25.48 | 0.929 | 0.874 |
| Statue | after | 5.85 | 31.78 | 25.92 | 0.939 | 0.880 |
| Lamplighter | before | 25.28 | 52.42 | 41.74 | 0.978 | 0.926 |
| Lamplighter | after | 25.26 | 53.26 | 42.26 | 0.976 | 0.926 |
| Listener | before | 42.80 | 55.76 | 43.68 | 0.989 | 0.855 |
| Listener | after | 42.76 | 56.55 | 43.34 | 0.987 | 0.873 |

- From H22 the "behind it" is high because the desk's white panel stands behind the figure.
- Never fully black: the darkest pixel of the room's dark stills is 5.0 of 255 (MEASURED over the after stills, flashlight off).
- No new bright mark: I scanned the dark stills of the lockers and the shelf for small bright blobs (my `out/work/r22/bright.py`) and found none that the before stills do not have.

## Hide H22

MEASURED, the game's own view from inside (live play, Quest setting, seed 8, flashlight off, the room's light off, 960 by 540; my `out/work/hideview2.mjs`). The eye: 21.2, 1.62, 39.5, looking north. Before on a04268c at 7 s of the night, after on the files of e120769 at 8.25 s.

- Pixels that differ, of 518,400: 48,593 in all; 10,257 by 2 or more; 1,996 by 6 or more; the largest 129 (of 255, one channel).
- Where: round the desk (the panel's edge, 1 cm nearer the wall than before; the kneehole, through which the floor under the desk now shows) and the bake's grain. Nothing of the lockers is drawn from inside, before or after.
- What stands in that view that is not mine and is the same before and after: the desk's white panel (the brightest thing), the night light and its pool on the wall, a white block on the floor of the room beyond the west door, a small white dot, a yellow block behind the glass, a box with a red top at the right, a brown wedge at the foot of the clear band.

## R249 (your mail of 12:31 PM): which piece each is, and why

Nothing is built for it. The Loading dock's files are those of `rooms-b-22`, on `build`.

(a) H1, the room's light on: the black piece at the right.

- Which piece: the van's nose, its east face (x 6.4, from the sill at 0.50 m to the cab's top at 2.0 m). MEASURED on my own still from inside H1 with the room dark (`rooms-b-22`, seed 8, 960 by 540): that face stands at 803 to 960 across, 230 to 395 down. MEASURED again with the room's light on (my `out/work/r249/view.mjs`, the game of e120769 as committed, on the Quest setting, seed 8, the switch pressed with E, then into H1; 960 by 540, at 7.25 s): the same piece is there, from 803 across to the right edge. Its colour is 2, 5, 14 of 255 (red, green, blue; the mean of two fields of it), and it is the SAME 2, 5, 14 in my still of `rooms-b-22` with the room dark: the lamp adds nothing to that face. The wall beside it goes from 6, 11, 23 in the dark to 176, 153, 115 with the light on. So the face is not fully black, but it is the night's dark blue beside a lit room, and it reads as black.
- Why it is black. STATED from `src/game/things.js` (lines 50 to 59, and 197): the room's light is one point lamp a room, at the middle of the room's rectangle, 0.5 m under the ceiling; in the dock that is x 6.0, 4.0 m up, z 5.0. It casts no shadow. The van stands at x 1.2 to 6.4, z 3.9 to 6.0: the lamp hangs over the cab, 0.4 m BEHIND the plane of the nose and inside both long sides. A face takes a lamp's light only when it is turned toward the lamp. So no upright face of the van takes any of it: not the nose, not the two sides, not the tail. Only its roofs do. The floor, the walls and the crates round it are turned to the lamp and are lit; the van keeps the little it has in the dark (the night light's bake), which reads as black beside them.
- The thin pale line: the ledge of the windscreen. The windscreen is a field sunk 3 cm into the nose (z 4.2 to 5.7, 1.25 to 1.85 m up). Two of the four thin faces round it are turned to the lamp and take its light: its sill (turned up) and its south side (turned north; the lamp hangs at z 5.0). MEASURED on the lit still: an upright pale line at 825 across, from 252 to 298 down, and from its foot a broken pale line one picture point thin that runs to the right edge and falls from 298 to about 309. Worked out from the eye (10.9, 1.62, 1.1) looking south with the 75 degree lens: the south side of the windscreen falls at 824 across, 252 to 298 down. They agree. The line is broken because the sill is 3 cm deep and seen nearly edge on, less than one picture point high.
- The cheapest cure in my own files: I find none that keeps the rules. What I could do in `dock.py` is turn the nose's faces to the lamp, that is rake the windscreen and the bonnet back by more than 9 degrees from upright (worked out from the lamp's place, not tried: at 1.5 m up the tangent of the angle must be more than 0.4 over 2.5, and at that angle the face only begins to take light). A windscreen raked so from its foot at 1.25 m stands 8 cm and more inside the outline at 1.75 m, and the van stops sight: lines would pass more than 3 cm inside, which your measure does not allow. And it would cure the nose only, not the sides and the tail.
- The cheap cure is not in my files: it is where the game hangs the lamp. In the dock the middle of the room is over the van. A lamp hung east of x 6.4 would light the nose; the long sides take light only from a lamp that also hangs outside z 3.9 to 6.0 (north or south of the van), and then one side only. That is `src/game/things.js` or a line of the map, not mine; I name it and do not judge it.

(b) H2, the eye at 1.0 m, turned half round: the pale flat sheet.

- Which piece: the roller door. It is the game's own slab from the map's wall mark `roller` (STATED from `src/world/greybox.js`, line 180: x 0.15 to 0.21, z 3.0 to 7.0, from the floor to 3.6 m, colour #aeb6bd). It is not in my files.
- Why it is seen: the eye at 1.0 m stands inside the van's closed body (sill 0.50 m), and a face is drawn from its front side only, so from inside the body the van is not drawn and the eye looks straight through it at the west wall. Worked out from the eye (3.8, 1.0, 4.95) looking west with a 75 degree lens: the door's z 3.0 to 7.0 falls at 279 to 671 across; your checker saw 280 to 670. (STATED from `src/main.js`: the camera is made with 70 degrees at line 60, and line 187 sets it from the setting, `camera.fov = v.fov`; 75 is the lens that fits both of the checker's views, and the one `config/measure.json` names.) Its lower edge at 345 down is the top (0.50 m) of the wall under the van's tail (x 1.45 to 1.50), which is turned to that eye and is drawn.
- MEASURED by straight lines on the built file (`public/rooms/dock.glb`, my `out/work/r249/rays.py`; 4,800 points spread over the door; a line is stopped only by a face whose front side is turned to the eye): from the eye at 1.0 m, 4,298 of 4,800 reach the door.
- From the lying eye: at 0.45 m, 0.35 m, 0.30 m and 0.25 m, 0 of 4,800 reach it. They are stopped by the underside of the van's body, by the wall under the tail and by the two walls along the sides. So with the eye under the sill the sheet does not stand in the view. MEASURED on my own lit still from H2 turned half round (the same tool, seed 16, eye 1.0 m, at 22 s): the sheet stands from 278 to 670 across and down to 345, colour 154, 142, 124 beside a wall of 128, 103, 71; under it the wall under the van's tail, and left and right of that the wheels and the walls along the sides, seen from behind. I took no still from a lying eye: the game has none yet (R245).
- I build nothing for (b) before R245 is on `build`, as you wrote.

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | e120769 with the records folded in my clone only | 12:30 PM | "DETERMINISM PASS", the five hashes b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d |
| `npm run smoke` | the same | 12:33 PM | "SMOKE PASS" |
| `npm run measure` | the same | 12:43 PM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 12:53 PM | "PASS" (both settings) |
| `npm run feed` | the same | 1:07 PM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip 906ea9c, the one sent (nothing folded) | 1:11 PM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 1:13 PM | "SMOKE PASS" |
| `npm run gate` | the same | 1:13 PM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1346 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the same | 1:13 PM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the office's new record, R225) |

- The long checks (determinism, smoke, the two measures, feed) ran on e120769, 12:30 to 1:07 PM, with the records folded in my clone only. When they ended I took the lit stills for R249 on that tree, then fetched (1:10 PM): `build` had moved from 395aee1 to 2a2436e. I merged it (906ea9c, the tip that is sent) and ran the short checks (determinism, smoke, gate) on that clean tip: so three of the six are MEASURED on the tip itself, and the two measures and feed on e120769.
- What lies between e120769 and 906ea9c (MEASURED, `git diff --name-only e120769 906ea9c`): `config/rules.json` (one line: the hiding band 76, 82 becomes 82, 88), `data/map.json` (three lines: `on` and `shards` of two noise makers), `data/rooms.json` (play-33's fold), `src/game/game.js`, `src/game/screens.js`, `src/game/things.js` (night-22: how high two noise makers stand, the hand's words under the opening), `src/xr/numbers.js`, `src/xr/words.js` (xr-27), eight files under `tools/`, `out/play.json`, and records under `kit/` and `deliver/`. No file of a room; `room.py` is the same blob (1d7874ce73cc8d67b911087d92f89771d7118463), so by R220 there is nothing to build again.
- Why I did not run the two measures and feed a second time. `data/rooms.json`: folded in my clone, the file is byte for byte the same on both trees (MEASURED, sha256 8132dd7485936dcc on each), so they read the same records. The game files between the two trees move two noise makers up or down and change words and the band of a hide; as I read the diff they add no thing and no part, so I expect the same counts; that is my reading, STATED, not measured. If you want the two measures and feed on 906ea9c itself, say so: about 35 minutes, and I can build nothing meanwhile. The long checks of `rooms-b-24` will run on a tree that holds 2a2436e and will show it.
- One thing the merge does change in what you see: my two stills of the view from H22 (picture 4) were taken with the hiding band at 76, 82, as it was on the tree they were taken on. On the tip sent the band's lower edge lies at 82, 88, so the game shows a little more at the foot of that view than my stills do.
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the office's new record; that file is not in the bundle and was put back before the short checks and the cut.
- The stills and the numbers under "What it costs", "Brightness" and "Hide H22", all with the records folded in my clone only. "Before": taken 11:54 AM to 12:02 PM MT on a04268c. "After": taken 12:21 to 12:30 PM MT on the tree of 2f8bcaa with the five files that are sent in place, at that time not yet committed; the same bytes as e120769 (MEASURED: `office.glb` sha256 431eba533aa6fa60, `office.py` blob 7517bb37be9fa7112c3e944444a6a3d34a480915). The pictures' captions say "e120769" for "after": it means these files.
- The lines, the triangles and `second.py` ran on the committed `office.glb` of e120769; the tip holds the same bytes.
- The Film setting is not changed: the five hashes are the same on each tree where determinism ran.
- R220: `room.py` is the blob 1d7874ce73cc8d67b911087d92f89771d7118463, the same as for `rooms-b-22`; no room had to be built again.

## Measure rows

MEASURED, `npm run measure`, two trees: after = e120769 folded (with the records folded in my clone only; the tip that is sent is one merge of `build` further, see "Checks"); before = c65de80 folded, my last measure (11:04 AM, for `rooms-b-22`). on `build`: rooms-c-17 (the Plant room's furniture, Storage built again), xr-26, play-32, the records of check-48, check-49 and check-50, the merge of `rooms-b-22`; and my office

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `office`, quest, before | 42 | 6 | 57,724 | 78 | 85,968 | 33 | 49 | 219.8 | 13.2 |
| `office`, quest, after | 42 | 6 | 61,660 | 78 | 91,872 | 33 | 49 | 219.8 | 13.6 |
| `office`, desktop, before | 58 | 6 | 57,740 | (one eye) | (one eye) | 37 | 66 | 411.3 | 37.5 |
| `office`, desktop, after | 58 | 6 | 61,676 | (one eye) | (one eye) | 37 | 66 | 411.3 | 37.9 |
| `start`, quest, before | 57 | 14 | 240,396 | 100 | 366,881 | 39 | 53 | 235.9 | 13.2 |
| `start`, quest, after | 57 | 14 | 244,332 | 100 | 372,785 | 39 | 53 | 235.9 | 13.6 |
| `start`, desktop, before | 73 | 14 | 716,414 | (one eye) | (one eye) | 43 | 70 | 427.4 | 37.5 |
| `start`, desktop, after | 73 | 14 | 720,350 | (one eye) | (one eye) | 43 | 70 | 427.4 | 37.9 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-22`: none.
- Fields that differ in any row between the two measures: frameTriangles (19 rows), shadowTriangles (28 rows), triangles (38 rows), trianglesWhole (46 rows), vertexMB (46 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: dock desktop, hall-air desktop, rest desktop, dock quest, hall-air quest, rest quest. The `office` rows there: quest 42 calls, 6 shadow; desktop 58 calls, 6 shadow.
- The heaviest frames of two eyes: `court-west` 168, `court-nw` 146, `line-court` 132, `line-galleries` 125 (of 200).

## Feed

MEASURED, the lines of `npm run feed` on e120769 folded, mean and share of the picture over 16 of 255 (the check asks for half and passes). Before = my run for `rooms-b-22` on c65de80 folded.

| Camera | Before: mean, share | After: mean, share |
|---|---|---|
| 1 Lobby | 74.4, 99.7 | 74.4, 99.7 |
| 2 Great Hall | 32.3, 85.3 | 32.3, 85.3 |
| 3 Armour hall | 75, 96.7 | 75, 96.7 |
| 4 Sculpture court | 48.7, 95.2 | 48.7, 95.2 |
| 5 Antiquities | 47, 91.4 | 47, 91.4 |
| 6 Paintings | 47.3, 94.2 | 47.3, 94.2 |
| 7 Service corridor | 62.9, 99.7 | 63, 99.8 |
| 8 Storage | 68.8, 99.8 | 68.8, 99.8 |
| 9 Loading dock | 48.2, 97.7 | 48.2, 97.7 |

- No camera of the feed is named for the Security office (names STATED by the feed's record).
- Cameras whose two numbers are not the same in both runs: 7 Service corridor.
- Between the two runs lie on `build`: the Plant room and Storage of `rooms-c-17`, records, and my office.

## The pictures (four; each looked at 480 wide, full size part by part, and brightened four times)

1. `rooms-b-23-1-security-office-before-after.jpg`: the room from its measure point and from its south-east corner, before and after, flashlight on and off (the dark ones brightened four times). What is wrong in it: the desk's panel is a flat white bar in every view; the lockers are a dark slab against a dark wall with the flashlight off, before and after; the door frame at the right edge of the view from the point is washed white by the night light, before and after.
2. `rooms-b-23-2-desk.jpg`: the desk from the south, the east and the west. What is wrong in it: the drawers cannot be made out with the flashlight off; with it on they read as faint lines; the white panel hides the top's edge; the kneehole reads as a dark gap and the two pedestals as two blocks, which is all that tells it from the block before.
3. `rooms-b-23-3-lockers-and-shelf.jpg`: the lockers from the measure point, from 1.2 m, and the shelf. What is wrong in it: from the point the three doors read as two faint upright lines only; in the flashlight a pale upright stripe stands between the left and the middle door and a dark one between the middle and the right (the sloped edges take the light differently); the louvres read as thin dark lines, the low ones faintly; at 1.2 m the flashlight's hot spot washes the doors out; the shelf reads as a box with two dark openings.
4. `rooms-b-23-4-stand-ins-and-hide-H22.jpg`: the three stand-ins at the room's point and from the place of H22, before and after, with their numbers; and the game's own view from inside H22, before and after. What is wrong in it: from H22 the white panel is the brightest thing and a figure before the desk is read against it, not against the room; the small white, yellow and red things named under "Hide H22" are in both.

## Decisions I took

- The plainest reading of "large furniture in plain shape" for this room: the desk, the lockers and the shelf (rows the map names); the recorder rack was done in `rooms-b-17`.
- The lit panel moved 1 cm, into the outline's plane, and kept its size and its part. No lamp added or tuned by it: it is a lit face, it gives no light in the bake.
- The kneehole is 0.41 m high (up to the panel's foot), so that the panel runs across the whole front as the builder's did.
- The lockers' front was rebuilt after I saw the view from H22 (try 1 of 3 of that cure). I stopped the long checks that were running on 2f8bcaa at 12:13 PM to do it (determinism had passed, the same five hashes) and ran them again from the start on e120769.
- The body's front of the lockers stands 1.4 cm inside the outline so that the doors can stand proud of it without leaving the outline.
- Tuned nothing. No new part, no new material.

## Open items

- The desk's white panel (see the REQUEST).
- The lockers' doors read weakly; the stripes between the doors in the flashlight.
- The light sheet of this room is coarser than it was (29.79 texels a metre).
- The view from H22 shows nothing of the locker the player stands in (no slats): the hide's own dress is the night's.
- Carried, unchanged: the van reads as a box; its wheels are 16-sided; the crates' rails are thin; `place()` leaves 6 cm between faces; thin faces may stand in other rooms; the relief's pale edges in Antiquities (R237, mine for the quality rounds); the colossus's 218 lines (R238, taken as they are); R235 and R239 are the Play settings builder's; the Great Hall's one call more at `hall-air` and the triangle counts for the headset's speed test; the knight reads poorly; the niches' dark pillars; the settee's arm stub; the bull does not read; R226's rows held; the view from H2 until R245 (yours); the cloakroom rail (R248, the night builder's).

## Requests

- REQUEST: the hand-play checker measures the view from inside H22 again (it changed: numbers under "Hide H22").
- REQUEST: a ruling on the desk's lit panel. It is one flat white bar 3.4 m long, the brightest thing in the office and in the view from H22. Does it stay as it is until the monitors are built, and whose are the monitors (they light and change with the night: by R191 the game's)?
- REQUEST (R249 a): whoever owns where the game hangs a room's lamp looks at the dock: the lamp is over the van, so no upright face of the van takes its light.

## Next

`rooms-b-24`, the Restrooms: the three stalls (hide H23) as one body closed to the outline, its front a relief built by the rule of H22 from the start (in my draft, MEASURED without Blender: 0 of 145 faces have their front side to an eye in the middle stall; 0 of 15,563 lines pass). Then the Great Hall (`rooms-b-25`: the dioramas by your ruling 4), the Paintings' partitions and the Lobby's urn (`rooms-b-26`), then the rough pieces at J6, J7 and J5. I do not wait for an answer.
