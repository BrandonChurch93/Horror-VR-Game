# R413, the closed return: one follow-up child of 02a9d63b (lead's mails 827, 831)

Written 7:03 AM Mountain Time, Thursday December 17, 2026. VR builder. Nobody here has a headset: every number is from scripted controllers fed into the real modules, the real body and a real night in Node, or from the usual short checks. Labels: MEASURED, READ, WORKED OUT, STATED, UNKNOWN.

## What it is

- Branch `wip/xr-64-closed-return`, head **be5bfd53a54cea70712ec65d07a15cc4da545ca3**, two commits on 02a9d63b191ba0919d42f49f48f9aea261c69a35 (the pickup parent of VR 207: unchanged, still reviewable alone). Not the curtain line: 978a6995 and 3dc76879 are not in it and are unchanged. Not on `team/xr` (84fafb30, unchanged, not sent).
  - b7ce1c4f: the change and the check.
  - be5bfd53: the check only (the trigger control given a night of its own, so that a comparison shows it by itself).
- Bundle `xr-64-closed-return.bundle`: 16,144 B, SHA-256 ff2f018b2dcb229b48458a6d42fa2005de35aa73831997f966705b04527b0ac6, made with `^02a9d63b wip/xr-64-closed-return`, verified "is okay".
- Files: `src/xr/input.js` (+10 −3), `src/xr/way.js` (+3 −1), new `tools/xrback.mjs` (348 lines).
- Built script: 1,345,641 B, against 1,345,579 B on 02a9d63b: **+62 B** (MEASURED, lane job n12). 0 emulator files in `dist`.
- `origin/build` is ac43bfc2; READ: no source of the game, no config and none of my tools moved since 8a5dd916, so nothing was merged into this isolated child.

## What it does (READ in the commit)

It uses the state 02a9d63b already has (`armed` and `fresh.take` in `input.js`: "this grip has been seen open, from a controller that is there, since that controller was last wholly gone"). No second copy.

1. `input.js` lets the source read `armed`.
2. The source tells `way.js` `fresh: full || input.armed`. `way.js` takes an edge on a closing only when that is not false. The grip's level is told as it is.
3. The source tells `fix.js` the closing edge as `f.closed && f.take` (it was `f.closed`). `fix.js` itself is not touched.

So a grip that is closed when its controller comes back from being wholly gone starts no hold of an edge and of no piece, and goes on starting none while it stays closed. Seen open, then closed again: it takes. A hold the step never ended (gone and back between two body steps) goes on, because the level never dropped at a step.

Not changed: the taking up of a thing (the parent's), the trigger with a thing in the hand, the start of a session, the headset's own menu, the hands changed over, the other hand on the wheel (`closedR`, `grabR`), the place alone lost, the keys, `numbers.js`, `fix.js`, `hands.js`.

## MEASURED: tools/xrback.mjs (new; Node, about 4 s)

All 23 hiding spots (H19 in the night of seed 3, H21 in seed 2: their cover is away in seed 1; the rest seed 1), both hand settings: 46 runs a line. The pieces: the handset J2 (seed 5), the wheel J4 (seed 1), the case door J7 (seed 4), both hand settings: 6 runs a line. Each piece is judged only after a plain close is seen to take it; all six were.

On clean be5bfd53: **PASS 22 of 22 lines, 10 notes.** With 02a9d63b's `src/xr` in the same check: **FAIL 10 of 22**; the 10 that pass are every CONTROL and every "as it was" line; the 12 that fail are the 12 lines of this change. Run for run: **612 the same, 372 differ** (984 runs each).

| Line | 02a9d63b | be5bfd53 |
|---|---|---|
| CONTROL controller there all the time: a close takes the edge at that step; a close between two steps takes it at the next | 46 of 46; 46 of 46 | the same in every picture |
| Gone for 5 pictures (grip closed meanwhile), back closed at the edge for more than two rules steps: edge not taken, no pulse, no use, no grab, nothing taken up, body stays free | 0 of 46 | 46 of 46 |
| Then seen open: nothing; closed again: taken at that step | 30 and 40 of 46 | 46 and 46 of 46 |
| H2, H9, H16 (the take is the use): the closed return does not start the hiding; open and closed again does, as a plain close does | closed return hid the body in 6 of 6 | quiet 6 of 6; open, closed: use told 6, body starts to hide 6 of 6; plain close 6 of 6 |
| Grip open, gone and back closed between the same two body steps: no edge at that step or after; open, closed: taken | 0 of 46 | 46 of 46; then 46 of 46 |
| A close that waits, gone and back closed, all between the same two steps (no hold had begun) | 0 of 46 | 46 of 46; then 46 of 46 |
| A close that waits, gone, back OPEN, closed again, all between two steps: taken at the step | 46 of 46 | the same in every picture |
| A close that waits, gone between and still gone at the step; back closed; open, closed | 0 of 46 | 46 of 46; then 46 of 46 |
| Place alone lost (controller there): open then closed when back: taken; closed while lost and back still closed: nothing, then open, closed: taken | 46, 46, 46 of 46 | the same in every picture |
| A hold pulled the whole stroke: one pulse; the same with gone and back closed between two steps half way: still held at the same place, pulled on, one pulse | 30 of 30; 30 of 30 | the same in every picture |
| A hold, gone for more than one rules step (the hold ended), back closed and carried the whole stroke: not taken again, no pulse; open, closed: taken | 0 of 30 | 30 of 30; then 30 of 30 |
| A thing that can be taken up lying in reach of the hand at the edge, gone, back closed: neither edge nor thing taken, no use, no grab; open, closed: what a plain close takes (the edge) | 0 of 40 | 40 of 40; then 40 of 40 |
| CONTROL a thing in the hand: the trigger takes the edge, the thing stays | 46 of 46 | the same in every picture |
| CONTROL pieces (J2, J4, J7): a close takes it; a close between steps takes it at the next; opened: let go | 6, 6, 6 of 6 | the same in every picture |
| Piece: gone 5 pictures, back closed more than one rules step: not taken, no use, the fault's count not gone on; open, closed: taken | 0 of 6 | 6 of 6; then 6 of 6 |
| Piece: gone and back closed between the same two steps, grip open before or a close waiting | 0 of 6 | 6 of 6 each; then 6 of 6 |
| Piece: a close that waits, gone, back OPEN, closed, between two steps: taken | 6 of 6 | the same in every picture |
| Piece held, gone and back closed between two steps (never ended): still held, no let go, no second take | 6 of 6 | the same in every picture |
| Piece held, gone for more than one rules step (ended), back closed: not taken again; open, closed: taken | 0 of 6 | 6 of 6; then 6 of 6 |
| Piece: place alone lost, closed meanwhile, back still closed: not taken; open, closed: taken | 6 of 6; 6 of 6 | the same in every picture |
| CONTROL the wheel J4: each hand takes the rim by its own grip | 2 of 2 | the same in every picture |
| Wheel held by both, the hand that uses gone for more than one rules step, back closed: it does not take the rim again, the other hand's hold as it was; open, closed: taken | 0 of 2 | 2 of 2; then 2 of 2 |

The thing lying in reach: 40 of 46 runs judged. In H4, H7 and H9 (both hands) the thing let go came to lie 0.68 to 1.17 m from the hand, out of reach; those 6 are not judged.

## Three things told and not asked (for the lead)

1. **A thing carried, then lost with the controller.** The edge is held by the trigger; the controller is wholly gone for more than one rules step; the thing is let go while gone (the 817 rule; the same in both). Back with the grip closed and the trigger down: on 02a9d63b the now EMPTY hand's closed grip took the edge again in 40 of 46 runs (all but H2, H9, H16); on be5bfd53 in 0 of 46. This is the grip of an empty hand after a whole loss, so it falls under 827's rule, and the trigger's own behaviour with a thing in the hand is the same in every picture (the CONTROL). But it is a difference in a run that began with a thing carried: say if it must stay as it was.
2. **A reclose faster than one body step.** After a closed return, the grip opened and closed again at pictures between the same two body steps: not taken (0 of 46), nor in the two steps after; open for one whole step, closed: taken, 46 of 46. READ why: `way.js` reads the grip's level at a step, as the build does for any reclose; a step must see it open. WORKED OUT: that is 1/60 s, 16.7 ms. Whether a real grip button can open and close inside that: UNKNOWN, not measured.
3. **Not this change's, and the same in every picture on both:** the first picture of all closed (edge taken in 0 of 46); session start, no controller for 5 pictures, then closed (46 of 46); menu up, closed meanwhile (46 of 46); hands changed over, the new hand closed (24 of 46); the OTHER hand (the flashlight's) on the wheel, gone for more than a rules step, back closed: it takes the rim again (takes 2), both hand settings. Per 827 and 831 none of these was extended.

## MEASURED: the parent's pickups, compared separately

- `tools/xrgone.mjs` (unchanged) on be5bfd53: PASS 12 of 12 lines, 9 notes.
- Against the parent's own raw report (`xrgone-02a9d63b.json`): **all 21 groups of pickup runs the same in every picture, 18 of 18 each (378 runs).** The two groups that are not pickups differ, as they must: "edge" 4 of 46 the same, "piece" 2 of 4 the same (44 runs differ). In all: 384 the same, 44 differ.
- `tools/xrnear.mjs`: 7 of 7 lines, 9 things, both hand settings (18 runs); the record is byte-identical to the one on build 8a5dd916.

## MEASURED: short checks on clean be5bfd53

Lane job n12 (187 s, 6:59:10 to 7:02:17 AM, EXIT 0, 0 changed files): smoke PASS; determinism PASS with the five pictures 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (unchanged); gate fails on "branch" only, 23 of 23 approved pictures match.

## Not run, not known

- NOT RUN: xrhands, xrfix, xrtest, any long suite, the trigger-start trial, the joined game. No picture was drawn.
- NOT TESTED: the other faults' pieces (levers, knobs, buttons, slides, J3, J5, J6, J8, J9). READ: they get the same closing edge from the source, so the same rule holds for them, but no run shows it.
- The debugging of the check: its first run was 16 of 21. Both causes were the check's own (the case door's handle moves by itself as the fault breaks, so the hand was 269 mm off; the hiding was asked over 3 pictures, less than a rules step). No source was changed for either.
- UNKNOWN without a headset: how often a real controller drops out wholly, for how long, and what its grip reads when it comes back.

## Files with this note

- `xr-64-closed-return.bundle`
- `xrback-lines-be5bfd53.txt`, `xrback-lines-before-02a9d63b.txt`, `xrback-compare-be5bfd53.txt`
- `xrback-be5bfd53.json` (4,663,470 B, raw)
- `xrgone-lines-be5bfd53.txt`, `xrgone-compare-be5bfd53.txt`, `xrgone-be5bfd53.json` (1,325,698 B, raw)
- `xr-64-lane-n12-checks.txt`
- Kept here, not attached (ten files at most): `xrback-before-02a9d63b-on-be5bfd53.json` (4,625,616 B), `xrnear-after-be5bfd53.json`, `xrnear-lines-be5bfd53.txt`, all in `/home/user/workspace/`.
