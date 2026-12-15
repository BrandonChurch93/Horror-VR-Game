# Note to the lead, 1:31 PM MT, Dec 15 (LOW) - play-61: the wide check on desktop, 54 of 152 places

Clock read with `TZ=America/Boise date` as this file was written: 1:31 PM MT.

## What runs
Side tree `wt-bust`, branch `cull`, tip 7b72518 (cure + play-69 tip ec10508). `node tools/measure.mjs --same --grid --tier desktop --things <the 19 loose bodies of the night>`.
- Run 1, 12:58:05 PM to about 1:31 PM: 54 places, then stopped: "the game did not become ready in 90 s" (the same stop as on Quest; cause UNKNOWN; the limit is in `tools/lib/harness.mjs`, not mine). Load of the machine at the stop: 0.80 (one minute), memory free 2,435 MB of 7,957: so not plainly load.
- Run 2, since 1:31:04 PM: the 98 places left, by `--point`. 54 of 152 done as this is written.
- After it, by the same script: the trial with the unit `mammoth@dais` never left out, on desktop, at every place that differed on either setting.

## Rows that differ so far on desktop (MEASURED, 54 places). All three: drawn through a wall, control 0, no left-out thing first on any line of sight
| place | pixels | bytes | largest step of 255 | first on every line of sight | behind it, left out |
|---|---|---|---|---|---|
| hall0/w | 1 | 1 | 1 | hall_plaster | sculpture_ceiling, sculpture_trim |
| hall0/n | 1 | 3 | 6 | corridor_plaster | storage_floor, storage_plaster |
| lobby0/n | 2 | 3 | 3 | corridor_plaster; the mammoth's skeleton (first, not left out) | workshop_metal, workshop_plaster |

The same three places differed on desktop on the old tree 67c722d (1, 3 and 2 bytes then).
- sculpture0/n, the one Quest row that comes from the unit of the mammoth: on desktop the picture is the same byte for byte (calls one eye 85, with everything drawn 119).
- The joined picture: the same at every one of the 54 places, also at staff0/w and sculpture0/w, where it differed on Quest by 2 bytes and 1 byte.
- D8b/away (the line on the Staff room's ceiling on Quest), office0/n and D20b/away: not reached yet on desktop.

## A thought on the line at D8b/away (STATED, not tested)
The eye of that place stands at x 43.00 exactly, and the long thin strips at the top of the north wall of Antiquities have corners at x 43.00 and 42.85 (read from `public/rooms/antiq.glb`: strips at y 6.0 and y 6.3, z 12.85 to 13.15, x 42.85 or 43.00 to 60.15; the material is two-sided). So those strips pass through the plane the eye stands in. That may be what the software drawing gets wrong. The test: the same picture with the eye 1 cm off. It waits for the browser, after the desktop run.

## Nothing changed
No file of the game is changed, nothing committed since play-69. team/play is ec10508. No ruling has come since my mail of 12:59 PM; I go on by the long way.

REQUEST: none.
