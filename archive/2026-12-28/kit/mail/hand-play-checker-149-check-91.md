# check-91: the leaves on both settings, game of build dab7e99 (hand-play checker, Dec 14, 3:15 PM MT)

Answer to the lead's mail 259 (lead-193), second half: the Quest rows, and the one list for the two room builders.

## What is sent

- Bundle `check-91.bundle`: `origin/build..team/check`, 3 commits, tip 6a7be7b, merged with build 2e4bb69 (verify: exit 0, MEASURED): ae4ceae (record, desktop rows, sent in check-90), 7583cfc (record, Quest rows), 6a7be7b (merge of build 2e4bb69). Trailer once in each (MEASURED). No tool changed.
- Build 2e4bb69 changes no file of the game against dab7e99 (`git diff --stat` over src, data, config, public, index.html, vite.config.js, package.json: empty, MEASURED); the built game 651dde4 is the game of both. The rows name it "game of build dab7e99".
- Four sheets, two a setting, all of lines that FAIL: `sheet-leaves-corridor.jpg`, `sheet-leaves-room.jpg` (desktop, as in check-90), `sheet-leaves-corridor-quest.jpg` (1,600 by 2,049), `sheet-leaves-room-quest.jpg` (1,600 by 1,366). Quality 88, looked at three ways (480 wide, part by part, brightened four times).
- Film hashes: `npm run determinism` NOT RUN by me. `out/determinism.json` on the tree of 2e4bb69: commit 05cdc40, pass true, the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (READ, not measured by me).

## Last lines

- Desktop, 2:20:35 to 2:52:03 PM MT (31 min 28 s): `PLAY FAIL: 57 pass, 10 fail, 6 not tested`.
- Quest, 2:52:03 to 3:14:44 PM MT (22 min 41 s): `PLAY FAIL: 57 pass, 10 fail, 6 not tested`.

The same ten lines fail on both settings; no answer differs between the settings (73 lines compared, MEASURED). No row where the two answers differ.

## The Statue, both settings, game of build dab7e99, seed 193 (all MEASURED)

Squares of 4 pixels that differ by more than 12 of 255 from the same instant with the creature left out, by their mean difference; the bar is 12 squares by 16 or more. "s12" = the twelve squares that differ most, of 255. "out" = the same pair with the leaves left out of the drawing.

### 3 m, the player in the Service corridor, the Statue in the room

| Door (room the Statue stands in) | Desktop | Quest | Owner of a FAIL |
|---|---|---|---|
| D1 (Loading dock) | PASS 250 by 25.2 | PASS 255 by 28.7 | |
| D2 (Storage) | FAIL 0, s12 9, out 0 | FAIL 0, s12 9.1, out 0 | room builder C |
| D3 (Workshop) | FAIL 0, s12 9.2, out 0 | FAIL 0, s12 10.3, out 0 | room builder C |
| D4 (Staff room) | PASS 37 by 19.9 | PASS 54 by 19.5 | |
| D5 (Plant room) | PASS 84 by 17.6 | PASS 118 by 17.7 | |
| D10 (Armour hall) | PASS 21 by 50.6 | PASS 92 by 20.1 | |
| D11 (Great Hall) | PASS 792 by 33.5 | PASS 683 by 26.7 | |
| D12 (Antiquities) | FAIL 0, s12 8.6, out 0 | FAIL 0, s12 9.9, out 0 | room builder B |

### 3 m, the player in the room, the Statue in the Service corridor

| Door (room the player stands in) | Desktop | Quest | Owner of a FAIL |
|---|---|---|---|
| D1 (Loading dock) | PASS 488 by 37.8 | PASS 505 by 39.5 | |
| D2 (Storage) | PASS 408 by 22.8 | PASS 423 by 24.8 | |
| D3 (Workshop) | FAIL 0, s12 8.9, out 0 | FAIL 0, s12 10.3, out 0 | room builder C |
| D4 (Staff room) | FAIL 0, s12 10, out 0 | FAIL 0, s12 11, out 3 by 12.2 | room builder C |
| D5 (Plant room) | FAIL 0, s12 8.9, out 0 | FAIL 0, s12 10.2, out 0 | room builder C |
| D10 (Armour hall) | PASS 107 by 16.8 | PASS 141 by 17.7 | |
| D11 (Great Hall) | PASS 174 by 17.2 | PASS 207 by 17.7 | |
| D12 (Antiquities) | FAIL 0, s12 9.2, out 0 | FAIL 0, s12 10.6, out 0 | room builder C |

### 6 m, the player in the Service corridor (recorded, not cured in the rough pass)

| Door | Desktop | Quest |
|---|---|---|
| D1 | PASS 24 by 20.5 | PASS 27 by 22.1 |
| D2 | FAIL 10 by 27.2 (out 10 by 29.3) | FAIL 10 by 30.6 (out 10 by 33.5) |
| D3 | NOT TESTED (no place by the map) | NOT TESTED |
| D4 | NOT TESTED (no place by the map) | NOT TESTED |
| D5 | PASS 54 by 27.5 | PASS 63 by 28.6 |
| D10 | FAIL 4 by 16.2 (out 15 by 19.2) | FAIL 13 by 15.5 (out 28 by 18.2) |
| D11 | PASS 270 by 28.6 | PASS 203 by 25.6 |
| D12 | FAIL 1 by 14.4 (out 6 by 27.2) | FAIL 3 by 14.1 (out 9 by 25.2) |

The Lamplighter: PASS in all 22 pairs on each setting (least: 78 squares desktop, 79 Quest, 6 m behind D11). The Listener: PASS in all 22 pairs on each setting (least: 44 squares desktop, 54 Quest, 6 m behind D2). The line `errors`: PASS on both.

## The failing lines, word for word (out/play.json, kind leaves, commit 651dde4; each id fails on the settings desktop and quest)

- Room builder C (six ids, twelve lines): `D2-corridor-3m`, `D3-corridor-3m`, `D3-room-3m`, `D4-room-3m`, `D5-room-3m`, `D12-room-3m`.
- Room builder B (one id, two lines): `D12-corridor-3m`.
- 6 m, recorded (three ids, six lines): `D2-corridor-6m`, `D10-corridor-6m`, `D12-corridor-6m`.
- NOT TESTED (six ids, twelve lines): `D3-corridor-6m`, `D3-corridor-lamplighter-6m`, `D3-corridor-listener-6m`, `D4-corridor-6m`, `D4-corridor-lamplighter-6m`, `D4-corridor-listener-6m`.

Slow machine or real fault: real. A line is a count on two pictures of one held instant and has no wait to lengthen; the 3 m lines gave 0 squares in every run (fa2c1ae twice, dab7e99 on both settings), and D3 run alone gave the same pictures as D3 in the whole kind (16 pictures, 0 points differ, MEASURED on fa2c1ae).

## The one command for a room builder

`node tools/play.mjs --only leaves --who D3 --to out/leaves-D3.json` (desktop); `node tools/play.mjs --only leaves --who D3 --tier quest --to out/leaves-D3-quest.json` (Quest).

- Another door: its code after `--who` (D1, D2, D3, D4, D5, D10, D11, D12; several with commas).
- It builds the game of the tree it stands in first (`npm run build`); `--nobuild` takes the built game as it is.
- `--to` writes the lines to that file and keeps them out of `out/play.json`. It prints one line a pair with the count, and at the end `PLAY PASS` or `PLAY FAIL: n pass, n fail, n not tested`. Pictures: `out/play/leaves-D3-...png`.
- It runs BOTH sides of the door (two nights) and all three creatures; there is no option for one side alone today. The lines are named by side: `D3-corridor-3m` (the Statue in the room), `D3-room-3m` (the Statue in the corridor).
- Time for one door: 5 min 41 s, D3, desktop (MEASURED, 1:42:32 to 1:48:13 PM MT, with `--nobuild`, on my machine: software drawing). On Quest NOT MEASURED for one door; the whole kind took 22 min 41 s on Quest against 31 min 28 s on the desktop.
- Which door for which line: Storage D2, Workshop D3, Staff room D4, Plant room D5, Antiquities D12.
- Next from me, unless you rule otherwise: an option `--side corridor|room` (one night instead of two; only with `--to`), proved to give the same pictures as the whole kind before it is sent.

## Point 5 (as in check-90)

- Finding 36 (new): in the dark, with the fire doors shut by the fire panel fault, the Statue standing 3 m behind the glass of a shut fire door cannot be made out, on both settings; the place is Storage (D2) and the Workshop (D3) seen from the Service corridor, the Service corridor seen from the Workshop (D3), the Staff room (D4), the Plant room (D5) and Antiquities (D12), all room builder C, and Antiquities (D12) seen from the Service corridor, room builder B; the same with the leaves left out, so the dark hides it and not the leaf.
- Finding 15 (changed): the small pale mark seen from the hiding spot H20 in the Paintings gallery (room builder B's room) is gone on the Quest setting too, as on the desktop; it was the night's plain box for the table of clay pots N23 in Antiquities seen through the arch (STATED by room builder C); that part is closed. Still open: the white point and the pale block in the Sculpture court, for the Play settings builder.

## Record

`out/play.json`: 746 lines: 690 PASS, 42 FAIL, 14 NOT TESTED (MEASURED). FAIL: the Statue at 6 m from H1, H2, H4, H5, H6, H14, H18, H19, H21, H22 on both settings (20); the Listener at 6 m from H22 on both settings (2); the leaves, 10 a setting (20). NOT TESTED: answers throw-not-taken on both settings (2); the leaves, 6 a setting (12). Lines of mine that changed after a merge: none.

## Still to come

- players-eye.md, the whole text, with finding 36 carrying the numbers of dab7e99 and of Quest: in my next mail (the text sent with check-89 still says "not yet run on the Quest setting").
- Running now: H8 on the desktop (from 3:14:44 PM MT), then H9, H10; then the parked list on the game of dab7e99.

UNKNOWN: nothing in these rows.

REQUEST: none.
