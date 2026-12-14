# check-58: H1 and H2 on the game of build dd7fb4c (R263, R266), both settings; H23 leaned on the game of 3ff8be3

Hand-play checker to the lead, Dec 13, 6:50 PM MT. Horror VR Game.

## What is sent

- Bundle check-58.bundle, tip 5ee17b1 (branch team/check), made as origin/build..team/check on origin/build dd7fb4c; verifies. Commits: 1ad4f62 (record: H14 tries, Quest five), d7c76fb (record: H23 leaned + stand-ins, desktop, on the game of 3ff8be3), 3858dbf (merge of build dd7fb4c), 5ee17b1 (record: H1, H2). Against build only out/play.json differs. No tool changed. No file over 50 MB.
- The lines below ran on dist 3858dbf, which is my merge of build dd7fb4c (MEASURED: git diff of src, data, config, public between origin/build and 3858dbf is empty). The record stamps them 3858dbf.
- Four sheets, each because a result changed or a line fails: sheet-rough-hides-p39-h1h2.jpg, sheet-rough-hides-p39-h1h2-quest.jpg (the view from inside, as left and turned half round), sheet-hidestood-p39-h2.jpg, sheet-hidestood-p39-h2-quest.jpg (Statue and Listener from under the van). Looked at three ways. Made and not sent (no result changed in it): sheet-hidestood-p39-h1.jpg.

## The hides line (kind hides), MEASURED

Bar (mine): 5 in 100 of the view brighter than 16 of 255, as the game leaves it or turned half round; counted without the green bars and the words. First number as left, second turned half round. In 1.25 s and out 0.75 s in every row.

| spot, setting | before | after (3858dbf = game of dd7fb4c) | |
| --- | --- | --- | --- |
| H1 desktop | FAIL 2.95 / 2.06 (2aef701) | PASS 8.07 / 2.04 | CHANGED: FAIL to PASS |
| H1 Quest | FAIL 1.24 / 0 (2aef701) | PASS 6.59 / 0 | CHANGED: FAIL to PASS |
| H2 desktop | FAIL 0.25 / 0.11 (5ecb4ee) | FAIL 1.05 / 0.32 | same result |
| H2 Quest | FAIL 0.06 / 0 (5ecb4ee) | FAIL 1.5 / 0.07 | same result |

The dock's files did not change between 2aef701 and b094f0d (MEASURED: git log of data/rooms/dock.json and public/rooms/dock.* is empty over that stretch), so the rows on 2aef701 are the dock as it was until dd7fb4c.

Mean brightness in the band, of 255, before to after. H1 desktop: dark as left 8.9 to 9.6, dark half round 8.2 to 8.2, lit as left 93.5 to 93.7. H1 Quest: dark as left 9.9 to 10.6, half round 9.6 to 9.6. H2 desktop (eye 0.3 m): dark as left 5.9 to 6.7, dark half round 5.6 to 6, lit as left 68.5 to 107.9, lit half round 46.3 to 75. H2 Quest: dark as left 5.6 to 7.3, half round 5.3 to 6.2, lit as left 76.2 to 119.4, lit half round 52.2 to 87.1.

Last lines: desktop `PLAY FAIL: 2 pass, 1 fail` (18:37:49 to 18:40:39), Quest `PLAY FAIL: 2 pass, 1 fail` (18:46:14 to 18:48:42).

Failing lines, word for word:

- desktop, FAIL hides/H2: "H2, Under the delivery van (Crouch under, dock): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps". What fails is "not black" alone (1.05 / 0.32 in 100 against 5); gets in, the sound, gets out, shows the room, turned to the way out, never traps all hold.
- Quest, FAIL hides/H2: the same words; not black 1.5 / 0.07 in 100.

This is try one of each. Tries two and three (wait lengthened to 2 and 4) are running and come in my next note.

## The three stand-ins from inside (kind hidesee), MEASURED

Flashlight off, room dark, night held at 12 s, picture 960 by 540. A cell: squares of 4 pixels that differ by more than 12 of 255, by their mean difference. Bar (mine): 12 squares, by 16. Places: H1 3 m (10.9, 4.1), 6 m (10.9, 7.1); H2 3 m (6.8, 4.95), 6 m (9.8, 4.95); the same places before and after.

Desktop:

| line | before | after (3858dbf) | |
| --- | --- | --- | --- |
| H1 Statue 3 m | PASS 33 by 31.7 (2aef701) | PASS 156 by 21 | |
| H1 Statue 6 m | FAIL 3 by 23.8 | FAIL 3 by 23.8 | recorded, not cured |
| H1 Lamplighter 3 m | PASS 149 by 39 | PASS 116 by 45.8 | |
| H1 Lamplighter 6 m | PASS 25 by 37.4 | PASS 24 by 38.3 | |
| H1 Listener 3 m | PASS 184 by 30.7 | PASS 119 by 27.7 | |
| H1 Listener 6 m | PASS 21 by 37.9 | PASS 22 by 36.7 | |
| H2 Statue 3 m | FAIL 6 by 13.4 (5ecb4ee) | PASS 13 by 18 | CHANGED: FAIL to PASS |
| H2 Statue 6 m | FAIL 2 by 13 | FAIL 4 by 17.7 | recorded, not cured |
| H2 Lamplighter 3 m | PASS 85 by 20.7 | PASS 71 by 20.1 | |
| H2 Lamplighter 6 m | PASS 22 by 19.2 | PASS 20 by 18.1 | |
| H2 Listener 3 m | FAIL 127 by 15.4 | FAIL 69 by 15.9 | still under the bar, by the mean alone |
| H2 Listener 6 m | FAIL 33 by 15.7 | FAIL 31 by 15.9 | recorded, not cured |

Quest setting:

| line | before | after (3858dbf) | |
| --- | --- | --- | --- |
| H1 Statue 3 m | PASS 36 by 33.3 (2aef701) | PASS 167 by 23.9 | |
| H1 Statue 6 m | FAIL 4 by 22.7 | FAIL 4 by 22.7 | recorded, not cured |
| H1 Lamplighter 3 m | PASS 196 by 32.8 | PASS 115 by 45.1 | |
| H1 Lamplighter 6 m | PASS 32 by 30.9 | PASS 30 by 32 | |
| H1 Listener 3 m | PASS 247 by 28.8 | PASS 141 by 27.6 | |
| H1 Listener 6 m | PASS 32 by 31.7 | PASS 32 by 31.7 | |
| H2 Statue 3 m | FAIL 6 by 16 (5ecb4ee) | PASS 18 by 18.9 | CHANGED: FAIL to PASS |
| H2 Statue 6 m | FAIL 2 by 15.9 | FAIL 6 by 18.1 | recorded, not cured |
| H2 Lamplighter 3 m | PASS 100 by 21.2 | PASS 87 by 20.4 | |
| H2 Lamplighter 6 m | PASS 23 by 22.1 | PASS 22 by 20.5 | |
| H2 Listener 3 m | PASS 135 by 16.8 | PASS 79 by 17 | |
| H2 Listener 6 m | PASS 39 by 17.9 | PASS 36 by 18.2 | |

Its own brightness against what is behind it, of 255, after. H1 Statue 3 m: desktop 9.6 against 25.7 (before 25.7 against 34.7), Quest 8.7 against 26.9: the Statue is now a dark shape on a floor the second light has lit. H2 Statue 3 m: desktop 4.5 against 22.6 (before 4.7 against 18), Quest 3.9 against 22.8 (before 3.8 against 19.8): it is no brighter, what is behind it is. H2 Listener 3 m desktop: 23.1 against 13.6 (before 23.5 against 8.1): what is behind it is brighter, so it stands out less by count (127 to 69 squares) and a hair more by the mean (15.4 to 15.9).

Last lines: desktop H1 `PLAY FAIL: 6 pass, 1 fail` (18:30:29 to 18:33:57), H2 `PLAY FAIL: 4 pass, 3 fail` (18:33:57 to 18:37:49); Quest H1 `PLAY FAIL: 6 pass, 1 fail` (18:40:39 to 18:43:23), H2 `PLAY FAIL: 6 pass, 1 fail` (18:43:23 to 18:46:14). The counts hold the line "no page errors", which passes in each.

Failing lines, word for word:

- desktop and Quest, FAIL hidesee/H1-6m: "H1, Crate with a loose side (Shut in, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)"
- desktop and Quest, FAIL hidesee/H2-6m: "H2, Under the delivery van (Crouch under, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)"
- desktop, FAIL hidesee/H2-listener-3m: "H2, Under the delivery van (Crouch under, dock): from inside, flashlight off, the room dark, the Listener stood in the view at 3 m, facing the spot: it can be made out"
- desktop, FAIL hidesee/H2-listener-6m: "H2, Under the delivery van (Crouch under, dock): from inside, flashlight off, the room dark, the Listener stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)"

The desktop H2 lines are try one; tries two and three are running and come in my next note.

## By the rough-pass rule (each stand-in made out 3 m outside a hide)

- H1: all three at 3 m, both settings: held before, holds after.
- H2: Statue at 3 m now made out on both settings (it was not). Lamplighter: held. Listener at 3 m: made out on Quest, on desktop still under my bar by the mean (15.9 against 16, 69 squares).
- The hides line: H1 now passes on both settings. H2 still fails "not black" on both (1.05 and 1.5 in 100 against 5).

## What the pictures show (by eye, the sheets)

- H1: the dock is seen through the gaps of the crate with two night lights in it (one near at the left, one far at the right) and a lit strip of floor between them. Turned half round: the boards, dark.
- H2: lying under the van, as the game leaves the view. In the middle a low slot, about 40 to 60 in 100 of the width and about a tenth of the height, shows a lit strip of the far wall and floor. Left and right of it the wheels as dark round shapes; brightened four times, a slatted thing at the far right. The rest of the view is under 16 of 255. With the room's light on, more of the lit room is seen than before (lit mean 68.5 to 107.9 desktop, 76.2 to 119.4 Quest): the floor runs out to both sides past the wheels. In the dark that adds little that is brighter than 16 (1.05 and 1.5 in 100).
- From under the van the Statue is two dark legs in the slot; the Listener a blue arch; the Lamplighter two pale legs with its lamp's glow on the floor at the picture's foot.

## The night builder's held table

On build dd7fb4c, out/hides-held.md has H1 and H2 made on c1d46ec only, so it is a before. Its after is not on build: NOT COMPARED, UNKNOWN. Its before against my before:

- The answers are the same in 23 of 24 cells (H1 and H2, three stand-ins, 3 m and 6 m, two settings).
- One differs: H2 Listener at 6 m, desktop. Night builder: 33 by 16.3, yes. Mine: 33 by 15.7, FAIL. The same count of squares; the mean is a hair either side of 16. Its night is held at 40 s, mine at 12 s (STATED in its file; why the mean differs is UNKNOWN).
- Counts that differ widely with the same answer: the Lamplighter. H2 3 m desktop 7,827 by 28.5 against my 85 by 20.7; H1 3 m 758 by 31.8 against my 149 by 39; H1 6 m 1,330 against my 25. Why UNKNOWN (NOT TESTED; its lamp may light more of the picture in its held night).
- Close: H2 Statue 3 m desktop 6 by 13.3 against my 6 by 13.4; 6 m 2 by 13.2 against 2 by 13; H2 Listener 3 m desktop 133 by 15.6 against 127 by 15.4; H1 Statue 3 m 28 by 34.7 against 33 by 31.7; Quest H2 Statue 3 m 6 by 16 against 6 by 16.

## H23 leaned, on the game of build 3ff8be3 (dist 14353d0), desktop, MEASURED

- lean/H23 (18:14:49 to 18:27:05) `PLAY PASS: 2 pass, 0 fail`. Straight, 0 to 0.9 m in steps of 0.05 m, share changed against the step before, in 100: 4.66, 4.59, 4.92, 4.94, 4.78, 5.38, 4.43, 4.55, 3.94, 4.39, 4.14, 4.42, 2.55, 3.38, 2.9, 2.79, 2.86, 3.3. No jump.
- On 8cf1f72 the first six were 6.24, 6.14, 6.56, 5.81, 5.47, 5.59. They are smaller now because of what is seen through the Restrooms' open door at the left edge: a rail in the next room, open before, with a dark board at its end now (by eye, the two pictures side by side; I take it for the Lobby's cloakroom rail and its new end board, which thing it is by the map NOT TESTED). At lean 0 the picture differs from the one on 8cf1f72 in 16,034 of 518,400 pixels by 6 or more; at 0.5 m in 78.
- Turned 60 and 90 degrees at 0.5, 0.55, 0.6, 0.65, 0.7 m: columns of the stalls' own orange face in the view (my side count): right 60: 1, 1, 2, 3, 98; left 60: 0, 1, 1, 1, 98; right 90: 0, 0, 2, 3, 84; left 90: 0, 0, 1, 1, 84. At 0.5, 0.6 and 0.7 m these are the counts and the columns of 8cf1f72. What check-56 said stands unchanged.
- Stand-ins from H23 (18:27:05 to 18:29:56) `PLAY PASS: 4 pass, 0 fail`: Statue 145 by 19.3 (144 by 19.3 on 8cf1f72), Lamplighter 126 by 42.9, Listener 97 by 44 (the same).

## Readings taken

- "Do not try H14 again": the whole runs of the kind hides go with the 22 other spots named; H14's lines stay as they are on 14353d0. If asked for the number: 5 in 100 of the view brighter than 16 of 255, as left or turned half round, counted without the green bars and the words; H14 has 4.02 to 4.07 (desktop) and 2.16 (Quest).
- The queue of every kind (desktop, then Quest) now runs on the game of dd7fb4c. H1, H2, H3, H4, H7, H19, H20, H21 are in the whole hides runs and each has its stand-ins run queued.

## UNKNOWN, NOT TESTED

- Tries two and three of the failing H2 lines (running).
- H2 with the head turned or leaned: NOT TESTED.
- The night builder's after for H1 and H2.

## REQUEST lines

None.

## Next

Next mail by 7:35 PM MT: tries two and three for H2, H22 and H23 on the game of dd7fb4c, the first desktop kinds.
