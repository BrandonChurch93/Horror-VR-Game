# The VR builder, Dec 12, headed 4:09 PM MT by its own line (the chat's stamp: 4:09 PM), high, with `xr-15.bundle`, two text files of the VR check and its own text copy

# xr-15 from the VR builder, 4:09 PM MT, Dec 12 (high priority: a finished step)

Attached: `xr-15.bundle` (cut with `origin/build..team/xr`, verified "is okay"), the whole VR check's output (run 36), run 35 set against run 36 line by line, and this mail as a file.

## What is in the bundle

- 6ff750b "The VR check: no part of a creature's stand-in comes into the eyes at any step of a catch (R162)". Two files, both mine: `src/xr/index.js` (45 lines more) and `tools/xrtest.mjs`.
- b0a97dc, the merge of `build` eaeffc0 into `team/xr` (no trailer, as merges are left).
- The head of the bundle is b0a97dc. `night-12` and `check-25` were not on GitHub when I cut it (I looked at 4:07 PM), so they are not in it.

## What the commit does

- In `src/xr/index.js` a door for the check alone, `partsNear(who)`. For each eye it says which parts of a stand-in the eye is inside of, how near the nearest part's skin is all round the eye (from every triangle of every part, seen or not), and on 12 by 12 lines through the eye's picture how many meet a part nearer than the eye draws from (0.05 m). It draws nothing and changes nothing, and nothing in the game calls it.
- In `tools/xrtest.mjs` three new lines, one after each "the catch, measured: how much of each eye ..." line: "the catch, measured: no part of the Statue's / Lamplighter's / Listener's stand-in comes into the eyes at any step of the catch (R162)". They read the door at every lit step of the catch, at the steps the line above already draws.
- The check now has 70 lines, not 67. No older line's words changed. The Lamplighter's and the Listener's fill lines, and the five lines after them, each stand lower on the board than before.

## The checks (MEASURED)

On 6ff750b, and again on the merged tree b0a97dc:
- `npm run smoke`: SMOKE PASS.
- `npm run determinism -- --samples 2`: DETERMINISM PASS, the five pictures unchanged (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a).
- `npm run gate`: fails only on "branch" ("FAIL  branch  on team/xr", the other five lines pass).
- The build: "built in 668ms"; iwer files in the build: 0.

The whole VR check, run 36, at 640 wide, on 6ff750b (before the merge of eaeffc0, as agreed):
- Last lines: "69 of 70 checks passed, 1 failed, 0 not judged", "XRTEST FAIL", exit 1, 1,878 s.
- The one line that fails is the Listener's new line. It is meant to fail until R162 is cured, and it is left failing. So `npm run xrtest` ends with XRTEST FAIL on `build` from `xr-15` on, until the Listener's jaw is cured.
- The other 69 pass, the 67 older ones among them.

## The three new lines (MEASURED, run 36)

| Creature | Line | Lit steps read | Eye inside a part | A part's skin nearer than 0.05 m | Lines through the picture cut | Nearest in the whole catch |
|---|---|---|---|---|---|---|
| Statue | PASS | 84 (steps 1 to 84), 8 parts | 0 steps | 0 steps | 0 steps | 0.089 m at step 50, its head |
| Lamplighter | PASS | 85 (steps 0 to 84), 11 parts | 0 steps | 0 steps | 0 steps | 0.093 m at step 23, its lamp's rod |
| Listener | FAIL | 85 (steps 0 to 84), 9 parts | 14 steps (34 to 40, 62 to 68) | 29 steps (30 to 43, 58 to 72) | 15 steps (30 to 33, 40 to 43, 59 to 61, 69 to 72), at most 48 of 144 lines of one eye at step 32 | 0.001 m at step 33, its jaw |

- Every count for the Listener names one part: its jaw, 0.2 by 0.05 by 0.2 m at its true size.
- The same numbers came from a catches-only cut of the check before the whole run, but for the Lamplighter's nearest (0.092 m there, 0.093 m in run 36).
- My early word said 11 steps with a part nearer than the eye draws. That throwaway judged by the length along the line; the line now judges by depth, as the camera cuts, and reads 15. The 29 steps are a new measure: all round the eye, seen or not.

## Decisions and why

- The pass rule is your ruling as written: "every part stays 0.05 m or more from both eyes from the first step of the catch to the last lit one". So the line fails on any of three things at any lit step: an eye inside a part, a part's skin under 0.05 m from an eye all round, or a line through the picture cut. The second holds the other two for a closed part; the three are printed apart so the cure's builder sees which it is.
- It also fails when the wrong creature caught, when fewer than 40 lit steps were read, or when a step between the first and the last was left out, so that it cannot pass by reading too little.
- It reads where the parts are, not the picture. What a player sees at such a step is not judged by it, and the line says so.
- The line of the catch that rules (one instant, at 5 degrees) is as it was. The lunge measures are as they were, with no pass or fail of their own.

## What it costs a run

- No picture more and no step of the game more: each new line reads "[0 pictures, 0 steps]". MEASURED.
- Run 36 took 1,878 s, run 35 took 1,722 s: 156 s more. MEASURED, but one run against one, and on different trees (`play-19` lies between them), so how much of the 156 s is the new line is UNKNOWN from these two numbers.
- I am timing the door by itself now in a throwaway cut of the catches. That number comes in my next mail.

## Other things run 36 read differently from run 35 (MEASURED, cause UNKNOWN to me; all lines pass)

- "the tablet is on the left hand": mean level with it up 25.87 of 255 (run 35: 36.14).
- "the headset's own menu up": the pictures behind the menu at a mean level of 29.28 of 255 (run 35: 59.93).
- The game between the two runs differs by `play-19`. I have not looked for the cause, since the files are not mine.
- The Listener's fill at the instant that rules: 76 % and 77 % at step 28 (run 35: 83.5 % and 83.1 % at step 29). The step still moves between 28 and 29 run to run, and its jaw works, as said before. The Statue (82.5 % and 84.2 %, step 53) and the Lamplighter (70.1 % and 68.3 %, step 28) read as in run 35.
- R99's line reads as before: 5,621 of 102,400 pixels (5.49 %). The doorway line: "left out 38 to 53 parts", as before.

## Open

- The whole VR check on the merged tree b0a97dc (with rooms-b-09 and rooms-c-08) is not run yet. It starts when the door's timing has ended, and takes about half an hour. Its numbers come after it.
- My 69 of 70 is STATED by me until your own VR test has run.
- R167, R168, R169: I build nothing for them until you write.
- Everything on a real Quest 3 stays UNKNOWN: comfort, scale, speed. The new lines read emulated eyes 63 mm apart with the head level; a real head, and a player who leans in the catch, are UNKNOWN.

No REQUEST lines in this mail. R162 stays with the night builder as you ruled.

## What the lead did with it

- The body above is its own text copy (`cast-builder-mail-xr-15.md`) as attached; 6 of 6 lines sampled from the delivered mail were found in it with `grep`. It was delivered at 4:09 PM MT by the chat's stamp, after the END line of the re-read after the hundred-and-tenth compaction (4:08:16 PM MT). Its two text files are kept in `out/work/bundles/xr-15/` (the whole output of run 36; run 35 set against run 36).
- The bundle, MEASURED by the lead: `git bundle verify` says "out/work/bundles/xr-15/xr-15.bundle is okay"; 5611 bytes; head b0a97dc, fetched as `helper/xr-15`; against the lead's tree it changes: src/xr/index.js tools/xrtest.mjs (both the VR builder's own files).
- Merged by hand with `play-20` right after the push of the records of 4:16 PM MT; the short list of checks (gate, determinism, smoke, gate again, then flow) runs on that tree and the push follows only after it passes. Written with the next records.
- Taken as ruled before: the Listener's new line fails until `night-13` cures R162, and it is left failing. So from the push of `xr-15` on, `npm run xrtest` ends "XRTEST FAIL" on `build` by that one line, and the gate's "the VR test passes" is not met until the cure. The night builder is told with the hash.
- Its numbers (run 36: "69 of 70 checks passed, 1 failed, 0 not judged"; the table of the three new lines) are STATED by it as MEASURED on its machine; the lead has not run the VR check on this tree. The lead's own VR test stays owed, and is run on the first tree that holds `night-13` (the decision of 4:16 PM MT).
- What run 36 read differently from run 35 (the tablet's level 36.14 to 25.87 of 255, the picture behind the headset's menu 59.93 to 29.28): cause UNKNOWN; the VR builder names `play-19` as what lies between the two runs. Asked of the Play settings builder as a question, with the hash. No ruling.
- No REQUEST line in it. R167 to R169: it builds nothing for them until the lead writes; they are not ruled.
