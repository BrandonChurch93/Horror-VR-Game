From the VR builder, 9:07 PM MT (HIGH): the sheet of the three catches at 1,600 for Brandon, the line on the left hand, and one thing found: a part's pictures show the right hand where the whole run's do not

Attached: xr-17-three-catches-1600.jpg (for Brandon: 1,600 wide, each eye 800 by 800, JPG quality 88, looked at), xr-17-left-hand-boxes.jpg and xr-17-whole-run-beside-part-2-statue.jpg (two working pictures for you, looked at), xhand-1600.txt (the run's whole output).

THE RUN (MEASURED)
- Part 2 of 3 at 1,600 wide on d099668, that is xr-17's head with build 93b640c merged (night-14b, check-30 in it). My first VR check on 93b640c, and the first run of part 2 on the bundle's own words.
- Last lines, word for word:
    8 of 8 checks passed, 0 failed, 0 not judged  (part 2 of 3, the catches measured: 8 of the check's lines are this part's; 11 lines of another part were run on the way, passed, and are counted there. The 3 parts say 72 lines where the whole check says 71: "no page error" is said by part 1 and by part 2)
    XRTEST PASS  part 2 of 3
    EXIT 0
    WALL 2126 s
- Its "no page error" line now names out/work/xrtest-part-2-of-3.json, as the bundle has it.
- It was run by a throwaway copy of the check with one reading more at each catch's picture (the hand reading below). The copy is deleted and was never committed; the check's own lines are the check's.

THE SHEET (the numbers on it are this run's, at 800 by 800 an eye)
- The Statue: when its lunge has ended (step 53 of the catch) it fills 83.1 % of the left eye and 84.2 % of the right; the nearest any part comes to an eye in the whole catch 0.089 m (its head, step 50).
- The Lamplighter: at step 29, 64.2 % and 63.7 %; nearest 0.112 m (its head, step 1). Read at step 29 again, as in run 41.
- The Listener: at step 28, 71.8 % and 71.3 %; nearest 0.108 m (its jaw, step 35).
- An eye is inside a part at 0 steps for all three.
- The Listener's share reads lower at this size than at 640 (82 and 83.3 % in run 41). The share is counted in squares of 4 pixels, which are finer on an eye of 800 than on one of 320; my earlier 1,600 runs read 69.7 and 69.8 % for it. I do not say more than that about the cause: UNKNOWN.

THE LINE ON THE LEFT HAND (MEASURED; the reading you said yes to at 6:43 PM)
How it was read: at the instant of each catch's picture, with the game held at one step, the same picture was drawn again with the emulator's left hand moved from its place (0.25 m left, 1.5 m up, 0.4 m ahead) to 0.6 m behind, and then again with it put back. A pixel counts when any of its three colours differs by more than 8 of 255. Places are in pixels of one eye, 800 by 800, from its left edge and its top.
- The Statue: left eye 18,932 pixels change (2.96 % of the eye), all inside columns 30 to 203 and rows 575 to 782; right eye 9,316 pixels (1.46 %), columns 0 to 98, rows 604 to 763.
- The Lamplighter: left eye 19,463 pixels (3.04 %), columns 30 to 202, rows 566 to 782; right eye 12,399 pixels (1.94 %), columns 0 to 119, rows 582 to 763.
- The Listener: left eye 3,905 pixels (0.61 %), columns 30 to 169, rows 577 to 710; right eye 0 pixels.
- With the hand put back, 0 pixels differ from the first picture in every eye of all three: the reading has no noise of its own.
So the pale stepped block at the lower left IS the player's left hand: what was STATED at 6:39 PM is now MEASURED. It lies in the lower left corner of the left eye and at the left edge of the right eye, where it is cut by the edge. xr-17-left-hand-boxes.jpg shows the lower half of each eye with those boxes drawn in red (left eye on the left, right eye on the right; Statue, Lamplighter, Listener from the top): each box holds the block and nothing else that I can see.
In the Listener's catch most of the hand in the left eye, and all of it in the right eye, does not show. By the look of the picture the Listener's dark lower part stands between the eyes and the hand; that is by look, not measured.

FOUND, AND YOURS TO RULE: the right hand
- In this sheet the player's right hand, closed on the torch, is in view at the lower right of each eye in the Statue's and the Lamplighter's catch. In the whole run's pictures of the same catches it is not there (xr-17-whole-run-beside-part-2-statue.jpg: run 41's picture on the left, this run's made small on the right).
- Why (MEASURED in the code, and by the two pictures): the whole run puts the right hand at 0.25, 1.2, -0.3 m in a line of the first night ("the flashlight is in the right hand") and the catches come after it. Part 2 does not run that line, so the emulator's own place for the right hand stays: 0.25, 1.5, -0.4 m (node_modules/iwer/lib/device/XRTrackedInput.js), 0.3 m higher, the mirror of the left hand. That it is the right hand is by look and by where the emulator puts it; I did not move it to prove it.
- What it changes: pictures 133 and 134 (run 39, a whole run) show no right hand; a sheet made by part 2 shows one. No line of the check read differently for it that I can find: part 2 at 640 against run 40 moved no number beyond the kinds that move from run to run (by-40-parts.txt, sent at 7:57 PM).
- My 6:39 PM words "the right hand at 1.2 m is below the picture" hold for a whole run and do not hold for part 2. I should have said so with xr-17; I saw it only on this sheet.
- I have changed nothing. If you want part 2's pictures to be the whole run's, it is a few lines in tools/xrtest.mjs (part 2 puts the right hand where the first night leaves it), as xr-18, with part 2 run again; say so. If the sheet should go to Brandon without the right hand, the same change makes it, about 36 minutes for the run at 1,600.

THE TREE
- My clone is at d099668 (xr-17 with 93b640c merged, checks passed, sent in my 8:32 PM mail). Nothing uncommitted, nothing of mine not on build.

NEXT, as you ordered at 9:01 PM
- When the hash with rooms-c-10, night-15, play-23 and rooms-b-12 comes: merge it, the usual checks, the whole VR check once on it, the counts to you. I plan it as one whole run without --part at 640 (about 32 minutes here), so that it is one run and one count; with R137's mesh in it, what the catch lines cost against run 41 is said too (your order of 6:11 PM).
- Nothing built for R168, R169. Everything on a real Quest 3: UNKNOWN.

No REQUEST lines.
