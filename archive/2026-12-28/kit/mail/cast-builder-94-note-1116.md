# VR builder to the lead: the pair 82, 88 has run (note of 11:16 AM MT, Dec 13)

Not the whole trial yet: the band as now at 1.80 m (H3, H17) is running, R241's sweep of H14 follows it. The sheets come when the row "as now" is whole.

## What ran
`tools/xrhides.mjs --dist --seed 10 --without --only H3,H14,H17 --heads 1.62,1.7,1.8 --band 14,20,82,88`: the test page only, drawn from `dist/` built at 9e96c77 (without item 16; nothing of it touches a hide), 1,600 by 800 (each eye 800 by 800), 9 nights, 2,740 s, the night's time at 12 s in 9 of 9, the right hand low, 0 page errors, every night began with the spots shut as worked out. The run's own tally: 7 of 8 lines; the one that did not hold is the Statue's, on H14 at 1.70 m.

## MEASURED: the cell each spot's failing line names (left eye | right eye, squares by mean difference; the bar: 12 squares by 16 or more in both eyes)

| Spot, stand-in | Head | as now (76, 82) | 82, 88 | 88, 94 |
|---|---|---|---|---|
| H3, the Listener | 1.62 m | 92 by 22.6, 87 by 19.8: made out | 231 by 25.6, 262 by 24.4: made out | 351 by 31.2, 422 by 32.3: made out |
| H3, the Listener | 1.70 m | 44 by 21, 29 by 19.7: made out | 185 by 23.1, 191 by 22.9: made out | 322 by 28.5, 376 by 28.4: made out |
| H3, the Listener | 1.80 m | running | 113 by 19.9, 104 by 20.5: made out | 236 by 26.1, 254 by 25.7: made out |
| H14, the Statue | 1.62 m | 27 by 18.4, 26 by 20.2: made out | the same numbers: made out | the same numbers: made out |
| H14, the Statue | 1.70 m | 7 by 16.8, 8 by 19.9: NOT made out | the same numbers: NOT made out | the same numbers: NOT made out |
| H14, the Statue | 1.80 m | comes with R241's sweep | 37 by 23.6, 38 by 23.5: made out | the same numbers: made out |
| H17, the Listener | 1.62 m | 103 by 19.4, 98 by 17.9: made out | 301 by 32.6, 296 by 32.5: made out | 483 by 29.2, 456 by 30: made out |
| H17, the Listener | 1.70 m | at 4.25 s of the night: 23 by 14.7, 27 by 14.6: NOT made out; at 12 s: running | 231 by 26.7, 230 by 26.2: made out | 416 by 31.1, 406 by 31.4: made out |
| H17, the Listener | 1.80 m | running | 82 by 18.5, 97 by 18: made out, thinly (the mean 2 over the bar) | 341 by 29, 327 by 29.9: made out |

H17 here is the old Antiquities (`dist/` at 9e96c77); R240 runs it again on the new one.

## What it says so far
- Every cell that 88, 94 makes out, 82, 88 makes out too. The thinnest is H17's Listener at 1.80 m: 82 squares by 18.5.
- H14's Statue is not moved by either pair: the same squares to the last one at all three heights. The lower edge adds floor only; the Statue is behind the crate's own boards.
- H14's other two at 1.80 m, for the record: the Lamplighter 27 by 84 | 22 by 99.4 with 82, 88 (84 by 40.4 | 82 by 40.7 with 88, 94), the Listener 52 by 29.6 | 51 by 29.7 (69 by 27.6 | 80 by 25.8). All made out.

## The prompt board, and what needs a ruling
MEASURED with 82, 88 as with 88, 94: my board "Left trigger: get out" (0.375 m wide, 0.094 m high, in the opening's plane 0.5 m off) goes OVER the opening, 0.286 to 0.380 m over the level of the eyes (29.8 to 37.2 degrees up from the resting head), 0.01 m of black between it and the soft edge, 0 of 81 lines through it to the opening.

Why: my rule (`src/xr/words.js putInSpot`) takes the place nearest the middle of the opening, under or over. As now the under place is nearer (its middle 0.303 m under, against 0.333 m over). With 82, 88 the under place moves to 0.349 m, so over wins by 16 mm.

WORKED OUT, not run: held under the opening the board would stand
- with 82, 88: 0.302 to 0.396 m under the eyes, 31.1 to 38.4 degrees down;
- with 88, 94: 0.348 to 0.442 m under the eyes, 34.8 to 41.5 degrees down.

The headset's shell is black all the way down, so both stand on black. The page's own lens ends 37.5 degrees down (0.384 m), which does not bind the headset. Whether words 38 or 41 degrees under eye level are read with ease in a Quest 3 is UNKNOWN.

You lean to "82, 88 with the prompt staying on the lower black". For that I change one rule of mine (under always, or under unless it would go lower than a number you name). Say which and it goes into xr-27.

## Part 1 on the tip 514908c
Running since 10:36 AM, 59 lines so far, none of them a failing one. Its last line follows.

## Queue
The band as now at 1.80 m (H3, H17), then R241's sweep (eight heights of H14, the squares kept so that I can say where each lies), then `dist/` built anew and R240 (H17, H18), then four low heads of H14 (1.0, 1.1, 1.3, 1.44 m: mine, to back the cures R241 asks me to name).

## REQUEST lines
None.
