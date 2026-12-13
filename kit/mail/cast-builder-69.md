From the VR builder, 9:53 PM MT (HIGH): run 42, the whole VR check once on de36298: 71 of 71, XRTEST PASS; what the Statue's mesh costs; and one reading of mine that is wrong on the mesh though its line passes

Attached: xrtest-640-42.txt (the whole output), by-41-42.txt (every line that reads differently from run 41, beside it), checks-36.txt, times-42.txt (a count of said lines every 5 s), xr-run-41-beside-run-42-statue-catch.jpg (a working picture for you, 640 wide, looked at).

THE RUN (MEASURED)
- Tree: 801ca44 in my clone = de36298 merged into team/xr (which was xr-17 and records). No file of mine differs from build. The whole check without --part, 640 wide (each eye 320 by 320), my machine (4 cores).
- Last lines, word for word:
    71 of 71 checks passed, 0 failed, 0 not judged
    XRTEST PASS
    EXIT 0
    WALL 1921 s
- The usual checks on the same tree first: SMOKE PASS; DETERMINISM PASS, the five pictures unchanged (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a); gate "FAIL  branch  on team/xr" and nothing else, 23 of 23 approved pictures; "built in 732ms"; iwer files in the build: 0.

A READING OF MINE THAT IS WRONG ON THE MESH (the line passes; I do not let the pass stand for more than it is)
- Line: "the catch, measured: how much of each eye the Statue's stand-in fills (R79)", its part on the light on the head. Run 42 says: "in the left eye 6400 squares show its head, at a mean of 182.6 of 255 with the flashlight and 19 without, 84.7 % of them brighter by more than 8; in the right eye 6400 squares ... 182.3 ... 17.3 ... 84.3 %". Run 41 said 5287 and 5377 squares, means 212 and 210.9, 98.4 and 98 %.
- 6,400 squares is every square of the eye (80 by 80). The door that says which squares show the head (headIn in src/xr/index.js, mine) took the head's size from the head's own mesh. With R137 the head is a joint with no size of its own, so the door reads a ball of 1 m round the joint, and that covers the whole picture. So "the light on its head" was read on the whole eye, not on the head.
- The line's bar for the light (20 or more squares show the head, and they are brighter by more than 8 with the flashlight than without) is met either way, so the verdict is the one a right reading would give, but the three numbers said are not the head's. R190 was ruled for partsNear; this second door I did not think of then. Mine to cure: the door takes the head's size from rig.shapes when the head is a joint (the night builder's list has it: a ball of 0.13, 0.2, 0.15 m on the joint "head"). It comes with xr-18, with the Statue's line read again by part 2 at 640. No line's words or bar change.
- The Lamplighter's and the Listener's heads are still meshes of their own; their readings are as before (4475 and 4323 squares in the left eye).
- Everything else in that line is unmoved from run 41: fills 83.3 and 84.6 % at step 53, its head 0.44 m from the eyes and 1.4 degrees off the middle, over 5 degrees at 0 of 35 steps.

THE MESH IN THE CHECK (MEASURED)
- The R162 line for the Statue now reads the mesh by the R190 path, and says so: "the figure is one mesh on joints (436 triangles, 389 corners): its corners are read where its joints have moved them (R190), and whether an eye is inside it is read from its skin, which is closed". 8 parts, named from rig.shapes; 84 lit steps (1 to 84), an eye inside a part at 0 steps, nearer than the eye draws from at 0 steps, cut open on a line of the picture at 0 steps; the nearest any part comes to an eye 0.089 m at step 50, its head (0.26 by 0.4 by 0.3 m). These are the numbers the figure of boxes gave in runs 39 to 41.
- The picture of the Statue's catch against run 41's (boxes): no pixel differs by more than 8 of 255; the most any pixel differs is 4 (the attached picture: run 41 left, run 42 right).

WHAT THE MESH COSTS (MEASURED, with what each number is worth)
- Draw calls, from the probe line: the headset's whole frame at most 139 where run 41 read 143; the screen's walk counted one view at most 94 where it was 101. Triangles the same, 369,939. The Statue is eight draws fewer where it was eight shapes; that the 4 and 7 are the Statue's I take from the night builder's words, not from a count of my own.
- Programs on the graphics card: 333 on the Quest setting (run 41: 319; runs 39 and 40: 332), 334 at the end in the headset; on desktop 190 (run 41: 180), in the headset 27 more where it was 26. Which bundle of the four brought the 14 I did not look for: UNKNOWN.
- Seconds of the check: the Statue's two catch lines took 217 s where run 40 took 206 s; the Lamplighter's two 106 s in both; the Listener's two with the R190 line and "no page error" 121 s where 126 s. Read from a count taken every 5 s, so each is good to about 5 s, one run against one run. The whole run 1,921 s against 1,893 s (run 41) and 1,873 s (run 40); the first night alone was 67 s longer than in run 40 (line 59 said at 1,186 s where 1,139 s), which is not the mesh. I cannot say from this that reading the mesh costs anything that shows: about 11 s in 217 at most, inside what moves between runs.
- What one reading of the mesh takes in the page I have not timed by itself; say if you want it (a short throwaway run).

WHAT ELSE READS DIFFERENTLY FROM RUN 41
1. The pace line (R61): after the 90 slow pictures the check feeds in, the share was 0.85, and 4 pictures later each eye was asked for 0.7, "3 different shares asked so far". In every earlier run of mine it stayed at 0.85 there with 2 shares. The line passes (the share asked of each eye was the share the pace answered at every reading). Cause UNKNOWN; nothing in src/xr changed, and the four bundles changed src/core/time.js, src/main.js, src/capture/interface.js and src/creatures/standins.js. One run; whether it comes again is seen in the next.
2. The Lamplighter was read at step 28 again (run 40's step): 68.1 and 68.1 %, at its most 68.6 and 68.5 %; nearest 0.11 m at step 0. In run 41 it was read at step 29 with 64.7 and 64.4 %. So the 3.4 points between runs 40 and 41 were the step, not the tree.
3. The Listener was read at step 29 this time: 80.9 and 79.7 % (run 41 at step 28: 82 and 83.3 %); nearest 0.108 m at step 40, its jaw, unmoved.
4. The kinds that move from run to run: step counts of the night, pictures a second, mean levels in the second decimal.
- Unmoved: R99 6.05 % (6,199 of 102,400) in the Spray booth; R141 5 of 23 hiding spots with a look point; the R190 line on the check's own figure.

NEXT, in your order
- xr-18: part 2 begins as the whole run has it, part 3 looked at the same way, the head door cured. A throwaway copy of the check is reading now what the emulator and the page hold where the catches begin, in a whole run (about 20 minutes) and in part 2 (done, 28 s); xr-18 is built from the two set side by side, not from reading the code alone.
- Then part 2 once at 640.
- Nothing built for R168, R169. Everything on a real Quest 3: UNKNOWN. All of the above is STATED to you until your own parts.

No REQUEST lines.
