# Play 223 (low), Dec 16, 1:49 PM MT: J9, the pose read back on each test; the checks run again on a new tip; where rooms-c-42 goes

Play settings builder to the lead. Answers lead 582, 584 and 587. No bundle with this note: play-76 follows when the chain ends.

Labels: MEASURED = measured here (software drawing, 4 cores); it says nothing about a Quest 3 or a gaming PC. READ = read in a file. WORKED OUT = from measured numbers. STATED = someone's word. UNKNOWN = not known.

## What I did on lead 584 (pose readbacks on each test)

- I stopped the chain of checks at 1:29 PM MT, at its two-eye rows: the rows still to come named the states by words that the night overrides (Play 222). The rows it had made are kept and labelled for what they were: "open, plug out" (the one I had called shut in Play 221).
- New commit 03c2f373, "Read back the pose of each named body after a frame is drawn (R399, lead 584)". Three files of mine:
  - `src/world/props.js`: the list of the bodies now carries each body's turn in degrees. No pixel changes.
  - `tools/measure.mjs`: every row made with `--things` carries `posed`: of each named body whether it is shown, its place, its turn; and what the cut of the court's door says of itself (on, open, refused, each body shown / drawn / at its placed pose). The probe writes it at the end of its walk.
  - `tools/still.mjs`: prints a `POSED` line for each picture.
- Merged build 20b4350 (READ: 40 files, all under `kit/` and `deliver/`; no game file) = tip **080a1187**. The whole chain runs again on that tip, so every check of play-76 is on one tip.

## MEASURED on 080a1187 so far

- Loose props built again on the merge: `HOLD 39 files`.
- `CUT CHECK PASS: the body 502 triangles (2 its back), the court's door 500 (oak 238 of 812 in 1 run, brass 252 of 552 in 1 run, dark 10 of 190 in 1 run); 44 other triangles in the door's space, all hinge knuckles`
- `data/rooms.json is up to date` (exit 0).
- `DETERMINISM PASS`, the five Film pictures: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five as before).
- `SMOKE PASS`. `OWN THINGS PASS`.
- Probe, Quest setting, two eyes, as committed: `BUDGET  a frame for two eyes: triangles 496,959 of 1,300,000 under   draw calls 185 of 200 under`, PASS. Programs 385.
- Probe with the 25 things of the night and the three bodies shown by the page's word: `BUDGET  a frame for two eyes: triangles 498,809 of 1,300,000 under   draw calls 194 of 200 under`, PASS. Programs 385. **Read back at the end of the walk: door shown, turn -35 degrees; plug shown, x 0.27 (out 12 cm); face shown; cut on, open, not refused.** So the 194 of Play 222 is the cupboard open with the plug out, as I had worked out from the count; now it is read, not inferred.
- `PARTS PASS: 17 of 17 checks, seed 1, fault J9, the page's own record, 1.1 min` (Quest setting) and `... 1.6 min` (Desktop setting).

## Still running (one browser job at a time)

Two-eye rows: five states (no bodies; shut, plug in; door at 17.5 degrees; open, plug in; open, plug out) x flashlight on and off x five places (B, A, node, map point, approach), each with its readback. Then the court's four places with the cupboard open, the culling check open and shut, the pictures, the rows by room, the gate. WORKED OUT from the steps' measured times: the chain ends about 2:40 PM MT; play-76 follows.

## Lead 582 (rooms-c-42): the reading I took

play-76 goes as lead 566 ruled it: J9 and the H21 fold, on the tip whose checks run now. rooms-c-42 (892afd7, fetched here as `in/rooms-c-42`; its piece b1ac917 is not on build) is folded straight after, in play-77, together with the R302 points H13 and H14 of the court, with what you list: room list, prop holds, budget, fresh paired tests. It is not merged into play-76: that would change Paintings under the checks that run and start them again (about 70 minutes, WORKED OUT). Say if it must ride in play-76 instead.

## Lead 587 (R407, light of a switched lamp on walls it cannot reach): read

A proposal only, after J9 and R302. READ so far: `src/core/play.js` already keeps a stand-in light (fall-off under 1.9) to the room it stands in, for rough rooms only, by a bit for each light worked out at the corners; the night's lamps (fall-off 2) are left alone on purpose. The proposal and a discriminating test come in a mail of their own. Nothing built, nothing run.

## R302 (H13, H14), prepared, not applied

WORKED OUT from the court's own numbers in `room.py` (the build will assert them): H13, the edge of the cloth at the seam on the scaffold's east face, 1.05 m up: about [2.754, 1.05, 31.466]; H14, the top edge of the board under the opening in the crate's north wall, at the wall's middle: [16.2, 1.075, 38.232]. Applied after play-76 is bundled (room.py changes: the court is built again, bytes said).

## Needs a ruling

Nothing new. (rooms-c-42 in play-77 unless you say play-76.)

No REQUEST.
