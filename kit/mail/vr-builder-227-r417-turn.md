# VR builder: R417, why `use` dips and what a hand can do about it (the lead's mail 855)

December 17, Mountain Time. An explanation and a narrow proposal. Nothing was run for this note: no tool, no browser, no patch. The numbers come from the six records of VR 218 as they lie on disk (`xrwork-count.json`, `xrwork-glide.json`; read again, not made again) and from the code of 341b6152. Labels: MEASURED (in those records, Node only, a hand written by the tool, no headset), READ, WORKED OUT, UNKNOWN.

Count and glide both stay held. No tolerance, speed, threshold, reach or drawing is touched or proposed to be touched.

## Three different things

| | what it is | where it comes from | how it moves |
|---|---|---|---|
| The controller's turn | how far the wrist has rolled about the part's axis since this grip closed (`t.turned`) | the controller's pose, new at each picture | as the player moves |
| The count | the work the rules have credited (`partWork(...).progress`) | the rules, every 15th body step (4 a second) | in jumps of one whole count: 25 degrees on the latch, 18 on the key, 12.857 on the tap and the dial |
| The drawn part | the night's smoothed picture of that count | the night's drawing, between the count before and the count now over the 15 body steps after a count | evenly, always behind the count, by up to one count |

The rule in `fix.js` (READ, `knob.step`): `use` is true while the controller's turn is at least what the part is on by since the grip, less `fix.behind` 8 degrees. Only what "the part is on by" means differs:

- count: the count itself, jumps and all;
- glide (the separate trial): the same count taken evenly over the 15 body steps after it, by body steps and not by pictures, so it is the same however the steps fall into pictures;
- pose (before): the drawn part as this page took it once a picture. That is what paid a still hand 2 instead of 1 with the pictures, and is ruled out (mail 699).

The rules credit a step only when `use` was true at the one body step just before it (READ, `src/game/body.js:196` writes `use` anew every body step).

## Why the hand that follows dips

The follow hand of `tools/xrwork.mjs` turns exactly as far as the part was drawn in the last picture, never further. It is by its making the slowest hand that still moves: it waits for the picture.

- Under count it is behind by a whole count the moment the rules count: 25, 18 or 12.857 degrees, each over 8. `use` goes off until the drawing, and so the hand, comes within 8 degrees. MEASURED, start 0, one body step a picture: latch 1×15, then three times (0×12, 1×3); key 1×15, then five times (0×10, 1×5). Where the 0 run reaches the body step the rules read, the count is lost: the latch at 5 body steps a picture, starts 0, 1 and 11, paid 1 0 1 0 1 0 1, fixed after 94 to 105 body steps and not 46 to 60.
- Under glide it is behind only by what the drawing went on since the last picture: the count's degrees × body steps a picture ÷ 15 (WORKED OUT). That is over 8 only for the latch at 5 body steps a picture: 25 × 5 ÷ 15 = 8.33. Latch at 4: 6.67. Key at 5: 6.0. Tap and dial at 5: 4.29. MEASURED to agree: the only dips under glide are the latch at 5, one body step long, the last one before each picture, at all six starts (6 to 8 body steps in all). Only at start 0 is that body step also the one the rules read (pictures every 5 and rules every 15 fall together): paid 1 0 1 0 1 0 1, 105 instead of 60. At starts 1, 4, 7, 11 and 14 `use` dips and nothing is lost.
- 5 body steps a picture is 12 pictures a second. The margin is a third of a degree. Whether a headset session ever draws that slowly: UNKNOWN.

## What a player can legitimately do

Turn the hand and let the part come after. The rule never asks the hand to match the picture; it asks the hand not to be behind. So the hand that is paid without a dip is the one that leads.

MEASURED in the same records (latch; the other three knobs the same in the note's appendix A):

| hand | count | glide |
|---|---|---|
| ahead: turns evenly, 1.5 times as fast as the count can go | paid 4 of 4, no step lost; `use` never off at starts 0, 1, 4; off 2 to 13 body steps around the first one or two counts at starts 7, 11, 14 | `use` never off, any start, any grouping |
| pace: turns evenly, as fast as the count can go (latch 100 degrees a second, key 72, tap and dial 51.4) | paid 4 of 4, no step lost, but `use` off 0 to 42 body steps: a dip after each count unless the grip closed on a step of the rules | `use` never off, any start, any grouping |
| follow: waits for the picture | as above: dips always, counts lost at 4 and 5 body steps a picture | no dip but the latch at 5 body steps a picture |

So, in plain words:

- Under glide: a hand that turns at the part's own pace or faster has no dip at all. A hand that waits for the picture has none either unless the picture is slower than 12.5 a second on the latch (9 on the key, 6.4 on the tap and the dial; WORKED OUT), and then leading the picture by a third of a degree is enough.
- Under count: only a hand well ahead is free of dips, because the count jumps. A hand at the part's exact pace still dips after each count, though it loses nothing. A player cannot see the count, so cannot aim at it. This is the reason to prefer glide if one of the two is taken; the choice stays yours.
- Turning the whole way at once and holding there: WORKED OUT from the code, not measured (no such hand among the seven). What is owed never passes the whole turn, so such a hand is never behind, and it is paid at the count's pace, no faster (READ: the hand "may go ahead and wait").

## The controls, as they stand in the same records

| control | count | glide |
|---|---|---|
| still hand | 1 count, every fault, start and grouping (J4: 2) | the same |
| opening and closing again each second, not turning | 1 count; four grips add nothing | the same |
| opening while turning ahead (turnback) | the same counts in every grouping | differ with the START only (6 to 7 on the tap and dial, 4 to 5 on the key), not with the pictures |
| slow hand, 0.6 of the pace | paid slower: latch fixed after 68 to 83 body steps, 1 to 2 steps of the rules not counted | the same |
| a hand that turns the wrong way | not among xrwork's seven hands: NOT MEASURED. READ: its turn counts as less than nothing, `use` goes off once it is 8 degrees back, and at the opening nothing it turned is kept (`paid.leave` takes no less than 0) | the same code |

## Narrow proposal (nothing built, nothing run)

1. No change to what pays. Both failures stay as failures: the count's dips, and glide's latch at 5 body steps a picture. I do not propose widening the 8 degrees, slowing the count, or judging the hand by the last picture (that is the pose way again, and pays with the pictures).
2. If a later check is wanted, three additions to my own tool `tools/xrwork.mjs`, report only, no new pass line:
   - a hand that follows the picture and leads it by a fixed angle, at 0, 0.5, 1, 2, 5 and 10 degrees: the smallest lead with no dip and no count lost, per fault, start and grouping. That measures the movement asked about instead of working it out.
   - a hand that turns the wrong way (the missing control), alone and after a turn the right way.
   - for each body step of the follow, lead, pace, slow, still and wrong-way hands, one line with the three things apart: controller's turn, drawn part, count, glide, what is owed, how far behind, `use`, and whether the rules read that step.
3. One thing that is not mine, told and not asked: under glide every dip is one body step long, a sixtieth of a second, and it costs a quarter of a second of work only because the rules read that single step. That reading is the night's (`src/game/body.js`). No request is made here.

## UNKNOWN

- How a person turns a wrist on a part that visibly trails: ahead, at pace, or waiting. Nobody here has a headset.
- The picture rate of a real session at these rooms.
- Whether the part trailing the glove by up to a count looks wrong (it bears on R430, the glove on the key and the latch).
