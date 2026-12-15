# rooms-b-42 (HIGH), Room builder B: R349, the two buttons of J10 in the Lobby, found in the dark against the fault's own tell-tale

Written 4:48 AM MT, Dec 15. Every number here is MEASURED by me on the tree named beside it unless it says STATED or UNKNOWN. All of it is software drawing in a test browser with no graphics card: it says nothing about a Quest 3 or a gaming PC. I judge no fault.

## What is sent

- `rooms-b-42.bundle`: `git bundle create rooms-b-42.bundle origin/build..team/rooms-b`, verified with `git bundle verify`.
- Tip **0053f8b** = my commit 9c79f6d ("Rooms B: the two buttons of the Lobby's fire panel stand before the fault's tell-tale (request R349)", 3:58 AM) merged with `build` 0dc5b6d. Every commit carries the trailer once.
- **Which build it holds: 0dc5b6d.** By the lead's mails 391 and 397 the newer build is not merged and no check was run a second time for it. When I looked (4:37 AM, a fetch that moves nothing in my clone) `build` on GitHub was d2380b1. Between 0dc5b6d and d2380b1 12 files of my rooms differ (the twelve of `rooms-b-41`); each is, on d2380b1, byte for byte what my tip has or what my commit's parent has: no file of mine was changed there by anyone else. `pipeline/blender/room.py` is the same blob on d2380b1.
- **The bundle holds the commits of `rooms-b-41` too** (its commit 16a8dce and its merges), because it is cut against `build` 0dc5b6d, which my tip is merged with and which did not have them; they are on `build` d2380b1: against 0dc5b6d the files that differ are the twelve of `rooms-b-41` (six room files, six records) and the five of this request. Nothing of `rooms-b-41` is changed.
- The five files of R349 (my commit against its parent 3c9f1c6, and no other file): `data/props.json`, `data/rooms/lobby.json`, `pipeline/blender/rooms/lobby.py`, `public/props/fire_reset.glb`, `public/props/fire_silence.glb`.
- **The room's built files hold**: `public/rooms/lobby.glb`, `lobby_light.exr` and `lobby_air.exr` came out of the build with the bytes they had. No lamp, no glow, no new part, no new material, no piece, no outline, no opening. `look.bake.level` is 3.0 and `config/showcase.json` is the build's. `pipeline/blender/room.py` is blob 06fe78089a5b71ea4b48175691ecb28a92b38cdf, the same on `build` 0dc5b6d, on my commit's parent and on the tip.

## Records that change (for the fold)

`data/rooms/lobby.json`, and no other room record of this request (the six records of `rooms-b-41` ride along in the bundle; `build` d2380b1 has them: `antiq`, `armour`, `dock`, `lobby`, `office`, `rest`; the Lobby's record of this bundle is that of `rooms-b-41` with the changes below). In it, in the line of J10 in `own_things` only:

- `own_things[1].move[0].grip[2]`: 0.008 then, 0.02 now
- `own_things[1].move[1].grip[2]`: 0.008 then, 0.02 now
- `own_things[1].tell[1]`: 1.37 then, 1.25 now

`data/props.json` (the exception of your mail 221: a loose thing's own entry), the two entries `fire_silence` and `fire_reset` only:

- `fire_reset.box[1][2]`: 0.008 then, 0.02 now
- `fire_reset.place[0].z`: 38.9 then, 38.965 now
- `fire_reset.sha256`: 292d3f55dccaea34… then, ee2281a8d09035b8… now
- `fire_silence.box[1][2]`: 0.008 then, 0.02 now
- `fire_silence.place[0].z`: 39.1 then, 39.035 now
- `fire_silence.sha256`: 56ff66c63940efaa… then, 48f840be4e230076… now

- REQUEST: Play settings builder: fold the Lobby's record into `data/rooms.json` (the tell-tale of J10 is read from there: until the fold the game draws the mark at its old height, 1.37 m, 12 cm over the two buttons, and the buttons, which come from `data/props.json`, stand together under it in the dark as unseen as before).
- REQUEST: hand-play checker: measure J10 again when the bundle and the fold are on `build`, with its own run: the two buttons at 1 m with the flashlight off, and the row from the fault's own stand with the flashlight ON (below), and the view from inside hide H21.

## The reading I took

R349 asks that the two buttons be found in the dark "by the light of the tell-tale of the fault itself", with no new lamp and the room's level unchanged.

- STATED from reading `src/game/things.js` on `build` 0dc5b6d: the night's tell-tale of a listed fault is a flat mark 12 cm wide, 5 cm high and 1.2 cm thick that glows red and blinks. It is no lamp: it throws no light on the plate or on a button. So the buttons can be seen only **against** it. That is the reading I took, and I said so in `rooms-b-41` and in my note of 3:58 AM.
- So the tell-tale comes down from 1.37 m to 1.25 m, the buttons' own height and the height of the map's point of the fault, and the two buttons come together in front of it: 7 cm apart in place of 20, 3.5 cm to each side of the map's point. Each cap is 2.4 cm square and its face now stands 2 cm before the plate (0.8 cm until now), which is 0.8 cm before the mark's face (0.5 cm pressed home). Round the three outer sides of each cap 1.3 cm of the mark show.
- A cap is then a dark square on the glowing mark. No lamp, no glow of the room's or of a button's, no new part, no new material: the two loose shapes are the two that were, each one body and one draw call, with a longer cap. The control plate, the panel and the wall are as built.
- The room file stops the build if this does not hold (`assert` in `pieces()`): each cap wholly before the mark, the mark's size as the game has it, the tell-tale at the map's point.
- What it costs, plainly: the two caps hide 19 in 100 of the mark's face. The two buttons now stand 7 cm apart: whether a hand or an aimed look tells one from the other as easily as at 20 cm is UNKNOWN; I played no night. The tell-tale no longer stands over the buttons but behind them.

## Before and after: the hand-play checker's own check, run by me

`npm run play -- --only buttons --who J10 --tier <setting> --to <file> --shots` (`tools/play-buttons.mjs`; kept out of the record with `--to`), the records folded in my clone only, 960 by 540. Three runs: before on 3c9f1c6 (3:34:15 AM to 3:44:46 AM MT), after on the same tree with the five files as built and not yet committed (3:46:04 AM to 3:56:43 AM MT), and on the tip 0053f8b (4:30:06 AM to 4:40:42 AM MT). Last lines: before desktop "PLAY FAIL: 2 pass, 2 fail", Quest "PLAY FAIL: 2 pass, 2 fail"; after "PLAY PASS: 4 pass, 0 fail", "PLAY PASS: 4 pass, 0 fail"; **tip "PLAY PASS: 4 pass, 0 fail", "PLAY PASS: 4 pass, 0 fail"**.

The checker's bar, STATED from its own file: "mine, not the kit's: the picture as drawn and the same instant with the part left out are compared pixel by pixel by brightness (Rec. 709 weights); the part's own pixels are those that differ by more than 2 of 255 with the flashlight on; made out with the flashlight off: half of its own pixels or more differ by more than 12 of 255, and those differ by 16 or more in the mean". Its line is the one at 1 m; from the fault's own stand on the map (26.9, 39; 0.78 m from the eyes to the button) it gives the same measure and no line.

| Tree | Setting | Button | Flashlight | 1 m: its own pixels | 1 m: pixels over 12 of 255 | 1 m: mean difference of those | 1 m: the button, what is behind it (brightness of 255) | 1 m: the checker's line | From the fault's stand: its own pixels | Stand: pixels over 12 | Stand: mean difference | Stand: the button, behind it | Stand: made out |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| before: 3c9f1c6 | desktop | silence | OFF | 72 | 0 | 0 | -, - | FAIL | 118 | 0 | 0 | -, - | NO |
| before: 3c9f1c6 | desktop | silence | ON | 72 | 64 | 34.7 | 77.1, 47.3 | PASS | 118 | 104 | 23.9 | 47.5, 25.9 | yes |
| before: 3c9f1c6 | desktop | reset | OFF | 72 | 0 | 0 | -, - | FAIL | 129 | 0 | 0 | -, - | NO |
| before: 3c9f1c6 | desktop | reset | ON | 72 | 65 | 35.8 | 77.3, 46.2 | PASS | 129 | 105 | 27 | 49.3, 27.4 | yes |
| before: 3c9f1c6 | quest | silence | OFF | 72 | 0 | 0 | -, - | FAIL | 118 | 0 | 0 | -, - | NO |
| before: 3c9f1c6 | quest | silence | ON | 72 | 64 | 36.9 | 77.7, 46 | PASS | 118 | 105 | 24.7 | 49.1, 26.6 | yes |
| before: 3c9f1c6 | quest | reset | OFF | 72 | 0 | 0 | -, - | FAIL | 127 | 0 | 0 | -, - | NO |
| before: 3c9f1c6 | quest | reset | ON | 72 | 65 | 38.6 | 76.5, 43 | PASS | 127 | 106 | 28.3 | 50, 26.5 | yes |
| after: 3c9f1c6 with the five files as built, before the commit | desktop | silence | OFF | 70 | 52 | 21.5 | 28.4, 46.1 | PASS | 136 | 109 | 21.7 | 19.1, 37.6 | yes |
| after: 3c9f1c6 with the five files as built, before the commit | desktop | silence | ON | 70 | 54 | 25.6 | 78.1, 58 | PASS | 136 | 14 | 17.9 | 47.7, 44.2 | NO |
| after: 3c9f1c6 with the five files as built, before the commit | desktop | reset | OFF | 70 | 52 | 21.6 | 28.2, 46 | PASS | 136 | 109 | 21.8 | 18.9, 37.6 | yes |
| after: 3c9f1c6 with the five files as built, before the commit | desktop | reset | ON | 70 | 51 | 24.9 | 77.4, 58.6 | PASS | 136 | 19 | 17.4 | 49, 45.4 | NO |
| after: 3c9f1c6 with the five files as built, before the commit | quest | silence | OFF | 64 | 52 | 22.6 | 27.9, 46.7 | PASS | 137 | 109 | 22.8 | 18.5, 38.1 | yes |
| after: 3c9f1c6 with the five files as built, before the commit | quest | silence | ON | 64 | 56 | 27.4 | 80.2, 57.1 | PASS | 137 | 11 | 20.6 | 48.5, 45.2 | NO |
| after: 3c9f1c6 with the five files as built, before the commit | quest | reset | OFF | 64 | 52 | 22.6 | 27.9, 46.7 | PASS | 136 | 109 | 22.8 | 18.4, 38.1 | yes |
| after: 3c9f1c6 with the five files as built, before the commit | quest | reset | ON | 64 | 56 | 26 | 79, 57.1 | PASS | 136 | 24 | 16.9 | 49.5, 45.9 | NO |
| **the tip 0053f8b** | desktop | silence | OFF | 70 | 52 | 21.5 | 28.4, 46.1 | PASS | 136 | 109 | 21.7 | 19.1, 37.6 | yes |
| **the tip 0053f8b** | desktop | silence | ON | 70 | 54 | 25.6 | 78.1, 58 | PASS | 136 | 14 | 17.9 | 47.7, 44.2 | NO |
| **the tip 0053f8b** | desktop | reset | OFF | 70 | 52 | 21.6 | 28.2, 46 | PASS | 136 | 109 | 21.8 | 18.9, 37.6 | yes |
| **the tip 0053f8b** | desktop | reset | ON | 70 | 51 | 24.9 | 77.4, 58.6 | PASS | 136 | 19 | 17.4 | 49, 45.4 | NO |
| **the tip 0053f8b** | quest | silence | OFF | 64 | 52 | 22.6 | 27.9, 46.7 | PASS | 137 | 109 | 22.8 | 18.5, 38.1 | yes |
| **the tip 0053f8b** | quest | silence | ON | 64 | 56 | 27.4 | 80.2, 57.1 | PASS | 137 | 11 | 20.6 | 48.5, 45.2 | NO |
| **the tip 0053f8b** | quest | reset | OFF | 64 | 52 | 22.6 | 27.9, 46.7 | PASS | 136 | 109 | 22.8 | 18.4, 38.1 | yes |
| **the tip 0053f8b** | quest | reset | ON | 64 | 56 | 26 | 79, 57.1 | PASS | 136 | 24 | 16.9 | 49.5, 45.9 | NO |

Plainly:

- **1 m, flashlight OFF (the row R349 is about)**: before FAIL on both settings and both buttons, 0 pixels over 12 of 255; on the tip PASS, 52 pixels over 12 of 255, differing by 21.5 to 22.6 in the mean. The button measures 27.9 to 28.4 of 255 and what is behind it 46 to 46.7: it is the darker of the two, a dark square on the red.
- 1 m, flashlight ON: PASS before and on the tip, by a smaller margin on the tip (mean difference 34.7 to 38.6 before, 24.9 to 27.4 on the tip).
- From the fault's own stand, flashlight OFF: not made out before (0 pixels), made out on the tip (109 pixels over 12, mean 21.7 to 22.8).
- **From the fault's own stand, flashlight ON: made out before (104 to 106 pixels over 12), NOT made out on the tip (11 to 24 pixels over 12 of 136 to 137 of its own).** The cap is a grey square (47.7 to 49.5 of 255) on a red mark of like brightness (44.2 to 45.9). The measure goes by brightness and not by colour; in the picture (sheet 3) the squares still differ from the red in colour. This is not the checker's line and its run passes, but it is a row that went from made out to not made out by my change, and I say so. Your mail 388 has it go to the hand-play checker.
- The blink. STATED from `src/game/things.js` (`blink = (t * 2) % 1 < 0.5`, colours `#ff2a1a` and `#400000`): the mark is bright for a quarter of a second and dim for a quarter of a second, by turns. The checker's pictures are taken at t = 41.75 and 42.25 s of the night: both are the first instant of a dim quarter. MEASURED in the checker's picture at 1 m, flashlight off, desktop setting: the mark's 750 pixels have a mean of 104.2, 6.7, 14.9 in red, green, blue and a brightness of 28.0 of 255 before, 27.5 on the tip. So every row above is of the dim half. In the bright half the mark is brighter: the dark squares should stand out more in the dark, and how the grey caps stand against it under the flashlight is UNKNOWN: no picture of the bright half was taken.
- The checker's own note "between the eyes and the part" for the mark is false before and true on the tip, both settings. STATED: it compares the mark with the button's point on the plate; the cap's face stands 0.8 cm before the mark's face, and the checker counts the run "fair" all the same.
- The checker's tool differs between 3c9f1c6 and 0053f8b (J6 and J11 added, a button that is no body in the scene now gets "NOT TESTED"); the measure of a button is the same code. STATED from reading the difference.
- The pictures of the tip run against those of the after run, pixel for pixel, all 32: **every one the same**.

## The build

`--room lobby --bake 512 --bake-samples 64` and `--room lobby --props 1` on 3c9f1c6 with the room file of this bundle: 47 s in all, ended 3:58 AM MT; built a second time, every file the same as the first.

| File | Bytes | sha256 (first 16) | |
|---|---|---|---|
| `public/rooms/lobby.glb` | 523,196 | b7d8315d32de00af… | holds |
| `public/rooms/lobby_light.exr` | 934,076 | 8f8a190b1b0e7a18… | holds |
| `public/rooms/lobby_air.exr` | 43,807 | 3753d1414f29d148… | holds |
| `data/props.json` | 28,705 then, 28,707 now | 9fd347f22d3f81eb… then, 5ffdf3b69b6e61cc… now | changes |
| `data/rooms/lobby.json` | 2,342 then, 2,340 now | 07b6826a231119d7… then, 0b7d54fa8b9dea6b… now | changes |
| `public/props/fire_reset.glb` | 1,968 then, 1,968 now | 292d3f55dccaea34… then, ee2281a8d09035b8… now | changes |
| `public/props/fire_silence.glb` | 1,972 then, 1,972 now | 56ff66c63940efaa… then, 48f840be4e230076… now | changes |

The loose shapes of all six of my rooms built again (`--props 1`) on the clean tip: "PROPS HOLD on 0053f8b 4:40:48 AM (30 files)". So `data/props.json` and every `public/props/*.glb` of the tip are what the build gives.

## The six checks

| Check | Tree | Ended (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | 0053f8b with the records folded in my clone only | 3:59 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 4:01 AM | "SMOKE PASS" |
| `npm run measure -- --point dock,armour,antiq,rest,office,lobby,start` | the same | 4:05 AM | "wrote out/measure.json" |
| `npm run measure -- --start --size 640x360` | the same | 4:15 AM | "PASS" (both settings) |
| `npm run feed` | the same | 4:30 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | **the clean tip 0053f8b, the one sent** (nothing folded) | 4:41 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 4:43 AM | "SMOKE PASS" |
| `npm run gate` | the same | 4:43 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 2892 tracked files, none over 50 MB |
| `npm run determinism -- --samples 2` | `build` 0dc5b6d by itself, checked out in my clone and back again | 4:44 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `node pipeline/rooms.mjs --check` | the clean tip 0053f8b (nothing folded) | 4:43:48 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (known, your mails 230 and 331: the fold is the Play settings builder's) |
| `node tools/ownthings.mjs` | the tip with the records folded in my clone only; the clean tip | 4:43 AM; 4:43 AM | "OWN THINGS PASS"; "OWN THINGS PASS" |
| `npm run play -- --only buttons --who J10` (the hand-play checker's; kept out of the record with `--to`) | 0053f8b with the records folded in my clone only | 4:36 AM; 4:40 AM | desktop "PLAY PASS: 4 pass, 0 fail"; Quest "PLAY PASS: 4 pass, 0 fail" |

The five Film hashes of the tip are the five of `build` 0dc5b6d by itself and the five that have stood until now.

## Measure rows

`npm run measure -- --point dock,armour,antiq,rest,office,lobby,start` on 0053f8b with the records folded in my clone only. Beside each row the last row I have of the same point from an earlier bundle. All fourteen rows are "under". The heaviest frame of two eyes is 151 calls (`armour`, Quest setting). Draw calls of one eye at each room's own point, Quest and desktop setting: Restrooms 56 and 72; Security office 48 and 64; Lobby 81 and 97; Armour hall 86 and 102; Antiquities 44 and 60; Loading dock 36 and 52.

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Geometries | Textures | MB of textures on the card | MB of vertices | The row's word |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `rest`, quest, my last row of it, 65d9352 | 56 | 9 | 98,436 | 103 | 172,506 | 40 | 126 | 54 | 220.6 | 15.3 | under |
| `rest`, quest, 0053f8b | 56 | 9 | 98,436 | 103 | 172,506 | 40 | 126 | 54 | 220.6 | 15.3 | under |
| `rest`, desktop, my last row of it, 65d9352 | 72 | 9 | 234,452 | (one eye) | (one eye) | 44 | 129 | 71 | 412.1 | 43.4 | under |
| `rest`, desktop, 0053f8b | 72 | 9 | 234,452 | (one eye) | (one eye) | 44 | 129 | 71 | 412.1 | 43.4 | under |
| `office`, quest, my last row of it, 65d9352 | 48 | 9 | 87,838 | 87 | 130,550 | 35 | 123 | 53 | 220.6 | 15.3 | under |
| `office`, quest, 0053f8b | 48 | 9 | 87,838 | 87 | 130,550 | 35 | 123 | 53 | 220.6 | 15.3 | under |
| `office`, desktop, my last row of it, 65d9352 | 64 | 9 | 87,854 | (one eye) | (one eye) | 39 | 124 | 70 | 412.0 | 43.4 | under |
| `office`, desktop, 0053f8b | 64 | 9 | 87,854 | (one eye) | (one eye) | 39 | 124 | 70 | 412.0 | 43.4 | under |
| `lobby`, quest, my last row of it, 65d9352 | 81 | 23 | 236,174 | 139 | 355,955 | 45 | 132 | 59 | 236.6 | 15.3 | under |
| `lobby`, quest, 0053f8b | 81 | 23 | 236,174 | 139 | 355,955 | 45 | 132 | 59 | 236.6 | 15.3 | under |
| `lobby`, desktop, my last row of it, 65d9352 | 97 | 23 | 508,192 | (one eye) | (one eye) | 49 | 137 | 76 | 428.1 | 43.4 | under |
| `lobby`, desktop, 0053f8b | 97 | 23 | 508,192 | (one eye) | (one eye) | 49 | 137 | 76 | 428.1 | 43.4 | under |
| `armour`, quest, my last row of it, 65d9352 | 86 | 21 | 226,406 | 151 | 343,536 | 48 | 132 | 59 | 237.0 | 15.3 | under |
| `armour`, quest, 0053f8b | 86 | 21 | 226,406 | 151 | 343,536 | 48 | 132 | 59 | 237.0 | 15.3 | under |
| `armour`, desktop, my last row of it, 65d9352 | 102 | 21 | 425,422 | (one eye) | (one eye) | 52 | 136 | 76 | 428.5 | 43.4 | under |
| `armour`, desktop, 0053f8b | 102 | 21 | 425,422 | (one eye) | (one eye) | 52 | 136 | 76 | 428.5 | 43.4 | under |
| `antiq`, quest, my last row of it, 65d9352 | 44 | 13 | 78,200 | 75 | 119,564 | 38 | 123 | 53 | 220.6 | 15.3 | under |
| `antiq`, quest, 0053f8b | 44 | 13 | 78,200 | 75 | 119,564 | 38 | 123 | 53 | 220.6 | 15.3 | under |
| `antiq`, desktop, my last row of it, 65d9352 | 60 | 13 | 78,216 | (one eye) | (one eye) | 42 | 124 | 70 | 412.1 | 43.4 | under |
| `antiq`, desktop, 0053f8b | 60 | 13 | 78,216 | (one eye) | (one eye) | 42 | 124 | 70 | 412.1 | 43.4 | under |
| `dock`, quest, my last row of it, 65d9352 | 36 | 10 | 54,918 | 62 | 84,586 | 37 | 122 | 53 | 220.5 | 15.3 | under |
| `dock`, quest, 0053f8b | 36 | 10 | 54,918 | 62 | 84,586 | 37 | 122 | 53 | 220.5 | 15.3 | under |
| `dock`, desktop, my last row of it, 65d9352 | 52 | 10 | 54,934 | (one eye) | (one eye) | 41 | 123 | 70 | 412.0 | 43.4 | under |
| `dock`, desktop, 0053f8b | 52 | 10 | 54,934 | (one eye) | (one eye) | 41 | 123 | 70 | 412.0 | 43.4 | under |
| `start`, quest, my last row of it, 65d9352 | 61 | 17 | 268,834 | 105 | 408,111 | 40 | 127 | 56 | 236.6 | 15.3 | under |
| `start`, quest, 0053f8b | 61 | 17 | 268,834 | 105 | 408,111 | 40 | 127 | 56 | 236.6 | 15.3 | under |
| `start`, desktop, my last row of it, 65d9352 | 77 | 17 | 744,852 | (one eye) | (one eye) | 44 | 135 | 73 | 428.0 | 43.4 | under |
| `start`, desktop, 0053f8b | 77 | 17 | 744,852 | (one eye) | (one eye) | 44 | 135 | 73 | 428.0 | 43.4 | under |

What differs from the earlier rows: nothing.

Start check (`npm run measure -- --start --size 640x360`) on 0053f8b: "PASS" on both settings, no error line, the same pictures; at ready and at dawn: Quest: programs 357 and 357, geometries 183 and 183, textures 65 and 65; desktop: programs 206 and 206, geometries 193 and 193, textures 82 and 82.

## The feed

`npm run feed` on 0053f8b: "FEED PASS".

| Camera | 0053f8b: mean of 255; share over 16 of 255, in 100 | 65d9352 (the feed of `rooms-b-41`) |
|---|---|---|
| 1, Lobby | 73.8; 99.4 | 73.8; 99.4 |
| 2, Great Hall | 34.2; 88.6 | 34.2; 88.6 |
| 3, Armour hall | 80.4; 96.5 | 80.4; 96.5 |
| 4, Sculpture court | 48.2; 95.2 | 48.2; 95.2 |
| 5, Antiquities | 44.3; 91.9 | 44.3; 91.9 |
| 6, Paintings | 55.8; 94.8 | 55.8; 94.8 |
| 7, Service corridor | 45.4; 95.5 | 45.4; 95.5 |
| 8, Storage | 79.4; 99.9 | 79.4; 99.9 |
| 9, Loading dock | 72.9; 99.4 | 72.9; 99.4 |

Against the feed of `rooms-b-41`: every camera the same.

## Lines of sight, triangles, stand-ins (the Lobby)

- The line measure (`out/work/lines.py`, my own tool) on the tip's `lobby.glb`: "SUM of lines that pass, lobby: 1809; of them more than 3 cm inside an outline: 1357". The whole text is the same as in `rooms-b-41`. Triangles: 523196 bytes {'lobby_case': 2, 'lobby_floor': 140, 'lobby_plaster': 4332, 'lobby_wood': 1560} sum 6034.
- `tools/standcheck.mjs`, the three stand-ins at the place I used before, Quest setting, flashlight off, on 0053f8b with the records folded in my clone only (4:46:49 AM MT):

| Stand-in (Lobby, Quest setting, flashlight off) | Stands at; metres from the eye | The figure, of 255 | Behind it | Mean difference | Share differing by 2 or more | by 6 or more | Against my run of `rooms-b-41` |
|---|---|---|---|---|---|---|---|
| statue | (34.5, 32.5); 5.39 | 5.56 | 12.22 | 6.67 | 0.953 | 0.689 | the same |
| lamplighter | (34.5, 32.5); 5.39 | 5.8 | 9.08 | 3.28 | 0.811 | 0.18 | the same |
| listener | (34.5, 32.5); 5.39 | 5.79 | 8.03 | 2.24 | 0.682 | 0.014 | the same |

What differs from my run of `rooms-b-41`: nothing.

## Hides

The Lobby has one hide, H21. Its piece, its outline and its opening are not touched. But while J10 is on, the tell-tale now stands 12 cm lower and the two caps stand in front of it, so if the fire panel is in the view from inside H21, that view changes. Whether it is in that view is UNKNOWN: I did not measure it. I name H21 so that the hand-play checker measures it again.

## The pictures

Four pictures, 1600 wide, JPG quality 88. All are the hand-play checker's own pictures of `npm run play -- --only buttons --who J10 --shots` (960 by 540, the game as a player gets it, fault J10 on, the eyes on the button "silence"), run by me: "before" on 3c9f1c6, "after" on the tip 0053f8b, the records folded in my clone only. Sheets 1 to 3 show the piece of 200 by 150 pixels about the panel four times as large; sheet 4 shows whole frames at 800 by 450. Only the label bars are drawn on. The pictures of the tip run are pixel for pixel those of the after run. I looked at each sheet at 480 wide, at full size part by part, and brightened four times. What is wrong in them, plainly, white marks first:

1. `rooms-b-42-1-dark-1m.jpg`: 1 m, flashlight OFF, before and after, desktop above Quest.
   - No pixel of 200 or more in all three colours in the pieces shown; the lightest thing is the game's own grey aiming dot. After, the dot sits on the cap of "silence" and covers the middle of its dark square, because the checker aims at the button.
   - Before: the red mark alone; where the two buttons are there is nothing to see. After: two dark squares in the red mark.
   - The squares read as two holes in a red strip. Nothing in the dark says that they are buttons, or which is "silence" and which is "reset": no rim, no shape, no word.
   - The mark is a dull red here: both of the checker's instants fall in the dim half of its blink (below). The bright half is in no picture.
   - The plate, the panel and the wall are one dark field; brightened four times nothing more of them shows, only the game's grain on the desktop setting. A lighter upright band stands at the left edge, with one small dark dot in it on the Quest setting; which part that is I did not find out: UNKNOWN.
   - In the whole frame the red mark is 41 pixels wide of 960 and a square about a fifth of that: from 1 m it is a small thing.
2. `rooms-b-42-2-lit-1m.jpg`: 1 m, flashlight ON, before and after, desktop above Quest.
   - No pixel of 200 or more in all three colours. A small pale fleck on the plate where the flashlight's spot is hottest, about 17.7 cm over the mark and 16.4 cm to the right of its middle after: its brightest pixel is 192, 172, 138 (desktop) and 199, 178, 145 (Quest) of 255 in red, green, blue; before the brightest pixel was 183, 161, 128 and 188, 167, 134. The plate is in the room's file, which does not change; the eyes stand 6.5 cm further north after, so the spot falls on another place of the plate. Brightened four times the upper part of the plate burns out to a pale blotch.
   - An upright hard edge in the lit plate, darker to its left and lighter to its right, runs down through the panel's middle. Before it ran below the mark between the two buttons; after it runs between the two caps, behind the mark. It is in before and after alike and in the room's file, which this bundle does not change. Which edge of the plate or of the baked light it is I did not find out: UNKNOWN.
   - After: each cap is a grey square on the red, with a darker rim below and to the left. The red strip is now partly behind grey caps of like brightness: this is the look that the checker's measure from the fault's own stand no longer makes out (below).
   - The plate's surface is smeared and blocky at this size.
3. `rooms-b-42-3-stand.jpg`: from the fault's own stand on the map (0.78 m from the eyes to the button), desktop setting, flashlight OFF above ON, before and after.
   - No pixel of 200 or more in all three colours.
   - Flashlight ON: the flashlight's disc falls below and to the right of the panel; only its upper edge reaches the buttons. After, the caps are dull grey-brown squares on the red, the left one darker than the right one. By the numbers of the checker's measure this is "not made out"; in the picture the squares differ from the red in colour and hardly in brightness.
   - Before, flashlight ON: the button "reset" is cut by the right edge of the piece shown (it is whole in the checker's picture).
   - Flashlight OFF, after: two dark squares in the red mark, as in sheet 1. The mark looks slanted because the eyes look down on it.
4. `rooms-b-42-4-whole.jpg`: whole frames after, desktop setting: 1 m flashlight OFF with the eyes on "silence" and on "reset"; 1 m flashlight ON; and the checker's picture with "silence" left out of the drawing.
   - A pale slanted bar at the right of every frame: 623 pixels of 200 or more in all three colours on the desktop setting and 3,999 on the Quest setting, flashlight off (before: 130 and 3,682; the eyes stand 6.5 cm further north after, so more of it is in view). STATED from the map and from my room file of the Security office, not measured by a line: the office lies west of the Lobby's bay, behind the wall the fire panel hangs on, and has its window onto the Lobby just north of the panel; under that window stands the office's desk with its lit panel (the room's part `glow`, the stand-in for the row of monitors). I take the bar to be that panel seen through the window: the "pale panel" of the open items, not chased, as ruled. It is no part of this request and does not change with it.
   - The panel is small in the whole frame; the two squares are a few pixels each. The game's line of words ("E, held: Hold silence, then reset") is the game's.
   - Flashlight ON: the disc is cut by the pier's edge, and its right half falls on what lies behind as a pale sickle; brightened four times it burns out.
   - Fourth frame: with "silence" left out the left square is gone and the red shows through. That is how the checker finds a button's own pixels.
   - No pixel of exactly 0 in any of the checker's pictures I counted (the eight of "silence", before and after, both settings).

## What I did not do, and what is UNKNOWN

- I played no night and no hand has pressed the two buttons where they now stand. Whether a real hand finds them, tells them apart at 7 cm, and presses the right one first is UNKNOWN.
- The VR builder's finger pushes a cap in by `travel` 15 mm (STATED from `src/xr/numbers.js`); my record has the button slide 3 mm (`to`). Which of the two the game uses for these buttons in VR, and whether a cap pushed in further than mine still stands before the mark, is UNKNOWN. I changed neither number.
- The bright half of the blink is in no picture (above).
- The row from the fault's own stand with the flashlight ON (above) is for the hand-play checker's own run.
- The view from inside H21 while J10 is on: UNKNOWN (above).
- Nothing says which button is "silence" and which "reset" (no word, no sign on the plate). It was so before; I add no tell-tale of my own (mail 316).
- In the pictures: the pale fleck on the lit plate over the mark; the upright hard edge through the panel's middle under the flashlight. Both are in the room's file as it was; not chased.
- Until the Lobby's record is folded the mark stays at its old height in the game: the bundle alone moves the two buttons and not the mark.
- Calls on a real Quest 3: UNKNOWN.
- Not chased, as ruled: the pale panel, the keys, the lens, the clips; H17 at 6 m; the pale pixel of `rooms-b-36`; the white pixel on the dock beacon's bracket; the hoist button lighter than its station in the dark; camera 5 darker; the blocky picture of camera 9; the white streak beside the keypad of the Armour hall; of `rooms-b-40`: the pale strip on the open case leaf in the dark, the pane that lightens the flashlight's burnt spot, the shut door and the key not seen in the dark, the tap handle end on, no water, the pale dot in H23's mirror; of `rooms-b-41`: the four hiding spots without a built edge (ruled no fault in the rough pass, your mail 388).

