# VR builder · R425 (mail 876): two lengths at the hem of H19 from outside · result of the trial

Written 12:38 PM MT, Thursday 17 December 2026. For the lead. A TRIAL: one isolated branch, not merged, nothing pushed.

Labels: MEASURED = run here and read off the record. READ = read in the code. WORKED OUT = arithmetic on measured numbers. STATED = said by someone else. UNKNOWN = not known.

## What is in the bundle

`xr-74-two-lengths.bundle` (22,234 bytes, sha256 c505c38f36e8dcbfe2415cc9d1f29a23bd3272559f26506a95add53473d28339), `3dc76879..wip/xr-74-two-lengths`, three commits, each a child of the one before, the first a child of 3dc76879 (`wip/xr-63-squeeze`):

| commit | kind | what |
|---|---|---|
| fc2540b9 | test | `tools/xrown.mjs` (412 lines), the check, started from the script of 41808666 and rebuilt to read every body step |
| 03269a80 | test | the note of the hand past the stop counts a run only up to its use |
| 57f9bf9d | product | `src/xr/way.js` (+26 −4) the two lengths; `src/xr/input.js` (+23 −5) the hand's own step and whether it was seen, the code as in 41808666 (only the comments name mail 876) |

Nothing else is touched (MEASURED: `git diff --stat 3dc76879 wip/xr-74-two-lengths` names these three files). No number is new or changed (MEASURED: line 38). No stick, clock, settings, reach, other edge, Night or wardrobe file; no dependency; no 875 work; no R428 marker. `wip/xr-68-h19-own` is still 41808666 and `team/xr` still 84fafb30 (MEASURED).

Built files: the script goes from 1,346,938 to 1,347,465 bytes, **+527 bytes**; all built files 119,110,384 to 119,110,911 bytes, 153 files both (MEASURED, lane job n26).

## The two lengths

Only at the hem of H19 taken from outside. Every other edge is as it was.

1. **DRAWN**: how far the cloth is drawn. It is what the hand has travelled in the world along the hem's way since the take, stopped at 0 and at 200 mm. This is exactly what 3dc76879 does. The cloth stays with the hand within its travel, and the hold is asked against it as before (the hand further than 0.3 m from the cloth lets go).
2. **EARNED**: what the arm itself has earned of that. It is judged one body step at a time, by that step alone. Two readings of the step are used: **a**, the controller's own step along the way in the room (the headset's floor space; no stick walk, turn, snap or seat is in it; a real step of the feet is), and **w**, the hand's step along the way in the world.

| the step | named | EARNED changes by |
|---|---|---|
| a over 0 and w over 0 | pull | the smaller of a and w |
| a over 0, w not over 0 (the stick or the turn took the hand back) | cancelled | nothing, and nothing is kept for later |
| a is 0 (the controller did not move; whatever the rig did) | rig only | nothing |
| a under 0 (the arm went back) | reversal | a (not below 0) |
| the hand was not seen all the while since the last step | gap | nothing |

After every step EARNED is cut down to DRAWN if it is more. What the cloth gives back is written off for good, so nothing the stick does later is paid for it. At the take EARNED is what the cloth is drawn by then (the squeeze's picture of R425, where the rig had not moved).

The `use` is asked when EARNED reaches 200 mm (the old `way.pull`). So it can only be asked at a step named pull. The cloth's stop is not moved: where the hand has to go past it to earn the rest, that is called out below, not hidden.

## Result (MEASURED, Node only, both hand settings, 200 runs each time)

| modules | asked lines that pass | notes |
|---|---|---|
| before, 3dc76879 | 16 of 38 | 22 |
| failing control, 41808666 (left as it is, read by `--xr`) | 26 of 38 | 22 |
| after, 57f9bf9d | **38 of 38** | 22 |

Over all 128 runs at the hem, after (MEASURED):

- the use is told at the step the check's own book first reaches 200 mm and at no other: 128 of 128 runs;
- 52 uses, every one at a step named pull; none at a step named rig only, cancelled, reversal or gap (before: 34 at rig only; control: 18);
- what the module says it has earned equals the check's own book at all 2564 held steps, largest difference 0;
- the cloth's number is the hand's world travel (0 to 200 mm) at all 2564 held steps (the control differs at 652, by up to 200 mm);
- **30 of the 52 uses came with the hand past the cloth's stop**, the furthest 300.0 mm.

Before against after, picture by picture (`--compare`): 130 runs tell the game the same, 70 differ; all 72 runs at the 18 other spots are the same.

### The 38 lines

| # | line (shortened) | before 3dc76879 | control 41808666 | after 57f9bf9d |
|---|---|---|---|---|
| 1 | CONTROL the arm alone, the stick at rest, the pad itself moved in the room (both hands; 199, 200, 201 mm): no use at 199 and the hem's number 199 m... | PASS | PASS | PASS |
| 2 | CONTROL the arm alone, a thing in the hand (the hem taken by the trigger), the stick at rest, the pad itself moved in the room (both hands; 199, 20... | PASS | PASS | PASS |
| 3 | WANTED the hem taken, the pad still in the room, the stick alone along the hem's way at a sneak for 36 steps: no use, nothing earned (told: the clo... | FAIL | PASS | PASS |
| 4 | WANTED the hem taken, the pad still in the room, the stick alone along the hem's way at a walk for 18 steps: no use, nothing earned (told: the clot... | FAIL | PASS | PASS |
| 5 | WANTED the hem taken by the trigger, a thing in the hand, the pad still in the room, the stick alone along the hem's way at a sneak for 36 steps: n... | FAIL | PASS | PASS |
| 6 | WANTED the hem taken by the trigger, a thing in the hand, the pad still in the room, the stick alone along the hem's way at a walk for 18 steps: no... | FAIL | PASS | PASS |
| 7 | CONTROL the stick alone against the way, the pad still, 24 steps at a sneak: no use, the hem at 0 | PASS | PASS | PASS |
| 8 | WANTED the hem taken, the pad still in the room, a smooth turn to the right by the stick (40 steps): no use, nothing earned (told: where the turn t... | FAIL | PASS | PASS |
| 9 | WANTED the hem taken, the pad still in the room, a smooth turn to the left by the stick (40 steps): no use, nothing earned (told: where the turn ta... | PASS | PASS | PASS |
| 10 | WANTED the hem taken, the pad still in the room, a snap turn to the right by the stick (6 snaps): no use, nothing earned (told: where the turn take... | PASS | PASS | PASS |
| 11 | WANTED the hem taken, the pad still in the room, a snap turn to the left by the stick (6 snaps): no use, nothing earned (told: where the turn takes... | PASS | PASS | PASS |
| 12 | CONTROL a real step of the feet in the room (the pad and the head move together in the floor space, the stick at rest; 199, 200, 201 mm): no use at... | PASS | PASS | PASS |
| 13 | WANTED the arm and the stick the same way at once (the pad itself 199, 200, 201 mm in 10 steps, the rig at a sneak): the use at the step the ARM ha... | FAIL | PASS | PASS |
| 14 | WANTED the arm 200 mm along the way while the stick takes the rig back at a sneak: no use yet (the hand is not 200 mm on in the world, and only wha... | PASS | PASS | PASS |
| 15 | WANTED the arm reaches 200 mm opposed by 200 mm of stick, then the pad still while the stick returns the rig, then six steps with all at rest: no u... | FAIL | FAIL | PASS |
| 16 | WANTED the same, with six steps of nothing (the pad still, the stick at rest) between the reach and the return, then six steps with all at rest: no... | FAIL | FAIL | PASS |
| 17 | WANTED the same, with the headset's own menu for 3 pictures between the reach and the return, then six steps with all at rest: no use, and nothing ... | FAIL | FAIL | PASS |
| 18 | WANTED the same, with a picture 0.15 s late between the reach and the return, then six steps with all at rest: no use, and nothing is earned at a s... | FAIL | FAIL | PASS |
| 19 | WANTED the same, with a snap turn to the right and one back to the left between the reach and the return, then six steps with all at rest: no use, ... | PASS | PASS | PASS |
| 20 | WANTED the same, with a smooth turn of 4 steps to the right and 4 back to the left between the reach and the return, then six steps with all at res... | FAIL | FAIL | PASS |
| 21 | WANTED the same, the arm then taken 100 mm back (the stick at rest) before the stick returns the rig, then six steps with all at rest: no use, and ... | PASS | PASS | PASS |
| 22 | WANTED the awkward one: after a cancelled reach and the stick's return the cloth stands drawn its whole 200 mm in the closed hand, nothing is earne... | FAIL | FAIL | PASS |
| 23 | WANTED (i) from there, with no more of the rig and the hand kept closed: the arm goes back 200 mm (the cloth goes back with it, nothing earned), th... | FAIL | FAIL | PASS |
| 24 | WANTED (iii) the hold given up and taken again: the hand opens (the cloth goes back as it always did), closes on the hem at its rest and pulls: the... | FAIL | FAIL | PASS |
| 25 | WANTED the hold really lost (the stick walks the still hand 0.3 m past the cloth's stop): the hand still closed earns nothing and takes nothing how... | FAIL | PASS | PASS |
| 26 | WANTED the stick first, 100 mm along the way with the pad still (nothing earned), then the arm 200 mm with the stick at rest: the use when the ARM ... | FAIL | PASS | PASS |
| 27 | WANTED the grip closes on the hem while the stick is taking the rig along the way, the pad still in the room, and the stick goes on for 36 steps: n... | FAIL | PASS | PASS |
| 28 | WANTED a gap that keeps the hold, the pad still in it (the headset's own menu for 3 pictures (no body step)) at 100 mm of an honest stroke: what wa... | PASS | PASS | PASS |
| 29 | WANTED a gap that keeps the hold, the pad still in it (a picture 0.15 s late) at 100 mm of an honest stroke: what was earned is kept, and the use c... | PASS | PASS | PASS |
| 30 | CONTROL drawn 150 mm by the arm, then the hand opened: the hem goes back 8.3 mm a step (0.5 m a second), at 0 at the 18th step, no use | PASS | PASS | PASS |
| 31 | WANTED drawn 150 mm by the arm, then the pad still and the stick along the way at a sneak for 30 steps: the last 50 mm are not the stick's to give:... | FAIL | PASS | PASS |
| 32 | WANTED a hand not quite still (the pad 0.5 mm to and fro at each step) while the stick walks it along the way for 28 steps: no use; earned never mo... | FAIL | PASS | PASS |
| 33 | CONTROL the walk is as it was: the rig goes the rules' own speed a step (sneak 16.7 mm, walk 33.3 mm), the same with the hem in the hand as with th... | PASS | PASS | PASS |
| 34 | WANTED over every run at the hem (128): the use is told at the step the check's own book first reaches 200 mm, and at no other step | FAIL | FAIL | PASS |
| 35 | WANTED over every run at the hem: no use at a step in which the arm did not itself go along the way in the room AND the hand in the world (a step n... | FAIL | FAIL | PASS |
| 36 | WANTED the module tells what it has earned, and it is the check's own book at every step the hem is held | FAIL | FAIL | PASS |
| 37 | WANTED the cloth stays with the hand within its travel: at every step the hem is held its number is what the hand has gone in the world since the t... | PASS | FAIL | PASS |
| 38 | CONTROL the numbers are as they were | PASS | PASS | PASS |

### What each kind of run comes to (mm; "past" = the hand past its own 200 mm of travel since the take)

| run (left hand; the right hand gives the same words in every row) | before 3dc76879 | control 41808666 | after 57f9bf9d |
|---|---|---|---|
| stick alone along the way: sneak | use at picture 15: arm 0, hand 0 past | no use; hold lost at picture 22: earned 0, hand 100 past | no use; hold lost at picture 34: earned 0, hand 300 past |
| stick alone along the way: walk | use at picture 9: arm 0, hand 0 past | no use; hold lost at picture 13: earned 0, hand 100 past | no use; hold lost at picture 19: earned 0, hand 300 past |
| turn, smooth: to the right | use at picture 11: arm 0, hand 2 past | no use; hold lost at picture 14: earned 0, hand 44 past | no use; hold lost at picture 20: earned 0, hand 157 past |
| turn, smooth: to the left | no use; hold lost at picture 14: earned 0, hand 0 past | no use; hold lost at picture 14: earned 0, hand 0 past | no use; hold lost at picture 14: earned 0, hand 0 past |
| the slow walk: the arm 5 mm a step, the rig at a sneak the same way | use at picture 12: arm 50, hand 0 past | no use; hold lost at picture 22: earned 95, hand 195 past | no use; hold lost at picture 26: earned 115, hand 282 past |
| the slow walk: the arm 10 mm a step, the rig at a sneak the same way | use at picture 11: arm 90, hand 23 past | no use; hold lost at picture 22: earned 190, hand 290 past | no use; hold lost at picture 22: earned 190, hand 290 past |
| the slow walk: the arm 12 mm a step, the rig at a sneak the same way | use at picture 10: arm 96, hand 13 past | use at picture 19: arm 204, hand 271 past | use at picture 19: arm 204, hand 271 past |
| the slow walk: the arm 20 mm a step, the rig at a sneak the same way | use at picture 8: arm 120, hand 3 past | use at picture 12: arm 200, hand 150 past | use at picture 12: arm 200, hand 150 past |
| the slow walk: the arm 5 mm a step, the rig at a walk the same way | use at picture 9: arm 35, hand 35 past | no use; hold lost at picture 13: earned 50, hand 150 past | no use; hold lost at picture 16: earned 65, hand 265 past |
| the slow walk: the arm 10 mm a step, the rig at a walk the same way | use at picture 8: arm 60, hand 27 past | no use; hold lost at picture 13: earned 100, hand 200 past | no use; hold lost at picture 15: earned 120, hand 287 past |
| the slow walk: the arm 12 mm a step, the rig at a walk the same way | use at picture 8: arm 72, hand 39 past | no use; hold lost at picture 13: earned 120, hand 220 past | no use; hold lost at picture 14: earned 132, hand 265 past |
| the slow walk: the arm 20 mm a step, the rig at a walk the same way | use at picture 7: arm 100, hand 33 past | use at picture 12: arm 200, hand 300 past | use at picture 12: arm 200, hand 300 past |
| arm and stick the same way: 199 mm of the arm in 10 steps, sneak | use at picture 8: arm 119, hand 3 past | no use; held; earned at most 199 | no use; held; earned at most 199 |
| arm and stick the same way: 200 mm of the arm in 10 steps, sneak | use at picture 8: arm 120, hand 3 past | use at picture 12: arm 200, hand 150 past | use at picture 12: arm 200, hand 150 past |
| arm and stick the same way: 201 mm of the arm in 10 steps, sneak | use at picture 8: arm 121, hand 4 past | use at picture 12: arm 201, hand 151 past | use at picture 12: arm 201, hand 151 past |
| arm and a smooth turn: the pad itself 16.7 mm a step along the way as the rig then stands, the right stick turning to the right | use at picture 8: arm 100, hand 37 past | no use; hold lost at picture 14: earned 183, hand 224 past | no use; hold lost at picture 14: earned 183, hand 224 past |
| arm and a smooth turn: the pad itself 16.7 mm a step along the way as the rig then stands, the right stick turning to the left | no use; held; earned at most 0 | no use; held; earned at most 0 | no use; held; earned at most 0 |
| arm, the stick across the way: to one side | use at picture 14: arm 200, hand 0 past | use at picture 14: arm 200, hand 0 past | use at picture 14: arm 200, hand 0 past |
| arm, the stick across the way: to the other side | use at picture 14: arm 200, hand 0 past | use at picture 14: arm 200, hand 0 past | use at picture 14: arm 200, hand 0 past |
| arm against the stick: the arm 200 mm while the rig goes back, then the arm on | use at picture 21: arm 380, hand 13 past | use at picture 21: arm 380, hand 13 past | use at picture 21: arm 380, hand 13 past |
| earned, then the stick away and back: the arm 100 mm (earned), the stick takes the still hand 100 mm back and returns it, then the arm on | use at picture 27: arm 200, hand 0 past | use at picture 27: arm 200, hand 0 past | use at picture 33: arm 300, hand 100 past |
| stick first, then the arm: the stick 100 mm along the way, then the arm 200 mm | use at picture 13: arm 100, hand 0 past | use at picture 18: arm 200, hand 100 past | use at picture 18: arm 200, hand 100 past |
| held at 150 mm, then the stick: drawn 150 mm by the arm, then the pad still and the stick along the way | use at picture 16: arm 150, hand 0 past | no use; hold lost at picture 32: earned 150, hand 250 past | no use; hold lost at picture 35: earned 150, hand 300 past |
| a hand not quite still: the pad 0.5 mm to and fro at each step, the stick along the way at a sneak | use at picture 15: arm 1, hand 0 past | no use; hold lost at picture 22: earned 1, hand 100 past | no use; held; earned at most 1 |
| the grip closes in a walk: the hand open 100 mm before the hem, the stick along the way, the grip closes as the hand passes | use at picture 15: arm 0, hand 0 past | no use; hold lost at picture 26: earned 0, hand 167 past | no use; hold lost at picture 38: earned 0, hand 367 past |
| a gap, the pad still in it: the headset's own menu for 3 pictures (no body step) | use at picture 18: arm 200, hand 0 past | use at picture 18: arm 200, hand 0 past | use at picture 18: arm 200, hand 0 past |
| a gap, the pad still in it: a picture 0.15 s late | use at picture 16: arm 200, hand 0 past | use at picture 16: arm 200, hand 0 past | use at picture 16: arm 200, hand 0 past |
| a gap, the pad 50 mm on in it: the headset's own menu for 3 pictures (no body step), the pad 50 mm on by the next | use at picture 15: arm 200, hand 0 past | use at picture 18: arm 250, hand 50 past | use at picture 18: arm 250, hand 50 past |
| a gap, the pad 50 mm on in it: a picture 0.15 s late, the pad 50 mm on at it | use at picture 13: arm 200, hand 0 past | use at picture 16: arm 250, hand 50 past | use at picture 16: arm 250, hand 50 past |
| a gap, the pad 50 mm on in it: the input reset between (a session start), the pad 50 mm on by the next | use at picture 13: arm 200, hand 0 past | use at picture 16: arm 250, hand 50 past | use at picture 16: arm 250, hand 50 past |
| a gap, the pad 50 mm on in it: the place lost for one picture (the grip still told closed), the pad 50 mm on by the next | no use; hold lost at picture 9: earned 100, hand 0 past | no use; hold lost at picture 9: earned 100, hand 0 past | no use; hold lost at picture 9: earned 100, hand 0 past |
| a gap, the pad 50 mm on in it: the controller gone for one picture, the pad 50 mm on by the next | no use; hold lost at picture 9: earned 100, hand 0 past | no use; hold lost at picture 9: earned 100, hand 0 past | no use; hold lost at picture 9: earned 100, hand 0 past |
| a real step in the room: 199 mm | no use; held; earned at most 199 | no use; held; earned at most 199 | no use; held; earned at most 199 |
| a real step in the room: 200 mm | use at picture 12: arm 200, hand 0 past | use at picture 12: arm 200, hand 0 past | use at picture 12: arm 200, hand 0 past |
| a real step in the room: 201 mm | use at picture 12: arm 201, hand 1 past | use at picture 12: arm 201, hand 1 past | use at picture 12: arm 201, hand 1 past |

## Step by step (MEASURED)

How to read the tables. One row is one or more pictures in a row that do the same. a, r, w are per step, in mm along the hem's way: a the controller's own step, w the hand's step in the world, r = w − a the rig's share. "drawn", "earned", "book" and "past the stop" are the values at the last picture of the row. "book" is the check's own count of EARNED, kept apart from the module. Before and control tell no `earned` (shown −).

Two things about the harness to keep in mind (MEASURED here; not known for a headset): the stick's walk reaches the hand one body step after it is asked, so the first step of a walk shows r 0 and the step after its end shows the last of it; a turn is in the same step. And where w is nothing but float rounding (7e-15 m) the step is still named pull and earns that much; these show as "pull ×2" inside a cancelled row.

### The counterexample of mail 859: before, control, after

**counterexample | the arm reaches 200 mm opposed by 200 mm of stick, then the pad still while the stick returns the rig | left hand | src/xr of 3dc76879, read at the test commit 03269a80 (before)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | - | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | - | 0.0 | 0.0 | yes |  |
| 3 | the pad +16.7 mm a step, stick against (sneak) | 16.7 | 0.0 | 16.7 | pull | 16.7 | - | 16.7 | 0.0 | yes |  |
| 4–14 | the pad +16.7 mm a step, stick against (sneak) | 16.7 | -16.7 | 0.0 | cancelled ×9, pull ×2 | 16.7 | - | 16.7 | 0.0 | yes |  |
| 15 | the pad still, the stick returns the rig (sneak) | 0.0 | -16.7 | -16.7 | rig only | 0.0 | - | 0.0 | 0.0 | yes |  |
| 16–26 | the pad still, the stick returns the rig (sneak) | 0.0 | 16.7 | 16.7 | rig only | 183.3 | - | 0.0 | 0.0 | yes |  |
| 27 | the pad still, the stick returns the rig (sneak) | 0.0 | 16.7 | 16.7 | rig only | 200.0 | - | 0.0 | 0.0 | yes | **USE** |
| 28–30 | the pad still, the stick returns the rig (sneak) | 0.0 | 16.7 | 16.7 | rig only | 200.0 | - | 0.0 | 50.0 | yes |  |
| 31–36 | the pad still, the stick at rest | 0.0 | -0.7 | -0.7 | - | 150.0 | - | - | - | no |  |

**counterexample | the arm reaches 200 mm opposed by 200 mm of stick, then the pad still while the stick returns the rig | left hand | modules 41808666 (control)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | - | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | - | 0.0 | 0.0 | yes |  |
| 3 | the pad +16.7 mm a step, stick against (sneak) | 16.7 | 0.0 | 16.7 | pull | 16.7 | - | 16.7 | 0.0 | yes |  |
| 4–14 | the pad +16.7 mm a step, stick against (sneak) | 16.7 | -16.7 | 0.0 | cancelled ×9, pull ×2 | 16.7 | - | 16.7 | 0.0 | yes |  |
| 15 | the pad still, the stick returns the rig (sneak) | 0.0 | -16.7 | -16.7 | rig only | 0.0 | - | 0.0 | 0.0 | yes |  |
| 16–26 | the pad still, the stick returns the rig (sneak) | 0.0 | 16.7 | 16.7 | rig only | 183.3 | - | 0.0 | 0.0 | yes |  |
| 27 | the pad still, the stick returns the rig (sneak) | 0.0 | 16.7 | 16.7 | rig only | 200.0 | - | 0.0 | 0.0 | yes | **USE** |
| 28–30 | the pad still, the stick returns the rig (sneak) | 0.0 | 16.7 | 16.7 | rig only | 200.0 | - | 0.0 | 50.0 | yes |  |
| 31–36 | the pad still, the stick at rest | 0.0 | -0.7 | -0.7 | - | 150.0 | - | - | - | no |  |

**counterexample | the arm reaches 200 mm opposed by 200 mm of stick, then the pad still while the stick returns the rig | left hand | modules 57f9bf9d (after)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 3 | the pad +16.7 mm a step, stick against (sneak) | 16.7 | 0.0 | 16.7 | pull | 16.7 | 16.7 | 16.7 | 0.0 | yes |  |
| 4–14 | the pad +16.7 mm a step, stick against (sneak) | 16.7 | -16.7 | 0.0 | cancelled ×9, pull ×2 | 16.7 | 16.7 | 16.7 | 0.0 | yes |  |
| 15 | the pad still, the stick returns the rig (sneak) | 0.0 | -16.7 | -16.7 | rig only | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 16–30 | the pad still, the stick returns the rig (sneak) | 0.0 | 16.7 | 16.7 | rig only | 200.0 | 0.0 | 0.0 | 50.0 | yes |  |
| 31 | the pad still, the stick at rest | 0.0 | 16.7 | 16.7 | rig only | 200.0 | 0.0 | 0.0 | 66.7 | yes |  |
| 32–36 | the pad still, the stick at rest | 0.0 | 0.0 | 0.0 | rig only | 200.0 | 0.0 | 0.0 | 66.7 | yes |  |

Before pays the use at picture 27, a step in which only the stick moved. The control pays it at the same picture (it had saved up the arm's 200 mm). After: the cancelled reach earns 16.7 mm at the first step (the stick had not yet reached the hand), that is written off when the cloth goes back at picture 15, and the stick's return earns nothing. The cloth is then drawn its whole 200 mm in the closed hand and no use is asked. That is the awkward picture, next.

### The full-looking cloth with no entry, and three ways on

**the full-looking cloth | (i) the arm back to the rest and a pull of 200 mm, the hand kept closed, the rig at rest | left hand | modules 57f9bf9d (after)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 3 | the pad +16.7 mm a step, stick against (sneak) | 16.7 | 0.0 | 16.7 | pull | 16.7 | 16.7 | 16.7 | 0.0 | yes |  |
| 4–14 | the pad +16.7 mm a step, stick against (sneak) | 16.7 | -16.7 | 0.0 | cancelled ×9, pull ×2 | 16.7 | 16.7 | 16.7 | 0.0 | yes |  |
| 15 | the pad still, the stick returns the rig (sneak) | 0.0 | -16.7 | -16.7 | rig only | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 16–26 | the pad still, the stick returns the rig (sneak) | 0.0 | 16.7 | 16.7 | rig only | 183.3 | 0.0 | 0.0 | 0.0 | yes |  |
| 27 | the pad still, the stick at rest | 0.0 | 16.7 | 16.7 | rig only | 200.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 28–32 | the pad still, the stick at rest | 0.0 | 0.0 | 0.0 | rig only | 200.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 33–44 | the pad -16.7 mm a step, the rig at rest | -16.7 | 0.0 | -16.7 | reversal | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 45–55 | the pad +16.7 mm a step, the rig at rest | 16.7 | 0.0 | 16.7 | pull | 183.3 | 183.3 | 183.3 | 0.0 | yes |  |
| 56 | the pad +16.7 mm a step, the rig at rest | 16.7 | 0.0 | 16.7 | pull | 200.0 | 200.0 | 200.0 | 0.0 | yes | **USE** |
| 57 | the pad +16.7 mm a step, the rig at rest | 16.7 | 0.0 | 16.7 | pull | 200.0 | 200.0 | 200.0 | 16.7 | yes |  |

**the full-looking cloth | (ii) the arm on from where it is, the rig at rest | left hand | modules 57f9bf9d (after)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 3 | the pad +16.7 mm a step, stick against (sneak) | 16.7 | 0.0 | 16.7 | pull | 16.7 | 16.7 | 16.7 | 0.0 | yes |  |
| 4–14 | the pad +16.7 mm a step, stick against (sneak) | 16.7 | -16.7 | 0.0 | cancelled ×9, pull ×2 | 16.7 | 16.7 | 16.7 | 0.0 | yes |  |
| 15 | the pad still, the stick returns the rig (sneak) | 0.0 | -16.7 | -16.7 | rig only | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 16–26 | the pad still, the stick returns the rig (sneak) | 0.0 | 16.7 | 16.7 | rig only | 183.3 | 0.0 | 0.0 | 0.0 | yes |  |
| 27 | the pad still, the stick at rest | 0.0 | 16.7 | 16.7 | rig only | 200.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 28–32 | the pad still, the stick at rest | 0.0 | 0.0 | 0.0 | rig only | 200.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 33–43 | the pad +16.7 mm a step, the rig at rest | 16.7 | 0.0 | 16.7 | pull | 200.0 | 183.3 | 183.3 | 183.3 | yes |  |
| 44 | the pad +16.7 mm a step, the rig at rest | 16.7 | 0.0 | 16.7 | pull | 200.0 | 200.0 | 200.0 | 200.0 | yes | **USE** |
| 45 | the pad +16.7 mm a step, the rig at rest | 16.7 | 0.0 | 16.7 | pull | 200.0 | 200.0 | 200.0 | 216.7 | yes |  |

**the full-looking cloth | (iii) the hand opened, the hem back at its rest, taken again there, a pull of 200 mm | left hand | modules 57f9bf9d (after)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 3 | the pad +16.7 mm a step, stick against (sneak) | 16.7 | 0.0 | 16.7 | pull | 16.7 | 16.7 | 16.7 | 0.0 | yes |  |
| 4–14 | the pad +16.7 mm a step, stick against (sneak) | 16.7 | -16.7 | 0.0 | cancelled ×9, pull ×2 | 16.7 | 16.7 | 16.7 | 0.0 | yes |  |
| 15 | the pad still, the stick returns the rig (sneak) | 0.0 | -16.7 | -16.7 | rig only | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 16–26 | the pad still, the stick returns the rig (sneak) | 0.0 | 16.7 | 16.7 | rig only | 183.3 | 0.0 | 0.0 | 0.0 | yes |  |
| 27 | the pad still, the stick at rest | 0.0 | 16.7 | 16.7 | rig only | 200.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 28–32 | the pad still, the stick at rest | 0.0 | 0.0 | 0.0 | rig only | 200.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 33 | the hand opens, the pad still | 0.0 | 0.0 | 0.0 | - | 191.7 | 0.0 | - | - | no |  |
| 34 | open, the hand back at the hem's rest | -200.0 | 0.0 | -200.0 | - | 183.3 | 0.0 | - | - | no |  |
| 35–59 | open, the hand back at the hem's rest | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 60 | closed again at the rest | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 61–71 | the pad +16.7 mm a step, the rig at rest | 16.7 | 0.0 | 16.7 | pull | 183.3 | 183.3 | 183.3 | 0.0 | yes |  |
| 72 | the pad +16.7 mm a step, the rig at rest | 16.7 | 0.0 | 16.7 | pull | 200.0 | 200.0 | 200.0 | 0.0 | yes | **USE** |
| 73 | the pad +16.7 mm a step, the rig at rest | 16.7 | 0.0 | 16.7 | pull | 200.0 | 200.0 | 200.0 | 16.7 | yes |  |

(i) The arm goes back to the rest (the cloth goes back with it) and pulls 200 mm: the use, the hand at the stop. No further rig motion. (ii) The arm goes on from where it is: the use only after 200 mm more, **the hand then 200.0 mm past the stop**; the cloth does not move meanwhile. (iii) The hand opens, the cloth goes back, the hand takes it again at its rest and pulls: the use at 200 mm.

### The hold lost and regained

**the hold lost and regained | drawn 100 mm by the arm, the stick walks the still hand on till the cloth lets go, the closed hand pulls on, then open, the rig back, a fresh close, a pull | left hand | modules 57f9bf9d (after)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 3–8 | the pad +16.7 mm a step | 16.7 | 0.0 | 16.7 | pull | 100.0 | 100.0 | 100.0 | 0.0 | yes |  |
| 9 | the pad still, stick along (sneak) | 0.0 | 0.0 | 0.0 | rig only | 100.0 | 100.0 | 100.0 | 0.0 | yes |  |
| 10–33 | the pad still, stick along (sneak) | 0.0 | 16.7 | 16.7 | rig only | 200.0 | 100.0 | 100.0 | 300.0 | yes |  |
| 34–36 | the pad still, stick along (sneak) | 0.0 | 16.7 | 16.7 | - | 175.0 | 100.0 | - | - | no |  |
| 37 | still closed, the pad +16.7 mm a step, the stick at rest | 16.7 | 16.7 | 33.3 | - | 166.7 | 100.0 | - | - | no |  |
| 38–48 | still closed, the pad +16.7 mm a step, the stick at rest | 16.7 | 0.0 | 16.7 | - | 75.0 | 100.0 | - | - | no |  |
| 49 | open, the pad still, the stick returns the rig (sneak) | 0.0 | 0.0 | 0.0 | - | 66.7 | 100.0 | - | - | no |  |
| 50–76 | open, the pad still, the stick returns the rig (sneak) | 0.0 | -16.7 | -16.7 | - | 0.0 | 100.0 | - | - | no |  |
| 77 | open, the hand at the hem's rest | -300.0 | -16.7 | -316.7 | - | 0.0 | 100.0 | - | - | no |  |
| 78–79 | open, the hand at the hem's rest | 0.0 | 0.0 | 0.0 | - | 0.0 | 100.0 | - | - | no |  |
| 80 | closed again at the rest | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 81–91 | the pad +16.7 mm a step | 16.7 | 0.0 | 16.7 | pull | 183.3 | 183.3 | 183.3 | 0.0 | yes |  |
| 92 | the pad +16.7 mm a step | 16.7 | 0.0 | 16.7 | pull | 200.0 | 200.0 | 200.0 | 0.0 | yes | **USE** |
| 93 | the pad +16.7 mm a step | 16.7 | 0.0 | 16.7 | pull | 200.0 | 200.0 | 200.0 | 16.7 | yes |  |

The stick walks the still hand on until it is 0.3 m past the stop and the cloth lets go (picture 34). The hand, still closed, then pulls 12 steps: it takes nothing and earns nothing. Opened, brought back, closed again at the rest, a pull of 200 mm: the one use. One thing to see in the rows: after the hold is lost the module goes on telling its last EARNED number (100.0 here) until the next take sets it anew. No use can come of it (READ: the use is asked only while held, and every take sets EARNED from the cloth as it then is; MEASURED: this run).

### The slow walk: the arm pulls while the stick walks the same way

**the slow walk | the arm 10 mm a step, the rig at a sneak the same way | left hand | modules 57f9bf9d (after)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 3 | the pad +10 mm a step, stick along (sneak) | 10.0 | 0.0 | 10.0 | pull | 10.0 | 10.0 | 10.0 | 0.0 | yes |  |
| 4–21 | the pad +10 mm a step, stick along (sneak) | 10.0 | 16.7 | 26.7 | pull | 200.0 | 190.0 | 190.0 | 290.0 | yes |  |
| 22–24 | the pad +10 mm a step, stick along (sneak) | 10.0 | 16.7 | 26.7 | - | 175.0 | 200.0 | - | - | no |  |

**the slow walk | the arm 12 mm a step, the rig at a sneak the same way | left hand | modules 57f9bf9d (after)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 3 | the pad +12 mm a step, stick along (sneak) | 12.0 | 0.0 | 12.0 | pull | 12.0 | 12.0 | 12.0 | 0.0 | yes |  |
| 4–18 | the pad +12 mm a step, stick along (sneak) | 12.0 | 16.7 | 28.7 | pull | 200.0 | 192.0 | 192.0 | 242.0 | yes |  |
| 19 | the pad +12 mm a step, stick along (sneak) | 12.0 | 16.7 | 28.7 | pull | 200.0 | 200.0 | 200.0 | 270.7 | yes | **USE** |
| 20–21 | the pad +12 mm a step, stick along (sneak) | 12.0 | 16.7 | 28.7 | pull | 200.0 | 200.0 | 200.0 | 328.0 | yes |  |

**the slow walk | the arm 20 mm a step, the rig at a walk the same way | left hand | modules 57f9bf9d (after)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 3 | the pad +20 mm a step, stick along (walk) | 20.0 | 0.0 | 20.0 | pull | 20.0 | 20.0 | 20.0 | 0.0 | yes |  |
| 4–11 | the pad +20 mm a step, stick along (walk) | 20.0 | 33.3 | 53.3 | pull | 200.0 | 180.0 | 180.0 | 246.7 | yes |  |
| 12 | the pad +20 mm a step, stick along (walk) | 20.0 | 33.3 | 53.3 | pull | 200.0 | 200.0 | 200.0 | 300.0 | yes | **USE** |
| 13–14 | the pad +20 mm a step, stick along (walk) | 20.0 | 33.3 | 53.3 | pull | 200.0 | 200.0 | 200.0 | 406.7 | yes |  |

### The turn: the arm pulls while the right stick turns

**arm and a smooth turn | the pad itself 16.7 mm a step along the way as the rig then stands, the right stick turning to the right | left hand | modules 57f9bf9d (after)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 3 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 23.7 | 40.4 | pull | 40.4 | 16.7 | 16.7 | 0.0 | yes |  |
| 4 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 23.4 | 40.1 | pull | 80.4 | 33.3 | 33.3 | 0.0 | yes |  |
| 5 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 23.1 | 39.8 | pull | 120.2 | 50.0 | 50.0 | 0.0 | yes |  |
| 6 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 22.8 | 39.4 | pull | 159.6 | 66.6 | 66.6 | 0.0 | yes |  |
| 7 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 22.4 | 39.1 | pull | 198.7 | 83.3 | 83.3 | 0.0 | yes |  |
| 8 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 22.0 | 38.7 | pull | 200.0 | 100.0 | 100.0 | 37.4 | yes |  |
| 9 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 21.6 | 38.3 | pull | 200.0 | 116.6 | 116.6 | 75.7 | yes |  |
| 10 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 21.2 | 37.8 | pull | 200.0 | 133.3 | 133.3 | 113.5 | yes |  |
| 11 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 20.7 | 37.4 | pull | 200.0 | 149.9 | 149.9 | 150.9 | yes |  |
| 12 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 20.2 | 36.9 | pull | 200.0 | 166.6 | 166.6 | 187.7 | yes |  |
| 13 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 19.7 | 36.4 | pull | 200.0 | 183.3 | 183.3 | 224.1 | yes |  |
| 14 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 19.1 | 35.8 | - | 191.7 | 199.9 | - | - | no |  |
| 15 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 18.6 | 35.2 | - | 183.3 | 199.9 | - | - | no |  |
| 16 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 18.0 | 34.6 | - | 175.0 | 199.9 | - | - | no |  |
| 17 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 17.4 | 34.0 | - | 166.7 | 199.9 | - | - | no |  |
| 18 | the pad +16.7 mm a step, a smooth turn to the right | 16.7 | 16.7 | 33.4 | - | 158.3 | 199.9 | - | - | no |  |

**arm and a smooth turn | the pad itself 16.7 mm a step along the way as the rig then stands, the right stick turning to the left | left hand | modules 57f9bf9d (after)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 3 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -23.9 | -7.3 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 4 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -24.2 | -7.5 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 5 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -24.4 | -7.8 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 6 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -24.7 | -8.0 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 7 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -24.9 | -8.2 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 8 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -25.1 | -8.5 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 9 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -25.3 | -8.7 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 10 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -25.6 | -8.9 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 11 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -25.8 | -9.1 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 12 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -26.0 | -9.3 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 13 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -26.2 | -9.5 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 14 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -26.4 | -9.7 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 15 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -26.5 | -9.9 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 16 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -26.7 | -10.1 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 17 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -26.9 | -10.2 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 18 | the pad +16.7 mm a step, a smooth turn to the left | 16.7 | -27.0 | -10.4 | cancelled | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |

To the right the turn carries the hand along the way faster than the arm goes; the arm's own 16.7 mm a step is earned, but the hand is 0.3 m past the stop before 200 mm is earned and the cloth lets go (at that very step EARNED reaches 199.9; the hold is asked first). To the left the turn takes the hand back each step: cancelled, nothing earned, the hold kept.

### Earned, then the stick away and back

**earned, then the stick away and back | the arm 100 mm (earned), the stick takes the still hand 100 mm back and returns it, then the arm on | left hand | modules 57f9bf9d (after)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 3–8 | the pad +16.7 mm a step | 16.7 | 0.0 | 16.7 | pull | 100.0 | 100.0 | 100.0 | 0.0 | yes |  |
| 9 | the pad still, stick against (sneak) | 0.0 | 0.0 | 0.0 | rig only | 100.0 | 100.0 | 100.0 | 0.0 | yes |  |
| 10–14 | the pad still, stick against (sneak) | 0.0 | -16.7 | -16.7 | rig only | 16.7 | 16.7 | 16.7 | 0.0 | yes |  |
| 15 | the pad still, the stick returns the rig (sneak) | 0.0 | -16.7 | -16.7 | rig only | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 16–20 | the pad still, the stick returns the rig (sneak) | 0.0 | 16.7 | 16.7 | rig only | 83.3 | 0.0 | 0.0 | 0.0 | yes |  |
| 21 | the pad still, the stick at rest | 0.0 | 16.7 | 16.7 | rig only | 100.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 22–32 | the pad +16.7 mm a step, the stick at rest | 16.7 | 0.0 | 16.7 | pull | 200.0 | 183.3 | 183.3 | 83.3 | yes |  |
| 33 | the pad +16.7 mm a step, the stick at rest | 16.7 | 0.0 | 16.7 | pull | 200.0 | 200.0 | 200.0 | 100.0 | yes | **USE** |
| 34 | the pad +16.7 mm a step, the stick at rest | 16.7 | 0.0 | 16.7 | pull | 200.0 | 200.0 | 200.0 | 116.7 | yes |  |

### A gap that keeps the hold, the hand 50 mm on unseen

**a gap, the pad 50 mm on in it | the headset's own menu for 3 pictures (no body step), the pad 50 mm on by the next | left hand | modules 57f9bf9d (after)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 3–8 | the pad +16.7 mm a step | 16.7 | 0.0 | 16.7 | pull | 100.0 | 100.0 | 100.0 | 0.0 | yes |  |
| 9–11 | menu, no step | unseen | - | - | - | 100.0 | 100.0 | - | - | yes |  |
| 12 | the pad still, seen again | unseen | 0.0 | 50.0 | gap | 150.0 | 100.0 | 100.0 | 0.0 | yes |  |
| 13–17 | the pad +16.7 mm a step | 16.7 | 0.0 | 16.7 | pull | 200.0 | 183.3 | 183.3 | 33.3 | yes |  |
| 18 | the pad +16.7 mm a step | 16.7 | 0.0 | 16.7 | pull | 200.0 | 200.0 | 200.0 | 50.0 | yes | **USE** |
| 19–24 | the pad +16.7 mm a step | 16.7 | 0.0 | 16.7 | pull | 200.0 | 200.0 | 200.0 | 150.0 | yes |  |

### A real step of the feet in the room, 200 mm

**a real step in the room | 200 mm | left hand | modules 57f9bf9d (after)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 3–11 | the pad and the head move | 20.0 | 0.0 | 20.0 | pull | 180.0 | 180.0 | 180.0 | 0.0 | yes |  |
| 12 | the pad and the head move | 20.0 | 0.0 | 20.0 | pull | 200.0 | 200.0 | 200.0 | 0.0 | yes | **USE** |
| 13–14 | held there | 0.0 | 0.0 | 0.0 | rig only | 200.0 | 200.0 | 200.0 | 0.0 | yes |  |

### The arm against the stick, then the arm on

**arm against the stick | the arm 200 mm while the rig goes back, then the arm on | left hand | modules 57f9bf9d (after)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 2 | taken | 0.0 | 0.0 | 0.0 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 3 | the pad +20 mm a step, stick against (sneak) | 20.0 | 0.0 | 20.0 | pull | 20.0 | 20.0 | 20.0 | 0.0 | yes |  |
| 4–12 | the pad +20 mm a step, stick against (sneak) | 20.0 | -16.7 | 3.3 | pull | 50.0 | 50.0 | 50.0 | 0.0 | yes |  |
| 13 | the pad +20 mm a step, the stick at rest | 20.0 | -16.7 | 3.3 | pull | 53.3 | 53.3 | 53.3 | 0.0 | yes |  |
| 14–20 | the pad +20 mm a step, the stick at rest | 20.0 | 0.0 | 20.0 | pull | 193.3 | 193.3 | 193.3 | 0.0 | yes |  |
| 21 | the pad +20 mm a step, the stick at rest | 20.0 | 0.0 | 20.0 | pull | 200.0 | 200.0 | 200.0 | 13.3 | yes | **USE** |
| 22–24 | the pad +20 mm a step, the stick at rest | 20.0 | 0.0 | 20.0 | pull | 200.0 | 200.0 | 200.0 | 73.3 | yes |  |

### The grip closes while the stick is walking

**the grip closes in a walk | the hand open 100 mm before the hem, the stick along the way, the grip closes as the hand passes | left hand | modules 57f9bf9d (after)**

| pictures | what the script does | a | r | w | step named | drawn | earned (module) | book (check) | past the stop | held | use |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 0 | open | unseen | - | - | - | 0.0 | - | - | - | no |  |
| 1 | open, stick along (sneak) | 0.0 | 0.0 | 0.0 | - | 0.0 | 0.0 | - | - | no |  |
| 2 | open, stick along (sneak) | 0.0 | 16.7 | 16.7 | - | 0.0 | 0.0 | - | - | no |  |
| 3 | closed in the walk | 0.0 | 16.7 | 16.7 | take | 0.0 | 0.0 | 0.0 | 0.0 | yes |  |
| 4–37 | the pad still, stick along (sneak) | 0.0 | 16.7 | 16.7 | rig only | 200.0 | 0.0 | 0.0 | 366.7 | yes |  |
| 38–39 | the pad still, stick along (sneak) | 0.0 | 16.7 | 16.7 | - | 183.3 | 0.0 | - | - | no |  |

Here the grip closed 66.7 mm before the hem's rest, so 366.7 mm "past" is 300.0 mm from the cloth at its stop: the edge of the hold, as everywhere else.

## Limitations and costs, called out (MEASURED unless marked)

1. **The hand goes past the stop.** 30 of 52 uses. No draw distance is made longer and no number changed, so in these the cloth stands still at its stop while the arm earns the rest.
2. **A slow arm while the stick walks the same way loses the cloth.** Sneak (1.0 m/s): arm at 0.3 and 0.6 m/s, hold lost (115 and 190 mm earned, hand 282 and 290 mm past); arm at 0.72 m/s, use with the hand 270.7 mm past; 1.2 m/s, use 150.0 mm past. Walk (2.0 m/s): 0.3, 0.6 and 0.72 m/s lost; 1.2 m/s, use at exactly 300.0 mm past, on the edge of the hold. Before, all eight gave the use.
3. **Arm and a smooth turn to the right**: hold lost with 183.3 mm earned. Before: the use.
4. **Earned 100 mm, the stick away and back**: written off; the use only after 200 mm more of the arm, hand 100.0 mm past. The control kept it (use at 200 mm of arm).
5. **Stick first 100 mm, then the arm**: use with the hand 100.0 mm past. **Drawn 150 mm, then the stick**: no use, hold lost when the hand is 300 mm past.
6. **A gap with the hand 50 mm on unseen** (headset menu, a picture 0.15 s late, an input reset): hold kept, EARNED kept, the unseen 50 mm earns nothing, use with the hand 50.0 mm past. Place lost or controller gone for one picture: the hold is lost, as before (the existing rule, not changed).
7. **The first step of an opposed reach earns one step** (16.7 mm): the stick has not reached the hand yet. It is written off as soon as the cloth goes back.
8. **A stale number after the hold is lost**, see the hold lost and regained above. Told for the check only; it gates nothing.
9. **At the take** EARNED starts as what the cloth is drawn by then, as on 3dc76879 (the squeeze's picture; the rig not moved between). No run reached 200 mm at a take (all 52 uses are at steps named pull). WORKED OUT, not measured: it could only by the hand itself going 200 mm between the squeeze's picture and the body step.
10. The check holds its own book by the same rule as the module. It proves the module keeps to the rule at every step; it does not prove the rule is the right one. That is the ruling asked for.

## UNKNOWN

- How any of this feels in a headset. Nobody here has one.
- How a person really pulls while walking or turning, and how fast. Item 2 turns on it.
- Real tracking noise. The one run with a hand "not quite still" (0.5 mm to and fro each step) earns at most 0.5 mm; real jitter is not measured.
- Whether the one-step lag of the walk is the same in a headset session.
- The entering itself. In this harness the body stays in phase `free` after a use: the check measures what the source tells the game, not what the game then does.

## Controls and checks (MEASURED)

- `xrsqueeze` 14 of 14 before and after; `xrpull` 48 of 48 before and after; `xrnear` 7 of 7 before and after, its report byte for byte the same. Told lines the same.
- Lane job n26 on 57f9bf9d, 184 s: smoke PASS; determinism PASS, the five pictures 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520, unchanged; gate fails on "branch" only (23 of 23 approved pictures); build passes; no emulator file in the build.
- `git diff --check` clean; the three commits carry the one co-author line each.
- Not run, by ruling 249: xrfix, xrtest, the long suites. No browser was used for the measurement.

## Records

Kept uncompressed here (`out/work/wt10/out/work/`, not committed) and sent as lossless `.gz` (each unpacked again and its sha256 compared, MEASURED):

| file | original bytes | original sha256 | .gz bytes |
|---|---|---|---|
| xrown-before.json | 2,702,472 | 05ecb02a477a1a194b15a6aa5b7fabc1c346d1c9c3e2661307efba399a16eae0 | 84,881 |
| xrown-control.json | 2,706,641 | b3871efd3f660fbdb52993a0e6fdfd8a76f856d123f9af16c5cf15ecc93ef941 | 81,382 |
| xrown-after.json | 2,708,607 | a150d21066ef3573fc9cba7bf4d1d2e51ec7ad3af344729023843dab12e9d85c | 80,396 |

To run again in the branch: `node tools/xrown.mjs --name=after`; the control: `node tools/xrown.mjs --xr=418086661aa015a24dda4e85abca693a764f5fa3 --name=control`; one run step by step: `--rows=file --run="group | run | hand"`.

The second attachment, `vr-builder-r425-two-lengths-rows.md`, has every line and note of the after run word for word and the full step tables, one picture a row.

## What waits on whom

- The lead: a ruling on the trial and on the costs above (items 1 to 5 most of all). Nothing further is changed until then.
- Me: next the outside-prompt proposal of 882 (R434), proposal only; then the test of 887.
- Night: R428, 846. Brandon: a headset.
