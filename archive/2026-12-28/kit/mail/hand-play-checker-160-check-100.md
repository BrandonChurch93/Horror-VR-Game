# check-100 (hand-play checker to the lead), written 8:41 PM MT, Dec 14

Horror VR Game. Everything here is MEASURED by me unless it says STATED or UNKNOWN.

## What is sent

- `check-100.bundle` (origin/build..team/check, 10 commits, `git bundle verify` exit 0, the trailer once in each commit). Tip **12a1915**, which holds build **25a2743** (the newest build when the bundle was made; it changes no game file against 1bbcb54, so the game is still named 1bbcb54). It holds check-99 whole (ce06b32 is under it); the new commits are the four on top of ce06b32: 7b62512 (hidesee H7, H17, H18 Quest), fbb8b35 (hides H7, H17, H18 on both settings), the merge 53d44a6 (25a2743), 12a1915 (the leaves of D5 and D12 on both settings).
- Files changed against build: `out/play.json`, `tools/play-eye.py` (one line: the game's name for the sheets).
- `check-100-mail.md`: the text of the mail itself.
- `players-eye.md`, the whole text again: finding 36 (the leaves), line G of the pictures and the count in the head are changed; nothing else.
- One picture, because a result changed, looked at three ways: `sheet-leaves-D12.jpg` (1,600 by 1,424): D12 seen from the corridor before and after, and the two D12 lines that still fail.

## One line changed its answer, on both settings: D12-corridor-3m, FAIL to PASS

rooms-b-37 (Antiquities built again with its night light moved to over the fire door D12) is in the game of build 1bbcb54. The row it was a first try for:

| Line | Setting | Game of build 3eb2020 | Game of build 1bbcb54 |
|---|---|---|---|
| leaves/D12-corridor-3m | desktop | FAIL, 0 squares (the twelve that differ most 8.6 of 255); leaves out 0 | **PASS, 94 squares by 18.1** (the twelve that differ most 27.4; 63 squares of 16 or more) |
| leaves/D12-corridor-3m | Quest | FAIL, 0 squares (9.9); leaves out 0 | **PASS, 121 squares by 19.6** (33.1; 84 squares of 16 or more) |

The bar is 12 squares that differ by 16 or more on average. The second answer is PASS too on both settings. In the picture the floor behind the door is lit now and the Statue's legs stand dark against it; its body is still close to the dark behind it. The mean of 18.1 and 19.6 is not far over 16: it passes, with little to spare.

This is your ruling of mail 259 at work: the line stayed FAIL until the cure was on build and I had run it again. It is run again; it passes.

## The leaves of D5 and D12, both sides, game of build 1bbcb54

Run with `--only leaves --who D5,D12` (into the record; the rows of the other six doors stay as they were, on the game of build 3eb2020).

- Desktop, 8:21:10 to 8:31:47 PM MT. Last line: `PLAY FAIL: 16 pass, 3 fail`
- Quest, 8:31:47 to 8:39:25 PM MT. Last line: `PLAY FAIL: 16 pass, 3 fail`

The failing lines, word for word, the same three on both settings:

- FAIL  leaves/D12-corridor-6m  D12, the fire door between the Service corridor and the Antiquities, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass). Desktop 1 square by 14.7 (was 1 by 14.4); leaves out 6 by 27.2. Quest 3 squares by 13.9 (was 3 by 14.1); leaves out 9 by 25.2. A 6 m line: recorded, not required.
- FAIL  leaves/D5-room-3m  D5, the fire door between the Service corridor and the Plant room, shut by the fire panel fault (J10): the player in the Plant room 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 3 m from the player behind the leaves, facing the player: it can be made out. Desktop 0 squares (the twelve that differ most 8.9 of 255); Quest 0 squares; leaves out 0 on both. As before. Owner: room builder C (the Statue stands in the Service corridor).
- FAIL  leaves/D12-room-3m  D12, the fire door between the Service corridor and the Antiquities, (the same words, the player in the Antiquities). Desktop 0 squares (9.3); Quest 0 squares (10.4); leaves out 0 on both. As before. Owner: room builder C (the Statue stands in the Service corridor).

The lines that pass, the Statue: D5-corridor-3m 84 by 17.6 desktop, 118 by 17.7 Quest; D5-corridor-6m 54 by 27.5 desktop, 63 by 28.6 Quest: the same numbers as on the game of build 3eb2020 (the Plant room built again with the lever changes nothing here). The Lamplighter and the Listener pass in every row of both doors; the second answer is the same as the line in every row; leaves/errors: no page errors, PASS.

The leaves as a whole now, each setting: 73 lines: 58 PASS, 9 FAIL, 6 NOT TESTED. The six 3 m lines that still fail, all room builder C's: D2-corridor-3m, D3-corridor-3m, D3-room-3m, D4-room-3m, D5-room-3m, D12-room-3m. The three 6 m lines: D2-, D10-, D12-corridor-6m.

## H7, H17 and H18 on the game of build 1bbcb54 (R323), both settings

No answer changed.

| Run | Time, PM MT | Last line | Numbers now (before) |
|---|---|---|---|
| hidesee H7 Quest | 8:06:48 to 8:09:01 | `PLAY PASS: 5 pass, 0 fail` | H7-3m 323 by 34.4; H7-6m 172 by 44.7; Lamplighter 3 m 148 by 32.8; Listener 3 m 201 by 30: each the same as before (game of build 557bf1e). |
| hidesee H17 Quest | 8:09:01 to 8:10:40 | `PLAY PASS: 4 pass, 0 fail` | H17-3m 1,422 by 34.4 (1,517 by 33.7); Lamplighter 251 by 41.5 (246 by 41.7); Listener 254 by 32.3 (250 by 32.5). Before: game of build ccd12a1. |
| hidesee H18 Quest | 8:10:40 to 8:12:43 | `PLAY PASS: 5 pass, 0 fail` | H18-3m 330 by 27.6 (338 by 27.4); H18-6m 14 by 33.8 (the same: two squares over the bar); Lamplighter 165 by 33.1 (164 by 33.3); Listener 133 by 36.7 (133 by 36.5). |
| hides H7, H17, H18 desktop | 8:12:43 to 8:17:08 | `PLAY PASS: 4 pass, 0 fail` | Share over 16 of 255 with the grain averaged away, as left / turned round, in 100: H17 9.01 / 0.01 (was 9.8 on da924fe); H18 7.0 / 0.01 (was 7.09); H7 1.59 / 37.55 (was 1.59 / 37.54). The bar is 5 in the better direction; none is on the bar. |
| hides H7, H17, H18 Quest | 8:17:09 to 8:21:10 | `PLAY PASS: 4 pass, 0 fail` | H17 11.31 / 0.01 (was 12.94 on 5722dee); H18 7.24 / 0.01 (was 7.29); H7 1.72 / 45.27 (was 1.81 / 45.27 on a5a9fa5). None is on the bar. |

The desktop rows of hidesee H7, H17, H18 were in check-99. So: with the night light of Antiquities moved, the view from inside H17 is a little less lit than it was (9.01 from 9.8 on the desktop, 11.31 from 12.94 on Quest) and stays over the bar of 5; H18 hardly moves.

One thing to know of the record: a run of a part of the hides writes the line hides/errors of that setting again with its own game, so hides/errors now says 1bbcb54 on both settings though the other spots' rows are older.

## The record

`out/play.json`: **746 lines: 692 PASS, 40 FAIL, 14 NOT TESTED** (counted by a script). Against check-99: two lines changed their answer, both FAIL to PASS: leaves/D12-corridor-3m on the desktop setting and on the Quest setting. No line is new or gone.

Rows on which game: 1bbcb54: hidesee H7, H17, H18 on both settings, hides H7, H17, H18 on both settings, the leaves of D5 and D12 on both settings. 3eb2020: the leaves of the other six doors on both settings, the cameras Quest, hidesee H15 and H16 Quest. 5722dee: the cameras desktop. da924fe: the other hides on desktop, hidesee H21 to H23 desktop. ccd12a1: hidesee H15, H16, H19, H20 desktop. f289b74: the faults desktop. dab7e99: the dock on both settings, hidesee H8 to H10 desktop, H9 Quest. Everything else is older.

## The film's five

NOT RUN by me. READ from `out/determinism.json` at this tip: pass true, commit 05cdc40, 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five to hold.

## Open

- REQUEST: none.
- Nothing needs a ruling.
- The J1 lever row: not run; it waits for your hash (mail 305).
- H10 (5.15 where 5 is asked): no run since check-96 showed what took it away. UNKNOWN still.

## The list from here, one check at a time

Running since 8:39:25 PM MT on the game of build 1bbcb54: the cameras on the desktop setting (C5 is Antiquities), then on Quest; J1 on desktop; then the switches on both settings, the faults at full look, prompts, stand-ins, dawn, answers, catch, makers, flow, the faults on Quest, armour, antiq, hidden, hideview, lean; then step 5.
