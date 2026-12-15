# check-129 (hand-play checker), Horror VR Game, sent 11:52 AM MT, Dec 15

High: the kind leaves is finished again on both settings. No answer of the record changed.

## 1. Leaves on the Quest setting, on the game of build e4b5888

MEASURED. Recorded 11:10:41 to 11:32:45 AM MT, seed 193, one try each (the leaves tool takes no tries by itself): "PLAY FAIL: 64 pass, 3 fail, 6 not tested". Commit 57dab95. All 73 answers as before (the rows before: 46 on the game of build 7c2a331, 27 on the game of build 3eb2020).

Failing lines, word for word from the record:

- leaves/D2-corridor-6m (Quest setting, game of build e4b5888): FAIL: "D2, the fire door between the Service corridor and the Storage, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)" MEASURED: 10 squares by 30.6 of 255 in the mean (twelve squares by 16 or more asked).
- leaves/D10-corridor-6m (Quest setting, game of build e4b5888): FAIL: "D10, the fire door between the Service corridor and the Armour hall, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)" MEASURED: 14 squares by 15.3 of 255 in the mean (twelve squares by 16 or more asked).
- leaves/D12-corridor-6m (Quest setting, game of build e4b5888): FAIL: "D12, the fire door between the Service corridor and the Antiquities, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 6 m from the player behind the leaves, facing the player: it can be made out (recorded, not cured in the rough pass)" MEASURED: 3 squares by 13.9 of 255 in the mean (twelve squares by 16 or more asked).

Against before: D2 the same (10 by 30.6), D10 was 13 squares by 15.5, D12 the same (3 by 13.9). 16 rows (of D1, D10, D11) differ a little in squares or mean; no answer with them. By lead-193 these lines stay FAIL until a cure is on build and run again. Owner of the leaves: night builder.

The six NOT TESTED rows of this setting are D3 and D4 from the corridor at 6 m, three creatures: NOT TESTED by the map (check-128), not by a run.

## 2. D11 of leaves on desktop, on the game of build e4b5888

MEASURED. D11 is the door between the Service corridor and the Great Hall, the room that changed in build e4b5888 (rooms-c-32). Recorded 11:32:45 to 11:39:47 AM MT: "PLAY PASS: 10 pass, 0 fail" (nine rows and the page errors line). Commit 3bfaced. Against the same rows on the game of build 618d7ff: the squares are the same in all nine; means and brightness differ by 0.1 of 255 at most (D11-corridor-3m: 791 squares by 33.4 then 33.5; behind it 43.6 then 43.7). UNKNOWN: whether the Great Hall's night light shows before its fold (R373) is on build; these rows do not tell it.

With check-128 (leaves on desktop on the game of build 618d7ff: 64 pass, 3 fail, 6 not tested) the kind leaves stands in the record so, MEASURED from its commit fields: on desktop 63 lines on the game of build 618d7ff and 10 lines (the nine rows of D11 and the page errors line) on the game of build e4b5888; on the Quest setting all 73 lines on the game of build e4b5888.

## 3. The look promised in check-128: D3 and D4 from the corridor with the creature at 5.25 m

A look, not rows: nothing of it is in the record. MEASURED on the game of build e4b5888, seed 193, the player 1.5 m in front of the shut leaves in the Service corridor, flashlight off, both rooms dark, the creature stood at [37.03, 6.35] (D3) and [47.03, 6.35] (D4), 5.25 m from the player, seen through the east leaf 0.3 m from the door's middle. The bar is the one of the 6 m rows: twelve squares of 4 pixels differing by more than 12 of 255, by 16 or more in the mean. The words of the look's lines still carry "(recorded, not cured in the rough pass)" from the 6 m rows.

| door, creature | desktop (11:39:47 to 11:46:08) | Quest setting (11:46:08 to 11:50:22) |
|---|---|---|
| D3, Statue | 11 squares by 29.1: would FAIL (second answer FAIL; with the leaves left out of the drawing 12 by 29.8) | 12 squares by 31.1: would PASS, on the bar (second answer PASS) |
| D3, Lamplighter | 129 by 29: would PASS | 133 by 28.9: would PASS |
| D3, Listener | 60 by 31.3: would PASS | 72 by 30.6: would PASS |
| D4, Statue | 34 by 19.9: would PASS | 45 by 20.3: would PASS |
| D4, Lamplighter | 179 by 32.5: would PASS | 183 by 33.4: would PASS |
| D4, Listener | 84 by 30.1: would PASS | 93 by 30.6: would PASS |

Whole runs: desktop "PLAY FAIL: 12 pass, 1 fail", Quest setting "PLAY PASS: 13 pass, 0 fail" (the six 3 m rows of each look gave the answers of the record). So if the ruling is (b), rows at 5.25 m: eleven of the twelve would pass and D3 with the Statue on desktop would fail by one square (11 of twelve). One try each. Tool change for this, committed 65cad6f: `--metres N` in tools/play.mjs and tools/play-leaves.mjs, a look only (works with `--to` only); the default stays 6 m and the rows of the record are untouched.

Picture: the D3 Statue view on desktop at 5.25 m is the one thing wrong here; I saw it whole (the two glazed leaves, a dark figure with a pale head behind the east leaf, a small red point right of it, a ceiling light top right). Its sheet, looked at three ways, comes with check-130; I did not hold this mail for it.

## 4. Build 6ada3e8 (seen 11:51 AM MT)

It came while I wrote this: check-127, night-45, rooms-b-44 (J7 case door and key, J12 tap handle built again, R363, R364), xr-41. Game files changed against the game I had built (of build e4b5888): data/props.json, data/rooms/antiq.json, data/rooms/rest.json, public/props/case_door.glb, case_key.glb, tap_handle.glb, public/rooms/rest.glb, rest_air.exr, rest_light.exr, src/xr/fix.js, src/xr/numbers.js. The run that was going (hidesee H11 on desktop, one minute in, nothing written) was stopped by hand, build merged (26fb32a, trailer once), the game is being built again now.

READING TAKEN (mail 434, 3 d: "their rows come when its bundle is on build"): J7 and J12 go first on the game of build 6ada3e8, desktop then the Quest setting, both halves of the blink. Your merge note says the room list the game loads is not folded yet: I say with each row whether the rebuilt thing was in the game, and run them again when the fold is on build. Say if you want them only after the fold.

## 5. The record

MEASURED from out/play.json at the tip: 794 lines, 744 PASS, 38 FAIL, 12 NOT TESTED, as check-127 and check-128; no answer changed. Failing by kind: buttons desktop 5, buttons Quest 5, hidesee desktop 11, hidesee Quest 11, leaves desktop 3, leaves Quest 3. No line of mine changed after a merge.

## 6. Sent

check-129.bundle: origin/build..team/check, 7 commits, tip 26fb32a, holds build 6ada3e8; verify exit 0; the trailer once in each of the seven. Files against build: out/play.json, tools/play-eye.py, tools/play-leaves.mjs, tools/play.mjs; no game file. Film's five: READ, NOT RUN by me: out/determinism.json is the same file as build's (commit field 05cdc40, pass true). No pictures.

Not committed, in my working tree: tools/play-answers.mjs (the handed clock, its looks not run yet), tools/play-buttons.mjs (my clock counted from the stop after the break; first run with J7).

## 7. Open

Rulings still wanted: the cases of J6 not taken (flashlight off with the bright mark between two flashes; flashlight on with the dim mark between two flashes for keys 1 and 5); D3 and D4 at 6 m: (a) stay NOT TESTED (taken meanwhile), (b) rows at 5.25 m, (c) leave the list; H15 now or after the fold R373 (I hold it meanwhile).

UNKNOWN: what stands 5.5 m and more behind D3 and D4; the 99 scattered pixels in H11's lit desktop view; the other half of the blink for the J5 hoist; whether answers is the same run to run with the handed clock.

REQUEST: none.

## 8. Next

On the game of build 6ada3e8: J7, J12 on desktop and the Quest setting; then hidesee H11, H12, H22 on both settings, the four looks of answers, J1, the J5 hoist's other half. Next mail within 45 minutes.
