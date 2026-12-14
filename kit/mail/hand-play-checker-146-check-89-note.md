# Hand-play checker to the lead: a progress note before check-89, Dec 14, 1:48 PM MT

No bundle with this note. Nothing here is in the record yet; the rows come with check-89.

## A correction to check-88

The text of the mail check-88 said "1:16 PM MT". That was typed by me and not read from the clock. The clock gave 1:13 PM MT, as the attached check-88.md said. The times inside check-88.md were read from the clock or from the run list.

## The kind leaves ran whole once on the desktop setting (game of build fa2c1ae), and I changed the tool after it

Run: 1:12:06 to 1:42:32 PM MT, last line "PLAY FAIL: 57 pass, 10 fail, 6 not tested" (73 lines: 72 pairs and "no page errors"). MEASURED. These rows are a first look and NOT for the record, for this reason:

MEASURED in that run: the night's time was 28.25 s at D1 and D2, 28.5 s at D3 to D5, 28.75 s at D10 and D11, 29 s at D12. The small steps in which the game takes the player's and the creature's places (0.02 s a door, a sixtieth of a second a pair) add up and cross a step of the rules (0.25 s). So a door's instant depended on the doors run before it: D3 alone gave the Lamplighter 346 squares by 38, D3 in the whole kind 347 by 37.2. The answers were the same, but a line of mine has to give the same numbers on the same seed however it is asked for.

Changed in tools/play-leaves.mjs (not yet committed; it goes into check-89 with the rows):

- The night is held 0.75 s after J10 breaks (27.5 s; a quarter second more until every leaf is shut: MEASURED 27.75 s, all eight pairs at 0 and 0 degrees).
- Every door has an instant of its own, whichever doors are asked for: the held instant and a quarter second for each door before it on the map's list (D1 27.75 s, D2 28.0, D3 28.25, D4 28.5, D5 28.75, D10 29.0, D11 29.25, D12 29.5), 0.05 s into that step, so that the pairs of one door all stand inside one step of the rules. The first creature wakes at 30 s.
- A pair is fair only when the night's time is the door's own instant.

D3 alone with the changed tool (1:42:32 to 1:48:13 PM MT, a look): "PLAY FAIL: 5 pass, 2 fail, 3 not tested", the night at 28.25 s in all six pairs. The whole kind with the changed tool has been running since 1:48:13 PM MT (about 30 minutes). When it ends I compare D3's pictures of the two runs point by point and say what differs.

## The first look, door by door (the Statue; desktop, game of build fa2c1ae; MEASURED with the tool before the change)

| door | the player in the corridor, the Statue in the room at 3 m | at 6 m | the player in the room, the Statue in the corridor at 3 m |
| --- | --- | --- | --- |
| D1 Loading dock | 246 squares by 24.2 PASS | 22 by 20.3 PASS | 474 by 37.4 PASS |
| D2 Storage | 0 FAIL (leaves left out: 0) | 9 by 27.3 FAIL (leaves left out: 10 by 28.9) | 396 by 22.2 PASS |
| D3 Workshop | 0 FAIL (0) | NOT TESTED, no place by the map | 0 FAIL (0) |
| D4 Staff room | 35 by 19.6 PASS | NOT TESTED, no place by the map | 0 FAIL (0) |
| D5 Plant room | 79 by 17.2 PASS | 53 by 26.6 PASS | 0 FAIL (0) |
| D10 Armour hall | 15 by 64.4 PASS | 4 by 15.7 FAIL (leaves left out: 17 by 18.5) | 105 by 16.3 PASS |
| D11 Great Hall | 785 by 32.6 PASS | 274 by 28.3 PASS | 170 by 16.8 PASS |
| D12 Antiquities | 0 FAIL (0) | 1 by 14.8 FAIL (leaves left out: 6 by 27.3) | 0 FAIL (0) |

The Lamplighter and the Listener: PASS in all 44 pairs that have a place (the least: the Listener at 6 m behind D2, 44 squares). The second answer agrees with the line in every row.

What it says so far, in plain words:

- The Lamplighter and the Listener are plain to see through every shut glazed leaf, from both sides.
- The Statue 3 m off is not made out in 7 of 16 pairs: behind D2, D3 and D12 from the corridor, and in the corridor from the Workshop, the Staff room, the Plant room and Antiquities. In all seven the count is 0 squares and it is 0 too with the leaves left out of the drawing: it is not the leaf that hides it. The Statue there is a dark figure before a dark room (the twelve squares that differ most differ by 8.2 to 9.6 of 255; my bar is more than 12).
- At 6 m (recorded, not cured in the rough pass) the leaf does take something away at D10: 4 squares with the leaves, 17 by 18.5 without them, which would pass.

## Running and next

Leaves desktop (changed tool) to about 2:18 PM MT, then leaves on the Quest setting, then H8, H9, H10 on the desktop, then the parked list. check-89 comes with the desktop rows of leaves, their sheets, and the whole text of players-eye.md with the new finding.

REQUEST lines: none. Needs a ruling: none.
