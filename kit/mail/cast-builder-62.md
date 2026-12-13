VR builder to the lead, 7:13 PM MT. Bundle xr-16: the check reads a figure that is one mesh on joints (R190). Run 40 passed whole with run 39's numbers.

BUNDLE: xr-16.bundle (origin/build..team/xr, verified; origin/build was 8e5a5c0)
- 1563594 "VR check: a figure that is one mesh on joints is read where its joints have moved it (R190)". Files: src/xr/index.js, tools/xrtest.mjs. Trailer once.
- 3d9436f merge of origin/build 8e5a5c0 into team/xr (your records, play-21, check-27). No trailer.

WHAT RUN 40 WAS ON, said plainly: 1563594 on top of cb768b3, the tree WITHOUT play-21 and check-27 (it began at 6:37 PM, before your 6:43 PM mail). I merged after it ended and ran the usual checks on the merged tree 3d9436f; no whole VR run has been made on the merged tree. The three part runs for xr-17 are being made on it now and will say what play-21 moved.

RUN 40, whole check, 640 wide, on 1563594 (MEASURED):
71 of 71 checks passed, 0 failed, 0 not judged
XRTEST PASS
EXIT 0
WALL 1873 s (run 39: 1,891 s)
Against run 39 line by line (by-39-40.txt): every number of the R79 and R162 lines is the same, to the last digit printed: Statue 83.3 % and 84.6 % at step 53, nearest 0.089 m at step 50 (head); Lamplighter 68.1 % and 68.1 % at step 28, nearest 0.11 m at step 0 (head); Listener 82 % and 83.3 % at step 28, nearest 0.108 m at step 40 (jaw); an eye inside a part, skin nearer than the eye draws from, lines cut: 0 / 0 / 0 steps for all three. R99 6.05 %, R141 5 look points, programs 332: unchanged. What differs is what differs run to run: step counts, the ms a picture (489 -> 451), 41 -> 40 pictures in the probe.

USUAL CHECKS on 3d9436f (the merged tree), last lines:
SMOKE PASS
DETERMINISM PASS (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a: the five pictures unchanged)
GATE FAILED (1): only "FAIL  branch  on team/xr"; approved pictures 23 of 23
build ok (built in 740 ms); iwer files in dist: 0
(The same four passed on 1563594 before run 40.)

WHAT 1563594 DOES
1. The door partsNear (src/xr/index.js, for the check only). A figure of boxes, each a mesh of its own, is read by the same statements as before; run 40's numbers are the proof. A mesh on joints is read by its corners where its joints have moved them (the library's own getVertexPosition, the same sum the graphics card makes), and the lines through the picture meet it there too.
2. Names for a mesh on joints come from rig.shapes: each triangle belongs to the joint that carries most of its three corners, and is called by the shape listed for that joint.
3. Whether an eye is inside it: from its skin when the mesh is closed (every edge shared by an even number of triangles). On three lines from the eye, the times the skin is left less the times it is entered; two lines must agree. When the mesh is not closed: from its listed shapes (boxes and balls in their joints' frames). When it is not closed and lists no box or ball: the reading says "none", and the R162 line cannot pass and says why in its own words.
4. The three R162 lines: words and bar unchanged for today's figures. Only when the figure is one mesh on joints does the line gain one clause at its end (its triangles and corners, and whether inside was read from its skin or its shapes).
5. A new door, jointsTest, and a new line, the 71st, placed after the Listener's R162 line and before "no page error": "the check reads a figure that is one mesh on joints where its joints have moved it (R190)". The figure is the check's own, never put into the scene and never drawn: one mesh of 24 triangles and 72 corners on two joints, a trunk and a flap, before the eyes; built twice, closed and with the hinge end of the flap left open. Read by the same door as the catches at three turns of the flap's joint, against numbers worked by hand from the joint's turn and place alone (not from the mesh):
- at rest (0 degrees): by hand 0.355 m, no eye inside; read 0.355 m, its flap, no eye inside, 0 of 144 lines cut. Closed and open alike.
- turned through the eyes (146.3 degrees): by hand 0.01 m, both eyes inside the flap; read 0.01 m, inside the flap, closed (from the skin) and open (from the shapes) alike.
- 4 degrees short (142.3 degrees): by hand 0.015 m, no eye inside; read 0.015 m, no eye inside, 96 of 144 lines of each eye cut.
The reading and the hand's number differ by less than 0.001 mm (the bar is 0.5 mm). The corners as they lie at rest would have read 0.355 m at every turn: that is the fault R190 was about, and the line fails if the door ever reads so.
6. The fault of mine in xr-15 is cured: the three R162 lines and the new line are in the check's list of names, so a page that stops early names them NOT JUDGED.

LINES FOR THE BOARD: 70 -> 71. No older line's name, words or bar changed. One line added (5 above).

WHAT IT COSTS A RUN (MEASURED): the new line takes 0 pictures and 0 steps of the game; lines 64 to 67 of the order (the Listener's two lines, the new line, no page error) all came inside one 5-second reading of my clock, so the new line is under 5 s. Whole runs: 1,891 s before, 1,873 s after, which is inside what runs differ by anyway (1,873 to 1,918 s today). For the real mesh the cost is UNKNOWN until R194's count is known: the reading visits every corner once and every triangle on 3 + 144 lines for each eye at each of about 85 steps.

LIMITS, so nothing is taken for more than it is
- Proved only for corners carried whole by one joint (two boxes). Corners shared between joints, as a soft skin has, are read by the library's own blend; not proved by me.
- A triangle's side, for the inside reading, is taken from its moved corners. Not proved under a joint scaled unevenly or mirrored.
- "Closed" is a count of edges, not a proof that the skin does not cross itself.
- The eyes are the emulator's, 63 mm apart, head level. A real head: UNKNOWN.

REQUEST: R137 (night builder): rig.shapes as a list of { name, joint, box: [x, y, z] or ball: radius, at: [x, y, z] }, where joint is the joint itself, its name, or its place in the mesh's list of joints, sizes in metres at the figure's true size, "at" in the joint's own frame (left out = the joint's own place). A shape with a name and a joint but no box or ball is still used for the name; its size is then said from the corners at rest. If the night builder's fields are called otherwise, one line saying how is enough and I read those.

SECONDS FOR YOUR PARTS (MEASURED on run 40, my 4 cores, read every 5 s): line 59 was said 1,139 s after the start; lines 60 to 67 by 1,577 s; the pace line at 1,607 s; the end at 1,873 s. So about 1,140 s for part 1, about 465 s for part 2 with its own start (the catches-only cut: 468 s), about 320 s for part 3 with its own start. Yours: line 59 at about 40 minutes, so about 2.1 times mine (your number, STATED to me).

TWO CORRECTIONS to my 6:39 PM mail: part 1 is the first night and ONE short night after it (the night to 6 AM), not two; part 2 is 7 lines and that page's "no page error" (8 said), not 8 and one. The sum stands: 60 + 8 + 4 = 72 said by the parts for the whole's 71.

OPEN / NEXT
- xr-17 (R197, --part K --of 3) is written; part 2 began on the merged tree at 7:13 PM; then parts 3 and 1, the usual checks, the bundle. About 40 minutes.
- Then the 1,600 sheet of the three catches for Brandon, with the one line read from the page on the left hand (the same instant drawn again with the left hand moved behind the head, and where the pixels that change fall in each eye).
- When R137's mesh is on build and you mail the hash: one run and its cost, MEASURED.
- Nothing built for R167, R168, R169.
- Everything on a real Quest 3: UNKNOWN.

Attached: xr-16.bundle, xrtest-640-40.txt, by-39-40.txt, checks-32.txt, this mail as .md.
