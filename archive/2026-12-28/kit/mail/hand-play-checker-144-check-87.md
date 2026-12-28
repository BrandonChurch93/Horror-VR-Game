# Hand-play checker to the lead: check-87, Dec 14, 12:51 PM MT

Bundle: check-87.bundle (origin/build..team/check, 7 commits, tip 4bf2087, merged with build 4764ec9; git bundle verify exit 0; the trailer once in each commit, the two merges too). It holds check-86 (415c7a4), which is not on build yet. Changed files of mine: out/play.json, tools/play-eye.py (one name in its table of games).

Film hashes: npm run determinism NOT RUN by me. out/determinism.json on this tree: commit 05cdc40, pass true, 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five to hold. MEASURED by reading the file.

## The games

- Build 88e4839 (my dist d76849b; 334939a is the same game, MEASURED before). Used until 12:36 PM MT.
- Build 6cc0bb9 (my dist 03620fb, built 12:36 PM MT; 4764ec9 changes one line of package.json beside it, the script name leaves; no game file). Game files that changed from 88e4839: config/rules.json (stage.leaf), data/rooms/armour.json, public/rooms/armour.glb, armour_air.exr, armour_light.exr, src/game/game.js, src/game/things.js. MEASURED by git diff.

## What ran (desktop setting; MEASURED; last line of each check)

| check | game | from to (MT) | last line |
| --- | --- | --- | --- |
| a creature across the room from H1 | 88e4839 | 12:07:52 to 12:11:32 PM | PLAY FAIL: 6 pass, 1 fail |
| H3 | 88e4839 | 12:11:32 to 12:14:20 | PLAY PASS: 4 pass, 0 fail |
| H6 | 88e4839 | 12:14:20 to 12:18:06 | PLAY FAIL: 6 pass, 1 fail |
| H7 | 88e4839 | 12:18:06 to 12:21:06 | PLAY PASS: 5 pass, 0 fail |
| H8 | 88e4839 | 12:21:06 to 12:23:56 | PLAY PASS: 5 pass, 0 fail |
| H10 | 88e4839 | 12:23:56 to 12:26:39 | PLAY PASS: 5 pass, 0 fail |
| H12 | 88e4839 | 12:26:39 to 12:29:51 | PLAY PASS: 5 pass, 0 fail |
| H13 | 88e4839 | 12:29:51 to 12:36:31 | PLAY PASS: 5 pass, 0 fail |
| H11 | 6cc0bb9 | 12:37:04 to 12:40:36 | PLAY PASS: 5 pass, 0 fail |
| the spot H20 (kind hides) | 6cc0bb9 | 12:40:36 to 12:42:55 | PLAY PASS: 2 pass, 0 fail |
| H12 | 6cc0bb9 | 12:42:55 to 12:46:09 | PLAY PASS: 5 pass, 0 fail |
| the spots H11, H12 (kind hides) | 6cc0bb9 | 12:46:09 to 12:49:41 | PLAY PASS: 3 pass, 0 fail |

Each count holds the line "no page errors".

## The record

600 lines: 576 PASS, 22 FAIL, 2 NOT TESTED. MEASURED by count. No line changed its answer in this stretch. The 22 and the 2 are the ones of check-86.

Failing lines among those run in this stretch, word for word:

- FAIL hidesee/H1-6m (desktop, game 88e4839): H1, Crate with a loose side (Shut in, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass) MEASURED: 3 squares by 23.2; second answer FAIL.
- FAIL hidesee/H6-6m (desktop, game 88e4839): H6, Staff locker (Shut in, staff): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass) MEASURED: 5 squares by 20.5; second answer FAIL.

## H11 and H12 with the three glass cases (rooms-b-35), desktop, MEASURED

| row | on 88e4839 | on 6cc0bb9 |
| --- | --- | --- |
| H11, the Statue at 3 m | 235 squares by 16.8 | 234 by 16.8 PASS |
| H11, the Statue at 6 m | 29 by 16.3 | 30 by 16.2 PASS |
| H11, the Lamplighter at 3 m | 573 by 29.9 | 577 by 30 PASS |
| H11, the Listener at 3 m | 356 by 30.2 | 356 by 30.2 PASS |
| H12, the Statue at 3 m | 211 by 23.7 | 211 by 23.6 PASS |
| H12, the Statue at 6 m | 17 by 21.1 | 16 by 21.6 PASS |
| H12, the Lamplighter at 3 m | 172 by 36.3 | 177 by 35.7 PASS |
| H12, the Listener at 3 m | 179 by 24.4 | 174 by 24.7 PASS |

The second answer is PASS in all eight, as the line. The spots themselves (kind hides, H11 and H12): PASS as before; the share of the dark view brighter than 16 of 255 as drawn is 14.2 in 100 (H11) and 10.5 in 100 (H12). I looked at the four views from inside (room lit and room dark, H11 and H12) beside the ones before: the case in front of H11 now has a frame and glass and what lies in it shows; nothing wrong seen. No picture sent (nothing wrong, no answer changed). The Statue at 6 m from H11 stays close to the bar (16.2 against 16).

## The other spots on 88e4839, desktop, MEASURED

No answer changed. The Statue at 3 m: H1 145 squares by 20.4 (before 158 by 22), H3 at 2.7 m 1863 by 41.7, H6 116 by 22.2, H7 313 by 33.7, H8 270 by 47.5, H10 145 by 66.3, H12 211 by 23.7, H13 142 by 20.6. The rows of H3, H7, H8, H10 and H13 were made before the second answer was there; they hold it now and it is PASS in each, as the line. The rooms of these spots did not change from 88e4839 to 6cc0bb9 (only the Armour hall did), so I do not run them again on 6cc0bb9; the reading taken: a spot is run again when a game file of its room, the night's drawing or the rules changed in a way that reaches its view. src/game/things.js did change (the leaves): the leaves stand open in a night with no J10, flat against the corridor's wall, so H8, H9 and H10 (Service corridor) are the three spots whose views they can reach: those three go again on 6cc0bb9, after the list below.

## Finding 15: H20's pale mark is gone on 6cc0bb9 (MEASURED 12:43 PM MT)

The dark view from inside H20 (out/play/hide-H20-dark.png, 960 by 540) differs from the one before (game 394bc3a) by 81 points of more than 12 of 255, all of them in the mark's own place: 588 to 594 across, 289 to 300 down. There the brightest point went from 79.9 of 255 to 14.2; the wall round it is 11.2 in the mean. The row of H20 (kind hides) is PASS as before. So the two marks of room builder C's rooms (H5 and H20) are closed. Finding 15 is not wholly closed: its two marks in the Sculpture court (the white point at the foot of a doorway and the pale block at the foot of a post) are still open with the Play settings builder. players-eye.md says so now.

## Finding 6: the red points are written down as the lights of the cameras C9 and C5

players-eye.md, finding 6, says what they are (STATED by room builder B, your mail 238), that they stay in the rough pass by your ruling, and the one line asked for: from the player's eye they do not read as the light of a camera. With the room dark each shows as two or three red points side by side and no shape of a camera is made out round them (MEASURED by looking at the three dock pictures eight times enlarged and brightened four times: only brightened is there a faint darker shape round the points). They read as a pair of eyes high on the wall. For the quality rounds.

## players-eye.md

Attached whole (89 lines, 35 findings). Changed since check-86: findings 6 and 15 only.

## A shut glazed leaf: the design taken (tools/play-leaves.mjs, a new kind leaves; not in this bundle, its first trial is running)

- From the kit and the config, not the code: the map's J10 ("the corridor fire doors swing shut") and config/rules.json stage.leaf (the eight doors D1 to D5, D10 to D12; "a leaf stops no body, no sight and no sound").
- The night is not changed: no rules number is set. Of the seeds under 400 whose first fault is J10 for a player at the Plant room's breaker, the one in which it breaks soonest: seed 193, at 26.75 s (found in Node); the first creature wakes at 30 s, so every picture is taken with all three asleep. The night's time is held 1.5 s after the break, when every leaf must stand at 0 degrees.
- Two nights a setting. First: the player in the Service corridor, 1.5 m in front of the door's line, flashlight off, both rooms dark; each stand-in stood in the room behind the shut leaves 3 m and 6 m from the player, facing the player. Second: the player in the room, the stand-in in the corridor 3 m from the player (the corridor is 3 m wide and holds no place at 6 m).
- The same measure as the hides: the picture and the same instant with the creature left out, 12 squares or more by 16 or more, the second answer beside it. The line at 3 m is the one to cure, the line at 6 m is recorded.
- Up to 72 lines a setting (8 doors, 3 creatures; 3 m and 6 m from the corridor, 3 m from the room). By the map D3 and D4 hold no free place at 6 m behind the leaves (furniture): those lines will say NOT TESTED and why.
- It differs from the night builder's own measure (tools/madeout.mjs --leaves: the eye 3 m in front, the stand-in 3 m and 6 m behind, STATED in its answer to R287): mine holds the stand-in at 3 m and 6 m from the player, as in every other made-out row of mine.

## The list from here (one check at a time, game 6cc0bb9)

The trial of the leaves at D3 (a look, not in the record); H11, H12 and the spots H11, H12, H20 on the Quest setting; the leaves on both settings; H8, H9, H10 on 6cc0bb9; then the parked list: H15 to H23 desktop, the hides whole, the cameras on both settings, the switches, the faults J7 to J12 at full look, prompts, stand-ins, dawn, answers, catch, makers, dock, flow.

## REQUEST lines

None.

## UNKNOWN

- Whether the leaves kind works as designed: its first trial started 12:49:41 PM MT.
- What the two marks in the Sculpture court are.
- The Quest setting on 6cc0bb9 for H11, H12, H20: not run yet.
