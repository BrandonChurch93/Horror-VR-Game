# R405 B: xrfix line 2 follows the night's new sum (QA-only child of 2a7f302e)

VR builder, for the lead's mail 838 (Dec 17). Written 8:11 AM MT.
Labels: MEASURED (run here; where and how is said), READ, WORKED OUT, UNKNOWN.

## What is sent

`xr-65-r405-line2.bundle`: 20,366 B, SHA-256 31ddead3181909fc9a6ceb834ea486791bd8b446b4c6518d6b4a90f2bb286f99, "is okay".
Range `2a7f302e..wip/xr-65-r405-line2`. Three commits, tools only, each with the trailer once.

| Commit | Parent | File | What |
|---|---|---|---|
| 547522e3 | 2a7f302e | tools/xrturn.mjs (new, 235 lines) | The file of VR 214, unchanged (SHA-256 090b08f1…40f0) |
| 0089d9db | 547522e3 | tools/xrfix.mjs (38 lines in, 7 out) | Line 2's arithmetic, its record and its words. Nothing else |
| 3a763339 | 0089d9db | tools/xrsum.mjs (new, 203 lines) | The Node check of the two sums |

- Tip 3a763339619dd02af221600ff755f196f6ea58bc. Parent chain 3a763339, 0089d9db, 547522e3, 2a7f302e.
- Isolated: team/xr is not an ancestor; no other trial is. Build was not merged in (it stood at 6d15be6a when I fetched;
  the child holds ac43bfc2 through B).
- No file under src/, config/, data/, public/ or package.json differs from 2a7f302e (MEASURED: 0 lines of diff).
- Built files: 0 bytes added. The built script is 1,345,737 B, as on 2a7f302e. Its SHA-256 on the tip:
  a508a6a131057e5e2f6a6d3d741180a251060a061c400a5ea10e68f25097121f. The script holds the commit's short name
  (READ in it once: `commit: 3a763339`), so its hash is this tip's own.

## The change in tools/xrfix.mjs

READ, what line 2 does: the hand works a part, lets go, and 2 s later the part must stand where the rules' count
leaves it. That place is worked out from the count, the fault's seconds and the room's shares, not read from the game.

| | The sum |
|---|---|
| Before R405 (`leftAt`, kept as it was) | share of the way = (min(1, worked / (S - step)) - lo) / (hi - lo) |
| R405 (`leftAtR405`, new) | a = lo x S; b = hi x S, or S - step for the LAST part only; share = (worked - a) / (b - a); 0 if b is not past a |

S: the fault's seconds. step: 0.25 s (config/rules.json). lo, hi: the room's own shares, as the tool always read them.

**Which sum a part is held to is settled by what the part is, before any place of it is read:**

- a part of the night's in a line of two parts or more: R405;
- a part alone in its line (J1's lever, a knob, the wheel), and every plain shape of mine: the sum before, unchanged;
- a part that goes back by itself: at its start, as before; no sum is asked.

Nothing measured decides it: no closeness, no observed place, no field of R417. There is no switch in the tool. For a
build before R405 the tool as it was is run unchanged (tools/xrfix.mjs of build ac43bfc2, git blob 15182f56b262); the
record says so (`line2.before`).

The two comparisons R405 changes, and only these:

| Line 2 of | Part | Lets go at | R405 (held to) | Before R405 (kept in the record) |
|---|---|---|---|---|
| J3 | the dial, last of two | 3.5 s of 5 | 64.2857 degrees | 59.2105 degrees |
| J7, J8 (every line of things that stay) | the first thing | 1 s of 3 | 66.6667 %, 50 % | 72.7273 %, 54.5455 % |

For each the record now holds `stop.open.left`: the sum's name, worked, secs, step, lo, hi, parts, part, last, `B`,
`beforeR405`, and the expected value by both. The line prints both ("worked out: …; by the sum before R405: …"). The
words after the line name R405.

Not touched: the bars (0.01 degrees, 0.000001 of a share), where the hand lets go, the waits, the clocks, the contact,
the negative controls, the stationary limits, line 1, the single parts, the shapes of mine, any file of the game.

One thing to know (READ): the tool takes a part's lo from the part before it (`to`), as it always did. The page's
state of a piece does not carry lo. On J3, J7 and J8 the shares follow one another, so it is the room's lo.

## The Node check, tools/xrsum.mjs: 14 of 14 (MEASURED, Node, no page)

It does not hold a second copy of the sums. It reads the lines of tools/xrfix.mjs between two marks and runs those.

| Held against | Result |
|---|---|
| Night's own records in the tree (out/handoff-*.json; his tool, flat page): where each part stood with the hand off. 27 places of parts that stay: 18 at the middle of a part, 9 at a handoff | read 6 of 6 files; each place the same through four counted quarter seconds, 27 of 27 |
| R405 sum on R405 B: J3, J7, J8 and his two made-up lines (last part with no way; less than none) | 21 of 21 within half of the sixth place |
| Sum before R405 on his control, build fe4589d8 (J7) | 6 of 6 |
| Each sum on the OTHER build (must not fit) | before-sum on B: 11 of 21 off. R405 sum on the old build: 3 of 6 off |
| Sum before R405 against his tool's own `beforeR405` | 21 of 21 |
| The emulated headset, VR 214: second part, let go exactly at the handoff, B 2a7f302e | R405 sum: -90, 0, -75 degrees, as read. The other sum is 7.1, 8.2, 13.6 degrees off |
| The same on build ac43bfc2 | sum before: -82.8947, 8.1818, -61.3636, as read. The R405 sum is off |
| Both sums done again in whole numbers, every count of 8 lines (two and three parts, 0.5 to 5 s) | 426 of 426 within 0.000000000001 |
| R405 at the edges: 0 until the count reaches the share; at the end exactly at the end of the share; the last part exactly one step before the fix; never back, never outside 0 to 1 | 17 of 17, 9 of 9, 5 of 5; 0 exceptions |
| The guard of the empty stretch (0 s, 0 s, -0.125 s) | 3 of 3 stand at the start at every count |
| What the tool's lines call (`leftOf`) on Night's B places | 21 of 21 held to R405 and met |
| `leftOf` for a part alone and a shape of mine | the old sum to the last place, 148 of 148 counts |
| Three sums written wrong on purpose, on Night's B places | all caught: every part a step early, 4 of 21 off; no part a step early, 3 of 21 off; the sum before R405, 11 of 21 off |

MEASURE note of the check: the sum before R405 has a part on its way at or before its own share at 8 counts of the
grid; R405 at none.

**Can the check fail?** MEASURED: eight changes made on purpose to the tool's own lines, each run through the check in
a copy. All eight failed (exit 1): the last part not shortened; every part shortened; the guard taken out; the old sum
without its step; a part alone held to R405; a line of several held to the old sum; the first part taken for the last;
a shape of mine held to R405. The first try missed the sixth; the check was made stricter (it now asks `leftOf`
against Night's places) before the commit.

The check also printed, before any page was run, what line 2 would find on B: 66.6667 %, 50 %, -64.2857 degrees (the
room's own number for the dial; the tool reads the pointer with the other sign, 64.2857).

## One targeted run on B (MEASURED: emulated Quest 3, iwer 2.9.2, built page, lane n15, 425 s)

`node tools/xrfix.mjs --dist dist --only J3,J7,J8 --width 640 --height 320 --tell` on the tip 3a763339: the usual two
lines for each fault, no line skipped. **XRFIX PASS, 6 of 6.**

| Fault | Line 1 (fixed by the hand) | Line 2: read 2 s after the hand let go | Held to (R405) | Sum before R405 |
|---|---|---|---|---|
| J3 | PASS, 5 s | dial 64.28571428571429 degrees | 64.28571428571429 | 59.21052631578948 |
| J7 | PASS, 3 s | door 0.6666666666666666 | 0.6666666666666666 | 0.7272727272727273 |
| J8 | PASS, 3 s | leaf 0.5 | 0.5 | 0.5454545454545455 |

So with the tool as it was, these three lines would have failed on B by 5.08 degrees, 6.06 and 4.55 points of the way
(WORKED OUT from the two columns; the old tool was not run on B).

## Bundle checks on the tip 3a763339 (MEASURED, lane n16, 192 s)

- smoke: SMOKE PASS
- determinism --samples 2: DETERMINISM PASS; the five pictures 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24,
  db2257d64ee3976e, 4ca2247e431a0520: unchanged
- gate: GATE FAILED (1), the one line "branch on wip/xr-65-r405-line2"
- build: built; iwer files in dist: 0

## Not run, on purpose

No broad run: no xrtest, no whole xrfix, no xrhands. No repeat of VR 214's runs. No J9 fixture, no R399a, no trigger
or exhaustion run. The original tool was not run on a build before R405 again (VR 214's base readings and Night's
control stand for it in the Node check).

## Gaps

- The tool's line 2 has now met R405 on three faults at one stop each, seed 1, the left hand. Any other line of several
  parts on this page (J10 has two: READ in Night 152) was not run with it: UNKNOWN until the lead asks.
- A line whose shares do not follow one another would get the wrong lo from the tool (see above). None is known.
- Nothing here says how a handoff feels in a real headset. UNKNOWN.

## For VR 214

Taken as the lead says (mail 842): the 84 and 81 mm of that note are estimates from the count picture to rest, not
travel after the release.

## Files

- `xr-65-r405-line2.bundle`
- `xr-65-lines.txt`: every line of lanes n15 and n16 and the eight changes on purpose
- the two records, each a losslessly compressed .gz (unpacked: the same bytes); the originals are kept:

| Original | Length | SHA-256 of the original |
|---|---|---|
| xrfix-b-line2-3a763339.json | 18348 B | 98904a7aa04df048aebe3cd7ffb95e60d794e52a9df898a2661c425fbe08576d |
| xrsum-3a763339.json | 62814 B | 63ffad1ae9e852f9d4f2c172fd2385821b43825b03de6128a20a9319c6d1ea61 |
