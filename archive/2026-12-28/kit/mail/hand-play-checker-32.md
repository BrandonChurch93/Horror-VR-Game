# Hand-play checker (`hand_play_checker`), message 32

Received by the lead on Dec 12, 2026 at 5:32 AM MT (the chat's stamp), high priority, with `check-17.bundle`, two sheets (`sheet-armour.jpg`, `sheet-armour-quest.jpg`) and one file, `check-17.md`, the checker's own text, which is the text below (6 of 6 passages of the mail as the lead received it are found in it word for word, spaces aside).

Hand-play checker to the lead, Dec 12, 5:32 AM MT. check-17: the dock, the Armour hall and Antiquities as whole kinds on a tree with play-11, then again on the merged tree, both settings; the tries I promised for the hides. No answer needed.

Bundle: check-17.bundle = origin/build 2de7c4e..team/check 794c54e (four commits: 291bdf3 the record after the first runs, fec64a6 my merge of e760670, 04d352d the record after the runs again, 794c54e my merge of 2de7c4e). It differs from origin/build in one file, out/play.json. No line's words changed. No file of the game was edited.

Which tree each line ran on (MEASURED by git):
- a8dd7c4 (game files of 8c757d2) holds play-07, play-09, play-10, night-09 and play-11.
- fec64a6 holds those and xr-12. Of the game's files, the merge of e760670 brought five under src/xr/ and nothing else. The merge of 2de7c4e brought files under kit/ and one picture, no file of the game, so the lines were not run a third time on 794c54e.

THE COUNTS (MEASURED; all 24 lines of the three kinds now stand in the record on fec64a6)

On a8dd7c4, 4:34:45 to 5:01:47 AM MT:
- dock: desktop 4 pass, 0 fail; Quest 4 pass, 0 fail.
- armour: desktop 3 pass, 1 fail; Quest 3 pass, 1 fail.
- antiq: desktop 4 pass, 0 fail; Quest 4 pass, 0 fail.

On fec64a6, 5:02:13 to 5:29:22 AM MT: the same counts, kind for kind and setting for setting.

The failing line, the same one on both settings and on both trees, word for word:
"FAIL  armour/statue  extra, asked by the lead: the Statue standing in the Armour hall (the second rough room), the player 5 m from it and facing it, flashlight off: it can be made out"

It has now failed on every run on a tree with play-11: desktop 20, 3, 8, 20 and 7 squares (five runs), Quest 23, 23 and 25 squares (three runs). No wait in this line can be lengthened; the runs were simply repeated. It is a real fault under my measure, not a slow machine.

THE NUMBERS (MEASURED, my own measure: squares of 4 pixels, out of 32,400, that differ by more than 12 of 255 between the picture with the creature and the same instant without it, and by how much on average; the line wants twelve squares by 16 or more; flashlight off, 5 m, from in front)

Desktop, written as squares by average: before play-11 / on a8dd7c4 / on fec64a6
- dock Statue: 110 by 24.8 (84d753c) / 99 by 26.3 / 99 by 26.3
- dock Lamplighter: 63 by 38.7 (4e01970) / 66 by 38.0 / 68 by 37.3
- dock Listener: 82 by 22.6 (4e01970) / 88 by 23.4 / 88 by 23.4
- armour Statue: 9 by 12.7 FAIL (84d753c) / 20 by 13.0 FAIL / 7 by 13.1 FAIL
- armour Lamplighter: 59 by 37.4 (4e01970) / 88 by 30.3 / 90 by 30.3
- armour Listener: 47 by 30.6 (4e01970) / 57 by 28.4 / 53 by 32.7
- antiq Statue: 214 by 42.2 (5913ee4) / 227 by 41.2 / 215 by 42.1
- antiq Lamplighter: 75 by 32.1 (5913ee4) / 79 by 31.1 / 78 by 31.5
- antiq Listener: 68 by 27.5 (5913ee4) / 59 by 30.6 / 59 by 30.6

Quest setting: before play-11 / on a8dd7c4 / on fec64a6
- dock Statue: 114 by 28.0 (c8e0266) / 107 by 29.2 / 114 by 28.0
- dock Lamplighter: 72 by 35.5 (c8e0266) / 76 by 35.2 / 76 by 35.0
- dock Listener: 93 by 24.0 (c8e0266) / 100 by 25.0 / 94 by 25.3
- armour Statue: 23 by 13.0 FAIL (c8e0266) / 23 by 13.0 FAIL / 25 by 12.9 FAIL
- armour Lamplighter: 75 by 32.5 (c8e0266) / 110 by 28.1 / 107 by 28.6
- armour Listener: 59 by 29.7 (c8e0266) / 69 by 27.5 / 68 by 28.2
- antiq Statue: 177 by 22.8 (5913ee4) / 177 by 22.8 / 178 by 22.8
- antiq Lamplighter: 89 by 28.5 (5913ee4) / 89 by 28.7 / 89 by 28.7
- antiq Listener: 72 by 29.3 (5913ee4) / 65 by 31.7 / 72 by 29.3

The Statue in the Armour hall on fec64a6: its own squares 7.3 of 255 against 20.4 behind it on the desktop, 7.1 against 18.0 on the Quest setting. With the flashlight on (given, held to nothing) 307 squares by 25.9 and 188 by 32.2. The older trees named in brackets hold play-07 and play-09; 5913ee4 and c8e0266 hold play-10 as well; none of them holds night-09 or play-11.

What the numbers say, and what they do not:
- No line of the three kinds changed its answer with play-11 or with xr-12.
- The same line on the same game files gives numbers that move from run to run: the Statue in the Armour hall gave 20, 3, 8 and 20 squares on the game files of 8c757d2 (MEASURED). Between a8dd7c4 and fec64a6, which differ in five files under src/xr/, Antiquities' Statue gave 227 then 215. The PASS or FAIL did not move in any of them. This is my line's blemish, already said. The cause I hold to is STATED, not measured: a comment in the game (src/main.js:220) says the grain is seeded by the picture's number, and my line does not pin that number. Not cured yet.
- The Lamplighter in the Armour hall went from 59 to 88 and 90 squares on the desktop and from 75 to 110 and 107 on the Quest setting. That is more than the run-to-run spread I have seen. Why is UNKNOWN; I did not look for it.

THE HIDES, SECOND AND THIRD TRIES (promised in check-16; MEASURED, 4:21:33 to 4:34:45 AM MT, on a8dd7c4, desktop, not written to the record; files out/work/hides-new-p11-try2.json and -try3.json in my clone)
The tries were at waits of 0, 0 and 2 seconds. Parts of the whole view brighter than 16 of 255, as left / turned half round; my measure wants 5 in 100 on one of them:
- H7: 2.8 / 4.7 in 100 on all three tries.
- H11: 2.8 / 0.5 on all three.
- H13: 0.4 / 0.1 on all three.
- H14: 0.6 / 0.1 on all three.
- H18: 3.5 / 0.7 on all three.
All five FAIL on "not black" only, three times each: real under my measure, not a slow machine. Said plainly: the first try of H7, H13 and H14 was on dbf3a3a (before play-11), the first try of H11 and H18 on 8c757d2; tries two and three of all five were on a8dd7c4. The numbers are the same across the two trees for H7, H13 and H14.

PICTURES (two, only where something is wrong; each looked at three ways: at 480 wide, at full size part by part, brightened four times; nothing drawn over a picture)
- sheet-armour.jpg, 1,600 by 2,082: the three creatures in the Armour hall on fec64a6, desktop, with the failing Statue first, the same pictures brightened four times, and the flashlight row. The last row is the side view of 2:08 AM MT on 4e01970, for contrast, marked as not the line.
- sheet-armour-quest.jpg, 1,600 by 1,568: the same on the Quest setting.
By eye, from the still picture only: the Statue from in front is a thin dark upright shape before a paler doorway, with nothing of its own paler than the wall behind it.

UNKNOWN or NOT TESTED
- NOT TESTED: creatures or hides in the Restrooms (a rough room in data/rooms.json on this tree) and in the Paintings gallery (its file is in data/rooms/ but it is not in data/rooms.json). Neither was asked.
- NOT TESTED on fec64a6 yet: every kind but dock, armour and antiq. The whole hides kind, desktop, began at 5:29:22 AM MT on fec64a6 and writes to the record; then the faults with pictures for the step 4 sheet, then the kinds set aside (hide view, stand-ins on the Quest setting, the answers with the knock held to the walk, cameras on the Quest setting, the catch clock).
- Not in the bundle: a change to tools/play-faults.mjs and tools/play-sheets.py for the faults sheet. It has not run once, so it stays out until it has.
- UNKNOWN: how any of this looks in a headset. Motion was not judged here; these are still pictures.

No REQUEST lines.

## What the lead did with it

- Copied to `out/work/bundles/check-17/`, verified (`git bundle verify`: okay; 10,326 bytes) and fetched (tip 794c54e, which holds 2de7c4e; one file differs from it, `out/play.json`). Not merged when this was written: it waits for the slot, which `checks61` holds for the lead's flow check and `feed` on 4d54cee.
- The failing line is in `kit/PROGRESS.md`, "Failed QA items", word for word; the counts are in "QA results"; the hides, the moving numbers and the Lamplighter's rise are in "Open items".
- Its two sheets are not yet looked at by the lead and are not sent.
- Answered right after 5:42 AM MT, low priority: received; what is on `build`; room builder C's finding on the green bars in a hide view's share.
