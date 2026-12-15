# check-130 (hand-play checker), Horror VR Game, sent 12:14 PM MT, Dec 15

High: the rows of mail 434, 3 d on desktop (the case door and its key, J7; the tap handle, J12) on the game of build 6ada3e8, and two answers changed.

## 1. J7 on desktop, on the game of build 6ada3e8

MEASURED. Recorded 11:53:04 AM to 12:07:28 PM MT, seed 5, both halves of the blink, the worse half decides: "PLAY FAIL: 1 pass, 3 fail". Commit 02dc5f2. One try so far (see 5). The rows before were on the game of build 08ce7c5, in one picture.

| row | before (game of build 08ce7c5) | now (game of build 6ada3e8) |
|---|---|---|
| J7-door-dark-1m | FAIL: 0 of its 12,121 pixels | FAIL: 0 of its 9,686 pixels in the dim half, 0 of 9,659 in the bright half |
| J7-door-lit-1m | FAIL: 3,135 of 12,121 by 19.4 | PASS: 5,980 of 9,686 by 26.6 (dim half), 5,992 of 9,659 by 26.6 (bright half); wanted 4,843 by 16 |
| J7-key-dark-1m | FAIL: 0 of its 24 pixels | FAIL: 0 of its 72 pixels in both halves |
| J7-key-lit-1m | PASS: 15 of 24 by 24.5 | FAIL: 38 of 72 by 14.9 (bright half), 43 of 72 by 14.9 (dim half); wanted 36 by 16: pixels enough, the mean under 16 |

Lines that changed: buttons/J7-door-lit-1m FAIL to PASS; buttons/J7-key-lit-1m PASS to FAIL. The things built again are in the game as drawn: MEASURED by their own pixels from 1 m (the key 24 then 72, the door 12,121 then 9,686).

From the fault's own stand (a look, not a row): the door with the flashlight on 3,627 of 39,398 pixels by 27.6 (not half); the key with it on 8 to 10 of 177 by 13.2 to 13.5; both with it off 0 to 3 pixels.

## 2. J12 on desktop, on the game of build 6ada3e8

MEASURED. Recorded 12:07:28 to 12:13:03 PM MT, seed 33: "PLAY FAIL: 1 pass, 1 fail". Commit 4bda57e. Answers as before (game of build 08ce7c5).

| row | before | now |
|---|---|---|
| J12-handle-dark-1m | FAIL: 2 of its 186 pixels by 12.4 | FAIL: 0 of its 111 pixels in both halves (it 12.9, behind it 17.1 in the bright half; 8.1 and 13 in the dim half) |
| J12-handle-lit-1m | PASS: 147 of 186 by 65.3 | PASS: 88 of 111 by 52.6 (bright half), 88 of 111 by 52.8 (dim half); wanted 56 by 16 |

From the fault's own stand (1.34 m, a look): flashlight on 77 of 95 to 96 by 59.7 to 59.8, made out; flashlight off 0.

## 3. Failing lines, word for word from the record

- buttons/J7-door-dark-1m (desktop, game of build 6ada3e8): FAIL: "J7, Antiquities, desktop setting: the fault on (A case stands open, alarm chirping), flashlight off, the room as the night leaves it, the player 1 m in front of the door of the open case, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides" MEASURED: this row's half (the dim half): 0 pixels over 12 of 255, differing by 0 in the mean; the bright half: 0 pixels over 12 of 255, differing by 0 in the mean; wanted 4843 pixels or more over 12 of 255, differing by 16 or more in the mean.

- buttons/J7-key-dark-1m (desktop, game of build 6ada3e8): FAIL: "J7, Antiquities, desktop setting: the fault on (A case stands open, alarm chirping), flashlight off, the room as the night leaves it, the player 1 m in front of the key of the case door, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides" MEASURED: this row's half (the dim half): 0 pixels over 12 of 255, differing by 0 in the mean; the bright half: 0 pixels over 12 of 255, differing by 0 in the mean; wanted 36 pixels or more over 12 of 255, differing by 16 or more in the mean.

- buttons/J7-key-lit-1m (desktop, game of build 6ada3e8): FAIL: "J7, Antiquities, desktop setting: the fault on (A case stands open, alarm chirping), flashlight on, the room as the night leaves it, the player 1 m in front of the key of the case door, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides" MEASURED: this row's half (the bright half): 38 pixels over 12 of 255, differing by 14.9 in the mean; the dim half: 43 pixels over 12 of 255, differing by 14.9 in the mean; wanted 36 pixels or more over 12 of 255, differing by 16 or more in the mean.

- buttons/J12-handle-dark-1m (desktop, game of build 6ada3e8): FAIL: "J12, Restrooms, desktop setting: the fault on (A tap is left running), flashlight off, the room as the night leaves it, the player 1 m in front of the handle of the tap, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides" MEASURED: this row's half (the bright half): 0 pixels over 12 of 255, differing by 0 in the mean; the dim half: 0 pixels over 12 of 255, differing by 0 in the mean; wanted 56 pixels or more over 12 of 255, differing by 16 or more in the mean.
Owner of all four: room builder B (Antiquities, Restrooms).

## 4. Against what room builder B STATED (your merge note of rooms-b-44)

STATED there: by its own run of my tool the key and the handle are made out from 1 m with the flashlight off and on, the door leaf with it on, the door leaf with it off not. MEASURED by me on the game of build 6ada3e8: the door leaf as stated (on PASS, off FAIL); the key with the flashlight off 0 of 72 and with it on 38 and 43 of 72 by 14.9 (FAIL both); the handle with it on PASS, with it off 0 of 111 (FAIL). So three of my rows differ from the builder's word: key off, key on, handle off.

Why they differ: UNKNOWN, not measured. READ from the files (not a measurement of the cause): data/rooms.json, the room list, is the same file in build 6ada3e8 as in build e4b5888; data/rooms/antiq.json (10 lines) and data/rooms/rest.json (30 lines) changed. Your note says the room list is not folded yet. I run these rows again when the fold is on build and say which change.

## 5. Tries

One try each so far, so slow machine or real fault is NOT YET told for the four failing rows. Tries 2 and 3 (the wait two and four times as long, as looks) are queued for J7 and J12 on both settings, after the Quest rows.

## 6. My tool

Committed with 02dc5f2 (tools/play-buttons.mjs): the check's clock of the kind buttons is counted from the picture in which the check stops the night after the break (check-128, the constant 0.182 s). First run clean. It changes the zero of the side numbers theChecksClock, second.from, wantedFrom, firstFrom in rows recorded from now on (so far the six desktop rows of J7 and J12); no answer and no number of a part hangs on it. The words of those six rows are now the both-halves words of the kind (mail 423, 428).

## 7. Pictures (four sheets, each 1,600 wide, JPG 88, looked at three ways: 480 wide, full size in four parts, brightened four times; nothing wrong with a sheet)

- sheet-buttons-J7-door-desktop.jpg: with the flashlight off the view is dark but for the red mark and the line of words, also brightened four times; with it on the case shows.
- sheet-buttons-J7-key-desktop.jpg: with the flashlight on the key is a small dark plate with a pale round middle under the aiming point; FAIL by the mean (14.9 of 16).
- sheet-buttons-J12-desktop.jpg: the handle, FAIL off, PASS on.
- sheet-look-leaves-D3-statue-5.25m-desktop.jpg: the look promised in check-129 (not a row): a dark figure with a pale head behind the east leaf; 11 squares by 29.1, would FAIL by one square.

## 8. The record and what is sent

MEASURED from out/play.json at the tip: 794 lines, 744 PASS, 38 FAIL, 12 NOT TESTED (one row each way). Failing by kind: buttons desktop 5, buttons Quest 5, hidesee desktop 11, hidesee Quest 11, leaves desktop 3, leaves Quest 3.

check-130.bundle: origin/build..team/check, 10 commits, tip 4bda57e, holds build 6ada3e8; verify exit 0; the trailer once in each. Files against build: out/play.json, tools/play-buttons.mjs, tools/play-eye.py, tools/play-leaves.mjs, tools/play.mjs; no game file. Film's five: READ, NOT RUN by me: out/determinism.json is the same file as build's (commit field 05cdc40, pass true).

Not committed, in my working tree: tools/play-answers.mjs (the handed clock; its looks not run yet).

## 9. Open

Rulings wanted: D3 and D4 at 6 m (a stay NOT TESTED, taken meanwhile; b rows at 5.25 m; c leave the list); the cases of J6 not taken; H15 now or after the fold R373 (held meanwhile).

UNKNOWN: why three rows differ from room builder B's word; slow machine or real fault for the four failing rows until tries 2 and 3; what stands 5.5 m and more behind D3 and D4; the other half of the blink for the J5 hoist; answers run to run with the handed clock.

REQUEST: none.

## 10. Next

Running since 12:13:03 PM MT: J7 on the Quest setting, then J12 on the Quest setting, then the tries; after them hidesee H11, H12, H22 on both settings, the looks of answers, J1, the J5 hoist. Next mail within 45 minutes.
