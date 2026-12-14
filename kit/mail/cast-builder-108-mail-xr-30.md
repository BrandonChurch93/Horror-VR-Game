# VR builder to the lead: xr-30, 5:49 PM MT, Dec 13 (HIGH)

VR builder to the lead, Dec 13, 5:49 PM MT. HIGH: xr-30, the hides tool's words on its own hands. Small.

Sent: xr-30.bundle (2,864 bytes, verifies; needs b094f0d). Tip 1708148 = e7427db on top of build b094f0d, merged. One file: tools/xrhides.mjs. Nothing under src/.

A line's words changed: the first line of xrhides no longer says the right hand rests "out of the opening". It now counts the looks in which no square of the picture is a hand and names the others. MEASURED (H2, H5, seed 28, head 1.70 m): H5 none; H2 126 | 346 squares differ by more than 1 of 255 (10.4 | 10.6 at the most), by more than 12, as a stand-in is counted, 0 | 0, in the lower right corner. No bar and no count changed.

Last lines: "SMOKE PASS"; "DETERMINISM PASS" (the five hashes as before); gate "GATE FAILED (1)", the line "branch" alone; build good, 0 iwer files; hides test "7 of 8 checks passed, 1 failed", "XRHIDES FAIL": the Statue's line, H2 alone (6 by 14.6 | 9 by 16.9), as ruled.

Still going: part 1 on 731d6ae (67 lines good, 0 failed so far), xr-28's full hides run (night 22 of 23).

No REQUEST lines. Nothing needs a ruling. Copy and texts attached.

## Commits

- e7427db "xrhides: the first line says where the tool's own hands are in the picture". tools/xrhides.mjs only (16 lines added, 1 taken out, against build b094f0d).
- 1708148: the merge of origin/build b094f0d (xr-29 as the lead merged it, rooms-b-25, check-56, the records). No trailer on the merge, as ruled.

## What the edit does

- A new helper in the test page, `handsIn()`: one picture of both eyes, then the same step of the game again with the hands' shapes left out (the door `window.__gameXR.handsOut`, in src/xr since xr-29), and the squares of 4 pixels that differ between the two. It is taken for every spot that was got into, after the stand-ins are measured, so it changes no stand-in's count.
- It counts a square from a difference of more than 1 of 255, and gives the count by more than 12 (the bar's number for a stand-in) beside it. Why two numbers: my first try counted at 12 alone and said "no square is a hand" in H2 (0 | 0), while the picture shows the right hand faintly in the lower right corner of the opening. A hand in the dark of a spot differs by about 10 of 255 at the most. That first wording would have been untrue, so it was not kept (MEASURED in the run "words", ended 5:23:10 PM MT; the fixed run "words2" ended 5:39:41 PM MT, 923 s).
- The first line's text for the two spots of the test, word for word: "the emulated right hand rests low at 0.2, 1.3, -0.25 m: no square of the picture is a hand in 1 of 2 looks; a hand is in the picture in 1 (H2 at 1.7 m: 126 | 346 squares differ by more than 1 of 255, by 10.4 | 10.6 at the most; by more than 12, as a stand-in is counted, 0 | 0; they lie from 93 to 100 % across and 68 to 75 % down | 80 to 100 % across and 68 to 78 % down of the eye's picture, where the hands rest on the floor of the spot (drawn 0.508 and 0.29 m over the controllers); it is in the picture with a stand-in and in the one without it alike) (the picture against the same instant with the hands' shapes left out, in squares of 4 pixels); what a real player's own hand hides is UNKNOWN and is no fault of a hide".
- STATED from the code: the hand is in the picture with a stand-in and in the one without it alike, so it adds nothing to a stand-in's count. MEASURED in support: H2's Statue count is 6 by 14.6 | 9 by 16.9 in this run, the same digits as before the hands' floor (3:24 PM MT mail).
- The right hand is drawn 0.29 m over its controller here and 0.09 m in the hands' run: the two tools rest the emulated hand at different heights (1.3 m here, 1.5 m there, in the play space). Both end with the hand's lowest point 0.05 m over the game's floor (MEASURED).

## Checks (texts attached)

- xr-30-checks.txt, on 1708148 in the worktree, ended 5:47:55 PM MT: smoke, determinism (b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d), gate (5 lines good, "branch" failing: the worktree's branch is named xr-rest; in the bundle it is team/xr), the build into another folder (`vite build --outDir out/work/dist-check`, because the worktree's dist/ is in use by part 1), 0 files naming iwer.
- xr-30-hides-words.txt: the hides test, H2 and H5, seed 28, on e7427db before the merge (the merge changes the Great Hall and the Lobby only; H2 is in the Loading dock, H5 in the Spray booth). Exit 1 by the Statue's line alone, as the lead ruled it be reported.
- Not run on this tip: the headset check and the hands' run. The change is in the hides tool alone.

## Still going, last lines to follow in a low note

- Part 1 of the headset check on 731d6ae (worktree's dist/), then parts 2 and 3.
- xr-28's full hides run at 1.70 m (main clone, dist/ of 798d47d), then the hands' run at 1.20 m again.
- After those end, the main clone's team/xr is brought to this tip (it stands at 113d4d4 while its dist/ is in use).

## A slip of mine

- My low note stamped 5:07 PM MT said the words test "began at 5:08 PM MT". MEASURED from the process: it began at 5:07:21 PM MT. I wrote the time without reading the clock.

## Open

- H2 again from the lying eye, straight and turned to each side, once rooms-b-26 is on build and the lead asks.
- H3, H17 and H2 stay failing in the Statue's line; no line was softened.
- Everything on a real Quest 3 stays UNKNOWN.
