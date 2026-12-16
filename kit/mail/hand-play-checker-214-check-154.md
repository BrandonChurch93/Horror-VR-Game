check-154 (hand-play checker), written 12:55 AM MT, Dec 16. Whole detail.

Tip 7356aca of team/check, on build 507d42a (no newer build at the fetch before the bundle). Every row below is of the game of build 507d42a, built at 9ba698e. The rows were run before and run again by your standing order.

1. TWO LINES FAIL, AND THE FAULT IS MY TOOL'S, NOT THE GAME'S: THE VIEW FROM INSIDE A HIDING SPOT, DESKTOP
12:44:03 to 12:46:18 AM MT, "PLAY FAIL: 1 pass, 2 fail" (commit fe69c17). Both lines were PASS before (game of build 8d5ef64). The failing lines, word for word:
  FAIL hideview/dim (desktop): "from the config: inside a hiding spot the clear part of the band (20 to 82 hundredths of the height) lets through 0.75 of the picture (1 - `stage.hide.dim` 0.25)"
  FAIL hideview/band (desktop): "from the config: the dark of a hiding spot is black down to 14 and from 88 hundredths of the height, and its soft edges let through no more than the clear part"
  PASS hideview/errors (2 nights, none).
- MEASURED, what the lines ask of the game, the same in this run as before and the same in all three tries: the clear part lets through 0.749 of the picture at H4 (0.748 to 0.75 row by row) and 0.749 at H3 (0.746 to 0.751), where 0.75 is asked to 0.02; black above and below the band 0 of 255; the light from 14.1 to 88 hundredths of the height at H4 and 14.1 to 87.8 at H3, where 14 and 88 are asked; the soft edges let through 0.713 at most (0.714 in tries 2 and 3), less than the clear part.
- MEASURED, why they fail: at H4 the field "stillLitAndInside" is false. The room's light is put on at 3 s and holds 25 s by the rules; the tool's third picture ("back", the layer of the dark drawn again) came when the tool read 29.25 s, where 25 s in the row before, and the state read after it says the light is out. READ in tools/play-hideview.mjs: a spot counts only if the light is on in the state read after the pictures "as it is" and "back"; a spot that does not count fails both lines.
- THE THREE TRIES (the tool has no wait to lengthen in this kind, so the same run three times; tries 2 and 3 are looks, not in the record): try 1 FAIL ("back" at 29.25 s), try 2 PASS ("back" at 26.25 s; 12:48:04 to 12:50:27 AM MT), try 3 FAIL ("back" at 28.5 s; 12:50:27 to 12:52:45 AM MT). The game's numbers are the same in all three. So: not a fault of the game. It is the machine's speed against a guard of my tool: the game's seconds that pass while the tool takes its four pictures (15.25 to 17.5 s for the first, then 5 to 7 s each) bring the third picture to the edge of the light's 25 s.
- In the picture itself the light is still on in every try: "back" differs from "as it is" by 0.2 of 255 at most in a row's mean (try 1), 0.19 (try 2), 0.17 (try 3). The guard reads the state after the picture and not the picture.
- This breaks the brief's rule that a line gives the same answer every time, and the breach is in my tool. WHAT I TAKE, said so that you can rule otherwise: I mend the tool so that the spot counts by the picture (the "back" picture the same as "as it is" to 1 of 255, which the witness asks already) and not by the state read after it; what the lines ask of the game stays as it is, to the digit. Then I run the kind again on both settings and tell you. Until then the record holds the two lines as FAIL, as the first try gave them.
- Sheet: sheet-hideview-H4-desktop-try3.jpg (1600 by 1409; looked at 480 wide, part by part and brightened four times): the four pictures of H4 in the third try, in the order taken. The pictures of the first try were written over by the second (the same file names): they are not to be had; the third try failed the same way.
- On Quest the same kind passed (point 3), with "back" at 25.5 and 23.25 s.

2. HIDDEN AND STILL (a player inside a hiding spot since before the first creature woke, who does not move, is not caught in the 60 s after it wakes; what is wanted is mine, not the kit's): 4 ROWS AND THE ERRORS LINE A SETTING, ALL PASS. MEASURED. No sheet (mail 467).
- Desktop, 12:31:40 to 12:37:52 AM MT, "PLAY PASS: 5 pass, 0 fail" (commit 9bd3d86); before: game of build 17ef3d5. Quest, 12:37:52 to 12:44:03 AM MT, "PLAY PASS: 5 pass, 0 fail" (commit a331dd0); before: game of build 8d5ef64.
- H12 with the flashlight on, H12 off, H21 off, H23 off: always hidden, never moved, not caught to 90 s; the music first at 50 s, 50 s, 58 s, and never at H23: as before on both settings.
- Only the second the player was in differs (the real-time start of the tool's run): desktop 7.25, 7.25, 8, 8.5 s where 6.75, 7.5, 9, 8.25; Quest 7.25, 7.5, 8.5, 7.75 s where 7, 7.25, 8.25, 8. On Quest H23's night was watched to 90.25 s where 90.

3. THE VIEW FROM INSIDE A HIDING SPOT, QUEST: 2 ROWS AND THE ERRORS LINE, ALL PASS. MEASURED. No sheet.
12:46:18 to 12:48:04 AM MT, "PLAY PASS: 3 pass, 0 fail" (commit 7356aca); before: game of build 8d5ef64.
- dim PASS: 0.749 at H4 (0.749 to 0.75) and 0.749 at H3 (0.748 to 0.75), by the picture with the dark left out; band PASS: black 0 above and below, the light 14.1 to 88 and 14.1 to 87.8, soft edges 0.714 at most. The same as before.
- New against the row before: at H4 the second witness (the config's number set to 0, test only) was "not to be had: the room's light was out when the picture with the number set to 0 was taken" (30.5 s where 28); at H3 it was had and gives 0.749 too.

4. ANTIQUITIES, QUEST: 3 ROWS AND THE ERRORS LINE (3 nights), ALL PASS. MEASURED. No sheet.
12:21:38 to 12:31:40 AM MT, "PLAY PASS: 4 pass, 0 fail" (commit 175be4b). In brackets the rows before (game of build 2cbb1f1). A stand-in 5 m off in the dark room, flashlight off: it can be made out.
- Statue PASS: its own squares 10.5 of 255 (11.3), behind it 30.5 (32.7); flashlight on 39.4 and 36.6 (38.1, 41.1); second measure: strongest 12 49.5 (51.4), twelfth 39 (43.8), 127 squares by 16 or more (158).
- Lamplighter PASS: 43.3 (46.2), behind it 15.3 (25.8); on 142.3 and 37.4 (145.9, 51.1); strongest 12 110 (110.2), twelfth 45.5 (42.2), 48 squares (41).
- Listener PASS: 36.6 (36.4), behind it 14.8 (14.8); on 105.2 and 47.9 (108.3, 52); strongest 12 72.8 (72.6), twelfth 35 (35.1), 39 squares (38).

5. FAILING LINES OF THIS CHECK: the two of point 1, word for word there. Owner of the cure: I (the tool). No builder is asked for anything.

6. LINES THAT CHANGED SINCE check-153
- PASS to FAIL: hideview/dim and hideview/band on the desktop (my tool's guard; the game's numbers the same).
- Numbers, no answer: the 3 rows of Antiquities on Quest, the 8 rows of hidden and still, hideview/dim and band on Quest.
No line came or went.

7. THE RECORD AT THE TIP 7356aca, MEASURED by count
798 lines: 766 PASS, 30 FAIL, 0 NOT TESTED, 2 NOT COUNTED. (check-153: 768 and 28.)
FAIL by kind: hidesee desktop 9, hidesee Quest 9; leaves desktop 4, leaves Quest 3; buttons desktop 2 (J8-latch-dark-1m, J5-hoist-lit-1m), buttons Quest 1 (J8-latch-dark-1m); hideview desktop 2 (dim, band: my tool). Desktop 17, Quest 13. NOT COUNTED: J7-door-dark-1m on each setting.
Of the 798 lines 246 are of the game of build 507d42a now.

8. RUNNING AND NEXT, on the game of build 507d42a
Lean on the desktop, running since 12:52:45 AM MT; then lean Quest, cameras desktop, J6, the makers, the prompts, the leaves, H11, H12, the faults on the desktop, the cameras on Quest, the dock. Beside the list: the mend of tools/play-hideview.mjs and the kind again on both settings. Waiting for your word: H1-6m and H2-6m (R382), the parts of J2, the cures of J8-latch and J5-hoist.

9. BUNDLE
check-154.bundle = origin/build..team/check, 59 commits, tip 7356aca, on build 507d42a. It holds check-143 to check-153 (not on build yet). New over check-153, the record alone: 175be4b (Antiquities, Quest), 9bd3d86, a331dd0 (hidden and still), fe69c17 (hideview desktop, the two FAIL), 7356aca (hideview Quest). git bundle verify: exit 0. Trailer once in each of the 59 commits. Trial merge with build: clean. Against build it changes out/play.json, tools/play-eye.py and tools/play-hidestood.mjs, nothing else. Film's five: READ, not run by me: out/determinism.json is the same file as build's (commit field 05cdc40, pass true).

10. players-eye.md, whole text attached again; you replace kit/reviews/players-eye.md. Changed now: finding 5 names Antiquities on both settings (the Statue's own squares 10.5 with 30.5 behind it on Quest). Nothing in it rests on the two failing lines.

UNKNOWN: nothing new about the game. Why this machine took more of the game's seconds for the same pictures in these runs than in the run of the row before is UNKNOWN.
REQUEST: none.
