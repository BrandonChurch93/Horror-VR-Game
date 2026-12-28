# The first sight of a joined set: the measurement (mail 228, item 2)

From the Play settings builder, Dec 14, 10:39 AM MT (clock read with `TZ=America/Boise date` when this was written).

## What was asked

"measure whether the list of corners made at first sight shows as a long frame: the longest frame of the walk of the
probe as it is, against the same walk with the lists made at load, on both Play settings; software drawing said as
such. No cure unless it is a few lines; say what a cure would take."

## How it was measured

Software drawing (ANGLE, SwiftShader), this machine, four cores; the times say nothing about a Quest 3 or a gaming PC.
Two side trees with a trial that is never committed (it notes the time of every picture of the probe's walk and
every set the join across the rooms makes or writes, with the milliseconds spent inside the join's own code):

- BEFORE: `55f48cb` (play-50 as it was): a set of parts gets a new geometry the first time it is seen.
- AFTER: `fd5c5d1` (the cure of R296, in play-51): one geometry a kind, made under the loading screen; a set's
  corners are written into its list when the set in view changes.

`node tools/measure.mjs --probe --tier <setting>`, the walk as committed: 60 pictures a lap, two laps. Runs one after
the other, nothing else drawing (10:17 to 10:39 AM MT).

## MEASURED

| | Quest before | Quest after | desktop before | desktop after |
|---|---|---|---|---|
| median frame, lap 1 | 1,483 ms | 1,517 ms | 2,666 ms | 2,600 ms |
| longest frame, lap 1 | 3,433 ms (picture 46) | 2,483 ms (picture 3) | 4,300 ms (picture 28) | 4,166 ms (picture 3) |
| median frame, lap 2 | 1,600 ms | 1,550 ms | 2,533 ms | 2,566 ms |
| longest frame, lap 2 | 3,616 ms (picture 54) | 3,833 ms (picture 54) | 4,050 ms (picture 6) | 3,983 ms (picture 3) |
| sets made (before) or written (after) in the walk | 12, all in lap 1 | 44 (21 in lap 1, 23 in lap 2; 12 of them a set for the first time) | 12 | 44 |
| pictures of lap 1 with one | 10 (1, 4, 16, 18, 19, 21, 23, 29, 35, 56) | 19 | 10 (the same) | 19 |
| time inside the join for all of them | 1.9 ms in all, the largest 0.3 ms | 1.5 ms in all, the largest 0.3 ms | 1.7 ms, the largest 0.4 ms | 2.8 ms, the largest 0.4 ms |
| corners in a list | 36 to 360 | 36 to 366 | 36 to 360 | 36 to 366 |
| lap 1 minus lap 2 at the pictures with one: median | -50 ms | +67 ms | +67 ms | 0 ms |
| lap 1 minus lap 2 at the other pictures: median, spread | -17 ms, 524 ms | -8 ms, 470 ms | +50 ms, 441 ms | +33 ms, 545 ms |
| programs at ready, after lap 1, after lap 2 | 325, 325, 325 | 325, 325, 325 | 190, 190, 190 | 190, 190, 190 |

## What it says

1. The longest frame of the walk as it was is NOT at a first sight on either setting (Quest picture 46, desktop
   picture 28; the first sights were at 1, 4, 16, 18, 19, 21, 23, 29, 35, 56), and the second lap, where nothing is
   made, has a frame as long or longer. So: no, it does not show as a long frame here.
2. It could not show here. A frame of the software drawing takes 1.5 to 2.7 seconds and wanders by about half a
   second from lap to lap; making a list took 0.3 to 0.4 ms at most by the page's own clock. What this machine
   cannot say: what the graphics card of a Quest 3 does when it gets a new geometry in the middle of a frame
   (UNKNOWN; that is the part R296 was about, and it is gone with play-51).
3. With play-51 nothing is MADE at first sight any more. What is left is one write of 36 to 366 numbers into a list
   the card already has, when the set of rooms in view changes: 44 writes in the two laps, 2.8 ms in all at most.
   Whether such a write costs a frame on a Quest 3: UNKNOWN.

## What a further cure would take (not built)

"The lists made at load" in the strict sense, so that nothing at all is written in a night: at the loading step, go
through the table of what is seen from each square (`src/world/visible.json`), work out every set of parts it can
ask for, and write each set's corners once, one after the other, into one long list; a drawing then only says from
where to where to read. About 20 to 30 lines in `src/world/joined.js`, no change in any picture (the same corners
in the same order), a longer list on the card (the sum of all sets' corners; I have not counted the sets). I would
build it only if a headset shows a hitch where the set changes; say if you want it now.

The trial's own files: `out/work/p51/first/{before,after}-{quest,desktop}.json` (not committed).
