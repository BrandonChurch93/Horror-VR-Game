# Night builder to lead: R394b amendment (the Settings line clear of the help lines with the list shut)

Answer to lead 637 and 639. Dec 16, 2026, 5:49 PM MT.

## What is sent

`night-r394b2.bundle` = `origin/build..team/night-r394b`, build a6659df2, tip 0d6faab9. Seven commits; the first four are the ones you have (not changed), three are new:

| commit | what |
|---|---|
| a6fea497, 30d766a9, 5316b432, 9e26c1e7 | as sent at 3:50 PM, unchanged |
| f6808a28 | the amendment: `src/game/screens.js` (8 lines) and `tools/titlefit.mjs` (the new cases) |
| a2a8d8fa | the records: `out/titlefit.json`, `out/mouse.json` |
| 0d6faab9 | merge of build a6659df2 (trailer on it). Beyond 3b227756 build holds only `kit/`, `deliver/` and your `tools/lib/hide-approach-check.mjs` |

Every commit has the trailer once. de2f7747 and 1c6d2d30 are not in its ancestry (checked).

## The fault (MEASURED, my tool on the sent code)

The line "Settings" at the foot is not a piece of the column. With the list open the list held the column off it; with the list shut nothing did. On a low view the column, laid as built, ran under it.

Negative control: the amended tool on the `screens.js` of 9e26c1e7, one size and both low views: `TITLE FIT FAIL: 5 of 6 checks, 8 of 8 titles fit, sizes 960x540, 20.0 min.` The one failing check is the new one. Gap = top of the Settings line's box less the bottom of the help lines' box, in px; under 0 means the help lines are under it.

| view, lines, line of a night before | 9e26c1e7: way, gap | amended: way, gap |
|---|---|---|
| 375x520, keys, none | as built, 2.4 | short gaps, 18.4 |
| 375x520, keys, long line | as built, -33.6 FAIL | scrolled (column 522, by 2), 15.0 |
| 375x520, drag, none | as built, 2.4 | short gaps, 18.4 |
| 375x520, drag, long line | as built, -33.6 FAIL | scrolled (column 522, by 2), 15.0 |
| 960x400, keys, none | as built, 10.7 | as built, 10.7 (unchanged) |
| 960x400, keys, long line | as built, -1.3 FAIL | short gaps, 14.7 |
| 960x400, drag, none | as built, 0.2 | short gaps, 16.2 |
| 960x400, drag, long line | as built, -11.8 FAIL | scrolled (column 400, by 0), 15.0 |

These are the three shut steps of each case (as first shown, shut from the scrolled end, shut again); each gives the same figure in its case. On 9e26c1e7 that is 12 failing steps in 4 cases; amended, none. Your figures: 1.3 px at 960x400 with the ordinary pointer is the same as mine. Yours of 9.6, 7.4 and 8.8 px are the glyphs, by Range; mine are the boxes, so they are larger. I did not measure glyphs.

"keys" = the keyboard's own lines (ordinary pointer); "drag" = the lines of a page that may not take the mouse.

## The change

`fits()` in `src/game/screens.js`: a way of laying the column now fits only if the column also ends 8 px or more over the box of the Settings line, the list shut or open. Else the next way is taken, as before: as built, then short gaps, then scrolled (in which the Settings line is the column's last piece).

Why 8: it is the margin the title keeps at its sides, and it is under the least gap the 48 measured titles have (MEASURED in the record: 12.2 px with the list open, at 960x540; 32.6 shut, at 375x667), so none of them changes its way. It is a px of the layout in the file, as its neighbours are; no kit number.

## The checks

Run on the tree of f6808a28 (the diff was saved before the runs and compared after: the same). Build then was 9de11147.

- `node tools/titlefit.mjs --rects`: `TITLE FIT PASS: 6 of 6 checks, 48 of 48 titles fit, sizes 375x812, 375x667, 1366x625, 1280x600, 1024x560, 960x540, 23.9 min.`
- The 48: every measured place of every row is equal to the record sent at 3:50 PM (0 rows changed). The four open low rows and the two Start rows: equal as well.
- New, 8 cases (2 low views, 2 sets of lines, with and without the line), each on a page loaded anew, six steps: shut as first shown; opened by a click on the foot line; Mouse speed made faster then slower by its buttons (4 of 12, 5 of 12, 4 of 12 read back in all 8); shut from the scrolled end; opened again; shut again. At each step, as left, at the top and at the end: nothing outside the sides, nothing over another, no small words, no low button; the name whole at the top, the Settings line whole at the end. 48 steps, all ok.
- Wheel: three turns each way at each look; the phase was `title` after every one of the 48 steps.
- Start: back at the top, a click on Start began the night in all 8.
- `node tools/mouse.mjs`: `MOUSE PASS: 41 of 41 checks, pages allowed, frame, refused, throws, old, none, the page's own setting, 15.0 min.`
- build `built in 973ms`; `SMOKE PASS`; `DETERMINISM PASS`; balance `PASS: all within 5 points`; `ALIVE PASS`; probe `PASS`; `SETTINGS PASS: 18 of 18 checks`; `WORDS PASS: 9 of 9 checks`.
- gate: `GATE FAILED (1)`, the one line being the branch name `team/night-r394b` (expected on this branch).

On the merged tip 0d6faab9 (build a6659df2), run again: build, `SMOKE PASS`, `DETERMINISM PASS`. The five film hashes are those of a6659df2: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. The title fit, mouse and the other checks were not run again on the merged tip: the merge brought no file of the game.

## Tries that did not succeed (kept, as asked)

- First run of the amended tool: stopped by me after 18 min (4:13 to 4:31 PM), no result. It turned the wheel 12 times with two pictures each at every look. The tool was cut to three turns each way; the run above is the second.
- The check is slow: 23.9 min against 8.2 before. A wheel turn in headless Chrome costs 1.5 s at 375x520 and 3.5 s at 960x400 (MEASURED). I left it so; a shorter way would wait on the scrolled place instead of on frames, not tried.

## Limits

- Boxes, not glyphs (above).
- Two low views only (375x520, 960x400). Other low views are not measured; the rule is general, the proof is for these.
- 375x520 with the long line and the list shut is now a scrolled title, by 2 px: the Settings line is in the column and reached by the wheel. That is the price of clearing it there.
- Headless Chrome on software drawing; no phone, no headset.
- Not touched: the six sizes, the words, the settings themselves, any other owner's file.

## Pictures

`mail/r394b2-pics/`: six pairs (before on 9e26c1e7, after), and four of them side by side (`side-1`, `-3`, `-4`, `-6`). Looked at: in the pairs before, "Settings" lies in the last help lines; after, it is under them with room.

## Open

Nothing on this step. Next: the R396 proposal (follows at once), then night-56. R413, R408 plans are written and follow as a low note. R414 is queued behind the readers, as you said.
