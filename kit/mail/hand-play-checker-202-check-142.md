check-142 (hand-play checker), written 6:09 PM MT, Dec 15. Whole detail.

Tip 22f98f8 of team/check, on build c7a1fcf (rec191: no game file; merged as 22f98f8 with the trailer once). Every row here is of the game of build 8e52e6b (chain203), built from cc44f98; build c7a1fcf holds no game file beyond 8e52e6b (MEASURED by an empty diff of the game's files).

1. THE ANSWERS OF THE LISTENER (knock, throw, lure) WITH THE CHECK'S CLOCK, BOTH SETTINGS: 14 ROWS, 14 PASS; THE NUMBERS NOW THE SAME EVERY RUN
What was open: the rows of this kind gave the same answers but not the same numbers from run to run, because a key or a click reaches the page between two pictures and in which step of the rules it fell hung on the machine's clock. The brief asks that a line give the same answer on the same seed every time. The cure is in my tool alone (tools/play-answers.mjs, commit 7996077): from the first steps of the night the check hands the game its time, as the kinds with pictures do: a step of the rules (0.25 s) for every picture, and the time stopped while a put, a key or a click is sent. The keys and the clicks are the real ones. Nothing of the game is edited.
MEASURED, seed 1, game of build 8e52e6b:
- Desktop: look a 5:29:47 to 5:35:12 PM MT, look b 5:35:12 to 5:40:31 PM MT, the recorded run 5:58:37 to 6:03:59 PM MT (commit 3483a51), each "PLAY PASS: 7 pass, 0 fail". The seven rows have 1,265 measured fields; not one differs between the three runs.
- Quest: look a 5:40:31 to 5:44:14 PM MT, look b 5:44:14 to 5:47:55 PM MT, the recorded run 6:03:59 to 6:07:38 PM MT (commit a10a30b), each "PLAY PASS: 7 pass, 0 fail". 1,265 fields; not one differs between the three runs.
The rows (the same numbers on both settings now):
- knock PASS: the pallet jack (N1) knocked, the Listener comes at its charge (4.93 m/s on the way; the kit 5.0), there after 2.75 s; not in the same night without the noise (nearest 12.24 m).
- knock-not-taken PASS: the silent player not taken; the Listener within a metre in 17 steps later than the kit's 2.5 s, nearest 0.34 m.
- throw PASS: the crate of empty bottles (N3) thrown, the Listener comes at its charge (4.96 m/s), there after 3.25 s; nearest to the player 2.25 m.
- throw-not-taken PASS, told by a second night with the shortest throw: lands 0.6 m from the player, the Listener there after 2.25 s, within a metre in 10 steps later than the kit's 2.5 s, nearest 0.07 m, not taken in 18.75 s watched.
- lure PASS: the radio on the bench (N8) set going with E, the Listener comes at the speed to a sound (2.6 m/s on the way; the kit 2.6), there after 3 s.
- lure-not-taken PASS: within a metre in 55 steps later than the kit's 2.5 s, nearest 0.26 m, not taken.
- errors PASS: no page errors.
Against the record's rows before (the old clock, game of build 64c827a): no answer changed. Numbers that moved, desktop: knock-not-taken nearest 0.34 m where 0.18, 17 steps where 15, the player's last sound at step 1 where 2; lure there after 3 s where 3.25, speed on the way 2.6 where 2.58. Quest: knock there after 2.75 s where 2.5, speed 4.93 where 4.96, nearest to the player 0.34 m where 0.08; throw there after 3.25 s where 3.5; lure 3 s where 3.25, 2.6 where 2.58. Fields that differ against the row before: desktop knock 24, knock-not-taken 3, throw 1, throw-not-taken 24, lure 111; Quest knock 135, knock-not-taken 2, throw 223, throw-not-taken 24, lure 111. Whether a part of that is the game (64c827a to 8e52e6b) and not the clock is UNKNOWN: the old tool was not run on the newest game.
This closes my UNKNOWN "the answers run to run with the handed clock".

2. J10, THE TWO BUTTONS OF THE FIRE PANEL, DESKTOP, on the game of build 8e52e6b: 4 ROWS, 4 PASS, THE SAME NUMBERS AS BEFORE. MEASURED.
Seed 22, 5:47:55 to 5:58:37 PM MT, "PLAY PASS: 4 pass, 0 fail" (commit 666f99a). Each row the worse half of the blink, then the other half; wanted 35 by 16:
- J10-silence-dark-1m PASS: 52 of its 70 pixels by 21.5; 64 by 81.7.
- J10-silence-lit-1m PASS: 54 of 70 by 25.6; 64 by 36.3.
- J10-reset-dark-1m PASS: 52 of 70 by 21.6; 64 by 81.8.
- J10-reset-lit-1m PASS: 51 of 70 by 24.9; 64 by 37.3.
The same to the digit as the rows before (game of build 27ce6f6). No sheet (your mail 467). The Quest rows of J10 are running.

3. LINES THAT CHANGED SINCE check-141
- The 14 rows of the kind answers (7 a setting): the same ids, the same answers (PASS), other numbers as told in point 1, and a new field that names the check's clock.
- The 4 desktop rows of J10: run again, nothing changed but the game they name.
No line came or went.

4. THE RECORD AT THE TIP 22f98f8, MEASURED by count (the same as check-141)
798 lines: 766 PASS, 30 FAIL, 0 NOT TESTED, 2 NOT COUNTED.
FAIL by kind: hidesee desktop 10, hidesee Quest 10; leaves desktop 4, leaves Quest 3; buttons desktop 2 (J8-latch-dark-1m, J5-hoist-lit-1m), buttons Quest 1 (J8-latch-dark-1m). NOT COUNTED: J7-door-dark-1m on each setting.

5. YOUR MAIL 481: read. No tries on the two rows of H22. The lever of J1 on the game of the build with night-48b (chain204) is the one that counts: J1 stands in my list on both settings; if chain204 is on build before it runs it runs on that game, if not I run it again then.

6. RUNNING AND NEXT, on the game of build 8e52e6b
J10 on Quest, running since 6:07:38 PM MT; then J11, J8, J5, J7, J12, J1 (each on both settings), the hiding spots H15, H3, H4, H5, H8, H9, H10, the faults, switches, stand-ins, dawn, catch, flow, armour, antiquities, hidden, hideview, lean, cameras, J6, the makers, the prompts, the leaves, H11, H12, H22 again.

7. BUNDLE
check-142.bundle = origin/build..team/check, 15 commits, tip 22f98f8, on build c7a1fcf. It holds check-140 and check-141. New over check-141: 7996077 (tools/play-answers.mjs: the check's clock), 666f99a (the record: J10 desktop), 3483a51 and a10a30b (the record: the answers on the desktop and on Quest), 22f98f8 (the merge of build c7a1fcf). git bundle verify: exit 0. Trailer once in each of the 15 commits. Trial merge with build: clean. Against build it changes out/play.json, tools/play-answers.mjs and one line of tools/play-eye.py; no game file. The film's five hashes: READ, not run by me (out/determinism.json is the same file as build's; commit field 05cdc40, pass true).

8. players-eye.md, whole text attached again; you replace kit/reviews/players-eye.md (on build c7a1fcf it is my text of check-140, MEASURED by comparing the two files). Changed: one line in section 8: "A thrown thing draws the Listener off and the player is not taken" is no longer NOT TESTED; it is PASS on both settings, with its numbers. My mistake to own: the row stood as PASS in the record at least since the rows of the game of build 64c827a and that line of the text was not brought up then.

UNKNOWN: whether any of the moved numbers of the answers is the game's and not the clock's; whether the second at which the player is inside H12 and H22 on Quest moved with the game; what dims the Loading dock between the two pictures of J5; why the stand look of J5 with the flashlight on moved in the one try; what the small dark box with the two white points on the J8 window's upright is; what stands 5.5 m and more behind D3 and D4; which light it is at H15; the 99 scattered pixels in H11's lit desktop view.
REQUEST: none.
