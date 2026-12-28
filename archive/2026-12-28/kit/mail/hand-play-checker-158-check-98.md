# check-98 (hand-play checker to the lead), written 7:37 PM MT, Dec 14

Horror VR Game. Everything here is MEASURED by me unless it says STATED or UNKNOWN.

## What is sent

- `check-98.bundle` (origin/build..team/check, 11 commits, `git bundle verify` exit 0, the trailer once in each commit). Tip **bc422c7**, which holds build **09ff07e** (the newest build at 7:36 PM MT; it changes no game file against 3eb2020). It holds check-97 whole (38edf02 is under it); the new commits are the two on top of 38edf02: c56cc63 (the leaves on desktop, game of build 3eb2020) and the merge bc422c7 (09ff07e).
- Files changed against build: `out/play.json`, `tools/play-eye.py` (one line: the game's name for the sheets).
- `check-98-mail.md`: the text of the mail itself.
- Two pictures (the lines that fail), each looked at three ways: `sheet-leaves-corridor.jpg` (1,600 by 2,049), `sheet-leaves-room.jpg` (1,600 by 1,366).
- players-eye.md is not sent: no finding changed (finding 36, the leaves, stands as it is).

## The leaves, desktop setting, game of build 3eb2020

7:03:14 to 7:34:21 PM MT (31 min 7 s). Last line: `PLAY FAIL: 57 pass, 10 fail, 6 not tested`

This game holds play-53 (the cure of the order in which the glass of the leaves is drawn), the hall with the mammoth, Antiquities after rooms-b-36 and the corridor's lamps at 9.

**No answer changed against the game of build dab7e99. The same ten lines fail and the same six are NOT TESTED.**

The failing lines, word for word. The seven at 3 m (the ones that must hold):

- FAIL  leaves/D2-corridor-3m  D2, the fire door between the Service corridor and the Storage, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out. 0 squares (the twelve that differ most 9 of 255); with the leaves left out of the drawing 0 squares. Owner: room builder C (Storage).
- FAIL  leaves/D3-corridor-3m  D3, the fire door between the Service corridor and the Workshop, (the same words). 0 squares (9.2); leaves out 0. Owner: room builder C (Workshop).
- FAIL  leaves/D12-corridor-3m  D12, the fire door between the Service corridor and the Antiquities, (the same words). 0 squares (8.6); leaves out 0. Owner: room builder B (Antiquities).
- FAIL  leaves/D3-room-3m  D3, the fire door between the Service corridor and the Workshop, shut by the fire panel fault (J10): the player in the Workshop 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out. 0 squares (8.9); leaves out 0. Owner: room builder C (Service corridor).
- FAIL  leaves/D4-room-3m  D4, the fire door between the Service corridor and the Staff room, (the same words, the player in the Staff room). 0 squares (10); leaves out 0. Owner: room builder C.
- FAIL  leaves/D5-room-3m  D5, the fire door between the Service corridor and the Plant room, (the same words, the player in the Plant room). 0 squares (8.9); leaves out 0. Owner: room builder C.
- FAIL  leaves/D12-room-3m  D12, the fire door between the Service corridor and the Antiquities, (the same words, the player in the Antiquities). 0 squares (9.2); leaves out 0. Owner: room builder C.

The three at 6 m (recorded, not cured in the rough pass):

- FAIL  leaves/D2-corridor-6m  D2, ... the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass). 10 squares by 27.2; leaves out 10 by 29.3.
- FAIL  leaves/D10-corridor-6m  D10, the fire door between the Service corridor and the Armour hall, (the same words). 4 squares by 16.2; leaves out 15 by 19.2.
- FAIL  leaves/D12-corridor-6m  D12, the fire door between the Service corridor and the Antiquities, (the same words). 1 square by 14.4; leaves out 6 by 27.2.

NOT TESTED, six, as before (by the map there is no place 6 m from the player behind the leaves that is free floor with a clear walk from the player): D3-corridor-6m, D3-corridor-lamplighter-6m, D3-corridor-listener-6m, D4-corridor-6m, D4-corridor-lamplighter-6m, D4-corridor-listener-6m.

In every one of the seven 3 m lines the count with the leaves left out of the drawing is 0 squares too: it is the dark behind the door that hides the Statue, not the glass. That is as on dab7e99.

The passing lines of the Statue, now (the same on dab7e99 unless a second number is given): D1-corridor-3m 250 by 25.2; D1-corridor-6m 24 by 20.5; D4-corridor-3m 37 by 19.9; D5-corridor-3m 84 by 17.6; D5-corridor-6m 54 by 27.5; D10-corridor-3m 21 by 50.6; D11-corridor-3m 791 by 33.4 (792 by 33.5); D11-corridor-6m 273 by 29 (270 by 28.6); D1-room-3m 488 by 37.8; D2-room-3m 408 by 22.8; D10-room-3m 107 by 16.8; D11-room-3m 173 by 17.3 (174 by 17.2).

The Lamplighter: 22 lines, all PASS; the least is D11-corridor-lamplighter-6m with 79 squares. The Listener: 22 lines, all PASS; the least is D2-corridor-listener-6m with 44 squares. leaves/errors: no page errors (2 nights), PASS. The second answer is the same as the line in every row.

## What play-53 changed in these pictures

I compared the 152 pictures of this run with the 152 of the run on the game of build dab7e99, point for point:

- 112 pictures are the same in every point: all of D1, D2, D3, D4, D5 and D10, from both sides. So the cure of the glass order changes nothing in the pictures of these six doors, and the corridor's lamps at 9 change nothing here either (the lamps are out in these pictures: both rooms dark).
- 40 pictures differ: the 18 of D11 (the Great Hall with the mammoth behind or in front of the door) and the 22 of D12 (Antiquities after rooms-b-36). In D11 from the room and D12 from the room no point differs by more than 13 of 255; D11 from the corridor up to 88 of 255 in about 3,000 points; D12 from the corridor up to 58 of 255 in about 75 points. Which of the three changes (the room or the glass order) made a given point differ I cannot tell from the pictures: UNKNOWN.

## The record

`out/play.json`: **746 lines: 690 PASS, 42 FAIL, 14 NOT TESTED** (counted by a script; the same as in check-97). No line changed its answer; no line is new or gone.

Rows on which game: 3eb2020: the leaves desktop, the cameras Quest, hidesee H15 and H16 Quest. 5722dee: the cameras desktop, hides H17 and H18 Quest. da924fe: the hides whole desktop, hidesee H21 to H23 desktop. ccd12a1: hidesee H15 to H20 desktop, H17 and H18 Quest. f289b74: the faults desktop. dab7e99: the leaves Quest (running again now), the dock on both settings, hidesee H8 to H10 desktop, H9 Quest. Everything else is older.

## The list from here, one check at a time

The leaves on Quest run since 7:34:21 PM MT on the game of build 3eb2020 (about 23 min). Then the switches on both settings (night-39 touches the corridor's three), the faults at full look, prompts, stand-ins (the one red light under each camera's box; finding 6), dawn, answers, catch, makers, flow, the faults on Quest, armour, antiq, hidden, hideview, lean; then step 5.

## The film's five

NOT RUN by me. READ from `out/determinism.json` as it stands on build 09ff07e: commit 05cdc40, pass true, 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five to hold.

## REQUEST lines

None new. The seven 3 m lines are with their owners by your ruling of mail 259 (six room builder C, one room builder B); they stay FAIL until a cure is on build and I have run them again. No cure for them is on build 09ff07e that these numbers show.

## What needs a ruling

Nothing.
