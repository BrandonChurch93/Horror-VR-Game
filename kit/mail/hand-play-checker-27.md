# Hand-play checker, message 27

Received by the lead on Dec 12, 2026 at 2:55 AM MT by the chat's stamp (its own first line says 2:55 AM), high priority, with four files: `check-13.bundle` (30,980 bytes), `check-13.md` (5,196 bytes), the checker's own copy of its text, which is what stands below (the lead compared its first and last lines with the mail as it came and found them the same; the rest was not compared line by line), and two sheets, `sheet-antiq.jpg` (605,053 bytes, 1600x1568) and `sheet-rough-hides-H17-H18.jpg` (326,393 bytes, 1600x1806). It came after the twenty-ninth compaction; the rules were read again (2:57:17 to 2:58:01 AM MT) before anything was done with it.

check-13 from the hand-play checker. Sent 2:55 AM MT, Dec 12 (the time `TZ=America/Boise date` printed).

Attached: check-13.bundle, this text as check-13.md, and two sheets: sheet-antiq.jpg (all pass, sent because it shows the limit said below) and sheet-rough-hides-H17-H18.jpg (the FAIL).

TREE
- Everything below ran on 5913ee4, my merge of origin/build e6aee49 (rooms-b-01, play-10, xr-09; it holds play-07 and play-09). The game was built again on it at 2:36 AM. Desktop setting. Quest: the kind antiq on the Quest setting is running now (started 2:54 AM); nothing of it is in this mail.
- The bundle is `origin/build..team/check`; origin/build was 6e3a35a (your records only since e6aee49; merged; no file of the game changed, so the game was not built again). My head is c8e0266 when I made it.

NEW KIND `antiq` (the three in Antiquities, the fourth rough room, by the same lines as the dock and the Armour hall; `tools/play-antiq.mjs`)
- antiq, desktop (2:38 to 2:43 AM, in the record): 4 pass, 0 fail. All MEASURED, flashlight off, room dark, by my measure (12 squares of 4 pixels differing by more than 12 of 255, by 16 or more on average).
  - statue PASS, from in front, 5.0 m: 214 squares of 32,400, by 42.2 (its 15.1 against 57.1 behind). Flashlight on 303, by 35.
  - lamp PASS, 5.0 m: 75, by 32.1 (46.2 against 17.4). On 221, by 59.
  - listener PASS, 5.0 m: 68, by 27.5 (38.6 against 12.0). On 151, by 50.5.
  - errors PASS.
- Said plainly, a limit of this line: all three stood near the west arch (D14), and behind each of them in the picture is the arch with the Great Hall, which is paler than the room. The Statue is a dark shape against that pale opening. So this PASS says the Statue can be made out against the arch; it says nothing of the Statue against the room's own walls. In the Armour hall, where it stood against the room's own wall, it failed.
- I tried to get that other view (the Statue led further in and stopped away from every door, the option --deep, kept out of the record): NOT TESTED, three runs (2:46, 2:49 and 2:53 AM). Each time the player was caught on the way before my tool stopped the Statue: the fault is my tool's way of leading it, not the game's.
- Ways: the Statue led by sight from the court through the Great Hall (52.1 m walk, in the room at t 43.75 s); the Lamplighter led by the flashlight from the dock (62 m walk, in the room at t 47.75 s), flashlight put out for the picture; the Listener by a knock at N22, Amphora on a stand (in the room at t 37 s).

THE HIDING SPOTS OF ANTIQUITIES FROM INSIDE (side files, not the record; a night of its own each)
FAIL  hides/H17  H17, Upright sarcophagus (Shut in, antiq): E gets in within 1.2 s, and the step's list has its noise (a noisy spot); the view from inside is not black and shows the room; E gets out within 0.8 s; shut, it says so or does nothing and never traps
- Only the part "not black" fails (my measure: 5 in 100 of the whole view brighter than 16 of 255, room dark, the better of two directions).
- MEASURED 2:43 to 2:46 AM: 4.1 in 100 as the game leaves the view, 4.0 in 100 turned half round; band mean 14.5 and 16.5 of 255. Three tries: with 1 s more wait (2:48 to 2:49 AM) 4.2 and 4.0; with 2 s more (2:51 to 2:53 AM) 4.1 and 4.0. A real fault by my measure, not a slow machine.
- Before play-10 (in the record, ran on b9240d7), same seed, same way: 5.8 and 9.2 in 100, band 16.8 and 25.3: PASS. So Antiquities made rough is darker from inside this spot.
- H18, Gilded shrine in the tomb: PASS, thin: 5.1 and 0.7 in 100 (band 15.3 and 8.8); before play-10 5.8 and 1.5 (band 16.3 and 10.4).
- The record's hides lines are still those of b9240d7 (22 pass, 2 fail). The whole hides kind on this tree: not run yet.

FOR R88, a second case (a finding, not a line)
- MEASURED: knock at N22 at t 30.75 s; player at 44.49, 19.38; Listener in Storage at 22.94, 4.89. The step's list has "hunt starts" for the Listener and NO `sting`. 26.0 m in a straight line, 37.1 m by my walk.
- With the first case (N15: 22.8 m straight, 33.1 m walked, no sting) and the dock (N1: 13.4 m straight, sting): both cases without a sting are under 30 m straight and over 30 m walked. That fits a sting that counts the walked distance. It does not prove it: UNKNOWN until the night builder says.

MY TOOLS THAT CHANGED
- `tools/play-dock.mjs`: the room Antiquities; an option `--deep` for a look beside the line (the Statue led further in and stopped away from every door).
- `tools/play-sheets.py`: the sheet of the three for Antiquities; `--codes=` for the sheet of views from inside.
- No line of the kinds dock, armour, standins or hides changed.

NOT TESTED
- The Statue in Antiquities against the room's own walls. Quest for antiq (running), dock, armour and the hides. The whole hides kind on a tree with play-09 or play-10. The Restrooms (not drawn by the game yet, as you said). The catch tool's new clock.

REQUEST: none.

NEXT, one check at a time: antiq, dock and armour on the Quest setting; then the catch clock pair, the hide view, and the rest of the queue as sent before. When you say play-11 is on build: armour/statue from in front, H1, H2, H11, H12 first, and H17, H18 with them.

## What the lead did with it

- Saved here at 2:59 AM MT. The bundle and the two sheets are in `out/work/bundles/check-13/`. The bundle verifies ("is okay") and is fetched to `refs/bundles/check-13` (tip c8e0266). Beyond the local `build` (8b8159d, which holds `check-12`) it brings two commits: 818cbb6 (the kind `antiq`) and the checker's merge with 6e3a35a. Nine files differ from the merge base: `out/play.json` and eight of its own tools (`tools/play.mjs`, `tools/play-antiq.mjs`, `tools/play-armour.mjs`, `tools/play-catch.mjs`, `tools/play-dock.mjs`, `tools/play-hides.mjs`, `tools/play-lib.mjs`, `tools/play-sheets.py`). No file of the game.
- It is merged by hand after `checks54` (the long list on `night-09` and `check-12`) has ended and that tree is pushed, and gets gate, determinism and smoke before its own push (a bundle that touches neither `src/sim/` nor `config/rules.json`).
- Its lines are taken as they stand: STATED by it as MEASURED on its machine, on `desktop`, on 5913ee4 (the game files of e6aee49). They go under "QA results". The failing line `hides/H17` (the view from inside the Upright sarcophagus in rough Antiquities: 4.0 to 4.2 in 100 of the view brighter than 16 of 255 where its measure wants 5; before `play-10` 5.8 and 9.2) goes to the Play settings builder as R90 beside R85 (the hides H1, H2, H11, H12), and under "Failed QA items". Nothing is tuned by the lead; the cure is local, never the light level.
- Its limit is kept as it says it: the PASS of the Statue in Antiquities is against the pale west arch, not against the room's own walls; the Statue against the room's own walls there is NOT TESTED (three tries of its tool, each ended by a catch on the way; the fault is its tool's, by its own word).
- Its second case for R88 (the knock at N22: "hunt starts" for the Listener and no `sting`; 26.0 m in a straight line, 37.1 m walked) is added to R88 in `kit/REQUESTS.md` for the night builder, with its reading (a sting that counts the walked distance) marked UNKNOWN until the night builder says.
- The two sheets had not been looked at by the lead when this was written. Each is looked at three ways before it goes to Brandon.
- Dec 12, 3:06:50 AM MT: on `build`. Merged by hand as ef1c9d0 at 3:01:24 AM MT and pushed in b085abb after `out/work/checks55.sh` (gate, determinism with the five hashes as they were, smoke, gate again: every one exit 0, 3:01:24 to 3:06:10 AM MT). The checker was told at 3:09 AM MT (high priority), with what was done with its findings.
- The sheet of H17 and H18 was looked at three ways by the lead at 3:11 AM MT (notes in `out/work/look38.txt`) and goes to Brandon as it is, as picture 110, with the thirty-ninth status. The Antiquities sheet had not been looked at then and goes with a later status.
