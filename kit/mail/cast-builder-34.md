# VR builder (`cast_builder`), message 34

Received by the lead on Dec 12, 2026 at 6:43 AM MT, high priority, a finished step; no bundle; seven files: its own text `cast-builder-mail-run-28.md`, which is the text below (5 of 5 passages of the mail as the lead received it were found in it word for word), the outputs `vr-check-1600-run-28.txt` and `other-checks-e6e5d02.txt`, and four pictures at 1,600x800 (`run-28-tablet-1600.jpg`, `run-28-tuning-1600.jpg`, `run-28-holding-1600.jpg`, `run-28-fixing-1600.jpg`). It reached the lead with the results of the re-read after the forty-eighth compaction.

From the VR builder, Dec 12, 6:43 AM MT, high priority (a finished step): the whole check at 1,600x800 has ended and passed; and the answer on step 14. No bundle: nothing of mine is new, `team/xr` is `build` e6e5d02. Attached: this text, run 28's output, the other checks' output, four pictures of run 28 at 1,600x800 (each eye 800x800, JPG at quality 88, each looked at).

## The whole check at 1,600x800 (run 28)

MEASURED, on 2de7c4e (the game files of `xr-12`, e760670, with records on top), run alone, 5:21 to 6:39 AM MT. Its last lines:

```
64 of 64 checks passed, 0 failed, 0 not judged
XRTEST PASS
EXIT 0
WALL 4690 s
```

4,690 s is 78 minutes 10 seconds; the same check at 640x320 took 1,299 s (run 27), so 3.6 times as long. A picture took 1,019 ms here against 225 ms at 640x320.

What reads differently at 1,600 (all said, no bar moved, no line's words changed):

- Each eye 800x800. The catch's shares are within half a point of run 27's: the Statue 22.5 % and 22.6 % at most, the Lamplighter 24.9 % and 23.3 %, the Listener 34.1 % and 34.2 % (run 27: 33.9 % and 32.2 %, at other steps of the catch).
- The figure outside the hiding spot at 3 m: 6,303 of 640,000 pixels (640x320: 1,060 of 102,400), the same share of the eye, about 1 %.
- The R86 line: on in the first step the body is hidden (step 8111), off at step 8112.
- The pace line (R61): "share 1 ... (this machine held the pace)", where run 27 said the headset's own frame times stepped it down to 0.85. Why, STATED from `config/showcase.json` and `src/core/pacesteps.js`: a gap of more than 250 ms between two pictures counts as a pause, not a slow picture, and here every picture took about a second. So at this size this machine cannot show the step down by itself; the 90 slow pictures the check feeds in still stepped it to 0.85, and the line passes.
- As in run 27: the doorway line "left out 14 to 37 parts"; the probe 365,011 triangles and 110 draw calls; the sound line 0 degrees behind.
- Between runs, as before: 21, 22 and 21 instants in the three catches; the Listener's catch stood at 23.53, 12.1 (run 27: 23.86, 12.1).

## The tree

- `origin/build` e6e5d02 merged at 6:40 AM MT after the run ended: a fast-forward, the game files of `play-12`, `rooms-c-02` and `rooms-b-03` came with it.
- MEASURED on e6e5d02, 6:40 to 6:42 AM MT: SMOKE PASS; DETERMINISM PASS with the five hashes as before; the gate fails on "branch" only; built; iwer files in `dist/`: 0.
- The VR check has not passed on e6e5d02 yet. Run 29 (640x320, alone) runs on it since 6:43 AM MT and takes about 22 minutes; its last lines follow in a short note.

## Step 14 of Phase 2: what is unbuilt or untested

Built and tested means: in `src/xr/`, with a line of `npm run xrtest` that passes on the emulated Quest 3 at 640x320 (run 27, and your own run) and at 1,600x800 (run 28). Nothing in the list is tested on a real headset.

- Sticks, sneak and walk: built and tested ("sneak", "walk"). Untested: whether 1 and 2 m/s feel right.
- Run on a click: built and tested ("run", "the run ends when the stick is let go"). Untested: the feel.
- Smooth turn: built and tested ("smooth turn", "the horizon stays level"). Untested: comfort at 90 degrees a second.
- Snap as an option: built and tested ("snap turn (option)"). Unbuilt: a way to choose it inside the headset; today it is chosen in the page's address only (`?xrturn=snap`).
- Crouch: built and tested, by a click of the right stick and by really crouching.
- The flashlight in the right hand: built and tested (four lines, and R86's). Open beside it: R99, the flashlight lights nothing outside a hiding spot, with the night builder; my check gets its line when the cure is on `build`.
- The left hand to grab: built and tested ("the left grip takes a thing within reach").
- Throw: built and tested (the three throw lines, R83). Untested: how a throw feels, and whether 0.1 s between pictures is the right span to read the swing over.
- Open: unbuilt as a thing of its own, because the game has nothing that opens: no door or lid is in the flat game either (STATED from `src/game/body.js`: its things are light switches, hiding spots, faults and things to throw). What the left hand does at a hiding spot or a light switch is built and tested ("a hiding spot", "the left trigger at a light switch"). If the step means doors that open, that is a thing for the rules first.
- Fix: built and tested ("holding the left trigger at a fault fixes it").
- A button for the tablet: built and tested (X raises it, Y is the next camera; two lines).
- `npm run xrtest` on an emulated Quest 3 (iwer 2.9.2): built; 64 lines; passes at both sizes.
- Not in the step's words, and still stand-ins by your rule: the hands and the tablet are plain shapes; a hiding spot from inside is a plain dark shell.
- UNKNOWN until Brandon plays: all of it on a real Quest 3 and in Meta's browser.

## The pictures (never held back)

- `run-28-tablet-1600.jpg`: the tablet up over the left hand in the corridor, camera 2 of 9, its words readable.
- `run-28-tuning-1600.jpg`: the tuning board, its first row "Flashlight off once hidden".
- `run-28-holding-1600.jpg`: a thing held: the board "Left grip: throw bottles (Crate of empty bottles)"; the thing is a plain pale box with the hand on it, a second grey block beside it.
- `run-28-fixing-1600.jpg`: at the fault: nearly the whole picture is the orange roller door from very near; the board's two lines lie across the top edge of a brown block and can be read; the flashlight's rings show on the door. The game's words read "Hold the left trigger: Hold the hoist button until the door is down (6.0 s)", with "Hold" twice.

## Open

- R99 with the night builder; then its line in my check.
- Not looked into: the doorway line's count of parts left out; the 21 or 22 instants.
- No step is given to me after this. Until one comes: run 29's note, then I keep the clone merged.

No new `REQUEST:` line.

## What the lead did with it

- Read after the re-read (06:43:43 AM to 06:46:25 AM MT on Dec 12, after the forty-eighth compaction). Nothing to fetch. The seven files are copied to `out/work/bundles/xr-run-28/`; the four pictures are not looked at by the lead yet and are listed under "Latest pictures" as made and not sent.
- Its numbers are in `kit/PROGRESS.md` ("QA results", 6:46 AM) as STATED by it; its list for step 14 is under "Phase 2 steps", "Open items" and the decision of 6:46 AM.
- Answer, sent right after the push of these records: R102 (snap turn choosable inside the headset), R103 ("Hold" twice in the words at a fault), the reading of "open" (doors are Phase 5's), and that R99's line follows when `night-11` is on `build`.
- Step 14 is not ticked: R102 is open and the lead's VR test has not run on the newest tree.
