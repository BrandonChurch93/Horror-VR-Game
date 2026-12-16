# check-176 (hand-play checker), Dec 16, written 2:27 PM MT. Horror VR Game.

For the lead's mails 501, 507, 530 (R400), 549 and 553. Every row below names its game. Every run of this bundle is of the game of build cc2004d (built at 027ecce). Build's newer tips (8edaeef with the working hand's light, 35fc04c with the desktop input, and e616db5 now) are merged into this bundle at its end but NOT MEASURED by me: nothing here was run on them. Labels: MEASURED where I ran it, STATED where another said it, UNKNOWN where nobody did.

## 1. J2, Staff room, the handset of the phone: by the physical point (R400), beside the pivot

### The condition: does the game have the handset at that point at rest? MEASURED: yes, on both settings

Read in the page before each pair of pictures, the fault on, nothing held (the box in the world around the body's own mesh):
- desktop: box [42.203, 1.2, 2.175] to [42.248, 1.4, 2.225], middle [42.226, 1.3, 2.2];
- Quest: box [42.203, 1.2, 2.175] to [42.248, 1.4, 2.225], middle [42.226, 1.3, 2.2].
The point of your mail 530 is [42.226, 1.300, 2.2]; the middle of the box by data/props.json (box [-0.025, 0, -0.2725] to [0.025, 0.2, -0.2275], turned 90 degrees at the place 42.476, 1.2, 2.2) is the same; data/rooms.json gives the grip of this part as [0, 0.1, -0.25] in its own measure, the same point. Found there to 0.001 m where the tool asks 0.02 m. So the rows go by that point.

### Exact target, stand and view

| | by the pivot (baseline) | by the physical point (R400, the record now) |
|---|---|---|
| the eyes look at | [42.476, 1.2, 2.2], the place's origin | [42.226, 1.3, 2.2], the middle of the handset's own box |
| the 1 m stand on the floor | [43.476, 2.2], free, Staff room | [43.226, 2.2], free, Staff room |
| how the player gets there | put by the tests' own put on a free place, as every row; no broken stance | the same |
| height of the eyes | the game's own standing height | the same |
| the game's own prompt in the 1 m picture (seen in the pictures, both settings) | not drawn | drawn: "E, held: Lift the handset, listen, hang up (4.0 s)" |
| the map's own stand of the fault ("the real map point") | [42.9, 2.2], 0.6 m from the eyes to the target | [42.9, 2.2], 0.75 m from the eyes to the target |
| the mark of the fault | not moved (drawn at [42.17, 1.12, 2.2]) | not moved |
| halves of the blink, bar | both, the worse decides; half of the part's own pixels over 12 of 255, by 16 or more in the mean | the same |

The 1 m is taken on the floor along the same line as before (from the wall point of the fault towards its stand); only the point it is measured from changed.

### Side by side, desktop setting, the game of build cc2004d, seed 8 (sheet attached)

| row | by the pivot: check-175's rows (commit eb33e8f), 11:33:56 to 11:44:22 AM MT | by the physical point: the record now (commit b2c71bc), 12:23:57 to 12:35:02 PM MT |
|---|---|---|
| J2-handset-dark-1m (flashlight off) | FAIL: 0 of 571 own pixels over 12 (wanted 286); other half 0 of 566; it 8.1 of 255, behind it 10.7 | FAIL: 0 of 1126 (wanted 563); other half 0 of 1123; it 8.3, behind it 10.8 |
| J2-handset-lit-1m (flashlight on) | FAIL: 169 of 571 by 41.5 (wanted 286); other half 168 of 566 by 42; it 64.4, behind it 74.5 | FAIL: 405 of 1126 by 44.4 (wanted 563); other half 410 of 1123 by 44; it 74.1, behind it 88.4 |
| from the map's stand, flashlight off | 23 of 1290 by 19.3; other half 0 of 1179: NOT made out | 23 of 2118 by 19.2; other half 0 of 2115: NOT made out |
| from the map's stand, flashlight on | 23 of 1290 by 19.5; other half 0 of 1179: NOT made out | 1001 of 2118 by 23.5 (wanted 1059); other half 1010 of 2115 by 23.6 (wanted 1058): NOT made out |

### Side by side, Quest setting, the game of build cc2004d, seed 8 (sheet attached)

| row | by the pivot: a look, `--aim origin`, not a line of the record, 1:43:08 to 1:48:43 PM MT | by the physical point: the record now (commit e298427, new rows), 1:36:39 to 1:43:08 PM MT |
|---|---|---|
| J2-handset-dark-1m (flashlight off) | FAIL: 0 of 590 (wanted 295); other half 0 of 590; it 5.6, behind it 7.8 | FAIL: 0 of 1156 (wanted 578); other half 0 of 1156; it 5.6, behind it 7.8 |
| J2-handset-lit-1m (flashlight on) | FAIL: 188 of 590 by 41.7 (wanted 295); other half 188 of 590 by 41.7; it 62.8, behind it 73 | FAIL: 482 of 1156 by 43.3 (wanted 578); other half 482 of 1156 by 43.3; it 69.5, behind it 84.8 |
| from the map's stand, flashlight off | 23 of 1646 by 28; other half 0 of 1646: NOT made out | 23 of 2148 by 27.9; other half 0 of 2143: NOT made out |
| from the map's stand, flashlight on | 23 of 1646 by 28; other half 0 of 1646: NOT made out | 1065 of 2148 by 24.1 (wanted 1074); other half 1048 of 2143 by 24.2 (wanted 1072): NOT made out |

Quest had no pivot rows in the record (J2's parts were first run on Quest today, after your ruling), so the pivot beside it is a look made for this comparison; it writes no line.

### What it comes to (MEASURED)

- Both points give FAIL for both rows on both settings. The answer did not hang on which point is used; the ruled point is used because you ruled it, not because of its score (it scores higher and still fails).
- Flashlight off: no pixel of the handset differs by more than 12 of 255 from the same picture without it, at 1 m, on either setting, in either half.
- Flashlight on, by the physical point: 36 of 100 of its pixels on the desktop (405 of 1126) and 42 of 100 on Quest (482 of 1156) differ by more than 12, where 50 of 100 are wanted. In the pictures with and without the handset (third and fourth picture of each sheet) what differs is the dark lines along the handset's edges; its face is close in brightness to the plate of the phone behind it (it 74.1, behind it 88.4 on the desktop). I state what the pictures show; why it is so is the builder's to say.
- From the map's stand with the flashlight on and the eyes on the handset the count comes close to the bar and stays under it: 1001 of 2118 (wanted 1059) on the desktop, 1065 of 2148 (wanted 1074) on Quest; the other halves 1010 of 2115 and 1048 of 2143.

### The view before the grab and the light of the hand at work: kept apart

- Every picture of these rows is BEFORE the grab: the fault on, E not held, no hand at the part. "Flashlight off" is the room as the night leaves it; "flashlight on" is the player's own flashlight alone, pointed where the eyes look. These rows are the pre-grab view and nothing else.
- The light of the hand at work (the lamp the game puts at the grip of the part while a hand is at the fix; on build since 8edaeef for J2 and J8, STATED by your mail 553) is AFTER the grip. It is NOT MEASURED by these rows on any game, and no row of mine claims that it helps or does not help the pre-grab view. The game I ran (build cc2004d) is from before 8edaeef.
- I keep the two apart in the record too: a row of the working light, if you want one, would be a new row with its own name, not a change to these.

### Tries (the brief's three, the wait lengthened)

| rows | try 1 (the record, wait 1) | try 2 (wait 2, a look) | try 3 (wait 4, a look) | which it was |
|---|---|---|---|---|
| J2 by the physical point, desktop | 12:23:57 to 12:35:02 PM | 12:46:02 to 12:57:38 PM: the same to the pixel | 12:57:38 to 1:10:46 PM: the same to the pixel | a real fault of the game as it stands, not a slow machine |
| J2 by the pivot, desktop (baseline) | 11:33:56 to 11:44:22 AM | 12:12:35 to 12:23:57 PM: the same to the pixel | NOT MADE: superseded by R400 before its turn | two tries the same; third not made |
| J2 by the physical point, Quest | 1:36:39 to 1:43:08 PM | 1:58:35 to 2:05:12 PM: the same to the pixel | 2:05:12 to 2:12:38 PM: the same to the pixel | a real fault of the game as it stands, not a slow machine |
| J2 by the pivot, Quest (a look for the comparison, not a row) | 1:43:08 to 1:48:43 PM | NOT MADE | NOT MADE | one look only; it is not a line, so it gets no tries |

"The same to the pixel": every count of both rows, both halves and the map's stand equal to try 1.

## 2. Audit: other pivots wholly outside the shape (data only, no row re-scored, no row re-labelled)

For each of the 17 bodies a fix moves (data/rooms.json, `move`), how far the place's origin lies outside the body's own box (data/props.json, `box`), MEASURED from the data:

| job | body | kind of move | origin outside its box by | middle of the box from the origin |
|---|---|---|---|---|
| J2 | phone_handset | turn about x | 0.2275 m: wholly outside | 0.269 m |
| J7 | case_door | turn about y | 0.0063 m | 0.696 m |
| J8 | window_leaf | turn about y | 0.0020 m | 0.743 m |
| J5 | hoist_button | slide | 0.0010 m | 0.015 m |
| J1 | breaker_lever | turn about x | 0 (inside) | 0.171 m |
| J8 | window_latch | turn about z | 0 (inside) | 0.030 m |
| J12 | tap_handle | turn about y | 0 (inside) | 0.031 m |
| J3 | climate_reset, climate_dial | slide, turn about z | 0 (inside) | 0.015 m, 0.019 m |
| J6 | reset_key_1, 5, 9, enter | slide | 0 (inside) | 0.009 m each |
| J7 | case_key | turn about z | 0 (inside) | 0.008 m |
| J10 | fire_silence, fire_reset | slide | 0 (inside) | 0.008 m each |
| J11 | recorder_restart | slide | 0 (inside) | 0.009 m |

- Only the handset's origin is wholly outside its shape. It is the hinge of its turn (data/rooms.json: turn about x, 0 to 45 degrees, goes back by itself).
- case_door, window_leaf and hoist_button have the origin on the hinge edge or the back face, 1 to 6 mm off the box: touching the shape, not outside it in any way a picture shows.
- A fact beside it, changing nothing: for the two leaves that swing (J7 case_door, J8 window_leaf) the origin is the hinge corner at the bottom edge of the leaf, 0.70 m and 0.74 m from the middle of the leaf. Their rows stand 1 m from that corner and look at it, as recorded; J1, J7 and J8 rows are not re-labelled and not re-scored (your mail 530). Of the other bodies in data/props.json that no fix moves, only bust_broken has its origin off its box (0.0005 m).

## 3. J3, Workshop, the reset and the dial of the control box

- Desktop, the game of build cc2004d, seed 19 (rows of check-175, commit eb923a2): tries 2 and 3 are done. Try 2 (wait 2) 12:35:02 to 12:46:02 PM MT, try 3 (wait 4) 1:10:46 to 1:23:35 PM MT: all four rows and the map's stand the same to the pixel as the record. J3-reset-dark-1m (0 of 103; other half 0 of 104) and J3-dial-dark-1m (0 of 148; other half 0 of 146): a real fault of the game as it stands, not a slow machine.
- Quest, the game of build cc2004d, seed 19, new rows (commit b7e0f3e), 1:48:43 to 1:54:02 PM MT, "PLAY FAIL: 2 pass, 2 fail" (sheet attached):

| row | Quest | from the map's stand [40.2, 0.95], 0.75 m |
|---|---|---|
| J3-reset-dark-1m | FAIL: 0 of 117 own pixels (wanted 59); other half 0 of 117; it 5.3, behind it 8 | 0 of 310, both halves: NOT made out |
| J3-reset-lit-1m | PASS: 106 of 117 by 44.3; other half the same; it 36.6, behind it 77.4 | 255 of 310 by 25.7, both halves: made out |
| J3-dial-dark-1m | FAIL: 0 of 165 (wanted 83); other half 0 of 165; it 5.2, behind it 7.2 | 0 of 498, both halves: NOT made out |
| J3-dial-lit-1m | PASS: 131 of 165 by 40; other half the same; it 39.9, behind it 72.7 | 341 of 498 by 22.3, both halves: made out |

  1 m stands: the reset [40.13, 1.32], the dial [40.27, 1.32], both free.
- Tries on Quest: try 2 (wait 2) 2:12:38 to 2:18:29 PM MT, try 3 (wait 4) 2:18:29 to 2:25:19 PM MT: all four rows, both halves and the map's stand the same to the pixel as the record. J3-reset-dark-1m and J3-dial-dark-1m on Quest: a real fault of the game as it stands, not a slow machine.

## 4. H1 and H2 on Quest, the game of build cc2004d (hidesee)

- H1, Crate with a loose side, Loading dock, 1:30:14 to 1:32:53 PM MT, "PLAY PASS: 5 pass, 0 fail": 4 rows PASS and the errors line PASS (commit 6da5638). **H1-6m went from FAIL to PASS on Quest** (sheet attached): 70 squares by 37.9, the strongest twelve 78.1, the twelfth 61.1, the Statue at [10.9, 7.1] (before, on the game of build 5d5c694: 4 squares by 22.7, strongest twelve 13.3, same place). H1-3m 250 by 29.8, strongest twelve 83.2 (before 171 by 24.7, 57.2). H1-lamplighter-3m 130 by 37.6 (before 121 by 43.6). H1-listener-3m 141 by 27.1 (before 144 by 26.8).
- A line change to tell, as on the desktop in check-175: H1-lamplighter-6m and H1-listener-6m (Quest) left the record. The tool asks the stand-ins at 6 m only where the Statue fails there (your ruling of Dec 12). Both were PASS on the game of build 5d5c694 (30 by 31.8; 32 by 31.7); not measured on this game.
- H2, Under the delivery van, Loading dock, 1:32:53 to 1:36:39 PM MT, "PLAY FAIL: 6 pass, 1 fail": 5 rows PASS, the errors line PASS, **H2-6m still FAIL** (commit 97b6a7a): 6 squares by 18.8, strongest twelve 12.3, the twelfth 2 (before: 6 by 18.9, 12.3). An old FAIL with the same numbers: no tries. The others unchanged to 0.1 but one count: H2-3m 29 by 19; H2-lamplighter 80 by 19.6 at 3 m, 21 by 20.7 at 6 m; H2-listener 51 by 19 at 3 m (48 before), 36 by 18.3 at 6 m.

## 5. D3, the fire door between the Service corridor and the Workshop (leaves), the game of build cc2004d

- Desktop, 1:23:35 to 1:30:14 PM MT, "PLAY FAIL: 9 pass, 1 fail": 8 rows PASS, the errors line PASS, D3-corridor-6m FAIL as before (commit 71dc732). Against the game of build 507d42a every number of the pictures is the same (one strongest twelve 111.8 to 111.9); only the check's own counters differ, because D3 was run alone. D3-corridor-6m: 11 squares by 29.1, strongest twelve 27.6, where 12 squares are wanted. An old FAIL with the same numbers: no tries.
- Quest, 1:54:02 to 1:58:34 PM MT, "PLAY PASS: 10 pass, 0 fail": 9 rows PASS, the errors line PASS (commit fb05ea4). Every number of the pictures the same as on build 507d42a. D3-corridor-6m on Quest PASS with 12 squares by 31.1, exactly the bar.
- No regression and no cure on D3 in this game.

## 6. Every failing line of this bundle's runs, word for word

- hidesee/H2-6m (desktop, the game of build cc2004d): "H2, Under the delivery van (Crouch under, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)"
- buttons/J2-handset-dark-1m (desktop, the game of build cc2004d): "J2, Staff room, desktop setting: the fault on (The phone keeps ringing), flashlight off, the room as the night leaves it, the player 1 m in front of the handset of the phone, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides"
- buttons/J2-handset-lit-1m (desktop, the game of build cc2004d): "J2, Staff room, desktop setting: the fault on (The phone keeps ringing), flashlight on, the room as the night leaves it, the player 1 m in front of the handset of the phone, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides"
- buttons/J3-reset-dark-1m (desktop, the game of build cc2004d): "J3, Workshop, desktop setting: the fault on (The climate alarm goes off), flashlight off, the room as the night leaves it, the player 1 m in front of the reset of the control box, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides"
- buttons/J3-dial-dark-1m (desktop, the game of build cc2004d): "J3, Workshop, desktop setting: the fault on (The climate alarm goes off), flashlight off, the room as the night leaves it, the player 1 m in front of the dial of the control box, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides"
- leaves/D3-corridor-6m (desktop, the game of build cc2004d): "D3, the fire door between the Service corridor and the Workshop, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 5.25 m from the player behind the leaves, the farthest place behind this door (the map holds no free place at 6 m; the lead, Dec 15, mail 441), facing the player: it can be made out (recorded, not cured in the rough pass)"
- hidesee/H2-6m (Quest, the game of build cc2004d): "H2, Under the delivery van (Crouch under, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)"
- buttons/J2-handset-dark-1m (Quest, the game of build cc2004d): "J2, Staff room, quest setting: the fault on (The phone keeps ringing), flashlight off, the room as the night leaves it, the player 1 m in front of the handset of the phone, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides"
- buttons/J2-handset-lit-1m (Quest, the game of build cc2004d): "J2, Staff room, quest setting: the fault on (The phone keeps ringing), flashlight on, the room as the night leaves it, the player 1 m in front of the handset of the phone, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides"
- buttons/J3-reset-dark-1m (Quest, the game of build cc2004d): "J3, Workshop, quest setting: the fault on (The climate alarm goes off), flashlight off, the room as the night leaves it, the player 1 m in front of the reset of the control box, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides"
- buttons/J3-dial-dark-1m (Quest, the game of build cc2004d): "J3, Workshop, quest setting: the fault on (The climate alarm goes off), flashlight off, the room as the night leaves it, the player 1 m in front of the dial of the control box, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides"

Of these eleven, two are old FAILs with the same numbers (H2-6m on both settings) and one more is an old FAIL with the same numbers (D3-corridor-6m, desktop): no tries, by your rulings. The eight J2 and J3 lines had three tries each: all real faults of the game as it stands (parts 1 and 3). The other 23 failing lines of the record were not run in this bundle and stand as they were, on the game of build 507d42a.

## 7. Counts

Tied to the game of build 507d42a (check-171 to 174), unchanged: 798 lines, 768 PASS, 28 FAIL (hidesee 18, leaves 7, buttons 3), 0 NOT TESTED, 2 NOT COUNTED.

At check-175 (tip ad3e72c): 802 lines, 769 PASS, 31 FAIL, 0 NOT TESTED, 2 NOT COUNTED.

The record at this bundle's tip: 806 lines, 770 PASS, 34 FAIL (hidesee 16, buttons 11, leaves 7), 0 NOT TESTED, 2 NOT COUNTED. Which game each row is of:
- 54 lines of the game of build cc2004d: H1 (4 rows each setting), H2 (6 rows each setting), the errors line of hidesee on each setting; J2-handset (2 rows each setting), J3-reset and J3-dial (4 rows each setting); D3 (9 rows each setting) and the errors line of leaves on each setting.
- 752 lines of the game of build 507d42a: all the rest, not run again (not asked).
- No line of this record is of build 8edaeef or later.

What moved since check-175: Quest H1-6m FAIL to PASS; minus the two stand-in rows of H1 at 6 m on Quest (both were PASS); plus 6 new rows on Quest (J2 2 FAIL; J3 2 PASS, 2 FAIL). PASS 769 + 1 - 2 + 2 = 770; FAIL 31 - 1 + 4 = 34. The two J2 rows of the desktop changed form (the point), FAIL before and after.

By kind at this tip: hidesee 210 (desktop 105: 97 PASS, 8 FAIL; Quest 105: 97 PASS, 8 FAIL); buttons 68 (desktop 34: 27 PASS, 6 FAIL, 1 NOT COUNTED; Quest 34: 28 PASS, 5 FAIL, 1 NOT COUNTED); leaves 146 (desktop 73: 69 PASS, 4 FAIL; Quest 73: 70 PASS, 3 FAIL); the other kinds as in check-171.

## 8. Lines of mine that changed after you merged them

- J2-handset-dark-1m and J2-handset-lit-1m, desktop (merged with check-175 by the pivot): now by the physical point, by your R400. FAIL before, FAIL now. The pivot rows stay in the history at commit eb33e8f and in the tables of part 1.
- Left the record: H1-lamplighter-6m and H1-listener-6m on Quest (part 4).
- tools/play-buttons.mjs (6f84cff): the part J2-handset carries `aim: 'box'`; the tool reads where the game has the body at rest (`restBox`) and uses the middle of the part's own box when it is found there to 0.02 m, else it falls back to the place's origin and the row says so; every J2 row carries the field `aimed` (the rule, the target, the origin, the game's box at rest, found or not). No other part's rule is touched; the bar is unchanged.
- tools/play.mjs (6f84cff): `--aim` takes `box` or `origin`, both refused without `--to`: looks, never lines of the record. `--slow` likewise, unchanged.

## 9. The bundle

check-176.bundle: origin/build..team/check, 19 commits, tip 1db8035, on build e616db5 (merged with the trailer at 2:25 PM MT, after the last run had ended). check-175's 10 commits are not on build yet, so the range holds them again, and 9 new ones: 6f84cff (the tool, R400), b2c71bc (J2 desktop by the physical point), 71dc732 (D3 desktop), 6da5638 (Quest H1), 97b6a7a (Quest H2), e298427 (Quest J2), b7e0f3e (Quest J3), fb05ea4 (Quest D3) and the merge 1db8035. `git bundle verify` exit 0; the trailer once in every commit; a trial merge into build is clean. Film's five (out/determinism.json): the same file as build's, READ; `npm run determinism` NOT RUN by me.

The game files of build e616db5 differ from the game I ran in config/rules.json, src/capture/interface.js, src/game/game.js, input.js, screens.js, session.js and things.js. The lines were NOT run again after this merge (your mails 553 and 595: keep the baseline, no restart, take the input at the next ordinary merge). The record holds rows of build cc2004d and of build 507d42a and none of a later build.

Pictures (4): sheet-buttons-J2-pivot-box-desktop-cc2004d.jpg and sheet-buttons-J2-pivot-box-quest-cc2004d.jpg (each 1600 by 2081: the pivot and the physical point side by side, 1 m off and on, with and without the handset, and the view from the map's stand; both say FAIL); sheet-two-H1-6m-quest-cc2004d.jpg (1600 by 1344: FAIL before, PASS now); sheet-buttons-J3-quest-cc2004d.jpg (1600 by 2068: new rows, dark FAIL, lit PASS). Each looked at three ways. No sheet for H2 and D3: old rows with the same numbers (your mail 467), and four pictures at most.

## 10. UNKNOWN

- The pre-grab view on build 8edaeef and later: NOT MEASURED (your mail 553 says the change there is not a before-grip cure; I have not run it).
- The light of the hand at work (after the grip), on any game: NOT MEASURED by me.
- What ended the first go of J3 on the desktop (check-175): still UNKNOWN; it has not happened again in the runs since.
- Whether the mend of check-155 holds in the slow case on Quest: not exercised (your mail 530 takes the slow-case result as desktop only).
- Whether my flow lines still hold with the desktop input of 35fc04c (src/game/input.js changed): not run; it comes with the next ordinary run.

## 11. Readings I took

- "Use that physical point ... conditional on confirming the game actually has it there at rest": the tool confirms it in the page before every pair of pictures, to 0.02 m, and falls back saying so; it is not confirmed once and assumed.
- "Same horizontal 1 m": 1 m on the floor from the point, along the line the rows always used (from the fault's wall point towards its stand). The stand moved 0.25 m with the point and is a free place; nobody was put into a wall.
- "Practice view from the real map point": the picture from the fault's own stand of the map [42.9, 2.2], the second place of every buttons row; shown in the last row of each sheet, for both points.
- "Don't use whichever aim scores higher": the record uses the ruled point only. The pivot is kept as the baseline beside it.
- "Finish the queued work; no repeat of the same completed run": the look `--aim box` of check-175's list was not run (the ruled record run is the same measure); the third try of the pivot form was not made.
- Tries on Quest for the new failing rows: the brief's three tries, not extra repeats.
- No merge of build under a running check: my tool reads data/ and config/ of the tree, so the newer build was merged only when the last run had ended. No row mixes two games.
- Owners of the cures, as I think: J2-handset (both rows, both settings) and the J3 parts in the dark: room builder C; H2-6m: room builder B (your mail 458); D3-corridor-6m on the desktop: yours to say. Yours to say in every case.

Noted for later, not done now: the office light check (S14, H22, J11, both settings; mails 526 and 571) when the fold and the office correction are on build; J8 leaf and latch after room C's cure in the next normal fold, both settings, both halves, 1 m and the unchanged stand, old rows kept, the old eye as a look only (mail 581); H2 again with the Storage and dock fold (mail 501).

REQUEST: none.
