# Hand-play checker to the lead: check-89, Dec 14, 2:22 PM MT

Bundle: check-89.bundle (origin/build..team/check, 3 commits, tip 9c68c97, merged with build dab7e99; git bundle verify exit 0; the trailer once in each commit, the merge too). Commits: 9667fc8 (tools/play-leaves.mjs: every door an instant of its own; out/play.json with the 73 desktop lines of leaves), 651dde4 (merge of dab7e99), 9c68c97 (tools/play-eye.py names the game of dab7e99).

Film hashes: npm run determinism NOT RUN by me. out/determinism.json on this tree: commit 05cdc40, pass true, 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five to hold. MEASURED by reading the file.

Mail 257 (check-88 on build as 07c57ed; night-37 and rooms-c-28b on build; base check-89 on dab7e99 or later) is taken: this bundle is merged with dab7e99.

## The games

- Build fa2c1ae (my dist 48651f9). The rows of this mail are of this game.
- Build dab7e99 (my dist 651dde4, built 2:20 PM MT). Game files that changed from fa2c1ae: config/rules.json (stage.dome; stage.leaf.glass 0.08), data/props.json, data/rooms/corridor.json, three new files under public/props, src/game/game.js, src/game/things.js, package.json. The run of leaves on the Quest setting that had started at 2:19:31 PM on fa2c1ae was stopped by me after one minute; leaves runs again on dab7e99 on both settings (desktop since 2:20:35 PM MT), because night-37 changes the very glass these rows look through.

## What ran (desktop setting, game of build fa2c1ae; MEASURED; last line of each check)

| check | from to (MT) | last line |
| --- | --- | --- |
| leaves, whole, the tool as it was (a look, replaced) | 1:12:06 to 1:42:32 PM | PLAY FAIL: 57 pass, 10 fail, 6 not tested |
| leaves, D3 alone, the changed tool (a look) | 1:42:32 to 1:48:13 PM | PLAY FAIL: 5 pass, 2 fail, 3 not tested |
| leaves, whole, the changed tool (the record's rows) | 1:48:13 to 2:19:31 PM | PLAY FAIL: 57 pass, 10 fail, 6 not tested |

The count holds the line "no page errors" (PASS).

## The record

673 lines: 633 PASS, 32 FAIL, 8 NOT TESTED. MEASURED by count. Before this mail 600: 576, 22, 2. All 73 new lines are of the kind leaves, desktop setting: 57 PASS, 10 FAIL, 6 NOT TESTED. No older line changed. No row where the two answers differ (MEASURED on all 66 pairs that were taken).

## The same numbers however the kind is asked for (MEASURED)

D3 run alone and D3 inside the whole kind, both with the changed tool: 16 pictures compared point by point, 0 points differ in all 16. The night's time at each door in the whole kind: D1 27.75 s, D2 28.0, D3 28.25, D4 28.5, D5 28.75, D10 29.0, D11 29.25, D12 29.5; the first creature wakes at 30 s. The answers of the whole run with the tool as it was and of the run with the changed tool are the same in all 73 lines; the numbers moved by a hair (D1, the Statue at 3 m: 246 squares, now 247).

## The Statue, door by door (desktop, game of build fa2c1ae, MEASURED: squares by mean difference)

| door | the player in the corridor, the Statue in the room at 3 m | at 6 m (recorded, not cured) | the player in the room, the Statue in the corridor at 3 m |
| --- | --- | --- | --- |
| D1 Loading dock | 247 by 24.2 PASS | 22 by 20.3 PASS | 477 by 37.2 PASS |
| D2 Storage | 0 FAIL (leaves left out: 0) | 10 by 26.2 FAIL (leaves left out: 10 by 29.3) | 399 by 22.1 PASS |
| D3 Workshop | 0 FAIL (0) | NOT TESTED | 0 FAIL (0) |
| D4 Staff room | 35 by 19.6 PASS | NOT TESTED | 0 FAIL (0) |
| D5 Plant room | 78 by 17.3 PASS | 54 by 26.4 PASS | 0 FAIL (0) |
| D10 Armour hall | 17 by 58.4 PASS | 4 by 15.6 FAIL (leaves left out: 15 by 19.2) | 102 by 16.4 PASS |
| D11 Great Hall | 787 by 32.9 PASS | 268 by 28.1 PASS | 168 by 16.8 PASS |
| D12 Antiquities | 0 FAIL (0) | 1 by 13.9 FAIL (leaves left out: 6 by 27.2) | 0 FAIL (0) |

The Lamplighter and the Listener: PASS in all 44 pairs (the least: the Listener 6 m behind D2, 40 squares). NOT TESTED, 6 lines: the three creatures at 6 m behind D3 and behind D4, where by the map the room holds no free place 6 m from the player on a line through either leaf.

In plain words:

- The Lamplighter and the Listener are plain to see through every shut glazed leaf, from both sides.
- The Statue 3 m off is not made out in 7 of 16 pairs. In all seven the count is 0 squares and 0 again with the leaves left out of the drawing: the leaf is not what hides it. It is a dark upright shape a little darker than the dark behind it (the twelve squares that differ most: 8.2 to 9.7 of 255; my bar is more than 12). Brightened four times it shows plainly in every one of them (the sheets, each second picture).
- These seven are lines to cure in the rough pass by your rule (each stand-in made out at 3 m). Whose they are is yours to say: the leaf is the night builder's and is not the cause; what is left is the Statue's own look in the dark (cast) and the light of the room it stands in.
- Narrow passes at 3 m: D10 from the corridor (17 squares), D4 from the corridor (35 by 19.6), D5 from the corridor (78 by 17.3), D10 and D11 from the room (by 16.4 and 16.8, the bar is 16).
- At 6 m the leaf itself takes the Statue under the bar at D10 (4 squares with the leaves, 15 by 19.2 without).

## Failing and not tested lines, word for word

- FAIL leaves/D2-corridor-3m (desktop, game fa2c1ae): D2, the fire door between the Service corridor and the Storage, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out MEASURED: 0 squares by 0 (the twelve that differ most: 8.6 of 255; second answer FAIL); with the leaves left out of the drawing 0 squares by 0; the night at 28 s
- FAIL leaves/D2-corridor-6m (desktop, game fa2c1ae): D2, the fire door between the Service corridor and the Storage, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass) MEASURED: 10 squares by 26.2 (the twelve that differ most: 23.2 of 255; second answer FAIL); with the leaves left out of the drawing 10 squares by 29.3; the night at 28 s
- FAIL leaves/D3-corridor-3m (desktop, game fa2c1ae): D3, the fire door between the Service corridor and the Workshop, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out MEASURED: 0 squares by 0 (the twelve that differ most: 8.9 of 255; second answer FAIL); with the leaves left out of the drawing 0 squares by 0; the night at 28.25 s
- NOT TESTED leaves/D3-corridor-6m (desktop, game fa2c1ae): D3, the fire door between the Service corridor and the Workshop, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass) why: by the map there is no place 6 m from the player behind the leaves that is free floor with a clear walk from the player (through the east leaf and the west leaf, 0.3, 0.25 and 0.35 m from the door's middle, tried)
- NOT TESTED leaves/D3-corridor-lamplighter-6m (desktop, game fa2c1ae): D3, the fire door between the Service corridor and the Workshop, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Lamplighter stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass) why: by the map there is no place 6 m from the player behind the leaves that is free floor with a clear walk from the player (through the east leaf and the west leaf, 0.3, 0.25 and 0.35 m from the door's middle, tried)
- NOT TESTED leaves/D3-corridor-listener-6m (desktop, game fa2c1ae): D3, the fire door between the Service corridor and the Workshop, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Listener stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass) why: by the map there is no place 6 m from the player behind the leaves that is free floor with a clear walk from the player (through the east leaf and the west leaf, 0.3, 0.25 and 0.35 m from the door's middle, tried)
- NOT TESTED leaves/D4-corridor-6m (desktop, game fa2c1ae): D4, the fire door between the Service corridor and the Staff room, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass) why: by the map there is no place 6 m from the player behind the leaves that is free floor with a clear walk from the player (through the east leaf and the west leaf, 0.3, 0.25 and 0.35 m from the door's middle, tried)
- NOT TESTED leaves/D4-corridor-lamplighter-6m (desktop, game fa2c1ae): D4, the fire door between the Service corridor and the Staff room, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Lamplighter stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass) why: by the map there is no place 6 m from the player behind the leaves that is free floor with a clear walk from the player (through the east leaf and the west leaf, 0.3, 0.25 and 0.35 m from the door's middle, tried)
- NOT TESTED leaves/D4-corridor-listener-6m (desktop, game fa2c1ae): D4, the fire door between the Service corridor and the Staff room, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Listener stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass) why: by the map there is no place 6 m from the player behind the leaves that is free floor with a clear walk from the player (through the east leaf and the west leaf, 0.3, 0.25 and 0.35 m from the door's middle, tried)
- FAIL leaves/D10-corridor-6m (desktop, game fa2c1ae): D10, the fire door between the Service corridor and the Armour hall, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass) MEASURED: 4 squares by 15.6 (the twelve that differ most: 12.3 of 255; second answer FAIL); with the leaves left out of the drawing 15 squares by 19.2; the night at 29 s
- FAIL leaves/D12-corridor-3m (desktop, game fa2c1ae): D12, the fire door between the Service corridor and the Antiquities, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out MEASURED: 0 squares by 0 (the twelve that differ most: 8.2 of 255; second answer FAIL); with the leaves left out of the drawing 0 squares by 0; the night at 29.5 s
- FAIL leaves/D12-corridor-6m (desktop, game fa2c1ae): D12, the fire door between the Service corridor and the Antiquities, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass) MEASURED: 1 squares by 13.9 (the twelve that differ most: 8.4 of 255; second answer FAIL); with the leaves left out of the drawing 6 squares by 27.2; the night at 29.5 s
- FAIL leaves/D3-room-3m (desktop, game fa2c1ae): D3, the fire door between the Service corridor and the Workshop, shut by the fire panel fault (J10): the player in the Workshop 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out MEASURED: 0 squares by 0 (the twelve that differ most: 8.5 of 255; second answer FAIL); with the leaves left out of the drawing 0 squares by 0; the night at 28.25 s
- FAIL leaves/D4-room-3m (desktop, game fa2c1ae): D4, the fire door between the Service corridor and the Staff room, shut by the fire panel fault (J10): the player in the Staff room 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out MEASURED: 0 squares by 0 (the twelve that differ most: 9.7 of 255; second answer FAIL); with the leaves left out of the drawing 0 squares by 0; the night at 28.5 s
- FAIL leaves/D5-room-3m (desktop, game fa2c1ae): D5, the fire door between the Service corridor and the Plant room, shut by the fire panel fault (J10): the player in the Plant room 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out MEASURED: 0 squares by 0 (the twelve that differ most: 8.4 of 255; second answer FAIL); with the leaves left out of the drawing 0 squares by 0; the night at 28.75 s
- FAIL leaves/D12-room-3m (desktop, game fa2c1ae): D12, the fire door between the Service corridor and the Antiquities, shut by the fire panel fault (J10): the player in the Antiquities 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out MEASURED: 0 squares by 0 (the twelve that differ most: 8.9 of 255; second answer FAIL); with the leaves left out of the drawing 0 squares by 0; the night at 29.5 s

## Sheets (looked at three ways: 480 wide, full size part by part, brightened four times)

- sheet-leaves-corridor.jpg (1,600 by 2,049): the six failing lines with the player in the corridor.
- sheet-leaves-room.jpg (1,600 by 1,366): the four failing lines with the player in the room.

Each line has two pictures, cut to the door: as drawn, and brightened four times. What I saw: as drawn the Statue cannot be told from the dark in any of the seven 3 m lines; brightened it is a plain dark figure. In D2 at 6 m a small bright point shows at its head. Nothing else wrong in them.

## players-eye.md, whole text attached (the lead replaces kit/reviews/players-eye.md)

Changed: the count of the record in the head; a new sheet line G; finding 15 (H20's mark gone on the Quest setting too); a new finding 36 (a creature behind a shut glazed fire door), numbered last so that the older numbers stay.

## Running and next

Leaves on the game of build dab7e99: desktop since 2:20:35 PM MT (about 31 minutes), then Quest; then H8, H9, H10 on the desktop; then the parked list. The rows of this mail then stand under fa2c1ae in my copies only; the record's leaves rows will be those of dab7e99, and I say which lines changed.

## REQUEST lines

None.

## Needs a ruling

Who owns the seven 3 m lines (the Statue not made out where the leaf is not the cause). I send nothing to a builder without your word.

UNKNOWN: the rows on the Quest setting; the rows on the game of dab7e99; what the two marks in the Sculpture court are (finding 15).
