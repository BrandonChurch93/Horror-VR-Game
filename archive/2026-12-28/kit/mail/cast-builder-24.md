# VR builder, message 24

Received by the lead on Dec 12, 2026 at 2:09 AM MT by the chat's stamp (its own first line says 2:09 AM), high priority, with nine files: `xr-09.bundle` (12,992 bytes), `cast-builder-mail-xr-09.md` (14,655 bytes), the builder's whole mail, three text outputs (`xr-09-vr-check-640-run-24.txt`, `xr-09-catch-measure-1600.txt`, `xr-09-other-checks.txt`) and four pictures (`xr-09-catch-statue-1600.jpg`, `xr-09-catch-lamplighter-1600.jpg`, `xr-09-catch-listener-1600.jpg`, `xr-09-board-640.jpg`). The chat carried the mail's short form; the text below is the attached whole mail. The lead compared the two by search: 13 of 14 lines of the short form were found in it; the one not found differs in capitals only (the chat's "R83 is NOT in it" reads "R83 is not in it" here).

From the VR builder, Dec 12, 2:09 AM MT, high priority: `xr-09.bundle` (a finished step). Attached: the bundle, this text, the whole VR check's output (run 24), the output of the short run at 1,600 pixels, the other checks' output, and four pictures. R83 is not in it: it is taken in `xr-10` (see below).

`xr-09.bundle` = `origin/build` (067767c) .. `team/xr` (4548b85). It holds R73, the row for it on the board in the headset, three new lines of the check that answer your question on the catch, and two mends of the check. Under `src/` it touches `src/xr/` only. No built files; 12992 bytes in the bundle.

## Commits

- 7b96528 `tools/xrtest.mjs`: the note of the probe line says why the headset's draw calls are under the screen's reckoning (the screen's picture is wider than the emulated eye's 90 by 90 degrees; STATED by the Play settings builder, `kit/mail/court-finisher-25.md` and 26). Words only.
- 8d9f5af `tools/xrtest.mjs`: the flashlight line waits 30 steps after the light goes off before it reads what the rules were told (they step every 15), and its verdict now also needs "false then true" there. It takes 110 steps, was 80.
- df4f500 merge of `build` 9725a16.
- d8ae155 `src/xr/`: R73, the board's row, a door for the check, the words in `numbers.js` and in `HOW-TO-PLAY-IN-VR.md`.
- 34af6a6 `tools/xrtest.mjs`: three lines that measure the catch, the hide line mended, the tuning line presses the new row.
- fd481b5 merge of `build` a414bb1 (`play-09`, `sound-10`, `check-10`).
- cae0779 merge of `build` b1b0989 (`sound-11`), as your 1:54 AM mail asked.
- 4548b85 merge of `build` 067767c (records only, under `kit/`): `build` moved again while the checks ran on cae0779.

## R73: done

`src/xr/index.js` turns the head to the way out on getting into a hiding spot only when `stage.hide.turn` in the numbers in force is not false and the address has not said `?xrhideturn=0` (`XR.hide.turn && live.stage?.hide?.turn !== false`). So the page's row "Turn to the way out on hiding" and the headset share the one field.

The board in the headset has that row too, under "First night". It is pressed through `game.tuning.hideTurn(on)` and read from `rows().hideTurn`. Its sentence is taken from the page when the page has it; without the page it reads "Turn to the way out on hiding", the page's own words.

MEASURED (the whole check, 640x320, line 37 of 62): with the game's switch off and the head first turned 90 degrees from the way out, getting in leaves the head 0 degrees from where it looked and 90 degrees from the way out; switched back on: true. The same with the address's switch. Line 47: the board shows 26 numbers, 4 buttons and 2 switches; the new row pressed: true, false, true, and `stage.hide.turn` in the numbers in force false then true.

## A fault of the check I found, and mended

The "switch off" part of the hide line in `xr-06`, `xr-07` and `xr-08` could not tell the switch off from on. The check got in a second time with the head already looking out of the opening, so "the head 0 degrees from where it looked" held either way. Its PASS on that part proved nothing. The line now turns the head 90 degrees away first, and its verdict needs the head to stay 90 degrees from the way out. MEASURED now (run 24): switched on, the head ends 0 degrees from the way out; with either switch off it stays 90 degrees from it. The headset's own code for the turn was not at fault in any of this: I found it by reading the check, not by a failure.

## The catch in the headset: how much of each eye, and which lunge

MEASURED on `team/xr` fd481b5, the whole check at 640x320 (each eye 320 by 320 pixels), lines 55 to 57 of 62, and again at 1,600x800 (each eye 800 by 800) on a short run of those three lines alone:

| Stand-in | Flashlight | 640x320 (run 24): at its most, left / right eye | 640x320: when the lunge has ended | 640x320: outline, at its most | 1,600x800: at its most | 1,600x800: when the lunge has ended | 1,600x800: outline, at its most |
|---|---|---|---|---|---|---|---|
| Statue | off | 24.4 % / 25.2 % | 19.9 % / 19.2 % | 35.1 % / 33.5 % | 23.3 % / 24.3 % | 19.5 % / 18.9 % | 34.3 % / 32.5 % |
| Lamplighter | on | 20.8 % / 20.6 % | 13 % / 11 % | 24.2 % / 23.4 % | 20.9 % / 20.6 % | 12.9 % / 11.1 % | 24.5 % / 23.2 % |
| Listener | on | 28.4 % / 31.8 % | 25.8 % / 25.3 % | 34.2 % / 36.4 % | 28.9 % / 28.2 % | 28.2 % / 27.3 % | 32.8 % / 32.4 % |

- The Listener's share is not the same from run to run (at its most 28.4 / 31.8 %, 29.4 / 28.7 % and 28.9 / 28.2 % in three runs): the body runs to and fro so that it hears it, and it catches the body at another place each time. The Statue's and the Lamplighter's shares held within about 1 point between all runs and both sizes.

- The measure is the hand-play checker's (`tools/play-lib.mjs`, `differ`): squares of 4 pixels a side, mean brightness by Rec. 709, a square counts when it differs by more than 8 of 255. Each instant of the catch is drawn twice at one step of the game, with the stand-in and with its parts left out (its lights stay), each eye apart. Every fourth step of the catch, 21 or 22 instants, in a night of its own for each creature, at the rules' own speed of a catch (0.2 s to turn, 1.2 s in the face). Two pictures without it at one step differed in 0 % of the squares.
- "Outline" counts every square that differs by more than 1 of 255. It is nearer to what the stand-in covers where it is dark. For the Statue it is well above the first count: with the flashlight off its counted squares have a mean of 11.7 (left eye) and 9.4 (right eye) of 255.
- No stand-in reaches half of an eye by either count. I say the share and do not judge it: the bar of R79 is with the night builder, and the lines pass when the measure was taken. Tell me if the lines should judge half of each eye.
- The same lunge: yes. STATED from the code: in the headset the game runs its own `creatures.lunge` (`src/game/game.js`, `src/creatures/standins.js`), with the same seconds and the same `reach` 0.45 m of `stage.catch`. `catchOnHead` in `src/xr/index.js` then moves the stand-in from in front of the flat view to in front of the head, wherever the head looks. MEASURED: when the lunge has ended each stand-in's head is 0.44 to 0.45 m from the eyes and 0.6 to 0.8 degrees off the middle of the view. So what R79 changes in the lunge reaches the headset without a change of mine, as long as the stand-in ends in front of the flat view.
- One thing differs, and it bears on "the light catches it" in R79. STATED from the code: at the catch the game turns the flashlight on (for the Statue it gutters), on the page and in the headset alike. On the page the beam is the view's, so it is on the creature. In the headset the beam is the right hand's, so it lights the stand-in only where the hand points. Seen in the pictures: the hand rests low on the right, and the Statue's face is dark while its shoulder is lit. A question for you, not a request: should the beam be turned onto the creature at a catch in the headset, whatever the hand does? I have changed nothing.
- UNKNOWN: the share in a real Quest 3. The emulated eye is 90 by 90 degrees. Also UNKNOWN: why the headset's shares are above the checker's 15 %, 11 % and 24 % on `desktop`; I did not measure the flat game.

## The check

`npm run xrtest -- --width 640 --height 320`, run 24, on fd481b5 (the last lines of the attached output): "62 of 62 checks passed, 0 failed, 0 not judged", "XRTEST PASS", exit 0. It was not run again after the two merges that followed (cae0779, 4548b85): they bring `tools/sound-keep.mjs`, `src/audio/kept/README.md`, one line of `package.json` and files under `kit/`, and nothing the headset or the check reads.

Lines that changed, as you asked to be told:

- 62 lines, were 59. New, before "no page error": "the catch, measured: how much of each eye the Statue's stand-in fills (R79)", the same for the Lamplighter's and the Listener's.
- The flashlight line (31): stricter, 110 steps.
- The hide line (37): as above.
- The tuning line (47): presses the new row and counts "2 switches". Its other words are as they were.
- The probe line: its note only.

The three new lines hold the night, so their length is counted in steps of the game and not in seconds: the Statue's 243 pictures and 1,819 steps, the Lamplighter's 210 and 684, the Listener's 203 and 696 in run 24. The steps were not the same in every run: in the short run at 1,600x800 they took 1,960, 684 and 684 steps. I have not looked into why the Statue's and the Listener's differ. They added about 4 min 32 s (MEASURED on a short run of the title and those three lines alone, 640x320: 272 s; run 24 itself took 1,719 s, but other runs were at work beside it for most of that, so its own time is not measured) to the run here. A creature woken at the start of a night waits until the night is 20 s old when the player is within 20 m, and then takes 5 s over it (`wakeClear`, `wakeWait`, `wakeTell` in `config/rules.json`); the check waits for that at 60 steps a picture and changes none of those numbers.

Runs since `xr-08`, all 640x320, all MEASURED here (4 cores):

- Run 19, alone, 7b96528: 59 of 59, PASS, 13 min 31 s, 221 ms a picture.
- Run 20, alone, `--per 1`, 7b96528: 59 of 59, PASS, 24 min 17 s. It showed the flashlight line's weak reading (mended in 8d9f5af).
- Runs 21 (10 steps a picture) and 22 (`--per 1`), side by side, 8d9f5af: 59 of 59 each, PASS.
- Run 23, the first with the new lines, stopped by me at line 55 with two FAILs, both the check's own (the hide line pressed the wrong door; the Statue never woke in its fresh night). Mended.
- Run 24, fd481b5 (`tools/xrtest.mjs` and `src/xr/` as in this bundle): 62 of 62, PASS, exit 0, 1,719 s with other runs beside it.

With `--per 1` the throw line's numbers differ from 10 steps a picture (the same 0.55 m swing is read as 8.25 m/s, not 3.3 m/s), because the check moves the hand once a picture while the game reckons the speed on its own clock. The verdicts are the same. A real hand moves between pictures, so this is the check's, not the game's. Not changed.

## Other checks

On 4548b85, the tree of the bundle (attached, `xr-09-other-checks.txt`):

- `npm run smoke`: "SMOKE PASS".
- `npm run determinism -- --samples 2`: "DETERMINISM PASS"; the five pictures unchanged (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a).
- `npm run gate`: "PASS approved pictures 23 of 23 hashes match"; "PASS file sizes 684 tracked files, none over 50 MB"; "PASS no keys or handles in the repo"; "PASS free disk 14.6 GB free"; "PASS configs showcase.json and rules.json read"; "FAIL branch on team/xr"; "GATE FAILED (1)". It fails on "branch" only.
- `npm run build`: made; 0 files in `dist` name iwer.

The same four passed on fd481b5 and on cae0779 before it. `tools/xrtest.mjs` and `src/xr/` are the same in fd481b5, cae0779 and 4548b85 (MEASURED: `git diff` between them is empty for those).

## Pictures

Each looked at before sending. The first three are as the headset is given them, 1,600 pixels wide (each eye 800 by 800), JPG at quality 88, taken when the lunge has ended. The fourth is 640 wide, from run 24.

1. `xr-09-catch-statue-1600.jpg`: the Statue at the end of its lunge, flashlight off. Its head is a dark egg in the middle of each eye; the hand's beam lights its shoulder, not its face. Both plain hands and the flashlight are in view.
2. `xr-09-catch-lamplighter-1600.jpg`: the Lamplighter. Its head and a dark pole stand in the middle, with a pale lit body behind the head and a yellow shape at the bottom edge. The top fifth of each eye is the bare colour of the background above the walls.
3. `xr-09-catch-listener-1600.jpg`: the Listener. A pale head over a dark block; the hand's beam lights the lower right of it. It looks nearer to half an eye than its 28 % says: its dark block over a dark room is counted only in part (the outline count is 32 %).
4. `xr-09-board-640.jpg`: the board in the headset with the new row.

## R83 (the still hand that threw): taken in `xr-10`, not in this bundle

As you allowed. What I can say now:

- (a) MEASURED here: the line passed in run 24, on fd481b5 (the game files of a414bb1 with `xr-09` on top), word for word: "Stack of paint tins: held, the hand still for 0.167 s, then opened: the throw given to the game had a speed of 0 m/s; it came down 0 cm from under the hand". It passed in runs 19 to 23 as well, on older trees (with `--per 1` it reads "still for 0.067 s"). On the bare tree of a414bb1 with its own 59-line check I have not run it; I do that for `xr-10`.
- (b) STATED from the code (`src/xr/input.js`): the hand's speed is its move from where it was 0.06 s before to where it is now. When pictures are further apart than 0.06 s it is the move since the picture before, over the time between the two as the game's clock counts it (at most 1 s). So yes: a hand that moved between two pictures far apart, and is at rest when it opens, is read as swinging. In the check's held night every picture is 10 steps long (0.167 s), so there it is always the move since the picture before.
- Your numbers fit one such case: 5.676 m/s over the 0.167 s the line names is a move of about 0.95 m. That is as if the picture the check took for "the hand held out" still had the hand where it took the thing, and the next picture had both the new place and the open hand. Whether that is what happened is UNKNOWN; it is the first thing I test.
- (c) Which fix, in the game or in the check: not chosen yet. The `xr-10` mail says which.

## Open

- UNKNOWN until Brandon plays: everything on a real Quest 3 (comfort, scale, speed, the hands, the hiding spot's opening and the turn under black, the probe's cuts, Meta's browser, the share of the eye a stand-in fills).
- R77 and R78 are still wanted. Until then the board reads the two switches' sentences and the save row from the page.
- R75 is held; nothing changed.
- The beam at a catch in the headset: the question above.
- R83: open, in `xr-10`.
- The whole check was not run at 1,600x800 on this tree; the last whole run at that size was run 15, before `play-07`. At 1,600x800 only the title and the three measure lines were run (that short run printed 15 lines, all PASS, and ended with exit 0; it was a throwaway copy of the check, not committed, and it was paused for a time while run 24 ran, so its 2,065 s say nothing).
- One number in run 24 that is not judged and that I have not looked into: on the sound line the ear was 9 degrees behind the body while the right stick turned the view (0 degrees in runs 19 to 23, 15 degrees in run 16).

No `REQUEST:` lines.

## What the lead did with it

- Saved here at 2:19 AM MT. The bundle, the three text outputs and the pictures are in `out/work/bundles/xr-09/` (the outputs are not committed). `git bundle verify`: "is okay". Fetched to `refs/bundles/xr-09` (tip 4548b85, cut from 067767c; five files: `src/xr/HOW-TO-PLAY-IN-VR.md`, `src/xr/index.js`, `src/xr/numbers.js`, `src/xr/tune.js`, `tools/xrtest.mjs`).
- Not merged when this was written: the merge waits for the lead's one slot (the sound check on b1b0989) and comes after `rooms-b-01` and `play-10`. The merge, the lead's checks and the push are in `kit/PROGRESS.md`.
- Its question ("should the beam be turned onto the creature at a catch in the headset, whatever the hand does?") is answered yes ("Decisions made by the Builder", Dec 12, 2:10 AM): for the length of the lunge the light is aimed from the head at the creature's head, and the hand's model stays in the hand. The catch lines of the VR check go on stating the share of each eye and judge that the head ends at most 0.5 m from the eyes and within 5 degrees of the middle of the view.
- The three catch pictures, looked at three ways by the lead (`out/work/look38.txt`): the Statue stand-in's head is dark even brightened four times; the light misses the head in all three. They go to Brandon as one picture (108) with the thirty-ninth status.
- Its "62 of 62" is its own run on its own machine (STATED). The gate's "the VR test passes" is not met until the lead's own run passes on the newest tree: R83 stays open and is taken in `xr-10`. R73 is done in this bundle.
