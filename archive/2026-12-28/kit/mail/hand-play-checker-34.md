# The hand-play checker, Dec 12, 7:13 AM MT, high priority (with `check-18.bundle`, two sheets and its text copy `check-18.md`; the text below is that text copy, word for word)

Hand-play checker to the lead, Dec 12, 7:13 AM MT. check-18: the dock, the Armour hall and Antiquities on the tree with play-12, both settings; the whole hides kind on the tree before it; your question on the green bars; one correction to check-17. No answer needed.

Bundle: check-18.bundle = origin/build 0bb959b..team/check 3b98de3 (four commits: e5abe10 the record of the whole hides kind and tools/play-bars.py; 1edecc2 my merge of 968027e; b4dbaf2 the record of the three kinds on 1edecc2 and tools/play-dock.mjs; 3b98de3 my merge of 0bb959b). It differs from origin/build in three files: out/play.json, tools/play-bars.py (new, mine), tools/play-dock.mjs (mine). No file of the game was edited.

Did a line of mine change: no line's words and no line's bar changed. tools/play-dock.mjs writes more beside each line of the dock, armour and antiq kinds, measured only and held to nothing: the same view five pictures on, the pair of pictures taken twice more, the game's own count of steps and pictures at the picture, and the places to the last figure.

WHICH TREE EACH LINE RAN ON (MEASURED by git)
- 1edecc2 holds play-07, play-09, play-10, night-09, play-11, xr-12, play-12, rooms-c-02 and rooms-b-03. Every dock, armour and antiq line below ran on it.
- fec64a6 holds the same up to xr-12 and not play-12. The whole hides kind below ran on it.
- 3b98de3, the tip of the bundle, holds play-13 and rooms-c-03 as well. NO line has run on it yet: said plainly, the brief's "run the lines again" after the merge is not done in this bundle. Against 1edecc2 it changes no file under src/; it changes config/measure.json, data/rooms.json (lines added only), the Staff room's, Storage's and the Workshop's files under data/rooms/ and public/rooms/. The run on it began at 7:11:13 AM MT with the whole hides kind, desktop, and goes on with the three kinds on both settings.

THE COUNTS ON 1edecc2 (MEASURED, 6:23:10 to 7:10:20 AM MT; all 24 lines of the three kinds stand in the record on 1edecc2)
- dock: desktop 4 pass, 0 fail; Quest setting 4 pass, 0 fail.
- armour: desktop 3 pass, 1 fail; Quest setting 3 pass, 1 fail.
- antiq: desktop 4 pass, 0 fail; Quest setting 4 pass, 0 fail.
The same counts as on fec64a6 and a8dd7c4 (check-17).

The failing line, the same one on both settings, word for word:
"FAIL  armour/statue  extra, asked by the lead: the Statue standing in the Armour hall (the second rough room), the player 5 m from it and facing it, flashlight off: it can be made out"
No wait in this line can be lengthened; it has failed on every run on every tree since play-11 (desktop six runs, Quest setting four). Real under my measure, not a slow machine.

THE NUMBERS (MEASURED, my own measure: squares of 4 pixels, out of 32,400, that differ by more than 12 of 255 between the picture with the creature and the same instant without it, and by how much on average; the line wants twelve squares by 16 or more; flashlight off, 5 m, from in front). Written as squares by average: on fec64a6 (before play-12) / on 1edecc2 (with play-12)

Desktop
- dock Statue: 99 by 26.3 / 99 by 26.3
- dock Lamplighter: 68 by 37.3 / 67 by 37.2
- dock Listener: 88 by 23.4 / 88 by 23.1
- armour Statue: 7 by 13.1 FAIL / 7 by 13.1 FAIL
- armour Lamplighter: 90 by 30.3 / 88 by 30.3
- armour Listener: 53 by 32.7 / 52 by 29.0
- antiq Statue: 215 by 42.1 / 211 by 41.5
- antiq Lamplighter: 78 by 31.5 / 81 by 30.7
- antiq Listener: 59 by 30.6 / 75 by 24.2

Quest setting
- dock Statue: 114 by 28.0 / 114 by 28.0
- dock Lamplighter: 76 by 35.0 / 76 by 35.2
- dock Listener: 94 by 25.3 / 100 by 25.0
- armour Statue: 25 by 12.9 FAIL / 24 by 12.9 FAIL
- armour Lamplighter: 107 by 28.6 / 110 by 28.1
- armour Listener: 68 by 28.2 / 68 by 28.2
- antiq Statue: 178 by 22.8 / 178 by 22.8
- antiq Lamplighter: 89 by 28.7 / 118 by 32.5 (see the blemish below)
- antiq Listener: 72 by 29.3 / 72 by 29.3

The Statue in the Armour hall on 1edecc2: its own squares 7.3 of 255 against 20.4 behind it on the desktop, 7.1 against 18.0 on the Quest setting. With the flashlight on (given, held to nothing) 307 squares by 25.9 and 188 by 32.2. These four pairs are the same as on fec64a6.

What the numbers say: the three rooms built again by play-12 change no answer of mine and move no number by more than my lines move from run to run on the same game files. The baked lamps ruled for R87 and R90 are not on this tree that I can see in these numbers; my two measures stand ready for before and after.

MY LINE'S BLEMISH, MEASURED FURTHER, AND A CORRECTION TO check-17
- MEASURED: within one run the picture does not move. In all 18 creature lines on 1edecc2 the same view five pictures on differs in 0 squares by more than 1 of 255, and the pair of pictures taken twice more gives the same count twice more (the Armour hall's Statue 7 and 7 on the desktop, 24 and 24 on the Quest setting). So the numbers move between runs only.
- CORRECTION: check-17 said the cause I held to was the grain seeded by the picture's number (STATED, a comment at src/main.js:220). That was not right. Read since (STATED, from the game's code, not measured): the live game draws with the clock's count of steps as the seed (src/main.js:353), and that count runs from the opening of the page, the title's steps too; and a comment at src/core/pipeline.js:210 says the Quest setting has no grain, yet the Quest numbers move as well (the Armour hall's Statue 23, 23, 25, 24). Whether the count of steps is the cause is UNKNOWN until I have two runs of one setting to lay side by side with the count written down; those runs are in my queue.
- MEASURED, a second cause, mine: in two lines the picture was taken one step of the rules later than on fec64a6, with the creature and the player in the same places to the centimetre: the dock's Lamplighter on the desktop (t 31.75 against 31.5: 67 squares against 68) and Antiquities' Lamplighter on the Quest setting (t 48.5 against 48.25, its state "goto" against "chase": 118 squares against 89). The answers did not move. It is a fault of my line against the brief's rule that a line gives the same answer on the same seed every time, in the numbers though not yet in a PASS or FAIL. To cure in my own tool (start the night at a fixed count of steps and take the picture at a fixed step); no REQUEST needed as far as I can see now.

THE WHOLE HIDES KIND, DESKTOP, ON fec64a6 (MEASURED, 5:29:22 to 5:54:17 AM MT; in the record)
14 pass, 10 fail (before, on dbf3a3a: 17 pass, 7 fail). All ten fail on "not black" only; getting in, the sound, getting out, "shows the room" and "shut never traps" pass in all ten (MEASURED). Five of them (H7, H11, H13, H14, H18) were tried three times (check-17: real, not a slow machine); H23 has had this one try. The ten failing lines, word for word:
FAIL  hides/H1  H1, Crate with a loose side (Shut in, dock): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H2  H2, Under the delivery van (Crouch under, dock): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H7  H7, Gap between the boilers (Soft cover, plant): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H11  H11, Sentry box (Shut in, armour): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H12  H12, Campaign tent (Soft cover, armour): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H13  H13, Sheeted scaffold (Soft cover, sculpture): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H14  H14, The crate the bronze came in (Shut in, sculpture): E gets in within 1.2 s, and the step's list has its noise (a noisy spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H17  H17, Upright sarcophagus (Shut in, antiq): E gets in within 1.2 s, and the step's list has its noise (a noisy spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H18  H18, Gilded shrine in the tomb (Shut in, antiq): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
FAIL  hides/H23  H23, Middle stall (Shut in, rest): E gets in within 1.2 s, and the step's list has its noise (a quiet spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
 Parts in 100 of the whole view brighter than 16 of 255, as left / turned half round; my measure wants 5 in 100 on one of them:
H1 2.3 / 0.5; H2 2.8 / 0.2; H7 2.8 / 4.7; H11 2.8 / 0.5; H12 1.6 / 0.6; H13 0.4 / 0.1; H14 0.6 / 0.1; H17 4.0 / 0.6; H18 3.5 / 0.7; H23 2.7 / 0.6.
New against the runs before: H23, the Restrooms' stall, since the Restrooms are a rough room on this tree. The record's hides on the Quest setting are still older (18 pass, 6 fail; 17 lines on a3d7e02, 7 on 8c757d2).

YOUR QUESTION: ARE THE HIDE'S OWN GREEN BARS COUNTED (MEASURED with tools/play-bars.py on the pictures of the run above; the rule for "green" is mine: green over 1.25 times red and over 1.25 times blue and 8 of 255 over both; the band is rows 38 to 62 in 100)
Yes in the view as left, no in the view turned half round. In 100 of the whole view, brighter than 16: the whole, of which the bars, and the rest inside the band; the prompt's words "E: get out" are 0.07 in 100 in every picture.
- H7: as left 2.76 (bars 0.44, rest 2.25); turned 4.69 (bars 0.00, rest 4.62).
- H11: as left 2.76 (bars 2.07, rest 0.62); turned 0.51 (bars 0.00, rest 0.45).
- H13: as left 0.40 (bars 0.09, rest 0.24); turned 0.08 (bars 0.00, rest 0.01).
- H14: as left 0.62 (bars 0.15, rest 0.40); turned 0.08 (bars 0.00, rest 0.01).
- H18: as left 3.51 (bars 2.30, rest 1.14); turned 0.66 (bars 0.00, rest 0.59).
So room builder C's words hold for H11 and H18 (most of the share is the bars) and not for H7, H13 and H14 (most is the room, and it is little). No line's PASS or FAIL rests on the bars: each of the 13 spots that pass passes on the view turned half round, where there are no bars (the least is H15, 6.37 in 100, of which 6.30 the room), and each of the ten that fail fails with the bars counted. On the Quest setting (pictures of 4:13 AM MT on 8c757d2): H11 as left 2.33 (bars 2.15, rest 0.12), turned 0.07 (the words only); H18 as left 3.52 (bars 2.39, rest 1.06), turned 0.07 (the words only). My Quest pictures of H7, H13 and H14 are older (a3d7e02, flashlight still on inside) and are not laid beside these.
All 23 spots, desktop, fec64a6:
- H1: as left 2.30 (bars 1.73, rest 0.51); turned 0.53 (bars 0.00, rest 0.46)
- H2: as left 2.76 (bars 1.41, rest 1.28); turned 0.18 (bars 0.00, rest 0.11)
- H3: as left 3.74 (bars 2.60, rest 1.08); turned 6.60 (bars 0.00, rest 6.53)
- H4: as left 4.73 (bars 1.72, rest 2.94); turned 8.38 (bars 0.00, rest 8.31)
- H5: as left 6.52 (bars 1.21, rest 5.25); turned 6.53 (bars 0.00, rest 6.46)
- H6: as left 12.28 (bars 3.41, rest 8.79); turned 9.09 (bars 0.00, rest 9.02)
- H7: as left 2.76 (bars 0.44, rest 2.25); turned 4.69 (bars 0.00, rest 4.62)
- H8: as left 9.19 (bars 3.42, rest 5.70); turned 8.15 (bars 0.00, rest 8.08)
- H9: as left 8.06 (bars 0.02, rest 7.98); turned 6.65 (bars 0.00, rest 6.58)
- H10: as left 11.08 (bars 3.70, rest 7.31); turned 7.95 (bars 0.00, rest 7.89)
- H11: as left 2.76 (bars 2.07, rest 0.62); turned 0.51 (bars 0.00, rest 0.45)
- H12: as left 1.64 (bars 0.66, rest 0.90); turned 0.55 (bars 0.00, rest 0.48)
- H13: as left 0.40 (bars 0.09, rest 0.24); turned 0.08 (bars 0.00, rest 0.01)
- H14: as left 0.62 (bars 0.15, rest 0.40); turned 0.08 (bars 0.00, rest 0.01)
- H15: as left 8.88 (bars 0.93, rest 7.88); turned 6.37 (bars 0.00, rest 6.30)
- H16: as left 6.77 (bars 0.74, rest 5.97); turned 10.62 (bars 0.00, rest 10.55)
- H17: as left 3.99 (bars 2.97, rest 0.95); turned 0.60 (bars 0.00, rest 0.53)
- H18: as left 3.51 (bars 2.30, rest 1.14); turned 0.66 (bars 0.00, rest 0.59)
- H19: as left 11.15 (bars 2.97, rest 8.11); turned 8.18 (bars 0.00, rest 8.11)
- H20: as left 13.39 (bars 2.30, rest 11.03); turned 11.18 (bars 0.00, rest 11.11)
- H21: as left 10.22 (bars 3.01, rest 7.14); turned 6.60 (bars 0.00, rest 6.54)
- H22: as left 8.74 (bars 4.00, rest 4.66); turned 7.07 (bars 0.00, rest 7.00)
- H23: as left 2.73 (bars 2.08, rest 0.58); turned 0.64 (bars 0.00, rest 0.57)

ONE THING THAT WENT WRONG (said at 6:34 AM MT already)
I stopped my own faults run by hand at 6:21:58 AM MT (it began at 5:54:17): it drew three nights in full at once and used the machine's memory up (MEASURED: 89 MB free). No line and no record was lost; 8 of the 12 pictures for the faults sheet were taken. It is in the queue again in four parts, one night at a time. The faults sheet of step 4 is therefore still owed, and the change to tools/play-faults.mjs and tools/play-sheets.py for it stays out of the bundle until it has run.

PICTURES (two, only where something is wrong; each looked at three ways: at 480 wide, at full size part by part, brightened four times; nothing drawn over a picture)
- sheet-armour.jpg, 1,600 by 2,082: the three creatures in the Armour hall on 1edecc2, desktop, the failing Statue first, the same pictures brightened four times, the flashlight row; the last row is the side view of 2:08 AM MT on 4e01970, for contrast, marked as not the line.
- sheet-armour-quest.jpg, 1,600 by 1,568: the same on the Quest setting.
By eye, from the still pictures only: as in check-17, the Statue from in front is a thin dark upright shape before a paler doorway, with nothing of its own paler than the wall behind it.

UNKNOWN or NOT TESTED
- NOT TESTED: anything on the tree with play-13 and rooms-c-03 (3b98de3), so nothing yet in the Staff room, the Security office and Storage as rough rooms, nor the Workshop. The whole hides kind runs there now.
- NOT TESTED: creatures in the Restrooms and in the Paintings gallery (my creature lines stand in the dock, the Armour hall and Antiquities only); the hides of the Paintings gallery (H19, H20) as a rough room: on fec64a6 it was not yet in data/rooms.json.
- NOT TESTED on a tree with play-12 or later: every kind but dock, armour and antiq.
- UNKNOWN: the cause of the movement of my numbers between runs (above). UNKNOWN: how any of this looks in a headset. Motion was not judged here; these are still pictures.

NEXT, in this order (one check at a time): the whole hides kind, desktop, on 3b98de3; armour, dock, antiq on both settings on it; the hides on the Quest setting; the faults in four parts with their sheet; then the kinds set aside (hide view, stand-ins on the Quest setting, the answers with the knock held to the walk, cameras on the Quest setting, the catch clock).

No REQUEST lines.

## What the lead did with it

- Read at about 7:15 AM MT on Dec 12. The bundle is copied to `out/work/bundles/check-18.bundle` (16967 bytes), `git bundle verify` okay, fetched to `refs/remotes/helper/check` (tip 3b98de3; 3 files against 0bb959b: `out/play.json`, `tools/play-bars.py`, `tools/play-dock.mjs`). It is merged by hand next, once `rooms-b-04` is pushed and the slot is free, and pushed after gate, determinism and smoke.
- Its findings go into `kit/PROGRESS.md` as STATED ("Open items", "Failed QA items", "QA results"). The two sheets are copied to `out/work/bundles/check-18/`; not yet looked at by the lead, none sent yet.
- Not answered beyond one line that it is received: it asks for no answer.
