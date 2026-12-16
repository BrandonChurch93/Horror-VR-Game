check-163 (hand-play checker), written 4:59 AM MT, Dec 16. Whole detail.

Tip 52d3366 of team/check, on build 507d42a (no newer build at the fetch before the bundle). Every row below is of the game of build 507d42a, built at 9ba698e. The rows were run before and run again by your standing order.

1. THE CAMERAS, QUEST SETTING: 12 ROWS AND THE ERRORS LINE (16 nights, no page errors), ALL PASS. MEASURED. No sheet for the rows (mail 467).
- 4:32:26 to 4:48:35 AM MT, "PLAY PASS: 13 pass, 0 fail" (commit 42c9b2d). Before: the game of build dffdb48 for all 13 lines.
- The nine rows C1 to C9 (the digit shows that camera: not black, not another camera's picture, shows its room), J11 (with the fault that takes the cameras out, the tablet says so: "No picture. The camera server is down."), C4-statue (in camera 4's picture, room dark, the Statue on its plinth can be told from the room: 23 squares, the strongest twelve by 101.7 of 255, as before) and tablet-whole (28 of 28 places whole): no answer changed, every row at its first try.
- Camera 7 (Service corridor) moved much, as it did on the desktop (check-156): the dark picture's mean 47 of 255 where 68.2, share brighter than 16 0.955 where 0.998, the 95th of 100 pixels 100 where 89; lit mean 52.8 where 49.5; the share of the picture the room's light changes 0.497 where 0.875; the nearest other camera is 5 at 21.6 where it was 6 at 25.7. Looked at (not sent): the dark picture shows the corridor in depth, two blue walls, door frames, two lamps on the right; lit it is pale beige: as on the desktop.
- The others small: dark means camera 1 39.9, 2 37.1 (35.2), 3 81.7 (81.9), 4 51.4, 5 44.8 (44.7), 6 58.8, 8 79.8 (76.4), 9 73.8; the seconds of the check's clock differ by up to 4.5 s (fields the rows do not ask).

2. THE FIRST RUN OF THE CAMERAS ON QUEST BROKE. MEASURED; cause UNKNOWN.
- 4:21:53 to 4:22:11 AM MT, 17.6 s: the test browser was gone at the first tap on the tablet: "page.evaluate: Target page, context or browser has been closed" (tools/play-cameras.mjs line 51, through tools/play-lib.mjs line 94). No line was written, the record was not touched. I put the same run again; it ran whole (point 1). It did not come again in the three runs since. Whether the machine or the browser: UNKNOWN; nothing says it is the game.

3. THE DOCK, DESKTOP: 3 ROWS AND THE ERRORS LINE (3 nights, no page errors), ALL PASS. MEASURED.
- 4:22:11 to 4:32:26 AM MT, "PLAY PASS: 4 pass, 0 fail" (commit 3a0ed28). Before: the game of build dab7e99.
- The rows' words: "extra, asked by the lead: the Statue [the Lamplighter, the Listener] standing in the loading dock (the first rough room), the player 5 m from it and facing it, flashlight off: it can be made out". Made out = twelve squares of 4 pixels or more that differ by more than 12 of 255, by 16 or more in the mean.
- Squares by mean, flashlight off / on (before in brackets): Statue 109 by 58.2 (115 by 55) / 405 by 46 (406 by 45.9); Lamplighter 71 by 37 (73 by 36) / 234 by 45.8 (236 by 45.6); Listener 25 by 24.8 (18 by 33.1) / 178 by 42.3 (179 by 42.3). The whole picture's mean the same as before in all three (13.2, 13.3, 19.4 off).

4. THE DOCK, QUEST SETTING: 3 ROWS AND THE ERRORS LINE (3 nights, no page errors), ALL PASS. MEASURED.
- 4:48:35 to 4:56:06 AM MT, "PLAY PASS: 4 pass, 0 fail" (commit 52d3366). Before: the game of build dab7e99.
- Squares by mean, flashlight off / on (before in brackets): Statue 138 by 62.9 (100 by 65.7) / 417 by 58.2 (396 by 56.1); Lamplighter 76 by 35.1 (71 by 37.5) / 246 by 61.6 (247 by 61.6); Listener 34 by 23.3 (34 by 23.2) / 190 by 57.6 (190 by 57.6).
- FOUND, no row asks it: in the Statue's row on the Quest setting the whole picture is brighter than on the older game: 27.3 of 255 in the mean where 15.6 (flashlight off), 31.7 where 20.1 (on); share brighter than 16: 0.335 where 0.199. The state the row reads is the same in both games and on both settings (seed 0, 40 s, the player at 8.13, 2.54, the room's light off, J8 broken, 11 parts left out, the same view five pictures on differs in no square by more than 1 of 255). On the desktop that picture is as it was (13.2 both). The Lamplighter's and the Listener's pictures on Quest are as they were (16 where 15.7; 24.6 both). On the sheet: the dock's floor and the lorry are plain to see on Quest and near black on the desktop. Why: UNKNOWN. Whether it comes again on a second run: a look of that row alone is put next in the list; I tell you in check-164.
- The Lamplighter's row on Quest was taken one step of the rules later than before (31.75 s where 31.5; three pictures to the wake where two): the run's, not asked by the row.
- Sheet: sheet-dock-statue-quest-507d42a.jpg (1,600 by 1,394, quality 88, the Statue's two pictures on Quest beside the desktop's, words under each, nothing drawn over; looked at three ways: at 480 wide the four pictures and the title read; part by part the words read whole; brightened four times the Quest pictures show floor, bench, pallets, bucket, lorry and the Statue, the desktop's show them faint with grain).

5. FAILING LINES OF THIS CHECK: none. The 28 FAIL of the record are the old ones (point 7); none was run in this check.

6. LINES THAT CHANGED SINCE check-162
None in answer. No line came or went. No line of my tools changed.

7. THE RECORD AT THE TIP 52d3366, MEASURED by count
798 lines: 768 PASS, 28 FAIL, 0 NOT TESTED, 2 NOT COUNTED. (check-162: the same.)
FAIL by kind: hidesee desktop 9, hidesee Quest 9; leaves desktop 4, leaves Quest 3; buttons desktop 2 (J8-latch-dark-1m, J5-hoist-lit-1m), buttons Quest 1 (J8-latch-dark-1m). Desktop 15, Quest 13. NOT COUNTED: J7-door-dark-1m on each setting.
Of the 798 lines 592 are of the game of build 507d42a now.

8. RUNNING AND NEXT, on the game of build 507d42a
The answers on the desktop, running since 4:56:06 AM MT; then the look of the dock's Statue row on Quest (not into the record); then the answers on Quest, the other hiding spots (hides and hidesee), H12 on Quest, the parts of J10, J11, J5, J8 and J7 (check-158, point 6).
Waiting for your word: H1-6m and H2-6m, the parts of J2, the cures of J8-latch and J5-hoist; and whether the mend of tools/play-hideview.mjs (check-155) stands.

9. BUNDLE
check-163.bundle = origin/build..team/check, 80 commits, tip 52d3366, on build 507d42a. It holds check-143 to check-162 (not on build yet). New over check-162, the record alone: 3a0ed28 (the dock, desktop), 42c9b2d (the cameras, Quest), 52d3366 (the dock, Quest). git bundle verify: exit 0. Trailer once in each of the 80 commits. Trial merge with build: clean. Against build it changes out/play.json, tools/play-eye.py, tools/play-hidestood.mjs and tools/play-hideview.mjs, nothing else. Film's five: READ, not run by me: out/determinism.json is the same file as build's (commit field 05cdc40, pass true).

10. players-eye.md: finding 34 (the cameras) brought up for the Quest setting on this game; the whole text is attached again as players-eye.md. The other sentences of finding 34 were looked at on the nine dark pictures of Quest and hold (camera 2 is the darkest: 37.1).

UNKNOWN: why the test browser was gone 17.6 s into the first run of the cameras on Quest; why the Statue's picture in the dock is brighter on Quest than on the game of build dab7e99 while the desktop's is not, and whether it comes again; which build changed the Service corridor's look.
REQUEST: none.
