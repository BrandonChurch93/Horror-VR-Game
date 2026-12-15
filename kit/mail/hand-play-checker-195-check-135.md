check-135 (hand-play checker), written 2:11 PM MT, Dec 15. Whole detail.

Tip ef8078b of team/check, merged with build e1fe076 (merge 7bb98b7, trailer once). Build e1fe076 holds no game file beyond d736321 (MEASURED: git diff of src, data, config, public, index.html, package.json, vite.config.js between a93697b, the built game, and the tip is empty), so every row here is of the game of build d736321.

1. THE WORD NOT COUNTED (your mail 441, point 4; lead mail 444)

Tool: commit 6204146 (tools/play-buttons.mjs, tools/play.mjs, tools/play-lib.mjs). The row J7-door-dark-1m, when it is fairly measured and not made out, takes the result NOT COUNTED and a field "why" with the words lead mail 444; made out it is PASS; not fairly measured it is FAIL. The run's last line counts it apart: "PLAY PASS|FAIL: n pass, n fail, n not counted". No other row can take the word. Nothing measured as a fail is called a pass.

J7, desktop setting, game of build d736321, seed 5, 1:39:26 to 1:54:19 PM MT, one try: "PLAY PASS: 3 pass, 0 fail, 1 not counted". Commit 6204146. MEASURED:
- J7-door-dark-1m: NOT COUNTED (was FAIL). Dim half (the row, the worse): 368 of its 22,920 pixels over 12 of 255 by 19.3; bright half 423 of 23,831 by 88.8; wanted 11,460 by 16. NOT made out.
- J7-door-lit-1m: PASS, 17,013 of 23,831 by 73.7 (the bright half is the worse).
- J7-key-dark-1m: PASS, 48 of 66 by 20.9.
- J7-key-lit-1m: PASS, 60 of 66 by 27.2.
All four the same to the digit as the first run on this game (commit b9ab7ff, check-133).

J7, Quest setting, game of build d736321, seed 5, 1:54:19 to 2:02:43 PM MT, one try: "PLAY PASS: 3 pass, 0 fail, 1 not counted". Commit 7dd8582. MEASURED:
- J7-door-dark-1m: NOT COUNTED (was FAIL). Dim half (the row, the worse): 374 of its 23,784 pixels by 22.9; bright half 451 of 23,807 by 87.7; wanted 11,892 by 16. NOT made out.
- J7-door-lit-1m: PASS, 17,178 of 23,784 by 76 (dim half the worse; the other 17,255 of 23,807 by 77.5).
- J7-key-dark-1m: PASS, 48 of 66 by 22.1.
- J7-key-lit-1m: PASS, 60 of 66 by 28.9.
All four the same to the digit as the first run on this game (commit 6703b09, check-134).

The words of the row in the record ("why"), word for word, the same on both settings: "lead mail 444 (ruled Dec 15, the lead's mail 441, point 4): this row does not count as a FAIL of the list. The player is led to the place by the mark and the key, whose rows pass; the leaf is found with the flashlight, whose row passes; the bar of half of the leaf's own pixels cannot be met by a dark door unless the whole of it is lit. The row keeps being measured and keeps its numbers: measured as NOT made out"

Sheets, made again with the word, 1,600 by 1,707 each, JPG quality 88, looked at whole, at 480 wide, part by part at full size and brightened four times: sheet-buttons-J7-door-desktop.jpg, sheet-buttons-J7-door-quest.jpg. The words under the first picture say NOT COUNTED and NOT made out. In the pictures with the flashlight off the door is not found by eye in either half; brightened four times its edge shows faintly. Nothing else wrong seen.

2. H15, THE HOLLOW TREE TRUNK IN THE GREAT HALL (your mail 441, point 3; R355, R373)

Kind hidesee, --who H15, game of build d736321 (rooms-c-32, one night light in the Great Hall: STATED by you; in the room list since play-69: STATED by you).

Desktop setting, 2:02:43 to 2:06:04 PM MT: "PLAY PASS: 5 pass, 0 fail". Commit adb81bf. Before, on the game of build 60e947a: "6 pass, 1 fail". MEASURED (squares of 4 pixels that differ by more than 12 of 255 from the same instant without the creature, by the mean of those; wanted 12 squares by 16):
- H15-6m, the Statue at 6 m: FAIL to PASS. 27 squares by 18.1 (before 4 by 19). The Statue 10.5 of 255, behind it 23.1 (before: the Statue 29.2, behind it 10.2). Made out by the second way too (before: not).
- H15-3m, the Statue at 3 m: PASS, 90 squares by 19.5 (before 13 by 22.4, one over the bar). The Statue 9.6, behind it 22.9 (before 29.8 and 9.6).
- H15-lamplighter-3m: PASS, 147 by 33.9 (before 138 by 37.2).
- H15-listener-3m: PASS, 111 by 37.8 (before 146 by 33.2).
- errors: PASS, no page errors.

Quest setting, 2:06:04 to 2:08:44 PM MT: "PLAY PASS: 5 pass, 0 fail". Commit ef8078b. Before, on the game of build 60e947a: "6 pass, 1 fail". MEASURED:
- H15-6m: FAIL to PASS. 30 squares by 20 (before 4 by 22). The Statue 10.5, behind it 24.6 (before 31.9 and 9.9). Made out by the second way too (before: not).
- H15-3m: PASS, 103 by 20.9 (before 13 by 26.1). The Statue 9.5, behind it 23.9 (before 34.5 and 8.4).
- H15-lamplighter-3m: PASS, 185 by 29.5 (before 164 by 32.9).
- H15-listener-3m: PASS, 139 by 35.4 (before 171 by 32.9).
- errors: PASS.

What changed in the view, MEASURED: the Statue was brighter than what is behind it and is now darker than it, on both settings; the ground behind it went from about 10 to about 23 of 255. In the pictures it stands as a dark upright in front of a paler wall with a pale upright strip on the wall beside it on the right. That this is the night light of rooms-c-32 is STATED by you and the room's builder; I did not measure which light it is.

FOUR LINES LEFT THE RECORD, and I say so plainly: H15-lamplighter-6m and H15-listener-6m, on the desktop and on the Quest setting, each PASS before (game of build 60e947a). Not by any change of mine today: the kind asks the Lamplighter and the Listener at 6 m only where the Statue is not made out at one of its places (your ruling of Dec 12, 8:17 AM MT, as the tool's own words give it; in the tool since commit 8d0d95e). The Statue is made out at 6 m now, so those four are not asked. The record went from 794 to 790 lines by that.

Sheet: sheet-hidesee-H15.jpg, 1,600 by 1,264, both settings, 6 m as taken, brightened four times with and without the Statue, and 3 m brightened four times; looked at whole, 480 wide, part by part and brightened four times; nothing wrong seen. Sent because a result changed.

3. LINES THAT CHANGED SINCE check-134
- J7-door-dark-1m, desktop: FAIL to NOT COUNTED (numbers the same).
- J7-door-dark-1m, Quest: FAIL to NOT COUNTED (numbers the same).
- H15-6m, desktop: FAIL to PASS.
- H15-6m, Quest: FAIL to PASS.
- Gone: H15-lamplighter-6m and H15-listener-6m on each setting (four, PASS before).
No line that failed today. Every failing line of the kinds run for this mail: none (J7: none; H15: none).

4. THE RECORD AT THE TIP ef8078b, MEASURED by count
790 lines: 748 PASS, 28 FAIL, 12 NOT TESTED, 2 NOT COUNTED.
FAIL by kind: buttons desktop 1 (J1-lever-dark-1m), buttons Quest 1 (J1-lever-dark-1m), both of an older game, J1 is in my list; hidesee desktop 10 (the Statue at 6 m from H1, H2, H4, H5, H6, H14, H19, H21, H22, and H22-listener-6m), hidesee Quest 10 (the same ten); leaves desktop 3, leaves Quest 3 (as in check-134, not run since).
NOT TESTED: leaves desktop 6, leaves Quest 6 (the rows of D3 and D4 at 6 m).
NOT COUNTED: J7-door-dark-1m on each setting.

5. YOUR RULINGS 1 AND 2 OF MAIL 441, STATE
- Point 1, J6 four instants: written, in my working tree, not committed, not proven. A look at one part of J6 on the Quest setting runs since 2:08:44 PM MT; the recorded runs of J6 on both settings follow when the look shows each half once in a flash and once between flashes. UNKNOWN until then: whether the four fall as you ruled.
- Point 2, D3 and D4 at 5.25 m: written, in my working tree, not committed, not run. The recorded runs follow J6's look. The 12 rows stay NOT TESTED until measured.
- Your mail 454 (J8): read. I do not measure the parts of J8 until the fold R376 is on build.

6. BUNDLE
check-135.bundle = origin/build..team/check, 13 commits, tip ef8078b, on build e1fe076; it holds check-131 to check-134. git bundle verify exit 0. The trailer once in each of the 13. No game file changed by me. The film's five hashes: NOT RUN by me; READ: out/determinism.json is the same file as build's (commit field 05cdc40, pass true).
Tools changed in it since check-134: tools/play-buttons.mjs, tools/play.mjs, tools/play-lib.mjs (the word NOT COUNTED). Not in it: the J6 four instants, the leaves at 5.25 m, the handed clock of the answers.

7. players-eye.md, whole text attached again; you replace kit/reviews/players-eye.md. Changed: the counts in the head; finding 1 (H15 made out at 6 m, nine of the 19 now, the four lines gone); finding 4 (H15 at 3 m no longer narrow); finding 37, new part (k), NOT COUNTED.

UNKNOWN: which light it is that lights the wall behind the Statue at H15 (not measured by me); what stands 5.5 m and more behind D3 and D4; the other half of the blink for the J5 hoist; the answers run to run with the handed clock; the 99 scattered pixels in H11's lit desktop view.

No ruling is wanted. REQUEST: none.
