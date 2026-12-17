# Night 152: R417, one read-only reader of each part's work, on the R405 B path without R399a

Night builder, written 8:04 AM MT, Thursday December 17, 2026. For lead mails 700, 703 and 800. Labels: MEASURED (run here, on the commit named), READ, WORKED OUT, STATED, UNKNOWN.

## What is sent

`night-r417.bundle` (77621 bytes, sha256 9f52c773a97d1071...; `/home/user/workspace/night-r417.bundle is okay`): `origin/build..team/night-r417`, tip **2bde95b5**, on build **47efa438**.

```
2bde95b597d5c690a134d1f55d04a0ec186897c9 refs/heads/team/night-r417
```

Commits in it (newest first):

```
2bde95b5 Merge origin/build (47efa438) into team/night-r417
0b09a358 R417: the records of tools/partwork.mjs (J3, J7, J8, J1, J10, J2) and of the handoff and parts checks run again with it
e3288fc5 tools: partwork.mjs, two faults of the check's own (tools only)
6c6637d8 tools: partwork.mjs, the check of R417 (tools only)
c0bf94fd R417: one sum of a part's way (partWay) for the picture and for things.partWork(session)
2a7f302e Merge origin/build (ac43bfc2) into team/night-r405
07b41312 Merge origin/build (8a5dd916) into team/night-r405
9abe2cd2 R405 B records: the handoffs of J7, J3, J8, two made-up lines, the control on build, and parts.mjs for eight faults
21c35ef4 tools/handoff.mjs: the clock is fixed at a step led on from a held night, and checked
f1a55ae3 tools/handoff.mjs: the stop's part in its line, the first step placed, the hold that is not led told a made-up time
d178db54 R405 B tools: parts.mjs keeps beforeR405 beside each expected value; handoff.mjs, the check of the handoffs
f7ce011f R405 B: each part of a line of several goes its way inside its own share of the count
```

- The seven lines from 2a7f302e down are Night 151 (R405 B) as sent: unchanged, and 2a7f302e is still a tip that can be tried alone.
- **c0bf94fd** is the change: `src/game/things.js` and the test hook in `src/capture/interface.js`. Nothing else under `src/`.
- **6c6637d8** and **e3288fc5** are tools only (`tools/partwork.mjs`). **0b09a358** is the records. **2bde95b5** is the merge with build 47efa438 (which moved nothing under `src/`, `config/` or `data/` since ac43bfc2).
- Not in it: R399a, R413, R425, R420, R408, R416, R426. No file of VR's is touched.

Under `src/` and `tools/`, R417 alone (2a7f302e to the tip):

```
src/capture/interface.js |   3 +
 src/game/things.js       |  57 +++++---
 tools/partwork.mjs       | 335 +++++++++++++++++++++++++++++++++++++++++++++++
 3 files changed, 379 insertions(+), 16 deletions(-)
```

And the whole bundle against the build (R405 B and R417 together):

```
src/capture/interface.js |   3 +
 src/game/things.js       |  63 +++++++--
 src/main.js              |   4 +-
 tools/handoff.mjs        | 324 +++++++++++++++++++++++++++++++++++++++++++++
 tools/parts.mjs          |  27 ++--
 tools/partwork.mjs       | 335 +++++++++++++++++++++++++++++++++++++++++++++++
 6 files changed, 738 insertions(+), 18 deletions(-)
```

## The contract (READ, `src/game/things.js`)

`game.things.partWork(session)` gives a NEW list at each call: one line for each part of each fault's `move` line (17 on this build), in the order of `grips()`, also for a part whose body the page does not hold.

`{ code, body, progress, settles, inTurn, fixing }`

| Field | What it is |
|---|---|
| `code`, `body` | The fault and the name of the part's body: together they name one line and no other. |
| `progress` | 0 to 1 within that part's own way, from the work the rules have counted by the present body step: `session.work(j)` with no alpha. Not the picture's place between two counts, not the last posed frame. 1 for a fault that is not broken (0 for a line that says `startAtFrom`). |
| `settles` | Where the part comes to rest with the count as it stands: `progress` for a part that stays; for a part that goes back by itself, `progress` while a hand is at the work and the count is in its way, else 0. |
| `inTurn` | As `grips()` says: the fault's count is in this part's share now. |
| `fixing` | A hand is at this fault's work now. |

- One sum: `partWay(m, night, j, w)`. The picture (`moveParts`) gives it `session.work(j, alpha)`, the reader gives it `session.work(j)`. The several parts of one fault and the last part's way (to the fix less one step of the rules) are in that one function. There is no second state: the reader keeps nothing and writes nothing.
- `partWork(null)`: before a night, every fault whole.
- It poses no part, asks for no body, makes no part available, and uses nothing of XR.
- Test hook only: `window.__game.partWork(none)`.
- No new number, no rules change, nothing drawn differently (the poses are compared below).

## Checks (MEASURED)

The short checks, on the tip 2bde95b5:

- `npm run smoke`: `SMOKE PASS`
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`
- the five film hashes against the build's own record: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five, MEASURED)
- `npm run balance`: `PASS: all within 5 points (58 s, path search on demand)`
- `npm run gate`: `GATE FAILED (1)` (the one: branch on team/night-r417; a team branch is not `build`)
- `npm run alive`: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`
- `node tools/measure.mjs --probe --tier quest`: `PASS`

The checks of the change, run on e3288fc5 (tools only after c0bf94fd; since then: 21 files changed, 1112 insertions(+), 9 deletions(-)):

- `node tools/partwork.mjs --fault J3 --against <the poses of 07b41312>`: `PART WORK PASS: 16 of 16 checks, seed 10, fault J3, 2 parts, 3, 4, 5 body steps to a picture, 4.7 min. Record: out/partwork-J3.json.`
- `node tools/partwork.mjs --fault J7 --against <the poses of 07b41312> --nobodies`: `PART WORK PASS: 19 of 19 checks, seed 5, fault J7, 2 parts, 3, 4, 5 body steps to a picture, and a page with no bodies, 5.6 min. Record: out/partwork-J7.json.`
- `node tools/partwork.mjs --fault J8 --against <the poses of 07b41312>`: `PART WORK PASS: 16 of 16 checks, seed 3, fault J8, 2 parts, 3, 4, 5 body steps to a picture, 4.8 min. Record: out/partwork-J8.json.`
- `node tools/partwork.mjs --fault J1 --against <the poses of 07b41312>`: `PART WORK PASS: 16 of 16 checks, seed 14, fault J1, 1 part, 3, 4, 5 body steps to a picture, 3.8 min. Record: out/partwork-J1.json.`
- `node tools/partwork.mjs --fault J10 --against <the poses of 07b41312>`: `PART WORK PASS: 16 of 16 checks, seed 19, fault J10, 2 parts, 3, 4, 5 body steps to a picture, 7.6 min. Record: out/partwork-J10.json.`
- `node tools/partwork.mjs --fault J2 --against <the poses of 07b41312>`: `PART WORK PASS: 16 of 16 checks, seed 6, fault J2, 1 part, 3, 4, 5 body steps to a picture, 5.6 min. Record: out/partwork-J2.json.`
- `node tools/handoff.mjs --fault J7`: `HANDOFF PASS: 13 of 13 checks, seed 5, fault J7, the page's own record, 5.0 min. Record: out/handoff-J7.json. Pictures: out/work/handoff/.`
- `node tools/parts.mjs --fault J1`: `PARTS PASS: 17 of 17 checks, seed 14, fault J1, the page's own record, 1.4 min. Record: out/parts.json. Pictures: out/work/parts/.`
- `node tools/parts.mjs --fault J3`: `PARTS PASS: 17 of 17 checks, seed 10, fault J3, the page's own record, 1.9 min. Record: out/parts.json. Pictures: out/work/parts/.`
- `node tools/words.mjs`: `WORDS PASS: 9 of 9 checks, 1.2 min. Record: out/words.json.`
- `node tools/flow.mjs`: `FLOW PASS`

"The poses of 07b41312" are six records made by the same tool on the R405 B code before the change (`--poses`), on a page that had no `partWork`: each part's progress, value and grip and whose turn it is, at every held step of the same led night. Each run above compares its own to that, to the last place.

What each run asks, in its own words:

### J3 (seed 10, 2 parts, 16 checks)

| | check | ok |
|---|---|---|
| 1 | the line of J3 in the page's own record (data/rooms.json) has 2 parts and is the room's own line (data/rooms/workshop.json); every fault's lines together have 17 parts, each fault and body once | yes |
| 2 | at the title, before any night (the game's session is null): partWork(null) gives 17 lines, one for each part of each fault's line and no other, each fault and body once, also the parts whose body the page does not hold (0 here); those the page holds stand in the order of grips() | yes |
| 3 | at the title every fault is whole: progress 1 for every part (0 for a line that says startAtFrom), settles 1 for a part that stays and 0 for one that goes back by itself, none in turn, no hand at any work; each line has the six fields and no other; the game's own session gives the same | yes |
| 4 | read 200 times in one instant the answer is the same; each read gives a new list of new lines; an answer changed by its reader changes no later answer; and all that the night tells of its things (grips, poses, lamps, fixtures, what stands for each thing) is the same after as before | yes |
| 5 | in the night, before the fault has come up: every part of every fault as at the title | yes |
| 6 | the led night, the key held and let go at 1.5 s, 3 s, 4 s and taken up again: at every held step partWork is as the sum has it from the count of that step, to the last place: progress, settles, inTurn and fixing of each part (37 steps: 35 broken and 2 fixed, 22 with a hand at the work and 15 with none); inTurn is what grips() says | yes |
| 7 | the quarter second before, at and after each boundary of the count (the end of the way of part 1, 3 s; the end of the way of part 2, 4.75 s; the fix, 5 s): each is a step of the led night with the key held, and partWork is as the sum has it there | yes |
| 8 | let go at each stop (the middle of part 1; the handoff from part 1 to part 2; the middle of part 2): the count stands, no hand is at the work, and after 4, 4, 4 counted quarter seconds every part the page holds is posed where partWork says it settles (grips().progress = settles, to nine places); progress keeps the count | yes |
| 9 | with no hand at the work the answer is the same step after step: nothing drifts and nothing is taken from the picture | yes |
| 10 | fixed: from the step that has the fault fixed, progress 1, settles 1 for a part that stays and 0 for one that goes back by itself, none in turn, no hand at the work; and with the night going on again every part the page holds is posed where partWork says it settles | yes |
| 11 | in the night too: read 200 times in one instant the answer is the same, and all that the night tells of its things is the same after as before | yes |
| 12 | the poses of the led night (each part's progress, value and grip, and whose turn it is, at each of 36 held steps, and once more with the night going on again after the fix: the step of that last one is not compared, it is whenever the check came to read it) are the same to the last place as on the code before R417 (/tmp/r/n135/rec/partwork-J3-poses.json: seed 10, 37 steps, the page had no partWork) | yes |
| 13 | the page of the led night gave no error | yes |
| 14 | the key held from a held step to the fix, the page told 3, 4, 5 body steps of time to a picture: each page took that many body steps from picture to picture, and at every picture partWork is as the sum has it from the count of that instant, to the last place (3: 106 pictures; 4: 80 pictures; 5: 64 pictures) | yes |
| 15 | between two steps of the rules the answer does not move: every picture of one step of the rules has the same lines (no picture stands between two counts) | yes |
| 16 | the same count and the same answer at the same step of the rules whatever the body steps to a picture: the fix came 20 steps of the rules after the held step in every page, 4.75 s of the night after it (the held step itself is whichever step the check came to hold the page at: 60, 61, 59; the fix at 19.75, 20, 19.5 s of the night), and at every step of the rules that two pages both drew, the count, progress and settles are the same | yes |

### J7 (seed 5, 2 parts, 19 checks)

| | check | ok |
|---|---|---|
| 1 | the line of J7 in the page's own record (data/rooms.json) has 2 parts and is the room's own line (data/rooms/antiq.json); every fault's lines together have 17 parts, each fault and body once | yes |
| 2 | at the title, before any night (the game's session is null): partWork(null) gives 17 lines, one for each part of each fault's line and no other, each fault and body once, also the parts whose body the page does not hold (0 here); those the page holds stand in the order of grips() | yes |
| 3 | at the title every fault is whole: progress 1 for every part (0 for a line that says startAtFrom), settles 1 for a part that stays and 0 for one that goes back by itself, none in turn, no hand at any work; each line has the six fields and no other; the game's own session gives the same | yes |
| 4 | read 200 times in one instant the answer is the same; each read gives a new list of new lines; an answer changed by its reader changes no later answer; and all that the night tells of its things (grips, poses, lamps, fixtures, what stands for each thing) is the same after as before | yes |
| 5 | in the night, before the fault has come up: every part of every fault as at the title | yes |
| 6 | the led night, the key held and let go at 0.75 s, 1.5 s, 2.25 s and taken up again: at every held step partWork is as the sum has it from the count of that step, to the last place: progress, settles, inTurn and fixing of each part (29 steps: 27 broken and 2 fixed, 14 with a hand at the work and 15 with none); inTurn is what grips() says | yes |
| 7 | the quarter second before, at and after each boundary of the count (the end of the way of part 1, 1.5 s; the end of the way of part 2, 2.75 s; the fix, 3 s): each is a step of the led night with the key held, and partWork is as the sum has it there | yes |
| 8 | let go at each stop (the middle of part 1; the handoff from part 1 to part 2; the middle of part 2): the count stands, no hand is at the work, and after 4, 4, 4 counted quarter seconds every part the page holds is posed where partWork says it settles (grips().progress = settles, to nine places); progress keeps the count | yes |
| 9 | with no hand at the work the answer is the same step after step: nothing drifts and nothing is taken from the picture | yes |
| 10 | fixed: from the step that has the fault fixed, progress 1, settles 1 for a part that stays and 0 for one that goes back by itself, none in turn, no hand at the work; and with the night going on again every part the page holds is posed where partWork says it settles | yes |
| 11 | in the night too: read 200 times in one instant the answer is the same, and all that the night tells of its things is the same after as before | yes |
| 12 | the poses of the led night (each part's progress, value and grip, and whose turn it is, at each of 28 held steps, and once more with the night going on again after the fix: the step of that last one is not compared, it is whenever the check came to read it) are the same to the last place as on the code before R417 (/tmp/r/n135/rec/partwork-J7-poses.json: seed 5, 29 steps, the page had no partWork) | yes |
| 13 | the page of the led night gave no error | yes |
| 14 | the key held from a held step to the fix, the page told 3, 4, 5 body steps of time to a picture: each page took that many body steps from picture to picture, and at every picture partWork is as the sum has it from the count of that instant, to the last place (3: 66 pictures; 4: 50 pictures; 5: 40 pictures) | yes |
| 15 | between two steps of the rules the answer does not move: every picture of one step of the rules has the same lines (no picture stands between two counts) | yes |
| 16 | the same count and the same answer at the same step of the rules whatever the body steps to a picture: the fix came 12 steps of the rules after the held step in every page, 2.75 s of the night after it (the held step itself is whichever step the check came to hold the page at: 60, 62, 62; the fix at 17.75, 18.25, 18.25 s of the night), and at every step of the rules that two pages both drew, the count, progress and settles are the same | yes |
| 17 | a page that holds no body of the parts (?props=0): grips() is empty and partWork still gives all 17 lines, each fault and body once; after 200 reads grips() is still empty and all that the night tells of its things is the same: no part is made or asked for | yes |
| 18 | on that page the fix is worked on the key to its end: at every held step partWork is as the sum has it (16 steps, 12 broken and 4 fixed), and grips() is empty to the end | yes |
| 19 | the page that holds no body gave no error | yes |

### J8 (seed 3, 2 parts, 16 checks)

| | check | ok |
|---|---|---|
| 1 | the line of J8 in the page's own record (data/rooms.json) has 2 parts and is the room's own line (data/rooms/paintings.json); every fault's lines together have 17 parts, each fault and body once | yes |
| 2 | at the title, before any night (the game's session is null): partWork(null) gives 17 lines, one for each part of each fault's line and no other, each fault and body once, also the parts whose body the page does not hold (0 here); those the page holds stand in the order of grips() | yes |
| 3 | at the title every fault is whole: progress 1 for every part (0 for a line that says startAtFrom), settles 1 for a part that stays and 0 for one that goes back by itself, none in turn, no hand at any work; each line has the six fields and no other; the game's own session gives the same | yes |
| 4 | read 200 times in one instant the answer is the same; each read gives a new list of new lines; an answer changed by its reader changes no later answer; and all that the night tells of its things (grips, poses, lamps, fixtures, what stands for each thing) is the same after as before | yes |
| 5 | in the night, before the fault has come up: every part of every fault as at the title | yes |
| 6 | the led night, the key held and let go at 1 s, 2 s, 2.5 s and taken up again: at every held step partWork is as the sum has it from the count of that step, to the last place: progress, settles, inTurn and fixing of each part (29 steps: 27 broken and 2 fixed, 14 with a hand at the work and 15 with none); inTurn is what grips() says | yes |
| 7 | the quarter second before, at and after each boundary of the count (the end of the way of part 1, 2 s; the end of the way of part 2, 2.75 s; the fix, 3 s): each is a step of the led night with the key held, and partWork is as the sum has it there | yes |
| 8 | let go at each stop (the middle of part 1; the handoff from part 1 to part 2; the middle of part 2): the count stands, no hand is at the work, and after 4, 4, 4 counted quarter seconds every part the page holds is posed where partWork says it settles (grips().progress = settles, to nine places); progress keeps the count | yes |
| 9 | with no hand at the work the answer is the same step after step: nothing drifts and nothing is taken from the picture | yes |
| 10 | fixed: from the step that has the fault fixed, progress 1, settles 1 for a part that stays and 0 for one that goes back by itself, none in turn, no hand at the work; and with the night going on again every part the page holds is posed where partWork says it settles | yes |
| 11 | in the night too: read 200 times in one instant the answer is the same, and all that the night tells of its things is the same after as before | yes |
| 12 | the poses of the led night (each part's progress, value and grip, and whose turn it is, at each of 28 held steps, and once more with the night going on again after the fix: the step of that last one is not compared, it is whenever the check came to read it) are the same to the last place as on the code before R417 (/tmp/r/n135/rec/partwork-J8-poses.json: seed 3, 29 steps, the page had no partWork) | yes |
| 13 | the page of the led night gave no error | yes |
| 14 | the key held from a held step to the fix, the page told 3, 4, 5 body steps of time to a picture: each page took that many body steps from picture to picture, and at every picture partWork is as the sum has it from the count of that instant, to the last place (3: 66 pictures; 4: 50 pictures; 5: 40 pictures) | yes |
| 15 | between two steps of the rules the answer does not move: every picture of one step of the rules has the same lines (no picture stands between two counts) | yes |
| 16 | the same count and the same answer at the same step of the rules whatever the body steps to a picture: the fix came 12 steps of the rules after the held step in every page, 2.75 s of the night after it (the held step itself is whichever step the check came to hold the page at: 60, 62, 60; the fix at 17.75, 18.25, 17.75 s of the night), and at every step of the rules that two pages both drew, the count, progress and settles are the same | yes |

### J1 (seed 14, 1 part, 16 checks)

| | check | ok |
|---|---|---|
| 1 | the line of J1 in the page's own record (data/rooms.json) has 1 part and is the room's own line (data/rooms/plant.json); every fault's lines together have 17 parts, each fault and body once | yes |
| 2 | at the title, before any night (the game's session is null): partWork(null) gives 17 lines, one for each part of each fault's line and no other, each fault and body once, also the parts whose body the page does not hold (0 here); those the page holds stand in the order of grips() | yes |
| 3 | at the title every fault is whole: progress 1 for every part (0 for a line that says startAtFrom), settles 1 for a part that stays and 0 for one that goes back by itself, none in turn, no hand at any work; each line has the six fields and no other; the game's own session gives the same | yes |
| 4 | read 200 times in one instant the answer is the same; each read gives a new list of new lines; an answer changed by its reader changes no later answer; and all that the night tells of its things (grips, poses, lamps, fixtures, what stands for each thing) is the same after as before | yes |
| 5 | in the night, before the fault has come up: every part of every fault as at the title | yes |
| 6 | the led night, the key held and let go at 1.5 s and taken up again: at every held step partWork is as the sum has it from the count of that step, to the last place: progress, settles, inTurn and fixing of each part (19 steps: 17 broken and 2 fixed, 12 with a hand at the work and 7 with none); inTurn is what grips() says | yes |
| 7 | the quarter second before, at and after each boundary of the count (the end of the way of part 1, 2.75 s; the fix, 3 s): each is a step of the led night with the key held, and partWork is as the sum has it there | yes |
| 8 | let go at each stop (the middle of part 1): the count stands, no hand is at the work, and after 4 counted quarter seconds every part the page holds is posed where partWork says it settles (grips().progress = settles, to nine places); progress keeps the count | yes |
| 9 | with no hand at the work the answer is the same step after step: nothing drifts and nothing is taken from the picture | yes |
| 10 | fixed: from the step that has the fault fixed, progress 1, settles 1 for a part that stays and 0 for one that goes back by itself, none in turn, no hand at the work; and with the night going on again every part the page holds is posed where partWork says it settles | yes |
| 11 | in the night too: read 200 times in one instant the answer is the same, and all that the night tells of its things is the same after as before | yes |
| 12 | the poses of the led night (each part's progress, value and grip, and whose turn it is, at each of 18 held steps, and once more with the night going on again after the fix: the step of that last one is not compared, it is whenever the check came to read it) are the same to the last place as on the code before R417 (/tmp/r/n135/rec/partwork-J1-poses.json: seed 14, 19 steps, the page had no partWork) | yes |
| 13 | the page of the led night gave no error | yes |
| 14 | the key held from a held step to the fix, the page told 3, 4, 5 body steps of time to a picture: each page took that many body steps from picture to picture, and at every picture partWork is as the sum has it from the count of that instant, to the last place (3: 66 pictures; 4: 50 pictures; 5: 40 pictures) | yes |
| 15 | between two steps of the rules the answer does not move: every picture of one step of the rules has the same lines (no picture stands between two counts) | yes |
| 16 | the same count and the same answer at the same step of the rules whatever the body steps to a picture: the fix came 12 steps of the rules after the held step in every page, 2.75 s of the night after it (the held step itself is whichever step the check came to hold the page at: 61, 61, 62; the fix at 18, 18, 18.25 s of the night), and at every step of the rules that two pages both drew, the count, progress and settles are the same | yes |

### J10 (seed 19, 2 parts, 16 checks)

| | check | ok |
|---|---|---|
| 1 | the line of J10 in the page's own record (data/rooms.json) has 2 parts and is the room's own line (data/rooms/lobby.json); every fault's lines together have 17 parts, each fault and body once | yes |
| 2 | at the title, before any night (the game's session is null): partWork(null) gives 17 lines, one for each part of each fault's line and no other, each fault and body once, also the parts whose body the page does not hold (0 here); those the page holds stand in the order of grips() | yes |
| 3 | at the title every fault is whole: progress 1 for every part (0 for a line that says startAtFrom), settles 1 for a part that stays and 0 for one that goes back by itself, none in turn, no hand at any work; each line has the six fields and no other; the game's own session gives the same | yes |
| 4 | read 200 times in one instant the answer is the same; each read gives a new list of new lines; an answer changed by its reader changes no later answer; and all that the night tells of its things (grips, poses, lamps, fixtures, what stands for each thing) is the same after as before | yes |
| 5 | in the night, before the fault has come up: every part of every fault as at the title | yes |
| 6 | the led night, the key held and let go at 1.25 s, 2.5 s, 3.75 s and taken up again: at every held step partWork is as the sum has it from the count of that step, to the last place: progress, settles, inTurn and fixing of each part (37 steps: 35 broken and 2 fixed, 22 with a hand at the work and 15 with none); inTurn is what grips() says | yes |
| 7 | the quarter second before, at and after each boundary of the count (the end of the way of part 1, 2.5 s; the end of the way of part 2, 4.75 s; the fix, 5 s): each is a step of the led night with the key held, and partWork is as the sum has it there | yes |
| 8 | let go at each stop (the middle of part 1; the handoff from part 1 to part 2; the middle of part 2): the count stands, no hand is at the work, and after 4, 4, 4 counted quarter seconds every part the page holds is posed where partWork says it settles (grips().progress = settles, to nine places); progress keeps the count | yes |
| 9 | with no hand at the work the answer is the same step after step: nothing drifts and nothing is taken from the picture | yes |
| 10 | fixed: from the step that has the fault fixed, progress 1, settles 1 for a part that stays and 0 for one that goes back by itself, none in turn, no hand at the work; and with the night going on again every part the page holds is posed where partWork says it settles | yes |
| 11 | in the night too: read 200 times in one instant the answer is the same, and all that the night tells of its things is the same after as before | yes |
| 12 | the poses of the led night (each part's progress, value and grip, and whose turn it is, at each of 36 held steps, and once more with the night going on again after the fix: the step of that last one is not compared, it is whenever the check came to read it) are the same to the last place as on the code before R417 (/tmp/r/n135/rec/partwork-J10-poses.json: seed 19, 37 steps, the page had no partWork) | yes |
| 13 | the page of the led night gave no error | yes |
| 14 | the key held from a held step to the fix, the page told 3, 4, 5 body steps of time to a picture: each page took that many body steps from picture to picture, and at every picture partWork is as the sum has it from the count of that instant, to the last place (3: 106 pictures; 4: 80 pictures; 5: 64 pictures) | yes |
| 15 | between two steps of the rules the answer does not move: every picture of one step of the rules has the same lines (no picture stands between two counts) | yes |
| 16 | the same count and the same answer at the same step of the rules whatever the body steps to a picture: the fix came 20 steps of the rules after the held step in every page, 4.75 s of the night after it (the held step itself is whichever step the check came to hold the page at: 54, 54, 54; the fix at 18.25, 18.25, 18.25 s of the night), and at every step of the rules that two pages both drew, the count, progress and settles are the same | yes |

### J2 (seed 6, 1 part, 16 checks)

| | check | ok |
|---|---|---|
| 1 | the line of J2 in the page's own record (data/rooms.json) has 1 part and is the room's own line (data/rooms/staff.json); every fault's lines together have 17 parts, each fault and body once | yes |
| 2 | at the title, before any night (the game's session is null): partWork(null) gives 17 lines, one for each part of each fault's line and no other, each fault and body once, also the parts whose body the page does not hold (0 here); those the page holds stand in the order of grips() | yes |
| 3 | at the title every fault is whole: progress 1 for every part (0 for a line that says startAtFrom), settles 1 for a part that stays and 0 for one that goes back by itself, none in turn, no hand at any work; each line has the six fields and no other; the game's own session gives the same | yes |
| 4 | read 200 times in one instant the answer is the same; each read gives a new list of new lines; an answer changed by its reader changes no later answer; and all that the night tells of its things (grips, poses, lamps, fixtures, what stands for each thing) is the same after as before | yes |
| 5 | in the night, before the fault has come up: every part of every fault as at the title | yes |
| 6 | the led night, the key held and let go at 2 s and taken up again: at every held step partWork is as the sum has it from the count of that step, to the last place: progress, settles, inTurn and fixing of each part (23 steps: 21 broken and 2 fixed, 16 with a hand at the work and 7 with none); inTurn is what grips() says | yes |
| 7 | the quarter second before, at and after each boundary of the count (the end of the way of part 1, 3.75 s; the fix, 4 s): each is a step of the led night with the key held, and partWork is as the sum has it there | yes |
| 8 | let go at each stop (the middle of part 1): the count stands, no hand is at the work, and after 4 counted quarter seconds every part the page holds is posed where partWork says it settles (grips().progress = settles, to nine places); progress keeps the count | yes |
| 9 | with no hand at the work the answer is the same step after step: nothing drifts and nothing is taken from the picture | yes |
| 10 | fixed: from the step that has the fault fixed, progress 1, settles 1 for a part that stays and 0 for one that goes back by itself, none in turn, no hand at the work; and with the night going on again every part the page holds is posed where partWork says it settles | yes |
| 11 | in the night too: read 200 times in one instant the answer is the same, and all that the night tells of its things is the same after as before | yes |
| 12 | the poses of the led night (each part's progress, value and grip, and whose turn it is, at each of 22 held steps, and once more with the night going on again after the fix: the step of that last one is not compared, it is whenever the check came to read it) are the same to the last place as on the code before R417 (/tmp/r/n135/rec/partwork-J2-poses.json: seed 6, 23 steps, the page had no partWork) | yes |
| 13 | the page of the led night gave no error | yes |
| 14 | the key held from a held step to the fix, the page told 3, 4, 5 body steps of time to a picture: each page took that many body steps from picture to picture, and at every picture partWork is as the sum has it from the count of that instant, to the last place (3: 86 pictures; 4: 65 pictures; 5: 52 pictures) | yes |
| 15 | between two steps of the rules the answer does not move: every picture of one step of the rules has the same lines (no picture stands between two counts) | yes |
| 16 | the same count and the same answer at the same step of the rules whatever the body steps to a picture: the fix came 16 steps of the rules after the held step in every page, 3.75 s of the night after it (the held step itself is whichever step the check came to hold the page at: 60, 61, 61; the fix at 18.75, 19, 19 s of the night), and at every step of the rules that two pages both drew, the count, progress and settles are the same | yes |


The lines tried:

| Fault | Seed | Seconds of the fix | Part | Kind | Share of the count |
|---|---|---|---|---|---|
| J3 | 10 | 5 | climate_reset@J3 | slide, goes back by itself | 0 to 0.6 |
| J3 | 10 | 5 | climate_dial@J3 | turn | 0.6 to 1 |
| J7 | 5 | 3 | case_door@J7 | turn | 0 to 0.5 |
| J7 | 5 | 3 | case_key@J7 | turn | 0.5 to 1 |
| J8 | 3 | 3 | window_leaf@J8 | turn | 0 to 0.6666666666666666 |
| J8 | 3 | 3 | window_latch@J8 | turn | 0.6666666666666666 to 1 |
| J1 | 14 | 3 | breaker_lever@J1 | turn | 0 to 1 |
| J10 | 19 | 5 | fire_silence@J10 | slide, goes back by itself | 0 to 0.5 |
| J10 | 19 | 5 | fire_reset@J10 | slide, goes back by itself | 0.5 to 1 |
| J2 | 6 | 4 | phone_handset@J2 | turn, goes back by itself | 0 to 1 |

## What went wrong on the way (kept, not softened)

The first run of the chain was on 6c6637d8:

- `partwork-J3` on 6c6637d8: exit 143: `{"check":"the page of the led night gave no error","ok":true,"errors":[]}`
- `partwork-J7` on 6c6637d8: exit 1: `PART WORK FAIL: 17 of 19 checks, seed 5, fault J7, 2 parts, 3, 4, 5 body steps to a picture, and a page with no bodies, 6.3 min. Record: out/partwork-J7.json.`
- `partwork-J8` on 6c6637d8: exit 1: `PART WORK FAIL: 15 of 16 checks, seed 3, fault J8, 2 parts, 3, 4, 5 body steps to a picture, 4.8 min. Record: out/partwork-J8.json.`

- J3 was ended by a signal 15 from outside the check (exit 143) after every check of its led night had printed yes. The cause is UNKNOWN. It was run again whole, above.
- J7 failed two checks and J8 one. All three were faults of the check, not of the game: no pose and no count differed.

- J7, NO: the poses of the led night (each part's progress, value and grip, and whose turn it is, at each of 29 held steps) are the same to the last place as on the code before R417 (/tmp/r/n135/rec/partwork-J7-poses.json: seed 5, 29 steps, the page had no partWork)
- J7, NO: the same count and the same answer at the same step of the rules whatever the body steps to a picture: the fix came 12 steps of the rules after the held step in every page, at the same second of the night (17.75, 17.5), and at every step of the rules that two pages both drew, the count, progress and settles are the same
- J8, NO: the same count and the same answer at the same step of the rules whatever the body steps to a picture: the fix came 12 steps of the rules after the held step in every page, at the same second of the night (17.75, 18.5), and at every step of the rules that two pages both drew, the count, progress and settles are the same

- The two faults: (1) the last pose is read with the night going on again, so the step it is read at is whenever the check comes to it: that step is no longer compared, the pose still is. (2) On the pages that are not led, steps were compared by their number from the held step, which is whichever step the check came to hold the page at: they are now compared in seconds of the night after it.
- Fixed in e3288fc5, tools only, and all six run again from the start.

## What I decided, and why

- `progress` and `settles` are two fields (lead 703): the first keeps the count while a hand is off, the second says where the part comes to rest.
- The reader is on `things`, beside `grips()`: VR already reads `grips()` there. No file of VR's is edited.
- A line for every part, held by the page or not, so that code and body name each once whatever is loaded.
- J9 is not tried: the build has no `move` line for it without R399a. J4 has none either.
- J7 was run with `--nobodies` too: a page that holds none of the bodies gives the same lines.

## Open

- A headset: UNKNOWN. Nothing here was run in one, and nothing of XR was used.
- R399a stays at 23 of 24, open, not run again.
- Next: R413 (`want`, then the QA-only follow-up of lead 812), the R428 proposal, then R408, R416, R426.
