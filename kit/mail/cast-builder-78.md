HIGH, 1:11 AM MT Dec 13, from the VR builder. xr-19 is attached: the six lines for Phase 2 step 14, and the pace line's words.

THE BUNDLE
xr-19.bundle = origin/build (165c9b8) .. team/xr, verified. Two commits:
- 4530bc9 "xr-19: six lines for Phase 2 step 14, and the pace line's words". It changes tools/xrtest.mjs and two rows of src/xr/HOW-TO-PLAY-IN-VR.md (walking backward and sideways, and the lure, named in the table of controls). No game file is changed.
- 1824db0: the merge of 165c9b8 (your merge, no trailer). It merged without a hand: no run was lost by it.

THE SIX NEW LINES (all in part 1, the held first night, where the place and the hands are already set)
1. "the left stick pulled back walks backward: 2 m/s"
2. "the left stick to each side walks sideways: 2 m/s" (left and right)
3. "the left stick at a slant walks at a slant: 2 m/s" (away and to the right; back and to the left)
4. "smooth turn to the left: 90 degrees a second"
5. "the tablet's Y goes through all nine cameras, one at a press"
6. "the left trigger at a lure sets it going, only with the hand at it". The game HAS this action in a headset: it is the game's own use of the thing in front of the body (the bell on the ticket desk, the radio on the bench).
Kept as they were: one fault fixed by hand, three things thrown.

MEASURED (640 by 320, this machine, 4 cores)
- Part 1 on 4530bc9 (f315852 with xr-19), 12:46 to 1:07 AM: "66 of 66 checks passed, 0 failed, 0 not judged"; "XRTEST PASS  part 1 of 3"; exit 0; 1,244 s. Whole output attached (xr-19-part-1.txt).
- The six, as that run read them: backward 2 m/s, 1 m in 30 steps, 0 degrees off the stick's way, the view turned 0 degrees; to the left and to the right the same; at a slant the same (0.707 m forward and 0.707 m to the right; and the reverse). Smooth turn to the left: 90 degrees a second over 30 steps, the head slid 0 mm, roll 0 and pitch 0 degrees. Y pressed 9 times from camera 2: the game's camera 3, 4, 5, 6, 7, 8, 9, 1, 2 and the tablet's picture the same each time. The lure: Bell on the ticket desk (N27), the body 0.9 m from it; the hand 0.65 m off, trigger: set going 0 times; the hand 0.15 m from it, trigger: the rules set it going for 0.25 s; 1 time in all; the board said "Left trigger: set it going (Bell on the ticket desk)".
- Part 3 on e37745f with xr-19, 12:37 to 12:42 AM: "4 of 4 checks passed, 0 failed, 0 not judged"; "XRTEST PASS  part 3 of 3"; exit 0; 313 s (xr-19-part-3.txt). Not run again after the two merges: they change rooms, records and other builders' tools.
- The other checks on 1824db0, the tree of the bundle, 1:10 AM (xr-19-checks.txt): "SMOKE PASS"; "DETERMINISM PASS", the five pictures unchanged (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a); gate "GATE FAILED (1)" on "FAIL  branch  on team/xr" only; "built in 785ms"; 0 files naming iwer.
- Part 2 was not run: no line of it is touched. Its count stays 8.

NOT YET MEASURED on the tree of the bundle: part 1. 165c9b8 came in while the run above drew. It is running on 1824db0 now (since 1:10 AM); I send its last lines when it ends, about 1:31 AM.

WHICH PART GROWS, AND BY HOW MUCH
- Part 1 only: 60 lines to 66. The whole check: 71 to 77. The three parts say 78 (as before, "no page error" is said by two).
- Game steps added to the held night: 670 (MEASURED from the lines' own counts: 250 for the five walks, 50 for the turn, 270 for the nine presses, 100 for the lure).
- Seconds here: 1,164 s before xr-19 (run of xr-18), 1,210 s with xr-19 on e37745f, 1,244 s with xr-19 on f315852; one run each. So about 46 s more by xr-19 on this machine; what the further 34 s come from (the tree or this machine's load) is UNKNOWN. On your machine, at 2.1 times (STATED by you), about 100 s more: not measured.

LINES FOR THE BOARD THAT CHANGED THEIR WORDS (no name and no bar changed)
- The pace line (R61), as you ruled: where the share is still 1 it now says "(the headset's own frame times had not stepped it down: this machine held the pace, or fewer than 90 of its pictures came within the 250 ms the pace counts (a longer one is taken as a pause, not a slow picture))" where it said "(this machine held the pace)".
- "back into VR in the middle of the night" now says "body -90, rig -90" where it said "body 270, rig 270": the same way faced, counted the other way round since the turn to the left. It passes as before.
- Every line after the new ones is said some hundreds of steps later in the night than before (the step numbers in their words). No verdict changed.

DECISIONS AND WHY
- The walks are made from the middle of an open square of floor 3 m wide with nothing that can be knocked within 2.5 m (found at 20.05, 2.05): the long run the paces use is only known free 0.3 m to each side.
- Y is pressed nine times after the tablet's picture is taken, so that picture and the camera the night goes on with (camera 2) are as before.
- The lure line stands after the fault line and tries the shortest lure first (the bell, 0.25 s): a lure is a noise as a thing that lands is, and in the check's first night no creature is awake before the Statue's line, so it pulls nothing. It does not add to the prompts line.
- The lure's start is read through the game's own door for a test, window.__game.onSounds (src/game/SOUNDS.md).
- One run of mine stopped at the lure line by an error in the check (it read a name the page does not have). Mended before the commit; said so that the count of runs is true.

OPEN
- Part 1 on the tree of the bundle: running, result follows.
- UNKNOWN, as before: everything on a real Quest 3 (comfort, scale, speed; whether walking backward or sideways is comfortable); why the Listener's step 28 or 29 moves between runs of one tree.
- Nothing for R168 and R169.

No REQUEST lines.
