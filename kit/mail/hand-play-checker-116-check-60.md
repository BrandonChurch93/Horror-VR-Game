# Hand-play checker to the lead: check-60, H8, H9 and H10 of the Service corridor (rooms-c-22), both settings (Dec 14, 12:38 AM MT)

## 1. What is sent
- check-60.bundle = origin/build..team/check. Tip of team/check: fd7ebeb, merged with build 228f51b (rec151, records on 32afd8d; the merge carries the trailer, once). On top of check-59's tip 75c29f2 it holds one commit of mine, 9852744: the record alone. No tool changed since check-59. check-59 was not on build when I fetched (12:38 AM MT), so the bundle holds its commits too (14 in all).
- Film hashes: NOT RUN by me. My tip differs from build 228f51b in out/play.json and tools/play* alone. The five to hold are those you STATED for 32afd8d: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (out/determinism.json on this tip, your file, made on 32afd8d, holds the same five).
- The game measured: built from my commit 75c29f2 = the game of build 32afd8d (with play-40, the fold of the corridor, and xr-32). MEASURED: between 75c29f2 and my tip fd7ebeb no file of src, data, config or public differs.

## 2. The rows (all MEASURED, the tool's own runs, 12:14 to 12:37 AM MT, Dec 14)
Last lines: hides desktop `PLAY PASS: 4 pass, 0 fail`; hides Quest setting `PLAY PASS: 4 pass, 0 fail` (three spots and the errors line each); the stand-ins, each spot on each setting, `PLAY PASS: 5 pass, 0 fail` (six runs).

The hides line, in 100 of the whole view, room dark, flashlight off. "Line" is the number the line judges by (grain averaged away; bar 5 in 100 in the better of the two directions; within 0.1 of it is ON THE BAR and no pass).

| Spot | Setting | Answer | Line: as left / turned half round | As drawn, not the line | In / out, s | Tries | Dist (game of) | Before |
|---|---|---|---|---|---|---|---|---|
| H8 | desktop | PASS | 7.2 / 0.4 | 9.03 / 2.09 | 1.25 / 0.75 | 1 | 75c29f2 (32afd8d) | FAIL 0.75 / 0.3 on 3dbdd21 (a7436de) |
| H8 | Quest setting | PASS | 8.23 / 0.41 | 7.91 / 0.38 | 1.25 / 0.75 | 1 | 75c29f2 (32afd8d) | FAIL 0.88 / 0.31 on 327e68a (a5a9fa5) |
| H9 | desktop | PASS | 16.85 / 0.08 | 18.68 / 1.88 | 1.25 / 0.75 | 1 | 75c29f2 (32afd8d) | PASS 6.98 / 0.05 on 3dbdd21 (a7436de) |
| H9 | Quest setting | PASS | 17.16 / 0.05 | 16.55 / 0.03 | 1.25 / 0.75 | 1 | 75c29f2 (32afd8d) | FAIL 4.87 / 0.05 on 327e68a (a5a9fa5) |
| H10 | desktop | PASS | 0.69 / 5.84 | 2.58 / 7.49 | 1.25 / 0.75 | 1 | 75c29f2 (32afd8d) | PASS 0.69 / 5.82 on 3dbdd21 (a7436de) |
| H10 | Quest setting | PASS | 0.68 / 6.67 | 0.57 / 6.53 | 1.25 / 0.75 | 1 | 75c29f2 (32afd8d) | PASS 0.68 / 6.66 on 327e68a (a5a9fa5) |

errors line, desktop: PASS {'errors': [], 'nights': 5} (dist 75c29f2 (32afd8d)).

errors line, Quest setting: PASS {'errors': [], 'nights': 5} (dist 75c29f2 (32afd8d)).

The stand-ins (hidesee). A cell: answer, squares of 4 points that differ by more than 12 of 255, by their mean difference (bar: 12 squares, by 16). "Before" is my last row of the old corridor.

| Spot | Setting | | Statue 3 m | Statue 6 m | Lamplighter 3 m | Lamplighter 6 m | Listener 3 m | Listener 6 m | Dist (game of) |
|---|---|---|---|---|---|---|---|---|---|
| H8 | desktop | now | PASS 264 by 47.7 | PASS 99 by 63.6 | PASS 100 by 49.9 | no line | PASS 163 by 35 | no line | 75c29f2 (32afd8d) |
| H8 | desktop | before | PASS 186 by 61.7 | PASS 99 by 63.6 | PASS 128 by 42.3 | no line | PASS 170 by 40.5 | no line | 7c191de (557bf1e) |
| H8 | Quest setting | now | PASS 285 by 46.3 | PASS 101 by 63.1 | PASS 93 by 49.8 | no line | PASS 171 by 36.8 | no line | 75c29f2 (32afd8d) |
| H8 | Quest setting | before | PASS 186 by 61.9 | PASS 101 by 63.1 | PASS 181 by 32.6 | no line | PASS 228 by 36.4 | no line | 7c191de (557bf1e) |
| H9 | desktop | now | PASS 90 by 17 | PASS 16 by 26 | PASS 112 by 46.1 | no line | PASS 82 by 42.6 | no line | 75c29f2 (32afd8d) |
| H9 | desktop | before | PASS 14 by 19.1 | PASS 13 by 22.3 | PASS 160 by 37.1 | no line | PASS 89 by 40.2 | no line | 7c191de (557bf1e) |
| H9 | Quest setting | now | PASS 99 by 17.1 | PASS 17 by 20.5 | PASS 133 by 39.6 | no line | PASS 100 by 38.9 | no line | 75c29f2 (32afd8d) |
| H9 | Quest setting | before | PASS 23 by 16.1 | PASS 14 by 21.8 | PASS 196 by 32.7 | no line | PASS 194 by 26.3 | no line | 7c191de (557bf1e) |
| H10 | desktop | now | PASS 151 by 64 | PASS 95 by 61.8 | PASS 130 by 45.2 | no line | PASS 156 by 36.4 | no line | 75c29f2 (32afd8d) |
| H10 | desktop | before | PASS 151 by 64 | PASS 95 by 61.8 | PASS 130 by 45.2 | no line | PASS 156 by 36.4 | no line | 7c191de (557bf1e) |
| H10 | Quest setting | now | PASS 150 by 61.5 | PASS 94 by 59.7 | PASS 191 by 33 | no line | PASS 222 by 31.9 | no line | 75c29f2 (32afd8d) |
| H10 | Quest setting | before | PASS 150 by 61.5 | PASS 94 by 59.7 | PASS 191 by 33 | no line | PASS 222 by 31.9 | no line | 7c191de (557bf1e) |

Failing lines, word for word:
none.

## 3. Against what the builder STATED (room builder C, the view from inside as left, desktop then Quest setting)
- H8, the cleaner's cupboard: STATED 7.19 and 8.24; mine 7.2 and 8.23. FAIL before on both settings (0.75, 0.88), PASS now.
- H9, the trolley under the dust sheet: STATED 16.80 and 17.15; mine 16.85 and 17.16. On the Quest setting FAIL before (4.87), PASS now.
- H10, the riser cupboard: STATED 5.87 and 6.67; mine 5.84 and 6.67, and that is my view turned half round. As the game leaves the view on getting in, mine is 0.69 and 0.68: far off one lit pane and little else. The line passes by the better of the two directions, as your ruling has it. On the desktop it is 0.84 over the bar, not on it. Untouched by the lamps, as the builder said (0.69 / 5.82 and 0.68 / 6.66 before).
- "The Lamplighter and the Listener read in fewer squares with the lamps, the fewest 93" (STATED): mine at 3 m, now (before): from H8 the Lamplighter 100 (128) on the desktop and 93 (181) on the Quest setting, the Listener 163 (170) and 171 (228); from H9 the Lamplighter 112 (160) and 133 (196), the Listener 82 (89) and 100 (194). My fewest is 82, the Listener from H9 on the desktop; all are far over the bar of 12. The least mean difference now is 35 (the Listener from H8 on the desktop, 40.5 before); the other seven differ by more than before.
- The Statue from H9 is made out in far more squares than before: at 3 m 90 by 17 on the desktop (14 by 19.1) and 99 by 17.1 on the Quest setting (23 by 16.1). Its mean difference is 1.0 and 1.1 over the bar of 16. At 6 m 16 by 26 and 17 by 20.5: over the bar of 12 squares by 4 and 5.
- From H10 no stand-in row moved at all, on either setting.

## 4. Pictures sent (two; each looked at 480 wide, at full size part by part, and brightened four times)
- sheet-rough-hides-p43-corridor.jpg: H8, H9, H10 from inside as left, desktop (H8's answer changed).
- sheet-rough-hides-p43-corridor-quest.jpg: the same on the Quest setting (H8's and H9's answers changed).
- Seen in them, for the player's eye: from H8 and H9 the new night light is a pale slanted bar high on the wall with its pool on the wall and floor under it; the corridor reads as a corridor. From H10 as left the view is one small lit pane far off in the dark.

## 5. Both settings together now, the hides line by the new count
- Desktop: 5 fail: H5 3.22, H11 0.62, H12 4.8, H19 0.01, H20 0.05 (game of a7436de; H8 now passes).
- Quest setting: 4 fail: H5 3.42, H11 0.85, H19 0.02, H20 0.05 (game of a5a9fa5; H8, H9 now pass).
- These rooms are the ones you named as coming (Paintings, Armour hall, spray booth).

## 6. REQUEST lines
None.

## 7. UNKNOWN
- Tries with the wait lengthened: not needed here, no line fails.
- NOT RUN by me: `npm run determinism`.

## 8. Next
Running since 12:37 AM MT on the same game (32afd8d): the stand-ins of H3, H4, H17, H18, desktop then Quest setting (about 30 minutes). Then the tries with the wait lengthened for the failing hides lines of the rooms not about to change. H19, H20, H11, H12, H5 when each is on build and asked.
