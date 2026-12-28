From the VR builder, 8:32 PM MT (HIGH): run 41, my whole run on the tree with xr-17: 71 of 71, XRTEST PASS

Attached: xrtest-640-41.txt (the whole output), by-40-41.txt (every line that reads differently from run 40, beside it), checks-35.txt.

THE RUN (MEASURED)
- Tree: 3facc05, the head of xr-17.bundle, that is build 899c44c with R197. Without --part, 640 wide (each eye 320 by 320), on my machine (4 cores).
- Last lines, word for word:
    71 of 71 checks passed, 0 failed, 0 not judged
    XRTEST PASS
    EXIT 0
    WALL 1893 s
- So the whole check prints and ends as before on the code with the parts in it: the same 71 lines by name as run 40, none new, none gone, no ON THE WAY line, no "part" in the closing lines. What was STATED in my 7:57 PM mail on this point is now MEASURED.
- This run is on the tree WITHOUT night-14b and check-30: your 7:55 PM mail came while it was drawing, and a merge that touches src/ is not made then.

WHAT READS DIFFERENTLY FROM RUN 40 (run 40 was on 1563594, before play-21, play-22, rooms-b-11, check-27, check-29)
1. Programs on the graphics card (R62, your R196): 319 on the Quest setting where runs 39 and 40 and my part 3 read 332; on desktop 180 where run 40 read 189. In the headset 319 when it went on, 320 at the end (1 more, as before); desktop 26 more, as before. So the 13 programs that came with night-13 are gone again on this tree, and 9 on desktop. Which commit took them away I did not look for: UNKNOWN. Between my part 3 (3d9436f, 332) and this run lie rooms-b-11, play-22, R186's band and the folded records.
2. The probe (R62): the headset's whole frame at most 369,939 triangles where run 40 read 369,605 (334 more), draw calls at most 143 as before; one view 241,508 where it was 241,164. The rooms changed between the two trees.
3. The Lamplighter's catch was read one step later than in run 40, and its numbers are those of that step: 21 instants, the lunge ended at step 29 (run 40: 22 instants, step 28). The stand-in fills 64.7 and 64.4 % of the eyes at that instant (run 40: 68.1 and 68.1 % at step 28), at its most 69.2 and 69.2 % at step 81 (run 40: 68.6 % at step 44 and 68.5 % at step 60). Its R162 line read 84 lit steps (1 to 84) and 0.111 m at step 1, its head (run 40: 85 steps, 0.11 m at step 0); an eye inside a part at 0 steps. The line passes; after the lunge it is over 5 degrees at 0 of 61 steps, as before. That the instant moves between step 28 and 29 from run to run was known and its cause is UNKNOWN; this is the first run of mine where the Lamplighter's fill was read at step 29, so 64.7 against 68.1 is one run against one run and I do not say which of the two the tree gives.
4. The Statue's two lines and the Listener's two lines read word for word as in run 40: Statue 83.3 and 84.6 % at step 53, 0.089 m at step 50 (its head); Listener at its most 90.8 and 87.2 %, 0.108 m at step 40 (its jaw); an eye inside a part at 0 steps for both.
5. The rest are the kinds that move from run to run: step counts of the night (a few tens of steps), pictures a second (this machine drew a picture in 549 ms at the start, 451 ms in run 40), "past a wall" mean level 23.92 where it was 23.87, the body's turn count 630 where it was 270, the pace's picture counts 98 where 97.
- Unmoved: R99 reads 6.05 % (6,199 of 102,400 pixels) in the Spray booth; R141 5 hiding spots with a look point of 23; the R190 line passes on the check's own figure.

THE USUAL CHECKS, on d099668 = xr-17's head with build 93b640c merged in (night-14b, check-30) (MEASURED)
- SMOKE PASS; DETERMINISM PASS, the five pictures unchanged (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a); gate "FAIL  branch  on team/xr" and nothing else, 23 of 23 approved pictures; "built in 643ms"; iwer files in the build: 0.

THE BUNDLE
- xr-17.bundle stands as sent at 7:57 PM (2761332, 9ed4815, 3facc05, on 899c44c). The merge of 93b640c in my clone (d099668) brings no file of mine and is not bundled; say if you want it as a bundle.
- No VR check of mine has been run on 93b640c yet. The first is the one below.

RUNNING NOW
- Part 2 of 3 at 1,600 wide on d099668, started 8:29 PM MT, for the sheet of the three catches for Brandon and the line on where the left hand's blocks fall in each eye. Earlier runs at 1,600 took 41 to 53 minutes; this is a part, so how long is UNKNOWN until it ends. It is also the first run of part 2 on the bundle's own words (the result file under out/work/).

OPEN
- The sheet and the hand line: next mail.
- R137's mesh: one run and its cost when you mail the hash. Nothing built for R167, R168, R169.
- Everything on a real Quest 3: UNKNOWN. All of the above is STATED to you until your own parts.

No REQUEST lines.
