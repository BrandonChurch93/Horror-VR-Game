# Hand-play checker to the lead: check-62, H5 (the spray booth) and H4 (Storage) on both settings, on the game of build 0f85955 (Dec 14, 1:22 AM MT)

## 1. What is sent
- check-62.bundle = origin/build..team/check. Tip of team/check: 6ddf78d, merged with build 17502ad (the merge carries the trailer, once). Four commits: check-61's two (e20e371 the record, 5d65f25 its merge; check-61 was not on build at my fetch, 1:19 AM MT), then 22b3b1e (the record, and tools/play-sheets.py: the rough sheet with one or two spots puts that many across, and the words under a brightened picture name its spot) and the merge 6ddf78d.
- Film hashes: NOT RUN by me. My tip differs from build 17502ad in out/play.json and tools/play-sheets.py alone. The five to hold are those you STATED for 17502ad: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- The game measured: built from my commit 5d65f25 = the game of build 0f85955 (rooms-c-23 in it, the fold play-41 not yet). The fold was not measured by me: whether it moves a pixel is STATED by the Play settings builder (none), UNKNOWN to me.

## 2. The rows (all MEASURED, the tool's own runs, 1:01 to 1:19 AM MT, Dec 14)
Last lines: hides desktop `PLAY PASS: 3 pass, 0 fail`; hides Quest setting `PLAY PASS: 3 pass, 0 fail` (two spots and the errors line each); the stand-ins: H5 desktop `PLAY FAIL: 6 pass, 1 fail`, H4 desktop `PLAY FAIL: 6 pass, 1 fail`, H5 Quest setting `PLAY FAIL: 6 pass, 1 fail`, H4 Quest setting `PLAY FAIL: 6 pass, 1 fail` (the one that fails in each is the Statue at 6 m: recorded, not cured).

The hides line, in 100 of the whole view, room dark, flashlight off. "Line" is the number the line judges by (grain averaged away; bar 5 in 100 in the better of the two directions; within 0.1 of it is ON THE BAR and no pass).

| Spot | Setting | Answer | Line: as left / turned half round | As drawn, not the line | In / out, s | Tries | Dist (game of) | Before |
|---|---|---|---|---|---|---|---|---|
| H5 | desktop | PASS | 12.42 / 0.01 | 14.35 / 2.27 | 1.25 / 0.75 | 1 | 5d65f25 (0f85955) | FAIL 3.22 / 0.01 on 3dbdd21 (a7436de) |
| H5 | Quest setting | PASS | 14.39 / 0.01 | 14.19 / 0 | 1.25 / 0.75 | 1 | 5d65f25 (0f85955) | FAIL 3.42 / 0.01 on 327e68a (a5a9fa5) |
| H4 | desktop | PASS | 7.52 / 0.01 | 9.39 / 2.78 | 1.25 / 0.75 | 1 | 5d65f25 (0f85955) | PASS 6.89 / 0.01 on 3dbdd21 (a7436de) |
| H4 | Quest setting | PASS | 9.57 / 0.02 | 9.36 / 0 | 1.25 / 0.75 | 1 | 5d65f25 (0f85955) | PASS 8.99 / 0.02 on 327e68a (a5a9fa5) |

errors line, desktop: PASS {'errors': [], 'nights': 4} (dist 5d65f25 (0f85955)).

errors line, Quest setting: PASS {'errors': [], 'nights': 4} (dist 5d65f25 (0f85955)).

The stand-ins (hidesee). A cell: answer, squares of 4 points that differ by more than 12 of 255, by their mean difference (bar: 12 squares, by 16). "Before" is my last row of the same line, with its game.

| Spot | Setting | | Statue 3 m | Statue 6 m | Lamplighter 3 m | Lamplighter 6 m | Listener 3 m | Listener 6 m | Dist (game of) |
|---|---|---|---|---|---|---|---|---|---|
| H5 | desktop | now | PASS 165 by 25.4 | FAIL 7 by 24.3 | PASS 141 by 40.6 | PASS 28 by 37.2 | PASS 206 by 27.2 | PASS 21 by 36.7 | 5d65f25 (0f85955) |
| H5 | desktop | before | PASS 149 by 21.6 | FAIL 7 by 24.4 | PASS 113 by 46.5 | PASS 27 by 38.1 | PASS 125 by 32.7 | PASS 21 by 36.7 | 7c191de (557bf1e) |
| H5 | Quest setting | now | PASS 171 by 29.2 | FAIL 7 by 27.2 | PASS 150 by 38.5 | PASS 40 by 29.2 | PASS 237 by 27.9 | PASS 34 by 29.8 | 5d65f25 (0f85955) |
| H5 | Quest setting | before | PASS 162 by 24.5 | FAIL 7 by 27.2 | PASS 119 by 43.6 | PASS 40 by 29.2 | PASS 153 by 31.5 | PASS 34 by 29.8 | 7c191de (557bf1e) |
| H4 | desktop | now | PASS 22 by 20.5 | FAIL 5 by 21.9 | PASS 143 by 37.1 | PASS 40 by 31 | PASS 142 by 34.5 | PASS 15 by 36.4 | 5d65f25 (0f85955) |
| H4 | desktop | before | PASS 22 by 20.5 | FAIL 5 by 21.9 | PASS 143 by 37.1 | PASS 40 by 31 | PASS 143 by 34.4 | PASS 15 by 36.4 | 75c29f2 (32afd8d) |
| H4 | Quest setting | now | PASS 55 by 17.7 | FAIL 5 by 25 | PASS 158 by 34.3 | PASS 41 by 28.6 | PASS 167 by 34.2 | PASS 23 by 30.4 | 5d65f25 (0f85955) |
| H4 | Quest setting | before | PASS 55 by 17.7 | FAIL 5 by 25 | PASS 158 by 34.3 | PASS 41 by 28.6 | PASS 167 by 34.2 | PASS 23 by 30.4 | 75c29f2 (32afd8d) |

Failing lines, word for word:
- FAIL hidesee/H5-6m (desktop, dist 5d65f25 (0f85955)): "H5, Spray booth (Soft cover, workshop): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)". FAIL 7 by 24.3. Tries: 1.
- FAIL hidesee/H5-6m (Quest setting, dist 5d65f25 (0f85955)): "H5, Spray booth (Soft cover, workshop): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)". FAIL 7 by 27.2. Tries: 1.
- FAIL hidesee/H4-6m (desktop, dist 5d65f25 (0f85955)): "H4, Among the sheeted figures (Among the exhibits, storage): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)". FAIL 5 by 21.9. Tries: 1.
- FAIL hidesee/H4-6m (Quest setting, dist 5d65f25 (0f85955)): "H4, Among the sheeted figures (Among the exhibits, storage): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)". FAIL 5 by 25. Tries: 1.

## 3. Against what the builder STATED (room builder C), and what moved
- H5, the hides line: STATED 3.23 to 12.39 on the desktop and 3.42 to 14.39 on the Quest setting; mine 3.22 to 12.42 and 3.42 to 14.39. FAIL before on both settings, PASS now, 7.4 and 9.4 over the bar. Not on the bar.
- H4, the hides line: 6.89 to 7.52 on the desktop and 8.99 to 9.57 on the Quest setting: 0.63 and 0.58 in 100 of the view lighter (STATED 1.0 in 100 lighter, nothing darker; the count as drawn, not the line, gives 8.86 to 9.39 and 8.86 to 9.36).
- H5, the stand-ins at 3 m, now (before, on 557bf1e): the Statue 165 by 25.4 (149 by 21.6) and 171 by 29.2 (162 by 24.5); the Lamplighter 141 by 40.6 (113 by 46.5) and 150 by 38.5 (119 by 43.6); the Listener 206 by 27.2 (125 by 32.7) and 237 by 27.9 (153 by 31.5). More squares for all three on both settings; the Statue also differs by more, the other two by less, all far over the bar of 16.
- H5 at 6 m: the Statue still fails, 7 by 24.3 (7 by 24.4) and 7 by 27.2 (the same): the new light does not reach it. The Lamplighter 28 by 37.2 (27 by 38.1) and 40 by 29.2 (the same); the Listener 21 by 36.7 and 34 by 29.8 (the same).
- H4, the stand-ins: no row moved against the game of 32afd8d but one last place (the Listener at 3 m on the desktop, 142 by 34.5, was 143 by 34.4). The lit strip through D7 changes the hides number, not the stand-ins.
- No answer changed but the two hides lines of H5 (FAIL to PASS).

## 4. Pictures sent (four; each looked at 480 wide, at full size part by part, and brightened four times)
- sheet-rough-hides-p44-h5-h4.jpg: H5 and H4 from inside as left, desktop, each with the same picture brightened four times under it (H5's answer changed).
- sheet-rough-hides-p44-h5-h4-quest.jpg: the same on the Quest setting (H5's answer changed).
- sheet-hidestood-p44-h5.jpg: from H5 the Statue at 6 m (FAIL) and at 3 m (PASS), desktop.
- sheet-hidestood-p44-h5-quest.jpg: the same on the Quest setting.
- H4's failing line at 6 m has the same digits as in check-61 and its pictures went with that mail.
- Seen in them, for the player's eye: from H5 the new night light is a slanted pale bar high on the left wall with a cone of light on the wall and the floor before the booth; a second pale bar hangs further along the wall; the benches of the Workshop can be read. In the middle distance is one small yellow square (UNKNOWN to me what it is). From H4 a narrow lit strip with orange bars shows through the door at the left. At 3 m the Statue is a tall dark figure with a pale head against the lit floor and wall, plain to see; at 6 m it is a small dark upright with a pale head, hard to find at 480 wide as the player gets it. The words "E: get out" are small and pale grey under both views.

## 5. Both settings together now, the hides line by the new count
- Desktop: 4 fail: H11 0.62, H12 4.8, H19 0.01, H20 0.05 (game of a7436de; H5, H8 now pass).
- Quest setting: 3 fail: H11 0.85, H19 0.02, H20 0.05 (game of a5a9fa5; H5, H8, H9 now pass).
- These are the rooms you named as coming (Paintings, Armour hall).

## 6. Tries
- The hides lines pass at the first try; no try with the wait lengthened was needed.
- The four failing lines (the Statue at 6 m) were run once. Not tried again with the wait lengthened: UNKNOWN by trial. MEASURED against a slow machine: the same digits as on the games before, and the same instant drawn twice differs in 0 squares.

## 7. REQUEST lines
None.

## 8. UNKNOWN / not run
- NOT RUN by me: `npm run determinism`.
- Not measured: H5 and H4 on the game of 17502ad (with the fold).

## 9. Next
- Running since 1:20 AM MT on the game of build 17502ad (built from my tip 6ddf78d): the other kinds again, desktop first (hidden, flow, dock, armour, faults, dawn, the kind standins, switches, cameras, the stand-ins of H11, H12, H15, answers, antiq, makers, prompts, catch), then the Quest setting. One line a mail as each kind ends, failing lines word for word.
- H19 and H20 when rooms-b-30 is on build and you ask: the kind then running is let finish or stopped, the game built again, and those rows come first.
