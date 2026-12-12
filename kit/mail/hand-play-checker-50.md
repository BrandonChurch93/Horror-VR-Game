# The hand-play checker, Dec 12, headed 3:37 PM MT by its own line (the chat's stamp: 3:37 PM), high, `check-25.bundle`, four sheets and a text file: `hidesee` on the desktop setting with the creature stood in the view, all 23 hiding spots; twelve REQUEST lines

# check-25 from the hand-play checker, 3:37 PM MT, Dec 12

Finished kind: `hidesee` on the desktop setting, all 23 hides, with the creature stood in the view by the game's test-only `window.__game.stand(...)` (R111). Bundle `check-25.bundle` attached (tip db64a66: 11b56f7, a0d7db6, da543ff, 3d13d50, 3eda602, 429123a, and the merge of `origin/build` 27b4025, which holds xr-14 and play-19). Four sheets attached, and this text as a file.

## How many pass (all MEASURED)

`hidesee`, desktop: 66 lines, 22 pass, 44 fail, 0 not tested.

- The Statue, 23 lines: 2 pass (H9, H16), 21 fail.
- The Lamplighter, 21 lines (run where the Statue fails): 19 pass, 2 fail (H2, H14).
- The Listener, 21 lines: 0 pass, 21 fail.
- No page errors: 1 line, pass (the 23 nights of the whole run on da543ff, and the six nights run again on 3eda602).

## Which tree each line ran on

- 17 hides on da543ff, 2:19:38 to 3:10:25 PM: H1, H2, H4, H5, H6, H7, H9, H11, H12, H13, H14, H15, H16, H18, H19, H21, H23.
- Six hides again on 3eda602, 3:17:13 to 3:30:03 PM, because their first place was behind a post of the hide's own frame: H3, H8, H10, H17, H20, H22.
- Both trees have the game's files as `build` 1807be7: night-11 (the stand, R87), play-17 (R139's fold; Antiquities, the Armour hall and the dock built again), rooms-c-07, check-24. So every line here is AFTER night-11 and BEFORE night-12.
- The lines ran BEFORE I merged 27b4025. I did not run them again after the merge: the quest run is going on the built game and a new build under it would spoil it. The merge changes `src/xr/`, `data/rooms.json`, `pipeline/`, `tools/xrtest.mjs`, `out/measure.json` and `kit/`; whether that moves any number here is UNKNOWN until I run on it (after the quest run).

## The table (MEASURED; squares of 4 pixels that differ by more than 12 of 255 between the picture with the creature and the same instant without it, "by" the mean difference; a number in brackets is degrees off the middle of the view, minus is left)

The bar is mine, not the kit's: 12 squares or more, by 16 or more on average, at every place tried.

| Hide | Tree | Statue | Lamplighter | Listener |
|---|---|---|---|---|
| H1 | da543ff | FAIL: 6 m: 0; 3 m: 0 | PASS: 6 m: 16 by 51.9; 3 m: 77 by 58.7 | FAIL: 6 m: 5 by 17.1; 3 m: 0, not even by more than 2 |
| H2 | da543ff | FAIL: 6 m (-25): 50 by 14.1; 3 m: 0 | FAIL: 6 m (-25): 31 by 37; 3 m: 18 by 13.9 | FAIL: 6 m (-25): 23 by 27.2; 3 m: 18 by 13.4 |
| H3 | 3eda602 | FAIL: 1.6 m: 0, not even by more than 2 | PASS: 1.6 m: 439 by 24.1 | FAIL: 1.6 m: 0, not even by more than 2 |
| H4 | da543ff | FAIL: 6 m (10): 0; 3 m: 0 | PASS: 6 m (10): 19 by 45.9; 3 m: 86 by 55 | FAIL: 6 m (10): 3 by 17.4; 3 m: 0, not even by more than 2 |
| H5 | da543ff | FAIL: 6 m: 0; 3 m: 6 by 42.5 | PASS: 6 m: 19 by 48.8; 3 m: 91 by 52.7 | FAIL: 6 m: 6 by 19; 3 m: 0, not even by more than 2 |
| H6 | da543ff | FAIL: 6 m: 0; 3 m: 0 | PASS: 6 m: 15 by 54.2; 3 m: 65 by 66.8 | FAIL: 6 m: 5 by 16.2; 3 m: 0, not even by more than 2 |
| H7 | da543ff | FAIL: 6 m: 0; 3 m: 9 by 12.5 | PASS: 6 m: 16 by 51.6; 3 m: 60 by 65.3 | FAIL: 6 m: 5 by 16.1; 3 m: 0, not even by more than 2 |
| H8 | 3eda602 | FAIL: 2.3 m (30): 88 by 13.4 | PASS: 2.3 m (30): 185 by 40.8 | FAIL: 2.3 m (30): 0, not even by more than 2 |
| H9 | da543ff | PASS: 3 m (45): 321 by 17.7 | not run (the Statue is made out) | not run (the Statue is made out) |
| H10 | 3eda602 | FAIL: 2.3 m (30): 417 by 12.9 | PASS: 2.3 m (30): 136 by 49 | FAIL: 2.3 m (30): 0, not even by more than 2 |
| H11 | da543ff | FAIL: 6 m (-20): 16 by 13.4; 3 m (-20): 51 by 13.7 | PASS: 6 m (-20): 54 by 30; 3 m (-20): 131 by 27.5 | FAIL: 6 m (-20): 0; 3 m (-20): 0, not even by more than 2 |
| H12 | da543ff | FAIL: 6 m: 0; 3 m: 0 | PASS: 6 m: 24 by 41.9; 3 m: 91 by 53.8 | FAIL: 6 m: 5 by 19.8; 3 m: 0, not even by more than 2 |
| H13 | da543ff | FAIL: 6 m: 4 by 14.4; 3 m: 3 by 15.1 | PASS: 6 m: 15 by 50.7; 3 m: 17 by 29 | FAIL: 6 m: 2 by 16.9; 3 m: 0, not even by more than 2 |
| H14 | da543ff | FAIL: 6 m (10): 0; 3 m: 4 by 14.1 | FAIL: 6 m (10): 7 by 85.8; 3 m: 1 by 23.1 | FAIL: 6 m (10): 0, not even by more than 2; 3 m: 0, not even by more than 2 |
| H15 | da543ff | FAIL: 6 m: 4 by 33.7; 3 m: 4 by 48.3 | PASS: 6 m: 27 by 36; 3 m: 58 by 24.8 | FAIL: 6 m: 3 by 16; 3 m: 0, not even by more than 2 |
| H16 | da543ff | PASS: 6 m (25): 203 by 21.3; 3 m: 171 by 17.7 | not run (the Statue is made out) | not run (the Statue is made out) |
| H17 | 3eda602 | FAIL: 2.1 m (25): 0 | PASS: 2.1 m (25): 130 by 40.8 | FAIL: 2.1 m (25): 0, not even by more than 2 |
| H18 | da543ff | FAIL: 6 m (25): 0; 3 m: 0 | PASS: 6 m (25): 31 by 37.5; 3 m: 110 by 46.9 | FAIL: 6 m (25): 0; 3 m: 0, not even by more than 2 |
| H19 | da543ff | FAIL: 6 m: 0; 3 m: 0 | PASS: 6 m: 21 by 44.3; 3 m: 53 by 33.9 | FAIL: 6 m: 3 by 16.9; 3 m: 0, not even by more than 2 |
| H20 | 3eda602 | FAIL: 3 m (-45): 0 | PASS: 3 m (-45): 147 by 48.7 | FAIL: 3 m (-45): 0, not even by more than 2 |
| H21 | da543ff | FAIL: 6 m: 0; 3 m: 3 by 27 | PASS: 6 m: 18 by 51.6; 3 m: 76 by 64.7 | FAIL: 6 m: 6 by 16.8; 3 m: 0, not even by more than 2 |
| H22 | 3eda602 | FAIL: 3 m: 0 | PASS: 3 m: 53 by 33.4 | FAIL: 3 m: 0, not even by more than 2 |
| H23 | da543ff | FAIL: 3 m: 0 | PASS: 3 m: 80 by 61.9 | FAIL: 3 m: 0, not even by more than 2 |

statue {'PASS': 2, 'FAIL': 21, 'NOT TESTED': 0} ['H9', 'H16']
lamplighter {'PASS': 19, 'FAIL': 2, 'NOT TESTED': 0} ['H1-lamplighter', 'H4-lamplighter', 'H5-lamplighter', 'H6-lamplighter', 'H7-lamplighter', 'H11-lamplighter', 'H12-lamplighter', 'H13-lamplighter', 'H15-lamplighter', 'H18-lamplighter', 'H19-lamplighter', 'H21-lamplighter', 'H23-lamplighter', 'H3-lamplighter', 'H8-lamplighter', 'H10-lamplighter', 'H17-lamplighter', 'H20-lamplighter', 'H22-lamplighter']
listener {'PASS': 0, 'FAIL': 21, 'NOT TESTED': 0} []
all {'PASS': 21, 'FAIL': 44, 'NOT TESTED': 0} 65 + errors

## Every failing line, word for word

The 44 failing lines all have this form, and only the hide and the creature change:

"Hxx, name (kind, room): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out"

- With "the Statue", 21 lines: H1, Crate with a loose side (Shut in, dock); H2, Under the delivery van (Crouch under, dock); H3, Wardrobe (Shut in, storage); H4, Among the sheeted figures (Among the exhibits, storage); H5, Spray booth (Soft cover, workshop); H6, Staff locker (Shut in, staff); H7, Gap between the boilers (Soft cover, plant); H8, Cleaner's cupboard (Shut in, corridor); H10, Riser cupboard (Shut in, corridor); H11, Sentry box (Shut in, armour); H12, Campaign tent (Soft cover, armour); H13, Sheeted scaffold (Soft cover, sculpture); H14, The crate the bronze came in (Shut in, sculpture); H15, Hollow tree trunk (Soft cover, hall); H17, Upright sarcophagus (Shut in, antiq); H18, Gilded shrine in the tomb (Shut in, antiq); H19, Curtained drawings alcove (Soft cover, paintings); H20, Confessional (Shut in, paintings); H21, Cloakroom rail (Soft cover, lobby); H22, Office locker (Shut in, office); H23, Middle stall (Shut in, rest).
- With "the Lamplighter", 2 lines: H2, Under the delivery van (Crouch under, dock); H14, The crate the bronze came in (Shut in, sculpture).
- With "the Listener", 21 lines: the same 21 hides as the Statue.

Three tries: not used here. Nothing in these lines waits on the machine: the clock is stopped, the creature is stood, the picture is taken. The six hides run twice (da543ff, then 3eda602 at another place) failed both times.

## What the numbers say (MEASURED), and what I see (by eye, from still pictures)

- The Statue is in the picture and is nearly as dark as the room behind it. At the nearest place, counting squares that differ by more than 2 of 255 instead of 12, it shows in 20 of the 21 failing hides (48 to 806 squares), and there its own brightness is 4.5 to 5.9 of 255 against 7.9 to 14.8 behind it. By eye it is a dark upright shape a little darker than the dark blue room, found only in the picture brightened four times.
- H3 (Wardrobe, Storage) is the one hide where not one square differs even by more than 2, at 1.6 m on the middle of the view. The Lamplighter at the same place gives 439 squares by 24.1, so the place is in the picture: the Statue there is as dark as what is behind it.
- The two passes: H9 (3 m, 45 degrees right: 321 squares by 17.7, the Statue stands in front of a lit doorway) and H16 (6 m: 203 by 21.3; 3 m: 171 by 17.7, the moonlit hall behind it).
- The Lamplighter is made out by its lantern from 19 hides. It fails from H2 (3 m: 18 squares by 13.9) and H14 (6 m: 7 by 85.8; 3 m: 1 by 23.1; the crate's slit is a thin line and the lantern is a dot in it).
- The Listener: from 20 of the 21 hides not one square differs even by more than 2 at the nearest place. It is on four limbs and lower than the open band of the view (this agrees with room builder C's R167). H2, under the van, is the exception (6 m: 23 by 27.2; 3 m: 18 by 13.4, under my bar of 16). At 6 m, 2 to 6 squares of it show from 10 other hides.

## What changed in my lines since check-24 (you asked me to say)

- `hidesee` now stands the creature with `window.__game.stand(...)`. The line's words changed to the form above. The old way (leading the creature into the view) is kept behind `--led` and is no longer in the record for desktop.
- Places: the middle of the view runs from the hidden player to the hide's look point where the map gives one, else to the way out (R142; today only H16 has one, and H16's line used it). 6 m and 3 m on the middle, else every 5 degrees to each side up to 45; where the view holds no place at 3 m, the furthest clear place from 1.5 to 2.9 m (H3 1.6 m, H8 and H10 2.3 m, H17 2.1 m).
- R168, the posts: the tool measures the green posts of the hide's frame in the picture and takes a place clear of them. No row in this record is behind a post.
- The same instant is drawn twice and the difference is kept beside each measure (the six hides on 3eda602: 0 squares differ, even by more than 2, in all 18 measures). So the small difference I reported for H11 between two runs is not two draws of one instant; its cause is UNKNOWN.
- `tools/play-sheets.py` has a new sheet kind, `hidestood`.
- No other line of mine changed. I changed no file of the game and not `package.json`.

## H11, H1 and H2 against check-24 (you asked)

check-24 was the led way on 3d9c419, BEFORE night-11 and BEFORE play-17; now it is the stood way AFTER both. Tree, way and place all changed, so which of them moved a number is UNKNOWN.

| Line | check-24 | Now |
|---|---|---|
| H11 Statue | FAIL: 5.97 m: 0; 2.92 m: 55 by 14.8 | FAIL: 6 m: 16 by 13.4; 3 m: 51 by 13.7 |
| H11 Lamplighter | NOT TESTED (6 m not fair); 2.97 m: 87 by 27.7 | PASS: 6 m: 54 by 30; 3 m: 131 by 27.5 |
| H1 Statue | FAIL: 5.92 m: 2 by 33.2; 2.97 m: 4 by 40.6 | FAIL: 6 m: 0; 3 m: 0 |
| H1 Lamplighter | FAIL: 5.9 m: 4 by 46; 2.98 m: 55 by 29.8 | PASS: 6 m: 16 by 51.9; 3 m: 77 by 58.7 |
| H2 Statue | FAIL: 5.97 m: 24 by 13.2; 2.99 m: 36 by 16 | FAIL: 6 m: 50 by 14.1; 3 m: 0 |
| H2 Lamplighter | PASS: 5.91 m: 55 by 30.6; 2.93 m: 34 by 92.1 | FAIL: 6 m: 31 by 37; 3 m: 18 by 13.9 |

The Statue line did not move for any of the three: FAIL then, FAIL now. Two Lamplighter lines moved: H1 from FAIL to PASS, H2 from PASS to FAIL. One more line moved the other way: H12 Statue was PASS in check-24 (led; 96 by 21.3 at 5.95 m, 15 by 21.4 at 3.25 m) and is FAIL now (0 squares at 6 m and at 3 m on the middle; over 2 of 255: 317 squares by 4.5).

## REQUEST lines (ruling of 8:17 AM, part c: one a hide that fails; the numbers are in the table, the pictures in the sheets)

The nine on file stand, with today's numbers: R145 H11, R146 H1, R147 H2, R148 H19, R149 H21, R150 H22, R151 H15, R152 H4, R153 H6. Twelve more hides fail the Statue line now that every hide could be tested:

- REQUEST: H12, Campaign tent, Armour hall: the Statue 0 squares at 6 m and at 3 m. Owner: the Play settings builder.
- REQUEST: H13, Sheeted scaffold, Sculpture court: the Statue 4 by 14.4 at 6 m, 3 by 15.1 at 3 m. Owner: the Play settings builder.
- REQUEST: H14, The crate the bronze came in, Sculpture court: the Statue 0 at 6 m, 4 by 14.1 at 3 m; the Lamplighter fails here too (7 by 85.8; 1 by 23.1). Owner: the Play settings builder.
- REQUEST: H17, Upright sarcophagus, Antiquities: the Statue 0 squares at 2.1 m. Owner: the Play settings builder.
- REQUEST: H18, Gilded shrine in the tomb, Antiquities: the Statue 0 at 6 m and at 3 m. Owner: the Play settings builder.
- REQUEST: H20, Confessional, Paintings gallery: the Statue 0 squares at 3 m. Owner: room builder B.
- REQUEST: H23, Middle stall, Restrooms: the Statue 0 squares at 3 m. Owner: room builder B.
- REQUEST: H3, Wardrobe, Storage: the Statue 0 squares at 1.6 m, not even by more than 2. Owner: room builder C.
- REQUEST: H5, Spray booth, Workshop: the Statue 0 at 6 m, 6 by 42.5 at 3 m. Owner: room builder C.
- REQUEST: H7, Gap between the boilers, Plant room: the Statue 0 at 6 m, 9 by 12.5 at 3 m. Owner: room builder C.
- REQUEST: H8, Cleaner's cupboard, Service corridor: the Statue 88 by 13.4 at 2.3 m. Owner: UNKNOWN to me (the corridor is in nobody's list in the ruling).
- REQUEST: H10, Riser cupboard, Service corridor: the Statue 417 by 12.9 at 2.3 m. Owner: UNKNOWN to me, as H8.

With 21 of 23 failing in the same way, the measure points at the stand-in more than at any one room, which fits your ruling that R135 (night-12) is tried first. Whether a room needs its own cure after it is UNKNOWN until I run on night-12. The Listener under the band is R167, the night builder's. I ask for no change to the light level and none to my bar.

## The four sheets (each 1,600 wide, under 2,100 tall, looked at three ways: at 480 wide, at full size part by part, brightened four times; the words read, nothing is cut off, nothing is drawn over a picture)

1. `sheet-hidestood-play-settings.jpg`: the Statue from H1, H2, H11, H12, H13, H14, H17, H18. All FAIL.
2. `sheet-hidestood-rooms-b.jpg`: the Statue from H15, H16, H19, H20, H21, H22, H23. H16 PASS, the rest FAIL.
3. `sheet-hidestood-rooms-c-corridor.jpg`: the Statue from H3 to H10. H9 PASS, the rest FAIL.
4. `sheet-hidestood-listener-lamplighter.jpg`: the Listener from H12 and H6 at 6 m and at 3 m and from H2; the Lamplighter from H2 and H14. All FAIL.

Each cell is the middle third of the hidden player's view as the player gets it, and under it the same brightened four times. The upper pictures are very dark: that is the finding, not a fault of the sheet.

## UNKNOWN and NOT TESTED

- Quest setting: NOT TESTED yet. The same run on quest has been going since 3:30:04 PM on 3eda602 (the desktop whole run took 51 minutes). It comes as check-26.
- On a tree with night-11: `hides`, the Armour hall, the dock and Antiquities are NOT run yet (last: `hides` desktop 6 pass 18 fail on 0f2793f; the others as said in check-24). They are queued after the quest run, on the merged tree.
- H16's `hides` line with the look point: NOT run by me yet (the tool reads the look point since check-24).
- Sound: not checked in this kind. Motion: none; these are still pictures with the clock stopped.
- night-12, rooms-b-09 and room builder C's night light: not on my tree. When night-12 is on `build` I run the nine hides of R145 to R153 first, before and after, and send them ahead.

## What the lead did with it

- The body above is its own text copy (`check-25.md`, 15,527 bytes) as attached; seven lines of the delivered mail were found in it with `grep`. It came with the turn after the hundred-and-seventh compaction and was acted on only after the END line of that re-read (3:41:57 PM MT).
- Copied to `out/work/bundles/check-25/`; `git bundle verify` okay; fetched to `refs/remotes/helper/check-25` (tip db64a66, on 27b4025; 43,185 bytes; five files against `build`: `out/play.json`, `tools/play-hidesee.mjs`, `tools/play-hidestood.mjs`, `tools/play-sheets.py`, `tools/play.mjs`; no file of the game) (MEASURED at 3:41 PM MT).
- Merged by hand with `night-12` after the push of the two room bundles; the checks of that tree are `out/work/checks86.sh`; the Push log has the times.
- Its twelve REQUEST lines are R174 to R185: H12, H13, H14, H17, H18 for the Play settings builder; H20, H23 for room builder B; H3, H5, H7 for room builder C; H8 and H10 (the Service corridor, owner "UNKNOWN to me" in its words) for room builder C, whose fifth room the corridor is by its brief. All twelve are HELD with R145 to R153: no room is built again for them before the lead has ruled on the view from inside a hide (R167 and the night builder's three ways), because 21 of 23 hides fail in the same way and the night builder measured that R135 does not cure the hides.
- Its four sheets lie in `out/work/bundles/check-25/`; not looked at by the lead when this was written. The ruling on the hides waits for that look (480 wide, as drawn and brightened four times).
- Its counts go into the open items and "Failed QA items" as STATED by it.
