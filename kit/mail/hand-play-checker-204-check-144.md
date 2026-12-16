check-144 (hand-play checker), written 7:27 PM MT, Dec 15. Whole detail.

Tip 9b523c0 of team/check, on build 507d42a (chain205: play-71 with rooms-c-36, check-142; merged as 9ba698e with the trailer once). Every row below is of the game of build 52b4663 (chain204), built at 461fa26. The game of build 507d42a was built at 9ba698e at 7:26 PM MT (build exit 0); no row of it is in this check yet.

1. BUTTONS RUN AGAIN ON THE GAME OF BUILD 52b4663: NO ROW CHANGED, NO NUMBER CHANGED. MEASURED. No sheet (mail 467). Each row the worse half of the blink, then the other half.
J8, the window of the Paintings gallery, seed 33:
- Desktop, 6:46:11 to 6:56:15 PM MT, "PLAY FAIL: 3 pass, 1 fail" (commit 848fe42). J8-leaf-dark-1m PASS 20,392 of its 30,982 pixels by 86.4; 20,396 by 86.3 (wanted 15,491 by 16). J8-leaf-lit-1m PASS 23,471 by 82.8; 23,485 by 82.8. J8-latch-dark-1m FAIL 1 of its 186 pixels by 32.3; 1 by 33.4 (wanted 93 by 16). J8-latch-lit-1m PASS 179 of 186 by 35.6; 179 by 35.6.
- Quest, 6:56:15 to 7:01:22 PM MT, "PLAY FAIL: 3 pass, 1 fail" (commit 2fe1a3e). J8-leaf-dark-1m PASS 20,715 of 30,660 by 99.3; the same in the other half (wanted 15,330 by 16). J8-leaf-lit-1m PASS 23,742 by 96.3; the same. J8-latch-dark-1m FAIL 1 of 186 by 26.6; the same (wanted 93 by 16). J8-latch-lit-1m PASS 182 of 186 by 39.3; the same.
J5, the hoist button of the Loading dock, seed 9:
- Desktop, 7:01:22 to 7:08:17 PM MT, "PLAY FAIL: 1 pass, 1 fail" (commit 67c4599). J5-hoist-dark-1m PASS 116 of its 149 pixels by 27; 123 by 28.2 (wanted 75 by 16). J5-hoist-lit-1m FAIL 71 of 149 by 15; 91 by 16.9 (wanted 75 by 16).
- Quest, 7:08:17 to 7:12:16 PM MT, "PLAY PASS: 2 pass, 0 fail" (commit a60e0af). J5-hoist-dark-1m PASS 130 of 149 by 27.8; 133 by 29.7. J5-hoist-lit-1m PASS 92 of its 150 pixels by 16.1; 108 by 18.3.
J7, the open case of Antiquities, seed 5:
- Desktop, 7:12:16 to 7:26:18 PM MT, "PLAY PASS: 3 pass, 0 fail, 1 not counted" (commit d6f10fa). J7-door-dark-1m NOT COUNTED (mail 444) 368 of its 22,920 pixels by 19.3; 423 by 88.8. J7-door-lit-1m PASS 17,013 of 23,831 by 73.7; 16,952 by 72.1 (wanted 11,916 by 16). J7-key-dark-1m PASS 48 of its 66 pixels by 20.9; 60 by 79.6 (wanted 33 by 16). J7-key-lit-1m PASS 60 by 27.2; 60 by 80.8.
All of these are the same to the digit as the rows before (J8 and J5: game of build 624d9f7; J7: game of build d736321).

The failing lines word for word, as the record has them:
- "J8, Paintings, desktop setting: the fault on (A window bangs in the wind), flashlight off, the room as the night leaves it, the player 1 m in front of the latch of the window, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides": FAIL, desktop (J8-latch-dark-1m).
- "J8, Paintings, quest setting: the fault on (A window bangs in the wind), flashlight off, the room as the night leaves it, the player 1 m in front of the latch of the window, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides": FAIL, Quest setting (J8-latch-dark-1m).
- "J5, Loading dock, desktop setting: the fault on (The roller door alarm goes off), flashlight on, the room as the night leaves it, the player 1 m in front of the hoist button, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides": FAIL, desktop (J5-hoist-lit-1m).
All three are old FAILs with the same numbers. No tries taken: J8-latch-dark-1m waits for the cure of room builder C (your mail 471), J5-hoist-lit-1m for the cure of room builder B (your mail 478; it had its three tries and a fourth run in check-140, a real fault). They stay FAIL until a cure is on build and run again.

2. LINES THAT CHANGED SINCE check-143
None in answer or number. The 8 rows of J8, the 4 of J5 and the 4 desktop rows of J7 name the game of build 52b4663 now. No line came or went.

3. THE RECORD AT THE TIP 9b523c0, MEASURED by count (the same as check-143)
798 lines: 768 PASS, 28 FAIL, 0 NOT TESTED, 2 NOT COUNTED.
FAIL by kind: hidesee desktop 9, hidesee Quest 9 (the Statue at 6 m from H1, H2, H4, H5, H6, H14, H19, H21, H22 on each); leaves desktop 4 (D2, D3, D10, D12 corridor-6m), leaves Quest 3 (D2, D10, D12); buttons desktop 2 (J8-latch-dark-1m, J5-hoist-lit-1m), buttons Quest 1 (J8-latch-dark-1m). Desktop 15, Quest 13. NOT COUNTED: J7-door-dark-1m on each setting.

4. THE NEW GAME
Build 507d42a seen at 7:24 PM MT. Against the game before, these files of the game differ (MEASURED by diff): data/props.json, data/rooms.json, data/rooms/staff.json, public/props/phone_handset.glb (new), public/rooms/staff.glb, public/rooms/staff_air.exr, public/rooms/staff_light.exr. All of it is the Staff room. The run of J7 on the desktop was let end on the old game; the game was then built again and the list goes on on the new game. The rows of the parts of J2 wait for your word (mail 494).

5. RUNNING AND NEXT, on the game of build 507d42a
J7 on Quest, running since 7:26:46 PM MT; then J12 and J1 (each on both settings; the rows of the lever of J1 count from the game of build 52b4663 on, so these do), the hiding spots H15, H3, H4, H5, H8, H9, H10, the faults, switches, stand-ins, dawn, catch, flow, armour, antiquities, hidden, hideview, lean, cameras, J6, the makers, the prompts, the leaves, H11, H12 again. The Staff room's own rows (H6 and what else stands in it) come in their turn in that list; say if you want them first.

6. BUNDLE
check-144.bundle = origin/build..team/check, 16 commits, tip 9b523c0, on build 507d42a. It holds check-143 (not on build yet). New over check-143: 848fe42 and 2fe1a3e (the record: J8 on the desktop and on Quest), 67c4599 and a60e0af (the record: J5), d6f10fa (the record: J7 desktop), 9ba698e (the merge of build 507d42a), 9b523c0 (tools/play-eye.py: the game of 9ba698e is that of build 507d42a). git bundle verify: exit 0. Trailer once in each of the 16 commits. Trial merge with build: clean. Against build it changes out/play.json, tools/play-eye.py and tools/play-hidestood.mjs, nothing else. Film's five: READ, not run by me: out/determinism.json is the same file as build's (commit field 05cdc40, pass true).

7. players-eye.md: not changed since check-143; not sent again. On build 507d42a kit/reviews/players-eye.md is my text of check-142 (MEASURED by comparing the two files); the text of check-143 is the newest.

UNKNOWN: as in check-143, nothing new.
REQUEST: none.
