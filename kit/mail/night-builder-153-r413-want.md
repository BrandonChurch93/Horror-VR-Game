# Night 153: R413, `want`: a veto on the grab (lead mail 816)

Night builder, written 8:18 AM MT, Thursday December 17, 2026. Labels: MEASURED (run here, on the commit named), READ, WORKED OUT, STATED, UNKNOWN.

## What is sent

`night-r413-want.bundle` (85373 bytes, sha256 6e4048bdba629337...; `/home/user/workspace/night-r413-want.bundle is okay`): `origin/build..team/night-r413-want`, tip **a4428c60**, on build **6d15be6a**.

```
a4428c60017a5f51b6822402730d26f457221bc4 refs/heads/team/night-r413-want
```

Commits in it (newest first):

```
a4428c60 Merge origin/build (6d15be6a) into team/night-r413-want
5c5092d4 Records: grab want on the merge with build 47efa438 (PASS 20 of 20; control FAIL 14 of 20)
577d23ad tools/grabwant.mjs: the two lines of the moving trials each have their own list of faults
b7282081 Merge origin/build (47efa438) into team/night-r413-want
b97d2d19 Records of want: out/grabwant.json, and the control on the body as it was
a1d57b01 tools: grabwant.mjs, the check of want (tools only)
db0e8ad0 R413: a grab may say which thing the hand was offered (want), and the body can only refuse
d5bd4c10 R413 records again, on the merge with build fe4589d8
384a0647 Merge origin/build (fe4589d8) into team/night-r413
5597e098 Merge origin/build (2160ce22) into team/night-r413
7b8fe785 Merge origin/build (14928ad7) into team/night-r413
612dc9c8 Merge origin/build (3c3e5484) into team/night-r413
98ee3772 Record: the hand anchor and body.takeable(), in Node and on the page (out/handanchor.json)
24daf672 tools/handanchor.mjs: body.takeable() checked against the body's own choice, and the page part read at every step
e5fdeaba Merge origin/build (7fb104ea) into team/night-r413
3858cca5 Merge origin/build (120fa459) into team/night-r413
448f9cf2 R413: body.takeable(), the thing a grab would take up from where the body stands (read only); a thing's height over the floor in the readback
c1c03f7a tools/handanchor.mjs: the hand anchor checked in Node against the body as it was, and (--page) on the page
66e930e0 R413, Night's half: a thing says how tall it is and whether it is in the air; a source may say where its foot is in the hand
```

- Everything up to and with **d5bd4c10** is Night 150 (R413) as sent, unchanged.
- **db0e8ad0** is the change: one line of `src/game/body.js` and a comment in `src/game/input.js`. It is a child of d5bd4c10.
- **a1d57b01** and **577d23ad** are tools only (`tools/grabwant.mjs`). **b97d2d19** is the records on d5bd4c10, the isolated tip of lead 816. **b7282081** is the merge with build 47efa438, and **5c5092d4** is the records again on that merge (with the tools fix 577d23ad). **a4428c60** is the merge with build 6d15be6a, which came while the checks ran.
- Not in it: R405 B, R417, R399a, R425, R420, R408, R416, R426, and the QA-only follow-up of lead 812 (its own child of d5bd4c10, next mail).

The whole change in the body:

```
-    if (i.grab && s.holding < 0) { const m = nearestThrowable(); if (m) { s.holding = m.i; m.moved = true; } }
+    // Lead mail 816 (R413): a source may say with its grab which thing its hand was offered (`want`: the thing's number in
+    // makers, from 0). The body, its feet moved, still makes its own choice, the only one there is; `want` can only refuse it:
+    // with a `want` that is not that very number nothing is taken at this step (another thing, a thing the body has no choice
+    // of, a number out of the list, anything that is not a number). No `want` at all (keys and mouse, the players of the
+    // balance, the film): as before.
+    if (i.grab && s.holding < 0) { const m = nearestThrowable(); if (m && (i.want === undefined || i.want === m.i)) { s.holding = m.i; m.moved = true; } }
```

## The build moved while the checks ran

- The checks below were run on 577d23ad, which is merged with build 47efa438. Build 6d15be6a came after.
- READ (`git diff --name-only 47efa438 6d15be6a`): it brings `FLOWS.md`, four pictures, files of `kit/` and two new files in `tools/lib/` (`tablet-sheet-check.mjs`, `tablet-sheet-layout.mjs`). MEASURED: 0 lines of difference in `src/`, `config/`, `data/`, `public/`, `pipeline/`, `package.json` and in the tools the checks run.
- So the checks were NOT run again on a4428c60. The five film hashes are MEASURED on 577d23ad against the record of build 47efa438; that they are the five of 6d15be6a is WORKED OUT from the empty difference, not measured. If you want them run on a4428c60, say so.

Files that differ between the two builds:

```
FLOWS.md
deliver/Horror VR Game - 546 - The same tablet line with one repair and three - 1280x2052.jpg
deliver/Horror VR Game - 547 - The missing case location and sensor after reopening the tablet - 1280x2052.jpg
deliver/Horror VR Game - 548 - Staff room handset before pickup in the dark and under the flashlight - 1270x2076.jpg
deliver/Horror VR Game - 549 - Raised handset and wall shadow with both finishes in an emulated left eye - 1330x1433.jpg
kit/CLOCK.json
kit/PROGRESS.md
kit/REQUESTS.md
kit/mail/lead-836-tablet-list.md
kit/mail/lead-837-staff-handset.md
kit/mail/room-builder-c-153-r401-handset.md
tools/lib/tablet-sheet-check.mjs
tools/lib/tablet-sheet-layout.mjs
```

## The contract

- `intent.want` is optional. It is the number of a thing in `body.makers` (0 is the first), the same number `body.takeable()` gives and `state.holding` holds.
- Left out (`undefined`): the grab is as before. The keys and mouse, the scripted player and every other source of the night's write none (READ by the check: 10 files, 0 lines that write one).
- Given: after the feet of that step have moved, the body makes its own choice as before. It takes that thing only if `want` is exactly (`===`) that choice's number. Otherwise it takes nothing: nothing is held, no foot is kept, no thing is moved.
- It is a veto only. `want` never makes the body take a thing it would not have chosen: one choice, no second resolver, reach, keys and speed untouched.
- What is not that number takes nothing: another thing, a thing out of reach, in the air or broken, -1, a half, NaN, null, a text, true or false, a list, a record. `-0` is the number 0 in the language and counts as 0.
- `want` with no `grab` does nothing. `want` is read at the step of the grab and not kept: a hand that stays closed after a refusal takes nothing later; a fresh close with the number read then does.
- The name: `want` was free (no line of `src/` read or wrote `intent.want`; told in Night 151).
- No time and no rules change. The balance is the build's.

## Checks (MEASURED)

The short checks, on 577d23ad:

- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`
- the five film hashes against the build's own record: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five, MEASURED)
- `npm run balance`: `PASS: all within 5 points (60 s, path search on demand)`
- `npm run gate`: `GATE FAILED (1)` (branch on team/night-r413-want)
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 15 s (out/alive.json)`
- `node tools/measure.mjs --probe --tier quest`: `PASS`

The checks of the change, on 577d23ad (Node: the real rules, body and session; no browser, no headset):

- `node tools/grabwant.mjs`: `GRAB WANT PASS: 20 of 20 checks, the real rules, body and session in Node (no browser, no headset), 105.4 s. Record: out/grabwant.json.`
- `node tools/grabwant.mjs --control` (the same checks on the body as it was at d5bd4c10, which knows no `want`; it must fail): `GRAB WANT FAIL: 14 of 20 checks, the real rules, body and session in Node (no browser, no headset), CONTROL: the body as it was at d5bd4c10, 102.3 s. Record: out/grabwant-control.json.` It fails checks 3, 10, 12, 13, 15, 17.
- `node tools/handanchor.mjs` (R413's own, unchanged): `HAND ANCHOR PASS: 24 of 24 checks, 9 things, 13 pieces, 22.1 s. Record: out/handanchor.json.`

| | Check | Now | Control |
|---|---|---|---|
| 1 | the body as it was before the change is read from git (d5bd4c10) and is another file than the one now | yes | yes |
| 2 | feet still at each of the 9 things that can be thrown, the grab given with its own number: the thing is taken, and the body and every thing stand as after the grab with no want | yes | yes |
| 3 | the same places, the grab with a want that is not that number (18 kinds at each thing: another thing that can be thrown, a thing that cannot, the number 0, null, NaN, -1, a half, a text, true, false, a list, a record, endless, the length of the list, past it, under it, a hair over, an empty text): nothing is taken, nothing is held, and the body and every thing stand as after the same step with no grab | yes | NO |
| 4 | the same places, the number given and NO grab: nothing is taken, all as with neither | yes | yes |
| 5 | a thing out of the body's reach (9 of 9 things, stood just past the reach), the grab with its number: it is not taken; what the body does take is its own choice or nothing, as with no grab | yes | yes |
| 6 | a thing in the air, the grab with its number at every step of its flight (459 steps, 9 things): never taken | yes | yes |
| 7 | a thing that broke on the floor (5 things), the grab from beside it with its number and then with none: never taken | yes | yes |
| 8 | a thing that landed whole (4 things), the grab from beside it with its number: taken again | yes | yes |
| 9 | the feet moving in the grab's own step (8 ways; sneak 1.67 cm, walk 3.33 cm, run 6.67 cm a step), round the nine things where the map has them, 42552 trials: with no want the body takes its choice from where the feet end (asked apart, in a night stood at that place), as before (0 otherwise); in 724 of them the feet of that same step knocked the thing over after the line that takes it up | yes | yes |
| 10 | the same 42552 trials with the number read BEFORE the step: taken where the feet did not change the choice (13898); nothing taken where the feet left the reach (94), where they came into it (883: the number read was -1) and where the choice became another thing (0); each of those as the same step with no grab | yes | NO |
| 11 | the same trials with the number of the body's choice after the feet: taken wherever the body has a choice (14781), as with no want | yes | yes |
| 12 | MADE-UP ORDER, N3 has the number 0: the grab with want 0 takes it (holding is 0), as with no want; so does -0, which is the number 0; false, an empty text, the text 0, null, an empty list, 1 and -1 take nothing | yes | NO |
| 13 | the map as it is: 0 is N1, which cannot be thrown, so it is never the body's choice: the grab with want 0 at each of the nine things takes nothing (not counted as 0 being taken) | yes | NO |
| 14 | two things in reach, the feet crossing from the one to the other in the grab's own step: 32 pairs of 72 lie whole side by side (the others broke on the floor), 960 trials at walk and run, at places found by asking the body (up to 12 for each pair and pace), with the night's box and with the built heights; in 960 the body's choice was one thing before the step and the other after (seen in 20 of the 32 pairs; in the other 12 the body named no such place on the net: not tried there, and not counted) | yes | yes |
| 15 | in each of those 960 crossings: with no want the body takes the other thing, as before; with the number read before the step it takes NOTHING, holds nothing, keeps no foot, and neither thing has moved; with the number of the choice after the feet it takes that thing, as with no want | yes | NO |
| 16 | crossings were seen at a walk and at a run, and with the two things equally tall | yes | yes |
| 17 | after a refused grab at a crossing (32 runs, walk and run): the hand kept closed takes nothing in the 30 steps after (8 runs: no grab is given, with the old number left in the intent at every second step); a fresh close with the number read at that step takes that thing (8); a fresh close with the old number takes nothing while the choice is the other thing (8); a fresh close with no want takes the body's choice (8) | yes | NO |
| 18 | no want, the body now against the body as it was (d5bd4c10): the same thing taken and the same whole state after the step in every one of 44325 grabs (feet still, and 8 ways at sneak, walk and run, round the nine things) | yes | yes |
| 19 | no want, a whole piece with each of the nine things (taken, carried with and without a hand told, thrown, walked away and back, taken again, thrown): the same state at every one of 150 steps and the same throws told to the rules, on both bodies (9 pieces) | yes | yes |
| 20 | READ by the check: the empty intent has no want, and no line of the night's own sources (10 files: the keys and mouse, the scripted player, the game, the session, the film, the rules, the capture, main.js) writes one into an intent | yes | yes |

## The figures (MEASURED, `out/grabwant.json`)

- Feet still, 9 things, 18 kinds of a `want` that is not the number at each: 162 refusals, each leaving the body and every thing as the same step with no grab.
- Feet moving in the grab's own step, 42552 trials round the nine things: the choice is the same before and after the feet in 13898; the feet come into reach in 883; leave it in 94; another thing in 0; nothing both times in 27677. With the number read before the step the thing is taken only in the first kind. In 724 trials the feet of that same step knocked the thing over after the line that takes it up (as before the change).
- Example, into reach: {"thing": "N3", "from": [10, 8.2], "to": [10.065, 8.215], "pace": "run", "way": [0, 1], "wentCm": 6.67, "choiceBeforeTheStep": "nothing", "choiceAfterTheFeet": "N3", "withNoWantTook": "N3", "withTheNumberReadBeforeTook": "nothing"}
- Example, out of reach: {"thing": "N3", "from": [10.4, 7.6], "to": [10.3764, 7.5764], "pace": "walk", "way": [0, -1], "wentCm": 3.33, "choiceBeforeTheStep": "N3", "choiceAfterTheFeet": "nothing", "withNoWantTook": "nothing", "withTheNumberReadBeforeTook": "nothing"}
- Two things in reach: 32 of 72 carried pairs lie whole side by side; a crossing was found by asking the body in 20 of them (none on the net for the pairs to N10, N26, N31). 960 crossings, walk 480 and run 480; the two equally tall in 624, not in 336.
- In all 960: with no `want` the body took the other thing (as before; the foot told for the offered thing was kept in 624 of 624 equally tall and 177 of 336 not). With the number read before: taken 0, a foot kept 0, a thing moved 0.
- Example of a crossing: {"carried": "N7", "to": "N3", "heights": "box", "equallyTallAsBuilt": false, "pace": "walk", "from": [10.6637, 7.595], "to2": [10.6971, 7.595], "wentCm": 3.33, "choiceBeforeTheStep": "N3", "choiceAfterTheFeet": "N7", "handFromTheOfferedThingCm": 0, "handFromTheOtherThingCm": 30.96, "bodyFromTheOfferedThingCm": 108.74, "bodyFromTheOtherThingCm": 108.29, "withNoWantTook": "N7", "withNoWantFootKept": true, "withTheNumberReadBeforeTook": "nothing", "withTheChoiceAfterTook": "N7"}
- After a refusal, 32 runs: the hand kept closed for 30 steps takes nothing (8); a fresh close with the number read then takes it (8); a fresh close with the old number takes nothing (8); a fresh close with no `want` takes (8).
- Legacy: 44325 grabs with no `want` and 9 whole pieces: the body now and the body at d5bd4c10 differ in 0 and 0.

The number 0. In the map as it is, number 0 is N1 (clang), which cannot be thrown, so 0 is never the body's choice and `want: 0` takes nothing there. To show 0 as a valid number the check uses a MADE-UP order of the list in which N3 is first:

| `want` | Taken |
|---|---|
| 0 | N3 (number 0) |
| left out | N3 (number 0) |
| -0 (the same number as 0 in the language) | N3 (number 0) |
| false | nothing |
| an empty text | nothing |
| the text 0 | nothing |
| null | nothing |
| an empty list | nothing |
| 1 | nothing |
| -1 | nothing |

## What is not shown

- The lead's example (25.70 34.55 to 25.73 34.55, N29 offered, N7 taken) is NOT reproduced as such: it stands on VR's own layout of the two things, which I do not have. The crossings above are the same kind of step, found on the body.
- A headset: UNKNOWN. No file of VR's is touched; `want` does nothing until a source writes it.
- The broken neighbour of lead 812 is kept apart (next mail).

## What I decided, and why

- Strict equality with the body's choice AFTER its feet moved, as the mail says "its own eligible choice". A source that reads `takeable()` before the step and sends that number is refused whenever the feet change the choice. It then asks again.
- A given `want` that is not a number is a refusal, not legacy: only a `want` left out is legacy.
- A refusal is silent: the body tells nothing more. A source sees it in `state.holding`.

## Open

- VR's side: to write `want` from what the hand is offered. Not mine.
- Next: the QA-only follow-up (lead 812), the R428 proposal, then R408, R416, R426.
