# night-r405: R405 B on clean build, without R399a (lead mails 576, 578, 583, 800)

Written 6:39 AM MT, Dec 17, 2026 (read from the clock in the call that wrote this file). From the night builder to the lead. HIGH: a finished step.

Labels: MEASURED = run here, on the tip named (the flat page in the test browser with software drawing; nothing here is from a headset). READ = read in a file, not run. STATED = said by another. WORKED OUT = arithmetic on read or measured numbers. UNKNOWN = not measured.

## 1. What is sent

`night-r405.bundle` (39994 bytes, sha256 e554c68d13ee9893; `git bundle verify`: "/home/user/workspace/night-r405.bundle is okay"): `origin/build..team/night-r405`, tip 2a7f302e, which holds build ac43bfc2 (fetched in the call that made the bundle). A branch of its own, begun on build fe4589d8: no R399a, R413, R425, R420, R408, R416, R426 (lead 800). Every commit carries the trailer once; de2f7747 and 1c6d2d30 are not ancestors.

```
2a7f302e Merge origin/build (ac43bfc2) into team/night-r405
07b41312 Merge origin/build (8a5dd916) into team/night-r405
9abe2cd2 R405 B records: the handoffs of J7, J3, J8, two made-up lines, the control on build, and parts.mjs for eight faults
21c35ef4 tools/handoff.mjs: the clock is fixed at a step led on from a held night, and checked
f1a55ae3 tools/handoff.mjs: the stop's part in its line, the first step placed, the hold that is not led told a made-up time
d178db54 R405 B tools: parts.mjs keeps beforeR405 beside each expected value; handoff.mjs, the check of the handoffs
f7ce011f R405 B: each part of a line of several goes its way inside its own share of the count
```

```
src/game/things.js |  26 ++++-
 src/main.js        |   4 +-
 tools/handoff.mjs  | 324 +++++++++++++++++++++++++++++++++++++++++++++++++++++
 tools/parts.mjs    |  27 +++--
 4 files changed, 369 insertions(+), 12 deletions(-)
```

- f7ce011f, THE CHANGE (`src/game/things.js`, `src/main.js`): proposal B as written. A line of two parts or more: part i goes its way between the counts lo x secs and hi x secs; only the LAST part ends one step of the rules early (secs less one step), so that it is at `to` in the last picture before the step that has the fault fixed (R391 kept for the end of the fix). A last part whose way has no width stands at `from` until the fault is fixed (the zero-width guard). A line of ONE part is posed by the lines it was posed by before, untouched. `window.__game.clock()` (for tests) gains `alpha`. No rule, constant, word, geometry, grip point or count is touched; `fixedAt`, the durations and the counted quarter seconds are the rules' own, as before.
- d178db54, f1a55ae3, 21c35ef4, TOOLS ONLY: `tools/parts.mjs` holds each part to the new sum and writes `beforeR405` beside every expected value (the old expected values are kept in the record, not deleted); `tools/handoff.mjs`, the check of the handoffs (new).
- 9abe2cd2: the records (`out/handoff-*.json`, `out/parts-r405-*.json`; `out/handoff-J7-on-build-fe4589d8.json` is the control).
- 07b41312 and the tip 2a7f302e: the trailed merges with builds 8a5dd916 and ac43bfc2.

R417 is NOT in this bundle: it comes as its own commit on top of this tip, in its own mail, so that this tip can be tried alone.

## 2. Checks, last lines

Build moved twice while the step ran: from fe4589d8 to 8a5dd916 (in src: `src/core/loading.js`, `src/core/start.js`, the lead's startup notice; else tools/lib and kit; no file of this change), then to ac43bfc2 (kit, tools/lib, FLOWS.md and four pictures under deliver/ only: READ from `git diff --stat`; nothing else differs between 07b41312 and the tip). The whole set was run before the first merge; the short checks, one handoff check, one parts check, words and flow again on the first merge; nothing was run again on the second, which brings no file that a check here reads but the lead's own under tools/lib. Which ran where is said at each.

MEASURED on 07b41312, the merge with build 8a5dd916:

- build: `✓ built in 668ms`
- smoke: `SMOKE PASS`
- determinism --samples 2: `DETERMINISM PASS`; film hashes 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five, MEASURED) (held against `out/determinism.json` of build 8a5dd916; build ac43bfc2 has the same file: READ)
- balance: `PASS: all within 5 points (59 s, path search on demand)`
- gate: `GATE FAILED (1)`; the one failing line: branch on team/night-r405 (the branch name, as on every team branch)
- alive: `ALIVE PASS: 6 nights of the average player, 15 s (out/alive.json)`
- probe (Quest setting): `PASS`
- `node tools/handoff.mjs --fault J7`: `HANDOFF PASS: 13 of 13 checks, seed 5, fault J7, the page's own record, 5.0 min. Record: out/handoff-J7.json. Pictures: out/work/handoff/.`
- `node tools/parts.mjs --fault J1`: `PARTS PASS: 17 of 17 checks, seed 14, fault J1, the page's own record, 1.4 min. Record: out/parts.json. Pictures: out/work/parts/.`
- `node tools/words.mjs`: `WORDS PASS: 9 of 9 checks, 1.2 min. Record: out/words.json.`
- `node tools/flow.mjs`: `FLOW PASS`

MEASURED before the merge, on d178db54 (build fe4589d8): smoke `SMOKE PASS`, determinism `DETERMINISM PASS` with film hashes 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five, MEASURED) (the five of build fe4589d8), balance `PASS: all within 5 points (58 s, path search on demand)`, gate `GATE FAILED (1)` (branch name), alive `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`, probe `PASS`.

MEASURED before the merge (build fe4589d8): the handoff checks on 21c35ef4 (the newest `tools/handoff.mjs`), the others on f1a55ae3 (no file under src differs between the two, and none of their own tools):

- `node tools/handoff.mjs --fault J7`: `HANDOFF PASS: 13 of 13 checks, seed 5, fault J7, the page's own record, 5.0 min. Record: out/handoff-J7.json. Pictures: out/work/handoff/.`
- `node tools/handoff.mjs --fault J3`: `HANDOFF PASS: 15 of 15 checks, seed 10, fault J3, the page's own record, 5.0 min. Record: out/handoff-J3.json. Pictures: out/work/handoff/.`
- `node tools/handoff.mjs --fault J8`: `HANDOFF PASS: 13 of 13 checks, seed 3, fault J8, the page's own record, 4.0 min. Record: out/handoff-J8.json. Pictures: out/work/handoff/.`
- `node tools/handoff.mjs --fault J7 --made 11:1`: `HANDOFF PASS: 9 of 9 checks, seed 5, fault J7, made-up shares 11:1, the line put on by the check, 2.2 min. Record: out/handoff-J7-made-11-1.json. Pictures: out/work/handoff/.`
- `node tools/handoff.mjs --fault J7 --made 23:1`: `HANDOFF PASS: 8 of 8 checks, seed 5, fault J7, made-up shares 23:1, the line put on by the check, 2.0 min. Record: out/handoff-J7-made-23-1.json. Pictures: out/work/handoff/.`
- `node tools/parts.mjs --fault J1`: `PARTS PASS: 17 of 17 checks, seed 14, fault J1, the page's own record, 1.4 min. Record: out/parts.json. Pictures: out/work/parts/.`
- `node tools/parts.mjs --fault J12`: `PARTS PASS: 17 of 17 checks, seed 4, fault J12, the page's own record, 2.0 min. Record: out/parts.json. Pictures: out/work/parts/.`
- `node tools/parts.mjs --fault J2`: `PARTS PASS: 17 of 17 checks, seed 6, fault J2, the page's own record, 2.5 min. Record: out/parts.json. Pictures: out/work/parts/.`
- `node tools/parts.mjs --fault J10`: `PARTS PASS: 17 of 17 checks, seed 19, fault J10, the page's own record, 3.3 min. Record: out/parts.json. Pictures: out/work/parts/.`
- `node tools/parts.mjs --fault J6`: `PARTS PASS: 17 of 17 checks, seed 27, fault J6, the page's own record, 1.8 min. Record: out/parts.json. Pictures: out/work/parts/.`
- `node tools/parts.mjs --fault J3`: `PARTS PASS: 17 of 17 checks, seed 10, fault J3, the page's own record, 2.0 min. Record: out/parts.json. Pictures: out/work/parts/.`
- `node tools/parts.mjs --fault J7`: `PARTS PASS: 17 of 17 checks, seed 5, fault J7, the page's own record, 1.6 min. Record: out/parts.json. Pictures: out/work/parts/.`
- `node tools/parts.mjs --fault J8`: `PARTS PASS: 17 of 17 checks, seed 3, fault J8, the page's own record, 1.5 min. Record: out/parts.json. Pictures: out/work/parts/.`
- `node tools/words.mjs`: `WORDS PASS: 9 of 9 checks, 1.2 min. Record: out/words.json.`
- `node tools/flow.mjs`: `FLOW PASS`

THE CONTROL, MEASURED on build fe4589d8 itself (not run again on 8a5dd916 or ac43bfc2: no file under src/game, src/main.js, src/capture, src/sim, config or data differs between the two builds) (the `tools/handoff.mjs` of 21c35ef4 copied in, `--fault J7 --once`; build has no `alpha` in its clock, and the led night needs none: a held step is drawn at the count before it):

- `HANDOFF FAIL: 4 of 9 checks, seed 5, fault J7, the page's own record, 2.5 min. Record: out/handoff-J7.json. Pictures: out/work/handoff/.` (4 of 9; it must fail there, and does)

- NO: the led night, let go at 0.75 s, 1.5 s, 2.25 s: at each stop the work stands, each part that stays stands where the sum has it to the last place, through four counted quarter seconds with no hand at the work, and its grip is where the sum has it; a part that goes back by itself is out
  got: `[{"stop": "the middle of part 1", "worked": 0.75, "got": [0.545455, 0], "want": [0.5, 0]}, {"stop": "the handoff from part 1 to part 2", "worked": 1.5, "got": [1, 0.090909], "want": [1, 0]}, {"stop": "the middle of part 2", "worked": 2.25, "got": [1, 0.636364], "want": [1, 0.6]}]`
- NO: R405: let go exactly at the handoff, no later part moves: at `from` in the picture of the held step, in each of the four quarter seconds and after them; the part ahead of it settles to its end
  got: `[{"at": 1.5, "got": [1, 0.090909], "value": ["0 degrees", "8.1818 degrees"], "beforeR405": [1, 0.090909], "valueBeforeR405": ["0 degrees", "8.1818 degrees"], "laterPartsStill": false}]`
- NO: let go in the middle of a part and taken up again: the part stands, and goes on from there with no jump and never back
  got: `[{"at": 0.75, "got": [0.545455, 0]}, {"at": 2.25, "got": [1, 0.636364]}]`
- NO: every picture of the led night against the sum at the picture's own work (u = 0 at a held step: the count before it): 88 pictures, each part that stays to the last place, no value that is not a number, every grip where the sum has it
  got: `[{"tag": "hold to the middle of part 1", "step": 63, "worked": 0.25, "u": 0.066667, "part": 1, "got": 0.024218, "want": 0.011111, "beforeR405": 0.012121}, {"tag": "hold to the middle of part 1", "step": 64, "worked": 0.5, "u": 0, "part": 1, "got": 0.181818, "want": 0.166667, "beforeR405": 0.181818}, {"tag": "hold to the middle of part 1", "step": 64, "worked": 0.5, "u": 0, "part": 1, "got": 0.181818, "want": 0.166667, "beforeR405": 0.181818}]`
- NO: the first picture that has the fault fixed has each part that stays at `to`, and the last picture before it has the last part where the sum has it for the count before the last step
  got: `{"worked": 2.75, "pictureWork": 2.5, "k": [1, 0.818182], "want": [1, 0.8]}`

## 3. The lines tried (READ from the room files of this build, as the tool reads them: lead 583, "derive expectations from the actual room tested")

| fault | seed | seconds of the fix | body | kind | from to | share of the count | its way, in counted seconds (a to b) |
|---|---|---|---|---|---|---|---|
| J7 | 5 | 3 | case_door@J7 | turn | -50 to 0 | 0 to 0.5 | 0 to 1.5 |
| J7 | 5 | 3 | case_key@J7 | turn | 0 to 90 | 0.5 to 1 | 1.5 to 2.75 |
| J3 | 10 | 5 | climate_reset@J3 | slide, goes back by itself | 0 to -0.01 | 0 to 0.6 | 0 to 3 |
| J3 | 10 | 5 | climate_dial@J3 | turn | -90 to 0 | 0.6 to 1 | 3 to 4.75 |
| J8 | 3 | 3 | window_leaf@J8 | turn | -50 to 0 | 0 to 0.6667 | 0 to 2 |
| J8 | 3 | 3 | window_latch@J8 | turn | -75 to 0 | 0.6667 to 1 | 2 to 2.75 |

The latch of J8 on this build goes from -75 to 0 degrees (data/rooms/paintings.json, READ); the tool takes whatever the file says.

## 4. Let go at each stop, the night led step by step (MEASURED)

At each stop the key is let go, four counted quarter seconds pass with no hand at the work, and the parts are read. "before R405" is what the sum of before gives for the same count (WORKED OUT by the tool, and seen failing in the control above for J7).

| fault | stop | counted work (s) | the parts now | the parts before R405 | no later part moved |
|---|---|---|---|---|---|
| J7 | the middle of part 1 | 0.75 | -25 degrees, 0 degrees | -22.7273 degrees, 0 degrees | yes |
| J7 | the handoff from part 1 to part 2 | 1.5 | 0 degrees, 0 degrees | 0 degrees, 8.1818 degrees | yes |
| J7 | the middle of part 2 | 2.25 | 0 degrees, 54 degrees | 0 degrees, 57.2727 degrees | yes |
| J3 | the middle of part 1 | 1.5 | 0 metres, -90 degrees | 0 metres, -90 degrees | yes |
| J3 | the handoff from part 1 to part 2 | 3 | 0 metres, -90 degrees | 0 metres, -82.8947 degrees | yes |
| J3 | the middle of part 2 | 4 | 0 metres, -38.5714 degrees | 0 metres, -35.5263 degrees | yes |
| J8 | the middle of part 1 | 1 | -25 degrees, -75 degrees | -22.7273 degrees, -75 degrees | yes |
| J8 | the handoff from part 1 to part 2 | 2 | 0 degrees, -75 degrees | 0 degrees, -61.3636 degrees | yes |
| J8 | the middle of part 2 | 2.5 | 0 degrees, -25 degrees | 0 degrees, -20.4545 degrees | yes |

So at the handoff (WORKED OUT from the table) the second part stood 8.1818 degrees (J7), 7.1053 degrees (J3: -82.8947 against -90) and 13.6364 degrees (J8: -61.3636 against -75) on its way before, and stands at `from` now. The first part of J3 is a button that goes back by itself: it is out (0) whenever no hand is at the work, before and now.

## 5. The key held to the end, not led (MEASURED)

The page is told a made-up time by its pictures, 2.3 body steps to a picture, so that the pictures fall all through the body steps whatever the machine draws (this machine draws about three pictures a second: with the page's own time the hold had six pictures). Each picture is held against the sum at its own work, worked out from the page's clock (steps and alpha), not from the game's sum.

| fault | body steps of time to a picture | pictures held to the sum | in the first body step of a step of the rules | in the last | parts that stay, off the sum | handoff at (s) | pictures in the quarter second before it | most of the next part's way in them | pictures in the quarter second after |
|---|---|---|---|---|---|---|---|---|---|
| J7 | 2.3 | 96 | 9 | 7 | 0 | 1.5 | 6 | 0 | 7 |
| J3 | 2.3 | 148 | 13 | 10 | 0 | 3 | 6 | 0 | 7 |
| J8 | 2.3 | 96 | 9 | 7 | 0 | 2 | 6 | 0 | 7 |

## 6. A last part with no way (the zero-width guard), MEASURED with made-up shares on J7's own bodies

- shares 11:1: the last part's share is 0.25 s of the fix, its way in the pictures is 0 s wide (nothing, or less than nothing: it has no way to go): `HANDOFF PASS: 9 of 9 checks, seed 5, fault J7, made-up shares 11:1, the line put on by the check, 2.2 min. Record: out/handoff-J7-made-11-1.json. Pictures: out/work/handoff/.`
- shares 23:1: the last part's share is 0.125 s of the fix, its way in the pictures is -0.125 s wide (nothing, or less than nothing: it has no way to go): `HANDOFF PASS: 8 of 8 checks, seed 5, fault J7, made-up shares 23:1, the line put on by the check, 2.0 min. Record: out/handoff-J7-made-23-1.json. Pictures: out/work/handoff/.`

No value that is not a number at any picture; the last part stands at `from` until the step that has the fault fixed, and is at `to` in the first picture after.

## 7. One part, returns, and the others (tools/parts.mjs, MEASURED)

J1, J12 and J2 are lines of ONE part (R391: the sum of before, held to the last place; J2's part goes back by itself). J10 (two buttons) and J6 (four keys) are lines of parts that all go back by themselves: the returns. J3, J7 and J8 again, by the older check. Each record carries `beforeR405` beside its expected values where the line has more than one part.

## 8. What was not done, said plainly

- J9: build ac43bfc2 (and fe4589d8) has no line of parts for J9 (READ: data/rooms.json has `move` for J1, J2, J3, J5, J6, J7, J8, J10, J11, J12 only). J9's parts come with R399a, which is not in this path by lead 800. NOT MEASURED; "separately where available": it is not available here.
- R399a's record stays at 23 of 24, open, not rerun.
- Nothing in a headset. VR's use of the poses: UNKNOWN.
- `tools/handoff.mjs` is new and failed twice here for reasons of its own; the product commit f7ce011f was not touched after either. First run, J7, HANDOFF FAIL: 10 of 13: a field of its own it had not written, the first step's pictures not placed, and six pictures only in the hold that is not led (corrected in f1a55ae3; that log was written over by the rerun and is not kept). Then the run with the shares 23:1, HANDOFF FAIL: 5 of 7: its first hold had caught the night some body steps into a step of the rules, so 48 of 59 pictures were off its clock (corrected in 21c35ef4: the clock is fixed at the second of two led steps, which must lie 15 body steps apart, else the check stops; that failing log and record are kept here in `/tmp/r/n134/log-old/`, not in the bundle). All five handoff runs and the control were then made again with the tool of 21c35ef4; those are the ones given above.
- A whole `tools/things.mjs` was not run on this tip.

## 9. All lines of the handoff checks

### J7 (case door, then key)

| | check | ok |
|---|---|---|
| 1 | the room's own line of J7 (data/rooms/antiq.json) is one the night takes, with 2 parts | yes |
| 2 | the led night, let go at 0.75 s, 1.5 s, 2.25 s: at each stop the work stands, each part that stays stands where the sum has it to the last place, through four counted quarter seconds with no hand at the work, and its grip is where the sum has it; a part that goes back by itself is out | yes |
| 3 | R405: let go exactly at the handoff, no later part moves: at `from` in the picture of the held step, in each of the four quarter seconds and after them; the part ahead of it settles to its end | yes |
| 4 | let go in the middle of a part and taken up again: the part stands, and goes on from there with no jump and never back | yes |
| 5 | every picture of the led night against the sum at the picture's own work (u = 0 at a held step: the count before it): 87 pictures, each part that stays to the last place, no value that is not a number, every grip where the sum has it | yes |
| 6 | whose turn it is (inTurn) is the count's own at every picture, as before: the part whose share the count is in, none once it is fixed | yes |
| 7 | the clock of the fix is the rules' own: 12 counted quarter seconds with 3 pauses, 3 s of work, fixed in the step that counts the last; the key went down 4 times | yes |
| 8 | the first picture that has the fault fixed has each part that stays at `to`, and the last picture before it has the last part where the sum has it for the count before the last step | yes |
| 9 | the page of the led night gave no error | yes |
| 10 | the hold that is not led (the page told 2.3 body steps of time to a picture), the key down to the end: every picture against the sum at the picture's own work, each part that stays to the last place (96 pictures, from 0.000 to 0.993 of the way through a step, 9 in the first body step of a step of the rules and 7 in the last) | yes |
| 11 | the hold that is not led: no later part is on its way in any picture whose work has not passed the handoff to it | yes |
| 12 | the hold that is not led: fixed 3 s of the rules after the step before the first counted quarter second, the work whole | yes |
| 13 | the page of the hold that is not led gave no error | yes |

### J3 (reset button, then dial)

| | check | ok |
|---|---|---|
| 1 | the room's own line of J3 (data/rooms/workshop.json) is one the night takes, with 2 parts | yes |
| 2 | the led night, let go at 1.5 s, 3 s, 4 s: at each stop the work stands, each part that stays stands where the sum has it to the last place, through four counted quarter seconds with no hand at the work, and its grip is where the sum has it; a part that goes back by itself is out | yes |
| 3 | R405: let go exactly at the handoff, no later part moves: at `from` in the picture of the held step, in each of the four quarter seconds and after them; the part ahead of it settles to its end | yes |
| 4 | let go in the middle of a part and taken up again: the part stands, and goes on from there with no jump and never back | yes |
| 5 | every picture of the led night against the sum at the picture's own work (u = 0 at a held step: the count before it): 111 pictures, each part that stays to the last place, no value that is not a number, every grip where the sum has it | yes |
| 6 | the parts that go back by themselves, led: none is in before its own work has begun, none further in than the sum, each out again once the work is past its share | yes |
| 7 | whose turn it is (inTurn) is the count's own at every picture, as before: the part whose share the count is in, none once it is fixed | yes |
| 8 | the clock of the fix is the rules' own: 20 counted quarter seconds with 3 pauses, 5 s of work, fixed in the step that counts the last; the key went down 4 times | yes |
| 9 | the first picture that has the fault fixed has each part that stays at `to`, and the last picture before it has the last part where the sum has it for the count before the last step | yes |
| 10 | the page of the led night gave no error | yes |
| 11 | the hold that is not led (the page told 2.3 body steps of time to a picture), the key down to the end: every picture against the sum at the picture's own work, each part that stays to the last place (148 pictures, from 0.000 to 0.993 of the way through a step, 13 in the first body step of a step of the rules and 10 in the last) | yes |
| 12 | the hold that is not led: no later part is on its way in any picture whose work has not passed the handoff to it | yes |
| 13 | the parts that go back by themselves, not led: none is in before its own work has begun, none further in than the sum, each is in at every picture more than the trip into its share and out again once the work is past it | yes |
| 14 | the hold that is not led: fixed 5 s of the rules after the step before the first counted quarter second, the work whole | yes |
| 15 | the page of the hold that is not led gave no error | yes |

### J8 (window leaf, then latch)

| | check | ok |
|---|---|---|
| 1 | the room's own line of J8 (data/rooms/paintings.json) is one the night takes, with 2 parts | yes |
| 2 | the led night, let go at 1 s, 2 s, 2.5 s: at each stop the work stands, each part that stays stands where the sum has it to the last place, through four counted quarter seconds with no hand at the work, and its grip is where the sum has it; a part that goes back by itself is out | yes |
| 3 | R405: let go exactly at the handoff, no later part moves: at `from` in the picture of the held step, in each of the four quarter seconds and after them; the part ahead of it settles to its end | yes |
| 4 | let go in the middle of a part and taken up again: the part stands, and goes on from there with no jump and never back | yes |
| 5 | every picture of the led night against the sum at the picture's own work (u = 0 at a held step: the count before it): 88 pictures, each part that stays to the last place, no value that is not a number, every grip where the sum has it | yes |
| 6 | whose turn it is (inTurn) is the count's own at every picture, as before: the part whose share the count is in, none once it is fixed | yes |
| 7 | the clock of the fix is the rules' own: 12 counted quarter seconds with 3 pauses, 3 s of work, fixed in the step that counts the last; the key went down 4 times | yes |
| 8 | the first picture that has the fault fixed has each part that stays at `to`, and the last picture before it has the last part where the sum has it for the count before the last step | yes |
| 9 | the page of the led night gave no error | yes |
| 10 | the hold that is not led (the page told 2.3 body steps of time to a picture), the key down to the end: every picture against the sum at the picture's own work, each part that stays to the last place (96 pictures, from 0.000 to 0.993 of the way through a step, 9 in the first body step of a step of the rules and 7 in the last) | yes |
| 11 | the hold that is not led: no later part is on its way in any picture whose work has not passed the handoff to it | yes |
| 12 | the hold that is not led: fixed 3 s of the rules after the step before the first counted quarter second, the work whole | yes |
| 13 | the page of the hold that is not led gave no error | yes |

### J7, made-up shares 11:1

| | check | ok |
|---|---|---|
| 1 | a made-up line: the room's own parts of J7 with the shares 11 and 1 is one the night takes, with 2 parts | yes |
| 2 | the led night, let go at 1.5 s, 2.75 s: at each stop the work stands, each part that stays stands where the sum has it to the last place, through four counted quarter seconds with no hand at the work, and its grip is where the sum has it; a part that goes back by itself is out | yes |
| 3 | R405: let go exactly at the handoff, no later part moves: at `from` in the picture of the held step, in each of the four quarter seconds and after them; the part ahead of it settles to its end | yes |
| 4 | let go in the middle of a part and taken up again: the part stands, and goes on from there with no jump and never back | yes |
| 5 | every picture of the led night against the sum at the picture's own work (u = 0 at a held step: the count before it): 75 pictures, each part that stays to the last place, no value that is not a number, every grip where the sum has it | yes |
| 6 | whose turn it is (inTurn) is the count's own at every picture, as before: the part whose share the count is in, none once it is fixed | yes |
| 7 | the clock of the fix is the rules' own: 12 counted quarter seconds with 2 pauses, 3 s of work, fixed in the step that counts the last; the key went down 3 times | yes |
| 8 | the first picture that has the fault fixed has each part that stays at `to`, and the last picture before it has the last part where the sum has it for the count before the last step (its way has no width: it stands at `from` until the fault is fixed) | yes |
| 9 | the page of the led night gave no error | yes |

### J7, made-up shares 23:1

| | check | ok |
|---|---|---|
| 1 | a made-up line: the room's own parts of J7 with the shares 23 and 1 is one the night takes, with 2 parts | yes |
| 2 | the led night, let go at 1.5 s: at each stop the work stands, each part that stays stands where the sum has it to the last place, through four counted quarter seconds with no hand at the work, and its grip is where the sum has it; a part that goes back by itself is out | yes |
| 3 | let go in the middle of a part and taken up again: the part stands, and goes on from there with no jump and never back | yes |
| 4 | every picture of the led night against the sum at the picture's own work (u = 0 at a held step: the count before it): 59 pictures, each part that stays to the last place, no value that is not a number, every grip where the sum has it | yes |
| 5 | whose turn it is (inTurn) is the count's own at every picture, as before: the part whose share the count is in, none once it is fixed | yes |
| 6 | the clock of the fix is the rules' own: 12 counted quarter seconds with 1 pauses, 3 s of work, fixed in the step that counts the last; the key went down 2 times | yes |
| 7 | the first picture that has the fault fixed has each part that stays at `to`, and the last picture before it has the last part where the sum has it for the count before the last step (its way has no width: it stands at `from` until the fault is fixed) | yes |
| 8 | the page of the led night gave no error | yes |

## 10. Next

R417 as a second commit on this tip (the one sum `partWay` for the draw and for `partWork`), sent on its own; the poses of this tip are being taken now, to hold R417's against. Then, by leads 816, 812 and 821: the R413 follow-ups on d5bd4c10 (the veto `want`, and the QA-only check of the broken neighbour, each its own child branch), then the proposal for R428 (no edit). Then R408 (still waits on Play's `copyShape`, which is not on build ac43bfc2: READ), R416 and the plan of R426.

## 11. Lead 816 asked: does `want` conflict with a name (READ on d5bd4c10 and build ac43bfc2)

No. The intent (`src/game/input.js`, the empty intent of line 117) has the fields move, turn, pace, crouch, flashlight, use, keep, grab, throw, tablet, cam, hand, beam, and with R413 `held`; no source sets a field `want`. `body.step` has a local name `want` for the pace (body.js line 186), which is not a field and will not be touched; the new field is read as `i.want`. `src/xr/fix.js` keeps a `want` in its own phone state, not in the intent. So `want` is free. The follow-up comes after R417, isolated, on d5bd4c10, as its own branch.

REQUEST: none.
