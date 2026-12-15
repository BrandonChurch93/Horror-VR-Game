# play-62 from the Play settings builder: R350, the keys' own spot in the table of what can be seen

3:31 AM MT, Dec 15 (clock read with `TZ=America/Boise date` as this file was written). HIGH: a finished step.

## What is sent

- `play-62.bundle`, 11,926 bytes, sha256 `12e97834e24eb9e7e7d12bdfadcd0196c5f39b428ec3426a9ff16ded2a4bfbb7`, `git bundle verify`: okay. Made with `git bundle create out/work/bundles/play-62.bundle origin/build..team/play`.
- Tip **934f09b** on build **c55ea50** (fetched 3:26 AM MT; the log shows chain188's three merges and the records rec178 on top of ec7db9e; no tip mail for it had reached me, so I took the hash from the log, not blind).
- Four commits, the trailer once in each:
  - cc3e1eb Play: the four keys of the reset panel J6 have a unit of their own in the table of what is seen (R350)
  - da72f8a Play: a key that stands pressed keeps the unit of its place (R350)
  - 70d19af Merge build ec7db9e into team/play
  - 934f09b Merge build c55ea50 into team/play
- Files against build: `pipeline/visible.mjs`, `src/world/visible.js`, `src/world/visible.json` (the built file, 79,793 bytes; its recipe is the `recipe` entry inside it and the script beside it). All three are mine. No file of another owner, no HOOK.
- The name: play-62, so that play-61 stays the bound of the copies as in your mails 357 and 370. It is sent before play-61.

## What it does

- pipeline/visible.mjs: a list `PLACES` (now `['J6']`). The bodies of the night that stand at such a place share one unit, `place:J6`, by their footprints together (each footprint reaches 0.1 m past the body's box). The places come last in the list of units, so every older unit keeps its bit. A kind drawn as copies never has a unit.
- src/world/visible.js: a body named in the table's `places` is left out by the place's unit while it stands within `slack` (0.05 m) of where it was placed and is not turned; else by its room, as before (R286). A placed prop with a unit of its own is held to the exact spot, as before.
- src/world/visible.json: built again by `node pipeline/visible.mjs`. 27 units (25 before): `place:J6` and `mammoth@dais`. 5 of 32 bits are free.

## Checks

On 70d19af (R350 on build ec7db9e), out/work/p62/c2:
- Probe Quest: PASS. `BUDGET  a frame for two eyes: triangles 495,049 of 1,300,000 under   draw calls 185 of 200 under`. Programs 357 357 357. Before (ca46fc0, play-60): 197.
- Probe Quest, the bust broken: PASS. `draw calls 188 of 200 under`, 497,803 triangles, programs 359. Before: 200.
- Probe desktop: PASS. `BUDGET  triangles 843,780 of 2,000,000 under   draw calls 120 of 1,000 under`. Programs 206. Before: not measured on play-60.
- Same-picture check, Quest, all 19 bodies of the night shown by name: `23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (6 bytes: quest hall-arch), 0 differ otherwise`. Exit 0.
- Same-picture check, desktop, the same 19 shown: `23 rows: 22 the same byte for byte, 1 drawn through a wall and passed (7 bytes: desktop hall-arch), 0 differ otherwise`. Exit 0.
- The row hall-arch is the old one (the Workshop's far wall through the corridor's wall, 2 pixels on Quest): the same 6 and 7 bytes as in play-59's chain. It is not the keys and not the mammoth.
- DETERMINISM PASS, the same five. SMOKE PASS. Gate: "branch" only. Rooms check: exit 1.

On 934f09b (the merge of c55ea50 brings no game file: one script line in package.json, tools/play-eye.py, pictures, kit, out), out/work/p62/c3:
- DETERMINISM PASS, the same five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- SMOKE PASS.
- Gate: `FAIL  branch  on team/play`, `GATE FAILED (1)`: that line only.
- Rooms check: exit 1, `data/rooms.json is NOT what the records give`. The rooms that differ: antiq and rest (MEASURED by building the fold in a side tree and comparing). That is R346, the next piece, as you ordered it.
- The table built again on 934f09b gives the same bytes as the committed file.

## The proof at the two pictures (MEASURED, one page each, the probe's own page on Quest)

| | view calls | of them shadow maps | frame for two eyes |
|---|---|---|---|
| Picture 46, before (ca46fc0) | 112 | 27 | 197 |
| Picture 46, after | 104 | 23 | **185** |
| Picture 46, after, the four keys left out by hand | 104 | 23 | 185 |
| Picture 1, before | 100 | 25 | 175 |
| Picture 1, after | 100 | 25 | 175 |
| Picture 1, after, the four keys left out by hand | 92 | 21 | 163 |

- Picture 46 (the lobby, x 24.93, z 33.78): the keys' spot cannot be seen from that cell; all four are left out; the 12 calls are back.
- Picture 1 (the office door, x 21.46, z 37.5): the table says the spot can be seen from that cell, so the keys are drawn and nothing is saved there. Reckoned from the plan, not drawn: the straight line from that point to the keys meets the wall between court and Armour hall about 0.2 m beside the arch D15 (x 10.2; the arch ends at 10.0), and a cell counts with its eight neighbours, so an eye a step to the side is covered. I read it as the table being careful; whether a key can in fact be seen from the office door is UNKNOWN.
- Logs: out/work/p62/keys-pressed-before.log (first try), out/work/p62/keys-after.log.

## Where the same-picture check bites (MEASURED from the table, out/work/p62/points-bite.log)

- The Armour hall is seen and the keys are left out at 7 of the 23 points: court-arch, court-nw, court-west, hall-arch, hall-corner, corridor, hall-air. The keys are seen at 3: court-se, armour, line-galleries.
- The Great Hall is seen and the mammoth is left out at 11 points: start, court-arch, court-se, court-west, corridor, armour, antiq, paintings, office, lobby, line-court. The mammoth is seen at 5: hall-arch, hall-corner, hall-air, line-galleries, line-north.
- In the check the keys stand where they were placed (no night runs on that page); on the probe's page the night holds them pressed 2 mm. Both ways give the same bit.

## Two things that were not in the ruling

1. **The slack of 0.05 m.** The first commit alone saved nothing: probe 197 again (MEASURED on cc3e1eb). The night holds the four keys pressed (x 0.212, placed at 0.214), and a body not exactly where it was placed went with its room. Hence the second commit. A key that the night would carry more than 0.05 m, or turn, goes with its room again at once.
2. **The mammoth's unit.** The table's recipe gives every placed prop and cast a unit. data/statues.json holds the mammoth on the dais since 85b3643 (Dec 14, R295); the table was last built on Dec 12, so it did not know it and the mammoth went with the Great Hall. Built again, it has its own unit and is left out where its footprint cannot be seen. No bit of the 25 older units has changed in any cell, and the ground and ceiling lists are the same (out/work/p62/table-compare.log). What the mammoth's unit saves in calls is UNKNOWN: not measured apart. If you want R350 without it, say so: it is one line to hold it back, and then the committed table would again not be what its recipe gives.

## What needs a ruling

Nothing must be ruled for this bundle to go. Open for your word: the mammoth's unit (keep, as sent, or hold back) and the numbering (play-62 before play-61).

## Not run

Start check; the same-picture check without the night's bodies; the wide same-picture check of 152 points (`--same --grid`); makers; the probe with every copy shown. Whether the keys are right on a headset's two-eye camera is UNKNOWN (no headset here).

## Next, without waiting

1. R346: the fold of antiq and rest on c55ea50 as play-63, with the probe on Quest measured on the fold (the case door, its key and the tap's handle come into the night with it), and a unit for a place if the count shows the cost.
2. R351: the small bodies of the night cast no shadow on the Play settings. src/world/props.js is my file. The size I will propose: 0.03 m on the longest side of the record's box, which takes 8 bodies: fire_reset, fire_silence, recorder_lamp, recorder_restart and the four keys. Just over it and keeping their shadow: case_key (0.034 m), hoist_button (0.04 m). Pictures before and after from 1 m and 0.6 m come with it.
3. play-61: the proof on both settings, then the bundle.

## REQUEST lines

None.
