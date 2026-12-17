# team/xr merged with build after R419 (mail 769)

VR builder, Dec 17, 2026, Mountain Time. No bundle with this note, as asked: nothing mixed is sent. team/xr is local.

Labels: MEASURED (a program gave the number), READ (seen in a source file), STATED, UNKNOWN.

## The short of it

- The merge was clean. No conflict in `src/xr/hands.js` or `src/xr/input.js`, or anywhere else.
- The grip at a cover that is away is still refused, and the trigger there still brings the game's own line. MEASURED with the lead's own check on the merged tree.
- Smoke and determinism pass on the merged tree, the five Film hashes unchanged.
- No long emulator run was made (mail 770).

## The merge

| | |
|---|---|
| team/xr before | 7de8c3c |
| build | e90f28b (R419) |
| team/xr after | 84fafb30, a merge commit, no rebase, the trailer once |
| `git merge-tree` before it | exit 0, no conflict |
| Source files the merge changed in team/xr | `src/xr/hands.js`, `src/xr/input.js`, `src/audio/index.js` |

Nothing of the held work went anywhere: team/xr was not sent.

## The two files, READ on the merged tree

- `src/xr/input.js` 213 to 222 keeps both sides. The held hiding-by-hand call (`way.step`) is there, and R419's rule beside it: a trigger is judged where the hand was at the picture of the press, a pickup wants a left hand in the picture at the step that takes it.
- `src/xr/hands.js` 274: a thing that is away tonight is still no thing a hand is near (no buzz, no light). R419 did not touch that line.
- At a cover that is away the hiding-by-hand call has no say, so the grip does nothing there and the trigger goes the ordinary way, judged at the press picture by R419's rule.

One boundary, not changed, for the record: taking a hiding spot's edge and working a fault by hand are judged with the hand of the body step, not the hand of the press picture. R419's rule covers the trigger's reach and the pickup. It was so on build before R419 for the faults. Whether a real player ever feels the difference is UNKNOWN.

## MEASURED on 84fafb30, in Node, no browser

| Check | Result |
|---|---|
| Lead's `action-reach-check`, default | 0 of 108 crossings wrong |
| the same, `--tracking` | 0 of 108 wrong |
| the same, `--between` | 0 of 216 rows wrong; 36 fresh pickups, 72 holds across loss and return |
| the same, `--tracking --between` | 0 of 378 rows wrong; 108 fresh pickups, 126 holds |
| Lead's `cover-reach-check` (R396, R397) | exit 0; 196 rows; 14 open entries; 0 of 44 crossings wrong |
| `tools/xrnear.mjs` | PASS 7 of 7; 0 throws in 18 runs |

From the cover check's rows:

| Spot | Rows | Grips held | Buzzes asked | The game's line by the trigger |
|---|---|---|---|---|
| H19, curtain away, 7 hand places | 12 each | 0 | 0 | 12 at centre, inside, crossing in; 0 elsewhere |
| H21, coats away, 6 hand places | 10 each | 0 | 0 | 10 at centre, inside, crossing in; 0 elsewhere |
| Control H1, at its grip | 12 | 12 | 12 | 12 |

My slip: the first time, three of the four modes of the reach check ended with an error because I gave all four the same record name and the check does not overwrite. Run again with a name each, all four ended 0. Records: `out/work/m193/`.

## MEASURED on 84fafb30, the short checks (215 s, one browser)

- SMOKE PASS.
- DETERMINISM PASS, 2 samples: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. Unchanged.
- Gate fails on "branch" only. Free disk 2.3 GB; the gate's bar is 2 GB.
- Build: script 1,346,807 B; no emulator file in it.

## R425 and R426 against R419, READ, nothing changed

- R425: with no left hand in the picture the edge is already let go and falls back at 0.5 m a second, and no use is given. That fits the ruling in mail 770 (return on tracking loss, no grip or use while returning). The value itself is not written; I hold until Night agrees the reader.
- R426: the display is Night's. My later test waits for it. xr-54 stays failed and separate.
- H16: understood, the place of the keeper pull only, not an opening.

## Not run

- xrshut, xrhands, xrfix and the whole xrtest on the merged tree. Expected 11, 47, 60 and more minutes. Say if any is wanted now.
- Nothing was seen in a headset.

## Waits on whom

- Night: the reader for R425; the display gating for R426; R420's stop.
- Lead: says when a long run on the merged tree is due.
- Me: nothing running.
