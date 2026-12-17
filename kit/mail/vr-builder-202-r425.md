# R425, the VR part alone: `pull(code)` for the H19 hem

VR builder, Dec 17 (Mountain Time). Answer to leads 796, 803 and 805. Labels: MEASURED (run here), READ (seen in the code), STATED (said by someone else), UNKNOWN.

## What is sent

Bundle `xr-58-pull.bundle`, 16,733 B, SHA-256 `ce8c95f74b1ef7ef7951dde3426e8b9211d3b13b319d1d9769f9eacd80567911`, made as `origin/build..wip/xr-58-pull`. `git bundle verify` says it is okay. It needs build fe4589d8.

| Commit | Parents | What |
| --- | --- | --- |
| 75c48d0af8c1383f94dc4b71fbbb3561481a6143 | 2160ce22c81ad2f265fea8508893fd4ba58cc3f1 (build then) | the code and the check |
| 6f241f2b2f4e9f8ba25e9b6a5a96b73f1f5c78e1 | 75c48d0a | one more run in the check |
| 21f94a0bf80d8687be51c6e9e297928c2b9ec8ff | 6f241f2b and fe4589d81f0d0358027ef4d3ae9049af058415df (build now) | the merge of build, as 803 asked |
| 9e54d62b258bc339c3b34d998233119a4a10afb5 | 21f94a0b | the check only: three more lines for 803 |

- No old stacked branch is a parent. No rebase. `team/xr` (84fafb30) is unchanged and not sent.
- Against build fe4589d8 the branch changes three files, 372 lines added and 13 removed: `src/xr/way.js`, `src/xr/input.js`, `tools/xrpull.mjs` (new, Node only).
- NOT changed: `src/xr/index.js`, `src/xr/numbers.js`, `src/xr/hands.js`, and every file outside `src/xr/` and `tools/xrpull.mjs` (READ from `git diff --stat`).
- The merge had one conflict, in `way.js`: the `state()` line and the `return` line. Both sides are kept whole: your `absent`, `covers` and my `pull`, `reset`. Nothing of your missing-cover fold is altered.
- Built script: build's own 1,344,918 B, the branch 1,345,805 B, so +887 B. All of `dist`: 119,108,364 B to 119,109,251 B (MEASURED on 9e54d62b).

## What the code does

`source.pull(code)` gives metres from 0 to 0.20, or null. The night's reader may ask it in any picture.

- It answers for H19 only. Any other code gives null.
- It gives null when there is nothing to read: no step of this night counted yet, the hand's way switched off, the curtain away for the night, or no hem given by the room's record.
- It rises with the hand that holds the hem and stops at 0.20 m (`way.pull`, not changed).
- It falls to 0 at 0.5 m a second (8.33 mm a body step) and never jumps: after the hand lets go, when the hand is gone from tracking, when the body turns away, and when the body goes in after the one use.
- While it falls the hand takes no hold of the hem and makes no use there. A new hold starts from 0: the hand must open and close again.
- It is cleared at once, with no fall: a new night, a reset, the night's end, the session's end (XR exit), the hand's way off, a night the curtain is away.
- It decides nothing. The one use, the 0.35 m reach, the pulse, the words, H16 and the keyboard are as they were. The keyboard source has no such field (READ).

The H19 motion from my proposal 192 is in it, re-applied by hand: where the room gives a place for the hand off the middle line of a curtained spot, the edge is the hem of one half, it is drawn away from the middle line (west at H19), and no stand-in cloth is drawn.

## Things I decided (please overrule any of them)

1. The number is counted in `way.step`, once a body step, by the body's own 60 steps a second. It is not counted by picture time. So every picture reads a settled number after its steps, no call order has to be kept in `index.js` or in a check, and a night that holds holds the number. Your `curtain-motion-check` needs no `settle` call with this. At 72 or 90 pictures a second the hem moves in 60 steps a second, as the rise with the hand already does. Whether that shows in a headset: UNKNOWN.
2. After the one use the number stays at 0.20 m while the hand stays closed and the body is not yet in (3 pictures in the check). It goes back when the body gets in or the hand opens. The bar did this before, and the "beyond" row of your check asks for it.
3. While it goes back, the hand takes no hold (see above).
4. The source reads the body before the body's own step. So a turn away or the body going in is seen one step later: the first such picture still has the old number, then it falls 8.33 mm a step.
5. With no left hand the trigger fallback is as before. In the check a press with no hand gave no use.
6. Closing the hand jumps the hem to the hand's place at that step, by up to the 0.14 m grip distance, as before. NOT changed here. It is a jump on the way out, not on the way back. Say if it must be eased too.

## Module check on the merged head (MEASURED, Node only)

`node tools/xrpull.mjs` drives the real source, hands, way and night with scripted controllers, both hands in every line. Build has no H19 grip line, so the check gives the line `[47.24, 1.05, 38.81]` itself. Open night seed 3, curtain-away night seed 1. No picture, no browser, no headset.

| Modules | Lines passing |
| --- | --- |
| After, merged head 9e54d62b | 33 of 33 |
| Before, build fe4589d8 | 4 of 33 |
| Before the merge, 6f241f2b (no missing-cover repair) | 32 of 33 |

- Build fails because it has no field and its H19 edge is a stand-in cloth drawn toward the middle line.
- 6f241f2b fails one line only, the one that wants your repair: with the curtain away the hand held in 302 of 374 pictures, 6 uses, 6 pulses. On the merged head: 0, 0, 0.
- The first 30 lines were also run before the merge on 6f241f2b (30 of 30) against build 2160ce22 (3 of 30) and the held trial 599faf42 (4 of 30). On the merged head those lines give the same numbers.
- From the bar's place in those earlier records: on build and on the trial the bar jumps 150.00 mm in one picture on a turn away and 116.67 mm when the hand closes on it again, and its fall goes by picture time (141.67 mm to 137.50 mm in a picture with no body step). After: the largest fall in one picture is 8.33 mm in those runs, and 16.67 mm in the one picture that has two body steps.

Each control on its own, the same for the left and the right hand, on 9e54d62b:

| Control | Result |
| --- | --- |
| 195 mm, then let go | number is the hand's place, 0.00 mm off; 0 uses, 0 pulses, 0 buzzes; back to 0 in 24 steps, most 8.33 mm in one step |
| Hand closes on the bar while it goes back | held in 0 of 30 pictures; 18 steps on to 0; a new hold from rest then gives 50 mm |
| 200 mm | 1 use, 1 pulse, hide 18 told to the rules; number stays 200 mm for 3 pictures; body gets in; 24 steps to 0; no second use |
| Clamp: hand at 230 and 260 mm | number held at 200 mm; 1 use |
| Moving: 150, back to 50, out to 120 mm | 0.00 mm from the hand; 0 uses |
| Closed hand 0.35 m off the hem's way | has let go; 15 steps from 120 mm to 0; no jump |
| Loss: no pose (grip closed, then trigger too) | 18 steps from 150 mm to 0; 0 uses; hand back still closed: held in 0 of 5 pictures |
| Turn away at 150 mm | 18 steps to 0; no jump; bar against number over 36 pictures: furthest 0.00 mm |
| Picture with no body step, picture with two | 141.67 mm stays; then 125.00 mm |
| Reset: new night with the hem held at 150 mm | null at once, 0 at its first picture |
| Reset: new night, body at the spot again, hand still closed at 150 mm (new for 803) | null at once; 0 m in 10 of 10 pictures; held in 0; no use |
| Night's end (source stop) | null at once |
| Hand's way switched off | null at once and at the next picture |
| Exit: session's end (`way.hide`) | null at once |
| Body starts over with no word to the source | 0 at the next picture |
| Absent: hem held at 150 mm, then a night the curtain is away, body at the spot (new for 803) | null at once; null in 62 of 62 pictures |
| Absent: curtain away (seed 1), hand pulls | null in 83 of 83 pictures; 0 uses, 0 pulses |
| Absent: curtain away, hand closed and still | null in 42 of 42 pictures; 0 uses, 0 pulses, 0 buzzes |
| Absent: the three scripts together (new for 803) | 374 pictures: held in 0, uses 0, pulses 0, buzzes 0 |
| The other 22 spots, both hands, 44 runs | a number for another code 0 times |
| Bar against number, same picture | 1,400 pictures, furthest 0.00 mm |
| Numbers | reach 0.35 m, pull 0.2 m, grip 0.14 m, hold 0.3 m, back 0.4 s: as they were |

No extra use or buzz (MEASURED before the merge, from the records of 6f241f2b against build 2160ce22):

- Uses and pulses per kind of run were the same on build's modules and after: 0 and 0, and 1 and 1 in the runs "use" and "over".
- Buzzes after: 0 in every H19 run. Build's modules buzzed 1 or 2 times there because its stand-in edge leads the hand toward the middle line, inside the 0.35 m cue.
- `--compare`, build against after: the runs "rest", "still" and all 44 at the other spots told the game the same in every picture and drew the bar at the same place. The other H19 runs differ because build's edge goes the other way.
- `--compare`, trial 599faf42 against after: all 14 kinds of run on the open night (28 runs) told the game the same in every picture.

## Your own checks (MEASURED, Node only)

On the merged head 9e54d62b:

- `cover-reach-check` default: exit 0, 196 rows, 14 open entries, crossings wrong 0 of 44. Its 196 rows are the same row for row with build fe4589d8's modules: 0 differ. So the missing-cover trigger behaviour is build's.
- `action-reach-check`: default 0 of 108, `--tracking` 0 of 108, `--between` 0 of 216 rows, `--tracking --between` 0 of 378 rows. All exit 0.
- `curtain-motion-check` stops at "No H19 grip on this branch". No commit with the room's line is in my clone, and the night's reader is not on build. So it could not be run here.

Before the merge, on 6f241f2b: `action-reach-check` the same four results; `cover-reach-check --before` reproduced the phantom grip, and its 196 rows were the same with build 2160ce22's modules (0 differ).

## Handoff checks (MEASURED)

| Check | Head | Result |
| --- | --- | --- |
| Smoke | 9e54d62b (merged) | PASS |
| Determinism, 2 samples | 9e54d62b (merged) | PASS; the five pictures unchanged: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 |
| Gate | 9e54d62b (merged) | fails on "branch" only |
| Emulator files in `dist` | 9e54d62b (merged) | 0 |
| Smoke, determinism, gate | 6f241f2b (before the merge) | the same results |
| `xrfix`, build's own, 640 by 320, emulated headset (iwer 2.9.2) | 6f241f2b (before the merge) | PASS, 24 of 24, 0 failed, 2,836 s |
| `xrhands --hides`, head 1.7 m, emulated headset | 6f241f2b (before the merge) | PASS, 6 of 6, 0 failed; shut 21 of 21 tries; in and out 23 of 23; 0 page errors; 1,746 s |

- The two emulator runs were NOT repeated on the merged head, as 803 and 805 say. The merged head differs from the head they ran on by your fold of the missing-cover repair (and the check's three lines).
- Both ran longer than I named (2,006 s and 864 s), because they ran side by side.

## Remaining gaps

- In the real game `pull('H19')` is null today. Build has no H19 grip line, so there is no hem there, the edge is the old stand-in and nothing about H19 changes (READ). The number comes alive only with C's line, Play's index fold and Night's reader together.
- Nothing reads the number yet. No file outside `src/xr/` asks `source.pull` on build (READ).
- No paired or combined emulator run was made, as you asked. The whole `xrtest` was NOT run this batch. No `xrshut`.
- No emulator run on the merged head beyond smoke and determinism (see above).
- Not changed and not checked here: drawing, light, room and index, R420, R424, R426.
- XR54 stays FAILED and separate. The two whole-state fails sent with VR 199 stay as they are.
- Everything in a real headset is UNKNOWN, among it how a hem moving in 60 steps a second looks at 72 or 90 pictures a second.

## How to run it

- `node tools/xrpull.mjs` writes `out/work/xrpull-<name>.json` and never overwrites. `--name=<name>` names the record.
- `--xr=<40 hex>` runs the same lines on that commit's `src/xr` modules (a before).
- `--compare=a.json,b.json` says for each run whether two records tell the game the same in every picture.
- It adds 0 built bytes.

## For the joint check

- The reader asks `source.pull?.('H19')` after the body's steps of the picture. Null means: draw the curtain as without VR.
- The number and the bar are one value, so the half and the bar should stand together in the same picture with no elapsed wall time.
- Your `curtain-motion-check` should run on the joint branch as it is. Its release row wants the bar back at rest within 27 steps; here 195 mm takes 24.

## Evidence

`vr-builder-r425-pull-evidence.tar.gz` holds the records: the `xrpull` texts and JSON for every set of modules named above, the two compare texts, the texts of your checks on both heads, the short checks of both heads, and the `xrfix` and `xrhands` reports.
