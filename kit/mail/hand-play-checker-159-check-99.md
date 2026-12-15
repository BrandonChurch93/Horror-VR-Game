# check-99 (hand-play checker to the lead), written 8:08 PM MT, Dec 14

Horror VR Game. Everything here is MEASURED by me unless it says STATED or UNKNOWN.

## What is sent

- `check-99.bundle` (origin/build..team/check, 6 commits, `git bundle verify` exit 0, the trailer once in each commit). Tip **ce06b32**, which holds build **1bbcb54** (the newest build when the bundle was made). It holds check-98 whole (bc422c7 is under it); the new commits are the four on top of bc422c7: 0fdb873 (the leaves on Quest, game of build 3eb2020), the merge 7a02dae (1bbcb54), ffcc63a (the name of the new game in tools/play-eye.py, one line), ce06b32 (hidesee H7, H17, H18 desktop on the game of build 1bbcb54).
- Files changed against build: `out/play.json`, `tools/play-eye.py` (one line: the game's name for the sheets).
- `check-99-mail.md`: the text of the mail itself.
- Two pictures (the lines that fail, Quest setting), each looked at three ways (480 wide, full size part by part, brightened four times): `sheet-leaves-corridor-quest.jpg` (1,600 by 2,049), `sheet-leaves-room-quest.jpg` (1,600 by 1,366).
- players-eye.md is not sent: no finding changed (finding 36, the leaves, stands as it is until D12 is run on the new game).

## The leaves, Quest setting, game of build 3eb2020

7:34:21 to 7:56:49 PM MT (22 min 28 s). Last line: `PLAY FAIL: 57 pass, 10 fail, 6 not tested`

**No answer changed against the game of build dab7e99. The same ten lines fail and the same six are NOT TESTED. They are the same ten ids as on the desktop setting (check-98).**

The failing lines, word for word. The seven at 3 m (the ones that must hold):

- FAIL  leaves/D2-corridor-3m  D2, the fire door between the Service corridor and the Storage, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out. 0 squares (the twelve that differ most 9.1 of 255); with the leaves left out of the drawing 0 squares. Owner: room builder C (Storage).
- FAIL  leaves/D3-corridor-3m  D3, the fire door between the Service corridor and the Workshop, (the same words). 0 squares (10.3); leaves out 0. Owner: room builder C (Workshop).
- FAIL  leaves/D12-corridor-3m  D12, the fire door between the Service corridor and the Antiquities, (the same words). 0 squares (9.9); leaves out 0. Owner: room builder B (Antiquities). This is still the game before rooms-b-37.
- FAIL  leaves/D3-room-3m  D3, the fire door between the Service corridor and the Workshop, shut by the fire panel fault (J10): the player in the Workshop 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out. 0 squares (10.3); leaves out 0. Owner: room builder C (Service corridor).
- FAIL  leaves/D4-room-3m  D4, the fire door between the Service corridor and the Staff room, (the same words, the player in the Staff room). 0 squares (11); leaves out 3 squares by 12.2. Owner: room builder C.
- FAIL  leaves/D5-room-3m  D5, the fire door between the Service corridor and the Plant room, (the same words, the player in the Plant room). 0 squares (10.2); leaves out 0. Owner: room builder C.
- FAIL  leaves/D12-room-3m  D12, the fire door between the Service corridor and the Antiquities, (the same words, the player in the Antiquities). 0 squares (10.6); leaves out 0. Owner: room builder C.

The three at 6 m (recorded, not cured in the rough pass):

- FAIL  leaves/D2-corridor-6m  D2, ... the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass). 10 squares by 30.6; leaves out 10 by 33.5.
- FAIL  leaves/D10-corridor-6m  D10, the fire door between the Service corridor and the Armour hall, (the same words). 13 squares by 15.5 (12 squares are there, the 16 on average is not); leaves out 28 by 18.2.
- FAIL  leaves/D12-corridor-6m  D12, the fire door between the Service corridor and the Antiquities, (the same words). 3 squares by 14.1; leaves out 9 by 25.2.

NOT TESTED, six, as before (by the map there is no place 6 m from the player behind the leaves that is free floor with a clear walk from the player): D3-corridor-6m, D3-corridor-lamplighter-6m, D3-corridor-listener-6m, D4-corridor-6m, D4-corridor-lamplighter-6m, D4-corridor-listener-6m.

The passing lines of the Statue, now (the same on dab7e99 unless a second number is given): D1-corridor-3m 255 by 28.7; D1-corridor-6m 27 by 22.1; D4-corridor-3m 54 by 19.5; D5-corridor-3m 118 by 17.7; D5-corridor-6m 63 by 28.6; D10-corridor-3m 92 by 20.1; D11-corridor-3m 672 by 25.8 (683 by 26.7); D11-corridor-6m 201 by 26.2 (203 by 25.6); D1-room-3m 505 by 39.5; D2-room-3m 423 by 24.8; D10-room-3m 141 by 17.7; D11-room-3m 209 by 17.7 (207 by 17.7).

The Lamplighter: 22 lines, all PASS; the least is D11-corridor-lamplighter-6m with 78 squares. The Listener: 22 lines, all PASS; the least is D2-corridor-listener-6m with 54 squares. leaves/errors: no page errors (2 nights), PASS. The second answer is the same as the line in every one of the 73 rows.

The pictures, point for point against the run on the game of build dab7e99 (152 against 152): 112 are the same in every point (all of D1, D2, D3, D4, D5 and D10, from both sides); 40 differ: the 18 of D11 and the 22 of D12. That is the same split as on the desktop setting. D11 from the corridor: up to 91 of 255, at most 3,343 points of one picture over 13; D11 from the room: up to 13; D12 from the corridor: up to 60 of 255, at most 75 points of one picture over 13; D12 from the room: up to 1 of 255. Which change (the room or the order of the glass) made a given point differ: UNKNOWN.

## The new build 1bbcb54: built again, and the first rows on it

- 7:50 PM MT I saw build 1bbcb54 with game files changed (play-54, play-55, rooms-c-28e, rooms-b-37; 15 files under data/, public/ and src/). The leaves on Quest were left to finish on the old game; nothing was started after them.
- 7:57 PM MT: merged (7a02dae) and built. The game of build 1bbcb54 is the one every row below ran on. The queue started again at 7:58:28 PM MT.
- The reading I took of the order: the rows of the two rooms that were built again (Antiquities, Plant room) first, in the list's order: hidesee H7, H17, H18 (desktop, then Quest); hides H7, H17, H18 (desktop, then Quest); the leaves of D5 and D12, both sides, both settings, into the record (this is where rooms-b-37's first try for D12-corridor-3m is measured); then the whole cameras on both settings (C5 is Antiquities; the cameras cannot be run one at a time, so the two doors come before them); the fault J1 on desktop; then the list as it stood (the switches and on). play-54 touches the drawing of every rough room: the whole list comes round on it in its order.

Rows so far on the game of build 1bbcb54, desktop setting. No answer changed.

| Run | Time, PM MT | Last line | Numbers now (before) |
|---|---|---|---|
| hidesee H7 (Plant room) | 7:58:28 to 8:01:23 | `PLAY PASS: 5 pass, 0 fail` | H7-3m 313 by 33.8 (313 by 33.7); H7-6m 162 by 44.1 (the same); Lamplighter 3 m 107 by 40.3 (the same); Listener 3 m 136 by 35.2 (the same). Before was the game of build 88e4839. |
| hidesee H17 (Antiquities) | 8:01:23 to 8:03:38 | `PLAY PASS: 4 pass, 0 fail` | H17-3m 982 by 33.3 (1,034 by 32.6); Lamplighter 3 m 182 by 47.5 (183 by 46.9); Listener 3 m 169 by 32.7 (169 by 32.6). Before was the game of build ccd12a1. |
| hidesee H18 (Antiquities) | 8:03:38 to 8:06:48 | `PLAY PASS: 5 pass, 0 fail` | H18-3m 312 by 26.2 (336 by 26.3); H18-6m 14 by 33.7 (the same: two squares over the bar); Lamplighter 3 m 144 by 36 (143 by 36.2); Listener 3 m 125 by 35 (125 by 34.8). Before was the game of build ccd12a1. |

## The record

`out/play.json`: **746 lines: 690 PASS, 42 FAIL, 14 NOT TESTED** (counted by a script; the same as in check-98). No line changed its answer; no line is new or gone.

Rows on which game: 1bbcb54: hidesee H7, H17, H18 desktop. 3eb2020: the leaves on both settings, the cameras Quest, hidesee H15 and H16 Quest. 5722dee: the cameras desktop, hides H17 and H18 Quest. da924fe: the hides whole desktop, hidesee H21 to H23 desktop. ccd12a1: hidesee H15, H16, H19, H20 desktop, H17 and H18 Quest. f289b74: the faults desktop. dab7e99: the dock on both settings, hidesee H8 to H10 desktop, H9 Quest. Everything else is older.

## The film's five

NOT RUN by me. READ from `out/determinism.json` at this tip: pass true, commit 05cdc40, 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five to hold.

## Open

- REQUEST: none.
- Nothing needs a ruling.
- The row of the breaker lever of J1 (1 m, fault on, flashlight off, by the red tell-tale alone): not run; it waits for your mail, as you said. rooms-c-28e (the lever) is in this game; whether the night reads it yet is UNKNOWN to me.
- H10 (5.15 where 5 is asked): no run since check-96 showed what took it away. UNKNOWN still.

## The list from here, one check at a time

Running since 8:06:48 PM MT: hidesee H7 on Quest; then H17, H18 on Quest; hides H7, H17, H18 on both settings; the leaves of D5 and D12 on both settings; the cameras on both; J1 on desktop; then the switches on both settings, the faults at full look, prompts, stand-ins, dawn, answers, catch, makers, flow, the faults on Quest, armour, antiq, hidden, hideview, lean; then step 5.
