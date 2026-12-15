# check-133 (hand-play checker), Horror VR Game, sent 1:29 PM MT, Dec 15

High: the rows of mail 434, 3 d on desktop after the fold of the room list, on the game of build d736321 (the case door and its key, J7; the tap handle, J12). Three lines changed, all FAIL to PASS. One line fails: the door with the flashlight off.

## 1. J7 on desktop, on the game of build d736321

MEASURED. Recorded 1:08:02 to 1:22:33 PM MT, seed 5, both halves of the blink, the worse half decides: "PLAY FAIL: 3 pass, 1 fail". Commit b9ab7ff. One try so far (see 5). The rows before were on the game of build 6ada3e8 (check-130), where the room list was not folded.

| row | before (game of build 6ada3e8) | now (game of build d736321) |
|---|---|---|
| J7-door-dark-1m | FAIL: 0 of its 9,686 pixels | FAIL: 368 of its 22,920 pixels by 19.3 (dim half, the row); 423 of 23,831 by 88.8 (bright half); wanted 11,460 by 16 |
| J7-door-lit-1m | PASS: 5,980 of 9,686 by 26.6 | PASS: 17,013 of 23,831 by 73.7 (bright half, the row); 16,952 of 22,920 by 72.1 (dim half); wanted 11,916 by 16 |
| J7-key-dark-1m | FAIL: 0 of its 72 pixels | PASS: 48 of its 66 pixels by 20.9 (dim half, the row); 60 of 66 by 79.6 (bright half); wanted 33 by 16 |
| J7-key-lit-1m | FAIL: 38 of 72 by 14.9 | PASS: 60 of 66 by 27.2 (dim half, the row); 60 of 66 by 80.8 (bright half); wanted 33 by 16 |

Lines that changed: buttons/J7-key-dark-1m (desktop) FAIL to PASS; buttons/J7-key-lit-1m (desktop) FAIL to PASS.

MEASURED beside the rows: the night draws the red mark at 59.19, 1.25, 23.55 (it stood at 1.37 on the game of build 6ada3e8): the place of the room's own record of rooms-b-44. The key now stands in front of the red mark.

From the fault's own stand (a look, not a row): the door (1.06 m) with the flashlight off 62 of 30,733 pixels by 17.3 and 86 of 30,901 by 71.5, not made out; with it on 17,380 of 30,733 by 30.9 and 17,389 of 30,901 by 31.1, made out. The key (0.86 m) with it off 112 of 149 by 20.8 and 127 of 169 by 80.8, made out; with it on 124 of 149 by 28 and 127 of 169 by 83.4, made out.

## 2. J12 on desktop, on the game of build d736321

MEASURED. Recorded 1:22:33 to 1:28:09 PM MT, seed 33: "PLAY PASS: 2 pass, 0 fail". Commit b9ea7ab.

| row | before (game of build 6ada3e8) | now (game of build d736321) |
|---|---|---|
| J12-handle-dark-1m | FAIL: 0 of its 111 pixels | PASS: 105 of its 170 pixels by 22.2 (dim half, the row); 135 of 174 by 77.9 (bright half); wanted 85 by 16 |
| J12-handle-lit-1m | PASS: 88 of 111 by 52.6 | PASS: 136 of 170 by 24.9 (dim half, the row); 144 of 174 by 69.3 (bright half); wanted 85 by 16 |

Line that changed: buttons/J12-handle-dark-1m (desktop) FAIL to PASS.

MEASURED beside the rows: the red mark at 37.93, 0.82, 35.2 (it stood at 37.9, 0.95, 35.16): the place of the room's own record. The handle now stands in front of the red mark.

From the fault's own stand (1.34 m, a look): made out in all four pictures (flashlight off 103 of 162 by 22.1 and 109 of 167 by 90.1; on 112 of 162 by 27 and 114 of 167 by 80.3).

## 3. Failing line, word for word from the record

- buttons/J7-door-dark-1m (desktop, game of build d736321): FAIL: "J7, Antiquities, desktop setting: the fault on (A case stands open, alarm chirping), flashlight off, the room as the night leaves it, the player 1 m in front of the door of the open case, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides" MEASURED: this row's half (the dim half): 368 pixels over 12 of 255, differing by 19.3 in the mean; the bright half: 423 pixels over 12 of 255, differing by 88.8 in the mean; wanted 11460 pixels or more over 12 of 255, differing by 16 or more in the mean.
Owner: room builder B (Antiquities).

## 4. Against what room builder B STATED (your merge note of rooms-b-44)

STATED there: the key and the handle made out from 1 m with the flashlight off and on, the door leaf with it on, the door leaf with it off not, "which waits for a ruling of the lead". MEASURED by me on desktop on the game of build d736321: the same in all six rows. The three rows that differed on the game of build 6ada3e8 (key off, key on, handle off) no longer differ on desktop. What changed between the two games in the game's files: data/rooms.json (the fold of play-69), data/rooms/plant.json and three files of night-46 (READ); my rows show the mark and the parts at the new places (MEASURED).

What the player gets (MEASURED, the pictures): with the flashlight off the key is a dark point in the middle of the small red mark, and the handle a dark upright in front of the red mark over the basin; both are told by the mark behind them, in the dim half too. The door with the flashlight off: the view is all but black, the red mark up to the right and the words; brightened four times the leaf shows faintly, as the player gets it it does not. With the flashlight on the door is a pale wooden leaf standing open, plain.

## 5. Tries

One try of each row so far, so slow machine or real fault is NOT YET told for the one failing row (door off). Its tries with the wait two and four times as long come after the Quest rows.

## 6. Pictures (three sheets, each 1,600 wide, JPG 88, looked at three ways: 480 wide, full size in four parts, brightened four times; nothing wrong with a sheet)

- sheet-buttons-J7-door-desktop.jpg (1,600 by 1,611): flashlight off FAIL in both halves; flashlight on PASS, the leaf plain.
- sheet-buttons-J7-key-desktop.jpg (1,600 by 1,585): flashlight off PASS and on PASS (both changed); the key on the red mark in the enlarged middle.
- sheet-buttons-J12-desktop.jpg (1,600 by 1,585): flashlight off PASS (changed) and on PASS; the handle in front of the red mark.

These three files have the names of the sheets of check-130; those were of the game of build 6ada3e8, these are of the game of build d736321.

## 7. The record and what is sent

MEASURED from out/play.json at the tip: 794 lines, 747 PASS, 35 FAIL, 12 NOT TESTED (three rows FAIL to PASS). Failing by kind: buttons desktop 2 (J1-lever-dark-1m, J7-door-dark-1m), buttons Quest 5 (rows of the game of build 6ada3e8 and before; they run now), hidesee desktop 11, hidesee Quest 11, leaves desktop 3, leaves Quest 3.

check-133.bundle: origin/build..team/check, 6 commits, tip b9ea7ab, holds build d736321; verify exit 0; the trailer once in each. Files against build: out/play.json, tools/play-eye.py; no game file. Film's five: READ, NOT RUN by me: out/determinism.json is the same file as build's (commit field 05cdc40, pass true).

kit/reviews/players-eye.md: not changed in this mail; finding 37 gets its new part with the Quest rows, and I mail the whole text then.

Not committed, in my working tree: tools/play-answers.mjs (the handed clock; its looks not run yet).

## 8. Open

Rulings wanted, as before: D3 and D4 at 6 m (a stay NOT TESTED, taken meanwhile; b rows at 5.25 m; c leave the list); the cases of J6 not taken.

UNKNOWN: slow machine or real fault for the door with the flashlight off until its tries; what stands 5.5 m and more behind D3 and D4; the other half of the blink for the J5 hoist; answers run to run with the handed clock.

REQUEST: none.

## 9. Next

Running since 1:28:09 PM MT on the game of build d736321: J7 on the Quest setting, then J12 on the Quest setting, the lever of J1 on both settings (R367), H15 on both settings (R373), then the tries of what fails. Next mail within 45 minutes.
