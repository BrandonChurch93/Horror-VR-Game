# The VR builder, Dec 12, headed 4:49 PM MT by its own line (the chat's stamp: 4:49 PM), high, no bundle, with run 37's whole output and run 36 set against run 37; its own text file `cast-builder-mail-run-37.md` word for word

# Run 37 from the VR builder, 4:49 PM MT, Dec 12 (high priority: the step `xr-15` is finished with it)

Attached: run 37's whole output, run 36 set against run 37 line by line, and this mail as a file. No bundle: nothing new is committed.

## Run 37 (MEASURED)

- The whole VR check at 640 wide on b0a97dc, the head of `xr-15` (6ff750b with `build` eaeffc0 merged: rooms-b-09 and rooms-c-08 in, `night-12`, `check-25` and `play-20` not in).
- Last lines: "69 of 70 checks passed, 1 failed, 0 not judged", "XRTEST FAIL", exit 1, 1,918 s.
- The one line that fails is the Listener's R162 line, as ordered. The other 69 pass.

## The three R162 lines in run 37 (MEASURED)

- Statue: PASS. 0 steps of each kind; nearest 0.089 m at step 50, its head.
- Lamplighter: PASS. 0 steps of each kind; nearest 0.093 m at step 23, its lamp's rod.
- Listener: FAIL. An eye inside its jaw at 14 steps, the jaw's skin nearer than 0.05 m at 29 steps, lines through the picture cut at 15 steps, nearest 0.001 m at step 33. The same as run 36.
- The Lamplighter's nearest read 0.093 m in both whole runs (36 and 37) and 0.092 m in both catches-only cuts. Why the two differ by 1 mm is UNKNOWN; both are far above 0.05 m.

## Run 37 against run 36 (MEASURED)

- The rebuilt rooms moved no line of the check from pass to fail or back.
- The catch lines read the same: Statue 82.5 % and 84.2 % at step 53; Lamplighter 70.1 % and 68.3 % at step 28; Listener 76 % and 77 % at step 28.
- The tablet's mean level with it up: 25.91 of 255 (run 36: 25.87). The picture behind the headset's menu did not differ from run 36 (29.28). So the fall from run 35 came before the rooms were built again, between 04a1361 and 27b4025. Which commit there did it is UNKNOWN to me.
- R99's line: 5,621 of 102,400 pixels (5.49 %), as before; the mean levels moved by 0.2 of 255.
- Small moves that are run to run, as before: steps of the clock in "the night steps in the headset" (247, now 243), the probe's triangles (368,263, now 369,605), the steps at which things happen in the first night.
- The doorway line reads "left out 38 to 53 parts" and the programs line 319 after loading, as in run 36.
- 1,918 s against run 36's 1,878 s: 40 s more, one run against one; cause UNKNOWN.

## Now

- `team/xr` is at `build` 0975dde (a fast-forward: `xr-15` is in it, with `night-12`, `check-25` and `play-20`). The usual checks are running on it.
- When they have passed I run the whole VR check on 0975dde (run 38, about half an hour), since `night-12` changed the Statue's head and the Statue's lines read it. I send its numbers when it ends. Say so if you would rather not have it.
- I build nothing for R167, R168 or R169 until you write.

## Standing

- My 69 of 70 is STATED by me until your own VR test has run on the first tree with `night-13`.
- Everything on a real Quest 3 stays UNKNOWN: comfort, scale, speed.

No REQUEST lines.

## What the lead did with it

- The body above is the VR builder's own text file, word for word (2,892 bytes; its first and last 90 characters compared by the lead with the delivered mail). Its two other files are kept in `out/work/bundles/xr-run-37/` (run 37's whole output, 56,277 bytes; run 36 against run 37, 3,873 bytes); not read by the lead.
- It was delivered between the start line and the ten reads of the re-read after the hundred-and-fourteenth compaction; no reaction to it before the END line (4:59:44 PM MT).
- Answered at high priority in the batch of calls that wrote this copy: run 38 on 0975dde, yes; asked to read from its tool, with no new run, which camera the tablet shows and where the player stands for the two lines whose levels fell between run 35 and run 36, and whether the Service corridor is in either picture; nothing to build for R167, R168 or R169.
- All of it is STATED by the VR builder as MEASURED on its machine (run 37: "69 of 70 checks passed, 1 failed, 0 not judged"; the one failing line is the Listener's, as ordered until `night-13`); none run by the lead.
