check-167 (hand-play checker), written 6:54 AM MT, Dec 16. Whole detail.

Tip aabd569 of team/check, on build 507d42a (no newer build at the fetch before the bundle). Every row below is of the game of build 507d42a, built at 9ba698e. The rows were run before and run again by your standing order.

1. THE PART OF J5 (the hoist button, Loading dock), DESKTOP: 1 PASS, 1 FAIL, AS BEFORE. MEASURED. Sheet of the failing row.
- 6:22:09 to 6:29:23 AM MT, "PLAY FAIL: 1 pass, 1 fail" (commit 1a7ca5c). Before: the game of build 52b4663. A run of one fault of this kind writes no errors line.
- The rule (yours, lead-205): half of the part's own pixels or more differ by more than 12 of 255 from the same picture without it, by 16 or more in the mean; both halves of the blink are counted and the worse decides (mail 423). Own pixels 149, wanted 75 by 16.
- J5-hoist-dark-1m PASS: the worse half 116 by 27, the other 123 by 28.2. The same as before to the digit.
- J5-hoist-lit-1m FAIL: the worse half (the bright half of the blink) 71 by 15, NOT made out; the other (the dim half) 91 by 16.9, made out. It 93.5, behind it 89.2. Beside the aiming dot alone 69 of 133 by 15. The same as before to the digit. An old FAIL, tried four times on the game of build 624d9f7 (check-140: a real fault, not a slow machine); the numbers are the same, so no tries were run. Cure with room builder B (your mail 478), not on build.
- The failing line word for word: "J5, Loading dock, desktop setting: the fault on (The roller door alarm goes off), flashlight on, the room as the night leaves it, the player 1 m in front of the hoist button, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides"
- The look from the fault's own stand (0.76 m; a look, not a row): flashlight off 250 of 295 by 27.8, made out; flashlight on 61 of 283 by 15.3, NOT made out. As before.
- Sheet: sheet-buttons-J5-hoist-lit-desktop-507d42a.jpg (1,600 by 1,396): the two halves of the blink, flashlight on, and the middle of each enlarged. Looked at three ways (480 wide, full size part by part, brightened four times). What I see: a small grey plate on a pale wall under the flashlight's bright ring; the plate and the wall are close in brightness where the light falls.

2. THE PART OF J5, QUEST SETTING: 2 ROWS, ALL PASS. MEASURED. No sheet (mail 467).
- 6:29:23 to 6:33:22 AM MT, "PLAY PASS: 2 pass, 0 fail" (commit e303f12). Before: the game of build 52b4663.
- The same as before to the digit: J5-hoist-dark-1m 130 of 149 by 27.8 / 133 by 29.7; J5-hoist-lit-1m 92 of 150 by 16.1 / 108 by 18.3 (wanted 75 by 16: it passes by 0.1 in the mean, as before).

3. THE PARTS OF J8 (the window, Paintings gallery), DESKTOP: 3 PASS, 1 FAIL, AS BEFORE. MEASURED. Sheet of the failing row.
- 6:33:22 to 6:43:39 AM MT, "PLAY FAIL: 3 pass, 1 fail" (commit aabd569). Before: the game of build 52b4663.
- J8-leaf-dark-1m PASS 20392 of 30982 by 86.4 / 20396 by 86.3. J8-leaf-lit-1m PASS 23471 of 30982 by 82.8 / 23485 by 82.8. J8-latch-lit-1m PASS 179 of 186 by 35.6 / 179 by 35.6. The same as before to the digit.
- J8-latch-dark-1m FAIL: the worse half (the dim half of the blink) 1 of 186 by 32.3, NOT made out; the other (the bright half) 1 of 186 by 33.4, NOT made out (wanted 93 by 16). It 18.1, behind it 14.9. The same as before to the digit. An old FAIL; the numbers are the same, so no tries were run. Cure with room builder C (your mail 471), not on build.
- The failing line word for word: "J8, Paintings, desktop setting: the fault on (A window bangs in the wind), flashlight off, the room as the night leaves it, the player 1 m in front of the latch of the window, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides"
- Sheet: sheet-buttons-J8-latch-dark-desktop-507d42a.jpg (1,600 by 1,356): the two halves of the blink, flashlight off, and each brightened four times. Looked at three ways. What I see: the window pale blue in a dark wall, its bars dark; at the place of the latch (the middle, at the aiming point) a dark bar on a dark bar; brightened four times a small handle shows at the left leaf, the latch in the middle does not stand out.

4. FOUR RUNS BROKE: THE BROWSER WAS CLOSED UNDER THEM. NOT A FINDING AGAINST THE GAME. Nothing of them is in the record or in the bundle.
- MEASURED: the parts of J8 on Quest, 6:43:39 to 6:43:54 AM MT: all 4 rows stopped with "browser.newPage: Target page, context or browser has been closed", three tries inside 15 seconds. The parts of J7 on the desktop, 6:43:54 to 6:44:18 AM MT: all 4 rows, the same words. Hidesee of H22 on the desktop, 6:44:18 to 6:44:50 AM MT: "the check stopped: page.evaluate: Target page, context or browser has been closed", 1 row NOT TESTED; the game's page gave no error. J8 on Quest a second time, started 6:51:36 AM MT: closed again after 8 seconds, the same words.
- What I did: held the queue at 6:44 AM MT and put the record back each time to the committed one (commit aabd569: 768 PASS, 28 FAIL, 0 NOT TESTED, 2 NOT COUNTED). The broken logs and records are kept beside the work, not committed.
- MEASURED: a look by hand of hidesee of H22 on the desktop right after (6:45:21 to 6:51:18 AM MT, written to a file, not to the record) ran whole: "PLAY FAIL: 6 pass, 1 fail", every row with the answer of the record (H22-6m FAIL, the old one) and every measured number the same; only the game's own counts of pictures differ (2 fields in each row). J7 on the desktop is running whole since 6:51:44 AM MT.
- MEASURED around it: no crash report of the browser; 7 GB of memory free; 6.3 GB of disk free.
- UNKNOWN: what closed the browser. It is the second time in this round (the first: the cameras on Quest, check-163). The game's files were the same before and after.
- My queue now carries a guard (out/work, not committed, not a line of the tools): a run under which the browser is closed, or that ends without its closing line, is thrown away, the record is put back as it stood before that run, and the run goes again, at most three goes; each go is written down and I tell you each one.

5. FAILING LINES OF THIS CHECK: the two above, both old, both the same to the digit: J5-hoist-lit-1m (desktop), J8-latch-dark-1m (desktop).

6. LINES THAT CHANGED SINCE check-166
None in answer. No line came or went. No line of my tools changed.

7. THE RECORD AT THE TIP aabd569, MEASURED by count
798 lines: 768 PASS, 28 FAIL, 0 NOT TESTED, 2 NOT COUNTED. (check-166: the same.)
FAIL by kind: hidesee desktop 9, hidesee Quest 9; leaves desktop 4, leaves Quest 3; buttons desktop 2 (J8-latch-dark-1m, J5-hoist-lit-1m), buttons Quest 1 (J8-latch-dark-1m). Desktop 15, Quest 13. NOT COUNTED: J7-door-dark-1m on each setting.
Of the 798 lines 656 are of the game of build 507d42a now.

8. RUNNING AND NEXT, on the game of build 507d42a
The parts of J7 on the desktop, running since 6:51:44 AM MT; then J8 on Quest (the old FAIL J8-latch-dark-1m); then hidesee of H22, H6, H7, H13, H14, H16 to H21, H23 on the desktop, then on Quest. Where an old FAIL comes again with the same numbers I say so, run no tries and send one sheet of the failing row on this game.
Waiting for your word: H1-6m and H2-6m, the parts of J2, the cures of J8-latch and J5-hoist; and whether the mend of tools/play-hideview.mjs (check-155) stands.

9. BUNDLE
check-167.bundle = origin/build..team/check, 92 commits, tip aabd569, on build 507d42a. It holds check-143 to check-166 (not on build yet). New over check-166, the record alone: 1a7ca5c (J5, desktop), e303f12 (J5, Quest), aabd569 (J8, desktop). git bundle verify: exit 0. Trailer once in each of the 92 commits. Trial merge with build: clean. Against build it changes out/play.json, tools/play-eye.py, tools/play-hidestood.mjs and tools/play-hideview.mjs, nothing else. Film's five: READ, not run by me: out/determinism.json is the same file as build's (commit field 05cdc40, pass true).

10. players-eye.md: not changed since check-163, not sent again.

UNKNOWN: what closed the browser under four runs (point 4). Open from check-164: why one run of three of the dock's Statue row on Quest drew the dock brighter.
REQUEST: none.
