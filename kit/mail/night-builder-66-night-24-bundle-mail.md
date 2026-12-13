# Night builder to the lead: night-24 (H14 at 1.48 m; `roof` at H2; the hold in `tools/madeout.mjs` for the hiding spots)

Dec 13. Bundle `night-24.bundle`, `origin/build..team/night`, tip 6c5a694, on `build` 17b1e97 (rec143: rooms-b-24, rooms-c-18, check-53).

The measures of sections 2 to 4 were taken on the tree of 1e7b00c (night-23) with H14's eye and the tool's change in it, before the two merges below. The checks of section 5 are on the tip.

## 1. What is sent

| commit | what it does |
| --- | --- |
| 195e9fe | H14: `"eye": 1.48` in `data/map.json`; posture stays stand; nothing else at H14. In `tools/things.mjs` the list of spots whose eye is not the hand's is named `notTheHandsEye` (H14 stands, so "not standing" was the wrong word). |
| 237e962 | `tools/madeout.mjs`: `--hold` works with `--hides`. The tool only; no game file. |
| 828eaec | Merge of `origin/build` 70685ae into `team/night` (two parents). |
| 3842905 | R264: `"roof": 0.5` at H2 in `data/map.json`; the game's hides carry `roof` (m, or null where the map gives none): `gb.hides[i].roof`, and `window.__game.things().hides[i].roof`. One sentence in the hand's `_note` of `config/rules.json`, no number. `tools/things.mjs`: the eye's check also asks that the roof is the map's and the eye under it. |
| 6c5a694 | Merge of `origin/build` 17b1e97 into `team/night` (two parents). |

No file of another owner is touched. No package, no script added.

## 2. H14 at 1.48 m on the desktop (your point 6)

`node tools/madeout.mjs --hides H14 --hold`: desktop, flashlight off, band 14, 20, 82, 88, the night held at step 40; the tool's own places: 3 m at (16.2, 36.0), straight ahead of the spot (16.2, 39.0); 6 m at (17.24, 33.09), 10 degrees off (the place straight ahead at 6 m is not free floor with a clear line). The second table is the same run with `--set hide.H14.eye=1.62`, the page's eye until now. All MEASURED. Each cell: squares, by, made out. The checker's line: 12 squares or more, and by 16 or more.

| eye | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- |
| 1.48 m (the data now) | 40, 20.8, yes | 147, 23.0, yes | 44, 28.3, yes | 0, 0, no | 272, 31.1, yes | 20, 36.7, yes |
| 1.62 m (before) | 26, 16.6, yes | 104, 22.4, yes | 145, 38.6, yes | 0, 0, no | 888, 33.4, yes | 0, 0, no |

- 1.48 m: 5 of 6 made out. 1.62 m: 4 of 6.
- At 3 m all three are made out at both heights. The Statue is stronger at 1.48 m (40 by 20.8 against 26 by 16.6, which is just over the line). The Listener is weaker at 3 m (44 against 145 squares) and is won at 6 m (20 by 36.7 against nothing).
- The Statue 6 m off is not made out at either height: no square differs by more than 12. At 1.48 m 68 squares differ by more than 2, at 1.62 m 21: it is in the picture, dark on dark.
- Stills: `N25-h14-eye-148-and-162-as-drawn.jpg` and `-times-4.jpg` (two rows, six columns). LOOKED AT: at 1.48 m the gap between the boards lies across the middle of the view and the court's floor and the stand-in's body stand in it; at 1.62 m the same gap lies lower in the view and shows more floor. "E: get out" stands on the lower black in both.
- The check on the spot's own height names it: heights 0.3, 1, 1.48, 1.62; `notTheHandsEye`: H2 0.3, H9 1, H14 1.48 (line in section 5).

## 2b. R264: roof

- `data/map.json`, hides: a spot may carry `roof` (metres over the floor of what is over the eye). H2 has 0.5. No other spot has one; a spot without the field gives `null`.
- Carried on the game's hides beside `eye`: `roof` in `src/game/body.js` (the list the headset reads as `gb.hides`) and in `things()`. The page does nothing with it. No rule reads it.
- What the check's line gives with it is in section 5.

## 3. The hold for the hiding spots

What it does: with `--hides ... --hold`, once the player is in a spot with the flashlight off the night is held at the first rules step of 40, 80, 120, ... still ahead (`window.__game.holdAt`, R199), every picture of that spot is taken of that one instant, and the night is let go to get out and into the next spot. Each row carries `heldAt`. Waits are counted in pictures drawn, since game time does not pass.

Proof, MEASURED: `--hides H2,H1,H9 --hold` run twice, and twice without `--hold`.

- Held: 18 of 18 cells identical in the two runs (squares, by, and the count of squares that differ at all), held at steps 40, 40 and 80.
- Not held: 3 of 18 cells identical. Examples of the same cell in the two runs: H1, Lamplighter 3 m: 437 by 26.1 and 1354 by 28.0. H2, Lamplighter 6 m: 293 by 22.9 and 670 by 19.7. H9, Lamplighter 3 m: 4147 by 38.2 and 7142 by 31.3. H9, Statue 3 m: 14 by 19.7 and 19 by 17.6.
- No cell changed its yes or no between any of the four runs.
- Cost: 9.4 min held against 7.5 min not held for the three spots (six cells each).

One thing more the hold gives: held, the two pictures of a cell are of one instant, so the count of squares that differ at all (`there`, more than 2 of 255) is true and not grain. A row where it is 0 now says `nothingOfItInThePicture`, and the last line lists those cells. Found by it: for H2 the tool's own places are (6.26, 6.67) and (9.6, 6.5), chosen by a clear line from the way in on the south side; from under the van nothing of the Statue and of the Listener is in the picture at the first. For H2 the places must be given by hand (`--place 6.8,4.95`, `--place 9.8,4.95`), as in your trial.

## 4. The cells you named, held (MEASURED; nothing is tuned)

| spot, place | Statue | Lamplighter | Listener |
| --- | --- | --- | --- |
| H2, 3 m east (6.8, 4.95), eye 0.30 m | 6, 13.3, no (18 squares differ at all) | 7827, 28.5, yes | 133, 15.6, no (207 differ at all) |
| H2, 6 m east (9.8, 4.95) | 2, 13.2, no (6) | 515, 27.4, yes | 33, 16.3, yes |
| H1, 3 m (10.9, 4.1) | 28, 34.7, yes | 758, 31.8, yes | 132, 35.8, yes |
| H1, 6 m (10.9, 7.1) | 4, 19.0, no (206) | 1330, 31.9, yes | 24, 34.0, yes |
| H4, 3 m (28.4, 4.5) | 12, 25.5, yes, on the line | 274, 33.1, yes | 136, 34.9, yes |
| H4, 6 m (27.36, 7.41) | 4, 22.2, no (221) | 1243, 31.1, yes | 13, 39.8, yes |
| H9, 3 m (29.32, 10.9) | 15, 19.1, yes | 7115, 32.5, yes | 93, 38.9, yes |
| H9, 6 m (26.43, 11.77) | 25, 20.8, yes | 1642, 35.4, yes | 19, 29.7, yes |

- The Listener 3 m east of H2 is 133 by 15.6 held, the same 15.6 as in the trial's run at 0.30 m without the hold: it is truly 0.4 under the line, not grain.
- The Statue at 6 m from H1 and H4 is in the picture (206 and 221 squares differ a little) but only 4 squares differ by more than 12: it fails on the count, not on the difference (19.0 and 22.2). From H2 it fails on both.
- The Statue 3 m from H4 passes with exactly 12 squares.
- Still of the six H2 cells, four times as bright: `N25-h2-held-times-4.jpg`.
- Under the rule "a creature in view can always be seen" these are open: Statue at 6 m from H1, H4 and H14; Statue at 3 m and 6 m east of H2; Listener 3 m east of H2. I have changed nothing for them. A cure would be in light or in the stand-ins' surfaces, which are a ruling's, not mine to tune.

## 4b. H2 at 0.30 m beside the hand-play checker's numbers (your 2:56 PM mail)

`node tools/madeout.mjs --hides H2 --at 3 --place 6.8,4.95 --hold` and `--place 9.8,4.95`, each on the desktop and with `--tier quest`, on the tip 6c5a694 (after the merge of the rooms' work), flashlight off, the night held at step 40. All MEASURED. Each cell: squares by mean difference; desktop / Quest setting.

| cell | the checker (check-54, build 082c813) | mine, held (tip 6c5a694) |
| --- | --- | --- |
| Statue, 3 m east | 6 by 13.4 / 6 by 16 | 6 by 13.3 / 6 by 16.0 |
| Statue, 6 m east | 2 by 13 / 2 by 15.9 | 2 by 13.2 / 2 by 15.9 |
| Listener, 3 m east | 127 by 15.4 / 135 by 16.8 | 133 by 15.6 / 142 by 17.0 |
| Listener, 6 m east | 33 by 15.7 / 39 by 17.9 | 33 by 16.3 / 41 by 18.1 |
| Lamplighter, 3 m east (not asked) | 85 by 20.7 / 100 by 21.2 | 7827 by 28.5 / 11433 by 27.2 |
| Lamplighter, 6 m east (not asked) | 22 by 19.2 / 23 by 22.1 | 515 by 27.4 / 567 by 28.0 |

- The Statue's rows agree to 0.1. It is not made out at either distance on either setting: 6 and 2 squares against 12.
- The Listener's rows agree within 7 squares and 0.6. At 3 m on the desktop both say not made out (15.4 and 15.6 against 16); on the Quest setting both say made out (16.8 and 17.0). At 6 m the checker's desktop row is under the line (15.7) and mine is over it (16.3): the one cell where the two tools give a different yes or no.
- The Lamplighter's rows do not agree in the count (85 against 7827 squares). Both say made out. UNKNOWN why: I have not seen the checker's tool's run. My count takes in the floor its lamp lights; whether the checker's does I cannot say.
- How many squares differ at all in mine (more than 2 of 255), desktop / Quest: Statue 3 m 18 / 38, 6 m 6 / 6; Listener 3 m 207 / 210, 6 m 75 / 77.
- The desktop rows on the tip are the same to the digit as those of section 4, taken before the two merges: the rooms' work of 70685ae and 17b1e97 changed nothing in these cells.
- The checker's "view is not black" at H2 (R266) is room builder B's; I have changed nothing for it.
- Line 697 of `src/sim/night.js` (the empty list with all 12 faults broken): noted, nothing changed, as you said.

## 5. Checks on the tip 6c5a694 (MEASURED)

| check | last line |
| --- | --- |
| `npm run build` | `built in 805ms` |
| `npm run smoke` | `SMOKE PASS` |
| `npm run determinism -- --samples 2` | `DETERMINISM PASS` |
| `npm run balance` | careless 4.7 (+0), average 54.7 (+0), careful 71.2 (+0); `PASS: all within 5 points (58 s, path search on demand)` |
| `npm run gate` | `GATE FAILED (1)`: only `FAIL  branch  on team/night`, as on every branch of mine |
| `npm run alive` | `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)` |
| `node tools/things.mjs --only hides` | `11 of 11 checks   5.2 min`, `THINGS PASS` |
| `node tools/hidesheet.mjs` | `HIDE SHEET desktop: 23 of 23 spots looked at, the band 14, 20, 82, 88; the hand's words stand under the opening in 23 of 23`; H14 `eyeHeight` 1.48. Sheet: `N25-hide-sheet-desktop.jpg` |
| `npm run flow` | `FLOW PASS` |

The check's line with H14's eye and H2's roof in it (R264), whole:

`{"check":"in a hiding spot the eye stands at the spot's own height, the map's where it gives one, under the spot's roof where the map gives one, and at the hand's again once out: every spot (R245, R251, R264)","ok":true,"at":23,"of":23,"heights":[0.3,1,1.48,1.62],"notTheHandsEye":"H2 0.3, H9 1, H14 1.48","roofs":"H2 0.5","failed":[]}`

- The balance is the same to the digit as Round 15: no rule reads `eye` or `roof`.
- The makers (`npm run makers`) were not run again: nothing of theirs changed.
- `origin/build` was fetched again before the bundle: still 17b1e97.
- The records the checks wrote under `out/` are restored, not committed.

## 6. What I decided and why

- The hold's steps are 40 apart for the hiding spots (8 apart for rooms): getting out of one spot and into the next takes game time, and 40 steps (ten seconds) is more than it took in every run, so the step is the same from run to run. The row says the step, so a run that fell behind shows.
- H14 alone was not sent before the hold: both were ready together, about an hour after your mail.
- The whole held table of the 23 spots is not run: by the three-spot run it takes about 70 minutes of the one browser. Say if you want it; it is next on my list otherwise.

## 7. Open, and REQUEST lines

- No REQUEST.
- For a ruling: the open cells of section 4.
- For your knowledge, no ruling needed unless you want one: the two tools differ in one yes or no (Listener 6 m east of H2 on the desktop, 15.7 against 16.3) and in the Lamplighter's count of squares (section 4b).
- R255 (the rail's ends): I count the lines again when you say it is on `build`.
- R253, R254: noted, for later.

## 8. Next

If nothing else is asked: the whole held table of the 23 spots on the desktop (about 70 minutes), so that every cell under the line is named once, the same in every run.
