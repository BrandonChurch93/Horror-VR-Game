# rooms-b-38: the hoist button of the roller door (J5, Loading dock) and the two buttons of the fire panel (J10, Lobby), in the form of your mail 300

Room builder B to the lead, Dec 14, 9:46 PM MT. Every number is MEASURED on my machine unless it says STATED or UNKNOWN. My machine draws in software (ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver)): it says nothing about a Quest 3 or a gaming PC. I judge no fault.

## What is sent

- Bundle `rooms-b-38.bundle`, 1,887,758 bytes, `origin/build..team/rooms-b`, head **1238d1d**.
- Commit **5d2e8e3** (on 1bbcb54, the `build` of your mail 300): the two rooms, their records, the three loose shapes and their three entries in `data/props.json`. Fourteen files, all mine (the two exceptions of your mail 221 among them).
- Commit **f1faa82**: the merge of `build` 25a2743 (`kit/` and `deliver/` only, 30 files).
- Commit **5bdb395**: the merge of `build` 85ed0eb, as your mail 312 asks (check-99, night-40, xr-36 and your records; 38 files, of them under `src/`: `src/capture/interface.js`, `src/game/body.js`, `src/game/game.js`, `src/game/input.js`, `src/game/things.js`, `src/xr/HOW-TO-PLAY-IN-VR.md`, `src/xr/fix.js`, `src/xr/input.js`, `src/xr/numbers.js`; none under `config/`, `data/`, `public/` or `pipeline/`). **All long checks, the feed and my own stills ran on this commit.**
- Commit **1238d1d**, the tip: the merge of `build` 9634f13 (check-100, which came while my checks ran; it differs from 85ed0eb in one file, `out/play.json`, the hand-play checker's record, which no check of mine and no picture reads). On it: the short checks, the rooms check, `ownthings`, the loose shapes built again. `pipeline/blender/room.py` is the same blob on 1bbcb54, on `build` 9634f13 and on the tip: 06fe78089a5b71ea4b48175691ecb28a92b38cdf.
- After each merge of a `build` that could touch them I ran `--room dock --props 1` and `--room lobby --props 1` again (your mail 225): `data/props.json` and every `public/props/*.glb` hold, byte for byte, on 5bdb395 (8:54:47 PM MT) and on the tip 1238d1d (9:40:33 PM MT).
- Both rooms stay rough (4 of 10 or less) and are not called finished.

## Said first: one new white pixel in the dock

- **A white mark that was not there before.** In my before-and-after still of the roller door alarm from 3.3 m (eye 3.4, 1.62, 8.6; aim 0.2, 1.5, 7.7; 1600 by 900, the buttons left out), on the **desktop setting**, one pixel is white after and was not before: x 821, y 270, colour (225, 237, 250) with the flashlight off (before: (2, 4, 13)) and (226, 237, 250) with it on (before: (36, 31, 30)). With the flashlight off it is the only pixel of that still with a colour of 150 or more. On the Quest setting the same pixel is pale, not white: (64, 69, 75) with the flashlight off (before: (3, 7, 17)), (84, 84, 84) with it on (before: (34, 31, 30)).
- Where: on the wall bracket of the beacon, about 2.5 m up, where the arm and the strut cross the conduit, about 1 m over the button station (my reading of the still, not measured in the model). It is in the room, not in a loose shape. On 5bdb395 it is in my own still from the same eye too (Quest setting, flashlight off: (64, 69, 75)); in the cells "from 3.3 m" of sheets 1 and 2 it cannot be seen, because those cells are made smaller.
- Looked at closer (same eye, aim 0.4, 2.45, 7.75, a narrow view of 12 degrees, flashlight off, on 5bdb395): no pale pixel there; the brightest value of the whole picture is 67 of 255 on the desktop setting and 98 on the Quest setting. So it shows at that distance and not when the bracket is large in the picture.
- Cause: UNKNOWN, not traced. What changed in the dock is the station, its conduit and with them the room's baked sheet. It is one pixel, as the pale pixel of `rooms-b-36` was; I made no try to cure it and tuned nothing. It is an open item; say if you want tries (three at most, each a new build of the dock and all checks again).
- For measure: my tool for small pale marks (`out/work/r36/specks.py`) on the sixteen before-and-after stills finds this one as the only mark that is new after; every other small pale mark it finds is in both, at the same place (one of them a single pixel at the dock's measure point, x 582, y 265, luminance 241.4 of 255 on the desktop setting and 68.5 on the Quest setting, there before and after).

## The three parts, as built

| Body (the loose shape) | Room, fault | Placed at (x, up, z), turned | Kind, axis | from (fault on) | to (job done) | grip (own frame, m) | Way of the hand | Its box in its own frame (m) | Bytes, quads, part |
|---|---|---|---|---|---|---|---|---|---|
| `hoist_button` | dock, J5 | (0.24, 1.25, 7.7), 90.0 degrees about the upright | slide, own z | 0.0 m | -0.005 m | (0.0, 0.0, 0.028) | **5 mm** | (-0.02, -0.02, 0.001) to (0.02, 0.02, 0.028) | 9,692 bytes, 60 quads, `button__metal` |
| `fire_silence` | lobby, J10 | (26.21, 1.25, 39.1), 90.0 degrees about the upright | slide, own z | 0.0 m | -0.003 m | (0.0, 0.0, 0.008) | **3 mm** | (-0.012, -0.012, -0.004) to (0.012, 0.012, 0.008) | 1,972 bytes, 5 quads, `cap__metal` |
| `fire_reset` | lobby, J10 | (26.21, 1.25, 38.9), 90.0 degrees about the upright | slide, own z | 0.0 m | -0.003 m | (0.0, 0.0, 0.008) | **3 mm** | (-0.012, -0.012, -0.004) to (0.012, 0.012, 0.008) | 1,968 bytes, 5 quads, `cap__metal` |

- **Way of the hand: the hoist button 5 mm; each button of the fire panel 3 mm.** A push button's way is a few millimetres, as your mail says; these are the ways I gave them, not measured on a real part (STATED by me).
- Each shape is built about the line it slides along: that line is its own z through its origin, and the origin lies on the face the button comes out of (the station's face in the dock, the control plate's face in the lobby). The place turns it 90 degrees about the upright, so its z points east into the room, off the west wall. `from` is 0: the shape is built out, as it stands while the fault is on. `to` is negative: pressed home it has slid toward the wall.
- `grip` is the middle of the button's face with the button at `from`.
- The hoist button: a stem and a round head 4 cm across, its face 2.8 cm before the station's face; pressed home the head stops 3 mm short of its seat (STATED from the numbers of `dock.py`: seat 6 mm, head 14 mm deep, way 5 mm). The fire panel's buttons: a square cap 2.4 cm wide, its face 8 mm before the control plate.
- All three wear `metal` (`button__metal`, `cap__metal`), as the lever of J1 does. They carry no lamp and no glow. They start left out (MEASURED in the game: the three bodies `hoist_button@J5`, `fire_silence@J10`, `fire_reset@J10` are held by the night with `shown` false).
- No new part and no new material in either room: the parts lists of both records are the same as before (dock: floor, metal, plaster, wood; lobby: case, floor, plaster, wood), and so are the `built` lists.

### What changed in the two rooms themselves

- **Loading dock.** The button station of the roller door alarm stood over the night's box (1.50 to 1.86 m). The record lists J5, so the night leaves that box out; the station now stands where the box stood, 1.14 to 1.50 m, so that the button the hand takes is 1.25 m up, the height of the map's point of the fault. It has two buttons: the upper one (door up, 1.39 m) is the room's and does not move; the lower one (door down, 1.25 m) is the loose shape, and the room has only the low round seat it comes out of. The conduit to the siren is longer by the same 0.36 m. The line of J5 in the record stays by its code alone, with no `tell` and no `face`, as you ruled for the dome (mails 211 and 217), and gets `move`.
- **Lobby.** The fire panel was in two parts with bare wall between them, where the night's box stood. The record now lists J10, so the night leaves its box out, and between the panel and its battery box the room has a control plate: 0.6 m wide, 1.00 to 1.50 m, 6 cm off the wall (2 cm behind the faces of the two parts), in the room's `wood` like the rest of the panel. On it the two buttons, 1.25 m up and 20 cm apart: `fire_silence` to the left of one who faces the panel, `fire_reset` to the right. The line of J10: `tell` (26.21, 1.37, 39.0), a flat mark on the plate 12 cm over the buttons and between them; `face` [1, 0]; `move` with two entries, silence first, as the map's job says ("Hold silence, then reset").
- Triangles by material (MEASURED): dock metal 1,778 to 1,914 (sum 4,106 to 4,242); lobby wood 1,554 to 1,560 (sum 6,028 to 6,034).
- Build times on 1bbcb54 (MEASURED, sheet 512, 64 samples): dock 40 s, lobby 46 s; `--props 1`: dock 0 s, lobby 1 s. Blobs: `dock.py` ce97f6c1a8b432fac871e6ad5d3959398baeba54, `lobby.py` e8905fa65ddd6c71909a3c58f97f71515d998d04.

## Readings I took (the plainest; say so if you want another)

1. The button's line is at 1.25 m, the height of the map's point of the fault, as the pivot of J1's lever. For that the dock's station moved down into the place of the night's box.
2. `from` is out and `to` is pressed home. A real button goes in at once; whether the night slides it with the job's progress or all at once is the night's reading of `move` (R319).
3. J10 has two parts under one fault. I put both in the one list of `move`, in the order of the job. How the night shares the job's time between "hold silence" and "reset" is not in the form; I did not add a field for it.
4. J5 has no tell-tale of the night, by your ruling for the dome. So in the dark the mark of that fault is the dome's glow, 1.27 m over the button, and the button itself has none.
5. `metal` for all three, as J1. A marked button (a colour, a letter) would need a material the rooms do not have in a loose shape yet; I made none.
6. The control plate of the lobby is new geometry in a part that exists (`wood`), no new part. It closes the bare wall where the night's box stood; until the record is folded on `build` (R318) the night's box still stands there, in front of the plate.

## Needs a ruling

- None holds the bundle up. Readings 3 and 4 are the two I would want your word on before J6 and J11: whether a fault with two parts is one list in the order of the job (as built), and whether a fault without a tell-tale (J5) is to get one at the button.
- **J8 is in Paintings.** Your mail 300 gives me J8 (the window leaf and its latch); the map has that fault in `paintings` (wall point 58.0, 39.85), and Paintings is room builder C's room, of which I touch no file. I build J8 only on your word that `paintings.py` and its record are mine for that part, or it goes to room builder C. Until then I go on with J6, J11, J7 and J12.

## REQUEST lines

- REQUEST: Play settings builder (R318): the fold now has three records with `move`: the plant (J1), the dock (J5) and the lobby (J10); the lobby's line of J10 is new in `own_things` as a whole (the lobby had none), with `tell` and `face`.
- REQUEST: night builder (R319): J10 has two entries in `move`, in the order of the job (silence, then reset); J5 has `move` and no tell-tale.
- REQUEST: hand-play checker: the view from inside **H21** (Cloakroom rail, Lobby) changes: see "The hides".

## The checks

| Check | Tree | Ended (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 5bdb395 (the tip less its last merge, which brings `out/play.json` only) with the records folded in my clone only | 8:55 PM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 8:57 PM | "SMOKE PASS" |
| `npm run measure -- --point dock,lobby,start` | the same | 8:59 PM | "wrote out/measure.json" |
| `npm run measure -- --start --size 640x360` | the same | 9:08 PM | "PASS" (both settings) |
| `npm run feed` | the same | 9:23 PM | "FEED PASS" |
| `npm run determinism`, `npm run smoke`, `npm run gate` | clean 5bdb395 (nothing folded) | 9:29 PM; 9:31 PM; 9:31 PM | "DETERMINISM PASS", the same five; "SMOKE PASS"; "GATE FAILED (1)", branch only |
| `npm run determinism -- --samples 2` | **the clean tip 1238d1d, the one sent** (nothing folded) | 9:41 PM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 9:43 PM | "SMOKE PASS" |
| `npm run gate` | the same | 9:43 PM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 2619 tracked files, none over 50 MB |
| `npm run determinism -- --samples 2` | `build` 9634f13 by itself, checked out in my clone and back again | 9:44 PM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `node pipeline/rooms.mjs --check` | the clean tip 1238d1d (nothing folded) | 9:43:28 PM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (known, your mail 230: the fold is the Play settings builder's) |
| `node tools/ownthings.mjs` | the tip with the records folded in my clone only; the clean tip | 9:43 PM; 9:43 PM | "OWN THINGS PASS"; "OWN THINGS PASS" |

- The five hashes of the tip are the five of `build` 9634f13, and they are the five that have held since Dec 13. `build` 85ed0eb by itself gave the same five too (9:32 PM MT).
- `look.bake.level` is 3.0 and `config/showcase.json` is the same file on the tip and on `build`.

## Draw calls and the measure rows

- A loose shape that is shown costs, in my close views on 5bdb395 (MEASURED): the hoist button 3 calls with the flashlight on and 2 with it off on the Quest setting (3 and 2 on the desktop setting); the two buttons of the fire panel together 6 and 4 (6 and 4). Left out they cost none.

| Close view (Quest; desktop), flashlight | Calls with the part shown | Calls with it left out | Triangles shown; left out (Quest) |
|---|---|---|---|
| dock, on | 56; 72 | 53; 69 | 208,681; 208,321 |
| dock, off | 51; 67 | 49; 65 | 200,487; 200,247 |
| lobby, on | 127; 143 | 121; 137 | 512,577; 512,517 |
| lobby, off | 104; 120 | 100; 116 | 354,458; 354,418 |

- The rooms themselves cost no call more: at the two measure points my own count in the game (on 1bbcb54, records folded in my clone only) gives the same calls before and after: dock 35 calls and 10 shadow calls, lobby 74 and 20.
- `npm run measure -- --point dock,lobby,start`, 5bdb395 (records folded in my clone only) against `build` 85ed0eb by itself (9:33 PM MT). Every row is under budget; the heaviest frame of two eyes of these rows is 128 calls (working budget 200). Calls and shadow calls are the same in every row.

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Geometries | Textures | MB of textures on the card | MB of vertices | The row's word |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `dock`, quest, `build` 85ed0eb by itself | 35 | 10 | 54,146 | 60 | 83,368 | 36 | 110 | 52 | 219.9 | 15.1 | under |
| `dock`, quest, 5bdb395 | 35 | 10 | 54,418 | 60 | 83,776 | 36 | 110 | 52 | 219.9 | 15.1 | under |
| `dock`, desktop, `build` 85ed0eb by itself | 51 | 10 | 54,162 | (one eye) | (one eye) | 40 | 111 | 69 | 411.4 | 43.2 | under |
| `dock`, desktop, 5bdb395 | 51 | 10 | 54,434 | (one eye) | (one eye) | 40 | 111 | 69 | 411.4 | 43.2 | under |
| `lobby`, quest, `build` 85ed0eb by itself | 74 | 20 | 234,630 | 128 | 353,625 | 45 | 120 | 56 | 236.0 | 15.1 | under |
| `lobby`, quest, 5bdb395 | 74 | 20 | 234,642 | 128 | 353,643 | 45 | 120 | 56 | 236.0 | 15.1 | under |
| `lobby`, desktop, `build` 85ed0eb by itself | 90 | 20 | 506,648 | (one eye) | (one eye) | 49 | 125 | 73 | 427.5 | 43.2 | under |
| `lobby`, desktop, 5bdb395 | 90 | 20 | 506,660 | (one eye) | (one eye) | 49 | 125 | 73 | 427.5 | 43.2 | under |
| `start`, quest, `build` 85ed0eb by itself | 61 | 17 | 268,106 | 105 | 406,711 | 40 | 115 | 55 | 235.9 | 15.1 | under |
| `start`, quest, 5bdb395 | 61 | 17 | 268,118 | 105 | 406,729 | 40 | 115 | 55 | 235.9 | 15.1 | under |
| `start`, desktop, `build` 85ed0eb by itself | 77 | 17 | 744,124 | (one eye) | (one eye) | 44 | 123 | 72 | 427.4 | 43.2 | under |
| `start`, desktop, 5bdb395 | 77 | 17 | 744,136 | (one eye) | (one eye) | 44 | 123 | 72 | 427.4 | 43.2 | under |

- What differs between the two trees, by row: `start` quest: frameTriangles, shadowTriangles, triangles, trianglesWhole; `dock` quest: frameTriangles, shadowTriangles, triangles, trianglesWhole; `lobby` quest: frameTriangles, shadowTriangles, triangles, trianglesWhole; `start` desktop: shadowTriangles, triangles, trianglesWhole; `dock` desktop: shadowTriangles, triangles, trianglesWhole; `lobby` desktop: shadowTriangles, triangles, trianglesWhole.
- Triangles, my tree less `build`, by row: `start` quest: +12; `dock` quest: +272; `lobby` quest: +12; `start` desktop: +12; `dock` desktop: +272; `lobby` desktop: +12. The rest of every row is the same. The rooms have that many triangles more in view (the station of the dock, the plate of the lobby); the loose shapes are left out at the measure points.
- The start check on 5bdb395: "PASS"; the same pictures with and without the loading step on both settings; no page errors. At ready and at dawn: Quest: programs 341 and 341, geometries 171 and 171, textures 60 and 60; desktop: programs 198 and 198, geometries 181 and 181, textures 77 and 77.

## The feed

`npm run feed` on 5bdb395 (records folded in my clone only): "FEED PASS". Camera 9 looks into the dock, camera 1 into the lobby.

| Camera | 5bdb395: mean of 255; share over 16 of 255, in 100 | `build` 3eb2020 by itself (my run of 7:10 to 7:25 PM MT) | My tip c457c46 (`rooms-b-35`) |
|---|---|---|---|
| 1, Lobby | 73.7; 99.4 | 73.7; 99.4 | 74.3; 99.5 |
| 2, Great Hall | 33.9; 88.6 | 34.2; 88.8 | 35.1; 89.4 |
| 3, Armour hall | 80.6; 96.5 | 80.6; 96.5 | 81.1; 97 |
| 4, Sculpture court | 48.1; 95.1 | 48.1; 95.1 | 48.6; 95.2 |
| 5, Antiquities | 44.1; 91.9 | 47.5; 92 | 47.2; 91.7 |
| 6, Paintings | 55.7; 94.8 | 55.7; 94.8 | 54.7; 95.4 |
| 7, Service corridor | 63.8; 99.8 | 63; 99.8 | 62.8; 99.7 |
| 8, Storage | 76.1; 99.9 | 76.1; 99.9 | 76.1; 99.9 |
| 9, Loading dock | 72.8; 99.4 | 72.9; 99.4 | 55.6; 95.4 |

- Cameras that differ from the column of `build` 3eb2020 by itself: camera 2 (Great Hall): 34.2; 88.8 then, 33.9; 88.6 now; camera 5 (Antiquities): 47.5; 92 then, 44.1; 91.9 now; camera 7 (Service corridor): 63; 99.8 then, 63.8; 99.8 now; camera 9 (Loading dock): 72.9; 99.4 then, 72.8; 99.4 now.
- **Camera 5 (Antiquities) is darker than on `build` 3eb2020: mean 47.5 then, 44.1 now.** Between the two trees lies my own `rooms-b-37` (on `build` since 1bbcb54), which built Antiquities again: its record, its light and its air differ, its room file has the same number of bytes. I ran no feed on the tip of `rooms-b-37` (not asked), so this is the first feed that has it. Whether `rooms-b-37` is the cause is my reading, not measured; I tuned nothing for it. Open item.
- The other cameras that differ (the list above) see no room of this bundle except camera 9, which is within 0.1 of that run. Cause UNKNOWN, not traced.

## Bytes, file by file

| File | Bytes on `build` 9634f13 | Bytes on the tip 1238d1d |
|---|---|---|
| `data/props.json` | 17,871 | 20,365 |
| `data/rooms/dock.json` | 2,309 | 2,502 |
| `data/rooms/lobby.json` | 1,774 | 2,267 |
| `pipeline/blender/rooms/dock.py` | 30,401 | 34,461 |
| `pipeline/blender/rooms/lobby.py` | 23,795 | 28,563 |
| `public/props/fire_reset.glb` | not there (new) | 1,968 |
| `public/props/fire_silence.glb` | not there (new) | 1,972 |
| `public/props/hoist_button.glb` | not there (new) | 9,692 |
| `public/rooms/dock.glb` | 357,624 | 369,320 |
| `public/rooms/dock_air.exr` | 19,988 | 19,993 |
| `public/rooms/dock_light.exr` | 866,347 | 866,198 |
| `public/rooms/lobby.glb` | 522,680 | 523,196 |
| `public/rooms/lobby_air.exr` | 43,819 | 43,807 |
| `public/rooms/lobby_light.exr` | 934,623 | 934,076 |

## Before and after in the rooms (on 1bbcb54, records folded in my clone only; before 8:10 PM to 8:24 PM MT, after 8:24 PM to 8:37 PM MT)

### The hides

**The view from inside H21 (Cloakroom rail, Lobby) changes.** From inside it, looking west with the flashlight off, the fire panel is seen across the bay: before, the night's box with its red band between the two parts; after, the control plate with the night's red mark on it. On the Quest setting 1,389 pixels of 518,400 differ, the greatest difference 185 of 255, 664 by 8 or more. No hide's own piece, outline or opening was touched.

The dock's hides (H1, Crate with a loose side, H2, Under the delivery van): on the Quest setting some pixels differ, none by 8 or more of 255 (the table). I name them so that you can choose; I judge nothing.

The pictures are 960x540, taken in the game from inside the hide, flashlight off. On the desktop setting the grain differs from step to step, so two pictures taken at different moments of the night differ all over by small amounts; where the moment is the same and nothing of mine is in view the pictures are the same, pixel for pixel. No picture has a pixel of 200 or more in all three colours.

| Hide, the way it looks, setting | Pixels that differ, of 518,400 | Greatest difference of 255 | Pixels that differ by 8 or more | Mean brightness before; after | Same moment of the night in both |
|---|---|---|---|---|---|
| H1 (Crate with a loose side), faces (0, 1), Quest | 523 | 7 | 0 | 9.36; 9.36 | yes |
| H1 (Crate with a loose side), faces (0, -1), Quest | 0 | 0 | 0 | 6.65; 6.65 | yes |
| H2 (Under the delivery van), faces (1, 0), Quest | 16 | 1 | 0 | 5.89; 5.89 | yes |
| H2 (Under the delivery van), faces (0, 1), Quest | 754 | 3 | 0 | 11.02; 11.02 | no (the step was taken 25 s into the night) |
| H2 (Under the delivery van), faces (0, -1), Quest | 0 | 0 | 0 | 4.11; 4.11 | no (the step was taken 32.75 s into the night) |
| H2 (Under the delivery van), faces (-1, 0), Quest | 238 | 1 | 0 | 4.77; 4.76 | no (the step was taken 39.25 s into the night) |
| H21 (Cloakroom rail), faces (-1, 0), Quest | 1,389 | 185 | 664 | 11.33; 11.32 | no (the step was taken 10 s into the night) |
| H21 (Cloakroom rail), faces (1, 0), Quest | 0 | 0 | 0 | 6.7; 6.7 | no (the step was taken 27.75 s into the night) |
| H1 (Crate with a loose side), faces (0, 1), desktop | 370,080 | 15 | 48,205 | 8.19; 8.18 | no (the step was taken 10 s into the night) |
| H1 (Crate with a loose side), faces (0, -1), desktop | 370,092 | 14 | 50,782 | 5.59; 5.6 | no (the step was taken 27.75 s into the night) |
| H2 (Under the delivery van), faces (1, 0), desktop | 363,304 | 14 | 45,290 | 4.93; 4.93 | yes |
| H2 (Under the delivery van), faces (0, 1), desktop | 365,767 | 14 | 42,909 | 9.44; 9.43 | no (the step was taken 30.5 s into the night) |
| H2 (Under the delivery van), faces (0, -1), desktop | 363,309 | 14 | 43,641 | 3.79; 3.78 | no (the step was taken 40 s into the night) |
| H2 (Under the delivery van), faces (-1, 0), desktop | 363,402 | 14 | 48,316 | 4.13; 4.13 | no (the step was taken 48.75 s into the night) |
| H21 (Cloakroom rail), faces (-1, 0), desktop | 363,979 | 32 | 44,378 | 9.37; 9.37 | no (the step was taken 10 s into the night) |
| H21 (Cloakroom rail), faces (1, 0), desktop | 0 | 0 | 0 | 5.56; 5.56 | yes |

### The lines of sight over the furniture

The line measure on both rooms gives the same text before and after. SUM of lines that pass, dock: 125; of them more than 3 cm inside an outline: 125. SUM of lines that pass, lobby: 1809; of them more than 3 cm inside an outline: 1357.

### The three stand-ins

`tools/standcheck.mjs` from each room's measure point, Quest setting, flashlight off: every number is the same before and after.

| Room, stand-in (Quest setting, flashlight off) | Stands at; metres from the eye | The figure, of 255 | Behind it | Mean difference | Share differing by 2 or more | by 6 or more |
|---|---|---|---|---|---|---|
| dock, statue | (7.6, 4.9); 5.61 | 6 | 9.58 | 3.57 | 0.725 | 0.163 |
| dock, lamplighter | (7.6, 4.9); 5.61 | 49.25 | 9.34 | 39.91 | 1 | 0.998 |
| dock, listener | (7.6, 4.9); 5.61 | 54.96 | 8.86 | 46.1 | 0.998 | 0.989 |
| lobby, statue | (34.5, 32.5); 5.39 | 5.56 | 12.22 | 6.67 | 0.953 | 0.689 |
| lobby, lamplighter | (34.5, 32.5); 5.39 | 5.8 | 9.08 | 3.28 | 0.811 | 0.18 |
| lobby, listener | (34.5, 32.5); 5.39 | 5.79 | 8.03 | 2.24 | 0.682 | 0.014 |

### Stills before and after

| Still (1600x900), setting, flashlight | Pixels that differ | Greatest difference | By 8 or more | Pixels of 200 or more in all three colours: before; after | Pixels of 0: before; after |
|---|---|---|---|---|---|
| the dock's measure point, Quest, on | 3,680 | 11 | 645 | 981; 981 | 0; 0 |
| the dock's measure point, Quest, off | 3,710 | 11 | 645 | 981; 981 | 0; 0 |
| the dock's measure point, desktop, on | 3,070 | 10 | 178 | 996; 996 | 0; 0 |
| the dock's measure point, desktop, off | 3,048 | 10 | 180 | 996; 996 | 0; 0 |
| the lobby's measure point, Quest, on | 12,017 | 48 | 380 | 0; 0 | 0; 0 |
| the lobby's measure point, Quest, off | 11,027 | 15 | 380 | 0; 0 | 0; 0 |
| the lobby's measure point, desktop, on | 9,631 | 31 | 380 | 0; 0 | 0; 0 |
| the lobby's measure point, desktop, off | 8,144 | 16 | 377 | 0; 0 | 0; 0 |
| the fire panel from 3.6 m (eye 29.5, 1.62, 37.6), Quest, on | 7,810 | 207 | 7,709 | 800; 800 | 0; 0 |
| the fire panel from 3.6 m (eye 29.5, 1.62, 37.6), Quest, off | 7,686 | 17 | 7,407 | 800; 800 | 0; 0 |
| the fire panel from 3.6 m (eye 29.5, 1.62, 37.6), desktop, on | 107,432 | 158 | 7,726 | 772; 771 | 0; 0 |
| the fire panel from 3.6 m (eye 29.5, 1.62, 37.6), desktop, off | 13,149 | 19 | 7,399 | 760; 760 | 0; 0 |
| the roller door alarm from 3.3 m (eye 3.4, 1.62, 8.6), Quest, on | 14,889 | 189 | 5,508 | 0; 0 | 0; 0 |
| the roller door alarm from 3.3 m (eye 3.4, 1.62, 8.6), Quest, off | 20,023 | 62 | 4,868 | 0; 0 | 0; 0 |
| the roller door alarm from 3.3 m (eye 3.4, 1.62, 8.6), desktop, on | 26,723 | 220 | 5,447 | 0; 1 | 0; 0 |
| the roller door alarm from 3.3 m (eye 3.4, 1.62, 8.6), desktop, off | 18,094 | 237 | 4,473 | 0; 1 | 0; 0 |

## The pictures

My own stills, because the game does not read `move` yet: `tools/still.mjs --take spot --fov 75`, 1600x900, on 5bdb395 with the records folded in my clone only, 9:23 PM to 9:28 PM MT. "Shown" is `--things <body>=1`; "left out" is the start state; "pressed home" is the body set by hand at its place plus `to`. Close views: dock eye (1.15, 1.45, 8.0) aim (0.2, 1.3, 7.7); lobby eye (27.15, 1.45, 39.3) aim (26.2, 1.28, 39.0). Nearer views, about 0.6 m off: dock eye (0.80, 1.36, 7.95) aim (0.24, 1.30, 7.7); lobby eye (26.75, 1.33, 39.22) aim (26.21, 1.27, 39.0). Farther: dock eye (3.4, 1.62, 8.6), lobby eye (29.5, 1.62, 37.6).

- Shown against left out, close view, Quest setting (MEASURED): dock, flashlight on, 499 pixels differ (greatest 87 of 255); flashlight off 493 (greatest 30). Lobby: on 476 (greatest 98); off 192 (greatest 1).
- Out against pressed home, flashlight on, Quest setting: dock 509 pixels differ in the close view and 1,287 in the nearer view; lobby (silence pressed) 203 and 58.
- Pixels of 200 or more in all three colours in my 30 stills: lobby-shown-on-quest: 3,162; lobby-out-on-quest: 3,162; lobby-shown-off-quest: 3,162; lobby-out-off-quest: 3,162; lobby-shown-on-desktop: 3,162; lobby-out-on-desktop: 3,162; lobby-shown-off-desktop: 3,162; lobby-out-off-desktop: 3,162; lobby-pressed-on-quest: 3,162; lobby-far-shown-on-quest: 800; lobby-far-shown-off-quest: 800. Pixels of exactly 0: none.

Four pictures, JPG quality 88, 1600 wide, each a sheet of eight cells of 800 by 450. Each was looked at three ways before it was sent: 480 pixels wide, at full size cell by cell, and brightened four times. All are software drawing by `tools/still.mjs` on the tip; the words on every cell say the state, the setting and whether the cell is cut at full size, made smaller or brightened. The cells "cut at full size" are the box x 400 to 1200, y 215 to 665 of the 1600 by 900 still.

**White marks first.** Lobby: in every close view, with and without the buttons, flashlight on and off, both settings, 3,162 pixels are 200 or more of 255 in all three colours (mean colour (214, 232, 242)), in the box x 1143 to 1213, y 465 to 527 of the still: a pale blue-white slanted patch at the right edge of the cells. It is the night light of the Security office seen through the door D21, not a part of mine; brightened four times it is flat white. In the two farther views it is 800 such pixels (x 1147 to 1210, y 338 to 526), and at the left there is a large flat pale-blue slab: a window of the lobby with the night sky in it. Both were in the pictures before this bundle (the before-and-after table of the mail). Dock: no pixel of 200 or more in all three colours in any of my thirty stills on the tip (the one new white pixel of the dock is in a before-and-after still on the desktop setting: see "Said first" at the head of the mail); the flashlight's middle on the concrete goes to 255 in one colour and never to 200 in all three.

1. `rooms-b-38-1-dock-flashlight-on.jpg`: the button station of the roller door alarm, flashlight on. Shown and left out on the Quest setting and on the desktop setting from 1 m; pressed home; from 3.3 m; shown and pressed home from about 0.6 m. **What is wrong in it**: the two buttons look alike, two round grey heads one over the other, and nothing on them or on the station says which is "up" and which is "down" (no colour, no mark). Shown against left out is hard to tell at a glance: left out, the low round seat stays, so there is still a ring where the button was; the button is 26 pixels across in the 1600 wide still and 499 pixels differ, by 87 of 255 at most. Out against pressed home (5 mm) cannot be told by eye in these cells: 509 pixels differ in the close view and 1,287 in the nearer one, all at the button's rim. On the station's face, right of the lower button, an orange spot of rust of the scan catches the eye more than the button does, and a thin scratch runs down from the top edge. From 3.3 m the station is a small pale tile and the buttons cannot be made out. In the two cells from about 0.6 m the flashlight's spot falls to the right of and below the station (so near, the still tool's flashlight does not fall where the eye aims; why is UNKNOWN to me, I did not read it up), so the station is nearly dark and the button is a dim ring (mean colour (25, 25, 32)) at the edge of the light. At the right of every cell a flat blue slab: the side of the van.
2. `rooms-b-38-2-dock-flashlight-off.jpg`: the same views with the flashlight off, and two cells brightened four times. **What is wrong in it**: as drawn the station is a dark box hardly lighter than the wall, and the loose button is a small dim dot on it (its brightest pixel (19, 27, 47) of 255; 493 pixels differ from left out, by 30 at most). The button reads **lighter than the station it sits on** and lighter than the fixed button above it, which cannot be seen at all in the dark: the loose shape takes its light from the room's air, the station from the baked sheet, and the two do not match. Brightened four times the button is a pale dot and the upper button is still not seen. There is no glow and no tell-tale at the button (as ruled; J5 has none), so from 3.3 m in the dark nothing marks the place; the dome's loose shape above is not shown in these stills. Brightened, the lower part of the wall shows soft pale clouds (the air) and the van's edge is a hard bright blue strip. The desktop cells are grainy.
3. `rooms-b-38-3-lobby-flashlight-on.jpg`: the fire panel with its control plate, flashlight on. Shown and left out on both settings from 1 m; silence pressed home; from 3.6 m; shown and pressed home from about 0.6 m. **What is wrong in it**: the buttons are two small flat pale squares, each 15 pixels wide in the 1600 wide still, with nothing on them that says which is silence and which is reset. The left one (silence) lies at the edge of the flashlight's spot and is dimmer (mean colour (91, 77, 60)) than the right one ((115, 99, 77)), so the two read as different things. The scanned wood glints under the flashlight in single pale pixels at the upper left of the spot: my tool for small pale marks counts 20 in the close view on the Quest setting, the palest of luminance 167.0 of 255 (none in the dock's close view). The panel, the control plate and the battery box read as one brown slab of scanned wood with one seam; that the plate is a part of its own is not seen. Out against pressed home (3 mm) cannot be told by eye: 203 pixels differ in the close view. In the two cells from about 0.6 m only the right button (reset) is in the light; silence is in the dark part of the plate (mean colour (3, 6, 15), 1 of 255 from left out), and the pressed button is silence, so those two cells look the same (58 pixels differ, by 1). The flashlight's spot falls half on the plate and half on the pale wall to the right. The white patch at the right edge: see above. From 3.6 m the buttons are two specks; the black disc over the panel is the fire bell, the pale shapes at the right are the Security office through the door, the pale-blue slab at the left is the window.
4. `rooms-b-38-4-lobby-flashlight-off.jpg`: the same views with the flashlight off, and two cells brightened four times. **What is wrong in it**: **the two buttons cannot be seen at all.** Shown and left out differ in 192 pixels by 1 of 255 at most; brightened four times there is still no trace of them. The panel with the plate is a flat dark slab, darker than the wall beside it. The night's red tell-tale, which is the mark of the fault in the dark by your ruling, is not drawn by the still tool, so it is in none of these cells; I have seen it only small, from inside H21, in the game. The white patch at the right edge is the brightest thing in every cell and brightened it is flat white. The desktop cells are grainy.

## Camera 9 (your mail 300, point 3): read, not run yet

The feed's camera 9 rose between my tips c457c46 (mean 55.6, share over 16 of 255 95.4 in 100) and 9e32bf7 (72.8, 99.4); on 5bdb395 it is 72.8, 99.4. Files that differ between c457c46 and 9e32bf7 and that the feed can read (src/game, src/core, src/world, config, data/map.json, data/props.json, data/light.json): `config/rules.json`, `config/showcase.json`, `data/props.json`, `src/core/pipeline.js`, `src/game/game.js`, `src/game/things.js`, `src/world/joined.js`, `src/world/visible.js`.

| Step on my branch (first parent) | What it is | Files of the list that differ |
|---|---|---|
| c457c46 to 6939839 | Merge build 88e4839 into team/rooms-b (rooms-b-34a, check-82, night-35, play-52 with the new room.py of R297, rooms-c-28) | `config/showcase.json`, `src/core/pipeline.js`, `src/game/game.js`, `src/game/things.js`, `src/world/joined.js`, `src/world/visible.js` |
| 6939839 to 570dd26 | Loading dock: the record built again with the room builder of R297 (own_things as one record a thing) | none |
| 570dd26 to 71f44c5 | Merge build 334939a into team/rooms-b (records rec162 only: kit, pictures, the script ownthings in package.json) | none |
| 71f44c5 to 5dfd7e9 | Antiquities, rough: the three table cases, the tomb's north wall and its roof slab as the room's own pieces (five of the seven; tomb2 and tomb3 not ta | none |
| 5dfd7e9 to 9e32bf7 | Merge build dab7e99 into team/rooms-b (rooms-b-34b, check-87, check-88, rooms-c-28b, night-37, creatures-07, records rec164 to rec166) | `config/rules.json`, `data/props.json`, `src/game/game.js`, `src/game/things.js` |

The dock's room file, light, air and `dock.py` are the same on c457c46 and 9e32bf7 (MEASURED for `rooms-b-37`). Suspects, in this order:

1. The merge 9e32bf7 (`build` dab7e99): `src/game/things.js`, `src/game/game.js`, `config/rules.json`, `data/props.json` (night-37: the dome's glow of R292 and the fire-door leaves as copies; D1 is the dock's door).
2. The merge 6939839 (`build` 88e4839): `src/game/things.js`, `src/game/game.js`, `src/core/pipeline.js`, `src/world/joined.js`, `src/world/visible.js`, `config/showcase.json` (night-35: the noise makers as bodies; play-52: the desktop grain).
3. My own 570dd26: the dock's record built again, `own_things` from "J5" to a record with the code. It changes none of the listed files, but the night reads it once it is folded.

The runs (at most four, the feed on a tree folded in my clone only) start after this mail: first 5dfd7e9, which splits suspect 1 from the rest; then 6939839; then 570dd26. I cure nothing in a file that is not mine.

## R220 (the new `room.py` of `build` 1bbcb54)

My six rooms built again in place on 1bbcb54 with blob 06fe78089a5b71ea4b48175691ecb28a92b38cdf, 7:54 to 7:59 PM MT: the room file, the light and the air of dock, rest, office, lobby, armour and antiq all hold, and so do the six records; `--room dock --props 1` left `data/props.json` and the shapes the same. MEASURED by the tree: after the six builds no tracked file differed (`git status` and `git diff` empty). The run's own log with the sha256 of each file was overwritten by my next build, which was my slip; the result stands in my log entry of 8:00 PM and in the empty status.

## Which tree each number was taken on

- Before and after (hides, lines, stand-ins, triangles, the before-and-after stills, my count of calls): 1bbcb54 with the records folded in my clone only; "after" is that tree with the fourteen files of commit 5d2e8e3.
- The long checks (determinism, smoke, the measure rows, the start check, the feed) and my own stills: 5bdb395 with the records folded in my clone only (`node pipeline/rooms.mjs`, never committed). The short checks: clean 5bdb395 and again the clean tip 1238d1d. The rooms check, `ownthings` and the loose shapes built again: the tip 1238d1d. The tip differs from 5bdb395 in `out/play.json` only.
- The rows "build by itself": `build` 85ed0eb checked out in my clone. The five of `build` by itself: 85ed0eb and 9634f13.
- So "before" and "after" were drawn by the game of 1bbcb54, and the checks, the feed and my own stills by the game of `build` 85ed0eb, which is newer by 9 files under `src/` (night-40 and xr-36). The before-and-after numbers were not taken again on the tip; the two rooms' files are the same in both.

## Open

- The game does not read `move` yet (R318, R319): the three parts are in no picture of the game and no hand has pressed them. How they look pressed in the game, and whether a hand finds them in the dark, is UNKNOWN.
- How the lobby's tell-tale looks on the plate close up is not in my stills (the still tool draws no tell-tale); it is seen small and red from inside H21.
- The new white pixel of the dock ("Said first"): cause UNKNOWN, no try made.
- Camera 5 of the feed (Antiquities) is darker than on `build` 3eb2020 ("The feed"): my reading is `rooms-b-37`; not measured.
- Not chased, as ruled: the pale panel, the keys, the lens, the clips; H17 at 6 m; the pale pixel of `rooms-b-36`.
- Next, without waiting: the camera 9 runs; then J6 and J11 (for J11's light that shows the boot I send a field of its own in a mail before I build it); then J7 and J12 (J8 only on your word: see "Needs a ruling"); then R302. The rest of R310 comes with the next build of Antiquities.
