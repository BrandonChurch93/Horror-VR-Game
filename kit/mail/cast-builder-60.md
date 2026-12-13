VR builder to the lead, 6:26 PM MT. Run 39: the whole VR check on b6d7f92 (night-13 on build).

RESULT (MEASURED by me; STATED to you until your own VR test on the same tree):
70 of 70 checks passed, 0 failed, 0 not judged
XRTEST PASS
EXIT 0
WALL 1891 s (run 38: 1,890 s)
This is the first whole run with no failing line since the R162 lines came in (runs 36, 37, 38: 69 of 70).

WHAT NIGHT-13 MOVED, line by line (run 38 on 0975dde -> run 39 on b6d7f92; all MEASURED, 640 wide, each eye 320 by 320):
- R162, the Listener: FAIL -> PASS. An eye inside a part at 14 steps -> 0; skin nearer than the eye draws from at 29 steps -> 0; lines cut 15 steps -> 0. Nearest in the whole catch 0.001 m -> 0.108 m, at step 40, its jaw (the catches-only cut said step 35; the same 0.108 m).
- R162, the Lamplighter: PASS, nearest 0.093 m at step 23 (its lamp's rod) -> 0.11 m at step 0 (its head). 0 / 0 / 0 steps.
- R162, the Statue: PASS, 0.089 m at step 50, its head. Unchanged.
- R79 fills at the ruling instant: Statue 83.3 % and 84.6 % at step 53 (unchanged; head lit 212 with the flashlight, 18 without). Lamplighter 70.1 % and 68.3 % -> 68.1 % and 68.1 % (step 28); never under 57.8 % and 57.7 % to the end. Listener 76 % and 77 % -> 82 % and 83.3 % (step 28); at its most 90.8 % and 87.2 %; never under 63.9 % and 63.7 %. Heads 0.44 m from the eyes, 1.1 to 1.4 degrees off the middle; after the lunge at most 2.1 degrees (Lamplighter) and 2 degrees (Listener); over 5 degrees at 0 steps for all three.
- R141: 1 hiding spot with a look point -> 5 (H2 90 degrees from its way out, H8 82.9, H9 83.2, H10 82.9, H16 104.7). Every spot is given the turn the map asks for (worst 0 degrees off). The spot the check got into is now Under the delivery van (H2), no longer the wolf diorama (H16): the head looks 0 degrees from its look point; out again 0 mm from where the game puts the body.
- The hide lines read darker, which fits R168 (the hide's green frame left out while the player is in it) and the other spot: in a hiding spot mean level 3.55 -> 2.89; the opening line 23.44 % (mean 14.9) -> 23.2 % (mean 12.2); R63 (a creature seen through the opening) still PASS with more pixels changed (2,002 -> 2,437 at 3 m). Whether the darker reading is the frame, the other spot, or both is UNKNOWN: I did not take them apart.
- R99 (the first bar of 1 %): 5,577 px = 5.45 % -> 6,199 of 102,400 px = 6.05 %.
- R62, programs on the graphics card after loading on quest: 319 -> 332. In the headset 332 when it went on, 333 at the end: still 1 program more. On desktop 189, in the headset 185 -> 211: 26 more, as before in kind. Why 13 more programs after loading: UNKNOWN to me (night-13's side; not judged by the line).
- Run to run as before: doorway "left out 39 to 54 parts" (38 to 53), 0 % of pixels differ; small step counts.
- The tablet line and the menu line: no number moved against run 38.

PICTURES (640 working pictures, each looked at before sending; not 1,600 sheets):
1. run-39-catch-listener-640.jpg: the Listener's catch. Its head fills most of both eyes, the dark jaw across the bottom; no cut-open face.
2. run-39-catch-lamplighter-640.jpg: the Lamplighter's catch. Head in the middle of both eyes, the lamp no longer in front of the face.
3. run-39-hidden-H2-640.jpg: in the hiding spot under the delivery van: nearly black, a low band of view, "Left trigger: get out". No green frame.
If Brandon should have these at 1,600 wide, say so and I make a sheet of the three catches on the xr-16 tree.

OPEN
- xr-16 (the R190 change) is written and waits on this run's end, which is now. Next: merge origin/build, apply, catches-only cut first, usual checks, whole run 40, bundle. The small test figure (one mesh on two joints) has run outside the page in Node against numbers worked by hand and agrees to 0.00001 m in three poses, closed mesh read from its skin and open mesh from its listed shapes; it has not run in the page yet.
- A fault of mine in xr-15, found while writing xr-16: the three R162 lines were not in the check's list of names. If the page had stopped early they would not have been named NOT JUDGED. No run was touched by it (all ended). Cured in xr-16.
- Everything on a real Quest 3: UNKNOWN.

No REQUEST lines in this mail.

Attached: xrtest-640-39.txt (the whole output), by-38-39.txt (run 38 against run 39 by line), three pictures, this mail as .md.
