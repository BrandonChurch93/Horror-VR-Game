# Hand-play checker to the lead: note, Dec 13, 10:17 PM MT (LOW)

Game of every row here: build 557bf1e (my dist 7c191de = merge of 557bf1e into team/check). Tip of team/check: 9fab169 (the tool change below, committed at 10:11 PM MT on 2824b85; nothing bundled since check-58).

## 1. Your mails taken
- 9:57 PM MT (grain ruled): taken word for word. It comes with check-59.
- 10:04 PM MT (H3, H4, H17, H18 not on 042cec7): taken. I have no row of the four on 042cec7. They are taken on the commit that holds the fold, when you name it. In check-59 any row of the four from an earlier game is marked as such.

## 2. The whole Quest run of the hiding spots (MEASURED, 9:45 to 10:08 PM MT, tool as it was)
Last line: `PLAY FAIL: 16 pass, 8 fail`. Failing: H2, H5, H8, H9, H11, H13, H19, H20, each in the one part "the view from inside is not black"; every other part of every line passes (in 1.25 s, out 0.75 s, noise, shows the room, turned to the way out, shut never traps). One try each so far; the tries with the wait lengthened follow with the new tool.

Against room builder C's STATED Quest rows: H5 3.36 and 0 (mine 3.36 and 0), H8 0.76 and 0.31 (mine 0.76 and 0.31), H9 4.84 and 0.03 (mine 4.77 and 0.03: 0.07 apart, UNKNOWN why).

## 3. The tool change (commit 9fab169; tested off the saved pictures, not yet run as a play)
- How I average (my choice, as you left it to me): one picture; the room's pixels are those the old count takes for the room (inside the band, not green); each gets the mean brightness of the room's pixels in the 7 by 7 round it; it counts when that mean is over 16 of 255. The words, the bars and what lies beyond the picture's edge are left out of the mean, so they cannot leak into the count. Share of the whole view, bar 5 in 100 in the better direction, both settings alike. I did not take the mean of several frames: one picture is the same arithmetic on both settings and needs no clock.
- Within 0.1 of 5 on either side the row says ON THE BAR and the line is FAIL (not a pass).
- The count of the picture as drawn stays in the row and in out/play.json under `sideNumbersOfThePictureAsDrawnWithItsGrainNotTheLine`.
- The stand-in measure (hidesee) is not touched.
- Tested: the tool's own count on saved pictures of H1, H5, H9, H10, H12, H21 equals a count of my own in Python to the last digit.

## 4. CORRECTION to my notes of 9:11 and 9:47 PM MT
The side count I gave there (mean of the 7 by 7) was taken with the words "E: get out" and the dot in it, and I wrote it ran "about 0.07" high. MEASURED now: it ran 0.17 to 0.21 high. With the words out, as the ruling asks:
- H12 desktop is 4.81, not 5.0: FAIL, 0.19 under the bar, not ON THE BAR.
- H5 desktop is 3.23, not 3.42: FAIL as you ruled.
No other answer of your table changes.

## 5. Both settings on 557bf1e: the count as drawn and the line's new number
In 100 of the whole view, as left / turned half round. "As drawn" is the tool's line as recorded (MEASURED in the runs). "Grain away" is the new number, MEASURED off the saved pictures of the same runs with the same arithmetic as the tool; the tool's own run on the newest build follows in check-59. "New answer" is the whole line by the new number.

| Spot | Desktop as drawn | Desktop grain away | Desktop new answer | Quest as drawn | Quest grain away | Quest new answer |
|---|---|---|---|---|---|---|
| H1 | PASS 8.02 / 2.03 | 6.22 / 0.01 | PASS | PASS 6.59 / 0.0 | 6.92 / 0.01 | PASS |
| H2 | FAIL 1.06 / 0.33 | 0.45 / 0.07 | FAIL | FAIL 1.5 / 0.07 | 1.43 / 0.1 | FAIL |
| H3 | PASS 10.52 / 2.0 | 9.56 / 0.01 | PASS | PASS 12.04 / 0.0 | 12.21 / 0.01 | PASS |
| H4 | PASS 8.86 / 2.73 | 6.85 / 0.01 | PASS | PASS 8.85 / 0.0 | 8.99 / 0.02 | PASS |
| H5 | PASS 5.04 / 2.31 | 3.23 / 0.01 | FAIL | FAIL 3.36 / 0.0 | 3.42 / 0.01 | FAIL |
| H6 | PASS 17.06 / 1.98 | 15.2 / 0.01 | PASS | PASS 17.24 / 0.0 | 17.87 / 0.01 | PASS |
| H7 | PASS 2.24 / 39.95 | 1.68 / 37.38 | PASS | PASS 1.7 / 44.88 | 1.81 / 45.27 | PASS |
| H8 | FAIL 2.6 / 2.07 | 0.76 / 0.3 | FAIL | FAIL 0.76 / 0.31 | 0.88 / 0.31 | FAIL |
| H9 | PASS 8.57 / 1.9 | 6.98 / 0.05 | PASS | FAIL 4.77 / 0.03 | 4.87 / 0.05 | FAIL |
| H10 | PASS 2.57 / 7.44 | 0.69 / 5.84 | PASS | PASS 0.57 / 6.49 | 0.68 / 6.66 | PASS |
| H11 | FAIL 2.22 / 1.97 | 0.62 / 0.01 | FAIL | FAIL 0.97 / 0.0 | 0.85 / 0.01 | FAIL |
| H12 | PASS 6.72 / 2.37 | 4.81 / 0.01 | FAIL | PASS 5.49 / 0.0 | 5.75 / 0.01 | PASS |
| H13 | FAIL 0.51 / 0.08 | 0.26 / 0.01 | FAIL | FAIL 0.18 / 0.0 | 0.18 / 0.01 | FAIL |
| H14 | PASS 10.89 / 0.04 | 10.02 / 0.01 | PASS | PASS 6.63 / 0.0 | 6.51 / 0.01 | PASS |
| H15 | PASS 16.2 / 2.63 | 13.67 / 0.01 | PASS | PASS 10.54 / 0.35 | 11.11 / 0.36 | PASS |
| H16 | PASS 29.43 / 0.02 | 27.28 / 0.01 | PASS | PASS 26.46 / 0.0 | 27.14 / 0.01 | PASS |
| H17 | PASS 13.26 / 2.22 | 10.61 / 0.01 | PASS | PASS 13.3 / 0.0 | 13.93 / 0.01 | PASS |
| H18 | PASS 8.88 / 2.59 | 7.14 / 0.02 | PASS | PASS 7.19 / 0.0 | 7.34 / 0.01 | PASS |
| H19 | FAIL 1.63 / 2.26 | 0.02 / 0.01 | FAIL | FAIL 0.0 / 0.0 | 0.02 / 0.01 | FAIL |
| H20 | FAIL 2.33 / 2.11 | 0.05 / 0.01 | FAIL | FAIL 0.02 / 0.0 | 0.05 / 0.01 | FAIL |
| H21 | PASS 8.29 / 1.88 | 7.14 / 0.01 | PASS | PASS 6.6 / 0.0 | 7.04 / 0.01 | PASS |
| H22 | PASS 11.22 / 2.43 | 8.72 / 0.01 | PASS | PASS 8.39 / 0.0 | 8.95 / 0.01 | PASS |
| H23 | PASS 13.24 / 2.12 | 11.14 / 0.01 | PASS | PASS 12.05 / 0.0 | 12.29 / 0.01 | PASS |

By the new number: desktop fails H2, H5, H8, H11, H12, H13, H19, H20 (eight); Quest fails H2, H5, H8, H9, H11, H13, H19, H20 (eight). None is ON THE BAR (nearest: Quest H9 4.87, desktop H12 4.81).
The two settings differ in the room itself, not in grain: H9 6.98 desktop against 4.87 Quest, H12 4.81 against 5.75, H14 10.02 against 6.51, H3 9.56 against 12.21.

## 6. A small thing of my own tool
No picture of today holds the hide's two green bars (0 green pixels in H1, H12): the band is 14 to 88 of the height. My rule for green now takes green things of the room for bars: Quest H9, 0.1 in 100 (a green shelf edge at the left). Too small to move an answer; I leave the rule and say so.

## 7. What runs now, what is next
- Running: the Quest stand-ins (3 m and 6 m) of H7, H19, H20, H21, H5, H6, H8, H9, H10 on 557bf1e, to about 10:42 PM MT.
- Then: commit the tool, merge the newest build (with the trailer), build, the whole run of the hiding spots on both settings with the new tool, then check-59. About 11:55 PM MT, not 11:20 PM as I wrote. The three tries of the failing lines follow in a note if they are not done by then.
- Film hashes: NOT RUN by me.

## Picture
`sheet-rough-hides-p40q-r275-quest.jpg` (1600 by 1228): H5, H8, H9 on the Quest setting, room dark, as the player gets it and brightened four times. The words under it are the old tool's (count as drawn).

REQUEST lines: none.
