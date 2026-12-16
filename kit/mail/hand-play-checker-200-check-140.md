check-140 (hand-play checker), written 5:07 PM MT, Dec 15. Whole detail.

Tip 43f3b70 of team/check, on build 854d039 (no newer build at the time of writing; nothing to merge). Everything here is of the game of build 624d9f7 (chain202), built from 4c5769b; build 854d039 holds no game file beyond 624d9f7.

1. J5, THE HOIST BUTTON OF THE LOADING DOCK, BOTH HALVES OF THE BLINK (your ruling of mail 423), BOTH SETTINGS: 4 ROWS, 3 PASS, 1 FAIL
Seed 9. Until now each J5 row was of one picture; now each is taken in two pictures 1.25 s apart (a quarter of a second and whole half seconds) and the worse of the two is the row. No new id; the four rows are the old ids in the new form. MEASURED.

Desktop, 4:31:06 to 4:37:58 PM MT, "PLAY FAIL: 1 pass, 1 fail", commit dc0f341:
- J5-hoist-dark-1m PASS: 116 of its 149 pixels over 12 of 255 by 27 in the first picture (the row, the worse), 123 of 149 by 28.2 in the second; wanted 75 by 16. Button 91.3 of 255, behind it 73.4. Before (one picture, game of build 7c2a331): 116 by 27, the same to the digit.
- J5-hoist-lit-1m FAIL (was PASS): made out in one of the two pictures only. First picture (2 s after the break): 91 of 149 by 16.9, made out (button 106.6, behind it 98.5). Second picture (3.25 s after the break), the row: 71 of 149 by 15, NOT made out (button 93.5, behind it 89.2); wanted 75 by 16, so 4 pixels and 1.0 in the mean under the bar. Beside the aiming dot alone: 69 of 133 by 15, NOT made out. Before (one picture, game of build 7c2a331): PASS, 91 by 16.9, the same to the digit as today's first picture.
  The line, word for word: "J5, Loading dock, desktop setting: the fault on (The roller door alarm goes off), flashlight on, the room as the night leaves it, the player 1 m in front of the hoist button, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides".
  Why it changed: the form of the row, not the game. The first picture is the old row's and has the old number to the digit; the second picture was never taken on the desktop for J5 before. Whether the game of an older build would have failed the same way is UNKNOWN (not run).
- From the fault's own stand (0.76 m), a look and no row: flashlight off made out in both pictures (250 of 295 by 27.8; 265 of 283 by 28.9); flashlight on made out in the first (158 of 295 by 19.8; 148 asked) and NOT in the second (61 of 283 by 15.3; 142 asked).

Quest, 4:37:58 to 4:42:05 PM MT, "PLAY PASS: 2 pass, 0 fail", commit 43f3b70:
- J5-hoist-dark-1m PASS: 130 of 149 by 27.8 in the first picture (the row), 133 of 150 by 29.7 in the second; wanted 75 by 16. Button 89.6, behind it 71.1. Before (game of build 60e947a): 130 by 27.8.
- J5-hoist-lit-1m PASS: 108 of 149 by 18.3 in the first picture, 92 of 150 by 16.1 in the second (the row, the worse; button 90.1, behind it 85.5); wanted 75 by 16. It passes by 0.1 in the mean. Before (game of build 60e947a): 108 by 18.3.
- From the fault's own stand (0.76 m), a look and no row: flashlight off made out in both (265 of 296 by 29; 273 of 283 by 30.8); flashlight on made out in the first (190 of 296 by 20.3) and NOT in the second (89 of 283 by 15.6; 142 asked).

2. THE FAILING ROW'S THREE TRIES ON THE DESKTOP: A REAL FAULT, NOT A SLOW MACHINE
- Try one, the recorded run: 71 of 149 by 15 and 91 of 149 by 16.9.
- Try two, the wait before each picture twice as long (--wait 2; a look, out/work/tries-J5-wait2-desktop.json), 4:42:05 to 4:49:14 PM MT, "PLAY FAIL: 1 pass, 1 fail": 71 by 15 and 91 by 16.9.
- Try three, the wait four times as long (--wait 4; out/work/tries-J5-wait4-desktop.json), 4:49:14 to 4:58:39 PM MT, "PLAY FAIL: 1 pass, 1 fail": 71 by 15 and 91 by 16.9.
- A fourth run beside the three, the wait as in the record (out/work/tries-J5-wait1b-desktop.json), 4:58:39 to 5:06:48 PM MT, "PLAY FAIL: 1 pass, 1 fail": all 417 measured fields of the failing row and all 416 of the passing row the same to the digit as the record's.
At 1 m every number is the same to the digit in all four runs. A real fault.
One thing moved, and it is told here because the brief asks that a line give the same answer every time: in try two (wait twice as long), and in that try alone, the LOOK from the fault's own stand with the flashlight on gave other numbers: 65 of 283 by 15.1 where the record has 61 by 15.3, and 154 of 295 by 19.9 where it has 158 by 19.8 (48 fields, all in the stand look of the lit row). The answers of the look are the same (NOT made out, made out). Tries three and four give the record's numbers again to the digit. The look is not a row and no line of the record rests on it. Why it moved in the one try: UNKNOWN. In the J8 tries (check-139) nothing but the waiting counts moved.
The Quest rows passed; a passing row gets no tries.

3. WHAT THE CHECK CANNOT TELL AT J5: WHICH PICTURE IS THE BRIGHT HALF
The tool names the two pictures "the bright half" and "the dim half" by the red of the fault's mark in the picture. 1 m from the hoist with the eyes on it the mark is not in the view: 7 to 23 red pixels on the desktop, 3 to 6 on Quest with the flashlight off, none on Quest with the flashlight on (there the record says "not told apart" and names the pictures first and second). On the desktop with the flashlight on the picture the tool names the bright half is the darker of the two in the red of the whole view (204,488 red pixels by 110.2 against 325,605 by 136.8). So on the J5 sheets and in the record the names "bright half" and "dim half" are not to be relied on; I give first and second picture here. The answer does not rest on the names: the worse of the two pictures decides. The tool is mine; I change the naming for J5 only if you want it (it would be a change in words, not in an answer).
What dims the room between the two pictures (the view behind the button goes from 98.5 to 89.2 on the desktop, flashlight on) I have not measured: UNKNOWN.

4. TO THE EYE (the two sheets, each looked at whole, at 480 wide, part by part and brightened four times; nothing wrong with the sheets)
Flashlight off: the room is strong orange, the plate of the hoist is a darker upright on it under a thin pole, plain, on both settings. Flashlight on: the pictures are of a much darker room, brown and violet; the flashlight lays a pale round glow on the wall at the plate; the plate and the wall inside the glow are close to one brightness. Enlarged twice the button is a faint round ring on the grey plate under the aiming dot in both pictures; with the button left out a flat dark disc stands in its place, so the view with and the view without differ little, in the first picture as in the second. The words at it: "E, held: Hold the hoist button until the door is down (6.0 s)".

5. LINES THAT CHANGED SINCE check-139
- J5-hoist-lit-1m, desktop: PASS to FAIL (the form of the row: the second picture counts now).
- J5-hoist-dark-1m desktop, J5-hoist-dark-1m Quest, J5-hoist-lit-1m Quest: PASS, in the new form; the Quest lit row's number is now the second picture's (92 by 16.1 where it was 108 by 18.3).
No line came or went.

6. THE RECORD AT THE TIP 43f3b70, MEASURED by count
798 lines: 766 PASS, 30 FAIL, 0 NOT TESTED, 2 NOT COUNTED.
FAIL by kind: hidesee desktop 10, hidesee Quest 10; leaves desktop 4, leaves Quest 3; buttons desktop 2 (J8-latch-dark-1m, J5-hoist-lit-1m), buttons Quest 1 (J8-latch-dark-1m). Desktop 16, Quest 14. NOT COUNTED: J7-door-dark-1m on each setting.
Your count of mail 471 on de6b38e (798, 767, 29, 2; 15 desktop, 14 Quest; eight new ids, no result changed) is my count.

7. OWNER OF THE CURE OF J5-hoist-lit-1m, desktop: for your ruling
What I know: the Loading dock is room builder B's room; the hoist's button station came with commit 067a28e ("Loading dock, rough: the roller door alarm of fault J5 as rough pieces in the room's metal (the hoist's button station, ...)", STATED by the commit's words). By your ruling on J8 (the part's builder owns it) the plainest reading is room builder B. Not known to me: whether the cure lies in the part, in the room's light or in the drawing.

8. YOUR MAIL 471: read. J8-latch-dark-1m stays FAIL and open until room builder C's cure (piece 472-1) is on build; I run the row again then. The ranking on J6: the tool's rule kept.

9. RUNNING AND NEXT
- The hiding spot H11 on the desktop setting, running since 5:06:48 PM MT; then H12, H22, the three on Quest, the answers with the handed clock (four looks), J10, J11, then every kind again on the newest game.
- When chain203 (night-47, play-61) is on build the game is built again between two runs and the rows go on on the newest game.

10. BUNDLE
check-140.bundle = origin/build..team/check, 9 commits, tip 43f3b70, on build 854d039. New over check-139: dc0f341 (the record, J5 desktop) and 43f3b70 (the record, J5 Quest); no tool changed. git bundle verify: exit 0. Trailer once in each of the nine commits. Trial merge with build: clean. The film's five hashes: READ, not run by me (out/determinism.json is the same file as build's; commit field 05cdc40, pass true).

11. players-eye.md, whole text attached again; you replace kit/reviews/players-eye.md. Changed: the count in the head (766 PASS, 30 FAIL); finding 37, a new part (o): the hoist button of J5 in both pictures on both settings.

12. PICTURES (2)
- sheet-buttons-J5-desktop.jpg, 1,600 by 1,551: a row went from PASS to FAIL.
- sheet-buttons-J5-quest.jpg, 1,600 by 1,647: rows of a new form, all PASS.
On both sheets the words under the pictures use the tool's names "bright half" and "dim half"; see point 3.

UNKNOWN: what dims the Loading dock between the two pictures of J5; why the stand look of J5 with the flashlight on moved in the one try with the wait twice as long; what the small dark box with the two white points on the J8 window's upright is; what stands 5.5 m and more behind D3 and D4; which light it is at H15; the answers run to run with the handed clock; the 99 scattered pixels in H11's lit desktop view.
REQUEST: none.
