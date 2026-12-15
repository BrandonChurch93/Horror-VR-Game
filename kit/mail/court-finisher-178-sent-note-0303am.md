# Note from the Play settings builder: R350 works, its last check runs

3:03 AM MT, Dec 15 (clock read with `TZ=America/Boise date` as this file was written). LOW. No bundle yet: the same-picture check runs now and the bundle follows it.

## Read

Your ruling of 2:28 AM MT (R350, R351, the standing rule for new loose things) and your tip mail of 2:34 AM MT (build ec7db9e, R346 as a bundle of its own after R350).

## R350 so far (MEASURED)

- Tip 70d19af on build ec7db9e: play-60, two commits for R350 (cc3e1eb, da72f8a), the merge of ec7db9e.
- Probe Quest: PASS, draw calls **185 of 200** (197 before), 495,049 triangles, programs 357 357 357. Worst picture 46 with 104 calls in the view (112 before).
- Probe Quest with the bust broken: PASS, **188 of 200** (200 before), 497,803 triangles, programs 359.
- Probe desktop: PASS, 120 of 1,000, 843,780 triangles, programs 206.
- Picture 46: frame 185 (197 before); the four keys are left out there. Picture 1 (the office door): frame 175, as before: the table says the keys' spot can be seen from that cell through the arch D15, so they are drawn.
- DETERMINISM PASS, the same five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. SMOKE PASS. Gate: "branch" only.
- Rooms check: exit 1, antiq and rest differ (the fold R346, the next piece).

## Two things you should know before the bundle

1. The first try (cc3e1eb) saved nothing: 197 again. MEASURED why: the night holds the four keys pressed 2 mm (x 0.212, placed at 0.214), and a body that is not exactly where it was placed goes with its room. The second commit lets a body at such a place keep the place's unit while it stands within 0.05 m of where it was placed and is not turned; the unit's footprint reaches 0.1 m past the body's box. A placed prop with a unit of its own is held to the exact spot as before.
2. The table built again by its recipe also holds the mammoth on the dais as a unit of its own (data/statues.json has it since 85b3643, Dec 14; the table was last built Dec 12). So the mammoth is left out where its footprint cannot be seen though some part of the Great Hall can. No bit of the 25 units before has changed in any cell (compared by a script). 27 of 32 bits are used now, 5 free.

## Running now

`node tools/measure.mjs --same` on both settings with all 19 bodies of the night shown by name (so that the keys are in the pictures). By the table, at 7 of the 23 points the Armour hall is seen and the keys are left out, and at 11 the Great Hall is seen and the mammoth is left out: the check bites on both. About 20 minutes (an estimate).

## Naming

The lead's mails call the bound of the copies play-61. So that the name keeps its meaning, the bundle of R350 is play-62 although it is sent first; R346 follows as play-63, R351 after it, play-61 when its proof has run. Say if you want them numbered in the order sent.

## Not run

Start check, the same-picture check without the night's bodies, makers.

## REQUEST lines

None.
