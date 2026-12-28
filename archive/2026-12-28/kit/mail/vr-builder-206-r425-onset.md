# VR builder · R425 · the first squeeze on the gallery hem (mail 820, all first choices)

Branch `wip/xr-61-onset`, head `978a6995` (commit `337d7fc6` on `1faa4c64`, then a merge of build `8a5dd916`).
Bundle `xr-61-onset.bundle`: 8,715 B, SHA-256 `18cdede9cb2f255028de51284246ed5e2d30c6ed1cd402a89ca41779754070ed`.
It needs `1faa4c64` (VR 204) and build `8a5dd916`. It holds no Play or Night work and no R413 work. `team/xr` is unchanged (84fafb30).

Labels: MEASURED = a check I ran here printed it. READ = read in the source. WORKED OUT = arithmetic on measured or read values. STATED = said by someone else. UNKNOWN = nobody has measured it.

## What changed

Two files, both mine.

1. `src/xr/way.js`, 13 lines in, 3 out (READ, `git diff wip/xr-60-rest`).
   - The edge record has one new field, `from`, 0 when the record is made.
   - At the step a hand takes hold (closed and near, not held before), `from` is set: on the hem the night draws, to where the hand is along the hem's way; on every other edge, to 0.
   - The hem's place is `clamp(along − from, 0, need)` where it was `clamp(along, 0, need)`.
   - Nothing else: the take test (`far3(hand, bar) <= 0.14`, no epsilon), the hold test (0.3 m from the bar), the use at `need − 1e-9`, the way back, the pulse and the numbers are as they were.
2. `tools/xrpull.mjs`: the new lines below, a `--fallback` run, a NOTE kind of line (told, not asked), the compare also looks at the bar's place for the two new control groups.

"The hem the night draws" is the test that was already in the file (`led`): H19, taken from outside, the hem with the room record's own place for the hand, a curtain that is there this night. Not the way out from inside, not the stand-in edge used when the record gives no place, not any other spot (choice 4a).

## The four choices, as built

| Choice | Built | How it is checked |
|---|---|---|
| 1a fixed start, no slipping, no credit at the stop | `from` is written at the take and at no other step | the stop line: 60 mm inward and back earns nothing; the use comes 200 mm from the start |
| 2a hold from the bar as now | hold test untouched | large-step note; all earlier hold lines the same |
| 3a same 0.14 m test, no epsilon | take test untouched | 139.999 mm taken, 140.001 mm not, 140 mm told only |
| 4a only the real outside H19 hem | `from` is 0 everywhere else | 36 other-edge runs, 2 inside runs, 2 fallback runs: the same as before, bar included |

## MEASURED: `node tools/xrpull.mjs` on 978a6995, clean tree

48 of 48 lines pass, 2 notes. Scripted controllers in Node, both hands in every line, no picture, no page, no headset. The record has no place for the hand at H19 on this tree, so the check gives it (`[47.24, 1.05, 38.81]`), as in VR 204.

The same lines with the modules of `1faa4c64` (`--xr=`): 44 of 48. The four that fail there are the four new off-centre lines (first contacts, the stop, out-and-back, second takes), which is the fault R425 describes.

New lines (each for the left and the right hand, the results were the same for both):

1. **First contacts inside the take, 16 places.** In mm as [along the way, up, deep]: [0,0,0], [139,0,0], [−139,0,0], [139.999,0,0], [−139.999,0,0], [90,80,40], [0,100,0], [0,0,100], [0,−100,0], [0,0,−100], [100,80,40], [−100,−80,−40], [50,0,0], [−50,0,0], [−90,80,−40], [70,−120,0]. 16 of 16:
   - the squeeze picture: held, the number is 0 itself, the bar at the hem's rest; three more pictures with the hand still: 0;
   - 39 pictures of 5 mm each: the number equals the travel since the squeeze (furthest off 0.00 mm, bound 1e-9 m), the bar on the hem (0.00 mm), nothing lost;
   - the glove's distance from the bar is what it was at the squeeze (change 0.00 mm, bound 2e-6 m, the bar's place is recorded to 1e-6 m);
   - 199.999 mm of travel for three pictures: no use; 200 mm: the one use; the next picture: no second use.
2. **Outside the take, 6 places**: [141,0,0], [100,100,0], [140.001,0,0], [−140.001,0,0], [0,140.001,0], [0,0,−140.001]. 6 of 6 not taken, and the squeeze held on and carried 250 mm across the hem takes nothing.
3. **Exactly 140 mm (NOTE, nothing asked of which are taken).** Up and down: taken. Out, in, deep, toward the player: not taken. Where taken: 0 at the squeeze, 50 mm of travel is 50 mm. Neighbours either side work (lines 1 and 2). Which side 140 mm falls is the arithmetic of the hand's place through the rig's frame; I did not change it.
4. **Inward at the stop.** Taken 50 mm out; the hand goes to 35, 20, 5, −10 mm and back to 50: the hem is 0 in all nine pictures, held. Out again: 30, 100, 150, 190 mm with the hand at 80, 150, 200, 240. No use with the hand at 249.999 mm; the use at 250 mm.
5. **Off centre, out and back and out.** Taken 100 mm in and 50 mm up; out 120 mm, back to 40, out to 190: the number and the bar are the travel in every picture, no use; let go there, it goes back in 23 steps of at most 8.33 mm.
6. **A second take from the other side, after five endings.** A hold taken 100 mm to one side and drawn 80 mm, then ended by: letting go; the controller giving no pose; the body turning away; the hand 0.35 m off the hem's way; a new night. The hand then comes closed and still to 100 mm on the other side. Both orders of the sides, so 10 runs a hand, 10 of 10:
   - nothing is held or used while the old squeeze is still held;
   - after the hem is at rest and the hand has opened, the new squeeze moves the hem 0 m, 50 mm of travel is 50 mm, no use at 199.999 mm, the use at 200 mm.
7. **Large steps in one picture (NOTE).** The closed hand carried in one picture, from 139 mm in / the centre / 139 mm out, by 200, 300, 450 mm (and 550 from the centre): the use in 8 of 10; the hand lets go, hem at 0, in two: centre + 550 mm and 139 out + 450 mm. In those two the hand ends more than 0.3 m from the hem's end, which is the hold rule as it was. I changed no threshold.

Controls:

- Compare of every run, modules before against after (`xrpull-onset-compare-978a6995.txt`): 184 runs the same, 48 differ. The 48 are off-centre runs at the hem only (first contacts, the stop, second takes, two of the jumps). The same: every earlier run (rest, release, regrip, the R425 rest lines and sweep, use, missing, turn, night, end, off, exit, count, renight), the centre first contact, curtain gone / away / still, 44 runs at the other spots, 36 other-edge runs taken 100 mm off centre, 2 runs on the way out of H19 taken off centre, 2 runs with the curtain away and the hand off centre.
- `--fallback` (no place given for the hand at H19, so the stand-in edge): 2 of 2, and the same before and after, bar included.
- The numbers: reach 0.35 m, pull 0.2 m, grip 0.14 m, hold 0.3 m, back 0.4 s, unchanged.

## Found on the way, left as they are (the same before and after, MEASURED)

- With the hand closed 100 mm off centre at the other edges this night: H1, H12, H13, H17, H20 are shut this night and give their one pulse with the squeeze; H21 draws no bar and nothing is taken. The first wording of my control line did not allow for these; I changed the line's wording, not the code.
- The one picture in which the body turns away still says held (hem unmoved, no use); the next says let go. This is the one-step lag already written in the turn line.
- Exactly 140 mm is taken up and down but not along or across (above).

## One short job in the lane (n8, 187 s), on 978a6995, clean tree — MEASURED

- smoke PASS;
- determinism PASS, the five pictures 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same as before);
- gate: fails on "branch" only (23 of 23 approved pictures match);
- the built script: 1,346,404 B. That is 50 B more than `1faa4c64` (1,346,354 B) and 944 B more than build's own (1,345,460 B, measured on bf5a0b63; 8a5dd916 changed no source file). No emulator file in the build.

## How it should look (WORKED OUT from the code, not seen)

- The glove is drawn at the real hand; nothing moves it. The bar is on the hem. At the squeeze neither jumps.
- A hand that closes off centre keeps its gap to the bar for the whole draw: the same vector, at most 14 cm. Example: closed 139 mm out, the glove is 139 mm ahead of the bar from the first picture to the use.
- A hand that goes inward past its start leaves the bar at rest and the gap grows by that much.
- Whether that gap reads as a floating glove is not measured here. It is your review (joined mesh, stereo).

## NOT RUN

xrfix (your word: none on temporary inputs), xrhands, xrnear, the whole xrtest, the page, the emulator, your observer (`curtain-motion-check`, it needs Night's reader), anything with Night's or Play's work joined. In a real headset: UNKNOWN.

## Raw evidence attached or beside this note in `/home/user/workspace/`

- `xrpull-onset-978a6995.json` (1,385,465 B): every picture of every run, after.
- `xrpull-onset-before-on-978a6995.json` (1,378,199 B): the same lines with the modules of 1faa4c64.
- `xrpull-onset-fallback-978a6995.json`, `xrpull-onset-fallback-before-on-978a6995.json`.
- `xrpull-onset-compare-978a6995.txt`, `xrpull-onset-lines-978a6995.txt` (all 50 lines as printed).

## Waits on whom

- Lead: the joined mesh, the clearance at x≈46.90, the stereo review of the glove's gap, and whether this goes further.
- Lead: a word on the plan-only file for 817 (`out/work/plan/gone-grip-plan.md`: an empty hand whose controller was wholly gone and comes back closed is not a new squeeze). Not started.
- Night: the `want` contract for R413.
- Me: nothing else on R425 until your word.
- Brandon's headset: everything in a real headset.
