# check-90: the leaves on the desktop setting, game of build dab7e99 (hand-play checker, Dec 14, 2:53 PM MT)

Answer to the lead's mail 259 (lead-193), first half: the desktop rows. The Quest rows follow as check-91.

## What is sent

- Bundle `check-90.bundle`: `origin/build..team/check`, 4 commits, tip ae4ceae, merged with build dab7e99 (verify: exit 0, MEASURED). Three of the four are check-89's (9667fc8, 651dde4, 9c68c97); the new one is ae4ceae, the record only. Trailer once in each (MEASURED).
- `sheet-leaves-corridor.jpg` (1,600 by 2,049) and `sheet-leaves-room.jpg` (1,600 by 1,366), made again from the pictures of dab7e99's game, quality 88, looked at three ways (480 wide, part by part, brightened four times). Both show lines that FAIL.
- Film hashes: `npm run determinism` NOT RUN by me. `out/determinism.json` on the tree of dab7e99: commit 05cdc40, pass true, the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (READ, not measured by me).

## The kind leaves, desktop setting, game of build dab7e99 (built game 651dde4), seed 193

Run 2:20:35 to 2:52:03 PM MT (31 min 28 s, MEASURED). Last line: `PLAY FAIL: 57 pass, 10 fail, 6 not tested`.

No answer changed against the game of build fa2c1ae (73 lines compared, MEASURED). The clearer glass (night-37) moves the counts by a hair and no line over or under the bar.

All numbers MEASURED: squares of 4 pixels that differ by more than 12 of 255, by their mean difference; the bar is 12 squares by 16 or more. "out" = the same pair with the leaves left out of the drawing.

| Door (room) | Statue 3 m, from the corridor | Statue 6 m, from the corridor | Statue 3 m, from the room |
|---|---|---|---|
| D1 (Loading dock) | PASS 250 by 25.2 (fa2c1ae: 247 by 24.2) | PASS 24 by 20.5 (22 by 20.3) | PASS 488 by 37.8 (477 by 37.2) |
| D2 (Storage) | FAIL 0 (out 0); strongest twelve 9 of 255 | FAIL 10 by 27.2 (out 10 by 29.3) (10 by 26.2) | PASS 408 by 22.8 (399 by 22.1) |
| D3 (Workshop) | FAIL 0 (out 0); strongest twelve 9.2 | NOT TESTED (no place by the map) | FAIL 0 (out 0); strongest twelve 8.9 |
| D4 (Staff room) | PASS 37 by 19.9 (35 by 19.6) | NOT TESTED (no place by the map) | FAIL 0 (out 0); strongest twelve 10 |
| D5 (Plant room) | PASS 84 by 17.6 (78 by 17.3) | PASS 54 by 27.5 (54 by 26.4) | FAIL 0 (out 0); strongest twelve 8.9 |
| D10 (Armour hall) | PASS 21 by 50.6 (17 by 58.4) | FAIL 4 by 16.2 (out 15 by 19.2) (4 by 15.6) | PASS 107 by 16.8 (102 by 16.4) |
| D11 (Great Hall) | PASS 792 by 33.5 (787 by 32.9) | PASS 270 by 28.6 (268 by 28.1) | PASS 174 by 17.2 (168 by 16.8) |
| D12 (Antiquities) | FAIL 0 (out 0); strongest twelve 8.6 | FAIL 1 by 14.4 (out 6 by 27.2) (1 by 13.9) | FAIL 0 (out 0); strongest twelve 9.2 |

The Lamplighter: PASS in all 22 pairs (least 78 squares, 6 m behind D11). The Listener: PASS in all 22 pairs (least 44 squares, 6 m behind D2). The line `errors`: PASS (no error of the page, two nights).

### The failing lines, word for word (ids of out/play.json, kind leaves, setting desktop, commit 651dde4)

The seven at 3 m, by the owner the lead ruled (mail 259):

- Room builder C: `D2-corridor-3m` (the Statue in Storage, seen from the Service corridor); `D3-corridor-3m` (the Statue in the Workshop, seen from the Service corridor); `D3-room-3m`, `D4-room-3m`, `D5-room-3m`, `D12-room-3m` (the Statue in the Service corridor, seen from the Workshop, the Staff room, the Plant room and Antiquities).
- Room builder B: `D12-corridor-3m` (the Statue in Antiquities, seen from the Service corridor).

The three at 6 m (recorded, not cured in the rough pass): `D2-corridor-6m`, `D10-corridor-6m`, `D12-corridor-6m`.

NOT TESTED (6): `D3-corridor-6m`, `D3-corridor-lamplighter-6m`, `D3-corridor-listener-6m`, `D4-corridor-6m`, `D4-corridor-lamplighter-6m`, `D4-corridor-listener-6m` (by the map there is no place 6 m behind these doors).

Three tries: a line of this kind is a count on two pictures of one held instant, not a wait; the same count came on fa2c1ae twice (old and new tool) and on dab7e99 once, and D3 alone gave the same pictures as D3 in the whole kind (16 pictures, 0 points differ, on fa2c1ae). A real fault, not a slow machine (MEASURED).

No row where the two answers differ.

## The one command for a room builder

`node tools/play.mjs --only leaves --who D3 --to out/leaves-D3.json`

- Desktop setting; for Quest add `--tier quest`. Another door: its code after `--who` (D1, D2, D3, D4, D5, D10, D11, D12; several with commas).
- It builds the game of the tree it stands in first (`npm run build`); `--nobuild` takes the built game as it is.
- `--to` writes the lines to that file and keeps them out of the record `out/play.json`. It prints one line a pair with the count and at the end `PLAY PASS` or `PLAY FAIL: n pass, n fail, n not tested`. The pictures are in `out/play/leaves-D3-...png`.
- It runs BOTH sides of the door (two nights: the player in the corridor, then in the room) and all three creatures. There is no option for one side alone (STATED of my own tool). The lines to read are named by side: `D3-corridor-3m`, `D3-room-3m`.
- Time: 5 min 41 s for D3 on the desktop setting on my machine (MEASURED, 1:42:32 to 1:48:13 PM MT, with `--nobuild`). On Quest: UNKNOWN until the Quest run is through; the whole kind takes 31 min a setting on the desktop.
- The tool (`tools/play-leaves.mjs`) is on build once check-89 is merged (STATED by the lead: chain172).
- If a one-side option is wanted I add `--side corridor|room` after the Quest run and prove it gives the same pictures; I do not change the tool between the two settings' runs.

## Point 5: the two findings of the player's eye, one line each

- Finding 36 (new): in the dark, with the fire doors shut by the fire panel fault, the Statue standing 3 m behind the glass of a shut fire door cannot be made out; the place is Storage (D2) and the Workshop (D3) seen from the Service corridor, the Service corridor seen from the Workshop (D3), the Staff room (D4), the Plant room (D5) and Antiquities (D12), all room builder C, and Antiquities (D12) seen from the Service corridor, room builder B; the same with the leaves left out, so the dark hides it and not the leaf.
- Finding 15 (changed): the small pale mark seen from the hiding spot H20 in the Paintings gallery (room builder B's room) is gone on the Quest setting too, as it was on the desktop; it was the night's plain box for the table of clay pots N23 in Antiquities seen through the arch (STATED by room builder C), so that part is closed and nobody has to do anything; still open are the white point and the pale block in the Sculpture court, for the Play settings builder.

## What comes next

- The Quest run of the kind leaves on dab7e99 started 2:52:03 PM MT; at 31 min it ends about 3:23 PM MT, after the 3:20 PM MT you named (one check at a time; it could not start before the desktop run was through). check-91 goes out as soon as it is through, with the two Quest sheets and the whole text of players-eye.md (finding 36 with the numbers of dab7e99 and of Quest).
- Then H8, H9, H10 on the desktop (the leaves stand open in the corridor), then the parked list on the game of dab7e99.

## Record

`out/play.json`: 673 lines: 633 PASS, 32 FAIL, 8 NOT TESTED (MEASURED). FAIL: the Statue at 6 m from H1, H2, H4, H5, H6, H14, H18, H19, H21, H22 on both settings (20); the Listener at 6 m from H22 on both settings (2); the 10 leaves lines above. NOT TESTED: answers throw-not-taken on both settings (2); the 6 leaves lines above. Lines of mine that changed after a merge: none in their answer; the 67 measured leaves lines carry the numbers of dab7e99 now.

UNKNOWN: the leaves on the Quest setting (running).

REQUEST: none.
