# Night builder: R403a diagnostic and R405 proposal, the numbers first (written 1:19 PM MT, Dec 16)

No code is changed for this. Nothing is sent as a bundle. The numbers below are computed in Node from build cffd4cd0
(`data/rooms.json`, `data/map.json`, `config/rules.json`, `src/game/own.js` movesOf) by `night-r405-proposal-table.mjs`
(beside this file; run from the root of a tree: `cp` it there, `node` it). J9 is Play's line of note 220, not on build.

## The mail (copy)

R405, the numbers first, as lead 576 asks: the proposal changes poses that existing checks hold, so it needs your word before I code.
Cause (MEASURED, by reading `moveParts` in src/game/things.js): the work of the picture is divided by the fix's seconds less one step over the WHOLE fix, and each part then takes its share of that. At a true pause at a handoff the next part is therefore out by (lo x secs / (secs - 0.25) - lo) / (hi - lo) of its way. My sum gives your four figures: J9 17.14 mm, J7 8.18 deg, J8 13.64 deg, J3 7.11 deg (STATED by you as observed; MEASURED here as the sum only; no browser run of mine yet).
Proposal B: each part goes its own way inside its own share of the count: from lo x secs to hi x secs; only the LAST part ends one step early (secs - 0.25), as now. One-part faults: the same expression as now. Second part 0 at the handoff.
Cost: the first part of a pair stands up to 3.98 deg behind today's pose mid-way; tools/parts.mjs' own sum and R399a's "exactly night-55's progress" for J9 no longer hold for pairs.
Needs a ruling: B, or the alternative A in the file. Queue unchanged; I go on with it.

## 1. Cause (MEASURED by reading the code; the sum checked against your four observed figures)

src/game/things.js, moveParts, today:

    way  = secs - dt                               (dt = 0.25, one step of the rules)
    work = min(1, s.work(j, alpha) / way)          (the picture's work over the whole fix, 0 to 1)
    part i:  k = clamp((work - lo) / (hi - lo))    (lo, hi: the part's share of the count, 0 to 1)

R391 (mail 491) made the way one step shorter so that a part is at `to` in the last picture before the step that has the fault
fixed. That is right for the whole fix, and for a one-part fault. For a pair it also moves every handoff one part of
(secs - dt)/secs earlier in the picture than in the count: when the count stands exactly at the handoff (lo x secs worked, the
hand let go, the picture settled), work = lo x secs / (secs - dt), which is more than lo, and the next part is out by

    (lo x secs / (secs - dt) - lo) / (hi - lo)   of its way

| fault | secs | handoff at | next part | out at a true pause there (sum) | your observation (STATED) |
|---|---|---|---|---|---|
| J3 | 5 | 3.00 s | climate_dial, -90 to 0 deg | 0.0789 = 7.11 deg, at -82.89 deg | -82.89 deg, four idle quarters (lead 575) |
| J7 | 3 | 1.50 s | case_key, 0 to 90 deg | 0.0909 = 8.18 deg | 0 to 8.181818 deg (lead 576) |
| J8 | 3 | 2.00 s | window_latch, -75 to 0 deg | 0.1818 = 13.64 deg, at -61.36 deg | -75 to -61.363636 deg (lead 576) |
| J9 | 2 | 1.00 s | amp_plug, 0 to 120 mm (Play's line) | 0.1429 = 17.14 mm | 17.14 mm (lead 541) |
| J6 | 4 | 1, 2, 3 s | keys 5, 9, enter (go back by themselves) | 0.0667, 0.1333, 0.2 of 2 mm while held; out when let go | not observed |
| J10 | 5 | 2.50 s | fire_reset (goes back by itself) | 0.0526 of 3 mm while held; out when let go | not observed |

A part that goes back by itself is out whenever no hand is at the work, so J6 and J10 show nothing at a pause. They have the
other face of the same thing: the earlier button comes out before the count has left its share (J3's reset: at 2.85 s of the
picture's work, not at 3.00).

My own read of a true pause in the browser: NOT RUN yet (the R398 rehearsal holds the test browser). It is in the R399a tests.

## 2. Proposal B (recommended)

    w = s.work(j, alpha)                           (the picture's work in the rules' seconds; unchanged)
    part i:  a = lo x secs
             b = hi x secs          for every part but the last of the line
             b = secs - dt          for the last part of the line (as today)
             k = clamp((w - a) / (b - a))
    a part that goes back by itself is in while a hand is at the work and w < b, else out (as today, with b for hi)

What it does:
- One-part fault: a = 0, b = secs - dt, k = w / (secs - dt): the same expression as today (R391 poses unchanged).
- At a true pause at a handoff: the earlier part is at its end, the next part at 0. The quarter second credited to part one,
  drawn out after the hand lets go, settles part one and nothing else.
- Part two starts with the step of the rules that counts the first quarter second of its own share, and is at `to` in the last
  picture before the fault is fixed: R391's rule, applied to the part and not to the whole fix.
- Continuous hold: part one ends at the very picture at which part two starts. No rest between, no jump.
- Let go mid-part and taken up again: the pose is a function of the picture's work alone, so it goes on from where it stood.
- Not touched: the rules, the count, fixedAt, the seconds, s.work, inTurn / lo / hi of grips(), the grips' geometry, the fall
  to `from` when a fault starts (stage.move.trip), startAtFrom and fixture of R399a.

What it costs (MEASURED, the sum; whole table in section 4):
- The FIRST part of a pair goes its way in its share of secs, not of secs - dt: slower than today. Largest difference to today's
  pose at a settled count: J7 case_door 3.79 deg (at 1.25 s), J8 window_leaf 3.98 deg (at 1.75 s), J9 amp_door 3.75 deg (at 0.75 s).
- The LAST part starts later and goes faster: largest difference J3 dial 7.11 deg, J7 key 8.18 deg, J8 latch 13.64 deg,
  J9 plug 17.14 mm, each at the handoff itself (that is the fault being cured).

## 3. Existing criteria this conflicts with (why the numbers come first)

1. tools/parts.mjs: its own sum (`pic`: the count over secs - dt across the whole fix, then the share) for lines of more than
   one part. Checks that would fail on the new code for pairs: "held for half the fix and let go ... each part stands as far along
   as its own share", "two parts, both slides" (the made-up lines 3 and 1, 1 and 3), "with the work at every picture" (its two
   bounds, and the pace bound 1 / ((secs - dt)(hi - lo)), which the last part would exceed), and for parts that go back "in at
   every picture that fell in its share". I would change the sum to B for pairs, keep the old sum in the tool as `beforeR405`
   and write both into the record, so the outdated expected values stay on record beside the new ones; no check is dropped.
   One-part runs keep their sum as it is. Earlier records in out/ are not rewritten.
2. R399a, lead 522: "when active use exactly night-55's progress". With B the J9 door differs from night-55's progress by up to
   3.75 deg and the plug by up to 17.14 mm. Plainest reading taken: R399a is built and checked on night-55's progress, as ordered;
   R405 is a separate commit after it, and its record names the difference.
3. src/xr/fix.js and tools/xrfix.mjs (not mine, read only): they read `progress` of grips() (fix.js lines 159, 256, 324, 623).
   The shape does not change; the values for pairs do, as in the table. VR would need to run xrfix on the R405 branch.
4. Play's `__play.cut.facts()` (OPEN: all three bodies visible, door away from home by more than 1e-7): not affected.
5. The head comment of this part in things.js (R391): stays true for one-part faults and for the last part; rewritten for pairs.

## 4. Alternative A (not recommended; in table.json as `alt`)

Every part goes its way in its own share less one step: b = hi x secs - dt for every part. Part two is 0 at the handoff as well.
But part one is then at its end one quarter second BEFORE the count leaves its share (let go at 1.25 s of J7, the door is shut
although a quarter second of its work is left), there is a quarter second of rest between the parts in a continuous hold, and
part one goes faster than today instead of slower. B has none of the three.

## 5. The numbers: every settled count of every pair, today and proposed B (MEASURED: computed, not observed)

For a part that goes back by itself the figure is with a hand at the work; let go, it is out (0) in both.
"handoff": the count stands exactly where one part's share ends and the next begins.

### J3 (workshop), 5 s, build

Parts: 1 climate_reset@J3 (slide, goes back by itself, 0 to -10 mm, share 0 to 3 s); 2 climate_dial@J3 (turn, -90 to 0 deg, share 3 to 5 s)

| worked, s | part 1 now | part 1 proposed | part 2 now | part 2 proposed |
|---|---|---|---|---|
| 0.00 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (-90.00 deg) | 0.0000 (-90.00 deg) |
| 0.25 | 0.0877 (-0.88 mm) | 0.0833 (-0.83 mm) | 0.0000 (-90.00 deg) | 0.0000 (-90.00 deg) |
| 0.50 | 0.1754 (-1.75 mm) | 0.1667 (-1.67 mm) | 0.0000 (-90.00 deg) | 0.0000 (-90.00 deg) |
| 0.75 | 0.2632 (-2.63 mm) | 0.2500 (-2.50 mm) | 0.0000 (-90.00 deg) | 0.0000 (-90.00 deg) |
| 1.00 | 0.3509 (-3.51 mm) | 0.3333 (-3.33 mm) | 0.0000 (-90.00 deg) | 0.0000 (-90.00 deg) |
| 1.25 | 0.4386 (-4.39 mm) | 0.4167 (-4.17 mm) | 0.0000 (-90.00 deg) | 0.0000 (-90.00 deg) |
| 1.50 | 0.5263 (-5.26 mm) | 0.5000 (-5.00 mm) | 0.0000 (-90.00 deg) | 0.0000 (-90.00 deg) |
| 1.75 | 0.6140 (-6.14 mm) | 0.5833 (-5.83 mm) | 0.0000 (-90.00 deg) | 0.0000 (-90.00 deg) |
| 2.00 | 0.7018 (-7.02 mm) | 0.6667 (-6.67 mm) | 0.0000 (-90.00 deg) | 0.0000 (-90.00 deg) |
| 2.25 | 0.7895 (-7.89 mm) | 0.7500 (-7.50 mm) | 0.0000 (-90.00 deg) | 0.0000 (-90.00 deg) |
| 2.50 | 0.8772 (-8.77 mm) | 0.8333 (-8.33 mm) | 0.0000 (-90.00 deg) | 0.0000 (-90.00 deg) |
| 2.75 | 0.9649 (-9.65 mm) | 0.9167 (-9.17 mm) | 0.0000 (-90.00 deg) | 0.0000 (-90.00 deg) |
| 3.00 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0789 (-82.89 deg) | 0.0000 (-90.00 deg) | handoff
| 3.25 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.2105 (-71.05 deg) | 0.1429 (-77.14 deg) |
| 3.50 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.3421 (-59.21 deg) | 0.2857 (-64.29 deg) |
| 3.75 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.4737 (-47.37 deg) | 0.4286 (-51.43 deg) |
| 4.00 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.6053 (-35.53 deg) | 0.5714 (-38.57 deg) |
| 4.25 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.7368 (-23.68 deg) | 0.7143 (-25.71 deg) |
| 4.50 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.8684 (-11.84 deg) | 0.8571 (-12.86 deg) |
| 4.75 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 1.0000 (0.00 deg) | 1.0000 (0.00 deg) |

### J6 (armour), 4 s, build

Parts: 1 reset_key_1@J6 (slide, goes back by itself, 0 to -2 mm, share 0 to 1 s); 2 reset_key_5@J6 (slide, goes back by itself, 0 to -2 mm, share 1 to 2 s); 3 reset_key_9@J6 (slide, goes back by itself, 0 to -2 mm, share 2 to 3 s); 4 reset_key_enter@J6 (slide, goes back by itself, 0 to -2 mm, share 3 to 4 s)

| worked, s | part 1 now | part 1 proposed | part 2 now | part 2 proposed | part 3 now | part 3 proposed | part 4 now | part 4 proposed |
|---|---|---|---|---|---|---|---|---|
| 0.00 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 0.25 | 0.2667 (-0.53 mm) | 0.2500 (-0.50 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 0.50 | 0.5333 (-1.07 mm) | 0.5000 (-1.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 0.75 | 0.8000 (-1.60 mm) | 0.7500 (-1.50 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 1.00 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0667 (-0.13 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | handoff
| 1.25 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.3333 (-0.67 mm) | 0.2500 (-0.50 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 1.50 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.6000 (-1.20 mm) | 0.5000 (-1.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 1.75 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.8667 (-1.73 mm) | 0.7500 (-1.50 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 2.00 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.1333 (-0.27 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | handoff
| 2.25 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.4000 (-0.80 mm) | 0.2500 (-0.50 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 2.50 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.6667 (-1.33 mm) | 0.5000 (-1.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 2.75 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.9333 (-1.87 mm) | 0.7500 (-1.50 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 3.00 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.2000 (-0.40 mm) | 0.0000 (0.00 mm) | handoff
| 3.25 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.4667 (-0.93 mm) | 0.3333 (-0.67 mm) |
| 3.50 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.7333 (-1.47 mm) | 0.6667 (-1.33 mm) |
| 3.75 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |

### J7 (antiq), 3 s, build

Parts: 1 case_door@J7 (turn, -50 to 0 deg, share 0 to 1.5 s); 2 case_key@J7 (turn, 0 to 90 deg, share 1.5 to 3 s)

| worked, s | part 1 now | part 1 proposed | part 2 now | part 2 proposed |
|---|---|---|---|---|
| 0.00 | 0.0000 (-50.00 deg) | 0.0000 (-50.00 deg) | 0.0000 (0.00 deg) | 0.0000 (0.00 deg) |
| 0.25 | 0.1818 (-40.91 deg) | 0.1667 (-41.67 deg) | 0.0000 (0.00 deg) | 0.0000 (0.00 deg) |
| 0.50 | 0.3636 (-31.82 deg) | 0.3333 (-33.33 deg) | 0.0000 (0.00 deg) | 0.0000 (0.00 deg) |
| 0.75 | 0.5455 (-22.73 deg) | 0.5000 (-25.00 deg) | 0.0000 (0.00 deg) | 0.0000 (0.00 deg) |
| 1.00 | 0.7273 (-13.64 deg) | 0.6667 (-16.67 deg) | 0.0000 (0.00 deg) | 0.0000 (0.00 deg) |
| 1.25 | 0.9091 (-4.55 deg) | 0.8333 (-8.33 deg) | 0.0000 (0.00 deg) | 0.0000 (0.00 deg) |
| 1.50 | 1.0000 (0.00 deg) | 1.0000 (0.00 deg) | 0.0909 (8.18 deg) | 0.0000 (0.00 deg) | handoff
| 1.75 | 1.0000 (0.00 deg) | 1.0000 (0.00 deg) | 0.2727 (24.55 deg) | 0.2000 (18.00 deg) |
| 2.00 | 1.0000 (0.00 deg) | 1.0000 (0.00 deg) | 0.4545 (40.91 deg) | 0.4000 (36.00 deg) |
| 2.25 | 1.0000 (0.00 deg) | 1.0000 (0.00 deg) | 0.6364 (57.27 deg) | 0.6000 (54.00 deg) |
| 2.50 | 1.0000 (0.00 deg) | 1.0000 (0.00 deg) | 0.8182 (73.64 deg) | 0.8000 (72.00 deg) |
| 2.75 | 1.0000 (0.00 deg) | 1.0000 (0.00 deg) | 1.0000 (90.00 deg) | 1.0000 (90.00 deg) |

### J8 (paintings), 3 s, build

Parts: 1 window_leaf@J8 (turn, -50 to 0 deg, share 0 to 2 s); 2 window_latch@J8 (turn, -75 to 0 deg, share 2 to 3 s)

| worked, s | part 1 now | part 1 proposed | part 2 now | part 2 proposed |
|---|---|---|---|---|
| 0.00 | 0.0000 (-50.00 deg) | 0.0000 (-50.00 deg) | 0.0000 (-75.00 deg) | 0.0000 (-75.00 deg) |
| 0.25 | 0.1364 (-43.18 deg) | 0.1250 (-43.75 deg) | 0.0000 (-75.00 deg) | 0.0000 (-75.00 deg) |
| 0.50 | 0.2727 (-36.36 deg) | 0.2500 (-37.50 deg) | 0.0000 (-75.00 deg) | 0.0000 (-75.00 deg) |
| 0.75 | 0.4091 (-29.55 deg) | 0.3750 (-31.25 deg) | 0.0000 (-75.00 deg) | 0.0000 (-75.00 deg) |
| 1.00 | 0.5455 (-22.73 deg) | 0.5000 (-25.00 deg) | 0.0000 (-75.00 deg) | 0.0000 (-75.00 deg) |
| 1.25 | 0.6818 (-15.91 deg) | 0.6250 (-18.75 deg) | 0.0000 (-75.00 deg) | 0.0000 (-75.00 deg) |
| 1.50 | 0.8182 (-9.09 deg) | 0.7500 (-12.50 deg) | 0.0000 (-75.00 deg) | 0.0000 (-75.00 deg) |
| 1.75 | 0.9545 (-2.27 deg) | 0.8750 (-6.25 deg) | 0.0000 (-75.00 deg) | 0.0000 (-75.00 deg) |
| 2.00 | 1.0000 (0.00 deg) | 1.0000 (0.00 deg) | 0.1818 (-61.36 deg) | 0.0000 (-75.00 deg) | handoff
| 2.25 | 1.0000 (0.00 deg) | 1.0000 (0.00 deg) | 0.4545 (-40.91 deg) | 0.3333 (-50.00 deg) |
| 2.50 | 1.0000 (0.00 deg) | 1.0000 (0.00 deg) | 0.7273 (-20.45 deg) | 0.6667 (-25.00 deg) |
| 2.75 | 1.0000 (0.00 deg) | 1.0000 (0.00 deg) | 1.0000 (0.00 deg) | 1.0000 (0.00 deg) |

### J9 (court), 2 s, Play's line (note 220), not on build

Parts: 1 amp_door@J9 (turn, 0 to -35 deg, share 0 to 1 s); 2 amp_plug@J9 (slide, 0 to 120 mm, share 1 to 2 s)

| worked, s | part 1 now | part 1 proposed | part 2 now | part 2 proposed |
|---|---|---|---|---|
| 0.00 | 0.0000 (0.00 deg) | 0.0000 (0.00 deg) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 0.25 | 0.2857 (-10.00 deg) | 0.2500 (-8.75 deg) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 0.50 | 0.5714 (-20.00 deg) | 0.5000 (-17.50 deg) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 0.75 | 0.8571 (-30.00 deg) | 0.7500 (-26.25 deg) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 1.00 | 1.0000 (-35.00 deg) | 1.0000 (-35.00 deg) | 0.1429 (17.14 mm) | 0.0000 (0.00 mm) | handoff
| 1.25 | 1.0000 (-35.00 deg) | 1.0000 (-35.00 deg) | 0.4286 (51.43 mm) | 0.3333 (40.00 mm) |
| 1.50 | 1.0000 (-35.00 deg) | 1.0000 (-35.00 deg) | 0.7143 (85.71 mm) | 0.6667 (80.00 mm) |
| 1.75 | 1.0000 (-35.00 deg) | 1.0000 (-35.00 deg) | 1.0000 (120.00 mm) | 1.0000 (120.00 mm) |

### J10 (lobby), 5 s, build

Parts: 1 fire_silence@J10 (slide, goes back by itself, 0 to -3 mm, share 0 to 2.5 s); 2 fire_reset@J10 (slide, goes back by itself, 0 to -3 mm, share 2.5 to 5 s)

| worked, s | part 1 now | part 1 proposed | part 2 now | part 2 proposed |
|---|---|---|---|---|
| 0.00 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 0.25 | 0.1053 (-0.32 mm) | 0.1000 (-0.30 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 0.50 | 0.2105 (-0.63 mm) | 0.2000 (-0.60 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 0.75 | 0.3158 (-0.95 mm) | 0.3000 (-0.90 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 1.00 | 0.4211 (-1.26 mm) | 0.4000 (-1.20 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 1.25 | 0.5263 (-1.58 mm) | 0.5000 (-1.50 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 1.50 | 0.6316 (-1.89 mm) | 0.6000 (-1.80 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 1.75 | 0.7368 (-2.21 mm) | 0.7000 (-2.10 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 2.00 | 0.8421 (-2.53 mm) | 0.8000 (-2.40 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 2.25 | 0.9474 (-2.84 mm) | 0.9000 (-2.70 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |
| 2.50 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0526 (-0.16 mm) | 0.0000 (0.00 mm) | handoff
| 2.75 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.1579 (-0.47 mm) | 0.1111 (-0.33 mm) |
| 3.00 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.2632 (-0.79 mm) | 0.2222 (-0.67 mm) |
| 3.25 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.3684 (-1.11 mm) | 0.3333 (-1.00 mm) |
| 3.50 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.4737 (-1.42 mm) | 0.4444 (-1.33 mm) |
| 3.75 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.5789 (-1.74 mm) | 0.5556 (-1.67 mm) |
| 4.00 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.6842 (-2.05 mm) | 0.6667 (-2.00 mm) |
| 4.25 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.7895 (-2.37 mm) | 0.7778 (-2.33 mm) |
| 4.50 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.8947 (-2.68 mm) | 0.8889 (-2.67 mm) |
| 4.75 | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) | 0.0000 (0.00 mm) |

## 6. What needs a ruling

1. B as written, or A.
2. That the first part of a pair may stand up to 3.98 deg behind today's pose at a settled count (the price of B).
3. That tools/parts.mjs' sum for pairs changes with it, the old sum kept beside it in the record as `beforeR405`.

Until then nothing of R405 is coded. The queue goes on unchanged: R398 rehearsal (running), R394b, R402a checked, R392
remainder, J3, part pass, R399a.
