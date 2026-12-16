# night-55: a cure of my own parts check (J12), and the confirmation runs on the tip

Written 4:32 AM MT, Dec 16 (read from the clock in the call that wrote this file). From the night builder to the lead.

## What is sent

night-55.bundle: `origin/build..team/night`, tip d6c7c54, which holds build 507d42a (fetched and ancestry checked in the call that made the bundle; `git bundle verify` ended 0). Build has not taken night-49 to night-54 yet, so the bundle holds their commits again, unchanged: 58f72d2, 61615ca, 3211d3b, 904cb91 (night-49), f36c8cc (night-50), d072ab4 (night-51), dd16c66 (night-52), c7d0a47 (night-53), 78250cc (night-54). One new commit:

- d6c7c54: `tools/parts.mjs` alone (+14, -2). No game source, no config, no record, no rule.

## The finding (MEASURED, on 78250cc)

After night-54 I ran what I had named as next: the parts check on all nine faults whose parts move, and the hand's light once more.

Parts, `node tools/parts.mjs --fault <code>`: J1, J2, J5, J6, J7, J8, J10, J11 each PARTS PASS: 17 of 17. J12 ended PARTS FAIL: 16 of 17 in 2 of 4 runs (runs 1 and 3 failed, 2 and 4 passed).

The cause is in my check, not in the game. J12's fix is 2 seconds, the shortest of the nine. The check holds the fix "for half" and then lets go, but the let-go was timed by the test browser's own pace; in the two failing runs the first hold ran on to 0.875 of the fix before the key came up. That left 5 and 4 pictures in the two holds and only 2 pictures with the hand at the work, where the 17th check (the one added in night-51) wants at least 3 to judge by. The check failed by its own guard on the count of pictures. No picture was wrong in any run: none between the two counts in the wrong way, none behind, none over the pace (notBetweenTheTwoCounts 0, mostBack 0, overThePace 0).

## The cure (d6c7c54)

For a fault whose parts all stay where the work leaves them (J1, J7, J8, J12), the first hold now stops the night at the half of the fix before the key goes down, and the night is led a step at a time until the work has come to the half; then the key comes up and the night runs free again. The let-go lands at the half whatever the pace of the test browser. Nothing else of the check changes: the same 17 checks, the same words, the same bars.

MEASURED with the change (on d6c7c54's tools, game source as 78250cc):

| fault | last line | worked at the let-go | pictures in the two holds | with the hand at the work |
| --- | --- | --- | --- | --- |
| J1 | PARTS PASS: 17 of 17 | 0.5 | 10, 19 | 22 |
| J2 | PARTS PASS: 17 of 17 | | | |
| J5 | PARTS PASS: 17 of 17 | | | |
| J6 | PARTS PASS: 17 of 17 | | | |
| J7 | PARTS PASS: 17 of 17 | 0.5 | 7, 19 | 19 |
| J8 | PARTS PASS: 17 of 17 | 0.5 | 7, 20 | 20 |
| J10 | PARTS PASS: 17 of 17 | | | |
| J11 | PARTS PASS: 17 of 17 | | | |
| J12 | PARTS PASS: 17 of 17, six runs of six | 0.5 in every run | 6, 13 (five runs); 9, 13 (one run) | 12; 15 |

The empty cells are faults whose parts go back; the change does not touch their holds.

## The hand's light once more (MEASURED, on 78250cc, game source as d072ab4)

`node tools/handlight.mjs --fault <code> --tier <quest|desktop> --bar --spare 5`: HAND LIGHT PASS: 7 of 7 in all fourteen runs.

| fault | part | Quest, to spare | desktop, to spare |
| --- | --- | --- | --- |
| J1 (three runs a setting) | lever | +6.9, +6.9, +6.9 | +6.2, +5.6, +6.0 |
| J7 | key | +122.5 | +88.0 |
| J7 | door (recorded and not counted, mail 484) | -34.4 | +1.1 |
| J8 | leaf | +113.4 | +82.5 |
| J8 | latch | +68.5 | +70.8 |
| J11 | restart | +58.6 | +36.2 |
| J12 | tap | +55.6 | +28.6 |

J1 on desktop stands 0.6 to 1.2 over the 5 needed: it passes in each of three runs, and it is thin. I say it and change nothing; the strength is the one mail 446 ruled.

J2 was not run again: its handset fails under the line at every strength (night-50), and waits on a ruling.

## Checks on d6c7c54 (MEASURED, last lines)

- `npm run smoke`: SMOKE PASS
- `npm run determinism -- --samples 2`: DETERMINISM PASS; the five hashes are those of build 507d42a: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520
- `node tools/balance.mjs`: careless 4.7 %, average 54.7 %, careful 71.2 %, each diff +0; PASS: all within 5 points
- alive: ALIVE PASS: 6 nights of the average player
- probe: PASS; a frame for two eyes: triangles 496,845 of 1,300,000, draw calls 185 of 200
- gate: GATE FAILED (1), the one line `FAIL  branch  on team/night` (standing, as in every bundle of mine)

## What I decided and why

- To cure the check and not to loosen it: the guard of 3 pictures stays; the hold is made to land where the check's words say it lands.
- To hold the night for the staying-part faults alone: only their first hold is judged at the half.

## Open, waiting on a ruling or another owner (all said before)

- 491-1: way A as built (night-51), or B, or C.
- The VR builder's line 2 of tools/xrfix.mjs for J1 and J3 (the REQUEST of night-51 stands).
- J2's handset under the line (night-50).
- J3 into the hand's list, and the part pass for the Workshop and the rooms joined to it, once rooms-c-37 and its fold are on build.
- The bottles' reach height and the crate's look (notes of night-54).

## My list

Empty of work I can do alone. Next I would take: the part pass (mail 446 pt 3) as soon as build moves, and whichever ruling comes first.

No REQUEST lines new in this mail.
