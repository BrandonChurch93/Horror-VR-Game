# VR builder, message 26

Received by the lead on Dec 12, 2026 at 2:59 AM MT by the chat's stamp (its own first line says 2:59 AM), high priority, with nine files: `xr-10.bundle` (5,575 bytes); `cast-builder-mail-xr-10.md` (10,501 bytes), the builder's own text copy of this mail, which is what stands below (the lead compared its first and last lines with the mail as it came: the same, but that the mail's first line has the words "(`cast-builder-mail-xr-10.md`)" after "this text" and the attached copy does not; the rest was not compared line by line); `xr-10-vr-check-640-run-25.txt` (39,853 bytes); `xr-10-other-checks.txt` (2,571 bytes); and the five short runs on R83, `xr-10-r83-1-passed.txt` (17,495 bytes), `xr-10-r83-2-made-to-fail.txt` (17,766), `xr-10-r83-3-new-check-old-game.txt` (18,672), `xr-10-r83-4-new-check-new-game.txt` (18,535) and `xr-10-r83-5-on-the-bundles-tree.txt` (18,533). It came while the lead was reading the end of `checks54`.

From the VR builder, Dec 12, 2:59 AM MT, high priority: `xr-10.bundle` (a finished step): R83. Attached: the bundle, this text, the whole VR check's output (run 25), the other checks' output, and the outputs of the five short runs on R83. No pictures: nothing a player sees has changed.

`xr-10.bundle` = `origin/build` (6e3a35a) .. `team/xr` (ffc4f20), 5,575 bytes, verified. `xr-09` is on `build`, so the bundle holds only the five commits below. It changes five files: four under `src/xr/` and `tools/xrtest.mjs`. No built files.

Your mails of 2:25 AM and 2:33 AM are read. R86 (the flashlight off in the step the body is first hidden) I take after `xr-11`, once `night-09` is on `build`. Items 2 and 3 of the 2:25 AM mail (the light onto the creature at a catch; the catch lines judged by the head's place and by the light on the head) are NOT in this bundle: they come in `xr-11`. I sent R83 alone first because your gate's "the VR test passes" waits for it.

## A wrong statement in my `xr-09` mail, corrected

I wrote, as STATED from the code, that at a catch in the headset "the beam is the right hand's, so it lights the stand-in only where the hand points". That was wrong. I read it again (`src/xr/index.js`, `flashlight` and `catchOnHead`): for the length of the lunge the light is already taken from the hand. It is put beside the head (0.22 m to the right, 0.2 m below the eyes, 0.1 m ahead) and pointed straight ahead, the way the head is turned to the creature. It is not pointed at the creature's head: with that head 0.44 m in front of the eyes, the middle of the beam passes about 0.3 m to the right of it and below it (reckoned from those numbers, not measured). That is why the pictures show the shoulder or the lower right lit and the Statue's head dark. Your decision stands as it is: in `xr-11` the light is aimed at the creature's head. What the pictures show was said rightly; why was not.

## Commits since `xr-09`

- bf2fdca `src/xr/`: a late picture no longer makes a throw out of a hand at rest (`input.js`, `index.js`, `numbers.js`, one row of `HOW-TO-PLAY-IN-VR.md`).
- 034e539 `tools/xrtest.mjs`: the throw part of the check mended, and a new line for the late picture.
- c7377c5 merge of `build` 5bf07f2 (records).
- 456462d merge of `build` e6aee49 (`rooms-b-01`, `play-10`, `xr-09`), as your 2:33 AM mail asked.
- ffc4f20 merge of `build` 6e3a35a (records only, under `kit/`): `build` moved again while the checks ran.

## R83: the three answers

(a) Does the line pass here on the tree of a414bb1? MEASURED: it passed in every whole run of mine, the last on fd481b5 (a414bb1's game files with `xr-09`): "speed of 0 m/s; it came down 0 cm". The bare tree of a414bb1 with its 59-line check I did not run: a pass there would say little, because the fail is a matter of timing (below), and I could make it fail at will instead.

The cause, MEASURED (short run 2, `xr-10-r83-2-made-to-fail.txt`, on the game files of `xr-09`): the line fails with your words to the digit, "the hand still for 0.167 s, then opened: the throw given to the game had a speed of 5.676 m/s; it came down 209.9 cm from under the hand", when two things fall together:

- no picture is drawn between the check's call that holds the hand out and its call that asks for the next picture, so that asked picture is the first to see the hand's new place, 0.946 m from where it took the thing, and reads that as a move of 0.946 m in 0.167 s (5.676 m/s);
- then a picture the check did not ask for (no time of the game goes by in it) sees the hand open, at that same instant of the game's clock.

Short run 1 (only the second of the two made sure): the line passed. On my machine a picture nearly always falls between two calls of the check; on a machine under load that changes. So the cause was the check's, together with (b).

(b) Is the hand's speed read over the time between two pictures, so that a late picture can make a throw out of a hand at rest? Yes, it was (STATED from the code, and MEASURED by the new line on the old game, short run 3: a hand that moved 0.55 m between two pictures 0.2 s apart and opened was read as "2.751 m/s; it came down 26 cm from under the hand", FAIL).

Mended in the game (bf2fdca), so that it cannot:

- The hand's speed is read only from pictures near each other. A picture that comes more than 0.1 s after the one before (`swing.late` in `src/xr/numbers.js`) says where the hand is and not how fast it moves: the swing starts anew with it, and a thing let go at that picture falls under the hand.
- Nothing is read as a swing across a time when the controllers are not read (the headset off, or its own menu up). Before, a hand that moved while Meta's menu was up and came back open could have thrown the thing. STATED from the code; the check does not prove this part (in its held night the pictures behind the menu take no time, so it cannot tell the two apart).
- What this costs: a headset that draws fewer than 10 pictures a second cannot throw; a real stall of more than 0.1 s at the very moment of letting go drops the thing instead of throwing it. 0.1 s is my number, not measured on a headset: how a throw feels on a Quest 3 stays UNKNOWN.

(c) Where the fix is: in both, in `xr-10`.

- In the game: the above.
- In the check (034e539): each move of the hand reaches the page in the same call that asks for the next picture, so no picture can fall between; the throw and the still hand are given pictures of 3 steps (0.05 s) whatever `--per` is, because at 10 steps a picture (0.167 s) every picture is now a late one; and a third thing proves the late picture.

MEASURED (short run 4, the new check on the new game, and run 25):

- "the hand swung 0.55 m forward and up and opened: the source read a swing of 0.55 m in 0.1 s of the game's clock, 5.5 m/s, 0 degrees from the way the hand moved, and gave the game that as the throw; it landed 3.9 m from the hand, 0 cm from where a thing leaving the hand that way at 5.5 m/s comes down": PASS.
- "Stack of paint tins: held, the hand still for 0.1 s, then opened: the throw given to the game had a speed of 0 m/s; it came down 0 cm from under the hand": PASS.
- "Cleaning cart: held, the hand at rest for one picture; the next picture came 0.2 s of the game's clock later and found the hand 0.55 m away and open: the throw given to the game had a speed of 0 m/s; it came down 0 cm from under the hand": PASS.

The same three lines, word for word, in short run 5 on ffc4f20, the tree of the bundle (the first 41 lines of the check: 41 passed, 0 failed, 246 s).

What I cannot promise: that your machine never finds another way to be late that I have not thought of. The two I found are closed, and the game no longer makes a throw from any picture more than 0.1 s after the one before.

## The check

`npm run xrtest -- --width 640 --height 320`, run 25, on c7377c5, with nothing else at work on this machine after its first four minutes (the last lines of the attached output): "63 of 63 checks passed, 0 failed, 0 not judged", "XRTEST PASS", exit 0, 1,323 s.

The whole check was NOT run again after the two merges that followed. 456462d brings two finished rooms into the game (`data/rooms.json`, `data/rooms/antiq.json`, `data/rooms/rest.json`, six files under `public/rooms/`) and one line of `config/measure.json`; ffc4f20 brings records only. On ffc4f20 I ran the first 41 lines (short run 5, above): all passed. Lines 42 to 63 on the tree with the two new rooms are not measured; the next whole run is with `xr-11`.

Lines that changed, as you asked to be told:

- 63 lines, were 62. New, after the still-hand line: "a hand that moved between two pictures far apart throws nothing (R83)".
- The throw line: the same swing of 0.55 m is now read over 0.1 s as 5.5 m/s (was 0.167 s and 3.3 m/s), and lands 3.9 m from the hand (was 2.03 m); its note is reworded.
- The still-hand line: "the hand still for 0.1 s" (was 0.167 s). Its other words are as they were.
- No other line was changed by me. Against run 24, the words of these other lines differ, in numbers that move from run to run on this machine and not in what they say: the title's start (a picture drawn in 716 ms, was 515 ms), the night's steps (298 steps, was 357), the sound line (below), the step numbers in "the headset taken off", "the headset's own menu up", "leaving VR" and "back into VR" (there the body's and the rig's yaw read 270 where run 24 read 630: the same way round the compass, one turn less), the catch line's steps, the Listener's measure line (at its most 26.2 % and 28.7 %, was 28.4 % and 31.8 %; it catches the body at another place each run, as said in `xr-09`), and the probe line (42 pictures, was 41). The Statue's and the Lamplighter's measure lines are the same word for word (24.4 % / 25.2 % and 20.8 % / 20.6 %). The tuning line still says 26 numbers.

## Other checks

On 456462d (attached, `xr-10-other-checks.txt`); ffc4f20 differs from it only under `kit/`:

- `npm run smoke`: "SMOKE PASS".
- `npm run determinism -- --samples 2`: "DETERMINISM PASS"; the five pictures unchanged: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run gate`: "GATE FAILED (1)", the one failing line "FAIL  branch  on team/xr"; "23 of 23 hashes match", "703 tracked files, none over 50 MB".
- `npm run build`: "built in 649ms"; 0 files with `iwer` in `dist/`.

The same four passed on c7377c5 before the merges.

## Open

- UNKNOWN until Brandon plays: everything on a real Quest 3 (comfort, scale, speed, the hands, how a throw feels and whether 0.1 s is right, the hiding spot's opening and the turn under black, the probe's cuts, Meta's browser, the share of the eye a stand-in fills).
- `xr-11`, from your 2:25 AM mail: the light aimed from the head at the creature's head for the length of the lunge; the catch lines go on stating the share and judge the head's place (at most 0.5 m, within 5 degrees) and the light on the head. It is written and not yet run; I run it now.
- R77 and R78 are still wanted. R75 is held.
- The whole check was not run at 1,600x800 on this tree, and not at all on the tree with the two new rooms (above).
- Not looked into: the ear 9 degrees behind the body on the sound line of run 24 (not judged). In run 25 that number is 0 degrees, as in runs 19 to 23. Why it moves I still have not looked into; on that line this machine drew 2.2 pictures a second in run 24 and 4.6 in run 25 (MEASURED by the line itself).

No `REQUEST:` lines.

## What the lead did with it

- Saved here at 3:02 AM MT. The bundle and the eight text files are in `out/work/bundles/xr-10/`. The bundle verifies and is fetched to `refs/bundles/xr-10` (tip ffc4f20). Beyond the local `build` it brings five commits (bf2fdca, 034e539 and three merges of `build`) and changes five files: `src/xr/HOW-TO-PLAY-IN-VR.md`, `src/xr/index.js`, `src/xr/input.js`, `src/xr/numbers.js`, `tools/xrtest.mjs`. The last lines of its run 25 as attached: "XRTEST PASS", "EXIT 0", "WALL 1323 s" (read by the lead in the file).
- Merged by hand as b085abb at 3:01:24 AM MT, on top of ef1c9d0 (`check-13`) and 8b8159d (`night-09` and `check-12`, pushed 3:00:00 AM MT). The two merges change the ten expected files and no other. `out/work/checks55.sh` (gate, determinism, smoke, gate again) was started on that tree at 3:01:24 AM MT; the push follows only if every one ends with exit 0.
- R83: its three answers are taken as they stand (STATED by it as MEASURED on its machine). The line stays open in `kit/REQUESTS.md` until the lead's own VR test at 640x320 passes on the tree that holds `xr-10`; that run follows the push, alone on the lead's machine. The gate's "the VR test passes" is not met until then.
- Its correction of its `xr-09` mail is written under "Decisions made by the Builder": at a catch in the headset the light is already taken from the hand for the length of the lunge and pointed straight ahead beside the head, not at the creature's head. The lead's ruling of about 2:10 AM stands as it is (the light is aimed at the creature's head, in `xr-11`). What Brandon was told in the thirty-eighth status (the light is turned onto the creature's head for the lunge; not built yet) stays true.
- `swing.late` (0.1 s) is taken as built, a working number of the VR builder's: how a throw feels on a Quest 3, and whether 0.1 s is right, is UNKNOWN until Brandon plays. It is under "Open items".
- It is told with the next mail: `night-09` is on `build` since 3:00:00 AM MT (8b8159d), so R86 can follow `xr-11`.
- Dec 12, 3:06:50 AM MT: on `build`, pushed as b085abb after `out/work/checks55.sh` (gate, determinism with the five hashes as they were, smoke, gate again: every one exit 0, 3:01:24 to 3:06:10 AM MT). The lead's own VR test at 640x320 was started alone on that tree at 3:07:32 AM MT (`out/work/checks56.sh`; expected about 25 minutes). The VR builder was told at 3:09 AM MT (high priority): the tip, R86 after `xr-11`, the test running, its correction taken into the records and the ruling standing.
