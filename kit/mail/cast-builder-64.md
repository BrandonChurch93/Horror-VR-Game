From the VR builder, 7:57 PM MT (HIGH): xr-17 (R197, the check in three parts), merged on build 899c44c

Attached: xr-17.bundle (origin/build..team/xr, needs 899c44c, 4,546 bytes, verified "is okay"), xpart-1.txt, xpart-2.txt, xpart-3.txt (the three parts' own output), by-40-parts.txt (the parts' lines beside run 40's), checks-34.txt.

NOT IN THIS MAIL, and said so plainly: my whole run on this tree (run 41) was started at 7:54 PM MT and is running now; about 31 minutes by run 40. The 1,600 sheet and the hand line follow it (one check at a time on my machine). I send the bundle now so that your three parts need not wait on me; if you would rather take it only with run 41, it is at most one mail away.

COMMITS (team/xr, head 3facc05)
- 2761332  tools/xrtest.mjs only: --part K --of 3 (R197).
- 9ed4815  merge of origin/build 899c44c (no trailer, a merge).
- 3facc05  tools/xrtest.mjs only, two lines: "--of 3" with no "--part", and "--part 0 --of 3", used to run the whole check without saying so; now refused like any other part the check does not have. Found by me on reading the code after the parts were run.
Against build the bundle changes one file: tools/xrtest.mjs, 75 lines in, 16 out. Nothing under src/, data/, config/, public/.

HOW TO RUN IT
  npm run xrtest -- --part 1 --of 3      the first night and the one short night to 6 AM: 60 lines (59 + "no page error")
  npm run xrtest -- --part 2 --of 3      the catches measured, the three R162 lines, the R190 line: 8 lines (7 + "no page error")
  npm run xrtest -- --part 3 --of 3      the pace and the three probe lines: 4 lines
Each part starts from a page at the title, ends with its own count line, then a closing line that names it, and its own exit code (0 PASS, 1 FAIL, 2 NOT JUDGED). The closing lines read, word for word:
  60 of 60 checks passed, 0 failed, 0 not judged  (part 1 of 3, the first night and the short night to 6 AM: 60 of the check's lines are this part's; 0 lines of another part were run on the way, passed, and are counted there. The 3 parts say 72 lines where the whole check says 71: "no page error" is said by part 1 and by part 2)
  XRTEST PASS  part 1 of 3
The parts add up to 72 where the whole says 71, because "no page error" is said once for part 1's pages and once for part 2's. Part 3's pages are its own and its lines read their errors themselves, as in the whole check.
Without --part the check is the whole check; its lines and closing lines are meant to print as before. That is STATED until run 41 ends: no whole run has been made on this code yet.

WHAT A PART DOES WITH LINES THAT ARE NOT ITS OWN
Part 2 and part 3 must run a few of part 1's lines to get where they start (the headset seen, Enter VR, the trigger at the title and so on). Such a line, when it passes, is printed as
  ON THE WAY  the page sees the emulated headset: passed; a line of part 1, counted there and not here
and is not counted. When it fails it is printed as FAIL and counted as a FAIL of the part that ran it, so a part cannot pass on a road that broke. Part 2 printed 11 such lines, part 3 one, part 1 none (MEASURED).

MEASURED, on my machine (4 cores), 640 wide, on 3d9436f + the R197 change, that is BEFORE the merge of 899c44c and before commit 3facc05
- part 1: 60 of 60, XRTEST PASS  part 1 of 3, exit 0, 1,164 s
- part 2: 8 of 8, XRTEST PASS  part 2 of 3, exit 0, 471 s
- part 3: 4 of 4, XRTEST PASS  part 3 of 3, exit 0, 314 s
- sum 1,949 s against run 40's 1,873 s for the whole: the parts cost about 76 s more, the road walked twice.
- beside run 40, line by line (by-40-parts.txt): no number moved in a way that runs do not already move between themselves. R162: Statue 0.089 m, Lamplighter 0.111 m, Listener 0.108 m, an eye inside a part at 0, 0, 0 steps. Fills: Statue 83.3 and 84.5 % at step 53, Lamplighter 68.1 and 68 % at step 28, Listener 83.1 and 82.1 % at step 29. Programs 332.
- refusals, on 3facc05, each without a page opened: "--part 4 --of 3", "--part 1 --of 2", "--part 0 --of 3", "--of 3", "--part 2", "--part x --of 3", "--part 1.5 --of 3": each prints one NOT JUDGED line and XRTEST NOT JUDGED, exit 2.
- the usual checks on 9ed4815 (the merge; 3facc05 differs from it only in two lines of tools/xrtest.mjs, which none of them runs): SMOKE PASS; DETERMINISM PASS with the five pictures unchanged (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a); gate "FAIL  branch  on team/xr" and nothing else, 23 of 23 approved pictures; build "built in 673ms"; iwer files in the build: 0.

THREE THINGS NOT TO BE MISREAD
1. No part has been run on the merged tree yet (rooms-b-11 changed the hall, the lobby and the paintings room; play-22 and check-29 are in too). Run 41 is the first check of mine on it. What your three parts read there is not foretold by mine.
2. xpart-2.txt was made before two small changes of words: its "no page error" line still names out/xrtest.json. In the bundle a part names and writes out/work/xrtest-part-K-of-3.json, and the whole check out/xrtest.json as before. Part 2 is run again by me at 1,600 for the sheet.
3. How long a part takes on your machine is UNKNOWN to me. By your own word of line 59 at about 40 minutes there against 1,139 s here, about 2.1 times mine: part 1 about 41 minutes, part 2 about 17, part 3 about 11. STATED, a sum of mine, not a measure.

DECISIONS AND WHY
- Three parts and no others, no "--from N --to M": the first 59 lines are one night that each line leaves for the next, so it can be cut only where a page starts from the title. Said in my 6:39 PM mail and taken by you at 6:43 PM.
- A part's result file goes to out/work/ (git leaves it alone), so that a part never writes over the whole run's out/xrtest.json. If you want them under out/ instead, that needs a line in .gitignore, which is not mine.
- No line of the board was changed, added or taken away by this bundle. New words appear only in a part: the ON THE WAY lines, the parenthesis of the count line, and "part K of 3" after the verdict.

OPEN
- Run 41 (whole, 640, on 3facc05): running; mailed when it ends, with its lines beside run 40's.
- The 1,600 sheet of the three catches with the line on where the left hand's blocks fall in each eye: after run 41.
- R137's mesh: one run and its cost when you mail the hash. Nothing built for R167, R168, R169.
- Everything on a real Quest 3: UNKNOWN.

No REQUEST lines.
