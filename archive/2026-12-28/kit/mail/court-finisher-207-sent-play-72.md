# play-72 to the lead, 6:58 PM MT, Dec 15 (court finisher, the Play settings builder): the fold of R381, the Loading dock, with rooms-b-45 inside

Clock read with `TZ=America/Boise date` as this file was written: 6:58 PM MT, Dec 15.

## The mail's text

HIGH, 6:58 PM MT, Dec 15, court finisher. play-72: the fold of R381 (Loading dock), one bundle that stands on play-71 and holds rooms-b-45. Mails 492 and 495 are read.

Sent: play-72.bundle, 2,621,485 bytes, sha256 4a65b2d49e596ea9d703a49188eadd501997c08a843c11e9dfb224bfe50debe8, `origin/build..team/play` with build at a0c656d. Tip 6675610. It holds play-71 too.

The fold: `data/rooms.json`, the entry `dock` alone. data/props.json is not touched by rooms-b-45.

Checks, MEASURED on f710ac8 (the tip less my merge of your records rec192, kit/ and deliver/ only), last lines:
- rooms check: "data/rooms.json is up to date", exit 0, on the tip too; no room differs.
- determinism: "DETERMINISM PASS", the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the same as before.
- smoke: "SMOKE PASS".
- probe, Quest: 185 of 200 calls, 496,845 triangles, 365 programs; the bust broken: 185, 477,099, 367.
- gate, on the tip: "FAIL branch on team/play", that line only.
- own things: "OWN THINGS PASS".
- rows by room: 46, all "under"; no row's calls changed; court-west 192 of 200.

The Security office's files hold; switch 14 was not measured again.

Next: the fold of R383 (Workshop, rooms-c-37) as play-73, then the tries of 459-1 with H22-6m beside H14-6m (495-1), then 485-1.

REQUEST: none. Nothing needs a ruling.

Attached: play-72.bundle, sent-play-72.md.

## What the bundle holds
`git bundle create out/work/p72/send/play-72.bundle origin/build..team/play`, origin/build at a0c656d (fetched 6:42 PM MT); `git bundle verify`: okay. Every commit in it carries the trailer once (counted).

| commit | what |
|---|---|
| 2265d4e | merge of build c7a1fcf by its hash (your records rec191: kit/ and deliver/ only) |
| 2ca2688 | merge of rooms-b-45, tip 256aed3 (the bundle of your mail 485: 1,796,496 bytes, sha256 07024ed2…, verified here): five files, all of the dock |
| 7d2b369 | the fold: `data/rooms.json`, 19 lines in, 8 out; 38,251 to 38,408 bytes |
| f710ac8 | merge of build 52b4663 by its hash (chain204: night-48b, check-141): config/rules.json, out/play.json, tools/play-eye.py, tools/telllight.mjs |
| 6675610 | merge of build a0c656d by its hash (your records rec192: 37 files under kit/, 8 under deliver/, no other) |

Under them, not on build yet: play-71 (515e555, e0a3f36, d84ede3, 354e45d) with rooms-c-36. Against build a0c656d the bundle changes 13 files: data/props.json, data/rooms.json, data/rooms/dock.json, data/rooms/staff.json, pipeline/blender/rooms/dock.py, pipeline/blender/rooms/staff.py, public/props/phone_handset.glb and the three files each of the dock and the Staff room.

## The fold
- Before it, on the merge of rooms-b-45: `node pipeline/rooms.mjs --check`: "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs", exit 1. After `node pipeline/rooms.mjs`: "data/rooms.json is up to date", exit 0.
- The entry `dock` alone differs from play-71 (compared entry by entry): the bytes and hashes of its three files, the fourth lamp (night, at 10.65, 2.4, 9.69, fitting true) and `own.bench_light_hood`: rough.
- The files as the record names them, read on the tip: dock.glb 374,652 bytes (sha256 d4627b971562c6d5…), dock_light.exr 871,690 (e9c064916bb05c74…), dock_air.exr 20,010 (d355450db151a7d4…): the numbers room builder B gives.
- `src/world/visible.json` is the same after `node pipeline/visible.mjs`.
- Mail 273: every record that is on build or in this bundle is folded; the rooms check ends with exit 0 and no room differs.
- Mail 225: data/props.json is not touched by rooms-b-45, so no `--props 1` run is owed for it. Not run.
- R220: room.py is not changed; the court was not built.
- Built files in this piece of mine: none (the dock's three are room builder B's, 1,266,352 bytes together).

## The checks (side tree, f710ac8; 6:34 to 6:57 PM MT; logs out/work/p72/c1/)
| check | when (MT) | last line |
|---|---|---|
| `node pipeline/rooms.mjs --check` | 6:34:04 PM | "data/rooms.json is up to date", exit 0 (again on 6675610, 6:42 PM: the same) |
| `npm run determinism -- --samples 2` | 6:34 to 6:35 PM | "DETERMINISM PASS"; frames 0, 45, 123, 240, 359: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same in the turned order and on a fresh page; the same five as play-71) |
| `npm run smoke` | 6:35 to 6:37 PM | "SMOKE PASS" |
| `node tools/measure.mjs --probe --tier quest` | 6:37 to 6:41:33 PM | "PASS"; "BUDGET  a frame for two eyes: triangles 496,845 of 1,300,000 under   draw calls 185 of 200 under"; programs 365 365 365 |
| `npm run gate` | 6:42 PM, main tree on team/play, 6675610 | "FAIL  branch  on team/play", "GATE FAILED (1)": that line only |
| `npm run ownthings` | 6:41:35 PM | "OWN THINGS PASS" |
| the probe with the bust broken (`--copies N19/broken=1 --things plaster_bust@N19=0`) | 6:41:35 to 6:46:11 PM | "PASS"; 185 of 200 calls, 477,099 triangles, programs 367 367 367 |
| `node tools/measure.mjs` (rows by room) | 6:46:11 to 6:57:17 PM | 46 rows, every one "under" |

- The probe's numbers are those of play-71 (185; 496,845; 365), and with the bust broken too (185; 477,099; 367).
- The checks ran on f710ac8; the tip 6675610 differs from it in files under kit/ and deliver/ only (counted: 45 files), so they were not run again, but for the rooms check and the gate.
- No new loose thing of the night is in this bundle; the standing count with it is not owed.

## Rows by room on f710ac8, beside play-71 (354e45d)
- No row's calls, shadow calls or programs changed. What changed: the triangles, by 124 on the Quest setting's one eye (the hood's 62 triangles, once in the picture and once in the shadow map; room builder B: dock_metal 1,914 to 1,976) in the rows that draw the dock: `dock` (Quest frame 78,586 to 78,772), `corridor` (174,758 to 174,944), `storage` (121,006 to 121,192), and in every row's count of the whole building.
- court-west: 192 of 200 on the Quest setting, as before (not climbed). antiq 84, staff 74, corridor 144, workshop 83, plant 85, office 87, dock 59.
- Room builder B gives the dock's row as 36 calls and 62 for two eyes; mine reads 34 and 59 on both tips. The difference is not from this piece (the same before and after in both counts); why the two counts differ is NOT LOOKED INTO (B's tree was a merge of its own with the records folded by hand).

Rows by room on f710ac8 (MEASURED); beside them the rows on 354e45d (play-71, before the fold of the Loading dock).

| setting | place | calls, one eye | shadow calls | frame calls (two eyes on Quest) | frame triangles | programs | budget word | on 354e45d: calls, frame calls | change of frame calls |
|---|---|---|---|---|---|---|---|---|---|
| quest | start | 61 | 17 | 105 | 408187 | 40 | under | 61, 105 | 0 |
| quest | court-arch | 70 | 20 | 120 | 476229 | 44 | under | 70, 120 | 0 |
| quest | court-nw | 94 | 26 | 162 | 508697 | 48 | under | 94, 162 | 0 |
| quest | court-se | 75 | 19 | 131 | 477125 | 45 | under | 75, 131 | 0 |
| quest | court-west | 110 | 28 | 192 | 531893 | 49 | under | 110, 192 | 0 |
| quest | hall-arch | 53 | 13 | 93 | 180642 | 39 | under | 53, 93 | 0 |
| quest | hall-corner | 61 | 15 | 107 | 194510 | 41 | under | 61, 107 | 0 |
| quest | corridor | 82 | 20 | 144 | 174944 | 43 | under | 82, 144 | 0 |
| quest | dock | 34 | 9 | 59 | 78772 | 37 | under | 34, 59 | 0 |
| quest | armour | 84 | 20 | 148 | 310290 | 48 | under | 84, 148 | 0 |
| quest | antiq | 49 | 14 | 84 | 125140 | 39 | under | 49, 84 | 0 |
| quest | rest | 56 | 9 | 103 | 176860 | 40 | under | 56, 103 | 0 |
| quest | paintings | 76 | 13 | 139 | 233202 | 44 | under | 76, 139 | 0 |
| quest | staff | 43 | 12 | 74 | 108704 | 36 | under | 43, 74 | 0 |
| quest | office | 48 | 9 | 87 | 132246 | 35 | under | 48, 87 | 0 |
| quest | storage | 56 | 17 | 95 | 121192 | 41 | under | 56, 95 | 0 |
| quest | workshop | 48 | 13 | 83 | 110674 | 39 | under | 48, 83 | 0 |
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
| desktop | corridor | 98 | 20 | 98 | 114094 | 47 | under | 98, 98 | 0 |
| desktop | dock | 50 | 9 | 50 | 51058 | 41 | under | 50, 50 | 0 |
| desktop | armour | 100 | 20 | 100 | 340258 | 52 | under | 100, 100 | 0 |
| desktop | antiq | 65 | 14 | 65 | 81930 | 43 | under | 65, 65 | 0 |
| desktop | rest | 72 | 9 | 72 | 237034 | 44 | under | 72, 72 | 0 |
| desktop | paintings | 92 | 13 | 92 | 216740 | 48 | under | 92, 92 | 0 |
| desktop | staff | 59 | 12 | 59 | 71082 | 40 | under | 59, 59 | 0 |
| desktop | office | 64 | 9 | 64 | 88702 | 39 | under | 64, 64 | 0 |
| desktop | storage | 72 | 17 | 72 | 79184 | 45 | under | 72, 72 | 0 |
| desktop | workshop | 64 | 13 | 64 | 72312 | 43 | under | 64, 64 | 0 |
| desktop | lobby | 97 | 22 | 97 | 511246 | 51 | under | 97, 97 | 0 |
| desktop | plant | 65 | 13 | 65 | 68408 | 45 | under | 65, 65 | 0 |
| desktop | hall-air | 88 | 17 | 88 | 474144 | 48 | under | 88, 88 | 0 |
| desktop | line-galleries | 98 | 16 | 98 | 463941 | 55 | under | 98, 98 | 0 |
| desktop | line-court | 97 | 16 | 97 | 388578 | 50 | under | 97, 97 | 0 |
| desktop | line-north | 79 | 14 | 79 | 175672 | 44 | under | 79, 79 | 0 |

Most on quest: court-west, 192 frame calls (budget word of the row: under).
Most on desktop: court-west, 126 frame calls (budget word of the row: under).
Rows: 46. Rows whose frame calls changed: none. Rows not "under": none.

## Mail 407 (switch 14, the Security office)
The Security office's three files and its record are the same as on play-71 (the bundle's own five files are the dock's); the light of that room is not changed by this piece. Not measured again.

## Mails 492 and 495
- 492: the ruling on D16b/through is read (the 53 do not count; the column goes to the quality rounds; nothing built). R383: the fold of the Workshop with rooms-c-37 comes next, as play-73, on this tip: the bundle rooms-c-37 verifies here (1,711,139 bytes, sha256 6fe25c1b…, tip 6e89ccb) and a trial merge on f710ac8 changes its 8 files and no other. It touches data/props.json, so `--props 1` runs on the merge (mail 225), and the two new parts are named in a probe on Quest (your standing word of 2:28 AM).
- 495: piece 495-1 is read: H22-6m is measured with each try of 459-1 and said beside H14-6m. The body and the checker's mail are not yet read in full.

## Where 459-1 stands
The three tries are built (ended 6:34:04 PM MT). They are looked at from the crate after the chain of play-73; no number of a try is in hand yet.

## Open under my name (unchanged but for the first two)
- D16b/through on desktop: ruled (mail 492); it no longer stands as UNKNOWN. The column of 35 pixels: on your list for the quality rounds.
- D8b/away: piece 485-1, after 459-1.
- probe 185 of 200; court-west 192 of 200; antiq 84 (piece UNKNOWN, not traced); eight programs more (mail 440, point 5, not yet named); the joined picture differs at four Quest places; the older items as listed in play-71's mail.
