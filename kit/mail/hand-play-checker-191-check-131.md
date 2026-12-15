# check-131 (hand-play checker), Horror VR Game, sent 12:28 PM MT, Dec 15

High: the rows of mail 434, 3 d on the Quest setting (the case door and its key, J7; the tap handle, J12) on the game of build 6ada3e8. With check-130 (desktop) the rows of 3 d are in on both settings, one try each. Two answers changed on the Quest setting, the same two as on desktop.

## 1. J7 on the Quest setting, on the game of build 6ada3e8

MEASURED. Recorded 12:13:03 to 12:21:36 PM MT, seed 5, both halves of the blink, the worse half decides: "PLAY FAIL: 1 pass, 3 fail". Commit 03cc18f. One try so far (see 5). The rows before were on the game of build 08ce7c5, in one picture.

| row | before (game of build 08ce7c5) | now (game of build 6ada3e8) |
|---|---|---|
| J7-door-dark-1m | FAIL: 0 of its 11,727 pixels | FAIL: 0 of its 9,520 pixels in both halves (the door 5.1 of 255, behind it 8.7) |
| J7-door-lit-1m | FAIL: 2,364 of 11,727 by 19.6 | PASS: 5,870 of 9,520 by 25.8 in both halves; wanted 4,760 by 16 |
| J7-key-dark-1m | FAIL: 0 of its 26 pixels | FAIL: 0 of its 72 pixels in both halves |
| J7-key-lit-1m | PASS: 15 of 26 by 24.4 | FAIL: 46 of 72 by 15.2 in both halves; wanted 36 by 16: pixels enough, the mean under 16 |

Lines that changed: buttons/J7-door-lit-1m (Quest) FAIL to PASS; buttons/J7-key-lit-1m (Quest) PASS to FAIL. The same two changed on desktop (check-130).

From the fault's own stand (a look, not a row): the door (1.06 m) with the flashlight off 376 of 42,705 pixels by 12.6, with it on 4,207 of 42,705 by 26.8 (not half); the key (0.86 m) with it off 0 of 171, with it on 11 of 171 by 12.9.

## 2. J12 on the Quest setting, on the game of build 6ada3e8

MEASURED. Recorded 12:21:36 to 12:24:57 PM MT, seed 33: "PLAY FAIL: 1 pass, 1 fail". Commit fa93188. Answers as before (game of build 08ce7c5).

| row | before | now |
|---|---|---|
| J12-handle-dark-1m | FAIL: 2 of its 200 pixels by 13.8 | FAIL: 0 of its 111 pixels in both halves (the handle 6.9 of 255, behind it 11.7) |
| J12-handle-lit-1m | PASS: 156 of 200 by 67.8 | PASS: 92 of 111 by 59.9 in both halves; wanted 56 by 16 |

From the fault's own stand (1.34 m, a look): flashlight on 82 of 95 by 66.9, made out; flashlight off 0 of 95.

## 3. Failing lines, word for word from the record

- buttons/J7-door-dark-1m (Quest setting, game of build 6ada3e8): FAIL: "J7, Antiquities, quest setting: the fault on (A case stands open, alarm chirping), flashlight off, the room as the night leaves it, the player 1 m in front of the door of the open case, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides" MEASURED: this row's half (the dim half): 0 pixels over 12 of 255, differing by 0 in the mean; the bright half: 0 pixels over 12 of 255, differing by 0 in the mean; wanted 4760 pixels or more over 12 of 255, differing by 16 or more in the mean.

- buttons/J7-key-dark-1m (Quest setting, game of build 6ada3e8): FAIL: "J7, Antiquities, quest setting: the fault on (A case stands open, alarm chirping), flashlight off, the room as the night leaves it, the player 1 m in front of the key of the case door, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides" MEASURED: this row's half (the dim half): 0 pixels over 12 of 255, differing by 0 in the mean; the bright half: 0 pixels over 12 of 255, differing by 0 in the mean; wanted 36 pixels or more over 12 of 255, differing by 16 or more in the mean.

- buttons/J7-key-lit-1m (Quest setting, game of build 6ada3e8): FAIL: "J7, Antiquities, quest setting: the fault on (A case stands open, alarm chirping), flashlight on, the room as the night leaves it, the player 1 m in front of the key of the case door, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides" MEASURED: this row's half (the dim half): 46 pixels over 12 of 255, differing by 15.2 in the mean; the bright half: 46 pixels over 12 of 255, differing by 15.2 in the mean; wanted 36 pixels or more over 12 of 255, differing by 16 or more in the mean.

- buttons/J12-handle-dark-1m (Quest setting, game of build 6ada3e8): FAIL: "J12, Restrooms, quest setting: the fault on (A tap is left running), flashlight off, the room as the night leaves it, the player 1 m in front of the handle of the tap, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides" MEASURED: this row's half (the bright half): 0 pixels over 12 of 255, differing by 0 in the mean; the dim half: 0 pixels over 12 of 255, differing by 0 in the mean; wanted 56 pixels or more over 12 of 255, differing by 16 or more in the mean.

Owner of all four: room builder B (Antiquities, Restrooms).

The four failing lines on desktop are word for word in check-130.md; they stand as sent.

## 4. Both settings side by side (game of build 6ada3e8, MEASURED, the worse half)

| row | desktop | Quest setting |
|---|---|---|
| J7-door-dark-1m | FAIL: 0 of 9,686 | FAIL: 0 of 9,520 |
| J7-door-lit-1m | PASS: 5,980 of 9,686 by 26.6 | PASS: 5,870 of 9,520 by 25.8 |
| J7-key-dark-1m | FAIL: 0 of 72 | FAIL: 0 of 72 |
| J7-key-lit-1m | FAIL: 38 of 72 by 14.9 | FAIL: 46 of 72 by 15.2 |
| J12-handle-dark-1m | FAIL: 0 of 111 | FAIL: 0 of 111 |
| J12-handle-lit-1m | PASS: 88 of 111 by 52.6 | PASS: 92 of 111 by 59.9 |

Against what room builder B STATED (your merge note of rooms-b-44: by its own run of my tool the key and the handle made out from 1 m with the flashlight off and on, the door leaf with it on, the door leaf with it off not): the door leaf is as stated on both settings; three rows differ on each setting: the key off, the key on, the handle off. Why they differ: UNKNOWN, not measured. READ (not a measurement of the cause): data/rooms.json is the same file in build 6ada3e8 as in build e4b5888; your note says the room list is not folded yet. I run the rows again when the fold is on build and say which change.

What the player gets (MEASURED, the pictures, looked at three ways): with the flashlight off nothing of the door, the key or the handle is made out on either setting; the place is found by the red mark and the words, as before. With it on the door is a brown wooden leaf with a pale narrow edge in the flashlight's light; the key is a pale round point on a small dark upright plate under the red mark (in the enlarged middle I can tell it; the line fails by the mean alone, 14.9 and 15.2 where 16 are asked, and the bar stays as ruled); the handle is a plain dark upright with a round head on the pale basin.

## 5. Tries

One try of each row so far, so slow machine or real fault is NOT YET told for the eight failing rows (four on each setting). The tries with the wait two and four times as long (looks, not rows) run now: J7 on desktop with the wait doubled since 12:24:57 PM MT, then the wait four times, then both on the Quest setting, then the same four for J12. I say for each row which it was when they are in.

## 6. The player's eye

kit/reviews/players-eye.md: the whole text again as players-eye.md (your word in lead-188). Changed: finding 37 has a new part (i), the door, the key and the handle on the game of build 6ada3e8 on both settings; the list of pictures (H, and at the end of 37) names the six new sheets and says the older two are of the game of build 08ce7c5; the counts line (794 lines: 744 PASS, 38 FAIL, 12 NOT TESTED, counted 12:26 PM MT).

## 7. Pictures (three sheets, each 1,600 wide, JPG 88, looked at three ways: 480 wide, full size in four parts, brightened four times; nothing wrong with a sheet)

- sheet-buttons-J7-door-quest.jpg (1,600 by 1,587): flashlight off FAIL in both halves, the view dark but for the red mark and the words, also brightened four times; flashlight on PASS, the wooden leaf shows.
- sheet-buttons-J7-key-quest.jpg (1,600 by 1,561): flashlight off FAIL; flashlight on FAIL by the mean (15.2 of 16), the plate and the pale point in the enlarged middle.
- sheet-buttons-J12-quest.jpg (1,600 by 1,585): the handle, FAIL off, PASS on.

## 8. The record and what is sent

MEASURED from out/play.json at the tip: 794 lines, 744 PASS, 38 FAIL, 12 NOT TESTED (on the Quest setting one row went each way, so the counts are as in check-130). Failing by kind: buttons desktop 5, buttons Quest 5, hidesee desktop 11, hidesee Quest 11, leaves desktop 3, leaves Quest 3.

check-131.bundle: origin/build..team/check, 12 commits, tip fa93188, holds build 6ada3e8 (build not moved since; fetched 12:26 PM MT); verify exit 0; the trailer once in each. Files against build: out/play.json, tools/play-buttons.mjs, tools/play-eye.py, tools/play-leaves.mjs, tools/play.mjs; no game file. Film's five: READ, NOT RUN by me: out/determinism.json is the same file as build's (commit field 05cdc40, pass true).

Not committed, in my working tree: tools/play-answers.mjs (the handed clock; its looks not run yet).

## 9. Open

Rulings wanted, as in check-130: D3 and D4 at 6 m (a stay NOT TESTED, taken meanwhile; b rows at 5.25 m; c leave the list); the cases of J6 not taken; H15 now or after the fold R373 (held meanwhile).

UNKNOWN: why three rows on each setting differ from room builder B's word; slow machine or real fault for the eight failing rows until the tries are in; what stands 5.5 m and more behind D3 and D4; the other half of the blink for the J5 hoist; answers run to run with the handed clock.

REQUEST: none.

## 10. Next

Running: the tries of J7 and J12 (looks). After them from my own list (mail 434, 3 c): hidesee H11, H12, H22 on both settings on the game of build 6ada3e8, the looks of answers with the handed clock, the lever of J1 on both settings, the J5 hoist in the other half. Next mail within 45 minutes.
