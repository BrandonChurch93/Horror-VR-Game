# Made out from inside the 23 hiding spots, the night held

Made by the night builder, Dec 13. All MEASURED. Nothing is tuned and no line is softened. The numbers are in `out/hides-held.json`, one row a cell.

## Correction to this file as it was sent

Found by the night builder on Dec 14 and MEASURED by laying the file as sent with night-31 (be85257) beside this one. The older before-and-after sections of this file took their "after" rows from the table as it stands, not from the table as it stood when the section was made. Each time a later run put a newer row into the table, an older section showed that newer row under the older build's name, and the lines counted from those rows went wrong. `out/hides-held.json` was not wrong at any time: every row there says its build, and the two tables at the head of this file and their sums were right. From this file on, each section lays its rows beside the table as it stood after its own run.

What was wrong in the file as sent with night-31, and what is right:

- "The eight spots of the five changed rooms": the after rows of H1, H2, H4, H19 and H20 were of later builds, not of dd7fb4c. It listed H20, Quest, Statue at 3 m (yes to NO) among the answers changed by rooms-c-19 and rooms-b-26. That change came with rooms-b-30 and is in the section of H19 and H20. The three changes of H2 stand; the figures given for them after were of a later row.
- "The five spots of the three changed rooms": the after rows of H5, H13, H14 and of H11, desktop, Statue at 6 m were of later builds, not of 606cd11. It listed five answers as changed (H11, desktop, Statue at 6 m; H13, Statue and Listener at 6 m, both settings). None of the five is of that step. Right: none changed.
- "How far the measure repeats, a second time": it said 62 of 96 the same, the squares that count differing by at most 32, the mean by at most 19.8, the squares that differ at all by at most 94, and two answers of H2 changed. Right: 92 of 96 the same; at most 1, 0.2 and 6; no answer changed.
- "How far the measure repeats, a third time": it said 90 of 96 the same and no answer changed. Right: 89 the same and one answer changed, H11, desktop, Statue at 6 m (23 (237) by 16, yes; again 24 (237) by 15.8, NO), as the paragraph under that line said.
- "How far the measure repeats": it said the squares that count differ by at most 107 and the mean by at most 4.6. The first rows of H5 shown there were of a later build. Right: at most 2 and 0.0.

Since when, by the history of this file (`git log -- out/hides-held.md`): the first wrong line is in 66b8c7f (the line of the first repeat said at most 0, where 2 is right), sent with night-28. The lines of the second repeat are wrong from 7882681 (night-28), the line of the first repeat as above from 04bf8d5 (night-29), the line of the third repeat in f545667 and be85257 (night-31) only. The mails of night-28 to night-31 were searched for the wrong figures: none is repeated there. They give 92 of 96 for the second repeat (night-28) and 89 of 96 with the one answer of H11 for the third (night-29), which are right.

## How

- The tool: `tools/madeout.mjs` with `--hides` and `--hold`. The player is put into a spot with the flashlight off, the night is held at one rules step, and each stand-in (Statue, Lamplighter, Listener) is stood 3 m and 6 m off along the view the game leaves the player with. The picture with the stand-in is laid on the picture without it, in the band 14, 20, 82, 88 of the picture.
- A cell reads: squares that count (squares that differ at all) by their mean difference, then the answer. A square counts when it differs by more than 12 of 255. It differs at all when it differs by more than 2.
- The line: 12 squares or more that count, and by 16 or more. "yes": made out. "NO": something of it is in the picture, under the line. "not in the picture": no square differs at all, so the stand-in is not in view from the spot at that place.
- At the line (ruled Dec 14, 1:38 AM and 2:58 AM MT): each answer is judged by its own numbers, with the same two margins. The line is at the line where the mean of all is within 0.2 of 16, or the squares that count are within 1 of 12. The second answer is at its line where the strongest 12 is within 0.2 of 16, or the squares that count are within 1 of 12. 0.2 and 1 are the most a cell moved when 96 cells were taken a third time.
- The tool writes the reading for step 8 itself from this bundle on (`atTheLineSecond`, `countsForStep8` in each row it measures). The rows of the table were measured before that; the record makes their reading from each row's own numbers by the same rule. Checked on every row of this record that the changed tool measured (191 rows: the 5 of `rowsOfTheChangedToolWithItsOwnReadingForStep8` on d235f27 and the rows of night-33): the tool's own three marks and the record's agree in 191 of 191. The 5 of d235f27, beside the table as it stood then: H11 Sentry box, desktop, Statue at 6 m: 24 (237) by 15.8, strongest 12 18.4; the line NO (at the line), the second answer yes, for step 8 made out; the same figures as the cell of the table. H18 Gilded shrine in the tomb, desktop, Statue at 6 m: 12 (250) by 37.3, strongest 12 37.3; the line yes (at the line), the second answer yes (at its line), for step 8 not made out; the same figures as the cell of the table. H18 Gilded shrine in the tomb, quest, Statue at 6 m: 12 (281) by 36.9, strongest 12 36.9; the line yes (at the line), the second answer yes (at its line), for step 8 not made out; the same figures as the cell of the table. H20 Confessional, desktop, Statue at 3 m: 23 (1191) by 14.5, strongest 12 15.8; the line NO, the second answer NO (at its line), for step 8 not made out; the same figures as the cell of the table. H20 Confessional, quest, Statue at 3 m: 58 (1296) by 15.7, strongest 12 19.9; the line NO, the second answer yes, for step 8 made out; the same figures as the cell of the table.
- For step 8 (ruled Dec 14, 2:58 AM MT): a cell counts as made out when at least one of its two answers is yes and clear of its own line. A cell whose every yes is at the line reads as not made out until a run shows it clear (14 squares or more). The cells where this reading is other than the line are named under each table.
- The second number (ruled Dec 14, 1:38 AM MT; the line itself is not changed): the strongest 12, the mean difference of the 12 squares that differ most, with how much the twelfth of them differs; and how many squares differ by 16 or more. The second answer: 12 squares or more that count, as the line, and the strongest 12 at 16 or more. Where the line says NO and the second answer says yes, the cell counts as made out for step 8 and is named below. Of the 1302 rows of this record, 335 have the second number from the tool in the run of the row and 967 from the kept pair of pictures of the row, measured again after that measure gave the row's own three figures to the last one; 0 have none. Where the tool gave it and the pictures are kept, the measure from the pictures gives the tool's second number to the last figure in 335 of 335 rows.
- Both sides (ruled Dec 14, 1:38 AM MT): where the place of a cell is off the middle of the view, the tool now also asks the place as far off on the other side and measures it in the same run. The cell is the side the rule takes first (plus before minus at each step of 5 degrees); the other side stands beside it. Rows taken before the change have no other side yet; it comes when their spot is run again.
- The tool's own places: on the middle of the view, or the nearest place to it within 40 degrees that is free floor with a clear line over free floor from the way in. Where that gives none, the same places in the same order with a clear line from the way in by the rules' sight (`data/sight.u8`); such a cell is marked "by the rules' sight". Where it finds none, or where its place is off the view, the place is given by hand and the cell is marked.
- The builds: H5, H11, H12, H13 and H14, the spots of the three rooms that rooms-c-20, rooms-b-27 and play-36 change, on `build` 606cd11 (run on team/night 025b01a, its merge of 606cd11: the tree of 606cd11 with night-27 on it (the guard of R274 in src/sim/night.js, which changes nothing where the list is not empty; the limits of tools/bot.mjs; the two files of this record)). The eight spots of the five rooms that rooms-c-19 and rooms-b-26 change (H1, H2, H3, H4, H7, H19, H20, H21) on dd7fb4c (run on team/night 8ed1ae4, its merge of dd7fb4c: the tree of dd7fb4c and the two files of this record as they stood in night-26). H15 and H16 on b094f0d, the build that has rooms-b-25 (run on team/night 227789e, its merge of b094f0d: the tree of b094f0d and the two files of this record). The other eight (H6, H8, H9, H10, H17, H18, H22, H23) on c1d46ec. H3 at 3 m and H17 at 6 m again on 4d33d90, placed by the tool itself (run on team/night 47c366c: 4d33d90 with the tool's change and the smoke check on top; no file of the game differs between 606cd11 and 4d33d90 but the guard of R274 in src/sim/night.js). H3 and H17 at 6 m again on 042cec7, which has rooms-c-21 and rooms-b-28 in their own files (run on team/night 03d2d52, its merge of 042cec7; the first run began on 3f67705, the same merge before its message was put right, the same tree); these are kept as the rows between. H3 (all six cells) and H17 at 6 m on a7436de, the build that has the fold of Antiquities and Storage into data/rooms.json (run on team/night dcc894f, my merge of a7436de; against a7436de the tip differs in tools/madeout.mjs, tools/smoke.mjs and the two files of this record, and in no file of the game); those rows are the table's now. H2 (all six cells) on a5a9fa5, the build that has the third night light of the Loading dock in the dock's own files (run on team/night 0248568, my merge of a5a9fa5; rooms-b-29 is in the dock's own files there (data/rooms/dock.json, public/rooms/dock.glb, dock_air.exr, dock_light.exr) and not folded into data/rooms.json); these are kept as the rows between. H2 again on 8492ef8, which has the dock folded into data/rooms.json (run on team/night a62e0a5, my merge of 8492ef8: the game's files are those of 2bfaecc (8492ef8 adds the lead's records only); against 8492ef8 the tip differs in tools/madeout.mjs, tools/smoke.mjs and the two files of this record); those rows are the table's now. H13 (all six cells) and H17 at 3 m again on 8492ef8, the build that has the lamp of R276 (run on team/night a62e0a5, my merge of 8492ef8: the game's files are those of 2bfaecc (8492ef8 adds the lead's records only); against 8492ef8 the tip differs in tools/madeout.mjs, tools/smoke.mjs and the two files of this record); those rows are the table's now. H5, H8, H9 and H10 (all six cells each) again on 0f85955, the build that has rooms-c-22 (the Service corridor) with its fold and rooms-c-23 (the Workshop) (run on team/night 3f2eb3a, my merge of 0f85955; against 0f85955 the tip differs in tools/madeout.mjs alone (the --only option)); those rows are the table's now. H1, H4, H14 and H18 (all six cells each) again on 17502ad, after rooms-b-29, rooms-c-21, play-38 and rooms-b-28 (run on team/night 0ae2744, my merge of 17502ad; against 17502ad the tip differs in tools/madeout.mjs (the --only option) and the record alone); those rows are the table's now. H19 and H20 again on 394bc3a, the build that has rooms-b-30 (the Paintings gallery) in the room's own files, not yet folded into data/rooms.json; H5 again on it, with the Workshop folded; H4, H14 and H18 again on it with the tool that asks both sides of a step (run on team/night 0ca817c, my merge of build 394bc3a, with the changed tool (both sides of a step, the second number) in the working tree, committed right after as it ran); those rows are the table's now. Each row of the tables says its build. The rows as they were before are kept at the end.

The commands:

- on c1d46ec: `node tools/madeout.mjs --hides all --hold --tag all-held`
- on c1d46ec: `node tools/madeout.mjs --hides all --hold --tag all-held --tier quest`
- on c1d46ec: `node tools/madeout.mjs --hides H2 --at 3 --place 6.8,4.95 --hold --tag hand-H2-3 --tier desktop`
- on c1d46ec: `node tools/madeout.mjs --hides H2 --at 3 --place 9.8,4.95 --hold --tag hand-H2-6 --tier desktop`
- on c1d46ec: `node tools/madeout.mjs --hides H3 --at 3 --place 15.0,5.67 --hold --tag hand-H3-3 --tier desktop`
- on c1d46ec: `node tools/madeout.mjs --hides H3 --at 3 --place 18.8,7.6 --hold --tag hand-H3-6 --tier desktop`
- on c1d46ec: `node tools/madeout.mjs --hides H17 --at 3 --place 44.75,23.66 --hold --tag hand-H17-6 --tier desktop`
- on c1d46ec: `node tools/madeout.mjs --hides H20 --at 3 --place 53.2,32.2 --hold --tag hand-H20-6 --tier desktop`
- on c1d46ec: `node tools/madeout.mjs --hides H23 --at 3 --place 36.5,33.1 --hold --tag hand-H23-6 --tier desktop`
- on c1d46ec: `node tools/madeout.mjs --hides H2 --at 3 --place 6.8,4.95 --hold --tag hand-H2-3 --tier quest`
- on c1d46ec: `node tools/madeout.mjs --hides H2 --at 3 --place 9.8,4.95 --hold --tag hand-H2-6 --tier quest`
- on c1d46ec: `node tools/madeout.mjs --hides H3 --at 3 --place 15.0,5.67 --hold --tag hand-H3-3 --tier quest`
- on c1d46ec: `node tools/madeout.mjs --hides H3 --at 3 --place 18.8,7.6 --hold --tag hand-H3-6 --tier quest`
- on c1d46ec: `node tools/madeout.mjs --hides H17 --at 3 --place 44.75,23.66 --hold --tag hand-H17-6 --tier quest`
- on c1d46ec: `node tools/madeout.mjs --hides H20 --at 3 --place 53.2,32.2 --hold --tag hand-H20-6 --tier quest`
- on c1d46ec: `node tools/madeout.mjs --hides H23 --at 3 --place 36.5,33.1 --hold --tag hand-H23-6 --tier quest`
- on b094f0d: `node tools/madeout.mjs --hides H15,H16,H21 --hold --tag three-held --tier desktop`
- on b094f0d: `node tools/madeout.mjs --hides H16 --at 3 --place 37.84,16.9 --hold --tag hand2-H16-3 --tier desktop`
- on b094f0d: `node tools/madeout.mjs --hides H15,H16,H21 --hold --tag three-held --tier quest`
- on b094f0d: `node tools/madeout.mjs --hides H16 --at 3 --place 37.84,16.9 --hold --tag hand2-H16-3 --tier quest`
- on dd7fb4c: `node tools/madeout.mjs --hides H2 --at 3 --place 6.8,4.95 --hold --tag hand3-H2-3 --tier desktop`
- on dd7fb4c: `node tools/madeout.mjs --hides H2 --at 3 --place 9.8,4.95 --hold --tag hand3-H2-6 --tier desktop`
- on dd7fb4c: `node tools/madeout.mjs --hides H1,H4 --hold --tag again-s2 --tier desktop`
- on dd7fb4c: `node tools/madeout.mjs --hides H3 --at 3 --place 15.0,5.67 --hold --tag hand3-H3-3 --tier desktop`
- on dd7fb4c: `node tools/madeout.mjs --hides H3 --at 3 --place 18.8,7.6 --hold --tag hand3-H3-6 --tier desktop`
- on dd7fb4c: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7 --hold --tag again-s1 --tier desktop`
- on dd7fb4c: `node tools/madeout.mjs --hides H19 --hold --tag again-s3 --tier desktop`
- on dd7fb4c: `node tools/madeout.mjs --hides H15,H16,H21 --hold --tag again-s4 --tier desktop`
- on dd7fb4c: `node tools/madeout.mjs --hides H20 --hold --tag again-s5 --tier desktop`
- on dd7fb4c: `node tools/madeout.mjs --hides H20 --at 3 --place 53.2,32.2 --hold --tag hand3-H20-6 --tier desktop`
- on dd7fb4c: `node tools/madeout.mjs --hides H2 --at 3 --place 6.8,4.95 --hold --tag hand3-H2-3 --tier quest`
- on dd7fb4c: `node tools/madeout.mjs --hides H2 --at 3 --place 9.8,4.95 --hold --tag hand3-H2-6 --tier quest`
- on dd7fb4c: `node tools/madeout.mjs --hides H1,H4 --hold --tag again-s2 --tier quest`
- on dd7fb4c: `node tools/madeout.mjs --hides H3 --at 3 --place 15.0,5.67 --hold --tag hand3-H3-3 --tier quest`
- on dd7fb4c: `node tools/madeout.mjs --hides H3 --at 3 --place 18.8,7.6 --hold --tag hand3-H3-6 --tier quest`
- on dd7fb4c: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7 --hold --tag again-s1 --tier quest`
- on dd7fb4c: `node tools/madeout.mjs --hides H19 --hold --tag again-s3 --tier quest`
- on dd7fb4c: `node tools/madeout.mjs --hides H15,H16,H21 --hold --tag again-s4 --tier quest`
- on dd7fb4c: `node tools/madeout.mjs --hides H20 --hold --tag again-s5 --tier quest`
- on dd7fb4c: `node tools/madeout.mjs --hides H20 --at 3 --place 53.2,32.2 --hold --tag hand3-H20-6 --tier quest`
- on 606cd11: `node tools/madeout.mjs --hides H1,H4,H12,H14 --hold --tag rooms-s2 --tier desktop`
- on 606cd11: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13 --hold --tag rooms-s1 --tier desktop`
- on 606cd11: `node tools/madeout.mjs --hides H1,H4,H12,H14 --hold --tag rooms-s2 --tier quest`
- on 606cd11: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13 --hold --tag rooms-s1 --tier quest`
- on 4d33d90: `node tools/madeout.mjs --hides H3 --hold --tag own-H3 --tier desktop`
- on 4d33d90: `node tools/madeout.mjs --hides H17 --hold --tag own-H17 --tier desktop`
- on 4d33d90: `node tools/madeout.mjs --hides H3 --at 3 --place 14.61,9.51 --hold --tag hand4-H3-pool --tier desktop`
- on 4d33d90: `node tools/madeout.mjs --hides H3 --hold --tag own-H3 --tier quest`
- on 4d33d90: `node tools/madeout.mjs --hides H17 --hold --tag own-H17 --tier quest`
- on 4d33d90: `node tools/madeout.mjs --hides H3 --at 3 --place 14.61,9.51 --hold --tag hand4-H3-pool --tier quest`
- on 042cec7: `node tools/madeout.mjs --hides H3 --hold --tag own2-H3 --tier desktop`
- on 042cec7: `node tools/madeout.mjs --hides H17 --hold --tag own2-H17 --tier desktop`
- on 042cec7: `node tools/madeout.mjs --hides H3 --at 3 --place 18.8,7.6 --hold --tag hand5-H3-6 --tier desktop`
- on 042cec7: `node tools/madeout.mjs --hides H3 --at 3 --place 14.61,9.51 --hold --tag hand5-H3-pool --tier desktop`
- on 042cec7: `node tools/madeout.mjs --hides H3 --hold --tag own2-H3 --tier quest`
- on 042cec7: `node tools/madeout.mjs --hides H17 --hold --tag own2-H17 --tier quest`
- on 042cec7: `node tools/madeout.mjs --hides H3 --at 3 --place 18.8,7.6 --hold --tag hand5-H3-6 --tier quest`
- on 042cec7: `node tools/madeout.mjs --hides H3 --at 3 --place 14.61,9.51 --hold --tag hand5-H3-pool --tier quest`
- on a7436de: `node tools/madeout.mjs --hides H3 --hold --tag own3-H3 --tier desktop`
- on a7436de: `node tools/madeout.mjs --hides H17 --hold --tag own3-H17 --tier desktop`
- on a7436de: `node tools/madeout.mjs --hides H3 --at 3 --place 18.8,7.6 --hold --tag hand6-H3-6 --tier desktop`
- on a7436de: `node tools/madeout.mjs --hides H3 --at 3 --place 14.61,9.51 --hold --tag hand6-H3-pool --tier desktop`
- on a7436de: `node tools/madeout.mjs --hides H3 --hold --tag own3-H3 --tier quest`
- on a7436de: `node tools/madeout.mjs --hides H17 --hold --tag own3-H17 --tier quest`
- on a7436de: `node tools/madeout.mjs --hides H3 --at 3 --place 18.8,7.6 --hold --tag hand6-H3-6 --tier quest`
- on a7436de: `node tools/madeout.mjs --hides H3 --at 3 --place 14.61,9.51 --hold --tag hand6-H3-pool --tier quest`
- on a5a9fa5: `node tools/madeout.mjs --hides H2 --hold --tag dock-H2 --tier desktop`
- on a5a9fa5: `node tools/madeout.mjs --hides H2 --at 3 --place 6.8,4.95 --hold --tag hand7-H2-3 --tier desktop`
- on a5a9fa5: `node tools/madeout.mjs --hides H2 --at 3 --place 9.8,4.95 --hold --tag hand7-H2-6 --tier desktop`
- on a5a9fa5: `node tools/madeout.mjs --hides H2 --hold --tag dock-H2 --tier quest`
- on a5a9fa5: `node tools/madeout.mjs --hides H2 --at 3 --place 6.8,4.95 --hold --tag hand7-H2-3 --tier quest`
- on a5a9fa5: `node tools/madeout.mjs --hides H2 --at 3 --place 9.8,4.95 --hold --tag hand7-H2-6 --tier quest`
- on 8492ef8: `node tools/madeout.mjs --hides H2 --hold --tag fold-H2 --tier desktop`
- on 8492ef8: `node tools/madeout.mjs --hides H2 --at 3 --place 6.8,4.95 --hold --tag hand8-H2-3 --tier desktop`
- on 8492ef8: `node tools/madeout.mjs --hides H2 --at 3 --place 9.8,4.95 --hold --tag hand8-H2-6 --tier desktop`
- on 8492ef8: `node tools/madeout.mjs --hides H2 --hold --tag fold-H2 --tier quest`
- on 8492ef8: `node tools/madeout.mjs --hides H2 --at 3 --place 6.8,4.95 --hold --tag hand8-H2-3 --tier quest`
- on 8492ef8: `node tools/madeout.mjs --hides H2 --at 3 --place 9.8,4.95 --hold --tag hand8-H2-6 --tier quest`
- on 8492ef8: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13,H15,H16,H17 --hold --tag lamp-s1 --tier desktop`
- on 8492ef8: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13,H15,H16,H17 --hold --tag lamp-s1 --tier quest`
- on 8492ef8: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13,H15,H16,H17 --only H17 --hold --tag only-H17 --tier desktop`
- on 8492ef8: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13,H15,H16,H17 --only H17 --at 3 --place 44.87,27 --hold --tag hand9-H17-3 --tier desktop`
- on 8492ef8: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13,H15,H16,H17 --only H17 --hold --tag only-H17 --tier quest`
- on 8492ef8: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13,H15,H16,H17 --only H17 --at 3 --place 44.87,27 --hold --tag hand9-H17-3 --tier quest`
- on 0f85955: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10 --only H5,H8,H9,H10 --hold --tag corr --tier desktop`
- on 0f85955: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10 --only H5,H8,H9,H10 --hold --tag corr --tier quest`
- on 17502ad: `node tools/madeout.mjs --hides H1,H4,H12,H14,H18 --only H1,H4,H14,H18 --hold --tag s2 --tier desktop`
- on 17502ad: `node tools/madeout.mjs --hides H1,H4,H12,H14,H18 --only H1,H4,H14,H18 --hold --tag s2 --tier quest`
- on 394bc3a: `node tools/madeout.mjs --hides H20 --hold --tag pg-H20 --tier desktop`
- on 394bc3a: `node tools/madeout.mjs --hides H20 --at 3 --place 53.2,32.2 --hold --tag hand10-H20-6 --tier desktop`
- on 394bc3a: `node tools/madeout.mjs --hides H19 --hold --tag pg-H19 --tier desktop`
- on 394bc3a: `node tools/madeout.mjs --hides H20 --hold --tag pg-H20 --tier quest`
- on 394bc3a: `node tools/madeout.mjs --hides H20 --at 3 --place 53.2,32.2 --hold --tag hand10-H20-6 --tier quest`
- on 394bc3a: `node tools/madeout.mjs --hides H19 --hold --tag pg-H19 --tier quest`
- on 394bc3a: `node tools/madeout.mjs --hides H2,H3,H5 --only H5 --hold --tag foldH5 --tier desktop`
- on 394bc3a: `node tools/madeout.mjs --hides H2,H3,H5 --only H5 --hold --tag foldH5 --tier quest`
- on 394bc3a: `node tools/madeout.mjs --hides H1,H4,H12,H14,H18 --only H4,H14,H18 --hold --tag both --tier desktop`
- on 394bc3a: `node tools/madeout.mjs --hides H1,H4,H12,H14,H18 --only H4,H14,H18 --hold --tag both --tier quest`
- on d235f27: `node tools/madeout.mjs --hides H20 --hold --tag fold-H20 --tier desktop`
- on d235f27: `node tools/madeout.mjs --hides H20 --at 3 --place 53.2,32.2 --hold --tag hand11-H20-6 --tier desktop`
- on d235f27: `node tools/madeout.mjs --hides H19 --hold --tag fold-H19 --tier desktop`
- on d235f27: `node tools/madeout.mjs --hides H20 --hold --tag fold-H20 --tier quest`
- on d235f27: `node tools/madeout.mjs --hides H20 --at 3 --place 53.2,32.2 --hold --tag hand11-H20-6 --tier quest`
- on d235f27: `node tools/madeout.mjs --hides H19 --hold --tag fold-H19 --tier quest`
- on d235f27: `node tools/madeout.mjs --hides H17 --hold --tag nb-H17 --tier desktop`
- on d235f27: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13,H15,H16,H17 --only H17 --hold --tag nbseq-H17 --tier desktop`
- on d235f27: `node tools/madeout.mjs --hides H15,H16,H21 --only H21 --hold --tag nb-H21 --tier desktop`
- on d235f27: `node tools/madeout.mjs --hides H17 --hold --tag nb-H17 --tier quest`
- on d235f27: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13,H15,H16,H17 --only H17 --hold --tag nbseq-H17 --tier quest`
- on d235f27: `node tools/madeout.mjs --hides H15,H16,H21 --only H21 --hold --tag nb-H21 --tier quest`
- on 9bf7b37: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13,H15,H16,H17,H20,H22,H23 --only H6,H13,H22,H23 --hold --tag j-s1 --tier desktop`
- on 9bf7b37: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13,H15,H16,H17,H20,H22,H23 --only H6,H13,H22,H23 --hold --tag j-s1 --tier quest`
- on 9bf7b37: `node tools/madeout.mjs --hides H23 --at 3 --place 36.5,33.1 --hold --tag j-H23-6 --tier desktop`
- on 9bf7b37: `node tools/madeout.mjs --hides H23 --at 3 --place 36.5,33.1 --hold --tag j-H23-6 --tier quest`
- on 9bf7b37: `node tools/madeout.mjs --hides H15,H16,H21 --only H15,H16 --hold --tag j-hall --tier desktop`
- on 9bf7b37: `node tools/madeout.mjs --hides H15,H16,H21 --only H15,H16 --hold --tag j-hall --tier quest`
- on 9bf7b37: `node tools/madeout.mjs --hides H16 --at 3 --place 37.84,16.9 --hold --tag j-H16-3 --tier desktop`
- on 9bf7b37: `node tools/madeout.mjs --hides H16 --at 3 --place 37.84,16.9 --hold --tag j-H16-3 --tier quest`
- on 9bf7b37: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11 --only H11 --hold --tag j-H11 --tier desktop`
- on 9bf7b37: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11 --only H11 --hold --tag j-H11 --tier quest`
- on 7a870e8: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11 --only H11 --hold --tag k-H11 --tier desktop`
- on 7a870e8: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11 --only H11 --hold --tag k-H11 --tier quest`
- on 7a870e8: `node tools/madeout.mjs --hides H1,H4,H12,H14,H18 --only H12 --hold --tag k-H12 --tier desktop`
- on 7a870e8: `node tools/madeout.mjs --hides H1,H4,H12,H14,H18 --only H12 --hold --tag k-H12 --tier quest`
- on 7a870e8: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13 --only H8,H13 --hold --tag k-s1b --tier desktop`
- on 7a870e8: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13 --only H8,H13 --hold --tag k-s1b --tier quest`
- on 7a870e8: `node tools/madeout.mjs --hides H1,H4,H12,H14,H18 --only H14 --hold --tag k-s2b --tier desktop`
- on 7a870e8: `node tools/madeout.mjs --hides H1,H4,H12,H14,H18 --only H14 --hold --tag k-s2b --tier quest`
- on 7a870e8: `node tools/madeout.mjs --hides H15,H16,H21 --only H16 --hold --tag k-hall --tier desktop`
- on 7a870e8: `node tools/madeout.mjs --hides H15,H16,H21 --only H16 --hold --tag k-hall --tier quest`
- on 7a870e8: `node tools/madeout.mjs --hides H16 --at 3 --place 37.84,16.9 --hold --tag k-H16-3 --tier desktop`
- on 7a870e8: `node tools/madeout.mjs --hides H16 --at 3 --place 37.84,16.9 --hold --tag k-H16-3 --tier quest`
- on b094f0d with the four files of the Great Hall as they are in c1d46ec (data/rooms/hall.json, public/rooms/hall.glb, hall_air.exr, hall_light.exr): `node tools/madeout.mjs --hides H16 --at 3 --place 37.84,16.9 --hold --tag before-H16-3 --tier desktop`
- on b094f0d with the four files of the Great Hall as they are in c1d46ec (data/rooms/hall.json, public/rooms/hall.glb, hall_air.exr, hall_light.exr): `node tools/madeout.mjs --hides H16 --at 3 --place 37.84,16.9 --hold --tag before-H16-3 --tier quest`

## Desktop

| spot | made on | the night held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H1 Crate with a loose side | 17502ad | seed 2, step 40 | 154 (987) by 22.2, yes | 669 (1924) by 32.5, yes | 142 (391) by 25.7, yes | 4 (211) by 18.9, NO | 1251 (2629) by 29, yes | 24 (91) by 34, yes |
| H2 Under the delivery van | 8492ef8 | seed 1, step 40 | 22 (65) by 17.8, yes (by hand) | 8096 (10519) by 29.3, yes (by hand) | 53 (182) by 17.8, yes (by hand) | 4 (10) by 18.6, NO (by hand) | 512 (2521) by 26.5, yes (by hand) | 30 (69) by 16.7, yes (by hand) |
| H3 Wardrobe | a7436de | seed 1, step 40 | 0 (671) by 0, NO (by the rules' sight) | 706 (2927) by 33, yes (by the rules' sight) | 191 (599) by 34, yes (by the rules' sight) | 0 (0) by 0, not in the picture (by hand) | 227 (1425) by 20, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H4 Among the sheeted figures | 394bc3a | seed 2, step 80 | 19 (508) by 21, yes | 137 (886) by 37.9, yes | 144 (322) by 34.5, yes | 4 (226) by 22.2, NO | 1032 (2520) by 28.9, yes | 14 (90) by 39, yes |
| H5 Spray booth | 394bc3a | seed 1, step 120 | 168 (1000) by 25.1, yes | 402 (1825) by 26.2, yes | 186 (403) by 27, yes | 7 (203) by 23.5, NO | 1137 (2851) by 27.4, yes | 24 (93) by 32, yes |
| H6 Staff locker | 9bf7b37 | seed 1, step 160 | 110 (943) by 22.1, yes | 474 (1080) by 39.6, yes | 184 (394) by 25.4, yes | 6 (219) by 18.5, NO | 980 (2123) by 36, yes | 15 (93) by 34.7, yes |
| H7 Gap between the boilers | dd7fb4c | seed 1, step 200 | 285 (940) by 35.2, yes | 494 (1707) by 25, yes | 113 (354) by 37.3, yes | 156 (288) by 44.8, yes | 941 (1392) by 30.5, yes | 22 (70) by 24.9, yes |
| H8 Cleaner's cupboard | 7a870e8 | seed 1, step 240 | 263 (923) by 47.8, yes | 632 (1888) by 53.3, yes | 152 (325) by 33.6, yes | 100 (216) by 62.6, yes | 1479 (2949) by 29.9, yes | 24 (97) by 37.1, yes |
| H9 Trolley under a dust sheet | 0f85955 | seed 1, step 280 | 89 (850) by 17.1, yes | 4273 (11165) by 34.5, yes | 88 (338) by 38.5, yes | 25 (154) by 20.8, yes | 1702 (4229) by 30.4, yes | 21 (88) by 27.6, yes |
| H10 Riser cupboard | 0f85955 | seed 1, step 320 | 149 (716) by 64.5, yes | 461 (1270) by 37, yes | 131 (399) by 36.3, yes | 96 (207) by 61, yes | 1377 (2845) by 37.7, yes | 22 (89) by 32.8, yes |
| H11 Sentry box | 7a870e8 | seed 1, step 360 | 151 (846) by 17.5, yes | 785 (1592) by 27.2, yes | 384 (456) by 30.5, yes | 24 (238) by 15.8, NO, at the line, second answer yes; for step 8: made out | 1125 (1847) by 32.3, yes | 73 (118) by 24.2, yes |
| H12 Campaign tent | 7a870e8 | seed 2, step 120 | 203 (977) by 23.4, yes | 156 (1006) by 38, yes | 184 (400) by 23.3, yes | 19 (163) by 19.7, yes | 1211 (3208) by 23.4, yes | 17 (88) by 42, yes |
| H13 Sheeted scaffold | 7a870e8 | seed 1, step 400 | 139 (481) by 20.7, yes | 1612 (2932) by 31.1, yes | 103 (189) by 32.4, yes | 14 (78) by 21.9, yes | 263 (403) by 39.3, yes | 25 (53) by 26.5, yes |
| H14 The crate the bronze came in | 7a870e8 | seed 2, step 160 | 132 (636) by 17.8, yes | 180 (659) by 38.5, yes | 156 (389) by 38.8, yes | 0 (206) by 0, NO | 961 (2046) by 34.8, yes | 18 (99) by 38.6, yes |
| H15 Hollow tree trunk | 9bf7b37 | seed 2, step 40 | 30 (855) by 42.4, yes | 477 (2474) by 25.5, yes | 114 (419) by 36.1, yes | 17 (206) by 33.9, yes | 1789 (3409) by 29.4, yes | 23 (96) by 34.4, yes |
| H16 Inside the wolf diorama | 7a870e8 | seed 1, step 40, seed 2, step 80 | 498 (933) by 19.1, yes (by hand) | 225 (1156) by 34.7, yes (by hand) | 132 (415) by 34.7, yes (by hand) | 0 (0) by 0, not in the picture | 405 (1560) by 20.8, yes | 0 (12) by 0, NO |
| H17 Upright sarcophagus | d235f27 | seed 1, step 40, seed 1, step 520 | 0 (1318) by 0, NO | 188 (1952) by 64.2, yes | 296 (610) by 25, yes | 38 (306) by 21.8, yes (by the rules' sight) | 1147 (2283) by 32.6, yes (by the rules' sight) | 24 (86) by 27.5, yes (by the rules' sight) |
| H18 Gilded shrine in the tomb | 394bc3a | seed 2, step 200 | 193 (1004) by 20.2, yes | 917 (2537) by 23.5, yes | 225 (404) by 30.9, yes | 12 (250) by 37.3, yes, at the line, second answer yes, at its line; for step 8: not made out | 885 (2241) by 28.9, yes | 57 (132) by 24.1, yes |
| H19 Curtained drawings alcove | d235f27 | seed 3, step 40 | 149 (907) by 21.7, yes | 124 (1011) by 48.5, yes | 133 (376) by 31.2, yes | 7 (212) by 23.5, NO | 1355 (2940) by 30.9, yes | 14 (89) by 45.7, yes |
| H20 Confessional | d235f27 | seed 1, step 40 | 23 (1191) by 14.5, NO | 484 (1923) by 29.8, yes | 163 (425) by 40.6, yes | 0 (0) by 0, not in the picture (by hand) | 461 (1788) by 16.4, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H21 Cloakroom rail | d235f27 | seed 2, step 120 | 25 (752) by 23.6, yes | 235 (990) by 33.8, yes | 116 (394) by 43.1, yes | 8 (214) by 22.7, NO | 1210 (2709) by 30.5, yes | 16 (98) by 40.3, yes |
| H22 Office locker | 9bf7b37 | seed 1, step 600 | 457 (1062) by 31.7, yes | 610 (2234) by 31.5, yes | 254 (427) by 50.7, yes | 0 (50) by 0, NO | 473 (837) by 36.3, yes | 2 (37) by 13.7, NO |
| H23 Middle stall | 9bf7b37 | seed 1, step 40, seed 1, step 640 | 24 (1054) by 18.2, yes | 137 (679) by 53.2, yes | 158 (481) by 37.1, yes | 0 (0) by 0, not in the picture (by hand) | 288 (1558) by 26.1, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |

Of 138 cells: 138 taken, 0 not taken. Of the 138 taken: 116 made out, 15 in the picture and under the line, 7 not in the picture.

| | 3 m | 6 m |
| --- | --- | --- |
| Statue made out | 20 of 23 in the picture | 9 of 19 in the picture |
| Lamplighter made out | 23 of 23 in the picture | 23 of 23 in the picture |
| Listener made out | 23 of 23 in the picture | 18 of 20 in the picture |

The same 138 cells read four ways: by the line 116 made out; by the line with the cells at the line read as not made out 115; by the second answer 117; for step 8, by the rule of Dec 14, 2:58 AM MT, 116.

| for step 8 | 3 m | 6 m |
| --- | --- | --- |
| Statue made out | 20 of 23 in the picture | 9 of 19 in the picture |
| Lamplighter made out | 23 of 23 in the picture | 23 of 23 in the picture |
| Listener made out | 23 of 23 in the picture | 18 of 20 in the picture |

For step 8 other than the line:

- H11 Sentry box, Statue at 6 m: 24 (238) by 15.8, NO by the line (at the line); strongest 12: 18.4, the twelfth 14.7; 16 or more: 4; second answer yes; for step 8: made out
- H18 Gilded shrine in the tomb, Statue at 6 m: 12 (250) by 37.3, yes by the line (at the line); strongest 12: 37.3, the twelfth 13.5; 16 or more: 11; second answer yes (at its line); for step 8: not made out

At the line, by either answer (cells with something of the stand-in in the picture):

- H11 Sentry box, Statue at 6 m: 24 (238) by 15.8, NO by the line (at the line); strongest 12: 18.4, the twelfth 14.7; 16 or more: 4; second answer yes; for step 8: made out
- H18 Gilded shrine in the tomb, Statue at 6 m: 12 (250) by 37.3, yes by the line (at the line); strongest 12: 37.3, the twelfth 13.5; 16 or more: 11; second answer yes (at its line); for step 8: not made out
- H20 Confessional, Statue at 3 m: 23 (1191) by 14.5, NO by the line; strongest 12: 15.8, the twelfth 14.4; 16 or more: 4; second answer NO (at its line); for step 8: not made out

The two answers differ (NO by the line, yes by the second answer):

- H11 Sentry box, Statue at 6 m: 24 (238) by 15.8, NO by the line (at the line); strongest 12: 18.4, the twelfth 14.7; 16 or more: 4; second answer yes; for step 8: made out

In the picture and under the line:

- H1 Crate with a loose side, Statue at 6 m, at (10.9, 7.1): 4 squares count, of 12; squares that differ at all: 211; strongest 12: 11.2, the twelfth 5.8; 16 or more: 3; second answer NO
- H2 Under the delivery van, Statue at 6 m, at (9.8, 4.95), by hand: 4 squares count, of 12; squares that differ at all: 10; strongest 12: 10.7, the twelfth 1.7; 16 or more: 4; second answer NO
- H3 Wardrobe, Statue at 3 m, at (15, 5.67), -40 degrees off, by the rules sight: 0 squares count, of 12; by 0, of 16; squares that differ at all: 671; strongest 12: 5.4, the twelfth 5.3; 16 or more: 0; second answer NO
- H4 Among the sheeted figures, Statue at 6 m, at (27.36, 7.41), 10 degrees off: 4 squares count, of 12; squares that differ at all: 226; strongest 12: 11.9, the twelfth 5.7; 16 or more: 3; second answer NO
- H5 Spray booth, Statue at 6 m, at (31.3, 2.9): 7 squares count, of 12; squares that differ at all: 203; strongest 12: 17, the twelfth 6.4; 16 or more: 7; second answer NO
- H6 Staff locker, Statue at 6 m, at (49.2, 6.55): 6 squares count, of 12; squares that differ at all: 219; strongest 12: 12.4, the twelfth 6.1; 16 or more: 3; second answer NO
- H11 Sentry box, Statue at 6 m, at (2.95, 19.54), -20 degrees off: by 15.8, of 16; squares that differ at all: 238; strongest 12: 18.4, the twelfth 14.7; 16 or more: 4; second answer yes
- H14 The crate the bronze came in, Statue at 6 m, at (17.24, 33.09), 10 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 206; strongest 12: 7.4, the twelfth 7; 16 or more: 0; second answer NO
- H16 Inside the wolf diorama, Listener at 6 m, at (39.67, 19.9), -25 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 12; strongest 12: 5.1, the twelfth 2.3; 16 or more: 0; second answer NO
- H17 Upright sarcophagus, Statue at 3 m, at (48.73, 27), 40 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 1318; strongest 12: 4.9, the twelfth 4.7; 16 or more: 0; second answer NO
- H19 Curtained drawings alcove, Statue at 6 m, at (47.6, 33.3): 7 squares count, of 12; squares that differ at all: 212; strongest 12: 17.4, the twelfth 6.8; 16 or more: 7; second answer NO
- H20 Confessional, Statue at 3 m, at (56.6, 30.7), 30 degrees off: by 14.5, of 16; squares that differ at all: 1191; strongest 12: 15.8, the twelfth 14.4; 16 or more: 4; second answer NO
- H21 Cloakroom rail, Statue at 6 m, at (27.4, 35.85): 8 squares count, of 12; squares that differ at all: 214; strongest 12: 17.7, the twelfth 6.1; 16 or more: 7; second answer NO
- H22 Office locker, Statue at 6 m, at (17.34, 34.9), -40 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 50; strongest 12: 10.2, the twelfth 9.2; 16 or more: 0; second answer NO
- H22 Office locker, Listener at 6 m, at (17.34, 34.9), -40 degrees off: 2 squares count, of 12; by 13.7, of 16; squares that differ at all: 37; strongest 12: 8.2, the twelfth 6.7; 16 or more: 0; second answer NO

Not in the picture:

- H3 Wardrobe, Statue at 6 m, at (18.8, 7.6), by hand
- H3 Wardrobe, Listener at 6 m, at (18.8, 7.6), by hand
- H16 Inside the wolf diorama, Statue at 6 m, at (39.67, 19.9), -25 degrees off
- H20 Confessional, Statue at 6 m, at (53.2, 32.2), by hand
- H20 Confessional, Listener at 6 m, at (53.2, 32.2), by hand
- H23 Middle stall, Statue at 6 m, at (36.5, 33.1), by hand
- H23 Middle stall, Listener at 6 m, at (36.5, 33.1), by hand

## Quest setting

| spot | made on | the night held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H1 Crate with a loose side | 17502ad | seed 2, step 40 | 166 (1038) by 25.1, yes | 724 (1928) by 34.8, yes | 175 (401) by 25.4, yes | 5 (226) by 19.9, NO | 1337 (2814) by 30.2, yes | 31 (95) by 31.7, yes |
| H2 Under the delivery van | 8492ef8 | seed 1, step 40 | 29 (63) by 19.1, yes (by hand) | 9271 (10618) by 32, yes (by hand) | 58 (184) by 19.7, yes (by hand) | 6 (10) by 18.9, NO (by hand) | 561 (3750) by 27, yes (by hand) | 37 (71) by 18.4, yes (by hand) |
| H3 Wardrobe | a7436de | seed 1, step 40 | 0 (1166) by 0, NO (by the rules' sight) | 1456 (3541) by 25.5, yes (by the rules' sight) | 328 (620) by 32.1, yes (by the rules' sight) | 0 (0) by 0, not in the picture (by hand) | 328 (1776) by 20.5, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H4 Among the sheeted figures | 394bc3a | seed 2, step 80 | 52 (546) by 17.6, yes | 185 (831) by 31.2, yes | 168 (329) by 34.3, yes | 5 (262) by 22.8, NO | 1174 (2803) by 29.7, yes | 25 (94) by 29.4, yes |
| H5 Spray booth | 394bc3a | seed 1, step 120 | 172 (1026) by 29, yes | 488 (1869) by 26, yes | 225 (410) by 27, yes | 7 (221) by 26.4, NO | 1226 (3013) by 28.5, yes | 40 (94) by 26, yes |
| H6 Staff locker | 9bf7b37 | seed 1, step 160 | 120 (970) by 25.1, yes | 483 (1083) by 42, yes | 229 (398) by 25.2, yes | 6 (228) by 20.7, NO | 1035 (2208) by 37.3, yes | 23 (96) by 28.7, yes |
| H7 Gap between the boilers | dd7fb4c | seed 1, step 200 | 324 (970) by 34.3, yes | 576 (1919) by 25.5, yes | 169 (373) by 31.5, yes | 175 (276) by 44.2, yes | 1001 (1400) by 32.8, yes | 25 (71) by 25.6, yes |
| H8 Cleaner's cupboard | 7a870e8 | seed 1, step 240 | 282 (969) by 46.5, yes | 645 (1751) by 54.2, yes | 163 (328) by 34.8, yes | 100 (224) by 63.2, yes | 1650 (3009) by 30.6, yes | 34 (98) by 32.2, yes |
| H9 Trolley under a dust sheet | 0f85955 | seed 1, step 280 | 99 (893) by 17.1, yes | 5393 (12194) by 32.6, yes | 106 (343) by 35.9, yes | 30 (175) by 22.5, yes | 1781 (5369) by 31.8, yes | 30 (91) by 24.9, yes |
| H10 Riser cupboard | 0f85955 | seed 1, step 320 | 148 (780) by 61.9, yes | 503 (1312) by 36, yes | 189 (413) by 31.6, yes | 96 (224) by 58.6, yes | 1547 (3431) by 38.5, yes | 34 (96) by 27.6, yes |
| H11 Sentry box | 7a870e8 | seed 1, step 360 | 162 (954) by 20.2, yes | 843 (1652) by 28.4, yes | 393 (476) by 33.9, yes | 14 (246) by 18.1, yes | 1222 (1985) by 35.1, yes | 81 (120) by 27.4, yes |
| H12 Campaign tent | 7a870e8 | seed 2, step 120 | 216 (999) by 26.5, yes | 200 (979) by 32.4, yes | 214 (408) by 24.1, yes | 25 (177) by 20.4, yes | 1366 (3501) by 23.7, yes | 26 (90) by 34.5, yes |
| H13 Sheeted scaffold | 7a870e8 | seed 1, step 400 | 75 (423) by 27.4, yes | 1838 (3178) by 32.7, yes | 106 (205) by 35.5, yes | 16 (52) by 21.5, yes | 270 (432) by 42.8, yes | 27 (54) by 28.8, yes |
| H14 The crate the bronze came in | 7a870e8 | seed 2, step 160 | 65 (649) by 21.9, yes | 203 (701) by 37.3, yes | 178 (388) by 39.1, yes | 0 (235) by 0, NO | 1034 (2246) by 36.6, yes | 24 (102) by 35, yes |
| H15 Hollow tree trunk | 9bf7b37 | seed 2, step 40 | 31 (900) by 45.8, yes | 779 (2630) by 22.8, yes | 131 (424) by 36.1, yes | 18 (223) by 35.8, yes | 1910 (3702) by 31.4, yes | 25 (99) by 35.4, yes |
| H16 Inside the wolf diorama | 7a870e8 | seed 1, step 40, seed 2, step 80 | 417 (940) by 17.2, yes (by hand) | 261 (1152) by 32.5, yes (by hand) | 172 (417) by 32.3, yes (by hand) | 0 (0) by 0, not in the picture | 472 (1810) by 22.5, yes | 0 (13) by 0, NO |
| H17 Upright sarcophagus | d235f27 | seed 1, step 40, seed 1, step 520 | 0 (1812) by 0, NO | 333 (1970) by 45.3, yes | 351 (640) by 31.3, yes | 54 (314) by 22.1, yes (by the rules' sight) | 1221 (2348) by 33.4, yes (by the rules' sight) | 26 (89) by 29.6, yes (by the rules' sight) |
| H18 Gilded shrine in the tomb | 394bc3a | seed 2, step 200 | 264 (1042) by 20.7, yes | 1035 (2928) by 24.2, yes | 233 (413) by 34.5, yes | 12 (281) by 36.9, yes, at the line, second answer yes, at its line; for step 8: not made out | 1033 (2547) by 31.6, yes | 85 (134) by 24, yes |
| H19 Curtained drawings alcove | d235f27 | seed 3, step 40 | 168 (946) by 24.1, yes | 126 (948) by 47, yes | 161 (383) by 30.7, yes | 8 (235) by 24.6, NO | 1438 (2989) by 32.2, yes | 24 (93) by 34.2, yes |
| H20 Confessional | d235f27 | seed 1, step 40 | 58 (1296) by 15.7, NO, second answer yes; for step 8: made out | 525 (2002) by 30.7, yes | 195 (451) by 42.6, yes | 0 (0) by 0, not in the picture (by hand) | 634 (2254) by 17.8, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H21 Cloakroom rail | d235f27 | seed 2, step 120 | 27 (865) by 25, yes | 249 (984) by 33.7, yes | 205 (410) by 32.2, yes | 9 (232) by 23.8, NO | 1351 (2943) by 31.9, yes | 19 (99) by 38.4, yes |
| H22 Office locker | 9bf7b37 | seed 1, step 600 | 482 (1052) by 33.7, yes | 814 (2442) by 29.8, yes | 278 (414) by 51.3, yes | 9 (55) by 12.8, NO | 491 (862) by 43.6, yes | 2 (47) by 17.7, NO |
| H23 Middle stall | 9bf7b37 | seed 1, step 40, seed 1, step 640 | 32 (1173) by 20.5, yes | 158 (683) by 47.8, yes | 182 (487) by 39.5, yes | 0 (0) by 0, not in the picture (by hand) | 331 (2291) by 25.8, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |

Of 138 cells: 138 taken, 0 not taken. Of the 138 taken: 117 made out, 14 in the picture and under the line, 7 not in the picture.

| | 3 m | 6 m |
| --- | --- | --- |
| Statue made out | 20 of 23 in the picture | 10 of 19 in the picture |
| Lamplighter made out | 23 of 23 in the picture | 23 of 23 in the picture |
| Listener made out | 23 of 23 in the picture | 18 of 20 in the picture |

The same 138 cells read four ways: by the line 117 made out; by the line with the cells at the line read as not made out 116; by the second answer 118; for step 8, by the rule of Dec 14, 2:58 AM MT, 117.

| for step 8 | 3 m | 6 m |
| --- | --- | --- |
| Statue made out | 21 of 23 in the picture | 9 of 19 in the picture |
| Lamplighter made out | 23 of 23 in the picture | 23 of 23 in the picture |
| Listener made out | 23 of 23 in the picture | 18 of 20 in the picture |

For step 8 other than the line:

- H18 Gilded shrine in the tomb, Statue at 6 m: 12 (281) by 36.9, yes by the line (at the line); strongest 12: 36.9, the twelfth 14; 16 or more: 11; second answer yes (at its line); for step 8: not made out
- H20 Confessional, Statue at 3 m: 58 (1296) by 15.7, NO by the line; strongest 12: 19.9, the twelfth 18.4; 16 or more: 26; second answer yes; for step 8: made out

At the line, by either answer (cells with something of the stand-in in the picture):

- H18 Gilded shrine in the tomb, Statue at 6 m: 12 (281) by 36.9, yes by the line (at the line); strongest 12: 36.9, the twelfth 14; 16 or more: 11; second answer yes (at its line); for step 8: not made out

The two answers differ (NO by the line, yes by the second answer):

- H20 Confessional, Statue at 3 m: 58 (1296) by 15.7, NO by the line; strongest 12: 19.9, the twelfth 18.4; 16 or more: 26; second answer yes; for step 8: made out

In the picture and under the line:

- H1 Crate with a loose side, Statue at 6 m, at (10.9, 7.1): 5 squares count, of 12; squares that differ at all: 226; strongest 12: 13.0, the twelfth 7.2; 16 or more: 3; second answer NO
- H2 Under the delivery van, Statue at 6 m, at (9.8, 4.95), by hand: 6 squares count, of 12; squares that differ at all: 10; strongest 12: 12.3, the twelfth 1.9; 16 or more: 4; second answer NO
- H3 Wardrobe, Statue at 3 m, at (15, 5.67), -40 degrees off, by the rules sight: 0 squares count, of 12; by 0, of 16; squares that differ at all: 1166; strongest 12: 9.0, the twelfth 8.9; 16 or more: 0; second answer NO
- H4 Among the sheeted figures, Statue at 6 m, at (27.36, 7.41), 10 degrees off: 5 squares count, of 12; squares that differ at all: 262; strongest 12: 14, the twelfth 7.2; 16 or more: 4; second answer NO
- H5 Spray booth, Statue at 6 m, at (31.3, 2.9): 7 squares count, of 12; squares that differ at all: 221; strongest 12: 19.3, the twelfth 8.3; 16 or more: 7; second answer NO
- H6 Staff locker, Statue at 6 m, at (49.2, 6.55): 6 squares count, of 12; squares that differ at all: 228; strongest 12: 14.4, the twelfth 7.8; 16 or more: 4; second answer NO
- H14 The crate the bronze came in, Statue at 6 m, at (17.24, 33.09), 10 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 235; strongest 12: 9.1, the twelfth 8.6; 16 or more: 0; second answer NO
- H16 Inside the wolf diorama, Listener at 6 m, at (39.67, 19.9), -25 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 13; strongest 12: 6.5, the twelfth 2.9; 16 or more: 0; second answer NO
- H17 Upright sarcophagus, Statue at 3 m, at (48.73, 27), 40 degrees off: 0 squares count, of 12; by 0, of 16; squares that differ at all: 1812; strongest 12: 7.8, the twelfth 7.7; 16 or more: 0; second answer NO
- H19 Curtained drawings alcove, Statue at 6 m, at (47.6, 33.3): 8 squares count, of 12; squares that differ at all: 235; strongest 12: 19.8, the twelfth 8.6; 16 or more: 7; second answer NO
- H20 Confessional, Statue at 3 m, at (56.6, 30.7), 30 degrees off: by 15.7, of 16; squares that differ at all: 1296; strongest 12: 19.9, the twelfth 18.4; 16 or more: 26; second answer yes
- H21 Cloakroom rail, Statue at 6 m, at (27.4, 35.85): 9 squares count, of 12; squares that differ at all: 232; strongest 12: 19.9, the twelfth 8.1; 16 or more: 7; second answer NO
- H22 Office locker, Statue at 6 m, at (17.34, 34.9), -40 degrees off: 9 squares count, of 12; by 12.8, of 16; squares that differ at all: 55; strongest 12: 12.4, the twelfth 10.3; 16 or more: 0; second answer NO
- H22 Office locker, Listener at 6 m, at (17.34, 34.9), -40 degrees off: 2 squares count, of 12; squares that differ at all: 47; strongest 12: 11.8, the twelfth 10; 16 or more: 2; second answer NO

Not in the picture:

- H3 Wardrobe, Statue at 6 m, at (18.8, 7.6), by hand
- H3 Wardrobe, Listener at 6 m, at (18.8, 7.6), by hand
- H16 Inside the wolf diorama, Statue at 6 m, at (39.67, 19.9), -25 degrees off
- H20 Confessional, Statue at 6 m, at (53.2, 32.2), by hand
- H20 Confessional, Listener at 6 m, at (53.2, 32.2), by hand
- H23 Middle stall, Statue at 6 m, at (36.5, 33.1), by hand
- H23 Middle stall, Listener at 6 m, at (36.5, 33.1), by hand

## The second number, cell by cell

Each cell: the strongest 12 (the twelfth); how many squares differ by 16 or more; the second answer. "-" where nothing of the stand-in is in the picture or the cell is not taken.

### Desktop

| spot | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- |
| H1 Crate with a loose side | 51.3 (31.9); 120; yes | 160.2 (159.1); 532; yes | 61.7 (56.6); 88; yes | 11.2 (5.8); 3; NO | 84.0 (61.8); 1057; yes | 48.6 (30.1); 20; yes |
| H2 Under the delivery van | 19.5 (18.5); 17; yes | 81.5 (81.0); 6878; yes | 22.1 (18.9); 37; yes | 10.7 (1.7); 4; NO | 55.7 (54.6); 394; yes | 19.4 (17.4); 16; yes |
| H3 Wardrobe | 5.4 (5.3); 0; NO | 158.7 (158.3); 420; yes | 70.7 (68.7); 116; yes | - | 50.7 (45.4); 107; yes | - |
| H4 Among the sheeted figures | 25.5 (15.5); 10; yes | 155.2 (145.5); 88; yes | 77.6 (73.1); 121; yes | 11.9 (5.7); 3; NO | 89.8 (75.5); 834; yes | 43 (17.6); 13; yes |
| H5 Spray booth | 46.7 (37.5); 144; yes | 157.7 (146.1); 258; yes | 60.1 (55.6); 137; yes | 17 (6.4); 7; NO | 76.7 (57.3); 903; yes | 48.6 (26.6); 15; yes |
| H6 Staff locker | 30.5 (27.7); 92; yes | 162.5 (159); 354; yes | 66.5 (60.2); 129; yes | 12.4 (6.1); 3; NO | 105.8 (91.3); 818; yes | 40.1 (14.6); 11; yes |
| H7 Gap between the boilers | 146.6 (108.2); 216; yes | 159.3 (157.3); 309; yes | 76.4 (72.9); 87; yes | 137.9 (106.6); 130; yes | 80.4 (65.5); 811; yes | 32.1 (22.7); 16; yes |
| H8 Cleaner's cupboard | 83.4 (83.1); 185; yes | 156.7 (151.7); 540; yes | 69.8 (67.5); 119; yes | 82.6 (81.8); 99; yes | 92.2 (83.7); 1121; yes | 53.5 (30.4); 20; yes |
| H9 Trolley under a dust sheet | 31.6 (17.6); 30; yes | 161.8 (160.7); 3507; yes | 73.1 (66.2); 63; yes | 25.5 (20.3); 19; yes | 112.3 (96.8); 1373; yes | 34.9 (23.6); 18; yes |
| H10 Riser cupboard | 82.3 (81.8); 144; yes | 158.6 (148.5); 344; yes | 78.6 (75.1); 109; yes | 81.3 (80.7); 92; yes | 115.9 (108.3); 1142; yes | 44.9 (26.5); 17; yes |
| H11 Sentry box | 29.5 (20.6); 110; yes | 163.3 (162.1); 647; yes | 82.2 (80.2); 354; yes | 18.4 (14.7); 4; yes | 101.9 (79.3); 962; yes | 54.5 (36.3); 57; yes |
| H12 Campaign tent | 38.5 (35); 175; yes | 157 (144.8); 108; yes | 53.5 (51); 107; yes | 22.5 (17.4); 15; yes | 78.1 (57.5); 831; yes | 51.3 (33.9); 15; yes |
| H13 Sheeted scaffold | 38.1 (36.2); 74; yes | 83.6 (83); 1302; yes | 70.1 (64.4); 81; yes | 23.5 (13.3); 8; yes | 78.5 (59.5); 251; yes | 37.1 (19.2); 22; yes |
| H14 The crate the bronze came in | 36.1 (25.9); 55; yes | 136.3 (120.6); 127; yes | 79.2 (77.7); 123; yes | 7.4 (7); 0; NO | 124.8 (112.4); 811; yes | 49.1 (22); 16; yes |
| H15 Hollow tree trunk | 62.5 (53.3); 28; yes | 160.2 (157.6); 238; yes | 77.4 (72.3); 100; yes | 41.5 (18.5); 15; yes | 96.7 (80.6); 1492; yes | 49.9 (31.7); 17; yes |
| H16 Inside the wolf diorama | 30.7 (29.9); 316; yes | 158.7 (156.9); 152; yes | 75 (71.1); 109; yes | - | 38 (32.6); 296; yes | 5.1 (2.3); 0; NO |
| H17 Upright sarcophagus | 4.9 (4.7); 0; NO | 157.8 (157.3); 134; yes | 67.1 (65.5); 116; yes | 32.4 (25.6); 27; yes | 135.6 (130.2); 950; yes | 40.3 (20.8); 15; yes |
| H18 Gilded shrine in the tomb | 37.6 (32.3); 126; yes | 163 (161.7); 608; yes | 79.1 (75.7); 168; yes | 37.3 (13.5); 11; yes | 85.4 (50.7); 752; yes | 52.7 (37.3); 30; yes |
| H19 Curtained drawings alcove | 34.8 (29.7); 122; yes | 159.9 (158.8); 77; yes | 62.9 (60.3); 101; yes | 17.4 (6.8); 7; NO | 83 (59.8); 1115; yes | 50.3 (34); 13; yes |
| H20 Confessional | 15.8 (14.4); 4; NO | 162.9 (160.8); 344; yes | 68.4 (67.4); 132; yes | - | 24 (23.4); 230; yes | - |
| H21 Cloakroom rail | 31.4 (22.8); 18; yes | 155.3 (145.5); 163; yes | 80.6 (78.6); 97; yes | 17.7 (6.1); 7; NO | 83 (64.6); 1000; yes | 48 (30.3); 13; yes |
| H22 Office locker | 129.5 (84.6); 397; yes | 155.7 (150.1); 477; yes | 148.3 (147.5); 203; yes | 10.2 (9.2); 0; NO | 102.2 (61.1); 436; yes | 8.2 (6.7); 0; NO |
| H23 Middle stall | 21.4 (19.1); 16; yes | 159.3 (157.4); 95; yes | 72.8 (71); 106; yes | - | 52.7 (51.3); 203; yes | - |

### Quest setting

| spot | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- |
| H1 Crate with a loose side | 57.4 (37.1); 150; yes | 161.1 (158.8); 599; yes | 65.9 (60.8); 115; yes | 13.0 (7.2); 3; NO | 83.0 (65.2); 1122; yes | 53.0 (35.2); 21; yes |
| H2 Under the delivery van | 22.8 (22.0); 21; yes | 85.3 (84.5); 8519; yes | 24.7 (22.0); 49; yes | 12.3 (1.9); 4; NO | 59.0 (57.4); 415; yes | 22.7 (20.7); 25; yes |
| H3 Wardrobe | 9.0 (8.9); 0; NO | 166.0 (165.9); 679; yes | 88.5 (87.4); 212; yes | - | 56.6 (50.3); 190; yes | - |
| H4 Among the sheeted figures | 29.5 (18.1); 18; yes | 153.3 (139.2); 95; yes | 84.1 (81); 136; yes | 14 (7.2); 4; NO | 91.1 (81.6); 930; yes | 46.3 (19.8); 13; yes |
| H5 Spray booth | 53.6 (44.8); 158; yes | 157.5 (138.6); 332; yes | 63.8 (59.7); 159; yes | 19.3 (8.3); 7; NO | 76.4 (61.4); 989; yes | 52.3 (27.4); 17; yes |
| H6 Staff locker | 35.5 (32.5); 106; yes | 163.2 (153.2); 378; yes | 71 (64.4); 150; yes | 14.4 (7.8); 4; NO | 104.6 (94.8); 868; yes | 43.3 (15.2); 11; yes |
| H7 Gap between the boilers | 143.7 (114.4); 236; yes | 159.2 (155.7); 404; yes | 82.4 (79.3); 97; yes | 143.7 (114.4); 145; yes | 81.7 (70.1); 890; yes | 35.2 (24.8); 17; yes |
| H8 Cleaner's cupboard | 82.7 (82.7); 240; yes | 155.1 (139.1); 558; yes | 74 (71.7); 135; yes | 82.7 (82.7); 97; yes | 97.7 (89.8); 1265; yes | 58.1 (33.7); 21; yes |
| H9 Trolley under a dust sheet | 21.4 (19.4); 66; yes | 163.6 (163.3); 4162; yes | 76.0 (69.3); 66; yes | 29.9 (23.8); 23; yes | 111.4 (101.1); 1475; yes | 37.7 (25.5); 19; yes |
| H10 Riser cupboard | 77.8 (77.8); 142; yes | 155.4 (135.3); 350; yes | 85.2 (81.0); 118; yes | 77.7 (77.7); 89; yes | 121.9 (115.0); 1280; yes | 48.6 (29.2); 20; yes |
| H11 Sentry box | 34.8 (25.3); 140; yes | 166.3 (164.2); 711; yes | 90.7 (87.8); 372; yes | 19 (12.4); 4; yes | 103.3 (85.3); 1058; yes | 62.2 (42.6); 68; yes |
| H12 Campaign tent | 44.5 (40.1); 193; yes | 156.7 (137.3); 115; yes | 56.5 (53.3); 139; yes | 25.7 (20.1); 18; yes | 77.7 (61.2); 946; yes | 55.9 (36.7); 16; yes |
| H13 Sheeted scaffold | 40.8 (38.7); 61; yes | 92.2 (91.7); 1520; yes | 77.4 (70.6); 96; yes | 24.5 (13.1); 7; yes | 81.5 (63); 257; yes | 42.3 (21.2); 23; yes |
| H14 The crate the bronze came in | 38.4 (27.6); 40; yes | 134.9 (119.7); 143; yes | 85.4 (83.2); 136; yes | 9.1 (8.6); 0; NO | 126.3 (114.4); 887; yes | 54 (25); 17; yes |
| H15 Hollow tree trunk | 68 (58.8); 29; yes | 160.8 (158.4); 442; yes | 83.6 (79.2); 105; yes | 45.3 (19.1); 16; yes | 98.5 (83.3); 1637; yes | 54.9 (36.1); 18; yes |
| H16 Inside the wolf diorama | 30.8 (25.6); 211; yes | 159.4 (156.5); 162; yes | 80.5 (76.6); 117; yes | - | 44.1 (38.5); 351; yes | 6.5 (2.9); 0; NO |
| H17 Upright sarcophagus | 7.8 (7.7); 0; NO | 165.4 (165.3); 198; yes | 86.7 (84.6); 307; yes | 37.6 (28.6); 35; yes | 121.7 (115.9); 1039; yes | 44 (23.9); 22; yes |
| H18 Gilded shrine in the tomb | 42.4 (38); 164; yes | 164.8 (164.4); 765; yes | 87.2 (83.4); 211; yes | 36.9 (14); 11; yes | 89.1 (58.8); 845; yes | 61.1 (43.1); 57; yes |
| H19 Curtained drawings alcove | 39.6 (34.3); 140; yes | 160.9 (158.5); 81; yes | 67.2 (64.8); 111; yes | 19.8 (8.6); 7; NO | 81.9 (64); 1186; yes | 54.4 (37.5); 13; yes |
| H20 Confessional | 19.9 (18.4); 26; yes | 164.7 (161.4); 410; yes | 79.1 (78.2); 147; yes | - | 27.8 (27.1); 381; yes | - |
| H21 Cloakroom rail | 34.1 (25.6); 20; yes | 154.7 (137.3); 187; yes | 86.7 (84.3); 105; yes | 19.9 (8.1); 7; NO | 84.9 (71.8); 1120; yes | 51.3 (31.5); 13; yes |
| H22 Office locker | 133.7 (84.1); 426; yes | 158.1 (155.6); 612; yes | 154.9 (154); 222; yes | 12.4 (10.3); 0; NO | 107.2 (75.2); 458; yes | 11.8 (10); 2; NO |
| H23 Middle stall | 26.6 (23); 23; yes | 160.4 (158.3); 107; yes | 82.9 (81.2); 149; yes | - | 55.9 (52.6); 227; yes | - |

### Rows kept beside the table where the two answers differ

Not cells of the table: older rows, rows taken again and rows by hand, kept in the file under the name given. NO by the line, yes by the second answer.

- H2, desktop, Listener at 3 m, on c1d46ec, at (6.8, 4.95): 133 (207) by 15.6; strongest 12: 19.1, the twelfth 18.7; 16 or more: 58; in `rowsBeforeRoomsC19AndB26`
- H2, quest, Listener at 3 m, on 606cd11, at (6.26, 6.67): 130 (219) by 15.2; strongest 12: 17.0, the twelfth 16.6; 16 or more: 23; in `rowsTakenAgain`
- H2, quest, Listener at 3 m, on 8492ef8, at (6.26, 6.67): 130 (236) by 15.1; strongest 12: 19.0, the twelfth 17.3; 16 or more: 28; in `rowsTakenAgainOnTheBuildOfPlay38`
- H11, desktop, Statue at 6 m, on 8492ef8, at (2.95, 19.54): 24 (237) by 15.8; strongest 12: 18.4, the twelfth 14.7; 16 or more: 4; in `rowsTakenAgainOnTheBuildOfPlay38`
- H20, quest, Statue at 3 m, on 394bc3a, at (56.6, 30.7): 58 (1296) by 15.7; strongest 12: 19.9, the twelfth 18.4; 16 or more: 26; in `rowsOfH19AndH20On394bc3aBeforeTheFold`
- H11, desktop, Statue at 6 m, on 9bf7b37, at (2.95, 19.54): 24 (237) by 15.8; strongest 12: 18.4, the twelfth 14.7; 16 or more: 4; in `theStatueTurnedBackWhenLetGo`
- H11, desktop, Statue at 6 m, on d235f27, at (2.95, 19.54): 24 (237) by 15.8; strongest 12: 18.4, the twelfth 14.7; 16 or more: 4; in `rowsOfTheChangedToolWithItsOwnReadingForStep8`

## Both sides of a step

Cells of the table whose place is the tool's own and off the middle of the view: 90 (both settings). With the other side asked in the run of the row: 78. Not asked yet, the row being older than the change: 12.

| spot, setting | who, how far | the cell's side | the other side |
| --- | --- | --- | --- |
| H4 Among the sheeted figures, desktop | Statue at 6 m | 10 degrees, at (27.36, 7.41): 4 (226) by 22.2, NO | -10 degrees, at (29.44, 7.41): not asked: not free floor with room to stand |
| H4 Among the sheeted figures, desktop | Lamplighter at 6 m | 10 degrees, at (27.36, 7.41): 1032 (2520) by 28.9, yes | -10 degrees, at (29.44, 7.41): not asked: not free floor with room to stand |
| H4 Among the sheeted figures, desktop | Listener at 6 m | 10 degrees, at (27.36, 7.41): 14 (90) by 39, yes | -10 degrees, at (29.44, 7.41): not asked: not free floor with room to stand |
| H4 Among the sheeted figures, quest | Statue at 6 m | 10 degrees, at (27.36, 7.41): 5 (262) by 22.8, NO | -10 degrees, at (29.44, 7.41): not asked: not free floor with room to stand |
| H4 Among the sheeted figures, quest | Lamplighter at 6 m | 10 degrees, at (27.36, 7.41): 1174 (2803) by 29.7, yes | -10 degrees, at (29.44, 7.41): not asked: not free floor with room to stand |
| H4 Among the sheeted figures, quest | Listener at 6 m | 10 degrees, at (27.36, 7.41): 25 (94) by 29.4, yes | -10 degrees, at (29.44, 7.41): not asked: not free floor with room to stand |
| H11 Sentry box, desktop | Statue at 3 m | -15 degrees, at (1.68, 16.8): 151 (846) by 17.5, yes | 15 degrees, at (0.12, 16.8): not asked: not free floor with room to stand |
| H11 Sentry box, desktop | Lamplighter at 3 m | -15 degrees, at (1.68, 16.8): 785 (1592) by 27.2, yes | 15 degrees, at (0.12, 16.8): not asked: not free floor with room to stand |
| H11 Sentry box, desktop | Listener at 3 m | -15 degrees, at (1.68, 16.8): 384 (456) by 30.5, yes | 15 degrees, at (0.12, 16.8): not asked: not free floor with room to stand |
| H11 Sentry box, desktop | Statue at 6 m | -20 degrees, at (2.95, 19.54): 24 (238) by 15.8, NO | 20 degrees, at (-1.15, 19.54): not asked: not free floor with room to stand |
| H11 Sentry box, desktop | Lamplighter at 6 m | -20 degrees, at (2.95, 19.54): 1125 (1847) by 32.3, yes | 20 degrees, at (-1.15, 19.54): not asked: not free floor with room to stand |
| H11 Sentry box, desktop | Listener at 6 m | -20 degrees, at (2.95, 19.54): 73 (118) by 24.2, yes | 20 degrees, at (-1.15, 19.54): not asked: not free floor with room to stand |
| H11 Sentry box, quest | Statue at 3 m | -15 degrees, at (1.68, 16.8): 162 (954) by 20.2, yes | 15 degrees, at (0.12, 16.8): not asked: not free floor with room to stand |
| H11 Sentry box, quest | Lamplighter at 3 m | -15 degrees, at (1.68, 16.8): 843 (1652) by 28.4, yes | 15 degrees, at (0.12, 16.8): not asked: not free floor with room to stand |
| H11 Sentry box, quest | Listener at 3 m | -15 degrees, at (1.68, 16.8): 393 (476) by 33.9, yes | 15 degrees, at (0.12, 16.8): not asked: not free floor with room to stand |
| H11 Sentry box, quest | Statue at 6 m | -20 degrees, at (2.95, 19.54): 14 (246) by 18.1, yes | 20 degrees, at (-1.15, 19.54): not asked: not free floor with room to stand |
| H11 Sentry box, quest | Lamplighter at 6 m | -20 degrees, at (2.95, 19.54): 1222 (1985) by 35.1, yes | 20 degrees, at (-1.15, 19.54): not asked: not free floor with room to stand |
| H11 Sentry box, quest | Listener at 6 m | -20 degrees, at (2.95, 19.54): 81 (120) by 27.4, yes | 20 degrees, at (-1.15, 19.54): not asked: not free floor with room to stand |
| H13 Sheeted scaffold, desktop | Statue at 6 m | 5 degrees, at (6.66, 34.56): 14 (78) by 21.9, yes | -5 degrees, at (7.11, 33.62): not asked: no clear line over free floor from the way in |
| H13 Sheeted scaffold, desktop | Lamplighter at 6 m | 5 degrees, at (6.66, 34.56): 263 (403) by 39.3, yes | -5 degrees, at (7.11, 33.62): not asked: no clear line over free floor from the way in |
| H13 Sheeted scaffold, desktop | Listener at 6 m | 5 degrees, at (6.66, 34.56): 25 (53) by 26.5, yes | -5 degrees, at (7.11, 33.62): not asked: no clear line over free floor from the way in |
| H13 Sheeted scaffold, quest | Statue at 6 m | 5 degrees, at (6.66, 34.56): 16 (52) by 21.5, yes | -5 degrees, at (7.11, 33.62): not asked: no clear line over free floor from the way in |
| H13 Sheeted scaffold, quest | Lamplighter at 6 m | 5 degrees, at (6.66, 34.56): 270 (432) by 42.8, yes | -5 degrees, at (7.11, 33.62): not asked: no clear line over free floor from the way in |
| H13 Sheeted scaffold, quest | Listener at 6 m | 5 degrees, at (6.66, 34.56): 27 (54) by 28.8, yes | -5 degrees, at (7.11, 33.62): not asked: no clear line over free floor from the way in |
| H14 The crate the bronze came in, desktop | Statue at 6 m | 10 degrees, at (17.24, 33.09): 0 (206) by 0, NO | -10 degrees, at (15.16, 33.09): not asked: no clear line over free floor from the way in |
| H14 The crate the bronze came in, desktop | Lamplighter at 6 m | 10 degrees, at (17.24, 33.09): 961 (2046) by 34.8, yes | -10 degrees, at (15.16, 33.09): not asked: no clear line over free floor from the way in |
| H14 The crate the bronze came in, desktop | Listener at 6 m | 10 degrees, at (17.24, 33.09): 18 (99) by 38.6, yes | -10 degrees, at (15.16, 33.09): not asked: no clear line over free floor from the way in |
| H14 The crate the bronze came in, quest | Statue at 6 m | 10 degrees, at (17.24, 33.09): 0 (235) by 0, NO | -10 degrees, at (15.16, 33.09): not asked: no clear line over free floor from the way in |
| H14 The crate the bronze came in, quest | Lamplighter at 6 m | 10 degrees, at (17.24, 33.09): 1034 (2246) by 36.6, yes | -10 degrees, at (15.16, 33.09): not asked: no clear line over free floor from the way in |
| H14 The crate the bronze came in, quest | Listener at 6 m | 10 degrees, at (17.24, 33.09): 24 (102) by 35, yes | -10 degrees, at (15.16, 33.09): not asked: no clear line over free floor from the way in |
| H16 Inside the wolf diorama, desktop | Statue at 6 m | -25 degrees, at (39.67, 19.9): 0 (0) by 0, not in the picture | 25 degrees, at (34.76, 18.61): not asked: no clear line over free floor from the way in |
| H16 Inside the wolf diorama, desktop | Lamplighter at 6 m | -25 degrees, at (39.67, 19.9): 405 (1560) by 20.8, yes | 25 degrees, at (34.76, 18.61): not asked: no clear line over free floor from the way in |
| H16 Inside the wolf diorama, desktop | Listener at 6 m | -25 degrees, at (39.67, 19.9): 0 (12) by 0, NO | 25 degrees, at (34.76, 18.61): not asked: no clear line over free floor from the way in |
| H16 Inside the wolf diorama, quest | Statue at 6 m | -25 degrees, at (39.67, 19.9): 0 (0) by 0, not in the picture | 25 degrees, at (34.76, 18.61): not asked: no clear line over free floor from the way in |
| H16 Inside the wolf diorama, quest | Lamplighter at 6 m | -25 degrees, at (39.67, 19.9): 472 (1810) by 22.5, yes | 25 degrees, at (34.76, 18.61): not asked: no clear line over free floor from the way in |
| H16 Inside the wolf diorama, quest | Listener at 6 m | -25 degrees, at (39.67, 19.9): 0 (13) by 0, NO | 25 degrees, at (34.76, 18.61): not asked: no clear line over free floor from the way in |
| H17 Upright sarcophagus, desktop | Statue at 3 m | 40 degrees, at (48.73, 27): 0 (1318) by 0, NO | -40 degrees, at (44.87, 27): 973 (2004) by 32.7, yes |
| H17 Upright sarcophagus, desktop | Lamplighter at 3 m | 40 degrees, at (48.73, 27): 188 (1952) by 64.2, yes | -40 degrees, at (44.87, 27): 179 (775) by 48.6, yes |
| H17 Upright sarcophagus, desktop | Listener at 3 m | 40 degrees, at (48.73, 27): 296 (610) by 25, yes | -40 degrees, at (44.87, 27): 149 (546) by 29.6, yes |
| H17 Upright sarcophagus, desktop | Statue at 6 m | -20 degrees, at (44.75, 23.66): 38 (306) by 21.8, yes | 20 degrees, at (48.85, 23.66): not asked: not free floor with room to stand |
| H17 Upright sarcophagus, desktop | Lamplighter at 6 m | -20 degrees, at (44.75, 23.66): 1147 (2283) by 32.6, yes | 20 degrees, at (48.85, 23.66): not asked: not free floor with room to stand |
| H17 Upright sarcophagus, desktop | Listener at 6 m | -20 degrees, at (44.75, 23.66): 24 (86) by 27.5, yes | 20 degrees, at (48.85, 23.66): not asked: not free floor with room to stand |
| H17 Upright sarcophagus, quest | Statue at 3 m | 40 degrees, at (48.73, 27): 0 (1812) by 0, NO | -40 degrees, at (44.87, 27): 1527 (2139) by 33.1, yes |
| H17 Upright sarcophagus, quest | Lamplighter at 3 m | 40 degrees, at (48.73, 27): 333 (1970) by 45.3, yes | -40 degrees, at (44.87, 27): 241 (825) by 42.9, yes |
| H17 Upright sarcophagus, quest | Listener at 3 m | 40 degrees, at (48.73, 27): 351 (640) by 31.3, yes | -40 degrees, at (44.87, 27): 249 (583) by 27.8, yes |
| H17 Upright sarcophagus, quest | Statue at 6 m | -20 degrees, at (44.75, 23.66): 54 (314) by 22.1, yes | 20 degrees, at (48.85, 23.66): not asked: not free floor with room to stand |
| H17 Upright sarcophagus, quest | Lamplighter at 6 m | -20 degrees, at (44.75, 23.66): 1221 (2348) by 33.4, yes | 20 degrees, at (48.85, 23.66): not asked: not free floor with room to stand |
| H17 Upright sarcophagus, quest | Listener at 6 m | -20 degrees, at (44.75, 23.66): 26 (89) by 29.6, yes | 20 degrees, at (48.85, 23.66): not asked: not free floor with room to stand |
| H18 Gilded shrine in the tomb, desktop | Statue at 3 m | 15 degrees, at (56.82, 19.9): 193 (1004) by 20.2, yes | -15 degrees, at (58.38, 19.9): not asked: not free floor with room to stand |
| H18 Gilded shrine in the tomb, desktop | Lamplighter at 3 m | 15 degrees, at (56.82, 19.9): 917 (2537) by 23.5, yes | -15 degrees, at (58.38, 19.9): not asked: not free floor with room to stand |
| H18 Gilded shrine in the tomb, desktop | Listener at 3 m | 15 degrees, at (56.82, 19.9): 225 (404) by 30.9, yes | -15 degrees, at (58.38, 19.9): not asked: not free floor with room to stand |
| H18 Gilded shrine in the tomb, desktop | Statue at 6 m | 25 degrees, at (55.06, 22.44): 12 (250) by 37.3, yes | -25 degrees, at (60.14, 22.44): not asked: not free floor with room to stand |
| H18 Gilded shrine in the tomb, desktop | Lamplighter at 6 m | 25 degrees, at (55.06, 22.44): 885 (2241) by 28.9, yes | -25 degrees, at (60.14, 22.44): not asked: not free floor with room to stand |
| H18 Gilded shrine in the tomb, desktop | Listener at 6 m | 25 degrees, at (55.06, 22.44): 57 (132) by 24.1, yes | -25 degrees, at (60.14, 22.44): not asked: not free floor with room to stand |
| H18 Gilded shrine in the tomb, quest | Statue at 3 m | 15 degrees, at (56.82, 19.9): 264 (1042) by 20.7, yes | -15 degrees, at (58.38, 19.9): not asked: not free floor with room to stand |
| H18 Gilded shrine in the tomb, quest | Lamplighter at 3 m | 15 degrees, at (56.82, 19.9): 1035 (2928) by 24.2, yes | -15 degrees, at (58.38, 19.9): not asked: not free floor with room to stand |
| H18 Gilded shrine in the tomb, quest | Listener at 3 m | 15 degrees, at (56.82, 19.9): 233 (413) by 34.5, yes | -15 degrees, at (58.38, 19.9): not asked: not free floor with room to stand |
| H18 Gilded shrine in the tomb, quest | Statue at 6 m | 25 degrees, at (55.06, 22.44): 12 (281) by 36.9, yes | -25 degrees, at (60.14, 22.44): not asked: not free floor with room to stand |
| H18 Gilded shrine in the tomb, quest | Lamplighter at 6 m | 25 degrees, at (55.06, 22.44): 1033 (2547) by 31.6, yes | -25 degrees, at (60.14, 22.44): not asked: not free floor with room to stand |
| H18 Gilded shrine in the tomb, quest | Listener at 6 m | 25 degrees, at (55.06, 22.44): 85 (134) by 24, yes | -25 degrees, at (60.14, 22.44): not asked: not free floor with room to stand |
| H20 Confessional, desktop | Statue at 3 m | 30 degrees, at (56.6, 30.7): 23 (1191) by 14.5, NO | -30 degrees, at (56.6, 33.7): not asked: not free floor with room to stand |
| H20 Confessional, desktop | Lamplighter at 3 m | 30 degrees, at (56.6, 30.7): 484 (1923) by 29.8, yes | -30 degrees, at (56.6, 33.7): not asked: not free floor with room to stand |
| H20 Confessional, desktop | Listener at 3 m | 30 degrees, at (56.6, 30.7): 163 (425) by 40.6, yes | -30 degrees, at (56.6, 33.7): not asked: not free floor with room to stand |
| H20 Confessional, quest | Statue at 3 m | 30 degrees, at (56.6, 30.7): 58 (1296) by 15.7, NO | -30 degrees, at (56.6, 33.7): not asked: not free floor with room to stand |
| H20 Confessional, quest | Lamplighter at 3 m | 30 degrees, at (56.6, 30.7): 525 (2002) by 30.7, yes | -30 degrees, at (56.6, 33.7): not asked: not free floor with room to stand |
| H20 Confessional, quest | Listener at 3 m | 30 degrees, at (56.6, 30.7): 195 (451) by 42.6, yes | -30 degrees, at (56.6, 33.7): not asked: not free floor with room to stand |
| H22 Office locker, desktop | Statue at 6 m | -40 degrees, at (17.34, 34.9): 0 (50) by 0, NO | 40 degrees, at (25.06, 34.9): not asked: not free floor with room to stand |
| H22 Office locker, desktop | Lamplighter at 6 m | -40 degrees, at (17.34, 34.9): 473 (837) by 36.3, yes | 40 degrees, at (25.06, 34.9): not asked: not free floor with room to stand |
| H22 Office locker, desktop | Listener at 6 m | -40 degrees, at (17.34, 34.9): 2 (37) by 13.7, NO | 40 degrees, at (25.06, 34.9): not asked: not free floor with room to stand |
| H22 Office locker, quest | Statue at 6 m | -40 degrees, at (17.34, 34.9): 9 (55) by 12.8, NO | 40 degrees, at (25.06, 34.9): not asked: not free floor with room to stand |
| H22 Office locker, quest | Lamplighter at 6 m | -40 degrees, at (17.34, 34.9): 491 (862) by 43.6, yes | 40 degrees, at (25.06, 34.9): not asked: not free floor with room to stand |
| H22 Office locker, quest | Listener at 6 m | -40 degrees, at (17.34, 34.9): 2 (47) by 17.7, NO | 40 degrees, at (25.06, 34.9): not asked: not free floor with room to stand |
| H23 Middle stall, desktop | Statue at 3 m | 25 degrees, at (37.77, 36.38): 24 (1054) by 18.2, yes | -25 degrees, at (35.23, 36.38): 406 (1275) by 23.1, yes |
| H23 Middle stall, desktop | Lamplighter at 3 m | 25 degrees, at (37.77, 36.38): 137 (679) by 53.2, yes | -25 degrees, at (35.23, 36.38): 255 (589) by 33.5, yes |
| H23 Middle stall, desktop | Listener at 3 m | 25 degrees, at (37.77, 36.38): 158 (481) by 37.1, yes | -25 degrees, at (35.23, 36.38): 261 (487) by 26.6, yes |
| H23 Middle stall, quest | Statue at 3 m | 25 degrees, at (37.77, 36.38): 32 (1173) by 20.5, yes | -25 degrees, at (35.23, 36.38): 444 (1313) by 26.6, yes |
| H23 Middle stall, quest | Lamplighter at 3 m | 25 degrees, at (37.77, 36.38): 158 (683) by 47.8, yes | -25 degrees, at (35.23, 36.38): 310 (603) by 32.3, yes |
| H23 Middle stall, quest | Listener at 3 m | 25 degrees, at (37.77, 36.38): 182 (487) by 39.5, yes | -25 degrees, at (35.23, 36.38): 296 (494) by 28.6, yes |

Cells where the two sides give a different answer:

- H17 Upright sarcophagus, desktop, Statue at 3 m: at 40 degrees 0 (1318) by 0, NO; at -40 degrees 973 (2004) by 32.7, yes
- H17 Upright sarcophagus, quest, Statue at 3 m: at 40 degrees 0 (1812) by 0, NO; at -40 degrees 1527 (2139) by 33.1, yes

H17 Upright sarcophagus at 3 m: the tool now asks the other side itself (the rows above, on d235f27). Before the change its other side, minus 40 degrees at (44.87, 27), was taken by hand at the cell's instant (the section on the hand-play checker's place, below), with the same figures for the Statue: desktop at plus 40 0 (1318) by 0, NO, at minus 40 973 (2004) by 32.7, yes; quest at plus 40 0 (1812) by 0, NO, at minus 40 1527 (2139) by 33.1, yes. By the ruling the cell keeps plus 40.

Not asked yet (spot, how far, degrees off, the build of the row): H3 at 3 m, -40 degrees, a7436de; H9 at 6 m, -5 degrees, 0f85955.

## Where the two settings give a different answer

- H11 Sentry box, Statue at 6 m: desktop 24 (238) by 15.8, NO; Quest setting 14 (246) by 18.1, yes

## Places the tool chose by the rules' sight

Its first rule, a clear line over free floor from the way in, gave no place for these cells; its second rule, a clear line by the rules' sight, gives the place that was given by hand before. The rows by hand are kept in `rowsByHandNowPlacedByTheTool`.

- H3 Wardrobe, the 3 m cells: (15, 5.67), -40 degrees off the view's middle. desktop Statue: by hand 0 (671) by 0, NO on dd7fb4c; by the tool 0 (671) by 0, NO on 4d33d90; desktop Lamplighter: by hand 703 (2922) by 33.1, yes on dd7fb4c; by the tool 703 (2922) by 33.1, yes on 4d33d90; desktop Listener: by hand 191 (598) by 34, yes on dd7fb4c; by the tool 191 (598) by 34, yes on 4d33d90; quest Statue: by hand 0 (1168) by 0, NO on dd7fb4c; by the tool 0 (1168) by 0, NO on 4d33d90; quest Lamplighter: by hand 1454 (3537) by 25.5, yes on dd7fb4c; by the tool 1454 (3537) by 25.5, yes on 4d33d90; quest Listener: by hand 329 (621) by 32.1, yes on dd7fb4c; by the tool 329 (621) by 32.1, yes on 4d33d90.
- H17 Upright sarcophagus, the 6 m cells: (44.75, 23.66), -20 degrees off the view's middle. desktop Statue: by hand 39 (306) by 21.7, yes on c1d46ec; by the tool 39 (305) by 21.7, yes on 4d33d90; desktop Lamplighter: by hand 1148 (2282) by 32.6, yes on c1d46ec; by the tool 1148 (2280) by 32.6, yes on 4d33d90; desktop Listener: by hand 24 (85) by 27.4, yes on c1d46ec; by the tool 24 (85) by 27.5, yes on 4d33d90; quest Statue: by hand 57 (314) by 21.7, yes on c1d46ec; by the tool 57 (314) by 21.7, yes on 4d33d90; quest Lamplighter: by hand 1224 (2346) by 33.3, yes on c1d46ec; by the tool 1224 (2346) by 33.3, yes on 4d33d90; quest Listener: by hand 29 (89) by 27.8, yes on c1d46ec; by the tool 29 (89) by 27.8, yes on 4d33d90.

## Places given by hand

- H2 Under the delivery van, the 3 m cells: (6.8, 4.95), 3 m from the spot, 0 degrees off the view's middle; free floor: yes. Why: the tool's own place is off the view through the slot; this is the hand-play checker's place, 3 m east. The tool's own place: (6.26, 6.67), 35 degrees off.
- H2 Under the delivery van, the 6 m cells: (9.8, 4.95), 6 m from the spot, 0 degrees off the view's middle; free floor: yes. Why: the tool's own place is off the view through the slot; this is the hand-play checker's place, 6 m east. The tool's own place: (9.6, 6.5), 15 degrees off.
- H3 Wardrobe, the 6 m cells: (18.8, 7.6), 6.1 m from the spot, 0 degrees off the view's middle; free floor: yes. Why: no free place 6 m off has a clear line by the rules' sight; this place is straight ahead, 6.1 m off, behind two sheeted figures. The tool's own place: none: no free place with a clear line from the way in within 40 degrees of the view, over free floor or by the rules' sight.
- H16 Inside the wolf diorama, the 3 m cells: (37.84, 16.9), 3 m from the spot, 0 degrees off the view's middle; free floor: yes. Why: no free place 3 m off has a clear line from the way in: the view is through the diorama's front; this place is straight ahead along the view. The tool's own place: none: no free place with a clear line from the way in within 40 degrees of the view, over free floor or by the rules' sight.
- H20 Confessional, the 6 m cells: (53.2, 32.2), 6 m from the spot, 0 degrees off the view's middle; free floor: yes. Why: no free place 6 m off has a clear line by the rules' sight: something 0.2 m thick stands between; this place is straight ahead. The tool's own place: none: no free place with a clear line from the way in within 40 degrees of the view, over free floor or by the rules' sight.
- H23 Middle stall, the 6 m cells: (36.5, 33.1), 6 m from the spot, 0 degrees off the view's middle; free floor: yes. Why: 6 m straight ahead is beyond the stall's wall, in the Lobby; taken to show that nothing of it is in the picture. The tool's own place: none: no free place with a clear line from the way in within 40 degrees of the view, over free floor or by the rules' sight.

## H15, H16 and H21 before and after rooms-b-25

Before: the whole runs on c1d46ec; for H16 at 3 m, where the whole run found no place, the place of the after row by hand, on b094f0d with the four files of the Great Hall as they are in c1d46ec (data/rooms/hall.json, public/rooms/hall.glb, hall_air.exr, hall_light.exr). After: on b094f0d.

The night was not held at the same step before and after, but for H16 at 3 m (step 40 both times): the whole runs came to H15, H16 and H21 at seed 1 step 440, seed 1 step 480 and seed 2 step 240, the runs after at seed 2, steps 40, 80 and 120. What moves with the instant (the Lamplighter's flame, the Listener's body) differs for that alone; the Statue's cells and the room do not.

| spot, setting | | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- |
| H15 Hollow tree trunk, desktop | before | 30 (858) by 42.2, yes | 179 (2077) by 33.5, yes | 143 (401) by 35.2, yes | 16 (204) by 35.2, yes | 1510 (3641) by 28.4, yes | 26 (81) by 39.1, yes |
| | after | 30 (855) by 42.4, yes | 477 (2474) by 25.5, yes | 114 (419) by 36.1, yes | 17 (206) by 33.9, yes | 1789 (3409) by 29.4, yes | 23 (96) by 34.4, yes |
| H15 Hollow tree trunk, quest | before | 31 (899) by 45.9, yes | 469 (2344) by 21.6, yes | 172 (414) by 34.2, yes | 18 (221) by 35.9, yes | 1685 (4332) by 29.4, yes | 30 (86) by 38.3, yes |
| | after | 31 (900) by 45.8, yes | 779 (2630) by 22.8, yes | 131 (424) by 36.1, yes | 18 (223) by 35.8, yes | 1910 (3702) by 31.4, yes | 25 (99) by 35.4, yes |
| H16 Inside the wolf diorama, desktop | before | 502 (937) by 19.1, yes (by hand) | 226 (1155) by 34.5, yes (by hand) | 131 (412) by 34.8, yes (by hand) | 0 (0) by 0, not in the picture | 476 (1283) by 23.7, yes | 0 (11) by 0, NO |
| | after | 498 (933) by 19.1, yes (by hand) | 225 (1156) by 34.7, yes (by hand) | 132 (415) by 34.7, yes (by hand) | 0 (0) by 0, not in the picture | 405 (1560) by 20.8, yes | 0 (12) by 0, NO |
| H16 Inside the wolf diorama, quest | before | 420 (939) by 17.2, yes (by hand) | 260 (1154) by 32.5, yes (by hand) | 172 (417) by 32.2, yes (by hand) | 0 (0) by 0, not in the picture | 532 (1502) by 25.7, yes | 0 (11) by 0, NO |
| | after | 417 (940) by 17.2, yes (by hand) | 261 (1152) by 32.5, yes (by hand) | 172 (417) by 32.3, yes (by hand) | 0 (0) by 0, not in the picture | 472 (1810) by 22.5, yes | 0 (13) by 0, NO |
| H21 Cloakroom rail, desktop | before | 24 (742) by 24.3, yes | 192 (881) by 37, yes | 140 (390) by 40.6, yes | 8 (215) by 22.3, NO | 1124 (2600) by 31.7, yes | 16 (89) by 41.2, yes |
| | after | 25 (752) by 23.6, yes | 235 (990) by 33.8, yes | 116 (394) by 43.1, yes | 8 (214) by 22.7, NO | 1210 (2711) by 30.5, yes | 16 (98) by 40.3, yes |
| H21 Cloakroom rail, quest | before | 27 (865) by 25, yes | 233 (877) by 33.6, yes | 213 (412) by 33.6, yes | 9 (232) by 23.8, NO | 1240 (2883) by 33.2, yes | 18 (90) by 40.9, yes |
| | after | 27 (865) by 25, yes | 249 (984) by 33.7, yes | 205 (410) by 32.2, yes | 9 (232) by 23.8, NO | 1351 (2946) by 31.9, yes | 19 (99) by 38.4, yes |

## The eight spots of the five changed rooms, before and after rooms-c-19 and rooms-b-26

Before: H1, H2, H3, H4, H7, H19 and H20 on c1d46ec, H21 on b094f0d. After: on dd7fb4c. The places are the same before and after: the tool's own where it had one, the same place by hand where it was by hand.

Each cell: squares that count (squares that differ at all) by their mean difference, then the answer. The column "the night held at" gives the seed and the rules step. Where both are the same before and after, the two rows are the same instant of the same night, with the player led through the same spots before it, and what differs is the room. Where they are not, what moves with the instant (the Lamplighter's flame, the Listener's body) differs for that as well, and the two cannot be told apart from these rows; the Statue's cells do not move with the instant.

| spot, setting | | the night held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H1 Crate with a loose side, desktop | before | seed 2, step 40 | 28 (757) by 34.7, yes | 758 (1958) by 31.8, yes | 132 (402) by 35.8, yes | 4 (206) by 19, NO | 1330 (2470) by 31.9, yes | 24 (95) by 34, yes |
| | after | seed 2, step 40 | 152 (985) by 21.3, yes | 671 (1940) by 32.5, yes | 136 (388) by 26.4, yes | 4 (209) by 18.9, NO | 1277 (2587) by 29.2, yes | 24 (95) by 34, yes |
| H1 Crate with a loose side, quest | before | seed 2, step 40 | 31 (873) by 36.7, yes | 816 (2005) by 34.3, yes | 213 (411) by 29.4, yes | 5 (220) by 19.9, NO | 1446 (2810) by 34, yes | 33 (97) by 30.6, yes |
| | after | seed 2, step 40 | 162 (1031) by 24.2, yes | 726 (1930) by 34.9, yes | 158 (396) by 26.7, yes | 5 (223) by 19.9, NO | 1369 (2848) by 30.4, yes | 33 (96) by 30.6, yes |
| H2 Under the delivery van, desktop | before | seed 1, step 40 | 6 (18) by 13.3, NO (by hand) | 7827 (15806) by 28.5, yes (by hand) | 133 (207) by 15.6, NO (by hand) | 2 (6) by 13.2, NO (by hand) | 515 (2355) by 27.4, yes (by hand) | 33 (75) by 16.3, yes (by hand) |
| | after | seed 1, step 40 | 12 (57) by 18.3, yes (by hand) | 8071 (10525) by 29.5, yes (by hand) | 68 (195) by 16.7, yes (by hand) | 4 (10) by 17.6, NO (by hand) | 512 (2472) by 27.2, yes (by hand) | 30 (65) by 16.7, yes (by hand) |
| H2 Under the delivery van, quest | before | seed 1, step 40 | 6 (38) by 16, NO (by hand) | 11433 (15911) by 27.2, yes (by hand) | 142 (210) by 17, yes (by hand) | 2 (6) by 15.9, NO (by hand) | 567 (3406) by 28, yes (by hand) | 41 (77) by 18.1, yes (by hand) |
| | after | seed 1, step 40 | 18 (58) by 18.9, yes (by hand) | 9349 (10635) by 32.3, yes (by hand) | 77 (198) by 18.2, yes (by hand) | 6 (10) by 18.1, NO (by hand) | 561 (3954) by 27.7, yes (by hand) | 37 (67) by 18.4, yes (by hand) |
| H3 Wardrobe, desktop | before | seed 1, step 40 | 0 (671) by 0, NO (by hand) | 706 (2865) by 33, yes (by hand) | 191 (599) by 34, yes (by hand) | 0 (0) by 0, not in the picture (by hand) | 224 (1373) by 20.1, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| | after | seed 1, step 40 | 0 (671) by 0, NO (by hand) | 703 (2922) by 33.1, yes (by hand) | 191 (598) by 34, yes (by hand) | 0 (0) by 0, not in the picture (by hand) | 227 (1431) by 20, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H3 Wardrobe, quest | before | seed 1, step 40 | 0 (1167) by 0, NO (by hand) | 1457 (3705) by 25.5, yes (by hand) | 329 (620) by 32, yes (by hand) | 0 (0) by 0, not in the picture (by hand) | 336 (1951) by 20.4, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| | after | seed 1, step 40 | 0 (1168) by 0, NO (by hand) | 1454 (3537) by 25.5, yes (by hand) | 329 (621) by 32.1, yes (by hand) | 0 (0) by 0, not in the picture (by hand) | 329 (1794) by 20.5, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H4 Among the sheeted figures, desktop | before | seed 2, step 80 | 12 (384) by 25.4, yes | 187 (866) by 32.9, yes | 167 (379) by 32.9, yes | 4 (225) by 22.2, NO | 1022 (2473) by 29.4, yes | 14 (91) by 39.1, yes |
| | after | seed 2, step 80 | 18 (509) by 21.4, yes | 137 (884) by 37.9, yes | 144 (324) by 34.4, yes | 4 (226) by 22.2, NO | 1031 (2517) by 28.9, yes | 14 (90) by 39, yes |
| H4 Among the sheeted figures, quest | before | seed 2, step 80 | 15 (436) by 26, yes | 263 (846) by 27.7, yes | 234 (392) by 30, yes | 5 (262) by 22.8, NO | 1203 (2847) by 30.3, yes | 25 (94) by 29.4, yes |
| | after | seed 2, step 80 | 52 (546) by 17.6, yes | 185 (831) by 31.2, yes | 168 (330) by 34.3, yes | 5 (262) by 22.8, NO | 1174 (2791) by 29.7, yes | 25 (94) by 29.4, yes |
| H7 Gap between the boilers, desktop | before | seed 1, step 200 | 32 (845) by 19.6, yes | 474 (1739) by 26.1, yes | 120 (372) by 36.2, yes | 12 (229) by 16.6, yes | 949 (1464) by 30.6, yes | 16 (77) by 33.4, yes |
| | after | seed 1, step 200 | 285 (940) by 35.2, yes | 494 (1707) by 25, yes | 113 (354) by 37.3, yes | 156 (288) by 44.8, yes | 941 (1392) by 30.5, yes | 22 (70) by 24.9, yes |
| H7 Gap between the boilers, quest | before | seed 1, step 200 | 47 (914) by 19.8, yes | 545 (1932) by 26.3, yes | 178 (388) by 30.9, yes | 18 (242) by 17.3, yes | 1006 (1467) by 32.9, yes | 17 (79) by 34.6, yes |
| | after | seed 1, step 200 | 324 (970) by 34.3, yes | 576 (1919) by 25.5, yes | 169 (373) by 31.5, yes | 175 (276) by 44.2, yes | 1001 (1400) by 32.8, yes | 25 (71) by 25.6, yes |
| H19 Curtained drawings alcove, desktop | before | seed 3, step 40 | 24 (749) by 25.3, yes | 233 (1102) by 37.5, yes | 132 (410) by 40.6, yes | 7 (197) by 23.5, NO | 1411 (2882) by 34.5, yes | 14 (94) by 45.8, yes |
| | after | seed 3, step 40 | 24 (749) by 25.3, yes | 233 (1104) by 37.5, yes | 132 (410) by 40.6, yes | 7 (197) by 23.5, NO | 1426 (2896) by 34.4, yes | 14 (94) by 45.8, yes |
| H19 Curtained drawings alcove, quest | before | seed 3, step 40 | 25 (859) by 28, yes | 250 (1092) by 36.8, yes | 186 (429) by 35.4, yes | 8 (221) by 24.6, NO | 1570 (3072) by 36, yes | 26 (97) by 32.6, yes |
| | after | seed 3, step 40 | 25 (859) by 28, yes | 250 (1092) by 36.8, yes | 186 (429) by 35.4, yes | 8 (221) by 24.6, NO | 1605 (3085) by 35.6, yes | 26 (97) by 32.6, yes |
| H20 Confessional, desktop | before | seed 1, step 40; seed 1, step 560 | 23 (1150) by 14.6, NO | 719 (2668) by 27.1, yes | 167 (453) by 42.1, yes | 0 (0) by 0, not in the picture (by hand) | 459 (1763) by 16.6, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| | after | seed 1, step 40 | 22 (1150) by 14.6, NO | 500 (1957) by 29.6, yes | 186 (512) by 39, yes | 0 (0) by 0, not in the picture (by hand) | 458 (1741) by 16.5, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H20 Confessional, quest | before | seed 1, step 40; seed 1, step 560 | 36 (1344) by 16.8, yes | 853 (2871) by 26.9, yes | 192 (505) by 45.1, yes | 0 (0) by 0, not in the picture (by hand) | 659 (2316) by 18, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| | after | seed 1, step 40 | 36 (1344) by 16.8, yes | 550 (2056) by 30.5, yes | 239 (538) by 39.6, yes | 0 (0) by 0, not in the picture (by hand) | 659 (2294) by 17.9, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H21 Cloakroom rail, desktop | before | seed 2, step 120 | 25 (752) by 23.6, yes | 235 (990) by 33.8, yes | 116 (394) by 43.1, yes | 8 (214) by 22.7, NO | 1210 (2711) by 30.5, yes | 16 (98) by 40.3, yes |
| | after | seed 2, step 120 | 25 (752) by 23.6, yes | 235 (990) by 33.8, yes | 116 (394) by 43.1, yes | 8 (214) by 22.7, NO | 1210 (2709) by 30.5, yes | 16 (98) by 40.3, yes |
| H21 Cloakroom rail, quest | before | seed 2, step 120 | 27 (865) by 25, yes | 249 (984) by 33.7, yes | 205 (410) by 32.2, yes | 9 (232) by 23.8, NO | 1351 (2946) by 31.9, yes | 19 (99) by 38.4, yes |
| | after | seed 2, step 120 | 27 (865) by 25, yes | 249 (984) by 33.7, yes | 205 (410) by 32.2, yes | 9 (232) by 23.8, NO | 1351 (2943) by 31.9, yes | 19 (99) by 38.4, yes |

Cells whose answer changes:

- H2 Under the delivery van, desktop, Statue at 3 m: before 6 (18) by 13.3, NO; after 12 (57) by 18.3, yes
- H2 Under the delivery van, desktop, Listener at 3 m: before 133 (207) by 15.6, NO; after 68 (195) by 16.7, yes
- H2 Under the delivery van, quest, Statue at 3 m: before 6 (38) by 16, NO; after 18 (58) by 18.9, yes

Cells that are not the same instant before and after: H20 at 3 m.

## H3 and H17, before and after rooms-c-21, rooms-b-28 and the fold of them

Before: H3 at 3 m and H17 at 6 m as the tool placed them on 4d33d90; H3 at 6 m by hand on dd7fb4c; H17 at 3 m on c1d46ec. Between: on 042cec7, which has the changed files of the two rooms but not the fold of them into data/rooms.json. After: on a7436de, which has the fold; H17 at 3 m on 8492ef8. The same places, the same seed and step in each column.

| spot, setting | | the night held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H3 Wardrobe, desktop | before | seed 1, step 40 | 0 (671) by 0, NO (by the rules' sight) | 703 (2922) by 33.1, yes (by the rules' sight) | 191 (598) by 34, yes (by the rules' sight) | 0 (0) by 0, not in the picture (by hand) | 227 (1431) by 20, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| | between | seed 1, step 40 | 0 (671) by 0, NO (by the rules' sight) | 706 (2927) by 33, yes (by the rules' sight) | 191 (599) by 34, yes (by the rules' sight) | 0 (0) by 0, not in the picture (by hand) | 227 (1425) by 20, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| | after | seed 1, step 40 | 0 (671) by 0, NO (by the rules' sight) | 706 (2927) by 33, yes (by the rules' sight) | 191 (599) by 34, yes (by the rules' sight) | 0 (0) by 0, not in the picture (by hand) | 227 (1425) by 20, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H3 Wardrobe, quest | before | seed 1, step 40 | 0 (1168) by 0, NO (by the rules' sight) | 1454 (3537) by 25.5, yes (by the rules' sight) | 329 (621) by 32.1, yes (by the rules' sight) | 0 (0) by 0, not in the picture (by hand) | 329 (1794) by 20.5, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| | between | seed 1, step 40 | 0 (1166) by 0, NO (by the rules' sight) | 1456 (3541) by 25.5, yes (by the rules' sight) | 328 (620) by 32.1, yes (by the rules' sight) | 0 (0) by 0, not in the picture (by hand) | 328 (1776) by 20.5, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| | after | seed 1, step 40 | 0 (1166) by 0, NO (by the rules' sight) | 1456 (3541) by 25.5, yes (by the rules' sight) | 328 (620) by 32.1, yes (by the rules' sight) | 0 (0) by 0, not in the picture (by hand) | 328 (1776) by 20.5, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H17 Upright sarcophagus, desktop | before | seed 1, step 40; seed 1, step 520 | 0 (1318) by 0, NO | 188 (1952) by 64.2, yes | 296 (611) by 25, yes | 39 (305) by 21.7, yes (by the rules' sight) | 1148 (2280) by 32.6, yes (by the rules' sight) | 24 (85) by 27.5, yes (by the rules' sight) |
| | between | seed 1, step 40 | not taken again | not taken again | not taken again | 38 (309) by 21.9, yes (by the rules' sight) | 1147 (2283) by 32.6, yes (by the rules' sight) | 24 (86) by 27.5, yes (by the rules' sight) |
| | after | seed 1, step 40; seed 1, step 520 | 0 (1318) by 0, NO | 188 (1952) by 64.2, yes | 296 (610) by 25, yes | 38 (306) by 21.8, yes (by the rules' sight) | 1147 (2283) by 32.6, yes (by the rules' sight) | 24 (86) by 27.5, yes (by the rules' sight) |
| H17 Upright sarcophagus, quest | before | seed 1, step 40; seed 1, step 520 | 0 (1812) by 0, NO | 333 (1970) by 45.3, yes | 351 (639) by 31.3, yes | 57 (314) by 21.7, yes (by the rules' sight) | 1224 (2346) by 33.3, yes (by the rules' sight) | 29 (89) by 27.8, yes (by the rules' sight) |
| | between | seed 1, step 40 | not taken again | not taken again | not taken again | 54 (314) by 22.1, yes (by the rules' sight) | 1221 (2348) by 33.4, yes (by the rules' sight) | 26 (89) by 29.6, yes (by the rules' sight) |
| | after | seed 1, step 40; seed 1, step 520 | 0 (1812) by 0, NO | 333 (1970) by 45.3, yes | 351 (640) by 31.3, yes | 54 (314) by 22.1, yes (by the rules' sight) | 1221 (2348) by 33.4, yes (by the rules' sight) | 26 (89) by 29.6, yes (by the rules' sight) |

Cells whose answer changes:

None.

Cells that are not the same instant before and after: none. Cells whose place is not the same: none.

H17 at 3 m on a7436de, at another instant than the table's cell (the run of H17 alone: seed 1, step 40; the table's: seed 1, step 520), at (48.73, 27), 40 degrees off: desktop Statue 0 (1339) by 0, NO; desktop Lamplighter 220 (1805) by 42.9, yes; desktop Listener 192 (655) by 27.2, yes; quest Statue 0 (1812) by 0, NO; quest Lamplighter 355 (1742) by 34, yes; quest Listener 278 (681) by 30.5, yes. Beside the table, not in it.

## H2, before and after the third night light of the Loading dock (rooms-b-29)

Before: on dd7fb4c. Between: on a5a9fa5, which has the light in the dock's own files but not the fold of the dock into data/rooms.json. After: on 8492ef8, which has the fold. The same places, the same seed and step. The cells of the table are the places by hand (3 m at (6.8, 4.95), 6 m at (9.8, 4.95): the hand-play checker's places, east of the van along the slot); the tool's own places (off the view through the slot) are given under them.

| setting | | the night held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| desktop, by hand | before | seed 1, step 40 | 12 (57) by 18.3, yes (by hand) | 8071 (10525) by 29.5, yes (by hand) | 68 (195) by 16.7, yes (by hand) | 4 (10) by 17.6, NO (by hand) | 512 (2472) by 27.2, yes (by hand) | 30 (65) by 16.7, yes (by hand) |
| | between | seed 1, step 40 | 22 (65) by 17.8, yes (by hand) | 8096 (10519) by 29.3, yes (by hand) | 53 (182) by 17.8, yes (by hand) | 4 (10) by 18.6, NO (by hand) | 512 (2521) by 26.5, yes (by hand) | 30 (69) by 16.7, yes (by hand) |
| | after | seed 1, step 40 | 22 (65) by 17.8, yes (by hand) | 8096 (10519) by 29.3, yes (by hand) | 53 (182) by 17.8, yes (by hand) | 4 (10) by 18.6, NO (by hand) | 512 (2521) by 26.5, yes (by hand) | 30 (69) by 16.7, yes (by hand) |
| desktop, the tool's own place | before | seed 1, step 40 | 0 (30) by 0, NO | 6117 (9298) by 31.4, yes | 1 (203) by 12.2, NO | 0 (22) by 0, NO | 389 (2760) by 25.2, yes | 10 (40) by 13, NO |
| | between | seed 1, step 40 | 23 (54) by 19.8, yes | 6095 (9290) by 30.7, yes | 16 (230) by 13.4, NO | 1 (22) by 13.3, NO | 388 (2854) by 24.4, yes | 8 (40) by 13.1, NO |
| | after | seed 1, step 40 | 23 (54) by 19.8, yes | 6095 (9290) by 30.7, yes | 16 (230) by 13.4, NO | 1 (22) by 13.3, NO | 388 (2854) by 24.4, yes | 8 (40) by 13.1, NO |
| quest, by hand | before | seed 1, step 40 | 18 (58) by 18.9, yes (by hand) | 9349 (10635) by 32.3, yes (by hand) | 77 (198) by 18.2, yes (by hand) | 6 (10) by 18.1, NO (by hand) | 561 (3954) by 27.7, yes (by hand) | 37 (67) by 18.4, yes (by hand) |
| | between | seed 1, step 40 | 29 (63) by 19.1, yes (by hand) | 9271 (10618) by 32, yes (by hand) | 58 (184) by 19.7, yes (by hand) | 6 (10) by 18.9, NO (by hand) | 561 (3750) by 27, yes (by hand) | 37 (71) by 18.4, yes (by hand) |
| | after | seed 1, step 40 | 29 (63) by 19.1, yes (by hand) | 9271 (10618) by 32, yes (by hand) | 58 (184) by 19.7, yes (by hand) | 6 (10) by 18.9, NO (by hand) | 561 (3750) by 27, yes (by hand) | 37 (71) by 18.4, yes (by hand) |
| quest, the tool's own place | before | seed 1, step 40 | 10 (56) by 15.2, NO | 7115 (9638) by 34.8, yes | 130 (219) by 15.2, NO | 1 (22) by 13.4, NO | 447 (4099) by 25.3, yes | 14 (41) by 14.2, NO |
| | between | seed 1, step 40 | 30 (64) by 24.3, yes | 7090 (9627) by 33.4, yes | 130 (236) by 15.1, NO | 1 (22) by 16.6, NO | 438 (4105) by 24.7, yes | 12 (41) by 14, NO |
| | after | seed 1, step 40 | 30 (64) by 24.3, yes | 7090 (9627) by 33.4, yes | 130 (236) by 15.1, NO | 1 (22) by 16.6, NO | 438 (4105) by 24.7, yes | 12 (41) by 14, NO |

Cells whose answer changes:

- H2 Under the delivery van, desktop, Statue at 3 m, the tool's own place: before 0 (30) by 0, NO; after 23 (54) by 19.8, yes
- H2 Under the delivery van, quest, Statue at 3 m, the tool's own place: before 10 (56) by 15.2, NO; after 30 (64) by 24.3, yes

Cells that are not the same instant before and after: none. Cells whose place is not the same: none.

Between and after (the fold alone): of 24 figures laid beside each other, 24 are the same to the last figure.

## H13, before and after the lamp inside the sheeted scaffold (R276, play-38)

Before: on 606cd11. After: on 8492ef8. The same seed and step (the player led through the same spots before it), the tool's own places.

| spot, setting | | the night held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H13 Sheeted scaffold, desktop | before | seed 1, step 400 | 60 (243) by 21.2, yes | 1374 (2398) by 32.7, yes | 43 (90) by 28, yes | 0 (1) by 0, NO | 128 (201) by 39.7, yes | 5 (22) by 19.4, NO |
| | after | seed 1, step 400 | 139 (481) by 20.7, yes | 1611 (2925) by 31.1, yes | 103 (189) by 32.4, yes | 14 (78) by 21.9, yes | 263 (404) by 39.3, yes | 25 (53) by 26.5, yes |
| H13 Sheeted scaffold, quest | before | seed 1, step 400 | 33 (211) by 28.6, yes | 1681 (2909) by 34.5, yes | 44 (95) by 31.1, yes | 0 (4) by 0, NO | 125 (226) by 44, yes | 5 (24) by 20.3, NO |
| | after | seed 1, step 400 | 75 (423) by 27.4, yes | 1817 (3180) by 32.9, yes | 106 (205) by 35.5, yes | 16 (52) by 21.5, yes | 270 (432) by 42.8, yes | 27 (54) by 28.8, yes |

Cells whose answer changes:

- H13 Sheeted scaffold, desktop, Statue at 6 m: before 0 (1) by 0, NO; after 14 (78) by 21.9, yes
- H13 Sheeted scaffold, desktop, Listener at 6 m: before 5 (22) by 19.4, NO; after 25 (53) by 26.5, yes
- H13 Sheeted scaffold, quest, Statue at 6 m: before 0 (4) by 0, NO; after 16 (52) by 21.5, yes
- H13 Sheeted scaffold, quest, Listener at 6 m: before 5 (24) by 20.3, NO; after 27 (54) by 28.8, yes

Cells that are not the same instant before and after: none. Cells whose place is not the same: none.

H17 at 3 m on 042cec7, at another instant than the table's cell (the run of H17 alone: seed 1, step 40; the table's: seed 1, step 520), at (48.73, 27), 40 degrees off: desktop Statue 0 (1351) by 0, NO; desktop Lamplighter 220 (1805) by 42.9, yes; desktop Listener 192 (655) by 27.2, yes; quest Statue 0 (1812) by 0, NO; quest Lamplighter 355 (1742) by 34, yes; quest Listener 278 (681) by 30.5, yes. Beside the table, not in it.

## The five spots of the three changed rooms, before and after rooms-c-20, rooms-b-27 and play-36

Before: on c1d46ec. After: on 606cd11. The places are the tool's own, before and after; where the tool's place moved with the map, the cell says so below.

Each cell reads as above. Where seed and step are the same before and after, the two rows are the same instant of the same night, with the player led through the same spots before it, and what differs is the room.

| spot, setting | | the night held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H5 Spray booth, desktop | before | seed 1, step 120 | 151 (986) by 21.4, yes | 461 (1855) by 25.4, yes | 119 (369) by 31.2, yes | 7 (200) by 23.4, NO | 1199 (2830) by 27.5, yes | 23 (92) by 32.8, yes |
| | after | seed 1, step 120 | 151 (986) by 21.4, yes | 461 (1854) by 25.4, yes | 119 (369) by 31.2, yes | 7 (200) by 23.4, NO | 1199 (2830) by 27.5, yes | 23 (92) by 32.8, yes |
| H5 Spray booth, quest | before | seed 1, step 120 | 163 (1025) by 24.4, yes | 595 (1946) by 25.1, yes | 148 (380) by 29.9, yes | 7 (221) by 26.4, NO | 1306 (3065) by 28.5, yes | 40 (94) by 26, yes |
| | after | seed 1, step 120 | 163 (1025) by 24.4, yes | 595 (1945) by 25.1, yes | 148 (380) by 29.9, yes | 7 (221) by 26.4, NO | 1304 (3062) by 28.5, yes | 40 (94) by 26, yes |
| H11 Sentry box, desktop | before | seed 1, step 360 | 150 (819) by 17.6, yes | 799 (1533) by 27.2, yes | 390 (459) by 31.3, yes | 23 (237) by 16, yes | 1125 (1811) by 32.8, yes | 73 (118) by 24.2, yes |
| | after | seed 1, step 360 | 150 (819) by 17.6, yes | 799 (1533) by 27.2, yes | 390 (459) by 31.3, yes | 23 (237) by 16, yes | 1125 (1811) by 32.8, yes | 73 (118) by 24.2, yes |
| H11 Sentry box, quest | before | seed 1, step 360 | 162 (937) by 20.2, yes | 861 (1696) by 28.6, yes | 403 (477) by 34.9, yes | 14 (246) by 18.1, yes | 1225 (2044) by 36, yes | 81 (120) by 27.4, yes |
| | after | seed 1, step 360 | 162 (937) by 20.2, yes | 861 (1696) by 28.6, yes | 403 (477) by 34.9, yes | 14 (246) by 18.1, yes | 1225 (2044) by 36, yes | 81 (120) by 27.4, yes |
| H12 Campaign tent, desktop | before | seed 2, step 120 | 141 (936) by 18.6, yes | 197 (1005) by 35.7, yes | 75 (323) by 42.9, yes | 18 (163) by 19.8, yes | 1379 (3182) by 24.5, yes | 17 (82) by 42, yes |
| | after | seed 2, step 120 | 140 (934) by 18.6, yes | 196 (1003) by 35.9, yes | 77 (324) by 42.3, yes | 18 (163) by 19.8, yes | 1375 (3183) by 24.5, yes | 17 (82) by 42, yes |
| H12 Campaign tent, quest | before | seed 2, step 120 | 164 (960) by 20.8, yes | 218 (976) by 34.1, yes | 84 (351) by 42.4, yes | 23 (177) by 20.7, yes | 1558 (3554) by 25.2, yes | 25 (85) by 35.4, yes |
| | after | seed 2, step 120 | 163 (960) by 20.8, yes | 218 (979) by 34.1, yes | 89 (343) by 40.9, yes | 23 (177) by 20.7, yes | 1559 (3555) by 25.2, yes | 25 (86) by 35.4, yes |
| H13 Sheeted scaffold, desktop | before | seed 1, step 400 | 60 (243) by 21.2, yes | 1374 (2398) by 32.7, yes | 43 (90) by 28, yes | 0 (1) by 0, NO | 128 (201) by 39.7, yes | 5 (22) by 19.4, NO |
| | after | seed 1, step 400 | 60 (243) by 21.2, yes | 1374 (2398) by 32.7, yes | 43 (90) by 28, yes | 0 (1) by 0, NO | 128 (201) by 39.7, yes | 5 (22) by 19.4, NO |
| H13 Sheeted scaffold, quest | before | seed 1, step 400 | 33 (214) by 28.6, yes | 1681 (2909) by 34.5, yes | 44 (95) by 31.1, yes | 0 (4) by 0, NO | 125 (226) by 44, yes | 5 (24) by 20.3, NO |
| | after | seed 1, step 400 | 33 (211) by 28.6, yes | 1681 (2909) by 34.5, yes | 44 (95) by 31.1, yes | 0 (4) by 0, NO | 125 (226) by 44, yes | 5 (24) by 20.3, NO |
| H14 The crate the bronze came in, desktop | before | seed 2, step 160 | 40 (277) by 20.8, yes | 97 (436) by 48, yes | 66 (172) by 35.4, yes | 0 (69) by 0, NO | 204 (533) by 36, yes | 18 (98) by 38.6, yes |
| | after | seed 2, step 160 | 132 (635) by 17.8, yes | 180 (660) by 38.5, yes | 156 (389) by 38.8, yes | 0 (206) by 0, NO | 960 (2046) by 34.8, yes | 18 (99) by 38.6, yes |
| H14 The crate the bronze came in, quest | before | seed 2, step 160 | 30 (298) by 23.2, yes | 90 (454) by 50.4, yes | 70 (179) by 37.5, yes | 0 (94) by 0, NO | 210 (587) by 37.7, yes | 24 (102) by 35, yes |
| | after | seed 2, step 160 | 65 (649) by 21.9, yes | 203 (701) by 37.3, yes | 178 (388) by 39.1, yes | 0 (235) by 0, NO | 1034 (2246) by 36.6, yes | 24 (102) by 35, yes |

Cells whose answer changes:

None.

Cells that are not the same instant before and after: none.

Cells whose place is not the same before and after: none.

## How far the measure repeats, a second time

To bring the night to the same step as before for the five, the tool went through H1, H2, H3, H4, H6, H7, H8, H9 and H10 again on 606cd11. No file of their rooms differs between dd7fb4c and 606cd11 (git diff: only the Workshop, the Armour hall, the Sculpture court and `data/rooms.json`). These are the tool's own places only; the cells of H2 and H3 that the table takes by hand are not among them. H8, H9 and H10 are laid beside the rows before rooms-c-22, which were the table's then. The rows are in `rowsTakenAgain`, not in the table.

Of 108 cells taken again, 96 have a row of the tool's own at the same place to lay beside (12 have none: no place, or the table's cell is by hand without a row of the tool's own). Of the 96: 92 the same to the last figure; the squares that count differ by at most 1, the mean difference by at most 0.2, the squares that differ at all by at most 6; answers that changed: none. Not the same instant as in the table: none.

## H5, H8, H9 and H10, before and after rooms-c-23 (the Workshop) and rooms-c-22 (the Service corridor)

Before: H8, H9 and H10 on c1d46ec, H5 on 606cd11. After: on 0f85955 (run on team/night 3f2eb3a, my merge of 0f85955; against 0f85955 the tip differs in tools/madeout.mjs alone (the --only option)). The same seed and step, the tool's own places. The rows after were taken with `--only H5,H8,H9,H10`: the four other spots of the sequence before them were gone into, held at their step and left without a picture (see the short run below).

| spot, setting | | the night held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H5 Spray booth, desktop | before | seed 1, step 120 | 151 (986) by 21.4, yes | 461 (1854) by 25.4, yes | 119 (369) by 31.2, yes | 7 (200) by 23.4, NO | 1199 (2830) by 27.5, yes | 23 (92) by 32.8, yes |
| | before, again on 8492ef8 | seed 1, step 120 | 151 (986) by 21.4, yes | 461 (1854) by 25.4, yes | 119 (369) by 31.2, yes | 7 (200) by 23.4, NO | 1199 (2831) by 27.5, yes | 23 (92) by 32.8, yes |
| | after | seed 1, step 120 | 168 (1000) by 25.1, yes | 402 (1825) by 26.2, yes | 186 (403) by 27, yes | 7 (203) by 23.5, NO | 1137 (2851) by 27.4, yes | 24 (93) by 32, yes |
| H5 Spray booth, quest | before | seed 1, step 120 | 163 (1025) by 24.4, yes | 595 (1945) by 25.1, yes | 148 (380) by 29.9, yes | 7 (221) by 26.4, NO | 1304 (3062) by 28.5, yes | 40 (94) by 26, yes |
| | before, again on 8492ef8 | seed 1, step 120 | 163 (1025) by 24.4, yes | 595 (1945) by 25.1, yes | 148 (380) by 29.9, yes | 7 (221) by 26.4, NO | 1305 (3062) by 28.5, yes | 40 (94) by 26, yes |
| | after | seed 1, step 120 | 172 (1026) by 29, yes | 488 (1869) by 26, yes | 225 (410) by 27, yes | 7 (221) by 26.4, NO | 1226 (3013) by 28.5, yes | 40 (94) by 26, yes |
| H8 Cleaner's cupboard, desktop | before | seed 1, step 240 | 184 (825) by 62.1, yes | 711 (1863) by 52.3, yes | 157 (395) by 40.1, yes | 100 (211) by 62.6, yes | 1594 (2938) by 30.4, yes | 24 (97) by 37.1, yes |
| | before, again on 8492ef8 | seed 1, step 240 | 184 (825) by 62.1, yes | 711 (1863) by 52.3, yes | 157 (395) by 40.1, yes | 100 (211) by 62.6, yes | 1594 (2938) by 30.4, yes | 24 (97) by 37.1, yes |
| | after | seed 1, step 240 | 263 (923) by 47.8, yes | 632 (1888) by 53.3, yes | 152 (325) by 33.6, yes | 100 (216) by 62.6, yes | 1479 (2949) by 29.9, yes | 24 (97) by 37.1, yes |
| H8 Cleaner's cupboard, quest | before | seed 1, step 240 | 184 (903) by 62.3, yes | 749 (1824) by 52.9, yes | 211 (408) by 35.9, yes | 100 (225) by 63.2, yes | 1791 (3074) by 31.7, yes | 35 (98) by 31.7, yes |
| | before, again on 8492ef8 | seed 1, step 240 | 184 (903) by 62.3, yes | 749 (1824) by 52.9, yes | 211 (408) by 35.9, yes | 100 (225) by 63.2, yes | 1791 (3074) by 31.7, yes | 35 (98) by 31.7, yes |
| | after | seed 1, step 240 | 282 (969) by 46.5, yes | 645 (1751) by 54.2, yes | 163 (328) by 34.8, yes | 100 (224) by 63.2, yes | 1650 (3009) by 30.6, yes | 34 (98) by 32.2, yes |
| H9 Trolley under a dust sheet, desktop | before | seed 1, step 280 | 15 (745) by 19, yes | 4330 (11156) by 36.2, yes | 106 (409) by 34, yes | 24 (149) by 21, yes | 1775 (4121) by 32, yes | 21 (88) by 27.6, yes |
| | before, again on 8492ef8 | seed 1, step 280 | 15 (745) by 19, yes | 4330 (11156) by 36.2, yes | 106 (409) by 34, yes | 24 (149) by 21, yes | 1775 (4119) by 32, yes | 21 (88) by 27.6, yes |
| | after | seed 1, step 280 | 89 (850) by 17.1, yes | 4273 (11165) by 34.5, yes | 88 (338) by 38.5, yes | 25 (154) by 20.8, yes | 1702 (4229) by 30.4, yes | 21 (88) by 27.6, yes |
| H9 Trolley under a dust sheet, quest | before | seed 1, step 280 | 23 (841) by 16.1, yes | 5475 (12221) by 34.5, yes | 211 (424) by 24.5, yes | 30 (176) by 22.5, yes | 1908 (5511) by 33.5, yes | 30 (91) by 24.9, yes |
| | before, again on 8492ef8 | seed 1, step 280 | 23 (841) by 16.1, yes | 5475 (12223) by 34.5, yes | 211 (424) by 24.5, yes | 30 (176) by 22.5, yes | 1908 (5505) by 33.5, yes | 30 (91) by 24.9, yes |
| | after | seed 1, step 280 | 99 (893) by 17.1, yes | 5393 (12194) by 32.6, yes | 106 (343) by 35.9, yes | 30 (175) by 22.5, yes | 1781 (5369) by 31.8, yes | 30 (91) by 24.9, yes |
| H10 Riser cupboard, desktop | before | seed 1, step 320 | 149 (716) by 64.5, yes | 461 (1270) by 37, yes | 130 (399) by 36.5, yes | 96 (207) by 61, yes | 1377 (2845) by 37.7, yes | 22 (89) by 32.8, yes |
| | before, again on 8492ef8 | seed 1, step 320 | 149 (716) by 64.5, yes | 461 (1270) by 37, yes | 131 (399) by 36.3, yes | 96 (207) by 61, yes | 1377 (2845) by 37.7, yes | 22 (89) by 32.8, yes |
| | after | seed 1, step 320 | 149 (716) by 64.5, yes | 461 (1270) by 37, yes | 131 (399) by 36.3, yes | 96 (207) by 61, yes | 1377 (2845) by 37.7, yes | 22 (89) by 32.8, yes |
| H10 Riser cupboard, quest | before | seed 1, step 320 | 148 (780) by 61.9, yes | 503 (1312) by 36, yes | 189 (413) by 31.6, yes | 96 (224) by 58.6, yes | 1547 (3431) by 38.5, yes | 34 (96) by 27.6, yes |
| | before, again on 8492ef8 | seed 1, step 320 | 148 (780) by 61.9, yes | 503 (1312) by 36, yes | 189 (413) by 31.6, yes | 96 (224) by 58.6, yes | 1547 (3431) by 38.5, yes | 34 (96) by 27.6, yes |
| | after | seed 1, step 320 | 148 (780) by 61.9, yes | 503 (1312) by 36, yes | 189 (413) by 31.6, yes | 96 (224) by 58.6, yes | 1547 (3431) by 38.5, yes | 34 (96) by 27.6, yes |

Cells whose answer changes:

None.

Cells that are not the same instant before and after: none. Cells whose place is not the same: none.

The whole sequence on 8492ef8, which has neither rooms-c-22 nor rooms-c-23 yet, took the same cells again: 42 of 48 the same to the last figure as the rows before. Where the row before and the row again agree, what differs after is of the changed room and not of the builds between.

## H1, H4, H14 and H18, before and after their rooms changed

Before: H1 and H4 on dd7fb4c, H14 on 606cd11, H18 on c1d46ec. After: on 17502ad (run on team/night 0ae2744, my merge of 17502ad; against 17502ad the tip differs in tools/madeout.mjs (the --only option) and the record alone). Between them: rooms-b-29 (the Loading dock, a third night light) for H1; rooms-c-21 (Storage, the wardrobe shaped) for H4; play-38 (the Sculpture court, the lamp of R276 inside the sheeted scaffold) for H14; rooms-b-28 (Antiquities, the open case doorway) for H18; and the folds of each into data/rooms.json. The same seed and step, the tool's own places. The rows after were taken with `--only H1,H4,H14,H18`: H12, the one other spot of the sequence, was gone into, held at its step and left without a picture (see the short run below).

| spot, setting | | the night held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H1 Crate with a loose side, desktop | before | seed 2, step 40 | 152 (985) by 21.3, yes | 671 (1940) by 32.5, yes | 136 (388) by 26.4, yes | 4 (209) by 18.9, NO | 1277 (2587) by 29.2, yes | 24 (95) by 34, yes |
| | after | seed 2, step 40 | 154 (987) by 22.2, yes | 669 (1924) by 32.5, yes | 142 (391) by 25.7, yes | 4 (211) by 18.9, NO | 1251 (2629) by 29, yes | 24 (91) by 34, yes |
| H1 Crate with a loose side, quest | before | seed 2, step 40 | 162 (1031) by 24.2, yes | 726 (1930) by 34.9, yes | 158 (396) by 26.7, yes | 5 (223) by 19.9, NO | 1369 (2848) by 30.4, yes | 33 (96) by 30.6, yes |
| | after | seed 2, step 40 | 166 (1038) by 25.1, yes | 724 (1928) by 34.8, yes | 175 (401) by 25.4, yes | 5 (226) by 19.9, NO | 1337 (2814) by 30.2, yes | 31 (95) by 31.7, yes |
| H4 Among the sheeted figures, desktop | before | seed 2, step 80 | 18 (509) by 21.4, yes | 137 (884) by 37.9, yes | 144 (324) by 34.4, yes | 4 (226) by 22.2, NO | 1031 (2517) by 28.9, yes | 14 (90) by 39, yes |
| | after | seed 2, step 80 | 19 (508) by 21, yes | 137 (886) by 37.9, yes | 144 (322) by 34.5, yes | 4 (226) by 22.2, NO | 1032 (2520) by 28.9, yes | 14 (90) by 39, yes |
| H4 Among the sheeted figures, quest | before | seed 2, step 80 | 52 (546) by 17.6, yes | 185 (831) by 31.2, yes | 168 (330) by 34.3, yes | 5 (262) by 22.8, NO | 1174 (2791) by 29.7, yes | 25 (94) by 29.4, yes |
| | after | seed 2, step 80 | 52 (546) by 17.6, yes | 185 (831) by 31.2, yes | 168 (329) by 34.3, yes | 5 (262) by 22.8, NO | 1174 (2803) by 29.7, yes | 25 (94) by 29.4, yes |
| H14 The crate the bronze came in, desktop | before | seed 2, step 160 | 132 (635) by 17.8, yes | 180 (660) by 38.5, yes | 156 (389) by 38.8, yes | 0 (206) by 0, NO | 960 (2046) by 34.8, yes | 18 (99) by 38.6, yes |
| | after | seed 2, step 160 | 132 (636) by 17.8, yes | 180 (659) by 38.5, yes | 156 (389) by 38.8, yes | 0 (206) by 0, NO | 961 (2046) by 34.8, yes | 18 (99) by 38.6, yes |
| H14 The crate the bronze came in, quest | before | seed 2, step 160 | 65 (649) by 21.9, yes | 203 (701) by 37.3, yes | 178 (388) by 39.1, yes | 0 (235) by 0, NO | 1034 (2246) by 36.6, yes | 24 (102) by 35, yes |
| | after | seed 2, step 160 | 65 (649) by 21.9, yes | 203 (701) by 37.3, yes | 178 (388) by 39.1, yes | 0 (235) by 0, NO | 1034 (2246) by 36.6, yes | 24 (102) by 35, yes |
| H18 Gilded shrine in the tomb, desktop | before | seed 2, step 200 | 199 (1003) by 20.2, yes | 917 (2537) by 23.5, yes | 223 (405) by 31, yes | 7 (249) by 23.2, NO | 890 (2241) by 28.8, yes | 57 (132) by 24.1, yes |
| | after | seed 2, step 200 | 193 (1004) by 20.2, yes | 918 (2535) by 23.5, yes | 225 (404) by 30.9, yes | 7 (249) by 23.2, NO | 889 (2240) by 28.9, yes | 57 (132) by 24.1, yes |
| H18 Gilded shrine in the tomb, quest | before | seed 2, step 200 | 263 (1042) by 20.9, yes | 1033 (2927) by 24.2, yes | 232 (412) by 34.6, yes | 8 (285) by 26, NO | 1047 (2546) by 31.4, yes | 85 (134) by 24, yes |
| | after | seed 2, step 200 | 264 (1042) by 20.7, yes | 1035 (2928) by 24.2, yes | 233 (413) by 34.5, yes | 8 (282) by 26, NO | 1039 (2550) by 31.5, yes | 85 (134) by 24, yes |

Cells whose answer changes:

None.

Of 48 cells, 18 are the same to the last figure before and after. Cells that are not the same instant before and after: none. Cells whose place is not the same: none.

## H19 and H20, before and after rooms-b-30 (the Paintings gallery)

Before: on dd7fb4c. After: on 394bc3a (run on team/night 0ca817c, my merge of build 394bc3a, with the changed tool (both sides of a step, the second number) in the working tree, committed right after as it ran). 394bc3a has the two night lights of rooms-b-30 in the room's own files (data/rooms/paintings.json, public/rooms/paintings.glb and its light and air sheets); the room list the game reads (data/rooms.json) is not folded for it yet (play-42). So these are rows between: what the game draws of the room before the fold. The same seed and step; the tool's own places, and for H20 at 6 m the same place by hand as before.

| spot, setting | | the night held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H19 Curtained drawings alcove, desktop | before | seed 3, step 40 | 24 (749) by 25.3, yes | 233 (1104) by 37.5, yes | 132 (410) by 40.6, yes | 7 (197) by 23.5, NO | 1426 (2896) by 34.4, yes | 14 (94) by 45.8, yes |
| | after | seed 3, step 40 | 149 (907) by 21.7, yes | 124 (1011) by 48.5, yes | 133 (376) by 31.2, yes | 7 (212) by 23.5, NO | 1355 (2940) by 30.9, yes | 14 (89) by 45.7, yes |
| H19 Curtained drawings alcove, quest | before | seed 3, step 40 | 25 (859) by 28, yes | 250 (1092) by 36.8, yes | 186 (429) by 35.4, yes | 8 (221) by 24.6, NO | 1605 (3085) by 35.6, yes | 26 (97) by 32.6, yes |
| | after | seed 3, step 40 | 168 (946) by 24.1, yes | 126 (948) by 47, yes | 161 (383) by 30.7, yes | 8 (235) by 24.6, NO | 1438 (2989) by 32.2, yes | 24 (93) by 34.2, yes |
| H20 Confessional, desktop | before | seed 1, step 40 | 22 (1150) by 14.6, NO | 500 (1957) by 29.6, yes | 186 (512) by 39, yes | 0 (0) by 0, not in the picture (by hand) | 458 (1741) by 16.5, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| | after | seed 1, step 40 | 23 (1191) by 14.5, NO | 484 (1923) by 29.8, yes | 163 (425) by 40.6, yes | 0 (0) by 0, not in the picture (by hand) | 461 (1788) by 16.4, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H20 Confessional, quest | before | seed 1, step 40 | 36 (1344) by 16.8, yes | 550 (2056) by 30.5, yes | 239 (538) by 39.6, yes | 0 (0) by 0, not in the picture (by hand) | 659 (2294) by 17.9, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| | after | seed 1, step 40 | 58 (1296) by 15.7, NO | 525 (2002) by 30.7, yes | 195 (451) by 42.6, yes | 0 (0) by 0, not in the picture (by hand) | 634 (2254) by 17.8, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |

Cells whose answer changes:

- H20 Confessional, quest, Statue at 3 m: before 36 (1344) by 16.8, yes; after 58 (1296) by 15.7, NO

Of 24 cells, 4 are the same to the last figure before and after. Cells that are not the same instant before and after: none. Cells whose place is not the same: none.

## H5 on the folded Workshop; H4, H14 and H18 with the changed tool

H5 on 394bc3a, which has the Workshop folded into data/rooms.json (play-41, on build since 17502ad), beside H5 on 0f85955, which has rooms-c-23 in the Workshop's own files: 12 of 12 cells the same to the last figure (place, seed, step, squares that count, squares that differ at all, mean). The rows of the fold are the table's now; the rows of 0f85955 are kept as the rows between.

H4, H14 and H18 on 394bc3a with the tool that asks both sides of a step and gives the second number, beside the same cells on 17502ad with the tool before the change: 31 of 36 cells the same to the last figure. H4 and H14: 24 of 24 the same, and the picture without the creature is the same pixel by pixel on both settings: the change of the tool does not move a cell. H18: 7 of 12 the same. Not the same: H18, desktop, Statue at 6 m: 7 (249) by 23.2 on 17502ad; 12 (250) by 37.3 on 394bc3a; H18, desktop, Lamplighter at 6 m: 889 (2240) by 28.9 on 17502ad; 885 (2241) by 28.9 on 394bc3a; H18, desktop, Lamplighter at 3 m: 918 (2535) by 23.5 on 17502ad; 917 (2537) by 23.5 on 394bc3a; H18, quest, Statue at 6 m: 8 (282) by 26 on 17502ad; 12 (281) by 36.9 on 394bc3a; H18, quest, Lamplighter at 6 m: 1039 (2550) by 31.5 on 17502ad; 1033 (2547) by 31.6 on 394bc3a. No file of Storage, the Sculpture court or Antiquities differs between 17502ad and 394bc3a; the only files of a room that differ are those of the Paintings gallery (rooms-b-30, its two night lights). From H18 the picture without the creature differs between the two builds in 7302 pixels on desktop and 659 on Quest (of 518400), so the gallery is in the picture from H18 and its new lights are seen from there; the rows of H18 moved with the build, not with the tool. The Statue at 6 m from H18 went from NO to 12 squares that count on both settings: yes by the line, and at the line by the ruling, so it reads as not made out until a run shows it clear. The rows on 394bc3a are the table's now.

## H19 and H20 on the fold of the Paintings gallery (play-42)

Between: on 394bc3a, which has rooms-b-30 in the room's own files. After: on d235f27 (run on team/night 52db735, my merge of build d235f27), which has the room folded into data/rooms.json. The same seed and step.

| spot, setting | | the night held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H19 Curtained drawings alcove, desktop | between | seed 3, step 40 | 149 (907) by 21.7, yes | 124 (1011) by 48.5, yes | 133 (376) by 31.2, yes | 7 (212) by 23.5, NO | 1355 (2940) by 30.9, yes | 14 (89) by 45.7, yes |
| | after | seed 3, step 40 | 149 (907) by 21.7, yes | 124 (1011) by 48.5, yes | 133 (376) by 31.2, yes | 7 (212) by 23.5, NO | 1355 (2940) by 30.9, yes | 14 (89) by 45.7, yes |
| H19 Curtained drawings alcove, quest | between | seed 3, step 40 | 168 (946) by 24.1, yes | 126 (948) by 47, yes | 161 (383) by 30.7, yes | 8 (235) by 24.6, NO | 1438 (2989) by 32.2, yes | 24 (93) by 34.2, yes |
| | after | seed 3, step 40 | 168 (946) by 24.1, yes | 126 (948) by 47, yes | 161 (383) by 30.7, yes | 8 (235) by 24.6, NO | 1438 (2989) by 32.2, yes | 24 (93) by 34.2, yes |
| H20 Confessional, desktop | between | seed 1, step 40 | 23 (1191) by 14.5, NO | 484 (1923) by 29.8, yes | 163 (425) by 40.6, yes | 0 (0) by 0, not in the picture (by hand) | 461 (1788) by 16.4, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| | after | seed 1, step 40 | 23 (1191) by 14.5, NO | 484 (1923) by 29.8, yes | 163 (425) by 40.6, yes | 0 (0) by 0, not in the picture (by hand) | 461 (1788) by 16.4, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H20 Confessional, quest | between | seed 1, step 40 | 58 (1296) by 15.7, NO | 525 (2002) by 30.7, yes | 195 (451) by 42.6, yes | 0 (0) by 0, not in the picture (by hand) | 634 (2254) by 17.8, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| | after | seed 1, step 40 | 58 (1296) by 15.7, NO | 525 (2002) by 30.7, yes | 195 (451) by 42.6, yes | 0 (0) by 0, not in the picture (by hand) | 634 (2254) by 17.8, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |

Cells whose answer changes, or that are no longer by hand:

None.

Of 24 cells, 24 are the same to the last figure between and after. Cells whose place is not the same: none.

## H17 and H21, the spots of the rooms joined to the Paintings gallery, before and after rooms-b-30

H18 showed that the gallery is in the picture from Antiquities. H17 is in Antiquities (the arch D17 joins it to the gallery), H21 in the Lobby (the arch D19). Before: the table's rows as they stood (H17 at 3 m on 8492ef8, at 6 m on a7436de; H21 on dd7fb4c). After: on d235f27. The same seed, step and place of each cell: H17 at 3 m held at step 520 of seed 1, at 6 m at step 40 of seed 1; H21 at step 120 of seed 2.

| spot, setting | | the night held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H17 Upright sarcophagus, desktop | before | seed 1, step 40; seed 1, step 520 | 0 (1318) by 0, NO | 188 (1952) by 64.2, yes | 296 (610) by 25, yes | 38 (306) by 21.8, yes | 1147 (2283) by 32.6, yes | 24 (86) by 27.5, yes |
| | after | seed 1, step 40; seed 1, step 520 | 0 (1318) by 0, NO | 188 (1952) by 64.2, yes | 296 (610) by 25, yes | 38 (306) by 21.8, yes | 1147 (2283) by 32.6, yes | 24 (86) by 27.5, yes |
| H17 Upright sarcophagus, quest | before | seed 1, step 40; seed 1, step 520 | 0 (1812) by 0, NO | 333 (1970) by 45.3, yes | 351 (640) by 31.3, yes | 54 (314) by 22.1, yes | 1221 (2348) by 33.4, yes | 26 (89) by 29.6, yes |
| | after | seed 1, step 40; seed 1, step 520 | 0 (1812) by 0, NO | 333 (1970) by 45.3, yes | 351 (640) by 31.3, yes | 54 (314) by 22.1, yes | 1221 (2348) by 33.4, yes | 26 (89) by 29.6, yes |
| H21 Cloakroom rail, desktop | before | seed 2, step 120 | 25 (752) by 23.6, yes | 235 (990) by 33.8, yes | 116 (394) by 43.1, yes | 8 (214) by 22.7, NO | 1210 (2709) by 30.5, yes | 16 (98) by 40.3, yes |
| | after | seed 2, step 120 | 25 (752) by 23.6, yes | 235 (990) by 33.8, yes | 116 (394) by 43.1, yes | 8 (214) by 22.7, NO | 1210 (2709) by 30.5, yes | 16 (98) by 40.3, yes |
| H21 Cloakroom rail, quest | before | seed 2, step 120 | 27 (865) by 25, yes | 249 (984) by 33.7, yes | 205 (410) by 32.2, yes | 9 (232) by 23.8, NO | 1351 (2943) by 31.9, yes | 19 (99) by 38.4, yes |
| | after | seed 2, step 120 | 27 (865) by 25, yes | 249 (984) by 33.7, yes | 205 (410) by 32.2, yes | 9 (232) by 23.8, NO | 1351 (2943) by 31.9, yes | 19 (99) by 38.4, yes |

Cells whose answer changes:

None.

Of 24 cells, 24 are the same to the last figure before and after (place, seed, step, squares that count, squares that differ at all, mean).

Pixels of the picture without the creature that differ before and after (of 518400; 0 means the room joined to it is not in the picture, or nothing of it changed there): H17, desktop, the cells at 3 m: 0; H17, desktop, the cells at 6 m: 0; H17, quest, the cells at 3 m: 0; H17, quest, the cells at 6 m: 0; H21, desktop, the cells at 3 m: 523; H21, desktop, the cells at 6 m: 523; H21, quest, the cells at 3 m: 493; H21, quest, the cells at 6 m: 493.

## The picture without the creature, spot by spot (the rule of the joined rooms)

Ruled Dec 14, 2:58 AM MT: when the built files of a room change its light or its large pieces, the spots of that room and of each room joined to it by an arch or a door are taken again, one join out and no further. To keep it short the picture without the creature may first be held against the kept one of the same seed and step: the same pixel for pixel on both settings, the rows stand; any pixel differs, the cells of the spot are measured again.

The tool takes that picture with `--empty` (no stand-in is stood, nothing is measured, about 25 seconds a spot). On d235f27 (the tool of this bundle on the files of team/night 52db735, my merge of build d235f27) it was taken from inside every spot, at the seed and step of every row of the table, and held against the kept picture without the creature of those rows. "the same" is the same PNG file byte for byte (SHA-256), which is the same picture pixel for pixel. Where the files differ, the pixels that differ are counted, of 518400. The hashes are in `picturesWithoutTheCreatureOnD235f27`.

The commands:

- `node tools/madeout.mjs --hides all --hold --empty --tag e-all --tier desktop`
- `node tools/madeout.mjs --hides H15,H16,H21 --hold --empty --tag e-s2 --tier desktop`
- `node tools/madeout.mjs --hides H3 --hold --empty --tag e-H3 --tier desktop`
- `node tools/madeout.mjs --hides H16 --hold --empty --tag e-H16 --tier desktop`
- `node tools/madeout.mjs --hides H17 --hold --empty --tag e-H17 --tier desktop`
- `node tools/madeout.mjs --hides H20 --hold --empty --tag e-H20 --tier desktop`
- `node tools/madeout.mjs --hides H23 --hold --empty --tag e-H23 --tier desktop`
- `node tools/madeout.mjs --hides all --hold --empty --tag e-all --tier quest`
- `node tools/madeout.mjs --hides H15,H16,H21 --hold --empty --tag e-s2 --tier quest`
- `node tools/madeout.mjs --hides H3 --hold --empty --tag e-H3 --tier quest`
- `node tools/madeout.mjs --hides H16 --hold --empty --tag e-H16 --tier quest`
- `node tools/madeout.mjs --hides H17 --hold --empty --tag e-H17 --tier quest`
- `node tools/madeout.mjs --hides H20 --hold --empty --tag e-H20 --tier quest`
- `node tools/madeout.mjs --hides H23 --hold --empty --tag e-H23 --tier quest`

| spot | room | cells | seed, step | rows made on | desktop | Quest |
| --- | --- | --- | --- | --- | --- | --- |
| H1 Crate with a loose side | Loading dock | all at 3 m and 6 m | seed 2, step 40 | 17502ad | the same | the same |
| H2 Under the delivery van | Loading dock | all at 3 m and 6 m | seed 1, step 40 | 8492ef8 | the same | the same |
| H3 Wardrobe | Storage | all at 3 m and 6 m | seed 1, step 40 | a7436de | the same | the same |
| H4 Among the sheeted figures | Storage | all at 3 m and 6 m | seed 2, step 80 | 394bc3a | the same | the same |
| H5 Spray booth | Workshop | all at 3 m and 6 m | seed 1, step 120 | 394bc3a | the same | the same |
| H6 Staff locker | Staff room | all at 3 m and 6 m | seed 1, step 160 | c1d46ec | the same | the same |
| H7 Gap between the boilers | Plant room | all at 3 m and 6 m | seed 1, step 200 | dd7fb4c | the same | the same |
| H8 Cleaner's cupboard | Service corridor | all at 3 m and 6 m | seed 1, step 240 | 0f85955 | the same | the same |
| H9 Trolley under a dust sheet | Service corridor | all at 3 m and 6 m | seed 1, step 280 | 0f85955 | the same | the same |
| H10 Riser cupboard | Service corridor | all at 3 m and 6 m | seed 1, step 320 | 0f85955 | the same | the same |
| H11 Sentry box | Armour hall | desktop: Lamplighter 3 m, Listener 3 m, Statue 3 m, Lamplighter 6 m, Listener 6 m; quest: Lamplighter 3 m, Listener 3 m, Statue 3 m, Lamplighter 6 m, Listener 6 m, Statue 6 m | seed 1, step 360 | 606cd11 | 499 to 577 pixels differ | 325 to 356 pixels differ |
| H11 Sentry box | Armour hall | desktop: Statue 6 m | seed 1, step 360 | 8492ef8 | 569 pixels differ | no row |
| H12 Campaign tent | Armour hall | all at 3 m and 6 m | seed 2, step 120 | 606cd11 | 1432 pixels differ | 1571 pixels differ |
| H13 Sheeted scaffold | Sculpture court | all at 3 m and 6 m | seed 1, step 400 | 8492ef8 | 1735 to 3010 pixels differ | 474 to 1588 pixels differ |
| H14 The crate the bronze came in | Sculpture court | all at 3 m and 6 m | seed 2, step 160 | 394bc3a | the same | the same |
| H15 Hollow tree trunk | Great Hall | all at 3 m and 6 m | seed 2, step 40 | b094f0d | 627 pixels differ | 655 pixels differ |
| H16 Inside the wolf diorama | Great Hall | all at 3 m | seed 1, step 40 | b094f0d | 7373 pixels differ | 8723 pixels differ |
| H16 Inside the wolf diorama | Great Hall | all at 6 m | seed 2, step 80 | b094f0d | 7311 pixels differ | 8609 pixels differ |
| H17 Upright sarcophagus | Antiquities | all at 6 m | seed 1, step 40 | d235f27 | the same | the same |
| H17 Upright sarcophagus | Antiquities | all at 3 m | seed 1, step 520 | d235f27 | the same | the same |
| H18 Gilded shrine in the tomb | Antiquities | all at 3 m and 6 m | seed 2, step 200 | 394bc3a | the same | the same |
| H19 Curtained drawings alcove | Paintings | all at 3 m and 6 m | seed 3, step 40 | d235f27 | the same | the same |
| H20 Confessional | Paintings | all at 3 m and 6 m | seed 1, step 40 | d235f27 | the same | the same |
| H21 Cloakroom rail | Lobby | all at 3 m and 6 m | seed 2, step 120 | d235f27 | the same | the same |
| H22 Office locker | Security office | all at 3 m and 6 m | seed 1, step 600 | c1d46ec | 198 pixels differ | 255 pixels differ |
| H23 Middle stall | Restrooms | all at 6 m | seed 1, step 40 | c1d46ec | 16182 pixels differ | 13129 pixels differ |
| H23 Middle stall | Restrooms | all at 3 m | seed 1, step 640 | c1d46ec | 16183 pixels differ | 13129 pixels differ |

Is the picture of `--empty` the picture without the creature of a measured row? The rows of H17, H19, H20 and H21 were measured on d235f27 itself: of their 10 pictures (a spot, a setting, a seed and step), 10 are the same file as the one `--empty` takes.

Of the 43 pictures of rows made on an older build: 24 the same, 19 differ, 0 not compared.

Stood by the picture alone (the rows stand on d235f27 without being measured again):

- H1 Crate with a loose side (seed 2, step 40, rows of 17502ad): desktop and quest
- H2 Under the delivery van (seed 1, step 40, rows of 8492ef8): desktop and quest
- H3 Wardrobe (seed 1, step 40, rows of a7436de): desktop and quest
- H4 Among the sheeted figures (seed 2, step 80, rows of 394bc3a): desktop and quest
- H5 Spray booth (seed 1, step 120, rows of 394bc3a): desktop and quest
- H6 Staff locker (seed 1, step 160, rows of c1d46ec): desktop and quest
- H7 Gap between the boilers (seed 1, step 200, rows of dd7fb4c): desktop and quest
- H8 Cleaner's cupboard (seed 1, step 240, rows of 0f85955): desktop and quest
- H9 Trolley under a dust sheet (seed 1, step 280, rows of 0f85955): desktop and quest
- H10 Riser cupboard (seed 1, step 320, rows of 0f85955): desktop and quest
- H14 The crate the bronze came in (seed 2, step 160, rows of 394bc3a): desktop and quest
- H18 Gilded shrine in the tomb (seed 2, step 200, rows of 394bc3a): desktop and quest

The picture differs (the cells of the spot are to be measured again):

- H11 Sentry box, desktop (seed 1, step 360, rows of 606cd11; Lamplighter 3 m, Listener 3 m, Statue 3 m, Lamplighter 6 m, Listener 6 m): 499 to 577 pixels differ; built files changed since the rows: Service corridor, Sculpture court; the kept pictures of these cells are 3 different files
- H11 Sentry box, desktop (seed 1, step 360, rows of 8492ef8; Statue 6 m): 569 pixels differ; built files changed since the rows: Service corridor
- H11 Sentry box, quest (seed 1, step 360, rows of 606cd11; Lamplighter 3 m, Listener 3 m, Statue 3 m, Lamplighter 6 m, Listener 6 m, Statue 6 m): 325 to 356 pixels differ; built files changed since the rows: Service corridor, Sculpture court; the kept pictures of these cells are 3 different files
- H12 Campaign tent, desktop (seed 2, step 120, rows of 606cd11; Lamplighter 3 m, Listener 3 m, Statue 3 m, Lamplighter 6 m, Listener 6 m, Statue 6 m): 1432 pixels differ; built files changed since the rows: Service corridor, Sculpture court
- H12 Campaign tent, quest (seed 2, step 120, rows of 606cd11; Lamplighter 3 m, Listener 3 m, Statue 3 m, Lamplighter 6 m, Listener 6 m, Statue 6 m): 1571 pixels differ; built files changed since the rows: Service corridor, Sculpture court
- H13 Sheeted scaffold, desktop (seed 1, step 400, rows of 8492ef8; Lamplighter 3 m, Listener 3 m, Statue 3 m, Lamplighter 6 m, Listener 6 m, Statue 6 m): 1735 to 3010 pixels differ; no built file changed since the rows, of its own room or of a joined one; the kept pictures of these cells are 3 different files
- H13 Sheeted scaffold, quest (seed 1, step 400, rows of 8492ef8; Lamplighter 3 m, Listener 3 m, Statue 3 m, Lamplighter 6 m, Listener 6 m, Statue 6 m): 474 to 1588 pixels differ; no built file changed since the rows, of its own room or of a joined one; the kept pictures of these cells are 3 different files
- H15 Hollow tree trunk, desktop (seed 2, step 40, rows of b094f0d; Lamplighter 3 m, Listener 3 m, Statue 3 m, Lamplighter 6 m, Listener 6 m, Statue 6 m): 627 pixels differ; built files changed since the rows: Service corridor, Armour hall, Antiquities, Lobby; only the record in data/rooms.json changed: its own room
- H15 Hollow tree trunk, quest (seed 2, step 40, rows of b094f0d; Lamplighter 3 m, Listener 3 m, Statue 3 m, Lamplighter 6 m, Listener 6 m, Statue 6 m): 655 pixels differ; built files changed since the rows: Service corridor, Armour hall, Antiquities, Lobby; only the record in data/rooms.json changed: its own room
- H16 Inside the wolf diorama, desktop (seed 1, step 40, rows of b094f0d; Lamplighter 3 m, Listener 3 m, Statue 3 m): 7373 pixels differ; built files changed since the rows: Service corridor, Armour hall, Antiquities, Lobby; only the record in data/rooms.json changed: its own room
- H16 Inside the wolf diorama, desktop (seed 2, step 80, rows of b094f0d; Lamplighter 6 m, Listener 6 m, Statue 6 m): 7311 pixels differ; built files changed since the rows: Service corridor, Armour hall, Antiquities, Lobby; only the record in data/rooms.json changed: its own room
- H16 Inside the wolf diorama, quest (seed 1, step 40, rows of b094f0d; Lamplighter 3 m, Listener 3 m, Statue 3 m): 8723 pixels differ; built files changed since the rows: Service corridor, Armour hall, Antiquities, Lobby; only the record in data/rooms.json changed: its own room
- H16 Inside the wolf diorama, quest (seed 2, step 80, rows of b094f0d; Lamplighter 6 m, Listener 6 m, Statue 6 m): 8609 pixels differ; built files changed since the rows: Service corridor, Armour hall, Antiquities, Lobby; only the record in data/rooms.json changed: its own room
- H22 Office locker, desktop (seed 1, step 600, rows of c1d46ec; Lamplighter 3 m, Listener 3 m, Statue 3 m, Lamplighter 6 m, Listener 6 m, Statue 6 m): 198 pixels differ; built files changed since the rows: Sculpture court, Lobby
- H22 Office locker, quest (seed 1, step 600, rows of c1d46ec; Lamplighter 3 m, Listener 3 m, Statue 3 m, Lamplighter 6 m, Listener 6 m, Statue 6 m): 255 pixels differ; built files changed since the rows: Sculpture court, Lobby
- H23 Middle stall, desktop (seed 1, step 40, rows of c1d46ec; Lamplighter 6 m, Listener 6 m, Statue 6 m): 16182 pixels differ; built files changed since the rows: Lobby, Paintings
- H23 Middle stall, desktop (seed 1, step 640, rows of c1d46ec; Lamplighter 3 m, Listener 3 m, Statue 3 m): 16183 pixels differ; built files changed since the rows: Lobby, Paintings
- H23 Middle stall, quest (seed 1, step 40, rows of c1d46ec; Lamplighter 6 m, Listener 6 m, Statue 6 m): 13129 pixels differ; built files changed since the rows: Lobby, Paintings
- H23 Middle stall, quest (seed 1, step 640, rows of c1d46ec; Lamplighter 3 m, Listener 3 m, Statue 3 m): 13129 pixels differ; built files changed since the rows: Lobby, Paintings

Why a picture differs. For each one the list says which rooms' built files (`public/rooms/<room>.glb`, `public/rooms/<room>_*`, `data/rooms/<room>.json`) changed between the build of the rows and d235f27: the spot's own room, or a room joined to it; and where only the room's record in `data/rooms.json` changed (the fold, which can come after the files). Where no built file changed (H13), the files of the rooms are not the cause. For H11 and H13 the kept pictures of the six cells are not one picture: the picture with the Statue left out has no Statue in it, while the picture with the Lamplighter or the Listener left out has the Statue waiting on its plinth, and so has the picture of `--empty`. Where the plinth is in the view these differ, and no one picture can be held against the kept ones. MEASURED for H13 on the desktop, among its kept pictures of 8492ef8: the Lamplighter's and the Listener's are the same file at each distance; the Statue's differs from them in 2639 pixels at 3 m; the Lamplighter's at 3 m and at 6 m differ in 800 pixels. STATED from the code, not measured: a Statue that was stood and let go waits on its plinth with the turn it was given at the place it stood (`stand` turns it to face the spot and nothing turns it back), so its turn on the plinth changes from 6 m to 3 m, and `--empty`, which stands nothing, has the turn the night gave it. By the ruling any pixel that differs sends the cells to be measured again, and that is what is done with these spots; it is said here so that the count of pixels is not read as a change of the room.

Not compared:

None.

Rooms taken as joined, by the doors of `data/map.json` (a room, then each room joined to it by an arch or a door, with the spots in it):

- Loading dock (H1, H2): Service corridor by the door D1 (H8, H9, H10); Storage by the door D6 (H3, H4)
- Storage (H3, H4): Service corridor by the door D2 (H8, H9, H10); Loading dock by the door D6 (H1, H2); Workshop by the door D7 (H5)
- Workshop (H5): Service corridor by the door D3 (H8, H9, H10); Storage by the door D7 (H3, H4); Staff room by the door D8 (H6)
- Staff room (H6): Service corridor by the door D4 (H8, H9, H10); Workshop by the door D8 (H5); Plant room by the door D9 (H7)
- Plant room (H7): Service corridor by the door D5 (H8, H9, H10); Staff room by the door D9 (H6)
- Service corridor (H8, H9, H10): Loading dock by the door D1 (H1, H2); Storage by the door D2 (H3, H4); Workshop by the door D3 (H5); Staff room by the door D4 (H6); Plant room by the door D5 (H7); Armour hall by the door D10 (H11, H12); Great Hall by the door D11 (H15, H16); Antiquities by the door D12 (H17, H18)
- Armour hall (H11, H12): Service corridor by the door D10 (H8, H9, H10); Great Hall by the arch D13 (H15, H16); Sculpture court by the arch D15 (H13, H14)
- Great Hall (H15, H16): Service corridor by the door D11 (H8, H9, H10); Armour hall by the arch D13 (H11, H12); Antiquities by the arch D14 (H17, H18); Lobby by the arch D16 (H21)
- Antiquities (H17, H18): Service corridor by the door D12 (H8, H9, H10); Great Hall by the arch D14 (H15, H16); Paintings by the arch D17 (H19, H20)
- Sculpture court (H13, H14): Armour hall by the arch D15 (H11, H12); Lobby by the arch D18 (H21); Security office by the door D20 (H22)
- Lobby (H21): Great Hall by the arch D16 (H15, H16); Sculpture court by the arch D18 (H13, H14); Paintings by the arch D19 (H19, H20); Security office by the door D21 (H22); Restrooms by the door D22 (H23)
- Security office (H22): Sculpture court by the door D20 (H13, H14); Lobby by the door D21 (H21)
- Restrooms (H23): Lobby by the door D22 (H21); Paintings by the door D23 (H19, H20)
- Paintings (H19, H20): Antiquities by the arch D17 (H17, H18); Lobby by the arch D19 (H21); Restrooms by the door D23 (H23)

For rooms-b-30 (the Paintings gallery) that makes: H19 and H20 in the room; H17 and H18 in Antiquities, H21 in the Lobby and H23 in the Restrooms as joined. H19, H20, H17 and H21 are measured again above. H18 was measured again on 394bc3a and H23 has its rows of c1d46ec: whether they stand is in the table of this section.

## The Staff room by the picture (rooms-c-24, folded by play-43)

Noticed by the lead, Dec 14, 3:41 AM MT, and ruled 4:28 AM MT: 9bf7b37 is the build of the notice. The Staff room's built files changed (the locker of H6 has one plain door plate). By the rule of the joined rooms the spots are H6 in the room and, one join out by a door, H5 (Workshop, D8), H7 (Plant room, D9) and H8, H9, H10 (Service corridor, D4). The picture without the creature was taken with `--empty` on 9bf7b37 at the seed and step of the table's rows and held against the kept picture of those rows.

The commands:

- on 9bf7b37: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10 --only H5,H6,H7,H8,H9,H10 --empty --hold --tag e2-staff --tier desktop`
- on 9bf7b37: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10 --only H5,H6,H7,H8,H9,H10 --empty --hold --tag e2-staff --tier quest`

| spot | room | seed, step | rows made on | desktop | Quest |
| --- | --- | --- | --- | --- | --- |
| H5 Spray booth | Workshop | seed 1, step 120 | 394bc3a | the same | the same |
| H6 Staff locker | Staff room | seed 1, step 160 | c1d46ec | 4872 pixels differ | 5789 pixels differ |
| H7 Gap between the boilers | Plant room | seed 1, step 200 | dd7fb4c | the same | the same |
| H8 Cleaner's cupboard | Service corridor | seed 1, step 240 | 0f85955 | the same | the same |
| H9 Trolley under a dust sheet | Service corridor | seed 1, step 280 | 0f85955 | the same | the same |
| H10 Riser cupboard | Service corridor | seed 1, step 320 | 0f85955 | the same | the same |

Stood by the picture alone on 9bf7b37 (the same file on both settings; the rows stand without being measured again): H5, H7, H8, H9, H10. The picture differs: H6; measured again in night-33, in the section below.

## The spots measured again in night-33

Ruled Dec 14, 4:28 AM MT: the spots whose picture without the creature differed from the kept one are measured again, in the order H13, H22 and H23, then H15 and H16, then H11 and H12 last. Measured in this bundle: H13, H22, H23, H15, H16, H6, H11. Before: the table's rows as they stood (the build is in each row of `rowsOfTheSpotsBeforeNight33`). After: on 9bf7b37, with the tool that turns the Statue back when it lets it go (my tip 9d20d8c on it, which adds only the turning back of the Statue to night-32 (src/creatures/standins.js, src/game/game.js); the built files and data are those of 9bf7b37). The same seed, step and place of each cell; a cell by hand at the same place by hand.

| spot, setting | | made on | the night held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H13 Sheeted scaffold, desktop | before | 8492ef8 | seed 1, step 400 | 139 (481) by 20.7, yes | 1611 (2925) by 31.1, yes | 103 (189) by 32.4, yes | 14 (78) by 21.9, yes | 263 (404) by 39.3, yes | 25 (53) by 26.5, yes |
| | after | 9bf7b37 | seed 1, step 400 | 139 (481) by 20.7, yes | 1612 (2931) by 31.1, yes | 103 (189) by 32.4, yes | 14 (78) by 21.9, yes | 263 (403) by 39.3, yes | 25 (53) by 26.5, yes |
| H13 Sheeted scaffold, quest | before | 8492ef8 | seed 1, step 400 | 75 (423) by 27.4, yes | 1817 (3180) by 32.9, yes | 106 (205) by 35.5, yes | 16 (52) by 21.5, yes | 270 (432) by 42.8, yes | 27 (54) by 28.8, yes |
| | after | 9bf7b37 | seed 1, step 400 | 75 (423) by 27.4, yes | 1838 (3181) by 32.7, yes | 106 (205) by 35.5, yes | 16 (52) by 21.5, yes | 270 (432) by 42.8, yes | 27 (54) by 28.8, yes |
| H22 Office locker, desktop | before | c1d46ec | seed 1, step 600 | 457 (1062) by 31.7, yes | 610 (2234) by 31.5, yes | 254 (427) by 50.7, yes | 0 (50) by 0, NO | 473 (837) by 36.3, yes | 2 (37) by 13.7, NO |
| | after | 9bf7b37 | seed 1, step 600 | 457 (1062) by 31.7, yes | 610 (2234) by 31.5, yes | 254 (427) by 50.7, yes | 0 (50) by 0, NO | 473 (837) by 36.3, yes | 2 (37) by 13.7, NO |
| H22 Office locker, quest | before | c1d46ec | seed 1, step 600 | 482 (1052) by 33.7, yes | 814 (2443) by 29.8, yes | 278 (414) by 51.3, yes | 9 (55) by 12.8, NO | 491 (862) by 43.6, yes | 2 (47) by 17.7, NO |
| | after | 9bf7b37 | seed 1, step 600 | 482 (1052) by 33.7, yes | 814 (2442) by 29.8, yes | 278 (414) by 51.3, yes | 9 (55) by 12.8, NO | 491 (862) by 43.6, yes | 2 (47) by 17.7, NO |
| H23 Middle stall, desktop | before | c1d46ec | seed 1, step 40; seed 1, step 640 | 24 (1054) by 18.2, yes | 137 (679) by 53.2, yes | 158 (481) by 37.1, yes | 0 (0) by 0, not in the picture (by hand) | 288 (1559) by 26.1, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| | after | 9bf7b37 | seed 1, step 40; seed 1, step 640 | 24 (1054) by 18.2, yes | 137 (679) by 53.2, yes | 158 (481) by 37.1, yes | 0 (0) by 0, not in the picture (by hand) | 288 (1558) by 26.1, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H23 Middle stall, quest | before | c1d46ec | seed 1, step 40; seed 1, step 640 | 32 (1173) by 20.5, yes | 158 (683) by 47.8, yes | 182 (487) by 39.5, yes | 0 (0) by 0, not in the picture (by hand) | 331 (2291) by 25.8, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| | after | 9bf7b37 | seed 1, step 40; seed 1, step 640 | 32 (1173) by 20.5, yes | 158 (683) by 47.8, yes | 182 (487) by 39.5, yes | 0 (0) by 0, not in the picture (by hand) | 331 (2291) by 25.8, yes (by hand) | 0 (0) by 0, not in the picture (by hand) |
| H15 Hollow tree trunk, desktop | before | b094f0d | seed 2, step 40 | 30 (855) by 42.4, yes | 477 (2474) by 25.5, yes | 114 (419) by 36.1, yes | 17 (206) by 33.9, yes | 1789 (3409) by 29.4, yes | 23 (96) by 34.4, yes |
| | after | 9bf7b37 | seed 2, step 40 | 30 (855) by 42.4, yes | 477 (2474) by 25.5, yes | 114 (419) by 36.1, yes | 17 (206) by 33.9, yes | 1789 (3409) by 29.4, yes | 23 (96) by 34.4, yes |
| H15 Hollow tree trunk, quest | before | b094f0d | seed 2, step 40 | 31 (900) by 45.8, yes | 779 (2630) by 22.8, yes | 131 (424) by 36.1, yes | 18 (223) by 35.8, yes | 1910 (3702) by 31.4, yes | 25 (99) by 35.4, yes |
| | after | 9bf7b37 | seed 2, step 40 | 31 (900) by 45.8, yes | 779 (2630) by 22.8, yes | 131 (424) by 36.1, yes | 18 (223) by 35.8, yes | 1910 (3702) by 31.4, yes | 25 (99) by 35.4, yes |
| H16 Inside the wolf diorama, desktop | before | b094f0d | seed 1, step 40; seed 2, step 80 | 498 (933) by 19.1, yes (by hand) | 225 (1156) by 34.7, yes (by hand) | 132 (415) by 34.7, yes (by hand) | 0 (0) by 0, not in the picture | 405 (1560) by 20.8, yes | 0 (12) by 0, NO |
| | after | 9bf7b37 | seed 1, step 40; seed 2, step 80 | 498 (933) by 19.1, yes (by hand) | 225 (1156) by 34.7, yes (by hand) | 132 (415) by 34.7, yes (by hand) | 0 (0) by 0, not in the picture | 405 (1560) by 20.8, yes | 0 (12) by 0, NO |
| H16 Inside the wolf diorama, quest | before | b094f0d | seed 1, step 40; seed 2, step 80 | 417 (940) by 17.2, yes (by hand) | 261 (1152) by 32.5, yes (by hand) | 172 (417) by 32.3, yes (by hand) | 0 (0) by 0, not in the picture | 472 (1810) by 22.5, yes | 0 (13) by 0, NO |
| | after | 9bf7b37 | seed 1, step 40; seed 2, step 80 | 417 (940) by 17.2, yes (by hand) | 261 (1152) by 32.5, yes (by hand) | 172 (417) by 32.3, yes (by hand) | 0 (0) by 0, not in the picture | 472 (1810) by 22.5, yes | 0 (13) by 0, NO |
| H6 Staff locker, desktop | before | c1d46ec | seed 1, step 160 | 111 (943) by 22, yes | 473 (1079) by 39.7, yes | 184 (394) by 25.4, yes | 6 (219) by 18.5, NO | 982 (2121) by 36, yes | 15 (93) by 34.7, yes |
| | after | 9bf7b37 | seed 1, step 160 | 110 (943) by 22.1, yes | 474 (1080) by 39.6, yes | 184 (394) by 25.4, yes | 6 (219) by 18.5, NO | 980 (2123) by 36, yes | 15 (93) by 34.7, yes |
| H6 Staff locker, quest | before | c1d46ec | seed 1, step 160 | 120 (971) by 25.1, yes | 483 (1083) by 42, yes | 229 (398) by 25.2, yes | 6 (228) by 20.7, NO | 1034 (2208) by 37.3, yes | 23 (96) by 28.7, yes |
| | after | 9bf7b37 | seed 1, step 160 | 120 (970) by 25.1, yes | 483 (1083) by 42, yes | 229 (398) by 25.2, yes | 6 (228) by 20.7, NO | 1035 (2208) by 37.3, yes | 23 (96) by 28.7, yes |
| H11 Sentry box, desktop | before | 606cd11, 8492ef8 | seed 1, step 360 | 150 (819) by 17.6, yes | 799 (1533) by 27.2, yes | 390 (459) by 31.3, yes | 24 (237) by 15.8, NO | 1125 (1811) by 32.8, yes | 73 (118) by 24.2, yes |
| | after | 9bf7b37 | seed 1, step 360 | 150 (819) by 17.6, yes | 799 (1533) by 27.2, yes | 390 (459) by 31.3, yes | 24 (237) by 15.8, NO | 1125 (1811) by 32.8, yes | 73 (118) by 24.2, yes |
| H11 Sentry box, quest | before | 606cd11 | seed 1, step 360 | 162 (937) by 20.2, yes | 861 (1696) by 28.6, yes | 403 (477) by 34.9, yes | 14 (246) by 18.1, yes | 1225 (2044) by 36, yes | 81 (120) by 27.4, yes |
| | after | 9bf7b37 | seed 1, step 360 | 162 (937) by 20.2, yes | 861 (1696) by 28.6, yes | 403 (477) by 34.9, yes | 14 (246) by 18.1, yes | 1225 (2044) by 36, yes | 81 (120) by 27.4, yes |

Cells whose answer by the line changes:

None.

Cells whose reading for step 8 changes:

None.

Of 84 cells, 74 are the same to the last figure before and after (place, seed, step, squares that count, squares that differ at all, mean). Not the same:

- H6, desktop, Lamplighter at 6 m: 982 (2121) by 36 on c1d46ec; 980 (2123) by 36 on 9bf7b37
- H6, desktop, Statue at 3 m: 111 (943) by 22 on c1d46ec; 110 (943) by 22.1 on 9bf7b37
- H6, desktop, Lamplighter at 3 m: 473 (1079) by 39.7 on c1d46ec; 474 (1080) by 39.6 on 9bf7b37
- H23, desktop, Lamplighter at 6 m: 288 (1559) by 26.1 on c1d46ec; 288 (1558) by 26.1 on 9bf7b37
- H13, desktop, Lamplighter at 6 m: 263 (404) by 39.3 on 8492ef8; 263 (403) by 39.3 on 9bf7b37
- H13, desktop, Lamplighter at 3 m: 1611 (2925) by 31.1 on 8492ef8; 1612 (2931) by 31.1 on 9bf7b37
- H6, quest, Lamplighter at 6 m: 1034 (2208) by 37.3 on c1d46ec; 1035 (2208) by 37.3 on 9bf7b37
- H6, quest, Statue at 3 m: 120 (971) by 25.1 on c1d46ec; 120 (970) by 25.1 on 9bf7b37
- H22, quest, Lamplighter at 3 m: 814 (2443) by 29.8 on c1d46ec; 814 (2442) by 29.8 on 9bf7b37
- H13, quest, Lamplighter at 3 m: 1817 (3180) by 32.9 on 8492ef8; 1838 (3181) by 32.7 on 9bf7b37

Pixels of the picture without the creature that differ before and after (of 518400): H6, desktop, the cells at 3 m: 4872; H6, desktop, the cells at 6 m: 4872; H6, quest, the cells at 3 m: 5789; H6, quest, the cells at 6 m: 5789; H11, desktop, the cells at 3 m: 70, 542; H11, desktop, the cells at 6 m: 0, 499; H11, quest, the cells at 3 m: 88, 356; H11, quest, the cells at 6 m: 88, 325; H13, desktop, the cells at 3 m: 422, 1783; H13, desktop, the cells at 6 m: 422, 1735; H13, quest, the cells at 3 m: 15, 579; H13, quest, the cells at 6 m: 15, 474; H15, desktop, the cells at 3 m: 627; H15, desktop, the cells at 6 m: 627; H15, quest, the cells at 3 m: 655; H15, quest, the cells at 6 m: 655; H16, desktop, the cells at 3 m: 7373; H16, desktop, the cells at 6 m: 7311; H16, quest, the cells at 3 m: 8723; H16, quest, the cells at 6 m: 8609; H22, desktop, the cells at 3 m: 198; H22, desktop, the cells at 6 m: 198; H22, quest, the cells at 3 m: 255; H22, quest, the cells at 6 m: 255; H23, desktop, the cells at 3 m: 16183; H23, desktop, the cells at 6 m: 16182; H23, quest, the cells at 3 m: 13129; H23, quest, the cells at 6 m: 13129.

How many different pictures without the creature the cells of a spot keep at one seed and step (one: every cell is measured against the same picture):

- H13, desktop, before, seed 1, step 400: 3 (Statue 6 m, Statue 3 m; Lamplighter 6 m, Listener 6 m; Lamplighter 3 m, Listener 3 m)
- H13, desktop, after, seed 1, step 400: 2 (Lamplighter 6 m, Listener 6 m, Lamplighter 3 m, Listener 3 m; Statue 6 m, Statue 3 m)
- H22, desktop, before, seed 1, step 600: 1
- H22, desktop, after, seed 1, step 600: 1
- H23, desktop, before, seed 1, step 40: 1
- H23, desktop, before, seed 1, step 640: 1
- H23, desktop, after, seed 1, step 40: 1
- H23, desktop, after, seed 1, step 640: 1
- H15, desktop, before, seed 2, step 40: 1
- H15, desktop, after, seed 2, step 40: 1
- H16, desktop, before, seed 1, step 40: 1
- H16, desktop, before, seed 2, step 80: 1
- H16, desktop, after, seed 1, step 40: 1
- H16, desktop, after, seed 2, step 80: 1
- H6, desktop, before, seed 1, step 160: 1
- H6, desktop, after, seed 1, step 160: 1
- H11, desktop, before, seed 1, step 360: 4 (Lamplighter 6 m, Listener 6 m; Lamplighter 3 m, Listener 3 m; Statue 3 m; Statue 6 m)
- H11, desktop, after, seed 1, step 360: 2 (Lamplighter 6 m, Listener 6 m, Lamplighter 3 m, Listener 3 m; Statue 3 m, Statue 6 m)
- H13, quest, before, seed 1, step 400: 3 (Statue 6 m, Statue 3 m; Lamplighter 6 m, Listener 6 m; Lamplighter 3 m, Listener 3 m)
- H13, quest, after, seed 1, step 400: 2 (Lamplighter 6 m, Listener 6 m, Lamplighter 3 m, Listener 3 m; Statue 6 m, Statue 3 m)
- H22, quest, before, seed 1, step 600: 1
- H22, quest, after, seed 1, step 600: 1
- H23, quest, before, seed 1, step 40: 1
- H23, quest, before, seed 1, step 640: 1
- H23, quest, after, seed 1, step 40: 1
- H23, quest, after, seed 1, step 640: 1
- H15, quest, before, seed 2, step 40: 1
- H15, quest, after, seed 2, step 40: 1
- H16, quest, before, seed 1, step 40: 1
- H16, quest, before, seed 2, step 80: 1
- H16, quest, after, seed 1, step 40: 1
- H16, quest, after, seed 2, step 80: 1
- H6, quest, before, seed 1, step 160: 1
- H6, quest, after, seed 1, step 160: 1
- H11, quest, before, seed 1, step 360: 3 (Statue 6 m, Statue 3 m; Lamplighter 6 m, Listener 6 m; Lamplighter 3 m, Listener 3 m)
- H11, quest, after, seed 1, step 360: 2 (Lamplighter 6 m, Listener 6 m, Lamplighter 3 m, Listener 3 m; Statue 6 m, Statue 3 m)

## The Statue is turned back when it is let go

Ruled Dec 14, 4:28 AM MT. Before, a Statue that the tool had stood and let go waited on its plinth with the turn and the sway it was last drawn with, so the pictures of the Lamplighter's and the Listener's cells had a Statue on the plinth that the night never had, and a spot with the plinth in view had no one picture without the creature. Now `stand` in `src/game/game.js` keeps how the Statue is drawn at its first stand (`keep` in `src/creatures/standins.js`: its turn, its time and every joint) and puts it back when it is let go. For tests only: nothing calls it in a night that is played or filmed. As before, a stood creature stays asleep for the rest of that night. The picture of the Statue's own cell without the creature has no Statue in it, on the plinth or elsewhere: that is what leaving it out means, and it is not changed.

Measured at H11 and H13, the two spots where the kept pictures differed among themselves: the tool before the change on 9bf7b37 (`rowsBefore` of `theStatueTurnedBackWhenLetGo`) and after it (the cells of the table), the same seed, step and place.

The commands before the change:

- on 9bf7b37: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13 --only H11,H13 --hold --tag b-s1 --tier desktop`
- on 9bf7b37: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13 --only H11,H13 --hold --tag b-s1 --tier quest`

| spot, setting | | made on | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H13 Sheeted scaffold, desktop | before | 9bf7b37 | 139 (481) by 20.7, yes | 1611 (2925) by 31.1, yes | 103 (189) by 32.4, yes | 14 (78) by 21.9, yes | 263 (404) by 39.3, yes | 25 (53) by 26.5, yes |
| | after | 9bf7b37 | 139 (481) by 20.7, yes | 1612 (2931) by 31.1, yes | 103 (189) by 32.4, yes | 14 (78) by 21.9, yes | 263 (403) by 39.3, yes | 25 (53) by 26.5, yes |
| H13 Sheeted scaffold, quest | before | 9bf7b37 | 75 (423) by 27.4, yes | 1817 (3180) by 32.9, yes | 106 (205) by 35.5, yes | 16 (52) by 21.5, yes | 270 (432) by 42.8, yes | 27 (54) by 28.8, yes |
| | after | 9bf7b37 | 75 (423) by 27.4, yes | 1838 (3181) by 32.7, yes | 106 (205) by 35.5, yes | 16 (52) by 21.5, yes | 270 (432) by 42.8, yes | 27 (54) by 28.8, yes |
| H11 Sentry box, desktop | before | 9bf7b37 | 150 (819) by 17.6, yes | 799 (1533) by 27.2, yes | 390 (459) by 31.3, yes | 24 (237) by 15.8, NO | 1125 (1811) by 32.8, yes | 73 (118) by 24.2, yes |
| | after | 9bf7b37 | 150 (819) by 17.6, yes | 799 (1533) by 27.2, yes | 390 (459) by 31.3, yes | 24 (237) by 15.8, NO | 1125 (1811) by 32.8, yes | 73 (118) by 24.2, yes |
| H11 Sentry box, quest | before | 9bf7b37 | 162 (937) by 20.2, yes | 861 (1696) by 28.6, yes | 403 (477) by 34.9, yes | 14 (246) by 18.1, yes | 1225 (2044) by 36, yes | 81 (120) by 27.4, yes |
| | after | 9bf7b37 | 162 (937) by 20.2, yes | 861 (1696) by 28.6, yes | 403 (477) by 34.9, yes | 14 (246) by 18.1, yes | 1225 (2044) by 36, yes | 81 (120) by 27.4, yes |

Cells of the Lamplighter and the Listener that move by it (5 of 16; a cell moves when any figure of it differs: the squares that count, the squares that differ at all, the mean, the strongest 12, the twelfth strongest, the darker squares, the squares at 16 or more):

- H13 Sheeted scaffold, desktop, Lamplighter at 3 m: before 1611 (2925) by 31.1, yes, strongest 12 83.6; after 1612 (2931) by 31.1, yes, strongest 12 83.6; 1434 pixels of the picture without the creature differ
- H13 Sheeted scaffold, desktop, Lamplighter at 6 m: before 263 (404) by 39.3, yes, strongest 12 78.3; after 263 (403) by 39.3, yes, strongest 12 78.5; 1369 pixels of the picture without the creature differ
- H13 Sheeted scaffold, desktop, Listener at 6 m: before 25 (53) by 26.5, yes, strongest 12 37.2; after 25 (53) by 26.5, yes, strongest 12 37.1; 1369 pixels of the picture without the creature differ
- H13 Sheeted scaffold, quest, Lamplighter at 3 m: before 1817 (3180) by 32.9, yes, strongest 12 92.2; after 1838 (3181) by 32.7, yes, strongest 12 92.2; 564 pixels of the picture without the creature differ
- H13 Sheeted scaffold, quest, Lamplighter at 6 m: before 270 (432) by 42.8, yes, strongest 12 81.3; after 270 (432) by 42.8, yes, strongest 12 81.5; 459 pixels of the picture without the creature differ

Cells of the Lamplighter and the Listener that do not move: 11 of 16.

Cells of the Statue, which the change does not reach (it stands where the tool put it while it is measured), that differ between the two runs (0 of 8):

None.

Cells whose answer changes by it:

None.

One picture: of the 16 cells of the Lamplighter and the Listener, the picture without the creature is the same file as the picture of `--empty` at that seed and step in 0 before the change and in 16 after it. The Statue's own cells keep the picture with the Statue left out, which has no Statue on the plinth; where the plinth is in view that is a second picture, as said above.

## H11 and H12 on the night lights of the Armour hall (rooms-b-31, folded by play-44)

The tip mailed by the lead, Dec 14, 5:26 AM MT: 7a870e8 holds rooms-b-31 (the Armour hall with one more night light for H11, on the west wall 3.4 m up, and one for H12, on the south wall 2.8 m up; STATED by the lead from room builder B) and its fold into data/rooms.json (play-44) (my tip 69cef4b is the merge of 9d20d8c with build 7a870e8; no file outside kit/, deliver/ and out/ differs between 7a870e8 and 17ef3d5, so the built files and the data are those of 17ef3d5 (rooms-b-31 and its fold by play-44)). Before: the table's rows as they stood (H11 on 9bf7b37, measured in this bundle with the tool that turns the Statue back; H12 on the build named in its rows). After: on 7a870e8, the same tool, the same seed and step, the tool's own places (H16 at 3 m by hand at the same place as before, marked in the cells). Also measured again there, because their picture without the creature differs (the next section): H8, H13, H14, H16.

| spot, setting | | made on | the night held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H11 Sentry box, desktop | before | 9bf7b37 | seed 1, step 360 | 150 (819) by 17.6, yes | 799 (1533) by 27.2, yes | 390 (459) by 31.3, yes | 24 (237) by 15.8, NO | 1125 (1811) by 32.8, yes | 73 (118) by 24.2, yes |
| | after | 7a870e8 | seed 1, step 360 | 151 (846) by 17.5, yes | 785 (1592) by 27.2, yes | 384 (456) by 30.5, yes | 24 (238) by 15.8, NO | 1125 (1847) by 32.3, yes | 73 (118) by 24.2, yes |
| H11 Sentry box, quest | before | 9bf7b37 | seed 1, step 360 | 162 (937) by 20.2, yes | 861 (1696) by 28.6, yes | 403 (477) by 34.9, yes | 14 (246) by 18.1, yes | 1225 (2044) by 36, yes | 81 (120) by 27.4, yes |
| | after | 7a870e8 | seed 1, step 360 | 162 (954) by 20.2, yes | 843 (1652) by 28.4, yes | 393 (476) by 33.9, yes | 14 (246) by 18.1, yes | 1222 (1985) by 35.1, yes | 81 (120) by 27.4, yes |
| H12 Campaign tent, desktop | before | 606cd11 | seed 2, step 120 | 140 (934) by 18.6, yes | 196 (1003) by 35.9, yes | 77 (324) by 42.3, yes | 18 (163) by 19.8, yes | 1375 (3183) by 24.5, yes | 17 (82) by 42, yes |
| | after | 7a870e8 | seed 2, step 120 | 203 (977) by 23.4, yes | 156 (1006) by 38, yes | 184 (400) by 23.3, yes | 19 (163) by 19.7, yes | 1211 (3208) by 23.4, yes | 17 (88) by 42, yes |
| H12 Campaign tent, quest | before | 606cd11 | seed 2, step 120 | 163 (960) by 20.8, yes | 218 (979) by 34.1, yes | 89 (343) by 40.9, yes | 23 (177) by 20.7, yes | 1559 (3555) by 25.2, yes | 25 (86) by 35.4, yes |
| | after | 7a870e8 | seed 2, step 120 | 216 (999) by 26.5, yes | 200 (979) by 32.4, yes | 214 (408) by 24.1, yes | 25 (177) by 20.4, yes | 1366 (3501) by 23.7, yes | 26 (90) by 34.5, yes |
| H8 Cleaner's cupboard, desktop | before | 0f85955 | seed 1, step 240 | 263 (923) by 47.8, yes | 632 (1888) by 53.3, yes | 152 (325) by 33.6, yes | 100 (216) by 62.6, yes | 1479 (2949) by 29.9, yes | 24 (97) by 37.1, yes |
| | after | 7a870e8 | seed 1, step 240 | 263 (923) by 47.8, yes | 632 (1888) by 53.3, yes | 152 (325) by 33.6, yes | 100 (216) by 62.6, yes | 1479 (2949) by 29.9, yes | 24 (97) by 37.1, yes |
| H8 Cleaner's cupboard, quest | before | 0f85955 | seed 1, step 240 | 282 (969) by 46.5, yes | 645 (1751) by 54.2, yes | 163 (328) by 34.8, yes | 100 (224) by 63.2, yes | 1650 (3009) by 30.6, yes | 34 (98) by 32.2, yes |
| | after | 7a870e8 | seed 1, step 240 | 282 (969) by 46.5, yes | 645 (1751) by 54.2, yes | 163 (328) by 34.8, yes | 100 (224) by 63.2, yes | 1650 (3009) by 30.6, yes | 34 (98) by 32.2, yes |
| H13 Sheeted scaffold, desktop | before | 9bf7b37 | seed 1, step 400 | 139 (481) by 20.7, yes | 1612 (2931) by 31.1, yes | 103 (189) by 32.4, yes | 14 (78) by 21.9, yes | 263 (403) by 39.3, yes | 25 (53) by 26.5, yes |
| | after | 7a870e8 | seed 1, step 400 | 139 (481) by 20.7, yes | 1612 (2932) by 31.1, yes | 103 (189) by 32.4, yes | 14 (78) by 21.9, yes | 263 (403) by 39.3, yes | 25 (53) by 26.5, yes |
| H13 Sheeted scaffold, quest | before | 9bf7b37 | seed 1, step 400 | 75 (423) by 27.4, yes | 1838 (3181) by 32.7, yes | 106 (205) by 35.5, yes | 16 (52) by 21.5, yes | 270 (432) by 42.8, yes | 27 (54) by 28.8, yes |
| | after | 7a870e8 | seed 1, step 400 | 75 (423) by 27.4, yes | 1838 (3178) by 32.7, yes | 106 (205) by 35.5, yes | 16 (52) by 21.5, yes | 270 (432) by 42.8, yes | 27 (54) by 28.8, yes |
| H14 The crate the bronze came in, desktop | before | 394bc3a | seed 2, step 160 | 132 (636) by 17.8, yes | 180 (659) by 38.5, yes | 156 (389) by 38.8, yes | 0 (206) by 0, NO | 961 (2046) by 34.8, yes | 18 (99) by 38.6, yes |
| | after | 7a870e8 | seed 2, step 160 | 132 (636) by 17.8, yes | 180 (659) by 38.5, yes | 156 (389) by 38.8, yes | 0 (206) by 0, NO | 961 (2046) by 34.8, yes | 18 (99) by 38.6, yes |
| H14 The crate the bronze came in, quest | before | 394bc3a | seed 2, step 160 | 65 (649) by 21.9, yes | 203 (701) by 37.3, yes | 178 (388) by 39.1, yes | 0 (235) by 0, NO | 1034 (2246) by 36.6, yes | 24 (102) by 35, yes |
| | after | 7a870e8 | seed 2, step 160 | 65 (649) by 21.9, yes | 203 (701) by 37.3, yes | 178 (388) by 39.1, yes | 0 (235) by 0, NO | 1034 (2246) by 36.6, yes | 24 (102) by 35, yes |
| H16 Inside the wolf diorama, desktop | before | 9bf7b37 | seed 1, step 40; seed 2, step 80 | 498 (933) by 19.1, yes (by hand) | 225 (1156) by 34.7, yes (by hand) | 132 (415) by 34.7, yes (by hand) | 0 (0) by 0, not in the picture | 405 (1560) by 20.8, yes | 0 (12) by 0, NO |
| | after | 7a870e8 | seed 1, step 40; seed 2, step 80 | 498 (933) by 19.1, yes (by hand) | 225 (1156) by 34.7, yes (by hand) | 132 (415) by 34.7, yes (by hand) | 0 (0) by 0, not in the picture | 405 (1560) by 20.8, yes | 0 (12) by 0, NO |
| H16 Inside the wolf diorama, quest | before | 9bf7b37 | seed 1, step 40; seed 2, step 80 | 417 (940) by 17.2, yes (by hand) | 261 (1152) by 32.5, yes (by hand) | 172 (417) by 32.3, yes (by hand) | 0 (0) by 0, not in the picture | 472 (1810) by 22.5, yes | 0 (13) by 0, NO |
| | after | 7a870e8 | seed 1, step 40; seed 2, step 80 | 417 (940) by 17.2, yes (by hand) | 261 (1152) by 32.5, yes (by hand) | 172 (417) by 32.3, yes (by hand) | 0 (0) by 0, not in the picture | 472 (1810) by 22.5, yes | 0 (13) by 0, NO |

Cells whose answer by the line changes:

None.

Cells whose reading for step 8 changes:

None.

Of 72 cells, 49 are the same to the last figure before and after (place, seed, step, squares that count, squares that differ at all, mean). Not the same:

- H12, desktop, Statue at 6 m: 18 (163) by 19.8 on 606cd11; 19 (163) by 19.7 on 7a870e8
- H12, desktop, Lamplighter at 6 m: 1375 (3183) by 24.5 on 606cd11; 1211 (3208) by 23.4 on 7a870e8
- H12, desktop, Listener at 6 m: 17 (82) by 42 on 606cd11; 17 (88) by 42 on 7a870e8
- H12, desktop, Statue at 3 m: 140 (934) by 18.6 on 606cd11; 203 (977) by 23.4 on 7a870e8
- H12, desktop, Lamplighter at 3 m: 196 (1003) by 35.9 on 606cd11; 156 (1006) by 38 on 7a870e8
- H12, desktop, Listener at 3 m: 77 (324) by 42.3 on 606cd11; 184 (400) by 23.3 on 7a870e8
- H11, desktop, Lamplighter at 6 m: 1125 (1811) by 32.8 on 9bf7b37; 1125 (1847) by 32.3 on 7a870e8
- H11, desktop, Statue at 3 m: 150 (819) by 17.6 on 9bf7b37; 151 (846) by 17.5 on 7a870e8
- H11, desktop, Lamplighter at 3 m: 799 (1533) by 27.2 on 9bf7b37; 785 (1592) by 27.2 on 7a870e8
- H11, desktop, Listener at 3 m: 390 (459) by 31.3 on 9bf7b37; 384 (456) by 30.5 on 7a870e8
- H13, desktop, Lamplighter at 3 m: 1612 (2931) by 31.1 on 9bf7b37; 1612 (2932) by 31.1 on 7a870e8
- H11, desktop, Statue at 6 m: 24 (237) by 15.8 on 9bf7b37; 24 (238) by 15.8 on 7a870e8
- H12, quest, Statue at 6 m: 23 (177) by 20.7 on 606cd11; 25 (177) by 20.4 on 7a870e8
- H12, quest, Lamplighter at 6 m: 1559 (3555) by 25.2 on 606cd11; 1366 (3501) by 23.7 on 7a870e8
- H12, quest, Listener at 6 m: 25 (86) by 35.4 on 606cd11; 26 (90) by 34.5 on 7a870e8
- H12, quest, Statue at 3 m: 163 (960) by 20.8 on 606cd11; 216 (999) by 26.5 on 7a870e8
- H12, quest, Lamplighter at 3 m: 218 (979) by 34.1 on 606cd11; 200 (979) by 32.4 on 7a870e8
- H12, quest, Listener at 3 m: 89 (343) by 40.9 on 606cd11; 214 (408) by 24.1 on 7a870e8
- H11, quest, Lamplighter at 6 m: 1225 (2044) by 36 on 9bf7b37; 1222 (1985) by 35.1 on 7a870e8
- H11, quest, Statue at 3 m: 162 (937) by 20.2 on 9bf7b37; 162 (954) by 20.2 on 7a870e8
- H11, quest, Lamplighter at 3 m: 861 (1696) by 28.6 on 9bf7b37; 843 (1652) by 28.4 on 7a870e8
- H11, quest, Listener at 3 m: 403 (477) by 34.9 on 9bf7b37; 393 (476) by 33.9 on 7a870e8
- H13, quest, Lamplighter at 3 m: 1838 (3181) by 32.7 on 9bf7b37; 1838 (3178) by 32.7 on 7a870e8

Pixels of the picture without the creature that differ before and after (of 518400): H8, desktop, the cells at 3 m: 22; H8, desktop, the cells at 6 m: 22; H8, quest, the cells at 3 m: 64; H8, quest, the cells at 6 m: 64; H11, desktop, the cells at 3 m: 216876, 216901; H11, desktop, the cells at 6 m: 216876, 216901; H11, quest, the cells at 3 m: 200806; H11, quest, the cells at 6 m: 200806; H12, desktop, the cells at 3 m: 147882; H12, desktop, the cells at 6 m: 147882; H12, quest, the cells at 3 m: 91242; H12, quest, the cells at 6 m: 91242; H13, desktop, the cells at 3 m: 1840, 1853; H13, desktop, the cells at 6 m: 1840, 1853; H13, quest, the cells at 3 m: 2677, 2678; H13, quest, the cells at 6 m: 2677, 2678; H14, desktop, the cells at 3 m: 4041; H14, desktop, the cells at 6 m: 4041; H14, quest, the cells at 3 m: 5432; H14, quest, the cells at 6 m: 5432; H16, desktop, the cells at 3 m: 258; H16, desktop, the cells at 6 m: 274; H16, quest, the cells at 3 m: 378; H16, quest, the cells at 6 m: 378.

## The spots joined to the Armour hall by the picture (rooms-b-31, folded by play-44)

By the rule of the joined rooms: the Armour hall's built files and its record changed, so one join out are H8, H9 and H10 (Service corridor, door D10), H13 and H14 (Sculpture court, arch D15) and H15 and H16 (Great Hall, arch D13). The picture without the creature was taken with `--empty` on 7a870e8 at the seed and step of the table's rows and held against the kept picture of those rows (for H13, H15 and H16 the rows of night-33 above).

The commands:

- on 7a870e8: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13 --only H8,H9,H10,H13 --empty --hold --tag ek-s1 --tier desktop`
- on 7a870e8: `node tools/madeout.mjs --hides H2,H3,H5,H6,H7,H8,H9,H10,H11,H13 --only H8,H9,H10,H13 --empty --hold --tag ek-s1 --tier quest`
- on 7a870e8: `node tools/madeout.mjs --hides H1,H4,H12,H14,H18 --only H14 --empty --hold --tag ek-s2 --tier desktop`
- on 7a870e8: `node tools/madeout.mjs --hides H1,H4,H12,H14,H18 --only H14 --empty --hold --tag ek-s2 --tier quest`
- on 7a870e8: `node tools/madeout.mjs --hides H15,H16,H21 --only H15,H16 --empty --hold --tag ek-hall --tier desktop`
- on 7a870e8: `node tools/madeout.mjs --hides H15,H16,H21 --only H15,H16 --empty --hold --tag ek-hall --tier quest`
- on 7a870e8: `node tools/madeout.mjs --hides H16 --empty --hold --tag ek-H16 --tier desktop`
- on 7a870e8: `node tools/madeout.mjs --hides H16 --empty --hold --tag ek-H16 --tier quest`

| spot | room | seed, step | rows made on | desktop | Quest |
| --- | --- | --- | --- | --- | --- |
| H8 Cleaner's cupboard | Service corridor | seed 1, step 240 | 0f85955 | 22 pixels differ | 64 pixels differ |
| H9 Trolley under a dust sheet | Service corridor | seed 1, step 280 | 0f85955 | the same | the same |
| H10 Riser cupboard | Service corridor | seed 1, step 320 | 0f85955 | the same | the same |
| H13 Sheeted scaffold | Sculpture court | seed 1, step 400 | 9bf7b37 | 1840 to 4176 pixels differ | 2677 to 4250 pixels differ |
| H14 The crate the bronze came in | Sculpture court | seed 2, step 160 | 394bc3a | 4041 pixels differ | 5432 pixels differ |
| H15 Hollow tree trunk | Great Hall | seed 2, step 40 | 9bf7b37 | the same | the same |
| H16 Inside the wolf diorama | Great Hall | seed 1, step 40 | 9bf7b37 | 258 pixels differ | 378 pixels differ |
| H16 Inside the wolf diorama | Great Hall | seed 2, step 80 | 9bf7b37 | 274 pixels differ | 378 pixels differ |

Stood by the picture alone on 7a870e8 (the same file on both settings at every seed and step of its rows; the rows stand without being measured again): H9, H10, H15. The picture differs: H8, H13, H14, H16. Measured again on 7a870e8, in the section above: H8, H13, H14, H16.

## The 14 spots of the Loading dock, the Great Hall and their joined rooms by the picture (rooms-b-32, rooms-c-27, not yet folded)

Build 8d5ef64 changes the built files of the Loading dock (rooms-b-32: the roller door alarm of the fault J5 in rough form) and of the Great Hall (rooms-c-27: the trunk of H15 as a broken trunk); STATED by the lead's merges, and MEASURED by `git diff` that the files of the two rooms differ between 7a870e8 and 8d5ef64. Their fold into data/rooms.json (play-49) is not on 8d5ef64. By the rule of the joined rooms the spots are those of the two rooms and of each room joined to one of them: H1 and H2 (Loading dock), H3 and H4 (Storage, door D6), H8, H9 and H10 (Service corridor, doors D1 and D11), H15 and H16 (Great Hall), H11 and H12 (Armour hall, arch D13), H17 and H18 (Antiquities, arch D14) and H21 (Lobby, arch D16). Ruled Dec 14, 7:19 AM MT: on the merged tip the picture without the creature of each of the 14 is held against the kept one and the ones that differ are named; they are measured once, on the build that holds the fold. No cell of the table is made on 8d5ef64.

The commands:

- on 8d5ef64: `node tools/madeout.mjs --hides all --only H1,H2,H4,H8,H9,H10,H11,H12,H17,H18 --empty --hold --tag el-all --tier desktop`
- on 8d5ef64: `node tools/madeout.mjs --hides all --only H1,H2,H4,H8,H9,H10,H11,H12,H17,H18 --empty --hold --tag el-all --tier quest`
- on 8d5ef64: `node tools/madeout.mjs --hides H15,H16,H21 --empty --hold --tag el-s2 --tier desktop`
- on 8d5ef64: `node tools/madeout.mjs --hides H15,H16,H21 --empty --hold --tag el-s2 --tier quest`
- on 8d5ef64: `node tools/madeout.mjs --hides H3 --empty --hold --tag el-H3 --tier desktop`
- on 8d5ef64: `node tools/madeout.mjs --hides H3 --empty --hold --tag el-H3 --tier quest`
- on 8d5ef64: `node tools/madeout.mjs --hides H16 --empty --hold --tag el-H16 --tier desktop`
- on 8d5ef64: `node tools/madeout.mjs --hides H16 --empty --hold --tag el-H16 --tier quest`
- on 8d5ef64: `node tools/madeout.mjs --hides H17 --empty --hold --tag el-H17 --tier desktop`
- on 8d5ef64: `node tools/madeout.mjs --hides H17 --empty --hold --tag el-H17 --tier quest`

| spot | room | seed, step | rows made on | desktop | Quest |
| --- | --- | --- | --- | --- | --- |
| H1 Crate with a loose side | Loading dock | seed 2, step 40 | 17502ad | 1234 pixels differ | 735 pixels differ |
| H2 Under the delivery van | Loading dock | seed 1, step 40 | 8492ef8 | 21 pixels differ | 52 pixels differ |
| H3 Wardrobe | Storage | seed 1, step 40 | a7436de | the same | the same |
| H4 Among the sheeted figures | Storage | seed 2, step 80 | 394bc3a | the same | the same |
| H8 Cleaner's cupboard | Service corridor | seed 1, step 240 | 7a870e8 | the same | the same |
| H9 Trolley under a dust sheet | Service corridor | seed 1, step 280 | 0f85955 | 769 pixels differ | 1028 pixels differ |
| H10 Riser cupboard | Service corridor | seed 1, step 320 | 0f85955 | the same | the same |
| H11 Sentry box | Armour hall | seed 1, step 360 | 7a870e8 | 0 to 516 pixels differ | 0 to 275 pixels differ |
| H12 Campaign tent | Armour hall | seed 2, step 120 | 7a870e8 | the same | the same |
| H15 Hollow tree trunk | Great Hall | seed 2, step 40 | 9bf7b37 | 15580 pixels differ | 25287 pixels differ |
| H16 Inside the wolf diorama | Great Hall | seed 1, step 40 | 7a870e8 | 938 pixels differ | 1857 pixels differ |
| H16 Inside the wolf diorama | Great Hall | seed 2, step 80 | 7a870e8 | 948 pixels differ | 1857 pixels differ |
| H17 Upright sarcophagus | Antiquities | seed 1, step 40 | d235f27 | 2 pixels differ | the same |
| H17 Upright sarcophagus | Antiquities | seed 1, step 520 | d235f27 | the same | the same |
| H18 Gilded shrine in the tomb | Antiquities | seed 2, step 200 | 394bc3a | the same | the same |
| H21 Cloakroom rail | Lobby | seed 2, step 120 | d235f27 | 237 pixels differ | 254 pixels differ |

The same on 8d5ef64 (the same file on both settings at every seed and step of its rows; the rows stand): H3, H4, H8, H10, H12, H18. The picture differs, the rows wait for the build with the fold and are not measured on 8d5ef64: H1, H2, H9, H11, H15, H16, H17, H21.

## The short run (`--only`) beside the whole sequence

`tools/madeout.mjs --only` goes into the spots of the sequence that are not named, holds the night at their step and leaves them without a picture, so a spot late in the sequence is held at its own step in a few minutes. Whether that gives the same instant was measured, not taken for granted: H17 (seed 1, step 520, the thirteenth spot) with `--only H17` on 8492ef8 (run on team/night a62e0a5, my merge of 8492ef8 (the game's files of 2bfaecc), with the --only option of tools/madeout.mjs in the working tree, committed right after as it was run), beside the cells the whole sequence gave on the same files, both settings, 3 m and 6 m, the tool's own places.

Of 12 cells, 12 are the same to the last figure (place, seed, step, squares that count, squares that differ at all, mean). The rows are in `rowsOfTheShortRunBesideTheWholeRun`. Measured for H17 only; rows taken with `--only` say `shortRun`.

## H17 at 3 m by hand at the hand-play checker's place

Asked by the lead, Dec 13, 11:29 PM MT. The stand-ins stood by hand at (44.87, 27): 3 m from the spot, -40 degrees off the middle of the view, free floor: yes, a clear line from the way in over free floor: yes. On 8492ef8, at the instant of the table's cell (seed 1, step 520), taken with `--only H17`. Beside it the table's cell, at the tool's own place ([48.73, 27], 40 degrees off). Not part of the table.

Why the two places differ: the tool asks the middle of the view first and then either side in steps of 5 degrees, the plus side of a step before its minus side. From H17 at 3 m no place nearer the middle than 40 degrees is free with a clear line; at 40 degrees both sides are, and the tool takes plus 40 because it asks it first. (44.87, 27) is the minus side of the same step: the place the tool would ask next. The rule of the tool is not changed.

| setting | place | Statue 3 m | Lamplighter 3 m | Listener 3 m |
| --- | --- | --- | --- | --- |
| desktop | by hand, (44.87, 27) | 973 (2004) by 32.7, yes | 179 (775) by 48.6, yes | 149 (546) by 29.6, yes |
| | the tool's own place | 0 (1318) by 0, NO | 188 (1952) by 64.2, yes | 296 (610) by 25, yes |
| quest | by hand, (44.87, 27) | 1527 (2139) by 33.1, yes | 241 (825) by 42.9, yes | 249 (583) by 27.8, yes |
| | the tool's own place | 0 (1812) by 0, NO | 333 (1970) by 45.3, yes | 351 (640) by 31.3, yes |

## How far the measure repeats, a third time

To bring the night to step 400 for H13 and to step 520 for H17, the tool went through H2, H3, H5, H6, H7, H8, H9, H10, H11, H15 and H16 again on 8492ef8, and took H17 at 6 m at step 520 as well. A cell is laid beside the table's only where the table's cell is the tool's own place, at the same place and the same instant (seed and step). H5, H8, H9 and H10 are laid beside the rows before rooms-c-23 and rooms-c-22, which were the table's when this run was made. The rows are in `rowsTakenAgainOnTheBuildOfPlay38`, not in the table.

Of 138 cells taken again, 96 have a row of the tool's own in the table at the same place and the same instant to lay beside (42 have none: H3 12, H15 12, H16 12, H17 6). Of the 96: 89 the same to the last figure; the squares that count differ by at most 1, the mean difference by at most 0.2, the squares that differ at all by at most 6; answers that changed: H11, desktop, Statue at 6 m: in the table 23 (237) by 16 on 606cd11; again 24 (237) by 15.8.

H11, desktop, Statue at 6 m is at the line. No file of its room, the Armour hall, differs between 606cd11 and 8492ef8 (git diff --stat over data, public, src and config: the dock, Storage, Antiquities, the Sculpture court, data/rooms.json and four lines of src/sim/night.js). One square more counts and the mean falls from 16 to 15.8, under the line of 16. When this run was made the table kept its row of 606cd11 (yes). Ruled Dec 14, 1:38 AM MT: the table holds the newer row of 8492ef8 (NO), marked at the line, and the row of 606cd11 is kept in `rowsKeptOlder`. Ruled Dec 14, 2:58 AM MT: the cell counts as made out for step 8 by the second answer, which is clear of its own line on both rows.

## Others' rows of the same cells, laid beside

- From under the delivery van (H2), desktop, the hand-play checker (STATED by it as MEASURED, three runs alike, its note 1905; given to me by the lead, Dec 13, 8:12 PM MT): Statue 3 m 13 by 18, Listener 3 m 69 by 15.9, Statue 6 m 4 by 17.7, Listener 6 m 31 by 15.9. Mine on dd7fb4c, the same places: 12 by 18.3, 68 by 16.7, 4 by 17.6, 30 by 16.7. The squares agree to one; the Listener's mean differs by 0.8 and the bar of 16 lies between the two, so the Listener at 3 m and at 6 m is made out by my rows and not by the checker's. Not chased, by the lead's word.
- From the wardrobe (H3), the Statue at about 3 m, the VR builder in the emulated headset (STATED by it as MEASURED, its whole run on dd7fb4c; given to me by the lead, Dec 13, 8:12 PM MT): 931 and 1,095 squares by 36.5 and 43.1, made out, at 2.7 m and 45 degrees off. Mine: 0 squares that count of 671 that differ (desktop), 0 of 1,168 (Quest setting), NO. The two are not the same place. MEASURED by a call of the hand-play checker's own placesFor (tools/play-hidestood.mjs, which the headset tool says it uses) on this map: its place is (14.61, 9.51), plus 45 degrees, where the pool of the Storage night light falls in the view; mine is (15.0, 5.67), minus 40 degrees, on the dark side, 3.86 m from it. My tool does not take (14.61, 9.51): it wants free floor 0.3 m to each side of the place, which is not there, and it tries 3 m and 6 m up to 40 degrees. My rows at the headset tool's place, by hand, on 4d33d90 (MEASURED; 2.7 m from the spot, 45 degrees off, free floor: yes; seed 1, step 40): desktop Statue 1814 (3173) by 41.8, yes; Lamplighter 498 (1656) by 32.2, yes; Listener 142 (338) by 27.3, yes. Quest setting Statue 2196 (3008) by 50.3, yes; Lamplighter 654 (1681) by 32.4, yes; Listener 163 (420) by 33.5, yes. The headset's squares are counted in a picture of 800 by 800 an eye and mine in one of 960 by 540 with the band 14, 20, 82, 88 over it, so the counts are not of one size of picture. The same again on 042cec7, which has the wardrobe shaped (rooms-c-21), the same seed and step: desktop Statue 1796 (3167) by 41.8, yes; Lamplighter 455 (1652) by 33.5, yes; Listener 142 (351) by 27.3, yes. Quest setting Statue 2200 (2996) by 49.9, yes; Lamplighter 615 (1695) by 32.8, yes; Listener 164 (450) by 33.4, yes. And on a7436de, which has Storage folded into data/rooms.json, the same seed and step: desktop Statue 1796 (3167) by 41.8, yes; Lamplighter 455 (1652) by 33.5, yes; Listener 142 (351) by 27.3, yes. Quest setting Statue 2200 (2996) by 49.9, yes; Lamplighter 615 (1695) by 32.8, yes; Listener 164 (450) by 33.4, yes.

## How far the measure repeats

To bring the night to the same step as before for H7 and for H21, the tool went through H5 and H6, and through H15 and H16, again on dd7fb4c. Their rooms are not changed by dd7fb4c. So these cells were taken twice, the same seed, the same step, the same place, some hours apart; the second taking is not part of the table.

| spot, setting | | the night held at | Statue 3 m | Lamplighter 3 m | Listener 3 m | Statue 6 m | Lamplighter 6 m | Listener 6 m |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| H5 Spray booth, desktop | first | seed 1, step 120 | 151 (986) by 21.4, yes | 461 (1855) by 25.4, yes | 119 (369) by 31.2, yes | 7 (200) by 23.4, NO | 1199 (2830) by 27.5, yes | 23 (92) by 32.8, yes |
| | second | seed 1, step 120 | 151 (986) by 21.4, yes | 461 (1854) by 25.4, yes | 119 (369) by 31.2, yes | 7 (200) by 23.4, NO | 1199 (2830) by 27.5, yes | 23 (92) by 32.8, yes |
| H5 Spray booth, quest | first | seed 1, step 120 | 163 (1025) by 24.4, yes | 595 (1946) by 25.1, yes | 148 (380) by 29.9, yes | 7 (221) by 26.4, NO | 1306 (3065) by 28.5, yes | 40 (94) by 26, yes |
| | second | seed 1, step 120 | 163 (1025) by 24.4, yes | 595 (1946) by 25.1, yes | 148 (380) by 29.9, yes | 7 (221) by 26.4, NO | 1304 (3062) by 28.5, yes | 40 (94) by 26, yes |
| H6 Staff locker, desktop | first | seed 1, step 160 | 111 (943) by 22, yes | 473 (1079) by 39.7, yes | 184 (394) by 25.4, yes | 6 (219) by 18.5, NO | 982 (2121) by 36, yes | 15 (93) by 34.7, yes |
| | second | seed 1, step 160 | 111 (943) by 22, yes | 473 (1079) by 39.7, yes | 184 (394) by 25.4, yes | 6 (219) by 18.5, NO | 982 (2121) by 36, yes | 15 (93) by 34.7, yes |
| H6 Staff locker, quest | first | seed 1, step 160 | 120 (971) by 25.1, yes | 483 (1083) by 42, yes | 229 (398) by 25.2, yes | 6 (228) by 20.7, NO | 1034 (2208) by 37.3, yes | 23 (96) by 28.7, yes |
| | second | seed 1, step 160 | 120 (971) by 25.1, yes | 483 (1083) by 42, yes | 229 (398) by 25.2, yes | 6 (228) by 20.7, NO | 1034 (2208) by 37.3, yes | 23 (96) by 28.7, yes |
| H15 Hollow tree trunk, desktop | first | seed 2, step 40 | 30 (855) by 42.4, yes | 477 (2474) by 25.5, yes | 114 (419) by 36.1, yes | 17 (206) by 33.9, yes | 1789 (3409) by 29.4, yes | 23 (96) by 34.4, yes |
| | second | seed 2, step 40 | 30 (855) by 42.4, yes | 477 (2474) by 25.5, yes | 114 (419) by 36.1, yes | 17 (206) by 33.9, yes | 1789 (3409) by 29.4, yes | 23 (96) by 34.4, yes |
| H15 Hollow tree trunk, quest | first | seed 2, step 40 | 31 (900) by 45.8, yes | 779 (2630) by 22.8, yes | 131 (424) by 36.1, yes | 18 (223) by 35.8, yes | 1910 (3702) by 31.4, yes | 25 (99) by 35.4, yes |
| | second | seed 2, step 40 | 31 (900) by 45.8, yes | 779 (2630) by 22.8, yes | 131 (424) by 36.1, yes | 18 (223) by 35.8, yes | 1910 (3702) by 31.4, yes | 25 (99) by 35.4, yes |
| H16 Inside the wolf diorama, desktop | first | seed 2, step 80 | 498 (933) by 19.1, yes (by hand) | 225 (1156) by 34.7, yes (by hand) | 132 (415) by 34.7, yes (by hand) | 0 (0) by 0, not in the picture | 405 (1560) by 20.8, yes | 0 (12) by 0, NO |
| | second | seed 2, step 80 | no place | no place | no place | 0 (0) by 0, not in the picture | 405 (1560) by 20.8, yes | 0 (12) by 0, NO |
| H16 Inside the wolf diorama, quest | first | seed 2, step 80 | 417 (940) by 17.2, yes (by hand) | 261 (1152) by 32.5, yes (by hand) | 172 (417) by 32.3, yes (by hand) | 0 (0) by 0, not in the picture | 472 (1810) by 22.5, yes | 0 (13) by 0, NO |
| | second | seed 2, step 80 | no place | no place | no place | 0 (0) by 0, not in the picture | 472 (1810) by 22.5, yes | 0 (13) by 0, NO |

Of 42 cells taken twice at the same place: the squares that count differ by at most 2, the mean difference by at most 0.0; answers that changed: none.

## What this table does not hold yet

- The spots whose picture without the creature differs on 8d5ef64 from the kept one of their rows (H1, H2, H9, H11, H15, H16, H17, H21): ruled Dec 14, 7:19 AM MT, they are measured once, on the build that holds the fold of the Loading dock and the Great Hall into data/rooms.json (play-49), not on 8d5ef64. Until then their rows stand as made on the build each names, which is before rooms-b-32 and rooms-c-27; they are not rows of 8d5ef64. See the section of the 14 spots.
- H15 and H16 once more: ruled Dec 14, 4:28 AM MT, when the last of the three bundles of the Great Hall and its fold are on build, not after each. H15 stands on 9bf7b37 (its picture without the creature is the same on 7a870e8); H16 is measured on 7a870e8 in this bundle, because the night lights of the Armour hall show from it through the arch D13 and its picture differs, which is the rule of the joined rooms and not one of the three bundles of the Great Hall.
- H16 at 6 m: the tool's own place is 25 degrees off the view and the Statue is not in the picture there; a place 6 m straight ahead along the view is not taken.
