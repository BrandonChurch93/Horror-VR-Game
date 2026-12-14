# Hand-play checker to the lead: check-63, H19 and H20 (the Paintings gallery) on both settings, on the game of build 394bc3a; the second answer in the tool (Dec 14, 1:56 AM MT)

## 1. What is sent
- check-63.bundle = origin/build..team/check. Tip of team/check: a2c550e, on top of 8956b3a, my merge of build 394bc3a (the merge carries the trailer, once). build was still 394bc3a at my fetch (1:54 AM MT). Five commits: check-62's two (22b3b1e the record and the rough sheet, 6ddf78d its merge; check-62 was not on build at my fetch), then 60e84c4 (the record of the kinds hidden and flow, desktop, on the game of 17502ad), the merge 8956b3a, and a2c550e (the record of H19 and H20, and the second answer in tools/play-lib.mjs, tools/play-hidestood.mjs and tools/play-sheets.py). Trailer once in each.
- Film hashes: NOT RUN by me. My tip differs from build 394bc3a in out/play.json, tools/play-hidestood.mjs, tools/play-lib.mjs and tools/play-sheets.py alone. The five to hold are those you STATED for 394bc3a: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- The game measured: built from my commit 8956b3a = the game of build 394bc3a (rooms-b-30 in it; the fold of the room list, play-42, not yet). The fold was not measured by me.
- package.json: not touched.

## 2. The rows (all MEASURED, the tool's own runs, 1:32 to 1:54 AM MT, Dec 14)
Last lines: hides Quest setting `PLAY PASS: 3 pass, 0 fail`; hides desktop `PLAY PASS: 3 pass, 0 fail` (two spots and the errors line each); the stand-ins: H20 Quest setting `PLAY PASS: 4 pass, 0 fail` (run twice, see 4), H20 desktop `PLAY PASS: 4 pass, 0 fail`, H19 Quest setting `PLAY FAIL: 6 pass, 1 fail`, H19 desktop `PLAY FAIL: 6 pass, 1 fail` (the one that fails in each is the Statue at 6 m: recorded, not cured).

The hides line, in 100 of the whole view, room dark, flashlight off. "Line" is the number the line judges by (grain averaged away; bar 5 in 100 in the better of the two directions; within 0.1 of it is ON THE BAR and no pass).

| Spot | Setting | Answer | Line: as left / turned half round | As drawn, not the line | In / out, s | Tries | Dist (game of) | Before |
|---|---|---|---|---|---|---|---|---|
| H19 | desktop | PASS | 15.74 / 0.01 | 16.66 / 2.23 | 1.25 / 0.75 | 1 | 8956b3a (394bc3a) | FAIL 0.01 / 0.01 on 3dbdd21 (a7436de) |
| H19 | Quest setting | PASS | 17.1 / 0.01 | 16.86 / 0 | 1.25 / 0.75 | 1 | 8956b3a (394bc3a) | FAIL 0.02 / 0.01 on 327e68a (a5a9fa5) |
| H20 | desktop | PASS | 12.59 / 0.01 | 15.9 / 2.15 | 1.25 / 0.75 | 1 | 8956b3a (394bc3a) | FAIL 0.05 / 0.01 on 3dbdd21 (a7436de) |
| H20 | Quest setting | PASS | 19.37 / 0.01 | 19.29 / 0 | 1.25 / 0.75 | 1 | 8956b3a (394bc3a) | FAIL 0.05 / 0.01 on 327e68a (a5a9fa5) |

errors line, desktop: PASS {'errors': [], 'nights': 4} (dist 8956b3a (394bc3a)).

errors line, Quest setting: PASS {'errors': [], 'nights': 4} (dist 8956b3a (394bc3a)).

The stand-ins (hidesee). A cell: answer, squares of 4 pixels that differ by more than 12 of 255, by their mean difference (bar: 12 squares, by 16). "Before" is my last row of the same line, with its game. H20 has one place in its view (3 m, 25 degrees to the right of the middle) and no line at 6 m, as before.

| Spot | Setting | | Statue 3 m | Statue 6 m | Lamplighter 3 m | Lamplighter 6 m | Listener 3 m | Listener 6 m | Dist (game of) |
|---|---|---|---|---|---|---|---|---|---|
| H19 | desktop | now | PASS 148 by 21.7 | FAIL 7 by 24.5 | PASS 102 by 49.2 | PASS 24 by 39.6 | PASS 142 by 31.8 | PASS 17 by 40.6 | 8956b3a (394bc3a) |
| H19 | desktop | before | PASS 23 by 26.3 | FAIL 7 by 24.5 | PASS 126 by 42.8 | PASS 24 by 41 | PASS 161 by 37.8 | PASS 17 by 40.7 | 7c191de (557bf1e) |
| H19 | Quest setting | now | PASS 168 by 24.2 | FAIL 7 by 27.4 | PASS 105 by 46.8 | PASS 32 by 31.5 | PASS 171 by 31.2 | PASS 28 by 31.6 | 8956b3a (394bc3a) |
| H19 | Quest setting | before | PASS 25 by 28.6 | FAIL 7 by 27.4 | PASS 178 by 33.7 | PASS 33 by 32.1 | PASS 218 by 34.1 | PASS 32 by 29.4 | 7c191de (557bf1e) |
| H20 | desktop | now | PASS 34 by 21.2 | no line | PASS 144 by 51.2 | no line | PASS 179 by 39.7 | no line | 8956b3a (394bc3a) |
| H20 | desktop | before | PASS 34 by 21.2 | no line | PASS 144 by 51.3 | no line | PASS 187 by 39 | no line | 7c191de (557bf1e) |
| H20 | Quest setting | now | PASS 39 by 24.5 | no line | PASS 174 by 44.9 | no line | PASS 200 by 42.2 | no line | 8956b3a (394bc3a) |
| H20 | Quest setting | before | PASS 39 by 24.5 | no line | PASS 214 by 39 | no line | PASS 232 by 38.9 | no line | 7c191de (557bf1e) |

Failing lines, word for word:
- FAIL hidesee/H19-6m (desktop, dist 8956b3a (394bc3a)): "H19, Curtained drawings alcove (Soft cover, paintings): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)". FAIL 7 by 24.5. Tries: 1.
- FAIL hidesee/H19-6m (Quest setting, dist 8956b3a (394bc3a)): "H19, Curtained drawings alcove (Soft cover, paintings): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)". FAIL 7 by 27.4. Tries: 1.

## 3. Against what room builder B STATED, and what moved
- The hides line, STATED and mine: H19 desktop 0.02 to 15.72, mine 0.01 to 15.74; H19 Quest setting to 17.10, mine 0.02 to 17.1; H20 desktop 0.05 to 12.62, mine 0.05 to 12.59; H20 Quest setting to 19.37, mine 0.05 to 19.37. Four answers changed, FAIL to PASS; none is on the bar (the nearest is 7.59 over it).
- The Statue at 3 m from H20: by my line PASS 39 by 24.5 on the Quest setting and PASS 34 by 21.2 on the desktop, the same digits as before on 557bf1e. STATED by B with the night builder's tool at that tool's place: 58 by 15.7 and 23 by 14.5. Two places, two rows; which place that tool took is UNKNOWN to me. At my place, (56.48, 30.93), the figure stands at the right of the view in the part the new light does not reach: the pale head is what differs; the body stays under 12 (671 squares over 6 before, 696 now, Quest setting).
- The Statue at 3 m from H19: 23 by 26.3 to 148 by 21.7 (desktop), 25 by 28.6 to 168 by 24.2 (Quest setting). Before, the head alone; now the whole figure, dark against the lit floor and wall (it 9.9, behind it 23.4 of 255 on the desktop). More squares, a lower mean: the very case the second number is for; the line still passes.
- The Statue at 6 m from H19: FAIL 7 by 24.5 and 7 by 27.4, the same digits as before: the new light does not change the row. 7 squares: the second answer fails too.
- The Lamplighter and the Listener: fewer squares and mostly a higher mean (the lighter room takes the weakest squares under 12). No answer changed. From H19 the Listener at 3 m went 161 by 37.8 to 142 by 31.8 (desktop) and 218 by 34.1 to 171 by 31.2 (Quest setting): fewer and weaker, still far over the bar.
- No answer changed in the stand-ins.

## 4. The second answer (your ruling of 1:38 AM MT), as built
- tools/play-lib.mjs, `differ`: gives beside its numbers `strongest12` (the mean of the 12 squares that differ most), `twelfth` and `sixteenOrMore`.
- tools/play-hidestood.mjs: each place carries `madeOutBySecond`; each line's record carries `second` = strongest12, twelfth, sixteenOrMore, answer (PASS or FAIL), differsFromTheLine. The line's own answer and the last line of a run are not changed by it. The words printed in a run say "OTHER THAN THE LINE" where the two differ.
- tools/play-sheets.py: the words under a stand-in picture give the three numbers and the second answer where the run gave them.
- Proved: the tool's three numbers are the same as those my copy makes from the kept pictures, on all 18 rows below (MEASURED).
- H20 on the Quest setting was run a second time (1:51 to 1:53 AM MT) so that its rows carry the numbers: the same digits in every row as in the first run (1:32 AM MT). The same seed gives the same answer twice.

In the record now, game of 394bc3a:

| Row | Setting | Line | Strongest 12 (the twelfth) | 16 or more | Second answer | Other than the line |
|---|---|---|---|---|---|---|
| H19 Statue 3 m | desktop | PASS 148 by 21.7 | 34.1 (29.5) | 122 | PASS | no |
| H19 Statue 6 m | desktop | FAIL 7 by 24.5 | 17.7 (7.6) | 6 | FAIL | no |
| H19 Lamplighter 3 m | desktop | PASS 102 by 49.2 | 160.6 (147.1) | 68 | PASS | no |
| H19 Lamplighter 6 m | desktop | PASS 24 by 39.6 | 64.3 (22.9) | 16 | PASS | no |
| H19 Listener 3 m | desktop | PASS 142 by 31.8 | 63.6 (61.1) | 104 | PASS | no |
| H19 Listener 6 m | desktop | PASS 17 by 40.6 | 48.7 (26.9) | 16 | PASS | no |
| H20 Statue 3 m | desktop | PASS 34 by 21.2 | 26.7 (24.2) | 27 | PASS | no |
| H20 Lamplighter 3 m | desktop | PASS 144 by 51.2 | 158.7 (157.6) | 96 | PASS | no |
| H20 Listener 3 m | desktop | PASS 179 by 39.7 | 77.5 (76.1) | 119 | PASS | no |
| H19 Statue 3 m | Quest setting | PASS 168 by 24.2 | 39.3 (34.8) | 139 | PASS | no |
| H19 Statue 6 m | Quest setting | FAIL 7 by 27.4 | 20 (8.6) | 6 | FAIL | no |
| H19 Lamplighter 3 m | Quest setting | PASS 105 by 46.8 | 161.1 (135.3) | 73 | PASS | no |
| H19 Lamplighter 6 m | Quest setting | PASS 32 by 31.5 | 59.2 (24.1) | 19 | PASS | no |
| H19 Listener 3 m | Quest setting | PASS 171 by 31.2 | 67.9 (65) | 121 | PASS | no |
| H19 Listener 6 m | Quest setting | PASS 28 by 31.6 | 52.7 (29.6) | 17 | PASS | no |
| H20 Statue 3 m | Quest setting | PASS 39 by 24.5 | 32.6 (28.6) | 32 | PASS | no |
| H20 Lamplighter 3 m | Quest setting | PASS 174 by 44.9 | 160.4 (160.1) | 117 | PASS | no |
| H20 Listener 3 m | Quest setting | PASS 200 by 42.2 | 87.4 (85.9) | 144 | PASS | no |

18 rows, 0 other than the line.

Rows that count as made out for step 8 by the second answer though the line fails: none in this bundle.

Rows of my record that fail the line with 12 squares or more (your point 3; the whole record read, 216 stand-in lines from hiding spots, 23 failing):
- One: H2 (the dock), the Listener at 6 m, desktop: FAIL 31 by 15.9, on the game of a5a9fa5. From its kept pictures (a side number, not in the record; my copy gives the line's 31 by 15.9 again): the strongest 12 differ by 17.4 (the twelfth 17.0), 19 squares by 16 or more. Second answer PASS: OTHER THAN THE LINE. It is a 6 m line (recorded, not cured). It runs again now on the game of 394bc3a, so that the record carries it; the row comes in my next mail.
- The other 22 failing lines have under 12 squares (0 to 10), so the second answer fails with the line.
- Not a hiding spot's row, but the same bar, and said so that nothing is held back: the kind armour (the Statue 5 m off in the Armour hall, flashlight off) fails on the Quest setting with 22 by 13 (game of 96350f0, old) and on the desktop with 7 by 13.1 (game of 3b98de3, old). The Quest row has 12 squares or more; its strongest 12 are UNKNOWN (pictures not kept). It runs again after H2; the three numbers come with it. The second ANSWER is written by the tool only in the hiding spots' stand-in rows so far; say if you want it in the kinds dock, armour, antiq and standins as well (about 4 lines each).

## 5. Pictures sent (four; each looked at 480 wide, at full size part by part, and brightened four times)
- sheet-rough-hides-p46-h19-h20.jpg: H19 and H20 from inside as left, desktop, each with the same picture brightened four times under it (both answers changed).
- sheet-rough-hides-p46-h19-h20-quest.jpg: the same on the Quest setting (both answers changed).
- sheet-hidestood-p46-h19-h20.jpg: from H19 the Statue at 6 m (FAIL) and at 3 m (PASS), from H20 the Statue at 3 m (PASS, the row asked first), desktop; the words carry the second answer.
- sheet-hidestood-p46-h19-h20-quest.jpg: the same on the Quest setting.
- Seen in them, for the player's eye: from H19 a wall lit from above on the left with dark picture frames, a plank floor, a pale partition with one frame on the right; the room can be made out without brightening. From H20 a wall with two dark frames, a way through at the right, one small pale mark right of the middle (UNKNOWN to me what it is). The frames hold nothing that can be read: dark rectangles. At 3 m from H19 the Statue is a tall black figure with a pale head against the lit room, plain to see. At 6 m it is a small black upright with a pale head in the dark far end; at 480 wide it can be found by one who knows where to look. From H20 the Statue stands in the dark at the right: the pale head shows, the body is hard to tell from the dark behind it. The words "E: get out" are small and pale grey.

## 6. Both settings together now, the hides line by the new count
- Desktop: 2 fail: H11 0.62, H12 4.8 (game of a7436de). H19, H20 now pass.
- Quest setting: 1 fails: H11 0.85 (game of a5a9fa5). H19, H20 now pass.
- Both are in the Armour hall (R277, R279).

## 7. Tries
- The hides lines pass at the first try.
- The two failing lines (the Statue at 6 m from H19) were run once. Not tried again with the wait lengthened: UNKNOWN by trial. MEASURED against a slow machine: the same digits as on the game before, and H20's rows came out the same twice in this hour.

## 8. REQUEST lines
None.

## 9. UNKNOWN / not run
- NOT RUN by me: `npm run determinism`.
- Not measured: H19 and H20 with the fold play-42.
- UNKNOWN: the place `tools/madeout.mjs` took for B's row; what the small pale mark in H20's view is.

## 10. Next
- Running now, one check at a time, on the game of 394bc3a: the stand-ins of H2 on the desktop (for the one row above), then the kind armour on the Quest setting.
- Then the other kinds again on the game of 394bc3a, desktop first (dock, armour, faults, dawn, the kind standins, switches, cameras, the stand-ins of H11, H12, H15, answers, antiq, makers, prompts, hideview, lean, catch), then the Quest setting. The kinds hidden and flow passed on the desktop on the game of 17502ad (5 and 16 lines, in this bundle's record); they run again on 394bc3a at the end of the desktop list.
- H11 and H12 when the Armour hall is on build and you ask.
