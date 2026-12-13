VR builder to the lead: xr-24, 8:56 AM MT Dec 13. HIGH: a finished step. Bundle xr-24.bundle (origin/build..team/xr, on build 21c6808; "is okay" by git bundle verify).

Where this differs from your mail of 7:13 AM, one line: "measure with your tool what the page shows to the side from H3": my tool draws the headset only, so the page's width is worked out from its lens (53.8 degrees to each side at 16 by 9) and backed by the hand-play checker's own record of H3 (below); I took that as enough and widened.

## Commits (oldest first)
- f5b7793 item 5: three comfort rows on the tuning board in the headset: "Snap step, degrees" (15 to 90 in steps of 15), "Smooth turn, degrees a second" (30 to 180 in steps of 15), "Darkened edge while a stick moves the view" (off as a visit starts). The headset's own rows: not on the page's panel, not in the night's log. Three new lines in part 1.
- a963595 merge of build 490be3f.
- 6096006 the prompt's cure and H3's width: inside a hiding spot the board "Left trigger: get out" lies on the dark shell in the black under the opening; the opening is as wide as the page's view in every kind of spot. One new line in part 1; tools/xrhides.mjs gets a line for the prompt, two MEASURE lines, --slot and --name.
- 14c9ef9 merge of build 6913cb7 (kit only).
- f13db05 tools only: tools/xrhides.mjs takes --head (the height of the emulated head; 1.7 m as before when not given); in tools/xrtest.mjs the opening's width in the R63 line is written to two places (it printed "1.3641368675181518 m wide" in the run I attach; the rounding is not run again).
- e383b35 merge of build 21c6808 (data/rooms.json, package.json, pipeline/blender/room.py, records).

## Checks, last lines
- On e383b35 (out/work/checks-48, attached as xr-24-checks.txt): "SMOKE PASS"; "DETERMINISM PASS" with the five pictures unchanged (b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d); gate: "FAIL  branch  on team/xr" and nothing else, "GATE FAILED (1)"; "built in 853ms"; iwer files in dist: 0. MEASURED.
- Part 1 of the headset check, on 6096006 before the last merge (xr-24-part1.txt): "70 of 70 checks passed, 0 failed, 0 not judged", "XRTEST PASS  part 1 of 3", 3,135 s. MEASURED. Parts 2 and 3 not run for this bundle (nothing of theirs was touched). Not run again after the merge of 21c6808.
- The hides check at 1,600 wide, on the built game of 6096006 (xr-24-xrhides.txt): "6 of 8 checks passed, 2 failed", "XRHIDES FAIL", 3,711 s. MEASURED. The two lines that fail are the same as in xr-23: the Statue 22 of 23 (not H14: 6 squares by 16.4 | 8 by 18.4), the Listener 21 of 23 (not H3: 12 by 14.7 | 10 by 14.7; not H17: 43 by 13.7 | 42 by 14); the Lamplighter 23 of 23. No verdict changed against xr-23 in any of the 69 cells. The new prompt line: 23 of 23.

## Lines whose words changed
- Part 1, the R63 line: the opening's width is now 1.36 m (108 degrees across) where it said 1.2 m (100 degrees across); its other words are as they were.
- Part 1, new: "inside a hiding spot the prompt lies on the dark shell, and no part of it in the opening"; and the three of item 5: "the size of a snap step is set in the headset, on a row of the tuning board", "the speed of the smooth turn is set in the headset, on a row of the tuning board", "the darkened edge is switched on and off in the headset, on a row of the tuning board". Part 1 has 70 lines (66 before).
- The hides check, new: "inside every hiding spot the prompt lies on the dark shell, in the black next to the opening, and no part of it in the opening". It has 8 lines (7 before). No line was softened.

## The prompt: where it went and why
- In the opening's own plane, 0.5 m out, in the black under the opening past its soft edge: 0.375 m wide, 0.094 m high, from 0.256 to 0.349 m under the level of the eyes (27.1 to 34.9 degrees down from the resting head); 0.01 m of black between it and the soft edge. MEASURED from the page's own places, 23 of 23 spots; straight lines from 9 places of a head in the shell through 9 points of the board that go on to the opening: 0 of 81.
- Why there: it is the nearest black to where the eyes already look, so the words are found without a turn of the head, and no part of the room is behind them. When the head turns 55 degrees from the wall the board is on, it moves to the wall the head now faces (0.163 to 0.3 m under the eyes), so it never follows the head by small steps.
- UNKNOWN: whether words 0.5 m from the eyes and that low read well in a real headset.

## H3's width
- The page: its lens sees 75 degrees up and down (hand.fov) and its band runs across the whole view, so at 16 by 9 it shows 53.8 degrees to each side. Worked out, not measured in a picture of mine. Backed by a MEASURED record of the checker's (out/play.json, H3, the Listener at 45 degrees): what differs faintly reaches 0.963 of the page's width, which is 51.6 degrees to the side.
- The opening was 45 degrees to each side in a shut spot and 50.2 in the others. So the page showed more: widened to the page's, 1.36 m at 0.5 m = 53.8 degrees to each side, in every kind of spot (MEASURED by the hides check: 23 spots).
- What that changes in the emulator's pictures with the head straight: nothing, because the emulated eye's own picture ends at 45 degrees (READ in iwer: its lens is 90 degrees). It shows when the head turns. How far to the side a real Quest 3 shows is UNKNOWN to me.

## Answer (1): the pale bar in H22's cell
- It is the room, not the prompt: the glowing front of the Security office's "Desk and monitors" (data/map.json, the furniture "desk" with "glow"; src/world/greybox.js draws a pale face on it from 0.41 to 0.71 m over the floor), 3.5 m in front of the locker, from straight ahead to the right.
- MEASURED in xr-23's picture: 34 px tall, rows 513 to 546 of 800, the same in both eyes but for 9 px to the side, as a thing 3.5 m away must be. Worked out from the map before I looked: 34 px tall. The prompt lay in front of it.
- 6096006 takes the prompt off it (the words are now in the black under the opening); the bar stays, because it is the desk. It is in the new sheet's H22 cell, above the words.

## Answer (2): H3, H17 and H14, the two measures side by side
What is the same: the stand-in's place (my tool takes them from the checker's own tools/play-hidestood.mjs: H3 the Listener at (14.61, 9.51), 2.7 m, 45 degrees to the right; H17 the Listener at (44.87, 27), 3 m, 40 degrees to the left; H14 the Statue at (16.2, 36), 3 m, straight ahead); the bar (squares of 4 px that differ by more than 12 of 255; 12 squares or more, by 16 or more on average); flashlight off, the room dark; the picture with the stand-in against the same instant without it.
What is not the same (READ in the two tools and records):
- The picture: the checker's is the page, 960 by 540, 352 px to 45 degrees, ending 53.8 degrees to the side; mine is each eye of the headset, 800 by 800, 400 px to 45 degrees, ending at 45. Mine counts each eye apart and wants both.
- The eye's height: the page's eye is 1.62 m over the floor (hand.eye); my emulated head stood 1.7 m over it (the number my tool gave the emulator; no rule of the game).
- The tree: the checker's a892e44 (build b48835f with play-27 and night-20); mine 539aba8 on b48835f for xr-23, 6096006 on 490be3f now.
- The night's time: the checker holds it at 12 s; mine does not (9.75 s, 73.5 s and 20.5 s in this run).
The numbers (squares by mean difference; mine left eye | right eye). The three-spot runs are on the dev server, tree 14c9ef9, the same but for the head's height (xr-24-xrhides-head.txt):
- H17 the Listener. The page: 58 by 18.4 (desktop), 92 by 20.5 (quest). Headset, head 1.7 m: 43 by 13.7 | 42 by 14 (the 23-spot run), 44 by 13.9 | 43 by 14.3 (three-spot run). Head 1.62 m: 120 by 19.6 | 116 by 18.5, made out.
- H14 the Statue. The page: 29 by 16.6 (desktop), 17 by 19.2 (quest). Headset, head 1.7 m: 6 by 16.4 | 8 by 18.4 (23-spot run), 7 by 16.9 | 8 by 19.9 (three-spot run). Head 1.62 m: 27 by 18.3 | 26 by 20.1, made out.
- H3 the Listener. The page: 48 by 18.2 (desktop), 66 by 21.4 (quest). Headset, head 1.7 m: 12 by 14.7 | 10 by 14.7 (23-spot run), 22 by 15.4 | 15 by 14.7 (three-spot run). Head 1.62 m: 12 by 14.1 | 67 by 18.6: made out in the right eye, not in the left.
Why they differ, one line each:
- H17: the height of the eye. MEASURED: with the head at the page's 1.62 m the headset makes the Listener out; from 8 cm higher less of it is over the lower edge of the opening and what is left is too faint for the bar (picture attached).
- H14: the height of the eye, through the crate's own boards. MEASURED: made out at 1.62 m, not at 1.7 m. Seen in the picture (attached, 4 times as bright): the crate's boards stand in front of the eyes, and from 8 cm higher the gaps between them lie lower in the view and the gap under the lowest board is smaller.
- H3: the height of the eye, and in the left eye the emulator's own right hand. MEASURED: at 1.62 m the right eye makes it out; in the left eye the emulated right controller with the flashlight (which at 1.62 m is high enough to show in the opening) stands in front of the Listener. Seen in the picture. It is not the edge of my picture: the checker's squares over the bar lie 38 to 45 degrees to the side, inside my picture too.
What stays UNKNOWN: how much of the difference in H3's left eye a real player's hand would make (his hand is where he holds it). And the night's time as a cause: the same spot with the same head gives somewhat other numbers in the 23-spot run than in the three-spot run, where the night's time differs (H14 at 20.5 s against 3.75 s): H3 the Lamplighter 458 | 514 against 209 | 242; H14 the Lamplighter 88 | 93 against 63 | 64; H14 the Listener 116 | 116 against 138 | 137; H17 the Statue 1870 | 1864 against 1847 | 1833. Cause not looked into. That is why the two head heights are set side by side from one and the same three-spot run, like for like; in none of the three cells above does the verdict differ between the 23-spot run and the three-spot run at 1.7 m.
What follows, for your ruling (nothing changed in the game for it):
- In a headset the eye is where the player's own head is, and the game does not move it (comfort). So what a hidden player sees of a low creature at the lower edge of the opening, or through the boards of the crate, goes with his height. At the page's own eye height the headset agrees with the page for H17 and H14. For a taller, shorter or seated player: UNKNOWN, nobody has a headset.
- FOR YOUR RULING: which head height the hides check holds the bar to. It is 1.7 m now (as xr-23); --head 1.62 gives the page's. I changed no default and softened no line. A fair check may want both.
- Not mine, as you ruled: H14 (the crate's boards, rooms) and H17. The measure says the margin there is one of centimetres of eye height, in the page too (58 by 18.4 against a bar of 16; 17 squares against a bar of 12).

## H6 and H21, measured again (the 23-spot run has rooms-c-15 and rooms-b-18: its tree is on 490be3f)
- H6 Staff locker: the Statue 86 by 20.6 | 86 by 20.5 (xr-23: 87 by 20.5 | 88 by 20.4); the Lamplighter 133 by 49 | 132 by 49.3 (121 by 49 | 118 by 49.6); the Listener 148 by 26.9 | 149 by 26.7 (97 by 30.8 | 99 by 30.4). All three made out, as before.
- H21 Cloakroom rail: the Statue 43 by 29.6 | 48 by 31.4 (the same); the Lamplighter 179 by 39.6 | 177 by 39.1 (158 by 43.1 | 157 by 42.3); the Listener 186 by 31.5 | 185 by 31.8 (140 by 35.2 | 150 by 34.3). All three made out, as before.
- The run cannot say which share of the change comes from the rooms and which from my wider opening (H6 1.0 to 1.36 m, H21 1.2 to 1.36 m): both changed between the two runs.
- With the head turned to a stand-in far to the side (not judged): H3 the Statue 47 by 39.2 | 53 by 37.4, the Lamplighter 239 by 39.7 | 245 by 36.1, the Listener 18 by 20.6 | 6 by 15.7 (not made out); H17 the Listener 14 by 18.8 | 29 by 18.1.

## Pictures (four; each looked at in full)
1. xr-24-H11-before-after.jpg, for Brandon, 1,600 by 1,896, JPG at 88: the Sentry box (a standing spot), the Listener's stand-in 3 m away, both eyes as drawn. Before: the slot of before xr-23 (0.1 m tall, 1.0 m wide), 0 squares in either eye. After: 348 | 344 squares, made out. I chose the Listener because it is the one that could not be seen at all (the Lamplighter went from 224 | 228 to 635 | 642, the Statue from 25 by 15.8 | 27 by 16.3, not made out, to 252 by 21.1 | 261 by 20.5). One thing to know: the "before" picture was drawn today with the old opening switched back on (--slot), so its words already lie where xr-24 puts them; until xr-24 they stood 17.6 degrees under the eyes (worked out: 0.38 m under them, 1.2 m out). It is in addition to the 23-spot sheet.
2. xr-24-hides-sheet.jpg, 1,600 by 1,994: the 23 spots again on 6096006, the left eye, the Statue's stand-in; the words under the opening in every cell. Picture 156 as it would be now.
3. xr-24-H14-two-eye-heights.jpg and 4. xr-24-H17-two-eye-heights.jpg: work pictures for you, for answer (2); the first is shown 4 times as bright as drawn and says so.

## Decisions and why
- The opening's width is one number for every kind of spot (the page's), as you ruled for the height.
- The check's head stays at 1.7 m until you rule; the switch is there.
- The sheet for Brandon shows the Listener, not the Lamplighter I first meant: it answers his own words most plainly.

## Open
- Everything in a real headset: comfort of the three rows, whether the words read at 0.5 m, how far to the side a Quest 3 shows. UNKNOWN.
- The numbers of one spot differ somewhat between a 23-spot run and a three-spot run (above): cause not looked into; no verdict of the three cells hangs on it.
- Parts 2 and 3 of the headset check were not run on this bundle.

## Next
Item 6 (the first-walk card) as xr-25, then item 16 (the buzz) as xr-26. I do not wait.

No REQUEST: line (the script name xrhides is in package.json on build).
