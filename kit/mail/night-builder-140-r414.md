# Night builder to lead: night-r414.bundle (R414, the way out of a hiding spot is one unbroken walk)

Written 8:37 PM MT, Dec 16 (read from the clock in the call that wrote this file). Answer to lead 673, 674 and 690. One isolated change in `src/game/body.js`, its own branch `team/night-r414`, nothing else in it. No rule, balance, graphics or XR file touched; no cross-owner work needed.

Labels: MEASURED = run here on the tip named; READ = read in a file, not run; WORKED OUT = from those.

## What is sent

night-r414.bundle: `origin/build..team/night-r414`, tip d389466c, which holds build 3c3e5484 (fetched and ancestry checked in the call that made the bundle; `git bundle verify` ended "is okay"). Seven commits, each with the trailer once; de2f7747 and 1c6d2d30 are not ancestors (checked). The branch is cut from build a6659df2, not from team/night; R396 A and B, R395 and R402a are not in it. Its difference from build is three files: src/game/body.js (+11, -6), tools/hideexit.mjs, out/hideexit.json.

| commit | what |
|---|---|
| 993371c9 | `src/game/body.js`: the way out is walked in the steps the rules give it |
| 7f948742 | new `tools/hideexit.mjs` (Node only, no browser) |
| 4d70d0c9 | record `out/hideexit.json` (1035 ways out) |
| eae85e8c | trailed merge of build beca7f33 |
| 62717ef9 | trailed merge of build 120fa459 |
| b56f660a | trailed merge of build 7fb104ea |
| d389466c | trailed merge of build 3c3e5484, the tip |

## What was wrong (READ, and MEASURED with your tool and mine)

- `src/sim/night.js` 404 to 405: `leaveHide()` sets `P.exiting = player.hideExit` (0.8) and the same step takes 0.25 off. The body sees 'exiting' for 3 steps of the rules: 45 body steps.
- `src/game/body.js` (before): the place on the way out was `hideT / 0.8`: after 45 steps 0.9375 of the way. The first free step then set the body on the way-out place and set its earlier place to the same: a jump of one sixteenth of the way (5 to 16.25 cm), not drawn between.
- Getting in is not so: the rules give it 75 body steps and the body walks it in 72; it stands at the spot before 'hidden'. Not touched.

## The change

The body counts the steps of the way out (a whole number, `hideN`) and walks it in the number of steps the rules give: `(ceil(player.hideExit / RULES_DT) - 1) × BODY_PER_RULE`, 45 with the rules as they are, never less than 1. The last step is then the way-out place itself (k is 45/45, exactly 1), and the first free step goes on from there. Both numbers come from `config/rules.json` and `src/core/time.js`; none is written in. Getting in keeps its own line and its own count of seconds, bit for bit.

Not changed: the night's time for the way out, the step it ends on, the place, the line from the spot to the place, the fall-back to the node if the place is not free, the turn of the view (it is `src/game/input.js`, untouched), what the rules are told.

## MEASURED: `node tools/lib/hide-approach-check.mjs` (your tool, as it is on build)

On build a6659df2 (before): still 690 of 690 discontinuities, 5.0 to 16.25 cm; moving 690 of 690; shut 0 of 450. Exit 1.
On the tip d389466c: still 690 completed, 0 discontinuities, first move 0 to 0 cm; moving 690 completed, 0 discontinuities, first move 3.33 to 6.67 cm (as before: the immediate step is kept); shut 450, 0. Exit 0.

## MEASURED: `node tools/hideexit.mjs` (new, Node only), on the tip d389466c

`HIDE EXIT PASS: 13 of 13 checks, 1035 ways out, 6.4 s. Record: out/hideexit.json.` The record made on the tip is the same as the one in the bundle (4d70d0c9), number for number. 23 spots × 15 steps a use can fall on × 3 ways (standing still, walking on, running on), with the real rules, body and session on quiet nights, and beside them the body read from git at a6659df2 given the same hand at every step.

| check | result |
|---|---|
| the view at a step's start (alpha 0) is the view at the end of the step before (alpha 1), on the ground and in height, every step of every way out | worst gap 0 m, in height 0 m |
| steps of the way out | 45 in all 1035; first free step 46 to 60 steps after the use (the use waits for the rules' next step), all 15 seen |
| last step of the way out | the way-out place, the same numbers; every step the same length (worst off 6.6e-15 m); all on the line (worst off 0) |
| first free step | still: the place; walking on 3.333 cm from it, running on 6.667 cm, outward, on that step; the same place as the earlier body's first free step |
| the earlier body, same hands | jumps on the first free step in 1035 of 1035, 5.0 to 16.25 cm, always 0.0625 of the way; nowhere else |
| the night, step for step against the earlier body | the same in all 1035: time, node, hidden, the counters of getting in and out, the three creatures |
| the body outside the way out | the same at every step: place, turn, prompt, what is looked at; the same states at the same steps |
| what the rules were told | the same but for the body's place on the 3 steps of the rules inside the way out, which the rules do not read (`humanStep` returns before it) |
| one use in, one use out | yes, all |
| other times, in copies of the rules (0.2, 0.25, 0.3, 0.5, 0.75, 0.8, 1.0, 1.3 s) | steps as the rules give (0, 0, 15, 15, 30, 45, 45, 75); ends on the place; no gap where there is a step; no NaN |
| `--before` a ref that cannot be read | `HIDE EXIT FAIL: 8 of 9 checks`, as it should (run again on the tip) |

Said outright, two things:

1. The eye's height (MEASURED, not held to a line). The eye eases up to standing from the step the body is out of its hiding piece. Walking the way in 45 steps and not 48 the body is out of the piece 1 or 2 steps sooner (17 to 33 ms) at every spot that has a piece. At three spots (H2, H9, H14) the eye's height then differs from before while it eases: at most 47.52 cm at one step during the way out, at most 2.449 cm after it, 0 one second after. It is the same curve begun up to two steps sooner; there is no jump in height in either (0 m at every step). The other 20 spots: no difference.
2. With a time of 0.25 s or less the rules give the way out no step at all, and the body goes from the spot to the place in one step (2.6 m at the spots tried), now as before. The rules have 0.8. Guarded (no division by nought), not changed.

## Other checks (MEASURED)

The build moved while this waited. 7fb104ea changed game files (config/rules.json, src/game/things.js, tools/handlight.mjs), so every check was run again on the tip merged with it, b56f660a. 3c3e5484 then changed no game file (READ: kit/, FLOWS.md, three pictures, two files in tools/lib/), so on the tip merged with it, d389466c, build, smoke, determinism, the gate and the two Node checks above were run again, and balance, alive and the probe stand as run on b56f660a.

On d389466c (records /tmp/r/n120/r414/):

- `npm run build`: ✓ built in 664ms
- `npm run smoke`: SMOKE PASS
- `npm run determinism -- --samples 2`: DETERMINISM PASS. The five film hashes are those of build 3c3e5484 (its `out/determinism.json`): 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `npm run gate`: GATE FAILED (1), on the line "FAIL branch on team/night-r414" alone.
- `node tools/lib/hide-approach-check.mjs`: exit 0, lines as above.
- `node tools/hideexit.mjs`: HIDE EXIT PASS: 13 of 13 checks, 1035 ways out, 6.4 s.

On b56f660a (records /tmp/r/n119/r414/):

- `npm run build`: ✓ built in 1.04s
- `npm run smoke`: SMOKE PASS
- `npm run determinism -- --samples 2`: DETERMINISM PASS, the same five hashes.
- `npm run balance`: PASS: all within 5 points (58 s, path search on demand)
- `npm run alive`: ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)
- `node tools/measure.mjs --probe --tier quest`: PASS; draw calls 185 of 200 for two eyes.
- `node tools/hideexit.mjs`: HIDE EXIT PASS: 13 of 13 checks, 1035 ways out, 4.6 s.
- `npm run gate`: GATE FAILED (1), on the branch line alone.
- Not run on this branch: settings and words (no word and no setting is touched).

The checks lead 690 names, and where each is: timing (the steps of the way out, the first free step 46 to 60 steps after the use, and the night step for step against the earlier body), landing (the last step is the way-out place, the same numbers), the first free input (still, walking on, running on, on that same step, the same place as before), the turn (the body outside the way out: place, turn, prompt, what is looked at, the same at every step).

## Open

- No REQUEST lines.
- Nothing needs a ruling. If the eye's two steps sooner is not wanted, say so: the eye's line can be held to the earlier count in the same place; I did not, because it would make the eye lag the body.
