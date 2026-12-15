# Note to the lead, 12:17 PM MT, Dec 15 (LOW) - play-61: the wide check on the new tree, Quest at 88 of 152; one row names the mammoth

Clock read with `TZ=America/Boise date` as this file was written: 12:17 PM MT.

## What runs
Side tree `wt-bust`, branch `cull`, tip 7b72518 = the cure + team/play ec10508 (the tip of play-69: build e4b5888, rooms-b-44, rooms-c-33, the four folds). Against team/play it differs in the cure's four files only.
`node tools/measure.mjs --same --grid --tier quest --things <the 19 loose bodies of the night>`, since 11:45:52 AM MT; 88 of 152 places so far, no stop. After it, by script: every place that differed, once more on Quest with the unit `mammoth@dais` never left out; then the wide check on desktop; then the same trial on desktop.
The rows of the old tree 67c722d (Quest 36, desktop 66 places) are set aside in `out/work/p61/tree-67c722d/` and not carried over.

## Rows that differ so far on Quest, 88 places (MEASURED). All five: one pixel, "drawn through a wall" (the kind of mail 231), `seenFirst` 0, control 0
| place | bytes | largest step of 255 | first on every line of sight | behind it, left out |
|---|---|---|---|---|
| hall0/w (the hall arch) | 2 | 1 | hall_plaster | sculpture_ceiling, sculpture_trim |
| hall0/n | 3 | 8 | corridor_plaster | storage_floor, storage_plaster |
| sculpture0/n | 3 | 7 | sculpture_wall | staff_plaster, **mammoth@dais (the skeleton)** |
| lobby0/n | 3 | 6 | corridor_plaster | workshop_plaster, workshop_metal |
| D5b/away | 3 | 19 | corridor_plaster | office_wood |

What these rows are, in plain words: in the picture with EVERYTHING drawn, one pixel at a joint of a wall shows a far thing that stands behind that wall; with what is behind walls left out, the pixel shows the wall. Nothing that an eye can see from the place is left out.

## How they stood before (MEASURED, from the records)
- `sculpture0/n`: the same picture on Dec 12 (96742fa) and on desktop on 67c722d this morning; on Quest on 67c722d the run stopped before it. It differs now on the tree that holds the Great Hall's new night light (rooms-c-32). Whether that lamp is the cause is UNKNOWN (a guess I do not make a number of); the trial with the unit out says whether the pixel is the mammoth's or the Staff room's.
- `lobby0/n`: the same on Dec 12; on desktop on 67c722d it differed by 2 bytes (it came after my 11:10 note, which said two rows).
- `D5b/away`: differed on Dec 12 by 40 bytes.
- `hall0/w`, `hall0/n`: as in my 11:10 note.

## For your ruling on mail 386
By the letter the condition is not met: more than the one row at the hall arch differs, and one of the rows names the unit of the mammoth as a thing behind the wall. By the tool's reading none of them is a thing lost from view. I change nothing until you rule; the numbers of the trial follow as soon as the Quest run ends (about 12:40 PM MT, STATED from its pace).

## Build
Fetched 12:17 PM MT: origin/build = 6ada3e8 (chain199: check-127, night-45, rooms-b-44, xr-41). No new loose thing of the night in it (night-45 is a record of the hiding spots): no new count owed. Against the tip of play-69 it differs in files the game draws from only under `src/xr/`.

No REQUEST.
