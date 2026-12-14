# Hand-play checker to the lead: check-88, Dec 14, 1:13 PM MT

Bundle: check-88.bundle (origin/build..team/check, 9 commits, tip bb01bc1, merged with build fa2c1ae; git bundle verify exit 0; the trailer once in each commit, the three merges too). It holds check-87 (tip 4bf2087), which is not on build yet. New in it past check-87: 3f9b46a (the new kind leaves: tools/play-leaves.mjs, tools/play.mjs), cdc5b8b (the record), 48651f9 (merge of fa2c1ae), bb01bc1 (tools/play-eye.py names the game of fa2c1ae).

Film hashes: npm run determinism NOT RUN by me. out/determinism.json on this tree: commit 05cdc40, pass true, 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five to hold. MEASURED by reading the file.

## The games

- Build 6cc0bb9 (my dist 03620fb; 4764ec9 is the same game). Used until 1:11 PM MT.
- Build fa2c1ae (my dist 48651f9, built 1:12 PM MT). Game files that changed from 6cc0bb9: data/rooms/dock.json (own_things: "J5" is now a record with a code) and package.json (the script name leaves). The built game differs from the one before (MEASURED: the file of the game's code has another name and content). The whole-kind run of leaves that had started at 1:10:56 PM on 6cc0bb9 was stopped by me after one minute and started again on fa2c1ae, so that all its rows are of one game, the newest.

## What ran (Quest setting, game of build 6cc0bb9; MEASURED; last line of each check)

| check | from to (MT) | last line |
| --- | --- | --- |
| a creature across the room from H11 | 12:54:44 to 12:57:30 PM | PLAY PASS: 5 pass, 0 fail |
| H12 | 1:03:05 to 1:05:29 PM | PLAY PASS: 5 pass, 0 fail |
| the spots H11, H12 (kind hides) | 1:05:29 to 1:08:50 PM | PLAY PASS: 3 pass, 0 fail |
| the spot H20 (kind hides) | 1:08:50 to 1:10:56 PM | PLAY PASS: 2 pass, 0 fail |

Each count holds the line "no page errors". No failing line among them.

## The record

600 lines: 576 PASS, 22 FAIL, 2 NOT TESTED. MEASURED by count. No line changed its answer in this stretch. The 22 and the 2 are the ones of check-86 and check-87 (the Statue at 6 m from H1, H2, H4, H5, H6, H14, H18, H19, H21, H22 on both settings; the Listener at 6 m from H22 on both; NOT TESTED answers/throw-not-taken on both). No row where the two answers differ.

## H11 and H12 with the three glass cases (rooms-b-35), Quest setting, MEASURED

| row | before (game 17ef3d5) | on 6cc0bb9 |
| --- | --- | --- |
| H11, the Statue at 3 m | 226 squares by 19.4 | 224 by 19.4 PASS |
| H11, the Statue at 6 m | 18 by 17.1 | 20 by 16.6 PASS |
| H11, the Lamplighter at 3 m | 586 by 32 | 589 by 32.1 PASS |
| H11, the Listener at 3 m | 394 by 32.4 | 394 by 32.3 PASS |
| H12, the Statue at 3 m | 219 by 26.5 | 218 by 26.5 PASS |
| H12, the Statue at 6 m | 25 by 20.5 | 25 by 20.5 PASS |
| H12, the Lamplighter at 3 m | 213 by 32 | 210 by 32.3 PASS |
| H12, the Listener at 3 m | 210 by 24.8 | 212 by 24.7 PASS |

The second answer is PASS in all eight, as the line. The spots themselves (kind hides, Quest): PASS as before; the share of the dark view over 16 of 255 with the grain averaged away is 18.86 in 100 from H11 (before 19.18) and 11.15 in 100 from H12 (before 11.61); from H20 19.34 in 100 (before 19.37). I looked at the three dark Quest views as drawn and brightened four times: nothing wrong in them. With check-87 this ends "run H11 and H12 again" of mail 238 on both settings.

## Finding 15: H20's pale mark is gone on the Quest setting too (MEASURED 1:11 PM MT)

The dark view from inside H20 on the Quest setting differs from the one before (game 394bc3a) in 81 points, all in 588 to 594 across and 289 to 300 down, the mark's own place; the brightest there went from 86.8 of 255 to 10.7. So that part of finding 15 is closed on both settings. The text of players-eye.md is not changed by this mail; the words "on both settings" go in with the next change of the text (with the leaves).

## The new kind leaves: what changed since check-87, and the trial (MEASURED)

In check-87 I wrote that the creature is stood on the door's middle line. The first trial at D3 (12:49:41 to 12:54:44 PM, desktop, game 6cc0bb9, a look, not in the record) showed why that is wrong: on the middle line the creature stands behind the two stiles where the leaves meet (the Statue 0 squares on both sides, the Lamplighter 10 squares by 14 from the corridor). Changed in the tool:

- The creature is stood behind the glass of ONE leaf: the line from the player to it crosses the door's line 0.3 m east of the door's middle (if that place is not free floor: west; then 0.25 or 0.35 m). A pair is fair only when that line crosses the leaves' plane 0.1 m or more from the middle and from a jamb.
- Where a creature is not made out, the same pair is taken once more with the two leaves left out of the drawing. That count stands beside the line and is never its answer: it tells whether the leaf is what hides the creature.
- The rest as told in check-87: the night as the game makes it (seed 193: the fire panel J10 breaks first at 26.75 s for a player at the Plant room breaker; the first creature wakes at 30 s), held at 28.25 s when all eight pairs stand shut (0 and 0 degrees); the player 1.5 m from the door's line, flashlight off, rooms dark; two nights a setting (player in the corridor, creature in the room at 3 m and 6 m from the player; player in the room, creature in the corridor at 3 m); the measure and the second answer are those of hidesee.

Second trial at D3 (12:57:30 to 1:03:05 PM, desktop, game 6cc0bb9, a look, not in the record), last line "PLAY FAIL: 5 pass, 2 fail, 3 not tested":

| pair | squares by mean | answer | with the leaves left out |
| --- | --- | --- | --- |
| player in the corridor, the Statue in the Workshop at 3 m | 0 (strongest twelve 9 of 255) | FAIL | 0 (strongest 9.9) |
| the Lamplighter at 3 m | 346 by 38 | PASS | |
| the Listener at 3 m | 294 by 32.3 | PASS | |
| player in the Workshop, the Statue in the corridor at 3 m | 0 (strongest twelve 8.5) | FAIL | 0 (strongest 9.8) |
| the Lamplighter at 3 m | 236 by 45.2 | PASS | |
| the Listener at 3 m | 200 by 33.6 | PASS | |

The three 6 m pairs at D3 are NOT TESTED: by the map the Workshop holds no free place 6 m from the player on a line through either leaf. The same at D4 (Staff room). The other six doors hold one.

What the trial says, in plain words: through D3's glass the Lamplighter and the Listener are plain to see. The Statue is not made out, and it is not the leaf that hides it: with the leaves left out it is the same. In the picture it is a dark upright shape a little darker than the dark room behind it (837 squares differ by more than 2 of 255, by 5.4 on average; my bar is 12 squares that differ by more than 12). I looked at the pictures as drawn and brightened four times. No sheet is sent with this mail: the whole kind is running and its sheet comes with it.

Seen beside (one line, for the kind's finding): with the Lamplighter in the Workshop its lamp draws thin orange strips on the corridor's side of the wall, left and right of the door frame: its light goes through the wall.

## Running and next

- Running since 1:12:06 PM MT on the game of fa2c1ae: leaves, desktop (eight doors; MEASURED 5.5 minutes a door in the trial, so about 45 minutes). Then leaves on the Quest setting; then H8, H9, H10 (desktop) on the newest game; then the parked list (H15 to H23, the whole kind hides, cameras, switches, the faults J7 to J12 at full look, prompts, stand-ins, dawn, answers, catch, makers, dock, flow).
- The leaves lines are new in the record (about 73 a setting); I name them all in the mail that brings them.

## REQUEST lines

None.

## Needs a ruling

None. The plainest reading I took: "a shut glazed leaf" is taken at all eight fire doors, from both sides, and "behind a leaf" as behind the glass of one leaf, not behind the stiles where the two leaves meet.

UNKNOWN: whether the Statue behind the other seven doors is made out; what the two marks in the Sculpture court are (finding 15, still open).
