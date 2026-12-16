check-139 (hand-play checker), written 4:32 PM MT, Dec 15. Whole detail.

Tip de6b38e of team/check, on build 854d039: the same tip as check-138, no new commit. Everything here is of the game of build 624d9f7 (chain202), built from 4c5769b.

1. J8-latch-dark-1m: THREE TRIES ON EACH SETTING, A REAL FAULT, NOT A SLOW MACHINE

The line, word for word, desktop: "J8, Paintings, desktop setting: the fault on (A window bangs in the wind), flashlight off, the room as the night leaves it, the player 1 m in front of the latch of the window, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides".
The line, word for word, Quest: "J8, Paintings, quest setting: the fault on (A window bangs in the wind), flashlight off, the room as the night leaves it, the player 1 m in front of the latch of the window, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides".

Desktop, seed 33, MEASURED:
- Try one, the recorded run, 3:39:20 to 3:49:20 PM MT (commit 40082ab): 1 of its 186 pixels over 12 of 255 by 32.3 in the dim half, 1 of 186 by 33.4 in the bright half; wanted 93 by 16.
- Try two, the wait before each picture twice as long (--wait 2; a look, out/work/tries-J8-wait2-desktop.json), 3:54:56 to 4:05:51 PM MT, "PLAY FAIL: 3 pass, 1 fail": 1 of 186 by 32.3 and 1 of 186 by 33.4.
- Try three, the wait four times as long (--wait 4; out/work/tries-J8-wait4-desktop.json), 4:05:51 to 4:18:26 PM MT, "PLAY FAIL: 3 pass, 1 fail": 1 of 186 by 32.3 and 1 of 186 by 33.4.
Quest, seed 33, MEASURED:
- Try one, the recorded run, 3:49:20 to 3:54:56 PM MT (commit de6b38e): 1 of its 186 pixels by 26.6 in each half; wanted 93 by 16.
- Try two (--wait 2; out/work/tries-J8-wait2-quest.json), 4:18:26 to 4:24:37 PM MT, "PLAY FAIL: 3 pass, 1 fail": 1 of 186 by 26.6 in each half.
- Try three (--wait 4; out/work/tries-J8-wait4-quest.json), 4:24:37 to 4:31:06 PM MT, "PLAY FAIL: 3 pass, 1 fail": 1 of 186 by 26.6 in each half.
In each try, on each setting, the failing row has 400 measured fields; 391 are the same to the digit as the record's and the 9 that differ are the counts of the waiting (the pictures waited before each picture, 6 and 4 or 12 and 8 where the record has 3 and 2, and the number that names the wait). The other three rows of each try (the leaf with the flashlight off and on, the latch with the flashlight on) are PASS with every number of the picture the same to the digit as the record's.
So: the wait was lengthened in two steps and nothing in the picture moved. A real fault on both settings, not a slow machine.
The tries are looks and write nothing to the record; the record keeps the rows of try one.
Owner: not known to me (the latch built by room builder C in rooms-c-34, the room room builder B's, the fold the Play settings builder's); asked in check-138, point (a).

2. THE TWO SHEETS OF THE LEAF, held back from check-138 by the four pictures a mail
sheet-buttons-J8-leaf-desktop.jpg and sheet-buttons-J8-leaf-quest.jpg, each 1,600 by 1,599, new rows, all PASS: 1 m with the flashlight off in both halves, brightened four times, 1 m with the flashlight on, the middle enlarged, and the four views from the fault's own stand (a look: under the bar off and on, on both settings). Looked at whole, at 480 wide, part by part and brightened four times: nothing wrong with the sheets.

3. LINES THAT CHANGED SINCE check-138
None. No line came or went, no answer changed, no number changed.

4. THE RECORD AT THE TIP de6b38e, MEASURED by count (the same as check-138)
798 lines: 767 PASS, 29 FAIL, 0 NOT TESTED, 2 NOT COUNTED.
FAIL by kind: hidesee desktop 10, hidesee Quest 10; leaves desktop 4, leaves Quest 3; buttons desktop 1 and Quest 1 (J8-latch-dark-1m). NOT COUNTED: J7-door-dark-1m on each setting.

5. RUNNING AND NEXT
- J5 (the hoist, both halves of the blink) on the desktop on the game of build 624d9f7: running since 4:31:06 PM MT; then J5 on Quest, the three hides H11, H12, H22, the answers with the handed clock (four looks), J10, J11, then every kind again on the newest game.
- Build is still 854d039 at the time of writing; when chain203 (night-47) is on build the game is built again between two runs.

6. BUNDLE
check-139.bundle = origin/build..team/check, 7 commits, tip de6b38e, on build 854d039: byte for byte the same file as check-138.bundle (no new commit). git bundle verify: exit 0. Trailer once in each commit. The film's five hashes: READ, not run by me (out/determinism.json is the same file as build's).

7. players-eye.md, whole text attached again; you replace kit/reviews/players-eye.md. Changed: one sentence in finding 37, part (n): the latch had three tries on each setting, a real fault.

UNKNOWN: what the small dark box with the two white points on the window's upright is; what stands 5.5 m and more behind D3 and D4; which light it is at H15; the other half of the blink for the J5 hoist (running); the answers run to run with the handed clock; the 99 scattered pixels in H11's lit desktop view.
REQUEST: none.
