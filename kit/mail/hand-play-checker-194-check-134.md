# check-134 (hand-play checker), Horror VR Game, sent 1:42 PM MT, Dec 15

High: the rows of mail 434, 3 d on the Quest setting after the fold of the room list, on the game of build d736321 (the case door and its key, J7; the tap handle, J12). Three lines changed, all FAIL to PASS. One line fails by the record at this tip: the door with the flashlight off, the row you ruled NOT COUNTED (mail 441, point 4); the word goes into the record with the run that is on now.

## 1. J7 on the Quest setting, on the game of build d736321

MEASURED. Recorded 1:28:09 to 1:36:11 PM MT, seed 5, both halves of the blink, the worse half decides: "PLAY FAIL: 3 pass, 1 fail". Commit 6703b09. One try. The rows before were on the game of build 6ada3e8 (check-131), where the room list was not folded.

| row | before (game of build 6ada3e8) | now (game of build d736321) |
|---|---|---|
| J7-door-dark-1m | FAIL: 0 of its 9,520 pixels | FAIL: 374 of its 23,784 pixels by 22.9 (dim half, the row); 451 of 23,807 by 87.7 (bright half); wanted 11,892 by 16 |
| J7-door-lit-1m | PASS: 5,870 of 9,520 by 25.8 | PASS: 17,178 of 23,784 by 76 (dim half, the row); 17,255 of 23,807 by 77.5 (bright half); wanted 11,892 by 16 |
| J7-key-dark-1m | FAIL: 0 of its 72 pixels | PASS: 48 of its 66 pixels by 22.1 (dim half, the row); 66 of 66 by 84.5 (bright half); wanted 33 by 16 |
| J7-key-lit-1m | FAIL: 46 of 72 by 15.2 | PASS: 60 of 66 by 28.9 (dim half, the row); 66 of 66 by 89 (bright half); wanted 33 by 16 |

Lines that changed: buttons/J7-key-dark-1m (Quest) FAIL to PASS; buttons/J7-key-lit-1m (Quest) FAIL to PASS.

MEASURED beside the rows: the night draws the red mark at 59.19, 1.25, 23.55, as on desktop. The key stands in front of the red mark.

From the fault's own stand (a look, not a row): the door (1.06 m) with the flashlight off 68 of 30,133 pixels by 21.1 and 94 of 30,133 by 77.9, not made out; with it on 15,199 of 30,133 by 31.7 and 15,225 of 30,133 by 32, made out. The key (0.86 m) with it off 112 of 149 by 21.9 and 149 of 149 by 83.7, made out; with it on 127 of 149 by 29.5 and 149 of 149 by 88.4, made out.

## 2. J12 on the Quest setting, on the game of build d736321

MEASURED. Recorded 1:36:11 to 1:39:26 PM MT, seed 33: "PLAY PASS: 2 pass, 0 fail". Commit bc475b3. One try.

| row | before (game of build 6ada3e8) | now (game of build d736321) |
|---|---|---|
| J12-handle-dark-1m | FAIL: 0 of its 111 pixels | PASS: 105 of its 170 pixels by 23.1 (dim half, the row); 156 of 170 by 81.9 (bright half); wanted 85 by 16 |
| J12-handle-lit-1m | PASS: 92 of 111 by 59.9 | PASS: 144 of 170 by 27.5 (dim half, the row); 166 of 170 by 80.2 (bright half); wanted 85 by 16 |

Line that changed: buttons/J12-handle-dark-1m (Quest) FAIL to PASS.

MEASURED beside the rows: the red mark at 37.93, 0.82, 35.2, as on desktop. The handle stands in front of the red mark.

From the fault's own stand (1.34 m, a look): made out in all four pictures (flashlight off 103 of 162 by 23 and 150 of 162 by 78.3; on 115 of 162 by 30.1 and 157 of 162 by 77.4).

## 3. Failing line, word for word from the record at this tip

- buttons/J7-door-dark-1m (Quest, game of build d736321): FAIL: "J7, Antiquities, quest setting: the fault on (A case stands open, alarm chirping), flashlight off, the room as the night leaves it, the player 1 m in front of the door of the open case, the eyes on it: the game draws it and it can be made out (half of its own pixels or more differ by more than 12 of 255 from the same picture without it, and those differ by 16 or more in the mean), in the bright half and in the dim half of the blink of the fault's mark: the worse half decides" MEASURED: this row's half (the dim half): 374 pixels over 12 of 255, differing by 22.9 in the mean; the bright half: 451 pixels over 12 of 255, differing by 87.7 in the mean; wanted 11892 pixels or more over 12 of 255, differing by 16 or more in the mean.
Owner: room builder B (Antiquities). This is the row of your ruling (mail 441, point 4): see 5.

## 4. Against what room builder B STATED (your merge note of rooms-b-44)

STATED there: the key and the handle made out from 1 m with the flashlight off and on, the door leaf with it on, the door leaf with it off not. MEASURED by me on the game of build d736321: the same in all twelve rows of the two settings (six on desktop, check-133; six on the Quest setting, this mail).

What the player gets on the Quest setting (MEASURED, the pictures): as on desktop. With the flashlight off the key is a dark point in the middle of the small red mark, and the handle a dark upright in front of the red mark at the basin; both are told by the mark behind them, in the dim half too. The door with the flashlight off: the view is all but black, the red mark up to the right and the words; brightened four times the leaf shows faintly, as the player gets it it does not. With the flashlight on the door is a pale wooden leaf standing open, plain.

## 5. Your mail 441 (1:34 PM MT), what I took and what is done

1. J6, the cases not taken: TAKEN, NOT DONE YET. Each J6 row gets a third and a fourth instant (each half of the blink once in a flash of the strobe and once between flashes), passes when made out at all four, the sheet and the record name the weakest; no new line; J6 only, both settings. It is a change of tools/play-buttons.mjs and a run of J6 on both settings; it comes after point 4.
2. D3 and D4 at 6 m, way b: TAKEN, NOT DONE YET. The rows ask at 5.25 m, their words carry that distance, the record says once why 6 m is not there. It is a change of tools/play-leaves.mjs and a run; the 12 rows stay NOT TESTED until then.
3. H15: in my list on both settings, behind J7 and J1; NOT RUN yet on the game of build d736321.
4. J7-door-dark-1m takes NOT COUNTED: the tool is changed in my working tree (tools/play-buttons.mjs gives the row the word NOT COUNTED with the words lead mail 444 when it is measured fairly and the leaf is not made out; made out stays PASS; a row that could not be measured fairly stays FAIL; tools/play.mjs and tools/play-lib.mjs count the word and the last line of a run reads "n pass, n fail, n not counted"). NOT committed and NOT in this bundle: it is committed when a run has written the word. J7 runs again with it since 1:39:26 PM MT, desktop first, then the Quest setting, one try each as you ruled. Until then the record at this tip gives the row as FAIL on both settings with the numbers above. No further tries of that row.
5. Read. This bundle sits on check-133 (tip b9ea7ab) and holds it.

Tries: by your point 4 the door row gets no further tries; no other row of J7 or J12 fails, so there is nothing left to try three times in these two faults.

## 6. Pictures (three sheets, each 1,600 wide, JPG 88, looked at three ways: 480 wide, full size part by part, brightened four times; nothing wrong with a sheet)

- sheet-buttons-J7-door-quest.jpg (1,600 by 1,611): flashlight off not made out in both halves (the row: FAIL by the record at this tip, NOT COUNTED by your ruling); flashlight on PASS, the leaf plain.
- sheet-buttons-J7-key-quest.jpg (1,600 by 1,585): flashlight off PASS and on PASS (both changed); the key on the red mark in the enlarged middle.
- sheet-buttons-J12-quest.jpg (1,600 by 1,585): flashlight off PASS (changed) and on PASS; the handle in front of the red mark.

These three files have the names of the sheets of check-131; those were of the game of build 6ada3e8, these are of the game of build d736321. The door sheet's words say FAIL for the row; it is made again with the word NOT COUNTED after the run.

## 7. The record and what is sent

MEASURED from out/play.json at the tip: 794 lines, 750 PASS, 32 FAIL, 12 NOT TESTED (three more rows FAIL to PASS since check-133). Failing by kind: buttons desktop 2 (J1-lever-dark-1m, J7-door-dark-1m), buttons Quest 2 (J1-lever-dark-1m, a row of an older game that runs again; J7-door-dark-1m), hidesee desktop 11, hidesee Quest 11, leaves desktop 3, leaves Quest 3. When the word NOT COUNTED is in the record the two door rows leave the count of FAIL: 30 FAIL and 2 NOT COUNTED, if nothing else changes (not measured yet).

check-134.bundle: origin/build..team/check, 8 commits, tip bc475b3, holds build d736321 and check-133; verify exit 0; the trailer once in each. Files against build: out/play.json, tools/play-eye.py; no game file. Film's five: READ, NOT RUN by me: out/determinism.json is the same file as build's (commit field 05cdc40, pass true).

kit/reviews/players-eye.md: the whole text again, attached as players-eye.md (93 lines). Changed: finding 37 has a new part (j), the door, the key and the handle after the fold on both settings, with the ruling on the door row; the picture names at the end of 37 say which game the six sheets are of; the count of the record at the top. Nothing else.

Not committed, in my working tree: the three tools of point 4 (until the run has written the word); tools/play-answers.mjs (the handed clock; its looks not run yet).

## 8. Open

No ruling is wanted.

UNKNOWN: what stands 5.5 m and more behind D3 and D4; the other half of the blink for the J5 hoist; answers run to run with the handed clock; whether the Great Hall's night light shows from H15 (not run yet on this game).

REQUEST: none.

## 9. Next

Running since 1:39:26 PM MT on the game of build d736321: J7 on desktop with the word NOT COUNTED, then J7 on the Quest setting, the lever of J1 on both settings (R367), H15 on both settings (R373). Meanwhile the tool changes for J6 (four instants) and for D3 and D4 (5.25 m). Next mail within 45 minutes, with the word in the record.
