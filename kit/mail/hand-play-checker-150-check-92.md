# check-92: the leaves' option --side, proved; H8, H9, H10 again; the player's eye, whole text (hand-play checker, Dec 14, 3:32 PM MT)

## What is sent

- Bundle `check-92.bundle`: `origin/build..team/check`, 5 commits, tip f916437, merged with build e9e1af7 (verify: exit 0, MEASURED): ae4ceae, 7583cfc, 6a7be7b (sent in check-90 and check-91), bacc5f6 (the option `--side` in `tools/play.mjs` and `tools/play-leaves.mjs`; the record with H8, H9, H10), f916437 (merge of build e9e1af7). Trailer once in each (MEASURED).
- Build e9e1af7 (records rec167) changes no file of the game against dab7e99 (`git diff --stat` over src, data, config, public, index.html, vite.config.js, package.json: empty, MEASURED). The built game 651dde4 is still the game; the rows name it "game of build dab7e99".
- `players-eye.md`, the whole text (91 lines, 36 findings), to replace kit/reviews/players-eye.md. Changed against the text sent with check-89: finding 36 (both settings, game of build dab7e99, the numbers of Quest, who owns the seven lines by your ruling of mail 259; the sentence "not yet run on the Quest setting" is gone); the head (746 lines: 690 PASS, 42 FAIL, 14 NOT TESTED); sheet line G (the two Quest sheets named). Nothing else.
- No picture: no result changed.
- Film hashes: `npm run determinism` NOT RUN by me. `out/determinism.json` on the tree of e9e1af7: commit 05cdc40, pass true, the five 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (READ, not measured by me).

## The one command for a room builder, now with one side

`node tools/play.mjs --only leaves --who D3 --side room --to out/leaves-D3-room.json`

- `--side corridor`: the player in the Service corridor, the creature in the room behind the door (lines `D3-corridor-3m` and so on). `--side room`: the player in the room, the creature in the Service corridor (lines `D3-room-3m` and so on).
- For Quest add `--tier quest`. Another door: its code after `--who`.
- `--side` works only with `--to <file>` (it is a look, kept out of the record `out/play.json`); without `--to` the tool stops with a line that says so. Without `--side` the kind runs both sides as before, and the lines of the record are made that way only.
- It builds the game of the tree it stands in first; `--nobuild` takes the built game as it is.
- It prints one line a pair with the count, then `PLAY PASS` or `PLAY FAIL: n pass, n fail`. A room builder reads the Statue's line at 3 m: 12 squares or more that differ by 16 or more on average is PASS.

The command for each of the seven lines (desktop; add `--tier quest` for Quest):

| Line | Owner | Command |
|---|---|---|
| D2-corridor-3m (the Statue in Storage) | room builder C | `node tools/play.mjs --only leaves --who D2 --side corridor --to out/leaves-D2-corridor.json` |
| D3-corridor-3m (the Statue in the Workshop) | room builder C | `node tools/play.mjs --only leaves --who D3 --side corridor --to out/leaves-D3-corridor.json` |
| D3-room-3m (the Statue in the Service corridor, seen from the Workshop) | room builder C | `node tools/play.mjs --only leaves --who D3 --side room --to out/leaves-D3-room.json` |
| D4-room-3m (seen from the Staff room) | room builder C | `node tools/play.mjs --only leaves --who D4 --side room --to out/leaves-D4-room.json` |
| D5-room-3m (seen from the Plant room) | room builder C | `node tools/play.mjs --only leaves --who D5 --side room --to out/leaves-D5-room.json` |
| D12-room-3m (seen from Antiquities) | room builder C | `node tools/play.mjs --only leaves --who D12 --side room --to out/leaves-D12-room.json` |
| D12-corridor-3m (the Statue in Antiquities) | room builder B | `node tools/play.mjs --only leaves --who D12 --side corridor --to out/leaves-D12-corridor.json` |

The four room-side lines of room builder C in one run: `--who D3,D4,D5,D12 --side room` (time NOT MEASURED).

### Proof that one side alone gives what the whole kind gives (MEASURED, desktop, game of build dab7e99, with `--nobuild`)

| Run | From, to (MT) | Time | Last line | Against the whole kind |
|---|---|---|---|---|
| `--who D3 --side room` | 3:23:56 to 3:26:57 PM | 3 min 1 s | `PLAY FAIL: 3 pass, 1 fail` | 8 pictures, 0 differ in any point; the 3 lines have the same answer and the same numbers |
| `--who D12 --side corridor` | 3:26:57 to 3:31:34 PM | 4 min 37 s | `PLAY FAIL: 5 pass, 2 fail` | 16 pictures, 0 differ in any point; the 6 lines have the same answer and the same numbers |

The failing lines in them are the known ones: `D3-room-3m` (0 squares), `D12-corridor-3m` (0 squares), `D12-corridor-6m` (1 square by 14.4). The passes count the line `errors` (no error of the page).

Times are of my machine (software drawing, no graphics card). A door and both sides: 5 min 41 s (D3, MEASURED on fa2c1ae). On Quest for one door: NOT MEASURED.

## H8, H9, H10 (kind hidesee, the hiding spots of the Service corridor), desktop, game of build dab7e99

Run again on the newest game because the leaves of the fire doors stand in the corridor now, as promised in check-87.

| Spot | From, to (MT) | Last line | Against the rows before (game of build 88e4839) |
|---|---|---|---|
| H8 | 3:14:44 to 3:17:44 PM | `PLAY PASS: 5 pass, 0 fail` | all numbers the same (Statue 3 m 270 squares by 47.5, 6 m 99 by 64) |
| H9 | 3:17:44 to 3:21:07 PM | `PLAY PASS: 5 pass, 0 fail` | Statue 3 m 90 squares by 16.9 (before 90 by 17.1); the rest the same (6 m 15 by 23.4) |
| H10 | 3:21:07 to 3:23:56 PM | `PLAY PASS: 5 pass, 0 fail` | all numbers the same (Statue 3 m 145 by 66.3, 6 m 95 by 62.3) |

No answer changed. H9's Statue at 3 m stands 0.9 over the bar of 16 on the mean (MEASURED); it moved by 0.2 on the desktop row. Why is UNKNOWN to me; you STATED (mail 238) that the Quest row of H9 moves by a hair with rooms-c-28b. The Quest row of H9 on this game is not run yet: it is next after the Loading dock on the desktop. No row where the two answers differ.

## Record

`out/play.json`: 746 lines: 690 PASS, 42 FAIL, 14 NOT TESTED (MEASURED). FAIL, word for word by id: the Statue at 6 m from H1, H2, H4, H5, H6, H14, H18, H19, H21, H22 on both settings (20); the Listener at 6 m from H22 on both settings (2); leaves on both settings: `D2-corridor-3m`, `D3-corridor-3m`, `D12-corridor-3m`, `D3-room-3m`, `D4-room-3m`, `D5-room-3m`, `D12-room-3m`, `D2-corridor-6m`, `D10-corridor-6m`, `D12-corridor-6m` (20). NOT TESTED: answers throw-not-taken on both settings (2); leaves 6 m behind D3 and D4, three creatures, both settings (12). Lines of mine that changed after a merge: none.

## Which kinds stand on which game (MEASURED from the record)

On the game of build dab7e99: leaves (both settings), hidesee H8, H9, H10 (desktop). Everything else stands on older games and is in the list below.

## Running and next (one check at a time, all on the game of build dab7e99)

Running since 3:31:34 PM MT: the Loading dock (kind dock) on the desktop, then on Quest (the dock's file changed with rooms-b-34b, the alarm's dome with night-37). Then the faults on the desktop (the dome of J5), then: H15 to H23 on the desktop, the hiding spots whole, the cameras and the switches on both settings, the faults J7 to J12 at the full look, prompts, stand-ins, dawn, answers, the catch, the noise makers, the flow, the faults on Quest, armour, antiq, hidden, hideview, lean.

UNKNOWN: the time of a one-side run on Quest; the time of four doors in one run.

REQUEST: none.
