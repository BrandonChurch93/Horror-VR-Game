# play-73 to the lead, 7:26 PM MT, Dec 15 (court finisher, the Play settings builder): the fold of R383, the Workshop, with rooms-c-37 inside

Clock read with `TZ=America/Boise date` as this file was written: 7:26 PM MT, Dec 15.

## The mail's text

HIGH, 7:26 PM MT, Dec 15, court finisher. play-73: the fold of R383 (Workshop), one bundle that stands on play-72 and holds rooms-c-37.

Sent: play-73.bundle, 3,516,161 bytes, sha256 f5378036a92a4fc3367fce08921b06fa6f210394f58e30adc72dc37c37dc7585, `origin/build..team/play` with build at a0c656d. Tip 353f09f. It holds play-71 and play-72 too.

The fold: `data/rooms.json`, the entry `workshop` alone. Mail 225: `--props 1` for every room and `--loose 1` on the merge: the 34 models and data/props.json hold byte for byte.

Checks, MEASURED on the tip 353f09f, last lines:
- rooms check: "data/rooms.json is up to date", exit 0; no room differs.
- determinism: "DETERMINISM PASS", the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the same as before.
- smoke: "SMOKE PASS".
- probe, Quest: 185 of 200 calls, 496,845 triangles, 365 programs; with the two new parts named: the same.
- gate: "FAIL branch on team/play", that line only.
- own things: "OWN THINGS PASS".
- parts J3: "PARTS PASS: 16 of 16 checks" on both settings.
- rows by room: 46, all "under". Changed: corridor 144 to 150 on the Quest setting, 98 to 102 on desktop. court-west 192 of 200, not climbed.

No unit of their own for the two parts: 150 is far from 195.

Next: the tries of 459-1 with H22-6m beside H14-6m, running now.

REQUEST: none. Nothing needs a ruling.

Attached: play-73.bundle, sent-play-73.md.

## What the bundle holds
`git bundle create out/work/p73/send/play-73.bundle origin/build..team/play`, origin/build at a0c656d (fetched again 7:19 PM MT: not moved); `git bundle verify`: okay. Every one of its 22 commits carries the trailer once (counted).

| commit | what |
|---|---|
| 944ebce | merge of rooms-c-37, tip 6e89ccb (the bundle of your mail 492: 1,711,139 bytes, sha256 6fe25c1b…, verified here), on play-72's tip 6675610: its 8 files and no other (data/props.json, data/rooms/workshop.json, pipeline/blender/rooms/workshop.py, public/props/climate_dial.glb, public/props/climate_reset.glb, public/rooms/workshop.glb, workshop_air.exr, workshop_light.exr) |
| 353f09f | the fold: `data/rooms.json`, 50 lines in, 8 out; 38,408 to 38,959 bytes |

Under them, not on build yet: play-71 and play-72 (my mails of 5:40 and 6:58 PM MT).

## The fold
- Before it, on the merge: `node pipeline/rooms.mjs --check`: "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs", exit 1. After `node pipeline/rooms.mjs`: "data/rooms.json is up to date", exit 0.
- The entry `workshop` alone differs from play-72 (compared entry by entry): the bytes and hashes of its three files and `own_things`, the line of J3 (tell at 40.2, 1.37, 0.32; face 0, 1; move: `climate_reset`, a slide along z from 0 to -0.01, share 3; `climate_dial`, a turn about z from -90 to 0, share 2).
- The files as the record names them, read on the tip: workshop.glb 168,636 bytes (sha256 6dbf544c5ac81090…), workshop_light.exr 865,785 (1474fb5689bc47a8…), workshop_air.exr 16,160 (445faee2265145dd…): the numbers room builder C gives.
- `src/world/visible.json` is the same after `node pipeline/visible.mjs` (27 units of 32, as before).
- Mail 273: every record that is on build or in this bundle is folded; the rooms check ends with exit 0 and no room differs.
- Mail 225 (the bundle touches data/props.json): on the merge 944ebce with the fold in the tree, `blender --background --factory-startup --python pipeline/blender/room.py -- --room <room> --props 1` for each of the 14 rooms and `-- --loose 1`, 6:59 PM MT, every run exit 0, 34 models written (the 32 of play-71 and the two new ones: climate_reset.glb 2,948 bytes fc276fbbc5c89b9f, climate_dial.glb 3,916 bytes 89f45ab7d28b194f, room builder C's numbers). After it git names no changed file under public/props and data/props.json is unchanged: the bytes hold.
- R220: room.py is not changed; the court was not built.
- Built files in this piece of mine: none (room builder C's five: 1,057,445 bytes together).

## The checks (side tree, on the tip 353f09f; 6:59 to 7:25 PM MT; logs out/work/p73/c1/)
| check | when (MT) | last line |
|---|---|---|
| `node pipeline/rooms.mjs --check` | 6:59:40 PM | "data/rooms.json is up to date", exit 0 |
| `npm run determinism -- --samples 2` | 6:59:40 to 7:00:35 PM | "DETERMINISM PASS"; frames 0, 45, 123, 240, 359: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five as play-72) |
| `npm run smoke` | 7:00:35 to 7:02:35 PM | "SMOKE PASS" |
| `node tools/measure.mjs --probe --tier quest` | 7:02:35 to 7:07:00 PM | "PASS"; "BUDGET  a frame for two eyes: triangles 496,845 of 1,300,000 under   draw calls 185 of 200 under"; programs 365 365 365 |
| `npm run gate` | 7:19 PM, main tree on team/play, 353f09f | "FAIL  branch  on team/play", "GATE FAILED (1)": that line only |
| `npm run ownthings` | 7:07:01 PM | "OWN THINGS PASS" |
| `npm run parts -- --fault J3 --tier quest` | 7:07:01 to 7:08:06 PM | "PARTS PASS: 16 of 16 checks, seed 10, fault J3, the page's own record, 1.1 min." |
| `npm run parts -- --fault J3 --tier desktop` | 7:08:06 to 7:09:47 PM | "PARTS PASS: 16 of 16 checks, seed 10, fault J3, the page's own record, 1.7 min." |
| the probe with 24 loose things of the night named (the 22 of play-71 and `climate_reset@J3=1,climate_dial@J3=1`) | 7:09:47 to 7:14:14 PM | "PASS"; 185 of 200 calls, 496,845 triangles, programs 365 365 365 |
| `node tools/measure.mjs` (rows by room) | 7:14:14 to 7:25:18 PM | 46 rows, every one "under" |

- Not run: `tools/xrfix.mjs --only J3` (the VR builder's; your mail 492 says the fold need not pass that line). No number of mine on it.

## The two new loose things of the night (your standing word of 2:28 AM)
- The probe on the Quest setting with them named: 185 of 200 calls, 496,845 triangles, 365 programs: the same as without them. The probe's largest frame is unchanged.
- The rows: the measure point `corridor` draws them: 82 to 86 calls an eye and 20 to 22 in the shadow map, so 144 to 150 for two eyes on the Quest setting; 98 to 102 on desktop. Room builder C gives the same. The Workshop's own point does not show the panel (83 as before; its triangles rise by 20, the control box in the room's metal).
- A unit of their own in the table of what can be seen: not added. Bits are free (27 of 32 used), but the count does not ask for it: 150 of 200 at the dearest place that shows them, and no place nears 195. One thing would stand against it too (READ in src/world/visible.js, not tried): a body keeps a place's unit only while it is not turned, and the dial is turned a quarter while the fault is on. Say if you want the unit all the same.

## Rows by room on 353f09f, beside play-72 (f710ac8)
- Calls changed in the two corridor rows only (above). Triangles: corridor +144 an eye, staff, storage and workshop +20 an eye. Every row: two geometries more (my reading: the two parts' shapes, loaded with the night's things).
- court-west: 192 of 200 on the Quest setting, as before. antiq 84, staff 74, workshop 83, plant 85, office 87, dock 59, storage 95.

Rows by room on 353f09f (MEASURED); beside them the rows on f710ac8 (play-72, before the fold of the Workshop).

| setting | place | calls, one eye | shadow calls | frame calls (two eyes on Quest) | frame triangles | programs | budget word | on f710ac8: calls, frame calls | change of frame calls |
|---|---|---|---|---|---|---|---|---|---|
| quest | start | 61 | 17 | 105 | 408187 | 40 | under | 61, 105 | 0 |
| quest | court-arch | 70 | 20 | 120 | 476229 | 44 | under | 70, 120 | 0 |
| quest | court-nw | 94 | 26 | 162 | 508697 | 48 | under | 94, 162 | 0 |
| quest | court-se | 75 | 19 | 131 | 477125 | 45 | under | 75, 131 | 0 |
| quest | court-west | 110 | 28 | 192 | 531893 | 49 | under | 110, 192 | 0 |
| quest | hall-arch | 53 | 13 | 93 | 180642 | 39 | under | 53, 93 | 0 |
| quest | hall-corner | 61 | 15 | 107 | 194510 | 41 | under | 61, 107 | 0 |
| quest | corridor | 86 | 22 | 150 | 175160 | 43 | under | 82, 144 | 6 |
| quest | dock | 34 | 9 | 59 | 78772 | 37 | under | 34, 59 | 0 |
| quest | armour | 84 | 20 | 148 | 310290 | 48 | under | 84, 148 | 0 |
| quest | antiq | 49 | 14 | 84 | 125140 | 39 | under | 49, 84 | 0 |
| quest | rest | 56 | 9 | 103 | 176860 | 40 | under | 56, 103 | 0 |
| quest | paintings | 76 | 13 | 139 | 233202 | 44 | under | 76, 139 | 0 |
| quest | staff | 43 | 12 | 74 | 108734 | 36 | under | 43, 74 | 0 |
| quest | office | 48 | 9 | 87 | 132246 | 35 | under | 48, 87 | 0 |
| quest | storage | 56 | 17 | 95 | 121222 | 41 | under | 56, 95 | 0 |
| quest | workshop | 48 | 13 | 83 | 110704 | 39 | under | 48, 83 | 0 |
| quest | lobby | 81 | 22 | 140 | 360345 | 47 | under | 81, 140 | 0 |
| quest | plant | 49 | 13 | 85 | 105210 | 41 | under | 49, 85 | 0 |
| quest | hall-air | 72 | 17 | 127 | 331498 | 44 | under | 72, 127 | 0 |
| quest | line-galleries | 82 | 16 | 148 | 314138 | 51 | under | 82, 148 | 0 |
| quest | line-court | 81 | 16 | 146 | 302006 | 46 | under | 81, 146 | 0 |
| quest | line-north | 63 | 14 | 112 | 179756 | 40 | under | 63, 112 | 0 |
| desktop | start | 77 | 17 | 77 | 744890 | 44 | under | 77, 77 | 0 |
| desktop | court-arch | 86 | 20 | 86 | 833420 | 48 | under | 86, 86 | 0 |
| desktop | court-nw | 110 | 26 | 110 | 852006 | 52 | under | 110, 110 | 0 |
| desktop | court-se | 91 | 19 | 91 | 829486 | 49 | under | 91, 91 | 0 |
| desktop | court-west | 126 | 28 | 126 | 867396 | 53 | under | 126, 126 | 0 |
| desktop | hall-arch | 69 | 13 | 69 | 176110 | 43 | under | 69, 69 | 0 |
| desktop | hall-corner | 77 | 15 | 77 | 190950 | 45 | under | 77, 77 | 0 |
| desktop | corridor | 102 | 22 | 102 | 114238 | 47 | under | 98, 98 | 4 |
| desktop | dock | 50 | 9 | 50 | 51058 | 41 | under | 50, 50 | 0 |
| desktop | armour | 100 | 20 | 100 | 340258 | 52 | under | 100, 100 | 0 |
| desktop | antiq | 65 | 14 | 65 | 81930 | 43 | under | 65, 65 | 0 |
| desktop | rest | 72 | 9 | 72 | 237034 | 44 | under | 72, 72 | 0 |
| desktop | paintings | 92 | 13 | 92 | 216740 | 48 | under | 92, 92 | 0 |
| desktop | staff | 59 | 12 | 59 | 71102 | 40 | under | 59, 59 | 0 |
| desktop | office | 64 | 9 | 64 | 88702 | 39 | under | 64, 64 | 0 |
| desktop | storage | 72 | 17 | 72 | 79204 | 45 | under | 72, 72 | 0 |
| desktop | workshop | 64 | 13 | 64 | 72332 | 43 | under | 64, 64 | 0 |
| desktop | lobby | 97 | 22 | 97 | 511246 | 51 | under | 97, 97 | 0 |
| desktop | plant | 65 | 13 | 65 | 68408 | 45 | under | 65, 65 | 0 |
| desktop | hall-air | 88 | 17 | 88 | 474144 | 48 | under | 88, 88 | 0 |
| desktop | line-galleries | 98 | 16 | 98 | 463941 | 55 | under | 98, 98 | 0 |
| desktop | line-court | 97 | 16 | 97 | 388578 | 50 | under | 97, 97 | 0 |
| desktop | line-north | 79 | 14 | 79 | 175672 | 44 | under | 79, 79 | 0 |

Most on quest: court-west, 192 frame calls (budget word of the row: under).
Most on desktop: court-west, 126 frame calls (budget word of the row: under).
Rows: 46. Rows whose frame calls changed: quest corridor 144 to 150; desktop corridor 98 to 102. Rows not "under": none.

## Mail 407 (switch 14, the Security office)
The Security office's files and record are untouched by this bundle; not measured again.

## Where 459-1 and 495-1 stand
- The three tries are built since 6:34 PM MT. From 7:25 PM MT each is looked at with the hand-play checker's own check, as it stands in check-143 (side tree on its tip 331f0e0, the game of build a0c656d; no file of src/core or src/world differs from the tree my "before" numbers were measured on): the Statue 6 m from the crate H14 (the rule's place) and 6 m from the locker H22 (the checker's place, 32 degrees left), both settings, first on the court as it is, then with each try; then the court's fixed views. They run as looks at given places (`--at`), the Statue alone, which is quick; the whole rows of the court are run for the try that is kept.
- No number of a try is in hand yet.

## Open under my name
Unchanged from play-72's list.
