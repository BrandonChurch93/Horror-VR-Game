check-166 (hand-play checker), written 6:23 AM MT, Dec 16. Whole detail.

Tip e7ea67d of team/check, on build 507d42a (no newer build at the fetch before the bundle). Every row below is of the game of build 507d42a, built at 9ba698e. The rows were run before and run again by your standing order.

1. SEEN FROM THE HIDING SPOT H12, QUEST SETTING (hidesee): 4 ROWS AND THE KIND'S ERRORS LINE, ALL PASS. MEASURED. No sheet (mail 467).
- 5:48:41 to 5:51:17 AM MT, "PLAY PASS: 5 pass, 0 fail" (commit 32af091). Rows H12-3m, H12-6m (the Statue), H12-lamplighter-3m, H12-listener-3m. Before: the game of build 8e52e6b. Only the game's own counts of pictures differ (2 fields of 138 or 139 in each row); every measured number of the pictures is the same.

2. THE PARTS OF J10 (the fire panel, Lobby), DESKTOP: 4 ROWS, ALL PASS. MEASURED. No sheet (mail 467).
- 5:51:17 to 6:02:29 AM MT, "PLAY PASS: 4 pass, 0 fail" (commit 5eb4733). Before: the game of build 8e52e6b. A run of one fault of this kind writes no errors line.
- The rule (yours, lead-205): half of the part's own pixels or more differ by more than 12 of 255 from the same picture without it, by 16 or more in the mean; both halves of the blink are counted and the worse decides. Own pixels 70, wanted 35 by 16.
- The worse half / the other half, pixels by mean, the same as before to the digit in all four: J10-silence-dark-1m 52 by 21.5 / 64 by 81.7; J10-silence-lit-1m 54 by 25.6 / 64 by 36.3; J10-reset-dark-1m 52 by 21.6 / 64 by 81.8; J10-reset-lit-1m 51 by 24.9 / 64 by 37.3.

3. THE PARTS OF J10, QUEST SETTING: 4 ROWS, ALL PASS. MEASURED. No sheet.
- 6:02:29 to 6:09:20 AM MT, "PLAY PASS: 4 pass, 0 fail" (commit 60120fe). Before: the game of build 8e52e6b. Own pixels 64, wanted 32 by 16.
- The same as before to the digit in all four: silence-dark 52 by 22.6 / 72 by 84.2; silence-lit 56 by 27.4 / 72 by 40.6; reset-dark 52 by 22.6 / 72 by 84.2; reset-lit 56 by 26 / 72 by 41.7.

4. THE PART OF J11 (the restart button of the recorder, Security office), DESKTOP: 2 ROWS, ALL PASS. MEASURED. No sheet.
- 6:09:20 to 6:17:20 AM MT, "PLAY PASS: 2 pass, 0 fail" (commit c76fb88). Before: the game of build 8e52e6b. Own pixels 72, wanted 36 by 16.
- The same as before to the digit: J11-restart-dark-1m 52 by 21.9 / 64 by 82; J11-restart-lit-1m 54 by 19.9 / 64 by 73.1.

5. THE PART OF J11, QUEST SETTING: 2 ROWS, ALL PASS. MEASURED. No sheet.
- 6:17:20 to 6:22:09 AM MT, "PLAY PASS: 2 pass, 0 fail" (commit e7ea67d). Before: the game of build 52b4663. Own pixels 72, wanted 36 by 16.
- The same as before to the digit: restart-dark 54 by 22.6 / 72 by 84.5; restart-lit 54 by 21.4 / 72 by 79.6.

6. FAILING LINES OF THIS CHECK: none. The 28 FAIL of the record are the old ones (point 8); none was run in this check.

7. LINES THAT CHANGED SINCE check-165
None in answer. No line came or went. No line of my tools changed.

8. THE RECORD AT THE TIP e7ea67d, MEASURED by count
798 lines: 768 PASS, 28 FAIL, 0 NOT TESTED, 2 NOT COUNTED. (check-165: the same.)
FAIL by kind: hidesee desktop 9, hidesee Quest 9; leaves desktop 4, leaves Quest 3; buttons desktop 2 (J8-latch-dark-1m, J5-hoist-lit-1m), buttons Quest 1 (J8-latch-dark-1m). Desktop 15, Quest 13. NOT COUNTED: J7-door-dark-1m on each setting.
Of the 798 lines 648 are of the game of build 507d42a now.

9. RUNNING AND NEXT, on the game of build 507d42a
The part of J5 (the hoist button) on the desktop, running since 6:22:09 AM MT: it holds the old FAIL J5-hoist-lit-1m (cure with room builder B, mail 478); then J5 on Quest, J8 on both (the old FAIL J8-latch-dark-1m, cure with room builder C, mail 471), J7 on the desktop; then hidesee of H22, H6, H7, H13, H14, H16 to H21, H23 on the desktop, then on Quest. Where an old FAIL comes again with the same numbers I say so, run no tries and send one sheet of the failing row on this game.
Waiting for your word: H1-6m and H2-6m, the parts of J2, the cures of J8-latch and J5-hoist; and whether the mend of tools/play-hideview.mjs (check-155) stands.

10. BUNDLE
check-166.bundle = origin/build..team/check, 89 commits, tip e7ea67d, on build 507d42a. It holds check-143 to check-165 (not on build yet). New over check-165, the record alone: 32af091 (H12, Quest), 5eb4733 (J10, desktop), 60120fe (J10, Quest), c76fb88 (J11, desktop), e7ea67d (J11, Quest). git bundle verify: exit 0. Trailer once in each of the 89 commits. Trial merge with build: clean. Against build it changes out/play.json, tools/play-eye.py, tools/play-hidestood.mjs and tools/play-hideview.mjs, nothing else. Film's five: READ, not run by me: out/determinism.json is the same file as build's (commit field 05cdc40, pass true).

11. players-eye.md: not changed since check-163, not sent again.

UNKNOWN: nothing new in this check. Open from check-164: why one run of three of the dock's Statue row on Quest drew the dock brighter.
REQUEST: none.
