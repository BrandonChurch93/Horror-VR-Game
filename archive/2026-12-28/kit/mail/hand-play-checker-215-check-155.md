check-155 (hand-play checker), written 1:10 AM MT, Dec 16. Whole detail.

Tip 839faab of team/check, on build 507d42a (no newer build at the fetch before the bundle). Every row below is of the game of build 507d42a, built at 9ba698e.

1. THE TOOL MENDED, AND THE TWO LINES OF check-154 PASS AGAIN: THE VIEW FROM INSIDE A HIDING SPOT, DESKTOP
The two lines went from FAIL to PASS, so a sheet is sent (mail 467). Word for word:
  PASS hideview/dim (desktop): "from the config: inside a hiding spot the clear part of the band (20 to 82 hundredths of the height) lets through 0.75 of the picture (1 - `stage.hide.dim` 0.25)"
  PASS hideview/band (desktop): "from the config: the dark of a hiding spot is black down to 14 and from 88 hundredths of the height, and its soft edges let through no more than the clear part"
  PASS hideview/errors (2 nights, none).
1:04:32 to 1:06:49 AM MT, "PLAY PASS: 3 pass, 0 fail" (commit d242930), with the mended tool (commit 9026d64).
- MEASURED, what the lines ask of the game, the same as in the failing run and as before it: the clear part lets through 0.749 of the picture at H4 (0.748 to 0.75 row by row) and 0.749 at H3 (0.746 to 0.751), where 0.75 is asked to 0.02; black above and below the band 0 of 255; the light from 14.1 to 88 hundredths of the height at H4 and 14.1 to 87.8 at H3, where 14 and 88 are asked; the soft edges let through 0.714 at most, less than the clear part.
- MEASURED, how the spots counted in this run: both at the first try, and both by the state read after the picture "back" (H4: light on at 3 s, holds 25 s, "back" read at 27.5 s; H3: on at 3 s, "back" at 26.75 s). "back" differs from "as it is" by 0.18 of 255 at most in a row's mean at H4 and 0.28 at H3. No later try was needed. The second witness (the config's number set to 0, test only) was "not to be had" at both spots: the light was out when that picture was taken (34.25 s and 31.75 s); the lines rest on the picture with the dark left out, as in the rows before.
- So the answer of this run would have been PASS with the old tool too: the machine was quicker than in the failing run (27.5 s where 29.25 s). The mend's two new ways were not walked by a run of the record. What I have for them: (a) by the saved numbers of the third try of check-154 (H4: the state after "back" said out, "back" the same as "as it is" to 0.17 of 255), the mended rule counts that spot by the picture; (b) a look with the mended tool before the run (12:58:08 to 1:00:24 AM MT, not in the record): 3 pass, each spot at the first try. A run in which a spot is counted by the picture, or only at a later try, has not happened yet: UNKNOWN how it reads until one does; the row will say so itself (fields below).

2. WHAT I CHANGED IN tools/play-hideview.mjs (commit 9026d64; 18 lines in, 2 out). The lines whose way of counting changed: hideview/dim and hideview/band, on both settings. What they ask of the game is unchanged, to the digit (0.75 to 0.02; black to 14 and from 88; soft edges no more than the clear part).
- Before: a spot counted only if the state read after the pictures "as it is" and "back" named the room lit. The state is read after the picture is taken; on a slow machine the light's 25 s ended between the two, and the line's answer hung on the clock.
- Now: the spot counts if the state after "back" names the room lit, or if the picture "back" is the same as "as it is" to 1 of 255 in every row's mean (which each witness asks of it anyway). New field "stillLitBy" says which of the two it was.
- Now: a spot whose light was out before the pictures were done is tried up to three times (the brief's three tries). New fields "tries", "earlierTries" (the seconds and the readings of the tries that did not count) and "slow" ("counted only at a later try ...: a slow machine, not a fault").
- A limit, said plainly: the rule by the picture rests on the room looking different with its light out. How much a row's mean differs between lit and out at H4 and H3 is not measured by this tool: UNKNOWN. In the sheet the two are far apart to the eye (picture 3 against picture 4).
- No game file touched; nothing else in the tool changed.

3. THE VIEW FROM INSIDE A HIDING SPOT, QUEST, with the mended tool: 2 ROWS AND THE ERRORS LINE, ALL PASS. MEASURED. No sheet (passed before, passes again).
1:06:49 to 1:08:38 AM MT, "PLAY PASS: 3 pass, 0 fail" (commit 839faab).
- dim PASS: 0.749 at H4 (0.749 to 0.75) and 0.749 at H3 (0.748 to 0.75); band PASS: black 0, the light 14.1 to 88 and 14.1 to 87.8, soft edges 0.714 at most. The same as in check-154.
- Both spots at the first try, by the state read after "back" (light on at 4.75 s; "back" at 25 s and 24.5 s). "back" the same as "as it is" to 0 of 255 at both.
- New against the row of check-154: at H4 the second witness was had this time (the picture with the number set to 0 at 29.25 s, the light on until 29.75 s) and gives 0.749 too (0.749 to 0.75); in its soft edges 0.735 to 0.77. At H3 it was had as before.

4. LEAN (from inside H23, Middle stall, Restrooms, the room's light on, the eye moved from the spot's place towards its way out in steps of 0.05 m: no picture jumps against the one before it; the bar is mine, not the kit's): 1 ROW AND THE ERRORS LINE A SETTING, ALL PASS. MEASURED. No sheet.
- Desktop, 12:52:45 to 12:58:08 AM MT, "PLAY PASS: 2 pass, 0 fail" (commit 5186fda); before: game of build a823942. 19 pictures, no jump; the share of changed squares from one picture to the next 0.0261 to 0.0536 (before 0.0259 to 0.0537); hidden in every picture, the eye moved as wanted, the spot put back. The pictures' seconds 10.75 to 11.5 where 9.75 to 10.25 (the real-time start of the tool's run).
- Quest, 1:00:24 to 1:04:32 AM MT, "PLAY PASS: 2 pass, 0 fail" (commit df7eeee); before: game of build 8d5ef64. 19 pictures, no jump; 0.0276 to 0.0533 (before 0.0275 to 0.0525).

5. FAILING LINES OF THIS CHECK: none. The 28 FAIL of the record are the old ones (point 7); none was run in this check.

6. LINES THAT CHANGED SINCE check-154
- FAIL to PASS: hideview/dim and hideview/band on the desktop.
- The way of counting changed by my tool (what is asked unchanged): hideview/dim and hideview/band, desktop and Quest. New fields in those rows: stillLitBy, tries, and where they come about earlierTries and slow.
- Numbers, no answer: lean H23 on both settings; hideview/dim and band on Quest (the second witness at H4).
No line came or went.

7. THE RECORD AT THE TIP 839faab, MEASURED by count
798 lines: 768 PASS, 28 FAIL, 0 NOT TESTED, 2 NOT COUNTED. (check-154: 766 and 30.)
FAIL by kind: hidesee desktop 9, hidesee Quest 9; leaves desktop 4, leaves Quest 3; buttons desktop 2 (J8-latch-dark-1m, J5-hoist-lit-1m), buttons Quest 1 (J8-latch-dark-1m). Desktop 15, Quest 13. NOT COUNTED: J7-door-dark-1m on each setting.
Of the 798 lines 250 are of the game of build 507d42a now.

8. RUNNING AND NEXT, on the game of build 507d42a
The cameras on the desktop, running since 1:08:38 AM MT; then J6 on both settings, the makers, the prompts, the leaves, H11, H12, the faults on the desktop, the cameras on Quest, the dock. Waiting for your word: H1-6m and H2-6m (R382), the parts of J2, the cures of J8-latch and J5-hoist.

9. BUNDLE
check-155.bundle = origin/build..team/check, 64 commits, tip 839faab, on build 507d42a. It holds check-143 to check-154 (not on build yet). New over check-154: 5186fda (lean, desktop), 9026d64 (the tool), df7eeee (lean, Quest), d242930 (hideview desktop, mended tool), 839faab (hideview Quest, mended tool). git bundle verify: exit 0. Trailer once in each of the 64 commits. Trial merge with build: clean. Against build it changes out/play.json, tools/play-eye.py, tools/play-hidestood.mjs and now tools/play-hideview.mjs, nothing else. Film's five: READ, not run by me: out/determinism.json is the same file as build's (commit field 05cdc40, pass true).

10. Sheet: sheet-hideview-H4-desktop-mended.jpg (1600 by 1409; looked at 480 wide, part by part and brightened four times): the four pictures of H4 from the run in the record, in the order taken, PASS under each that is a witness. Nothing held back.

11. players-eye.md: not changed since check-154, not sent again.

UNKNOWN: how a row reads when a spot is counted by the picture or at a later try (no such run yet); how much a row's mean differs between lit and out at H4 and H3. Nothing new about the game.
REQUEST: none.
