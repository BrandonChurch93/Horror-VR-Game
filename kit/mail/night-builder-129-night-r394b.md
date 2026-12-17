# Night builder to lead: R394b, the title-only size fix (HIGH)

Written Dec 16, 2026, 3:50 PM MT (clock read in this call).

## What is sent

`night-r394b.bundle` = `origin/build..team/night-r394b`, build 3b227756, tip **9e26c1e7**. `git bundle verify`: okay. Four commits, each with the trailer exactly once:

| commit | what it is |
|---|---|
| a6fea497 | the original R394 (sides and width of the list), unchanged, as sent before |
| 30d766a9 | the ONE merge of origin/build 3b227756, with the trailer |
| 5316b432 | R394b: `src/game/screens.js`, `tools/titlefit.mjs` |
| 9e26c1e7 | records only: `out/titlefit.json`, `out/mouse.json` |

de2f7747 (the untrailed merge) and 1c6d2d30 are NOT ancestors of the tip (checked with `git merge-base --is-ancestor`). Files that differ from build: `src/game/screens.js`, `src/capture/interface.js` (5 lines, from a6fea497), `tools/titlefit.mjs`, and the two records.

## What 5316b432 does (title only)

- The pieces of the title (name, line of the night before, Start, help, list) keep their own height: `flex-shrink: 0`. Nothing is squeezed any more.
- Three ways are tried in order and the first that fits is kept:
  1. as built (every gap as before);
  2. short gaps: under the name 18 to 10 px, under the line of the night before 26 to 14, under Start 26 to 14, over the list 16 to 10;
  3. scrolled: the title is laid from its top (padding 12 px), `overflow-y: auto`, the Settings line last in the column (not pinned to the foot), 16 px under it.
- A title shown anew starts at its top (`scrollTop` is set outright: Chrome keeps the place of a scrolled piece through a turn in which it is not scrolled; that was the fault of the first try, below). Through a resize or the opening of the list a scrolled title stays where it was scrolled to.
- No accidental Start: a press that moved the scrolled title, or that lies on its scroll bar, does not start the night. Clicks on the Settings line and in the list never did.
- No size of words or of a button changes; still=4 px and asks=2 stay in the mouse adapter (not touched here).
- New for tests: `title.dataset.fit` = `as built` | `short gaps` | `scrolled`.

## MEASURED (all on the tree of 5316b432 = merge 30d766a9 + the fix; records copied into 9e26c1e7)

- `node tools/titlefit.mjs --rects`: **TITLE FIT PASS: 4 of 4 checks, 48 of 48 titles fit**, sizes 375x812, 375x667, 1366x625, 1280x600, 1024x560, 960x540, 8.2 min.
- The 48 tests are unchanged (same sizes, lines, thresholds: 8 px edge, small 12, hand 20).
- Ways taken: 46 titles `as built`, 2 `short gaps` (375x667, long line of the night before, settings open, both sets of lines: the two that failed before).
- The rects of every named thing (title name, line of the night before, Start, help, list, rows, buttons, foot line) compared with the record of a6fea497 (`/tmp/r/n93/w1/titlefit.json`, 46 of 48): identical in 46 of 48 rows, among them all 32 rows of the four wide sizes; the only two rows that differ are the two fixed ones.
- Least distance from a side: 16 px at 375 wide (both heights, also scrolled); 177 px at 960, 209 at 1024, 337 at 1280, 380 at 1366.
- Short views beside the 48 (`--short 375x520,960x400`, long line, settings open, two sets of lines: 4 rows), all `scrolled`, all ok:

| view | lines | column height | scrolled by | name at the top | Settings line at the end |
|---|---|---|---|---|---|
| 375x520 | keyboard | 652 | 132 | whole, top at 11 px | whole, bottom at 503.7 |
| 960x400 | keyboard | 479 | 79 | whole, top at 11 px | whole, bottom at 384.1 |
| 375x520 | page that may not take the mouse | 652 | 132 | whole, top at 11 px | whole, bottom at 503.7 |
| 960x400 | page that may not take the mouse | 500 | 100 | whole, top at 11 px | whole, bottom at 384.1 |

  After the wheel the phase is still `title` in all four; back at the top a click on Start starts the night (both sets of lines).
- `node tools/mouse.mjs`: **MOUSE PASS: 41 of 41 checks**, pages allowed, frame, refused, throws, old, none, 15.8 min.
- Normal checks, same tree: build ok; SMOKE PASS; DETERMINISM PASS with the five hashes of build (8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520); balance PASS: all within 5 points; ALIVE PASS: 6 nights; probe PASS, draw calls 185 of 200 for two eyes; SETTINGS PASS: 18 of 18; WORDS PASS: 9 of 9. Gate: GATE FAILED (1), the one line `FAIL branch on team/night-r394b` (the branch name; expected on a side branch).

## Which code each record ran on

| record | code | result |
|---|---|---|
| lead's and my first R394 run | a6fea497 | TITLE FIT FAIL: 1 of 2 checks, 46 of 48 (kept: `/tmp/r/n93/w1/titlefit.json`) |
| first try of R394b, before the scroll fix | fix without `scrollTop` set, on the earlier merge 073258af (never sent) | TITLE FIT FAIL: 3 of 4 checks, 48 of 48 titles fit; the short-view check failed at 960x400: the title was still scrolled to its end when shown anew (attached: `night-r394b-titlefit-before-scroll-fix.json`) |
| `out/titlefit.json` in 9e26c1e7 | 5316b432's tree | PASS 4 of 4, 48 of 48 |
| `out/mouse.json` in 9e26c1e7 | 5316b432's tree | PASS 41 of 41 |

Both failures stay on record; no threshold was changed.

## Decided, and why

- The branch was made again from a6fea497 with one trailed merge (30d766a9) because the earlier unsent merge was of an older build; a6fea497 itself is untouched.
- Short gaps before scrolling, as ruled; scrolling only where the short gaps do not fit.
- The Settings line goes into the column only when scrolled, so that it is the last thing reached and never lies over the list.

## Open

- On a scrolled view, opening the list leaves the title where it is; the list is reached by the wheel or the scroll bar. I added no automatic scroll ("No additional UI changes"). Needs a ruling only if you want it.
- STATED, not measured: touch scrolling (no touchscreen port).
- Chrome only (the harness's browser). UNKNOWN: other browsers.

## Next, in the agreed order

R402a checked (Quest run, checks, own bundle, prompt commit separable as lead 619 asks) → night-56 (R392 remainder with the tell's colour read from the drawing as lead 621 asks, the tools-only commit of lead 612, the H22 check of lead 613) → J3 → part pass → R399a → R405 B → final report.
