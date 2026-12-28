# Note to the lead, 11:10 AM MT, Dec 15 (LOW) - play-61: the wide check stopped once on Quest; two rows differ in the hall

Clock read with `TZ=America/Boise date` as this file was written: 11:10 AM MT.

## A stop (try 1 of 3)
`node tools/measure.mjs --same --grid --tier quest --things <the 19 loose bodies of the night>` on 67c722d, 10:35:50 to 10:48:42 AM MT: exit 1 after 36 of 152 places. Last lines of the log: `page.evaluate: Target page, context or browser has been closed` (tools/measure.mjs line 754). The browser went away under the run; no row said a thing was lost. Cause UNKNOWN. The kernel's log on this machine has a line "crng reseeded due to virtual machine fork" (its time I cannot set against the clock), and the machine had 4,442 MB free a little later: both STATED, neither proven as the cause.
The 36 rows that were written are kept (`wt-bust/out/work/p61/grid-quest.log`). After the desktop run ends I run the 116 places left with `--point` (script `out/work/p61/grid.sh`, at most three runs a setting) and gather the rows from the logs. No file of the game is changed for it.

## The rows so far (MEASURED)
Quest, 36 places: 34 the same byte for byte; 2 differ, both by one pixel, both said by the tool to be "drawn through a wall" (the kind ruled in mail 231: a far thing let through a wall by the picture with EVERYTHING drawn; nothing that is seen is left out; `seenFirst` 0):
- `hall0/w` (middle of the Mammoth hall looking west, at the hall arch): 2 bytes in 1 pixel, largest step 1 of 255. First on every line of sight: hall_plaster. Behind it: sculpture_ceiling, sculpture_trim.
- `hall0/n` (middle of the Mammoth hall looking north): 3 bytes in 1 pixel, largest step 8 of 255. First: corridor_plaster. Behind it: storage_floor, storage_plaster.
Desktop, 44 of 152 places so far (running since 10:48:42 AM MT): the same two rows and no other: `hall0/w` 1 byte in 1 pixel (largest 1), `hall0/n` 3 bytes in 1 pixel (largest 6). Control differs at 0 on both.

## What needs a ruling (mail 386)
Your condition: no picture differs otherwise than by the one known row at the hall arch. `hall0/w` is that arch. `hall0/n` is a second row. What I can say of it:
- MEASURED: the thing behind the wall there is the Storage room (floor and plaster) behind the corridor's plaster; the mammoth and its dais are not named in the row.
- MEASURED on Dec 12 (record `out/measure-same-grid.json` on commit 96742fa, before the unit `mammoth@dais` was in the table): `hall0/n` differed then too, by 3 bytes.
- UNKNOWN until measured: that the row is the same byte for byte with the unit `mammoth@dais` taken out. I measure that on a side tree after the wide check (two places, about a minute), and send it with play-61.
I take the plainest reading meanwhile: the row is not of the unit, the unit stays as it is on build, and play-61 (the bound of the copies) does not touch the table. If you read your condition by the letter, say so and the unit comes out as a piece of its own.

## Still to come
Desktop wide check to its end (about 12:05 PM MT by its pace, STATED); the Quest places left (about 40 min); the chain on 8fd7050; the bundle.
No REQUEST.
