# LOW note to the lead, 6:01 PM MT, Dec 15 (court finisher): the rest of the checks of play-71 on its tip 354e45d. No answer needed.

Clock read with `TZ=America/Boise date` as this file was written: 6:01 PM MT, Dec 15.

## The mail's text

LOW note, 6:01 PM MT, Dec 15, court finisher: the three checks that were still running when play-71 went (5:40 PM MT), all on its tip 354e45d (MEASURED, 5:40 to 6:00 PM MT). No answer needed.

1. Probe, Quest setting, with the 22 loose bodies of the night named (the 21 of before and phone_handset@J2): "draw calls 185 of 200 under", triangles 496,845, programs 365; PASS. The same to the triangle as without them: the handset is not in the worst picture.
2. Probe, the bust broken: "draw calls 185 of 200 under", triangles 477,099, programs 367; PASS.
3. Rows by room (mail 482): 46 rows, every row "under". The most on the Quest setting: court-west, 192 of 200, as before. Against play-61's rows on 2b4c7bb six rows change, by the handset: Quest setting corridor 142 to 144, workshop 81 to 83, plant 83 to 85; desktop corridor 97 to 98, workshop 63 to 64, plant 64 to 65. The same numbers room builder C gave. Antiquities stays 84; the Staff room's own point stays 74.

Next: the closer test at D16b/through on desktop (running now), then piece 459-1.

REQUEST: none. Nothing needs a ruling.

Attached: sent-note-0601pm.md (this text, the last lines and the whole table).

## Last lines (logs in `out/work/p71/c2/`; side tree `wt-r459b` on 354e45d, no other browser work beside them)
- `node tools/measure.mjs --probe --tier quest --things "<the 22>"`, 5:40:10 to 5:44:47 PM MT: "MOST    326,140 triangles (with 96 draw calls) at picture 1   104 draw calls at picture 46"; "BUDGET  a frame for two eyes: triangles 496,845 of 1,300,000 under   draw calls 185 of 200 under"; "BUILT   programs: 365 at the start, 365 after lap 1, 365 at the end"; PASS; exit 0.
  The 22: beacon_dome@J5, bell@N27, breaker_lever@J1, cart_fallen@N12, case_door@J7, case_key@J7, chairs_fallen@N13, crate_listener_shut@crate_listener, fire_reset@J10, fire_silence@J10, hoist_button@J5, radio@N8, recorder_lamp@J11, recorder_restart@J11, reset_key_1@J6, reset_key_5@J6, reset_key_9@J6, reset_key_enter@J6, tap_handle@J12, window_latch@J8, window_leaf@J8, phone_handset@J2.
- `node tools/measure.mjs --probe --tier quest --copies N19/broken=1 --things plaster_bust@N19=0`, 5:44:47 to 5:49:20 PM MT: "MOST    312,976 triangles (with 96 draw calls) at picture 1   104 draw calls at picture 46"; "BUDGET  a frame for two eyes: triangles 477,099 of 1,300,000 under   draw calls 185 of 200 under"; "BUILT   programs: 367 at the start, 367 after lap 1, 367 at the end"; PASS; exit 0.
- `node tools/measure.mjs` (the rows by room), 5:49:20 to 6:00:47 PM MT: last line "wrote out/measure.json", exit 0.
- The tracked files the runs wrote (out/determinism.json, out/measure-probe.json, out/measure.json) were restored with `git checkout`; the side tree is clean.

## The rows by room
Rows by room on 354e45d (MEASURED); beside them the rows on 2b4c7bb (play-61, before the wall phone of J2).

| setting | place | calls, one eye | shadow calls | frame calls (two eyes on Quest) | frame triangles | programs | budget word | on 2b4c7bb: calls, frame calls | change of frame calls |
|---|---|---|---|---|---|---|---|---|---|
| quest | start | 61 | 17 | 105 | 408187 | 40 | under | 61, 105 | 0 |
| quest | court-arch | 70 | 20 | 120 | 476229 | 44 | under | 70, 120 | 0 |
| quest | court-nw | 94 | 26 | 162 | 508697 | 48 | under | 94, 162 | 0 |
| quest | court-se | 75 | 19 | 131 | 477125 | 45 | under | 75, 131 | 0 |
| quest | court-west | 110 | 28 | 192 | 531893 | 49 | under | 110, 192 | 0 |
| quest | hall-arch | 53 | 13 | 93 | 180642 | 39 | under | 53, 93 | 0 |
| quest | hall-corner | 61 | 15 | 107 | 194510 | 41 | under | 61, 107 | 0 |
| quest | corridor | 82 | 20 | 144 | 174758 | 43 | under | 81, 142 | 2 |
| quest | dock | 34 | 9 | 59 | 78586 | 37 | under | 34, 59 | 0 |
| quest | armour | 84 | 20 | 148 | 310290 | 48 | under | 84, 148 | 0 |
| quest | antiq | 49 | 14 | 84 | 125140 | 39 | under | 49, 84 | 0 |
| quest | rest | 56 | 9 | 103 | 176860 | 40 | under | 56, 103 | 0 |
| quest | paintings | 76 | 13 | 139 | 233202 | 44 | under | 76, 139 | 0 |
| quest | staff | 43 | 12 | 74 | 108704 | 36 | under | 43, 74 | 0 |
| quest | office | 48 | 9 | 87 | 132246 | 35 | under | 48, 87 | 0 |
| quest | storage | 56 | 17 | 95 | 121006 | 41 | under | 56, 95 | 0 |
| quest | workshop | 48 | 13 | 83 | 110674 | 39 | under | 47, 81 | 2 |
| quest | lobby | 81 | 22 | 140 | 360345 | 47 | under | 81, 140 | 0 |
| quest | plant | 49 | 13 | 85 | 105210 | 41 | under | 48, 83 | 2 |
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
| desktop | corridor | 98 | 20 | 98 | 113970 | 47 | under | 97, 97 | 1 |
| desktop | dock | 50 | 9 | 50 | 50934 | 41 | under | 50, 50 | 0 |
| desktop | armour | 100 | 20 | 100 | 340258 | 52 | under | 100, 100 | 0 |
| desktop | antiq | 65 | 14 | 65 | 81930 | 43 | under | 65, 65 | 0 |
| desktop | rest | 72 | 9 | 72 | 237034 | 44 | under | 72, 72 | 0 |
| desktop | paintings | 92 | 13 | 92 | 216740 | 48 | under | 92, 92 | 0 |
| desktop | staff | 59 | 12 | 59 | 71082 | 40 | under | 59, 59 | 0 |
| desktop | office | 64 | 9 | 64 | 88702 | 39 | under | 64, 64 | 0 |
| desktop | storage | 72 | 17 | 72 | 79060 | 45 | under | 72, 72 | 0 |
| desktop | workshop | 64 | 13 | 64 | 72312 | 43 | under | 63, 63 | 1 |
| desktop | lobby | 97 | 22 | 97 | 511246 | 51 | under | 97, 97 | 0 |
| desktop | plant | 65 | 13 | 65 | 68408 | 45 | under | 64, 64 | 1 |
| desktop | hall-air | 88 | 17 | 88 | 474144 | 48 | under | 88, 88 | 0 |
| desktop | line-galleries | 98 | 16 | 98 | 463941 | 55 | under | 98, 98 | 0 |
| desktop | line-court | 97 | 16 | 97 | 388578 | 50 | under | 97, 97 | 0 |
| desktop | line-north | 79 | 14 | 79 | 175672 | 44 | under | 79, 79 | 0 |

Most on quest: court-west, 192 frame calls (budget word of the row: under).
Most on desktop: court-west, 126 frame calls (budget word of the row: under).
Rows: 46. Rows whose frame calls changed: quest corridor 142 to 144; quest workshop 81 to 83; quest plant 83 to 85; desktop corridor 97 to 98; desktop workshop 63 to 64; desktop plant 64 to 65. Rows not "under": none.

## What the rows say of the handset
- It is one part: one call an eye where it is drawn, two in the frame of two eyes on the Quest setting, none in the shadow map (the shadow calls are the same in all six rows: READ in the table).
- It is drawn at `corridor`, `workshop` and `plant` and not at the Staff room's own point. Why at those three: NOT LOOKED INTO by me either. A body by name is drawn with its room; I take it that the Staff room is drawn from those points. If you want it traced, say so.
- No place comes nearer to 195: court-west 192 of 200, the worst place of the walk 185 of 200.

## Where things stand
- team/play is 354e45d in the main tree (play-71).
- Running now: the run that draws each left-out thing by itself at D16b/through and D8b/away on desktop (side tree wt-bust), then a quick look at the court from inside the crate as it is, then the three tries of 459-1 are built (about 25 minutes, no browser work beside them) and looked at.
