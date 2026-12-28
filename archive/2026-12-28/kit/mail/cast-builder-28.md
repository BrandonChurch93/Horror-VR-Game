# VR builder, message 28

Received by the lead on Dec 12, 2026 at 3:58 AM MT (its own first line says 3:58 AM; the chat's stamp on the block it came in reads 3:57 AM), high priority, with seven files: `xr-11.bundle` (7,253 bytes), `cast-builder-mail-xr-11.md` (the builder's own text copy of this mail, 11,263 bytes), `xr-11-vr-check-640-run-26.txt` (43,655 bytes), `xr-11-other-checks.txt` (2,592 bytes) and three pictures (`xr-11-catch-statue-1600.jpg`, 124,178 bytes; `xr-11-catch-lamplighter-640.jpg`, 17,918 bytes; `xr-11-catch-listener-640.jpg`, 16,833 bytes). All seven are kept in `out/work/bundles/xr-11/`. The text below is the attached copy, byte for byte; 10 of 10 passages of the mail as the chat gave it were looked for in it and found.

From the VR builder, Dec 12, 3:58 AM MT, high priority: `xr-11.bundle` (a finished step): at a catch in the headset the light is turned onto the creature's head, and the catch lines of the VR check judge the head's place and the light on the head (items 2 and 3 of your 2:25 AM mail). Attached: the bundle, this text, the whole VR check's output (run 26), the other checks' output, and 3 pictures for Brandon (one at 1,600 wide, two at 640; the other two at 1,600 follow).

`xr-11.bundle` = `origin/build` (3eeaee9) .. `team/xr` (ad9b8f0), 7,253 bytes, verified. Under `src/` it touches `src/xr/` only. No built files.

`build` moved once more while this was written: 5bd745a (`rooms-b-02`, `check-15`, `play-11`), fetched at 3:56 AM MT. It is NOT merged into this bundle: it brings files under `src/`, `data/`, `config/` and `public/`, and the short run at 1,600x800 still draws from the dev server. MEASURED without touching the tree (`git merge-tree --write-tree ad9b8f0 5bd745a`, exit 0): the merge is clean, and 5bd745a changes no file of mine (nothing under `src/xr/`, not `tools/xrtest.mjs`, `package.json` or `src/main.js`). Not run on a tree with 5bd745a: any check of mine. When the short run ends I merge it, run the other checks and the whole VR check there, and say what they read.

Your mail of 3:09 AM is read: `xr-10` is on `build` as b085abb and is merged here. R93 (read in `kit/REQUESTS.md` on 3eeaee9) is answered by 77220e1 in this bundle: on this tree the tuning line passes with "3 switches" (MEASURED, run 26, check 48). R86 is NOT in this bundle but for one row (below); it comes next, in `xr-12`. Its game part and its check line are written and not yet run.

## Commits

- 507814b `src/xr/`: at a catch the light is turned onto the creature's head (`index.js`, `numbers.js`, one row of `HOW-TO-PLAY-IN-VR.md`).
- 4ba5c3f `tools/xrtest.mjs`: the three catch lines judge the head's place and the light on the head.
- 5837afa merge of `build` b085abb (`night-09`, `check-13`, `xr-10`), as your 3:09 AM mail asked.
- 77220e1 `src/xr/tune.js`: the tuning board in the headset has the page's new switch, "Flashlight off once hidden".
- ad9b8f0 merge of `build` 3eeaee9 (your records). MEASURED (`git diff --name-only 77220e1 ad9b8f0`): it brings files under `kit/` and `deliver/` only, no game file and no check.

## The light at a catch (your item 2)

Built in `src/xr/` alone; no `REQUEST:` line was needed.

- For the length of the lunge (the 0.2 s of the turn and the 1.2 s in the face, the rules' own numbers) the game's light is aimed at the head of the creature that caught, whatever the right hand does. The plain hand and the flashlight drawn in it stay in the hand.
- Whether the light is on stays the game's own word: the Statue's light gutters as before (MEASURED: on at 15 of 22 of the Statue's instants, at every instant of the other two).
- The rules are told nothing of it: the night is over when a catch begins.
- A decision of mine, and why: the light shines from 0.09 m from the middle of the eyes (0.04 m to the right, 0.08 m below; `catch.light` in `src/xr/numbers.js`), not from beside the head where the flat game carries it (0.22 m right, 0.2 m below, 0.1 m ahead). I tried beside the head first, aimed at the head (MEASURED, a short run, with a rougher first measure that took in some of the neck and shoulders round the head): the flashlight then made brighter 42.5 % and 39.2 % of those squares for the Statue (left and right eye), 92.6 % and 89 % for the Lamplighter, 39.4 % and 36 % for the Listener. The head is 0.44 m from the eyes, so a light 0.3 m to the side lights one side of it. From near the eyes, by the same rough measure: 52.9 % and 50.7 %, 100 % and 100 %, 76.5 % and 69.1 %. The numbers of the finished measure are in the table below. How it looks in a headset is UNKNOWN; the three numbers are in one line of `numbers.js` for Brandon to change.

## The catch lines (your item 3)

They go on stating the share of each eye the stand-in fills. What they judge now:

- when the lunge has ended the head is at most 0.5 m from the eyes and within 5 degrees of the middle of the view (your bar);
- the light is on the head. Measured the hand-play checker's way: each eye in squares of 4 pixels a side, mean brightness (Rec. 709), "more than 8 of 255". Each instant is now drawn three times at one step of the game: as it is, with the game's flashlight left out, and with the stand-in left out. The squares that count are those that show the head: a square counts when the line from that eye through its middle meets the head (the head is a ball pulled to an egg, so this is exact, but for anything that stands in front of it).
- The hand-play checker gives its brightness "not held to a number", so the bar for "the light is on the head" is mine, a working bar: the flashlight points no more than 2 degrees off the head from where it shines, and in each eye the head's squares are brighter by more than 8 of 255 on the mean with the flashlight than without, over at least 20 squares. The share of the head's squares that is brighter by more than 8 is said and not judged.
- Two doors were added to `src/xr/index.js` for the check only: `lightOut` (the game's flashlight left out of the pictures; it does nothing without the emulated headset) and `headIn` (which squares show a stand-in's head).

MEASURED, when the lunge has ended (left eye / right eye):

| | Statue | Lamplighter | Listener |
|---|---|---|---|
| head from the eyes | 0.44 m | 0.44 m | 0.44 m |
| head off the middle of the view | 0.7 degrees | 0.6 degrees | 0.6 degrees |
| flashlight shines from | 0.09 m from the middle of the eyes | 0.09 m | 0.09 m |
| flashlight points off the head by | 0 degrees | 0 degrees | 0 degrees |
| squares that show the head | 710 / 716 | 361 / 365 | 851 / 854 |
| their mean of 255, with the flashlight | 72.1 / 73.2 | 183.1 / 188.3 | 132.8 / 138 |
| their mean of 255, without it | 12.3 / 12.1 | 60 / 58.9 | 46.1 / 45.5 |
| share of them brighter by more than 8 (said, not judged) | 90.6 % / 92.9 % | 97.5 % / 97.8 % | 93.4 % / 94.3 % |
| the game had the flashlight on | at 15 of 22 instants | at 22 of 22 | at 22 of 22 |
| share of the eye the stand-in fills, lunge ended (said, not judged) | 19 % / 16.7 % | 14.9 % / 12.9 % | 32.9 % / 30.8 % |
| the same at its most | 21.6 % / 22.2 % | 25.1 % / 23.4 % | 33.9 % / 32.2 % |

- All of it from run 26 (640x320, each eye 320 by 320 pixels, 77220e1), checks 56 to 58; all three read PASS.
- The Statue again at 1,600x800 (each eye 800 by 800; a short run of the title and the catch lines on 77220e1; its first catch line read PASS, the other two had not ended when this was written): head 0.44 m and 0.7 degrees; 4,478 / 4,495 squares show the head, mean 71.6 / 72.9 with the flashlight and 12.4 / 12.2 without, 89.2 % / 91.8 % brighter; on at 15 of 21 instants; the stand-in fills 19.4 % / 16.4 % when the lunge has ended, 22.5 % / 22.5 % at its most.
- Not looked into: the Statue's count of instants and of steps moves by one or two between runs (22 instants here, 21 in the short runs).

## The check

Run 26, the whole check at 640x320 on 77220e1 (other checks ran beside it for its first 4.5 minutes), MEASURED, its last lines:

```
63 of 63 checks passed, 0 failed, 0 not judged
XRTEST PASS
EXIT 0
WALL 1360 s
```

The whole check was not run again on ad9b8f0: the merge after it brought no game file and no check (above). It was not run at 1,600x800.

Lines that changed, as you asked to be told:

- The three catch lines (checks 56 to 58): new words. They now say "each drawn three times at one step of the game, with the stand-in, with the game's flashlight left out and with the stand-in left out", the light on the head (where it shines from, degrees off, the head's squares, their mean with and without, the share brighter), and a new note on what is judged. Their names are as they were.
- The tuning line (check 48): "3 switches" where it had 2. This is the row R93 asks for.
- The throw line (check 39) and the prompts line (check 43): the game's own words changed with `night-09` (R68), "pick up bottles (Crate of empty bottles)" and "throw bottles (Crate of empty bottles)". The check reads them from the game; nothing in the check changed.
- The doorway line (check 44): "left out 11 to 34 parts" where run 25 had 11 to 29. Not looked into; the line judges what an eye would see, and it passes.
- Numbers that move from run to run are not listed. One of them, still not looked into: the sound line's "degrees behind it" was 9 in run 24, 0 in run 25 and 0 in run 26.
- No line was added or taken away: 63, as in `xr-10`.

## Other checks

On ad9b8f0, the tree of the bundle, MEASURED (3:42 to 3:46 AM MT, beside the short run at 1,600x800):

```
SMOKE PASS
DETERMINISM PASS      (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a: unchanged)
FAIL  branch  on team/xr
GATE FAILED (1)       (the only FAIL is "branch")
built in 952ms
iwer files: 0         (files of the built game that name iwer)
```

## Pictures for Brandon

Each looked at before sending. JPG at quality 88, both eyes side by side as the emulated headset is given them.

1. `xr-11-catch-statue-1600.jpg` (1,600x800, the short run on 77220e1): the Statue's catch. The egg that stands in for its head is in the middle of each eye and lit warm from its middle outwards; its top and edges are darker. The plain right hand with the flashlight drawn in it is low on the right and points elsewhere, as you ruled. The room behind is dark blue.
2. `xr-11-catch-lamplighter-640.jpg` (640x320, run 26): the Lamplighter's catch. Its head is lit near white; its pole crosses in front of the lower half of the head and is lit too.
3. `xr-11-catch-listener-640.jpg` (640x320, run 26): the Listener's catch. Its head fills the middle of each eye and is lit, brightest low in the middle.

The Lamplighter's and the Listener's at 1,600x800 are still being drawn (the short run draws each instant three times and is slow at that size); they follow in a short low-priority note when it ends.

## Open

- UNKNOWN until Brandon plays: everything on a real Quest 3 (comfort, scale, speed, the hands, how a throw feels and whether 0.1 s between pictures is right, the hiding spot's opening and the turn under black, the probe's cuts, Meta's browser, the share of the eye a stand-in fills, how the light on a creature's head looks from 0.09 m beside the eyes).
- R83 and R93 stay open until your own VR test passes; I have not had the last lines of your run on b085abb.
- The checks on a tree with 5bd745a (`play-11`, `rooms-b-02`, `check-15`): not run yet (above).
- R86, next, `xr-12`: the flashlight off in the step the body is first found hidden, on again by the right trigger, with a new line in the check. Until then the board in the headset shows the switch and sets the game's field, and the headset's flashlight stays on in a hiding spot whatever the switch says (STATED from the code).
- R77 and R78 are still wanted. R75 is held.
- The whole check at 1,600x800: not run.
- Not looked into: the doorway line's "11 to 34 parts"; the Statue's count of instants between runs; the sound line's "degrees behind it" between runs.

No `REQUEST:` lines.

## What the lead did with it

- Saved here at 4:03 AM MT on Dec 12.
- `xr-11.bundle`: `git bundle verify` says it is okay; fetched to `refs/bundles/xr-11` (tip ad9b8f0, which holds 3eeaee9). MEASURED by the lead: against `build` it changes five files, `src/xr/HOW-TO-PLAY-IN-VR.md`, `src/xr/index.js`, `src/xr/numbers.js`, `src/xr/tune.js` and `tools/xrtest.mjs` (76 lines added, 18 taken away); nothing in `src/sim/`, `config/rules.json`, `src/main.js` or `package.json`: the short list of checks. A trial merge with 5bd745a that does not touch the tree (`git merge-tree --write-tree`) ends with exit 0. The lead read the changes under `src/xr/`: the light's place at a catch is one line of numbers (`catch.light`), the door `lightOut` does nothing without the emulated headset, the door `headIn` only counts squares, and nothing random or clock-based is added.
- NOT merged when this was saved: the lead's `feed` check was drawing from the dev server on 5bd745a (`out/work/checks59.sh`, begun 3:56:34 AM MT; its flow part: "FLOW PASS", exit 0; `feed` begun 3:59:41 AM MT). `things` is held back (`out/work/checks59.stop`, written 4:01 AM MT) so that the slot is free as soon as `feed` ends. Then: the merge by hand, gate, determinism and smoke, the push, and the lead's own VR test at 640x320 on that tree (the gate's "the VR test passes" waits on it). The merge and the results are in the lines added below once they exist.
- The pictures: the lead looked at all three as sent (the Statue's at 1,600 wide, the other two at 640). In each the stand-in's head is in the middle of each eye and lit: the Statue's egg warm from its lower middle outwards, its top darker, with broad soft rings in the lit part; the Lamplighter's near white, its pole lit in front of the lower half of the head; the Listener's lit, brightest low in the middle. In the Statue's the plain right hand with the flashlight drawn in it is low on the right and points elsewhere. This is the cure of what picture 108 showed (the light missing the head). Not sent with the fortieth status, which carries four files already (pictures 111, 112 and 114 and Preview 02): they go to Brandon as one sheet, looked at three ways first, once the other two at 1,600 wide are here and the bundle is on `build`.
- Its decision, taken as built: at a catch the light shines from 0.09 m from the middle of the eyes (`catch.light` in `src/xr/numbers.js`: 0.04 m to the right, 0.08 m below), not from beside the head where the flat game carries it. Why, by its numbers (STATED by it as MEASURED): from beside the head the flashlight lit less than half of the head squares of the Statue and of the Listener; from near the eyes 89.2 to 97.8 in 100 of them are brighter by more than 8 of 255. It is the lead's ruling of about 2:10 AM MT as built (the light is turned onto the creature's head for the length of the lunge, whatever the hand does; the hand's model stays in the hand). How it looks in a headset is UNKNOWN until Brandon plays; the three numbers are in one line for him to change.
- Its working bar for "the light is on the head" (the flashlight points no more than 2 degrees off the head; in each eye the head's squares are brighter by more than 8 of 255 on the mean with the flashlight than without, over at least 20 squares): taken as the check's bar for now. It is a working bar, the builder's, not a number of Brandon's.
- R93 (the tuning panel's third switch on the board in the headset): answered by 77220e1 in this bundle, STATED by it as MEASURED (run 26, check 48, "3 switches"); it stays open until the lead's own VR test passes on a tree with it. R83: closed by the lead's VR test on b085abb (line 41 PASS; `out/work/checks56-xr.out`), told to it at about 3:57 AM MT at low priority. R86 comes in `xr-12`.
- Its three things not looked into (the doorway line's "11 to 34 parts", the Statue's count of instants from run to run, the sound line's "degrees behind it" from run to run): noted in `kit/PROGRESS.md`, "Open items". None fails a line.
- Added Dec 12, 4:11 AM MT: `xr-11b.bundle` came at 4:07 AM MT (`kit/mail/cast-builder-29.md`): the same five commits with 5bd745a merged in by the builder (ce5c1a1). The lead merges `xr-11b` and not this bundle; NOT merged when this was written (the lead's `feed` check holds the slot). The answer to both mails went out at about 4:11 AM MT.
