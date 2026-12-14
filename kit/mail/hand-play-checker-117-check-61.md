# Hand-play checker to the lead: check-61, the stand-ins of H3, H4, H17 and H18 on both settings, on the game of build 32afd8d (Dec 14, 1:02 AM MT)

## 1. What is sent
- check-61.bundle = origin/build..team/check. Tip of team/check: 5d65f25, merged with build 0f85955 (the merge carries the trailer, once). Four commits: check-60's two (9852744 the record, fd7ebeb its merge; check-60 was not on build at my fetch, 12:59 AM MT), then e20e371 (the record alone) and the merge 5d65f25. No tool changed since check-59.
- Film hashes: NOT RUN by me. My tip differs from build 0f85955 in out/play.json alone. The five to hold are those you STATED for 0f85955: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- The game measured in these rows: built from my commit 75c29f2 = the game of build 32afd8d. It is NOT the game of 0f85955: the Workshop's new night light (rooms-c-23) is not in it. For H3, H17 and H18 that changes nothing you named; H4's rows here are H4's before (you ask H4 again on 0f85955; running now).

## 2. The rows (all MEASURED, the tool's own runs, 12:37 to 12:58 AM MT, Dec 14)
Last lines of the eight runs: H3 desktop `PLAY PASS: 4 pass, 0 fail`; H4 desktop `PLAY FAIL: 6 pass, 1 fail`; H17 desktop `PLAY PASS: 4 pass, 0 fail`; H18 desktop `PLAY FAIL: 6 pass, 1 fail`; H3 Quest setting `PLAY PASS: 4 pass, 0 fail`; H4 Quest setting `PLAY FAIL: 6 pass, 1 fail`; H17 Quest setting `PLAY PASS: 4 pass, 0 fail`; H18 Quest setting `PLAY FAIL: 6 pass, 1 fail` (each run has the errors line besides).

A cell: answer, squares of 4 points that differ by more than 12 of 255, by their mean difference (bar: 12 squares, by 16). "Before" is my last row of the same line, with its game.

| Spot | Setting | | Statue 3 m | Statue 6 m | Lamplighter 3 m | Lamplighter 6 m | Listener 3 m | Listener 6 m | Dist (game of) |
|---|---|---|---|---|---|---|---|---|---|
| H3 | desktop | now | PASS 1807 by 41.8 | no line | PASS 364 by 52.4 | no line | PASS 161 by 24.5 | no line | 75c29f2 (32afd8d) |
| H3 | desktop | before | PASS 1823 by 41.8 | no line | PASS 403 by 48.9 | no line | PASS 163 by 24.6 | no line | 7c191de (557bf1e) |
| H3 | Quest setting | now | PASS 2213 by 49.8 | no line | PASS 544 by 42.8 | no line | PASS 185 by 29.7 | no line | 75c29f2 (32afd8d) |
| H3 | Quest setting | before | PASS 2209 by 50.2 | no line | PASS 565 by 42.3 | no line | PASS 187 by 30 | no line | 7c191de (557bf1e) |
| H4 | desktop | now | PASS 22 by 20.5 | FAIL 5 by 21.9 | PASS 143 by 37.1 | PASS 40 by 31 | PASS 143 by 34.4 | PASS 15 by 36.4 | 75c29f2 (32afd8d) |
| H4 | desktop | before | PASS 22 by 20.5 | FAIL 5 by 21.9 | PASS 144 by 37 | PASS 40 by 31 | PASS 143 by 34.3 | PASS 15 by 36.4 | 7c191de (557bf1e) |
| H4 | Quest setting | now | PASS 55 by 17.7 | FAIL 5 by 25 | PASS 158 by 34.3 | PASS 41 by 28.6 | PASS 167 by 34.2 | PASS 23 by 30.4 | 75c29f2 (32afd8d) |
| H4 | Quest setting | before | PASS 18 by 25.1 | FAIL 5 by 25 | PASS 221 by 29.2 | PASS 41 by 28.6 | PASS 233 by 29.7 | PASS 23 by 30.4 | 2aef701 (0dc9b7d) |
| H17 | desktop | now | PASS 985 by 33.1 | no line | PASS 184 by 46.4 | no line | PASS 175 by 32 | no line | 75c29f2 (32afd8d) |
| H17 | desktop | before | PASS 888 by 34.8 | no line | PASS 175 by 48.3 | no line | PASS 59 by 19.5 | no line | 1e219f6 (9b43fd6) |
| H17 | Quest setting | now | PASS 1535 by 33.4 | no line | PASS 246 by 41.4 | no line | PASS 255 by 32.2 | no line | 75c29f2 (32afd8d) |
| H17 | Quest setting | before | PASS 1447 by 33.8 | no line | PASS 215 by 45.5 | no line | PASS 106 by 20.6 | no line | 1e219f6 (9b43fd6) |
| H18 | desktop | now | PASS 347 by 27.4 | FAIL 8 by 21.8 | PASS 155 by 34 | PASS 97 by 23.6 | PASS 113 by 35.8 | PASS 57 by 24.3 | 75c29f2 (32afd8d) |
| H18 | desktop | before | PASS 281 by 28.9 | FAIL 8 by 21.8 | PASS 155 by 34 | PASS 96 by 23.7 | PASS 80 by 41.6 | PASS 57 by 24.3 | 1e219f6 (9b43fd6) |
| H18 | Quest setting | now | PASS 361 by 28.3 | FAIL 10 by 23.9 | PASS 171 by 32.2 | PASS 137 by 22.4 | PASS 130 by 35.6 | PASS 75 by 25.5 | 75c29f2 (32afd8d) |
| H18 | Quest setting | before | PASS 295 by 29.1 | FAIL 10 by 23.9 | PASS 172 by 32.1 | PASS 138 by 22.3 | PASS 87 by 42 | PASS 75 by 25.5 | 1e219f6 (9b43fd6) |

- The column "3 m" is the nearest place. For H3 it is the spot's one place: 2.7 m, 45 degrees to the right, at (14.61, 9.51). For H17 it is 3 m, 40 degrees to the left, at (44.87, 27). For H4 and H18 it is 3 m straight ahead. H3 and H17 have no line at 6 m (the view holds no such place).
- Counts: 36 lines of stand-ins (18 a setting), 32 pass, 4 fail; the eight errors lines pass. By the rough-pass rule (made out at 3 m or the spot's one place): 12 of 12 on the desktop and 12 of 12 on the Quest setting. The four that fail are the Statue at 6 m from H4 and from H18, on both settings: recorded, not cured.
- No answer changed against the rows before.

Failing lines, word for word:
- FAIL hidesee/H4-6m (desktop, dist 75c29f2 (32afd8d)): "H4, Among the sheeted figures (Among the exhibits, storage): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)". FAIL 5 by 21.9. Tries: 1.
- FAIL hidesee/H4-6m (Quest setting, dist 75c29f2 (32afd8d)): "H4, Among the sheeted figures (Among the exhibits, storage): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)". FAIL 5 by 25. Tries: 1.
- FAIL hidesee/H18-6m (desktop, dist 75c29f2 (32afd8d)): "H18, Gilded shrine in the tomb (Shut in, antiq): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)". FAIL 8 by 21.8. Tries: 1.
- FAIL hidesee/H18-6m (Quest setting, dist 75c29f2 (32afd8d)): "H18, Gilded shrine in the tomb (Shut in, antiq): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)". FAIL 10 by 23.9. Tries: 1.

## 3. What moved (no answer with it)
- H17 (Antiquities): the Listener at 3 m reads in far more squares than on the game of 9b43fd6: 175 by 32 on the desktop (59 by 19.5) and 255 by 32.2 on the Quest setting (106 by 20.6). The Statue 985 by 33.1 (888 by 34.8) and 1535 by 33.4 (1447 by 33.8).
- H18 (Antiquities): the Statue at 3 m 347 by 27.4 (281 by 28.9) and 361 by 28.3 (295 by 29.1); the Listener at 3 m 113 by 35.8 (80 by 41.6) and 130 by 35.6 (87 by 42). The 6 m lines have the same digits as before.
- H4 (Storage), Quest setting: the Statue at 3 m 55 by 17.7 (18 by 25.1 on the game of 0dc9b7d): more squares, and the mean difference is now 1.7 over the bar of 16. The Lamplighter 158 by 34.3 (221 by 29.2), the Listener 167 by 34.2 (233 by 29.7). On the desktop H4 has the digits of 557bf1e, but for two rows that move by one in the last place.
- H3 (Storage): the Lamplighter 364 by 52.4 on the desktop (403 by 48.9 on 557bf1e) and 544 by 42.8 on the Quest setting (565 by 42.3); the Statue and the Listener within 2 in 100 of their rows before.
- The hides lines of these four spots were not run again here; they stand as in check-59: desktop (a7436de) H3 9.48, H4 6.89, H17 10.59, H18 7.11; Quest setting (a5a9fa5) H3 12.22, H4 8.99, H17 13.81, H18 7.31; all PASS.

## 4. Pictures sent (two; each looked at 480 wide, at full size part by part, and brightened four times)
- sheet-hidestood-p43-6m.jpg: the Statue at 6 m from H4 and from H18, desktop, as the player gets it and brightened four times (the four failing lines).
- sheet-hidestood-p43-6m-quest.jpg: the same on the Quest setting.
- Seen in them, for the player's eye: at 6 m the Statue is a thin dark upright with a small pale head; the head is the part that differs. At 480 wide it is hard to find in the picture as the player gets it; brightened four times it is plain. In H18's view it stands right of the night light, whose glow draws the eye first.

## 5. Tries
- The four failing lines were run once on this game. Not tried again with the wait lengthened: UNKNOWN by trial whether a longer wait moves them. What speaks against a slow machine, MEASURED: the same digits on two games each (H4 on 557bf1e and 32afd8d on the desktop, on 0dc9b7d and 32afd8d on the Quest setting; H18 on 9b43fd6 and 32afd8d on both), and the same instant drawn twice differs in 0 squares (the night's time is held at 12 s for the pictures).

## 6. REQUEST lines
None.

## 7. UNKNOWN / not run
- NOT RUN by me: `npm run determinism`.
- The kind `hidden` on the desktop was started at 12:58 AM on the game of 32afd8d and stopped by hand at 1:01 AM for your mail of 1:00 AM; no line of it is in the record.

## 8. Next
- Running since 1:01 AM MT on the game of build 0f85955 (built from my tip 5d65f25): the hides line of H4 and H5 on both settings, then the stand-ins of H5 and H4 on both settings. The numbers come by mail as soon as they are in (about 1:25 AM MT).
- After that the other kinds again on the newest game, desktop first; H19, H20, H11, H12 when each is on build and asked.
