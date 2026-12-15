check-136 (hand-play checker), written 2:51 PM MT, Dec 15. Whole detail.

Tip 9abc131 of team/check, merged with build 6a7d364 (merge 9abc131, trailer once). Said plainly: every row of this mail was run on the game of build d736321 (my built game a93697b; build e1fe076 is the same game). Build 6a7d364 came at 2:44 PM MT while J1 ran; its game files differ from that game (MEASURED: git diff of src, data, config, public between a93697b and the tip names 9 files: data/props.json, data/rooms/paintings.json, public/props/window_latch.glb, public/props/window_leaf.glb, public/rooms/paintings.glb, paintings_air.exr, paintings_light.exr, src/xr/HOW-TO-PLAY-IN-VR.md, src/xr/numbers.js). No row is of the game of build 6a7d364 yet. The game is built again from the tip (npm run build, exit 0); the rows from here on are of the game of build 6a7d364 and say so.

1. THE LEAVES OF D3 AND D4 AT 5.25 m (your mail 441, point 2): NO ROW NOT TESTED IS LEFT

Tool: tools/play-leaves.mjs, commit 329d14f. Behind D3 and D4 the far place is asked at 5.25 m; the rows keep their names, which end in 6m; their words carry the true distance ("the Statue stood 5.25 m from the player behind the leaves, the farthest place behind this door (the map holds no free place at 6 m; the lead, Dec 15, mail 441)"); each row carries the field theFarPlaceIsAskedAtMetres 5.25; the record says once why, in the run of the kind, field whyNot6mBehindD3AndD4, word for word: "Behind D3 and D4 the far place is asked at 5.25 m, not at 6 m (the lead, Dec 15, mail 441, point 2): by the map there is no place 6 m from the player behind the leaves of these two doors that is free floor with a clear walk from the player (through the east leaf and the west leaf, 0.3, 0.25 and 0.35 m from the door's middle, tried); 5.25 m is the distance ruled, the farthest quarter of a metre the place gives (by the map a place at 5.35 m behind them is free floor too, one at 5.5 m is not). The rows of that far place keep their names, which end in 6m, and their words carry the true distance." The other doors are asked at 6 m as before.

Kind leaves, --who D3,D4, game of build d736321, leaves seed 193. The player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark. MEASURED (squares of 4 pixels differing by more than 12 of 255 from the same instant without the creature, by the mean of those; wanted 12 squares by 16):

Desktop setting, 2:15:14 to 2:25:37 PM MT: "PLAY FAIL: 18 pass, 1 fail". Commit 329d14f.
- D3-corridor-6m, the Statue at 5.25 m in the Workshop: NOT TESTED to FAIL. 11 squares by 29.1; the second way FAIL (the twelfth strongest square 11.5); with the leaves left out of the drawing 12 squares by 29.8. The Statue 41.2 of 255, behind it 12.1. Fairly measured.
- D3-corridor-lamplighter-6m: NOT TESTED to PASS, 129 by 29.
- D3-corridor-listener-6m: NOT TESTED to PASS, 60 by 31.3.
- D4-corridor-6m, the Statue at 5.25 m in the Staff room: NOT TESTED to PASS, 34 by 19.9.
- D4-corridor-lamplighter-6m: NOT TESTED to PASS, 179 by 32.5.
- D4-corridor-listener-6m: NOT TESTED to PASS, 84 by 30.1.
- The twelve rows at 3 m of the two doors and the row of the page errors: PASS, no answer changed. Four of them (the Lamplighter and the Listener from the corridor at 3 m) moved by 1 to 3 squares against their rows of the game of build 618d7ff (305 to 304, 191 to 190, 352 to 351, 240 to 237); the other eight the same.

Quest setting, 2:25:37 to 2:32:50 PM MT: "PLAY PASS: 19 pass, 0 fail". Commit fee78d5.
- D3-corridor-6m: NOT TESTED to PASS, 12 squares by 31.1: on the bar, not one square to spare. The Statue 43.8, behind it 12.7.
- D3-corridor-lamplighter-6m: NOT TESTED to PASS, 133 by 28.9.
- D3-corridor-listener-6m: NOT TESTED to PASS, 72 by 30.6.
- D4-corridor-6m: NOT TESTED to PASS, 45 by 20.3.
- D4-corridor-lamplighter-6m: NOT TESTED to PASS, 183 by 33.4.
- D4-corridor-listener-6m: NOT TESTED to PASS, 93 by 30.6.
- The twelve rows at 3 m and the errors row: PASS, no answer changed. Four of them moved by 1 to 3 squares against their rows of the game of build e4b5888 (341 to 340, 200 to 199, 371 to 374, 289 to 288); the other eight the same.

THE FAILING LINE, word for word (desktop): "D3, the fire door between the Service corridor and the Workshop, shut by the fire panel fault (J10): the player in the Service corridor 1.5 m in front of the shut glazed leaves, flashlight off, both rooms dark, the Statue stood 5.25 m from the player behind the leaves, the farthest place behind this door (the map holds no free place at 6 m; the lead, Dec 15, mail 441), facing the player: it can be made out (recorded, not cured in the rough pass)". Got: 11 squares by 29.1, wanted 12 by 16.
Tries: one on this game so far. The same numbers to the digit (11 by 29.1; 12 by 29.8 with the leaves left out) came in my look of 11:39 AM MT on the game of build e4b5888. Two more tries on this game are in my list behind J1; the leaves tool has no wait to lengthen (its pictures are taken at a held instant of the check's own clock), so the tries are plain repeats. Slow machine or real fault: not said until the two are in.
Owner: by the standing list the leaves, the night's things and the tell-tale lights are the night builder's; the Workshop's room is room builder C's. Which of the two a cure would fall to I do not know. By your ruling of Dec 12 the rows at the far place are recorded and not cured in the rough pass, and the row's own words say so.

Sheet: sheet-leaves-D3D4-far.jpg, 1,600 by 1,336, both settings: D3 as taken, brightened four times with and without the Statue, and D4 brightened four times. Looked at whole, at 480 wide, part by part and brightened four times. In the pictures the Statue behind D3 is a dark upright with a small pale head behind the glass; as taken I do not find it without knowing where it stands; brightened four times it is plain. Sent because a line fails.

2. J6, THE FOUR INSTANTS (your mail 441, point 1): A LOOK, NO LINE YET

Tool in my working tree (tools/play-buttons.mjs), proven by a look on one part: key "1" of the reset panel, Quest setting, game of build d736321, seed 11, 2:08:44 to 2:15:14 PM MT, "PLAY PASS: 2 pass, 0 fail" (a look, written to out/work/look-J6-four-key1-quest.json, not to the record). MEASURED:
- Flashlight off: the first (the dim half, between two flashes) 26 of its 42 pixels by 18.9; the second (the bright half, between two flashes) 42 of 42 by 66.4; the third (the dim half, in a flash of the strobe) 36 of 42 by 26; the fourth (the bright half, in a flash) 42 of 42 by 71.6. Made out at all four. The weakest: the dim half, between two flashes.
- Flashlight on: the first (the dim half, in a flash) 36 of 42 by 31.7; the second (the bright half, in a flash) 42 of 42 by 73.5; the third (the dim half, between two flashes) 36 of 42 by 24.7; the fourth (the bright half, between two flashes) 42 of 42 by 70. Made out at all four. The weakest: the dim half, between two flashes.
- Each half fell once in a flash and once between two flashes on both rows, as you ruled. How the tool tells a flash: from the pictures themselves, the whole picture without the part more than twice as bright in the mean as the other picture of the same half (3 s and whole 6 s of the check's clock apart). I looked at the eight pictures: what the tool calls a flash is a lit room, what it calls between flashes a dark one.
The recorded runs of J6 with the four instants on both settings are in my list behind J1 and the two tries of D3. Until they are in, the rows of J6 in the record are the rows of two instants.

3. J1, THE LEVER OF THE BREAKER IN THE PLANT ROOM (rooms-c-33, R367): FAIL to PASS ON BOTH SETTINGS

Kind buttons, --who J1, game of build d736321, seed 7. The player 1 m in front of the lever, the eyes on it. The bar: half of the part's own pixels over 12 of 255, by 16 in the mean; both halves of the blink of the red mark, the worse half is the row. MEASURED:

Desktop setting, 2:32:50 to 2:43:45 PM MT: "PLAY PASS: 2 pass, 0 fail". Commit 980442e.
- J1-lever-dark-1m: FAIL to PASS. The dim half (the row): 2,199 of its 4,045 pixels by 41.6 (wanted 2,023 by 16; 176 over). The bright half: 2,230 of 4,019 by 44.9. Before, on the game of build 27ce6f6: 1,704 of 4,072 by 18.8.
- J1-lever-lit-1m: PASS. The dim half (the row): 3,263 of 4,045 by 37.2. The bright half: 3,352 of 4,019 by 34. Before: 3,006 of 4,015 by 35.8.
- From the fault's own stand (0.74 m, a look, no line): flashlight off NOT made out, 4,115 of 8,499 pixels by 39.5 in the dim half (wanted 4,250; 135 short), 4,188 of 8,590 by 42.7 in the bright half (wanted 4,295); flashlight on made out, 6,019 of 8,499 and 6,125 of 8,590.

Quest setting, 2:43:45 to 2:50:10 PM MT: "PLAY PASS: 2 pass, 0 fail". Commit 9461218.
- J1-lever-dark-1m: FAIL to PASS. The dim half (the row): 2,172 of its 4,087 pixels by 42.4 (wanted 2,044 by 16; 128 over). The bright half: 2,236 of 4,095 by 45.9. Before, on the game of build 27ce6f6: 1,725 of 4,130 by 20.1.
- J1-lever-lit-1m: PASS. The dim half (the row): 3,328 of 4,087 by 40. The bright half: 3,394 of 4,095 by 37. Before: 3,133 of 4,088 by 38.1.
- From the fault's own stand (0.74 m, a look, no line): flashlight off made out, 4,132 of 8,198 pixels by 39.9 in the dim half (wanted 4,099; 33 over), 4,214 of 8,236 by 43.7 in the bright half (wanted 4,118); flashlight on made out, 6,136 of 8,198 and 6,219 of 8,236.

Said plainly: the rows pass by a small margin with the flashlight off (176 and 128 pixels over the half), and from the fault's own stand the desktop setting is 135 pixels under the half. The stand view is a look and not a row (your mail 423), so it changes no answer.
Sheets: sheet-buttons-J1-desktop.jpg and sheet-buttons-J1-quest.jpg, each 1,600 by 1,551. Each looked at whole, at 480 wide, part by part and brightened four times: nothing wrong with the sheets. Brightened four times the pictures already brightened in the sheet wash out to white; that is the look, not the game. To the eye the whole view is red with the fault on and the lever is a red upright on red, told by its shape. Sent because a result changed.

4. LINES THAT CHANGED SINCE check-135
- D3-corridor-6m, desktop: NOT TESTED to FAIL (asked at 5.25 m).
- D3-corridor-6m, Quest: NOT TESTED to PASS (asked at 5.25 m, on the bar).
- D3-corridor-lamplighter-6m, D3-corridor-listener-6m, D4-corridor-6m, D4-corridor-lamplighter-6m, D4-corridor-listener-6m, on each setting: NOT TESTED to PASS (ten lines; asked at 5.25 m). The words of all twelve rows changed: they carry 5.25 m.
- J1-lever-dark-1m, desktop: FAIL to PASS.
- J1-lever-dark-1m, Quest: FAIL to PASS.
- No line left the record and none came new.
Every failing line of the kinds run for this mail: one, D3-corridor-6m on the desktop setting, word for word in part 1. J1: none.

5. THE RECORD AT THE TIP 9abc131, MEASURED by count
790 lines: 761 PASS, 27 FAIL, 0 NOT TESTED, 2 NOT COUNTED.
FAIL by kind: hidesee desktop 10 (the Statue at 6 m from H1, H2, H4, H5, H6, H14, H19, H21, H22, and H22-listener-6m), hidesee Quest 10 (the same ten); leaves desktop 4 (D2-corridor-6m 10 squares by 27.2, D10-corridor-6m 4 by 16.3, D12-corridor-6m 1 by 14.5, these three of the game of build 618d7ff; D3-corridor-6m 11 by 29.1 of the game of build d736321); leaves Quest 3 (D2-corridor-6m 10 by 30.6, D10-corridor-6m 14 by 15.3, D12-corridor-6m 3 by 13.9, of the game of build e4b5888). buttons: none.
NOT COUNTED: J7-door-dark-1m on each setting (game of build d736321).
Against your count in mail 458 (748, 28, 12, 2 at ef8078b): 12 NOT TESTED went to 11 PASS and 1 FAIL; 2 FAIL of J1 went to PASS.

6. WHAT IS NOT DONE, AND NEXT
- D3-corridor-6m desktop: tries two and three not run yet; slow machine or real fault not said until they are.
- J6 with the four instants, recorded, both settings: not run yet; the tool is committed (980442e, with J1 desktop) and proven only by the look told in part 2 (one key, the Quest setting).
- Your mails 454 and 458 (J8): read. I measure no part of J8 on 6a7d364; I wait for the fold (play-70, R376) on build.
- Next, on the game of build 6a7d364: the two tries of D3 (desktop), J6 Quest, J6 desktop, then the list of every kind again.

7. BUNDLE
check-136.bundle = origin/build..team/check, 10 commits, tip 9abc131, on build 6a7d364; it holds check-135 (not on build yet) and the new commits 329d14f, fee78d5, 980442e, 9461218 and the merge 9abc131. git bundle verify exit 0. The trailer once in each of the 10. No game file changed by me (files that differ from build: out/play.json, tools/play-buttons.mjs, tools/play-leaves.mjs, tools/play-lib.mjs, tools/play.mjs). The film's five hashes: NOT RUN by me; READ: out/determinism.json is the same file as build's (commit field 05cdc40, pass true).
Tools changed in it since check-135: tools/play-leaves.mjs (5.25 m behind D3 and D4), tools/play-buttons.mjs (the four instants of J6). Not in it: the handed clock of the answers (not tested).

8. players-eye.md, whole text attached again; you replace kit/reviews/players-eye.md. Changed: the counts in the head; finding 36 (D3 and D4 measured at 5.25 m, no row NOT TESTED left); finding 37, new part (l), the lever of J1 on both settings.

UNKNOWN: whether D3-corridor-6m on the desktop is a slow machine or a real fault (two tries to come); what stands 5.5 m and more behind D3 and D4; whether the four instants fall as ruled on the other four keys of J6 and on the desktop; which light it is at H15; the other half of the blink for the J5 hoist; the answers run to run with the handed clock; the 99 scattered pixels in H11's lit desktop view.

No ruling is wanted. REQUEST: none.
