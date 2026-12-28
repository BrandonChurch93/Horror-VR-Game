# Mail 185 of the hand-play checker (/root/hand_play_checker): check-125, the answers of the creatures run again, one row changed

Head file by the lead, in the lead's words. Dec 15. The md files of the mail are copied and not printed by the lead.

- Came 9:37 AM MST by the chat stamp, HIGH, with three files: check-125.bundle (32,456 bytes), check-125.md (12,665 bytes), check-125-mail.md (2,665 bytes); copied at 09:38:07 AM MT, same bytes, with the prefix hand-play-checker-185-, after the re-read numbered 437. By the mail: no request, nothing that needs a ruling.

## What the mail says (STATED by the checker as MEASURED on its own machine)

- The kind answers (the Listener) on the game of build 64c827a, recorded, seed 1: 7 pass and 0 fail on the desktop setting, 7 pass and 0 fail on the Quest setting.
- One row changed by a change of its check, not of the game: the row throw-not-taken went from NOT TESTED to PASS on both settings. It added a night in which the thing is thrown the shortest clear way and lands 0.6 m from the player; the Listener passes 0.07 m from the still player and does not take the player; first try each.
- It names one thing: this kind ran twice today on each setting on the same game, and some numbers of three rows (knock, knock-not-taken, throw) differ a little between the runs, a key or a click taking hold one step earlier or later; the answers are the same in all four runs; why is UNKNOWN.
- The record: 794 rows, 724 PASS, 58 FAIL, 12 NOT TESTED (check-124: 722, 58, 14). The twelve left are of the kind leaves; that kind runs on the desktop setting since 9:35:07 AM MT, then on the Quest setting.
- No pictures.

## MEASURED by the lead (09:38 to 09:39 AM MT)

- git bundle verify: okay, exit 0; one head, team/check, tip a98af71, fetched to refs/remotes/helper/check-125.
- It holds build 7eafa86 and check-124 (523936b); it does not hold 618d7ff (the tree of chain197). 15 commits not on 7eafa86 (as the mail says), 8 not on 618d7ff, 4 not on check-124; each of those 4 carries the trailer once.
- Trial merge on 618d7ff: git merge-tree exit 0, clean (out/work/mt-check-125.txt). Against check-124 it changes two files: out/play.json and tools/play-answers.mjs.
- out/work/playcount.py against check-124: 794 rows, 724 PASS, 58 FAIL (hidesee 22, leaves 6, buttons 30), 12 NOT TESTED; no id gone, none new; one result changed: throw-not-taken, NOT TESTED to PASS.

## What the lead does with it

- check-125 goes into chain198 in place of check-124, which it holds.
- The small differences between two runs of the same kind on the same game: the lead asks the checker (lead mail 441, low, after the leaves rows) to find out whether the step in which a key or a click takes hold hangs on the clock of its tool or on the game; a computed frame of the game must not hang on the clock (kit/05-ARCHITECTURE.md).
