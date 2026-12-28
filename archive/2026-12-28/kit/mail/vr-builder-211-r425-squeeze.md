# R425, the picture of the squeeze: one isolated candidate (lead's mails 824, 826, 829, 831)

Written 6:52 AM Mountain Time, Thursday December 17, 2026. VR builder. Nobody here has a headset: every number below is from scripted controllers fed into the real modules in Node, or from the usual short checks. Labels: MEASURED, READ, WORKED OUT, STATED, UNKNOWN.

## What it is

- Branch `wip/xr-63-squeeze`, one commit **3dc76879a88d85cc27a0a60d0101f90d85479f39**, parent 978a69956bf5209c34dca503f184e2258de86005 (the onset candidate of VR 206, itself unchanged). Not on `team/xr` (84fafb30, unchanged, not sent). No Play or Night file in it.
- Bundle `xr-63-squeeze.bundle`: 12,679 B, SHA-256 e73d7206cd6dafaf601019ec93635238a4b871e6e798a69edcb5760ee2ab80f9, made with `^978a6995 wip/xr-63-squeeze`, verified "is okay".
- Files: `src/xr/input.js` (+31 −9 lines), `src/xr/way.js` (+7 −1), new `tools/xrsqueeze.mjs` (233 lines). 271 lines added, 10 taken out, in all.
- Built script: 1,346,938 B, against 1,346,404 B on 978a6995: **+534 B** (MEASURED, lane job n11). 0 emulator files in `dist`.
- `origin/build` moved to ac43bfc2 while this was made. READ: 0 files differ under src, config, data, public, package.json, index.html, vite.config.js or my tools between 8a5dd916 and ac43bfc2 (kit, FLOWS.md, tools/lib/curtain-*.mjs, pictures only). Not merged into the isolated candidate, so it stays a child of 978a6995 alone; the checks hold for it.

## What it does (READ in the commit)

1. `input.js` keeps, once, where the grip of the hand that uses was (floor space) at the picture it closed, and how the rig stood at that picture (its place and turn then, and one body step before). It is written only at a picture that reads the grip closed, from a controller that is there and has a place, when the picture read just before it read that same grip OPEN, there and with a place. Any later picture that does not read it closed, there and with a place takes it away. So do the hands changed over, the headset's own menu, a reset, a new night. The body step that follows uses it or not, and clears it.
2. The source gives that place to `way.js` only when: the rig did not move in the step before the squeeze picture; the rig stands at this step, after this step's own turn, exactly (`===` on place, height and turn) as it stood then; and no thing is in the hand. Otherwise none.
3. `way.js` uses it for the START of the hem of the night's curtain alone, and only if that place is itself within `way.grip` (0.14 m) of the hem at rest. Else the start is the hand at the step, as before.

Not changed: who takes the hem (the hand at the step, near, on a closing edge), the reach, the stroke (0.2 m), the glove, the bar, the post, the trigger, every other edge and job, the faults, the keys, the rates, `numbers.js`. `fresh.closed` and `fresh.closedAt` are as they were.

## MEASURED: tools/xrsqueeze.mjs (new; Node, about 2 s)

On clean 3dc76879: **PASS 14 of 14 lines, 2 notes, 174 runs.** With 978a6995's `src/xr` in the same check: **FAIL 11 of 14**; the three that fail are the three credit lines, and nothing else. Run for run: **132 the same, 42 differ.**

| What was tried (both hands; 199, 200, 201 mm of the hand from the squeeze, each) | 978a6995 | 3dc76879 |
|---|---|---|
| Squeezed at a picture with no step, the hand 20 mm on by the step | 0 of 6: hem starts 20 mm late; at 199 mm the hem reads 179 mm, at 200 mm 180 mm, no use | 6 of 6: start 0.000 mm from the squeeze; 199 no use, 200 and 201 the one use |
| The same, 50 mm on | 0 of 6 | 6 of 6 |
| The same, the hand 20 or 50 mm BACK by the step | 4 of 6 each the same; at 199 mm the old modules gave the use (the start was 20 or 50 mm behind the squeeze) | 6 of 6: 199 no use |
| Two steps in the next picture; three pictures with no step before the step (+10, +15, +20 mm); squeezed 100 mm along the hem | 0 of 6 each | 6 of 6 each |
| Squeezed, opened (+10 mm), squeezed again (+30 mm), no step, +50 mm by the step | 0 of 6 | 6 of 6: the LAST squeeze |
| CONTROL squeezed at a picture with its own step, ±20, ±50 | 6 of 6 each | 6 of 6 each, the same in every picture |
| GUARD place lost between (grip still told closed); controller gone between; grip closed with no place; controller back already closed | start = hand at the step | the same in every picture |
| GUARD headset's own menu between; input reset between | start = hand at the step | the same |
| GUARD rig written between: seat +20 mm, body 50 mm aside, placed anew 5 degrees round, faced 5 degrees round | start = hand at the step | the same |
| GUARD left stick moved the rig in the step before the squeeze picture | start = hand at the step | the same |
| GUARD smooth turn, snap turn, in the step itself | start = hand as the step placed it | the same |
| GUARD a thing in the hand, trigger down with no step; and with the grip opened and closed again | start = hand at the step; no credit to the trigger | the same |
| Squeezed 200 mm to the side (outside the take), at the hem by the step | taken, start = hand at the step | the same |
| Squeezed at the hem, 200 mm to the side by the step | not taken, 0 uses | the same |
| GUARD a new night opened between | squeeze not used | the same |
| The numbers | reach 0.35, pull 0.2, grip 0.14, hold 0.3 m, back 0.4 s | the same |

## One thing for the lead to decide (NOTE line, not a pass or fail)

"The left stick first pushed in the step itself, +20 mm." Here the candidate DOES give the squeeze its place: the hem reads 20.000 mm at that step, both hands, where 978a6995 read 0. READ why: in a body step the hand is placed first and the rig moves after, so at the moment the hem is started the rig still stands exactly as at the squeeze, and the 20 mm is the hand's own. The step's stick push then moves the body as it always did.

- If "strict stationary rig only" should also mean "no stick pushed at the step that takes the hem", that is one more condition in the source (the wish's move both zero). WORKED OUT, not run: it would turn this one run back to 0 mm and touch no other run in the check.
- I have not made that change. It waits on your word.

## MEASURED: the other checks, on clean 3dc76879

- `tools/xrpull.mjs`: 48 of 48 lines, 2 notes. Against 978a6995's own report: **232 runs the same, 0 differ.** `--fallback`: 2 of 2.
- `tools/xrnear.mjs`: 7 of 7 lines, 9 things, both hand settings (18 runs), 0 throws told to the rules. The record is byte-identical to the one made on build 8a5dd916.
- Lane job n11 (188 s, 6:47:45 to 6:50:53 AM, EXIT 0, 0 changed files): smoke PASS; determinism PASS with the five pictures 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (unchanged); gate fails on "branch" only, 23 of 23 approved pictures match.

## Not run, not known

- NOT RUN: xrhands, xrfix, xrtest, any long suite, the trigger-start trial, the joined game (yours: 276o/p). So whether the joined gallery now reads the first request at 200 mm instead of 221 and 250 mm is **not measured here**. WORKED OUT only: the check's 20 and 50 mm cases are the shape you described.
- NOT TESTED: the hands changed over at a picture between the squeeze and the step. READ: the code takes the squeeze away there.
- Off-centre contact, the glove's 50 to 104 mm from the bar and the post: untouched, a separate open question (the design note for 829 follows after 827).
- UNKNOWN without a headset: the real picture rate, how far a real hand goes between a squeeze picture and the next step, real controller drop-outs.

## Files with this note

- `xr-63-squeeze.bundle`
- `xrsqueeze-lines-3dc76879.txt`, `xrsqueeze-lines-before-978a6995.txt`, `xrsqueeze-compare-3dc76879.txt`
- `xrsqueeze-3dc76879.json` (297,746 B, raw), `xrsqueeze-before-978a6995-on-3dc76879.json` (299,020 B, raw)
- `xrpull-compare-3dc76879.txt`, `xrnear-after-3dc76879.json`, `xr-63-lane-n11-checks.txt`
- Kept here, not attached (ten files at most): `xrpull-sq-3dc76879.json` (1,385,465 B), `xrpull-lines-3dc76879.txt`, `xrpull-sq-fallback-3dc76879.json`, `xrnear-lines-3dc76879.txt`, all in `/home/user/workspace/`.
