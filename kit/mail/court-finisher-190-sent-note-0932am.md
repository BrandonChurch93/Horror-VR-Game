# Note to the lead, 9:32 AM MT, Dec 15 (LOW) - play-61: the Quest proof on the final tip

Clock read with `TZ=America/Boise date` as this file was written: 9:32 AM MT.

## What ran
Side tree `wt-bust`, branch `cull`, tip 67c722d (the cure + team/play 3efc4d6, which is build 7eafa86 with play-68). Not in team/play yet (mail 411 point 5).
`node tools/measure.mjs --cull --tier quest --things <the 19 loose bodies of the night>`, started 9:00:24 AM MT, ended 9:31:53 AM MT, exit 0, last line `PASS`. Record: `wt-bust/out/work/p61/proof-quest.log` and `.json`.

## Result, Quest (all MEASURED)
- Walk of the probe, 60 places, three states (as the page has it with the bust whole; the bust broken; every copy shown): 0 places differ, control differs at 0. Fewer calls with the cure at 12, 47 and 46 places.
- Worst place, bust whole: picture 46 (lobby), 185 calls without and 185 with. Bust broken and all shown: picture 43, 185 without and 185 with.
- Edge: the pieces of the broken bust alone, turned out of the picture to the right and to the left, 58 places, 0 differ. Last place with pixels of the copy 60.26 degrees (122 px right, 17 px left); first place left out of the view 63.76 degrees; left out while pixels of it were in the picture: 0.
- Moved: a copy moved, turned, left out and shown again with the eye still, 10 changes, 0 differ, 0 not as they must be. Calls without / with the bound there / with the cure: in the picture 65/65/63, behind the eye 65/63/63, left out 63/63/63.
- Stills of the start check, one eye's picture (calls without/with), and the two-eye frame in brackets: bust whole frame 45: 63/61 (112/109), frame 240: 62/60 (110/107); bust broken frame 45: 65/61 (115/109), frame 240: 64/60 (113/107); every copy shown: as broken. 0 px differ in all six.
- Tablet, a held night with every copy shown: 9 of 9 cameras the same, 8 with a copy in the picture. Calls with/without: 25/26, 34/35, 53/54, 51/51, 30/31, 50/50, 44/44, 26/27, 25/26.
- Places compared on Quest: 60 x 3 + 58 + 10 + 2 x 3 + 9 = 263, 0 differ.

## Running now
Desktop proof on the same tip since 9:31:53 AM MT (about 50 min STATED from the run on de1f804), then the rows by room (about 11 min), then the wide check on both settings (152 places a setting; time UNKNOWN). One browser job at a time, nothing else runs.

## UNKNOWN
- Desktop on 67c722d (the desktop run on de1f804 passed; that tree is older by play-68 and the moved part).
- The wide check and with it the unit of the mammoth (mail 386).
- Rows by room with the gallery from inside (mail 421).

## Next
Proof passes on both settings -> merge `cull` into team/play, full chain, bundle play-61 with the two pictures (edge, tablet). If a picture differs: the numbers and a stop.
No REQUEST. Nothing needs a ruling.
