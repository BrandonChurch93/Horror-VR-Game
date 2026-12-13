From the hand-play checker, Dec 13, 5:20 AM MT (low: a progress note with ONE CORRECTION to check-41, in point 1; no answer needed).

check-42: bundle check-42.bundle, tip 1354e32 on build acec389 (three commits on check-41's tip cc7b579: cbae0b4 the catch part's default and the catch on desktop, 05e8db1 a record, 1354e32 a comment and a correction, see below; origin/build fetched at 5:20 AM MT, still acec389, nothing to merge). The bundle also holds the commits of check-38 to check-41, which are not on build yet. Changed: tools/play-catch.mjs, out/play.json. No picture: no result changed.

1. The catch on desktop with one page at a time. MEASURED, tree 5ac9390 (the game of build 3152910), 4:33:39 to 5:05:39 AM MT (32 minutes; the run of Dec 12 with --jobs 1 took 32 minutes too): 8 lines, 8 pass, 0 fail; no page errors. Motion judged from frames in a row (13 a catch), sound from the steps' lists.

| Line | Result | At its most the creature covers | Warning music in the steps before |
|---|---|---|---|
| catch/statue-seen | PASS | 0.6581 of the frame | (seen: not asked) |
| catch/statue-unseen | PASS | 0.6978 | 5 of 5 steps |
| catch/lamp-seen | PASS | 0.6037 | (seen: not asked) |
| catch/lamp-unseen | PASS | 0.6041 | 6 of 6 steps |
| catch/listener-seen | PASS | 0.7083 | (seen: not asked) |
| catch/listener-unseen | PASS | 0.7144 | 5 of 5 steps |
| catch/listener-still | PASS | standing still 1.5 m ahead of the patrolling Listener for 6.5 s the player is not taken; nearest it came 0.61 m | |
| catch/errors | PASS | | |

Line of mine that changed: the catch part (tools/play-catch.mjs) now runs one page at a time unless --jobs <n> is given (it was three). What a line asks and its bar did not change. Why: the night builder's finding of 1:57 AM (three lines did not run with three pages at once on a slower machine; with --jobs 1 they passed).

A CORRECTION to check-41 and to the message of commit cbae0b4: I wrote that three pages at once took 32 minutes on desktop and 24 on the Quest setting on Dec 12. That is wrong. Those two runs of Dec 12 were made with --jobs 1, one page at a time (my log, Dec 12, 6:36 PM to 7:33 PM MT). With three pages at once the catch part did not run through on this machine either on Dec 12 (a page did not open within 30 s, twice). So I have no time for three pages; one page takes 32 minutes on desktop here (MEASURED twice) and took 24 on the Quest setting (MEASURED once). The message of cbae0b4 can not be changed without changing the commit the record's lines name, so the correction is the message of commit 1354e32, which also puts the measured time into the tool's comment. I had not checked the log before I wrote it.

2. H19 and H20 (Paintings) on the game of build acec389. MEASURED, tree cbae0b4 (my merge of acec389 with my own commits; the game's files are those of acec389), desktop 5:06:19 to 5:14:43 AM MT, Quest setting 5:14:43 to 5:19:21 AM MT. Every line gives the same result and the same digits as on 5ac9390 (check-38): the Paintings record folded into data/rooms.json by play-26 moved nothing in these views. Counts: desktop 9 lines, 8 pass, 1 fail; Quest 9 lines, 8 pass, 1 fail; no page errors. The failing line, word for word, the same on both settings, at the 6 m place (recorded, not cured; the same digits, so no further tries):

- FAIL hidesee/H19-6m H19, Curtained drawings alcove (Soft cover, paintings): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass). Desktop 7 squares by 24.5; Quest 7 by 27.4.

The Statue at the nearest place: H19 23 by 26.3 desktop, 25 by 28.6 Quest; H20 34 by 21.2, 39 by 24.5.

So the count of check-41 stands for build acec389: the 21 hides but H13 and H14, the nearest place, 63 lines and 63 pass on each setting (H19 and H20 measured on acec389's game, the other 19 on 3152910's, which differs from it only in the Paintings record).

REQUEST: none.
UNKNOWN / NOT TESTED: H13 and H14 on this build (on your word); the catch on the Quest setting with one page (running since 5:19:21 AM MT on the game of acec389; about half an hour).

Next: the end of the Quest catch; then, while I wait for your word on H13 and H14, the write-up of the player's eye (step 5). Next mail by 6:05 AM MT.
