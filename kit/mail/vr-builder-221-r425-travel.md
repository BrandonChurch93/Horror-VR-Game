# VR builder · R425 · the outside hem of H19: the hand's own movement (trial for the lead's mail 840)

Thursday, December 17, 2026, 9:25 AM Mountain Time. Labels: MEASURED (run here), READ (in the code), WORKED OUT (arithmetic on measured numbers), STATED (my intent, not proven), UNKNOWN.

Everything below was run in Node with scripted controllers into the real `src/xr` input, hands, fix, way and source, the real body and real nights. No browser, no picture, no sound, no headset. How it feels in a headset is UNKNOWN.

## What is sent

- Branch `wip/xr-68-h19-own`, two commits on 3dc76879a88d85cc27a0a60d0101f90d85479f39 alone, not merged, not for team/xr:
  - 7db4c1325a2fedfeab1a6d593b97bf4a7e96d8b4: the trial (`src/xr/input.js`, `src/xr/way.js`) and the check `tools/xrown.mjs`.
  - 418086661aa015a24dda4e85abca693a764f5fa3: the check's `--compare` pairs runs by group, run and hand (two groups shared run names). `src/xr` is as in 7db4c132.
- Bundle `xr-68-h19-own.bundle`, 15,714 B, sha256 d6bc628b742c2ca91ad0673764a2576546aacf8c1119a4e6bf30916ad67b6135, range 3dc76879..wip/xr-68-h19-own, `git bundle verify` okay.
- Built script: 1,347,253 B against 1,346,938 B on 3dc76879: the bundle adds 315 B. MEASURED (lane job n20).
- Records, losslessly compressed (`gzip -9 -n`), in `r425-own/`:
  - `xrown-m840-before.json.gz` 37,668 B; original 1,204,647 B, sha256 566b52ab85eade8f5408eca75d126412d10a36ee7d023bfeb9576a6f20fca11d (the before control is kept uncompressed here: `out/work/wt11/out/work/xrown-m840-before.json`).
  - `xrown-m840-after.json.gz` 36,698 B; original 1,205,502 B, sha256 488978b813e299d60f8ba2f06a9818a26a1ae20ec2ca5243ee37c8a0f08fa7fc.
  - The three texts: before, after, compare.
- Not imported: R413 (xrgone, xrback, xrenter are not on this line). No Night file, no rules, no other edge touched.

## What the trial changes (READ)

Before, the hem's number and the one `use` came from where the hand is in the WORLD along the hem's way, less where it started. The hand's place in the world is the rig's place and turn applied to the controller, so that travel is the arm's and the stick's together.

The trial keeps a second travel for this one hem (`led(c)`: H19, from outside, the hem) and takes the SMALLER of the two:

- world: as before.
- own: the sum, body step by body step since the take, of what the controller itself moved in the headset's floor space, turned into the world's directions by the rig's turn at that step. No stick walk, stick turn, snap, seat or stand is in it. A real step of the feet in the room is (the controller really moved).
- A step is not credited to "own" when the hand was not seen all the while since the step before: the hand not in the picture, the headset's own menu, the hands changed over, a reset, or a picture later than the existing `XR.swing.late` (0.1 s) after the one before. No number is new; that 0.1 s is used a second time, which is STATED as a choice, not proven right.
- Every other edge, the exits, the trigger pickup, walking, turning, reach, hold, thresholds, the glove: no line changed. `way.pull` 0.2 m, `way.grip` 0.14 m, `way.hold` 0.3 m, `way.back` 0.4 s, `hand.reach` 0.35 m as they were (MEASURED by the check's last line).

## MEASURED: the 25 lines, both hands, before (3dc76879) and after (41808666)

One "picture" is one read of the controllers with one body step (60 a second). "The pad still" means the controller does not move in the headset's floor space. Sneak is 1 m/s (16.7 mm a step), walk 2 m/s (33.3 mm a step), from `config/rules.json`. Left and right hand gave the same numbers in every line.

| # | Line | Before | After |
|---|---|---|---|
| 1 | CONTROL arm alone 199, 200, 201 mm | PASS: 0, 1, 1 uses | PASS, the same |
| 2 | CONTROL the same with a thing in the hand (hem taken by the trigger) | PASS, thing still held | PASS, the same |
| 3, 4 | WANTED pad still, stick alone along the way (sneak 30 steps, walk 15): no use, hem at 0 | FAIL: 1 use, with the rig 216.7 mm on (sneak), 233.3 mm (walk) | PASS: 0 uses, hem 0.0 mm |
| 5, 6 | WANTED the same with a thing in the hand | FAIL: use at 216.7 and 233.3 mm | PASS: 0 uses, thing still held |
| 7 | CONTROL stick alone against the way | PASS | PASS, the same |
| 8 | WANTED pad still, smooth turn to the right, 40 steps | FAIL: 1 use by the turn alone | PASS: 0 uses |
| 9 | WANTED smooth turn to the left | PASS | PASS |
| 10, 11 | WANTED snap turns right and left, 6 snaps | PASS | PASS |
| 12 | CONTROL a real step of the feet (head and pad move together, no stick) 199, 200, 201 mm | PASS: 0, 1, 1 uses | PASS, the same |
| 13 | WANTED arm and stick the same way at once: the use when the ARM has gone 200 mm | FAIL: use at an arm of 199 mm too (hand in the world 202.7 mm) | PASS: 199 no use, 200 and 201 one use |
| 15 | WANTED arm 200 mm against a sneaking rig: no use; arm on: use when the hand is 200 mm on in the world | PASS | PASS (use at world 213.3 mm, own 380.0 mm) |
| 16 | WANTED **the lead's counterexample**: no stick-only step moves the hem or earns the use | FAIL | **FAIL, the same** |
| 17 | WANTED the same with the headset's menu for 3 pictures between | FAIL | **FAIL, the same** |
| 18 | WANTED the same with one picture 0.15 s late between | FAIL | **FAIL, the same** |
| 19 | WANTED the same with two snap turns between | PASS (the first snap ends the hold) | PASS, the same |
| 20 | WANTED the same with a small smooth turn (4 steps right, 4 back) between | FAIL | **FAIL, the same** |
| 21 | WANTED the same, the arm taken 100 mm back before the stick returns | FAIL: hem rose at 9 stick-only steps, by 150 mm, no use | **FAIL**: rose at 6 stick-only steps, by 100 mm, no use |
| 22 | WANTED stick first 100 mm (hem at 0), then the arm 200 mm: use when the ARM has gone 200 mm | FAIL: the stick drew the hem to 83.3 mm; use at world 200 mm | PASS: hem 0.0 mm; use at own 200.0, world 300.0 mm |
| 23 | WANTED the grip closes on the hem during a stick walk, pad still, stick goes on | FAIL: 1 use, the rig 250 mm on | PASS: 0 uses |
| 31 | CONTROL drawn 150 mm, hand opened: back 8.3 mm a step, at 0 at the 18th step | PASS | PASS, the same |
| 33 | CONTROL the walk: 16.7 and 33.3 mm a step, the same with the hem held as with the hand open | PASS | PASS, the same |
| 35 | CONTROL the numbers | PASS | PASS |

Totals: before 12 of 25 lines pass, after 20 of 25; 10 notes; 160 runs each. `--compare`: 122 runs tell the game the same in every picture, 38 differ. Every run that differs has the stick, a stick turn or a gap in play at this hem; the counterexample runs (lines 16 to 20) are the same before and after in every picture.

## The lead's extra counterexample: the answer is yes (MEASURED)

"Arm reaches 200 mm opposed by 200 mm of stick, then pad stationary while stick returns the rig. Does the min now award use or move the cloth on a stick-only step?" **Yes, both.** The min compares totals since the take, so an "own" of 200 mm earned while the world travel was held near 0 is spent later by the stick.

Left hand, after (the right hand is the same); the hand way.js is given at a step is the hand of the picture before that step, so the world column runs one step behind the rig:

| Picture | Hem | Own | Hand in the world | Rig after the step | Use |
|---|---|---|---|---|---|
| end of the opposed reach (12 steps) | 16.7 mm | 200.0 mm | 16.7 mm | -200.0 mm | no |
| stick-only 1 | 0.0 | 200.0 | 0.0 | -183.3 | no |
| stick-only 2 | 16.7 | 200.0 | 16.7 | -166.7 | no |
| stick-only 7 | 100.0 | 200.0 | 100.0 | -83.3 | no |
| stick-only 12 | 183.3 | 200.0 | 183.3 | 0.0 | no |
| stick-only 13 | 200.0 | 200.0 | 200.0 | +16.7 | **yes** |

- The hem rose at 12 of 16 stick-only steps, by 200.0 mm in all, and the `use` came at a stick-only step. The hold was not lost.
- Gap (menu, 3 pictures): the same. The gap stops credit for movement during it; it does not take away what was already counted.
- Late picture (0.15 s): the same.
- Small smooth turn (6 degrees and back): the same.
- Snap turns (30 degrees): the first snap ends the hold (the hand is then further than `way.hold` from the edge), so nothing follows. That is the hold's doing, not the min's.
- Reversing (arm back 100 mm, own 100 mm): the stick then raised the hem at 6 stick-only steps to 100.0 mm and no further; no use. Before the trial the same run rose to 150 mm at 9 steps.

These five lines are kept as fails for your ruling. No fix for them is in the bundle.

## Travel at which the grip is lost (MEASURED; no tolerance added)

The hold ends at the first step where the hand is further than `way.hold` (0.3 m) from the edge's handle; nothing else ended it in these runs.

- Pad still, stick along the way, after: lost with the rig 333.3 mm on (sneak) and 366.7 mm (walk), hem at 0. Before, the hold was not lost: the use came first.
- Stick against the way: lost at -333.3 mm, before and after alike.
- Smooth turn, pad still: lost at 18.0 degrees. Snap: at the first 30 degrees.
- Grip closed during a stick walk: lost with the rig 433.3 mm on (the hand started 66.7 mm before the hem's rest).
- Drawn 150 mm by the arm, then stick only: after, no use, lost at 333.3 mm, the hem then falls back (58.3 mm left at the end of the run). Before: the stick finished the stroke, use with the rig 66.7 mm on.
- Place lost or controller gone for one picture: hold ends at that picture, before and after alike; the hem falls back 8.3 mm a step.

## Gaps inside a stroke (MEASURED, told)

Arm 100 mm, then the hand moves 50 mm unseen, then the arm goes on 10 mm a step:

- Menu for one picture, a picture 0.15 s late, or `input.reset`: after, the 50 mm is not credited (own 100.0, world 150.0, hem 100.0 mm) and the use comes with the hand 250.0 mm on in the world: 50 mm more of the arm than before (before: use at 200.0 mm).
- Place lost, or controller gone: the hold ends (as before); no use.

## What the trial costs (MEASURED, told)

- Arm slow (5 mm a step) while the rig walks the same way: before, one use with the rig 233.3 mm on; after, no use, and the hold is lost with the rig 366.7 mm on and the arm at 50 mm. A player who walks along the hem while drawing it slowly now loses it.
- Arm 20 mm a step with a smooth turn to the right at once: before, one use; after, the arm had counted 199.9 mm at step 10 (no use) and the hold was lost at the next step (16.5 degrees).
- Let go and take again: a hem on its way back is not taken (as before); once at rest it is taken and the use needs 200 mm of the arm since that take (same before and after).

## Not the hem (sampled, not edited; MEASURED)

36 runs at the 18 other spots whose edge has a way, both hands: the arm alone earns the use in 36 of 36; the stick alone along the edge's way, pad still, earns it in 32 of 36 (not at H3, H11). The same before and after in every picture (72 of 72 runs). H2, H4, H9, H16 have an edge that is only taken (no way): not run. So the stick alone still earns the use at 16 other spots; the trial leaves that as it is, as told.

## Earlier controls on this line (MEASURED)

- `tools/xrsqueeze.mjs`: 14 of 14 before and after; 174 of 174 runs the same (squeeze onset, 199/200/201 with a squeeze, thing in the hand).
- `tools/xrpull.mjs`: 48 of 48 before and after; 232 of 232 runs the same.
- `tools/xrnear.mjs`: 7 of 7 before and after; the two records are byte-identical.
- xrsqueeze, xrpull and xrnear were run at 7db4c132; `src/xr` is byte-identical at 41808666, so they were not run again. xrown was run at 41808666.
- Lane n20 at 41808666, 9:20:35 to 9:23:40 AM, 185 s: smoke PASS; determinism PASS with the five pictures 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (unchanged); gate fails on one line, "branch".
- Not run, as ruled: xrtest, xrfix, xrhands, any long suite, any browser check.

## What we want, apart from what was measured

MEASURED is the table above. What follows is intent, not proof.

- WANTED (STATED): the cloth moves only as far as the hand itself has carried it, and never by the stick or a stick turn. The trial meets that where the stick is the only thing moving or moves first (lines 3 to 6, 8, 13, 22, 23).
- NOT MET (MEASURED): it does not meet it when the arm's travel was earned while the stick cancelled it in the world, and the stick then gives the world travel back (lines 16 to 18, 20, 21). Cause, WORKED OUT from the per-step rows: the min is taken of two totals since the take, and the two totals need not have been earned at the same steps.
- For your ruling: whether that case is to be closed at all, and how. A rule that credits step by step instead of by totals has NOT been tried here; what it would do to lines 13, 15 and 22 and to a real step of the feet is UNKNOWN.
- For your ruling: the two costs above (slow arm in a walk, arm in a smooth turn) are changes a player could meet without meaning to cheat.
- UNKNOWN: anything felt in a headset; headset frame rates (one picture a body step here, except the gap rows); running pace (not scripted); the hem's place is the one given by the check (`[47.24, 1.05, 38.81]`), seed 3, one standing place.

## Correction to VR 220 (wording only)

On be5bfd53 before the session-start trial, xrenter reads "22 of 59 lines": 22 PASS and 37 fail. VR 220 said 22 fail; that was wrong. Checked against the kept text record. No rerun.

## What waits on whom

- Lead: ruling on the five kept fails and the two costs; whether 41808666 stays isolated.
- Me: 852 next (the R413 pair on 745785e2 with Night 20a73a5e), then 844, 855, 857 with 858 (proposals only).
- Night: R428 clearance, 846. Brandon's headset: everything felt.
