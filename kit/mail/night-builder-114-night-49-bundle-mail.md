# Night builder: night-49, the part pass of mail 446 point 3, J8 in the list of the hand's light, the door of J7 not counted

Written 8:52 PM MT, Dec 15. HIGH: a finished step. Attached: night-49.bundle and this file.

## The mail (text copy)

night-49, tip 904cb91, which holds build 507d42a. Three commits and the merge:

- 58f72d2: the check of the hand's light marks the door of J7 recorded and not counted (mail 484).
- 61615ca: J8 in stage.tellLight.hand.codes (the list alone).
- 3211d3b: the held table with the part pass, from 6ef84d7 to 854d039: 18 spots (H6 to H23) by the picture, 16 measured again, 192 cells. MEASURED: 159 the same to the last figure; three cells of H15 go from NO to yes, four of H15 now count for step 8, none the other way.
- 904cb91: merge of build 507d42a.

Last lines: HAND LIGHT PASS 7 of 7 (J7, J8, J1, both settings); PARTS PASS 16 of 16 (J8); TELL LIGHT PASS 12 of 12 (both); SMOKE PASS; DETERMINISM PASS, the five hashes of build; balance diff +0 three times; ALIVE PASS; probe 185 of 200; gate fails on the branch line only.

To know: the Quest run of the long line ended early at H23 (a picture timed out, cause UNKNOWN). Its 64 cells are read from the lines it printed; the six spots it did not reach were run again. Marked in the table.

Needs a ruling: none. config/rules.json changed (the list), so the long list is yours. Next: 491-1, then 491-2.

## The commits

| commit | what it does |
| --- | --- |
| 58f72d2 | tools/handlight.mjs: the case door of J7 is told in its row with its numbers and marked `counted: false`; the check does not fail by the door alone; the last line names it ("recorded and not counted: case_door@J7"). The key of J7 counts as before. No number of the light changes (mail 484). |
| 61615ca | config/rules.json: `stage.tellLight.hand.codes` is J1, J7, J8, J11, J12, with a sentence in the note. candela 0.5, reach 2.5, out 0.3 as they were. By the plain reading of mail 446 points 1 and 2: a fault whose parts move and whose part is not made out without the light. It can go out again if room builder C's cure of the latch (piece 472-1) makes the latch read by itself. |
| 3211d3b | out/hides-held.json, out/hides-held.md: the part pass (below). |
| 904cb91 | the merge of origin/build 507d42a (two parents; the message carries the trailer once). |

## The part pass (mail 446 point 3)

- From which commit to which: 6ef84d7 (the build of the whole pass) to 854d039.
- Made on tip bc34964, which holds build 854d039, the pushed build when the pass began at 5:08 PM MT. It is finished on that tip though build moved (mail 320 point 4): to 8e52e6b at 5:20 PM, 52b4663, a0c656d, 507d42a after. A first start at 4:38 PM MT on c621676 was stopped for night-48b and thrown away.
- Rooms whose built files changed (MEASURED, git diff of public/rooms and data/rooms): the Armour hall (H11, H12), the Great Hall (H15, H16), the Security office (H22), the Paintings gallery (H19, H20), the Restrooms (H23); and by their records alone, taken by the letter of the rule as changed: Antiquities (H17, H18) and the Plant room (H7).
- Taken as joined by an arch or a door (MEASURED, the doors of data/map.json): the Service corridor (H8, H9, H10), the Sculpture court (H13, H14), the Lobby (H21), the Staff room (H6).
- Not covered: the Loading dock, Storage, the Workshop (H1 to H5).
- The picture without the creature, at the seed and step of the table's rows, both settings: the same file on both settings for H6, H7, H10; it differs for H8, H9, H11 to H23 (15 spots).
- Measured again, all six cells on both settings: H7 (a changed room, by the letter) and the 15 that differ: 16 spots, 192 cells. Stood by the picture alone: H6 and H10.
- Result (MEASURED): 159 of 192 cells the same to the last figure. Of the 33 others, most move by a square or a tenth. H15 (Hollow tree trunk, Great Hall) changes its answers: the Statue at 3 m on desktop 10 squares by 24.9 (NO) to 89 by 19.6 (yes); at 6 m on desktop 4 by 17.5 (NO) to 27 by 18.1 (yes); at 6 m on Quest 5 by 18.6 (NO) to 31 by 19.5 (yes). For step 8 four cells of H15 count that did not (the Statue at 3 m and at 6 m, both settings). No cell goes from yes to NO, none stops counting for step 8.
- For step 8, over the whole table of 138 cells a setting: desktop 114 before, 116 after; Quest 115 before, 117 after (MEASURED, counted from the two files).
- By hand, as before and at the same places, marked in the cells: H16 at 3 m (37.84, 16.9), H20 at 6 m (53.2, 32.2), H23 at 6 m (36.5, 33.1).
- No built room file differs between 854d039 and the builds after it up to c7a1fcf, but src/world/copies.js does (play-61); the rows are not on it. Build 507d42a adds the Staff room of rooms-c-36 with its fold (play-71): H6 and the rooms joined to the Staff room are for the next part pass, by your rule.

### The run that ended early

The Quest run of the long line (`node tools/madeout.mjs --hides all --only H7,...,H23 --hold --tag m-all --tier quest`) ended at 7:50 PM MT in the fifth cell of H23: taking a picture timed out. Cause UNKNOWN. STATED: my own session broke off and came back at about that minute. The tool writes its file at the end, so it wrote none.

- It had taken 64 cells: 10 spots whole and four cells of H23. They are read from the lines the run printed, one for each cell as it was taken. MEASURED on desktop: the printed lines and the rows of the tool's file are the same to the last figure, 96 of 96. Each such row is measured again from its kept picture by the sheet, as every row is.
- 39 of them are cells of the table (H7, H8, H9, H11, H13, H22 whole, H17 at 3 m), marked `fromThePrintedLines` in the .json. 18 are kept beside the table where another run of this pass took the table's cell (as on desktop). The three of H16 at 3 m found no place, as before, and stand in the cells given by hand. The four of H23 are kept beside the table.
- H12, H14, H18, H19, H21 and H23 were then taken whole on Quest by a second run on the same tip (tag m-all-b, 7:59 to 8:18 PM MT, exit 0).
- A file of an older pass with the same name stood in out/ and was copied into my pass directory after the early end; I saw it by its row count (138 rows where 64 were printed) and took it out before the sheet ran. It never reached the table.
- This is said in the table's own text (the builds entry of bc34964 and the section of the part pass) and in `commands`.

## J8 (the window of the Paintings gallery), MEASURED, seed 3, worse half of the blink, spare in 100

| | leaf, Quest | leaf, desktop | latch, Quest | latch, desktop | last line |
| --- | --- | --- | --- | --- | --- |
| without the light, tip bc34964 | +109.8 | +86.7 | -82.2 (23 of 129 wanted) | -87.0 | HAND LIGHT FAIL 6 of 7 |
| with the light at 0.5, side tree of bc34964 | +108.8 | +107.5 | +26.7 | +76.9 | HAND LIGHT PASS 7 of 7 |
| with the light at 0.5, tip 904cb91 | +111.4 | +106.9 | +75.6 | +73.1 | HAND LIGHT PASS 7 of 7 |

The latch on Quest reads +26.7 in one run and +75.6 in the other: the half taken as the count comes into the latch's share (166 and 230 pixels of 131 wanted). Cause UNKNOWN; both are clear of the 5. At 0.25 and at 1 (side tree): the latch Quest +23.7 and +27.5, desktop +74.6 and +80.8: 0.5 serves, by the rule of one strength.

`node tools/parts.mjs --fault J8`: PARTS PASS 16 of 16, seed 3.

## J7, with the door recorded and not counted (mail 484), MEASURED on 904cb91, seed 5

| | door (not counted) | key (counts) | last line |
| --- | --- | --- | --- |
| Quest | -33.0 (48,628 of 72,579 wanted) | +104.3 | HAND LIGHT PASS 7 of 7, "recorded and not counted: case_door@J7" |
| desktop | +10.5 | +90.3 | HAND LIGHT PASS 7 of 7, the same words |

The mark is in the check of the hand's light only. The part pass of the hiding spots and tools/parts.mjs do not judge the door, so nothing was to mark there.

## J1 on 904cb91, MEASURED, seed 14

- Hand's light: Quest +10.5 and +14.0 (the two halves), desktop +11.6 and +14.2. In night-48b on bc34964: Quest +12.4 and +16.5, desktop +11.9 and +14.5. The Quest figures are not the same as then; build moved from 854d039 to 507d42a between. Cause UNKNOWN. Clear of the 5.
- Tell light: Quest +6.7 and +6.7, desktop +7.0 and +6.6 (night-48b: +6.7, +6.7 and +7.1, +6.9).

## The checks, last lines (all on 904cb91, 8:23 to 8:51 PM MT)

- `node tools/handlight.mjs --fault J7 --tier quest --bar --spare 5`: "HAND LIGHT PASS: 7 of 7 checks, seed 5, fault J7, quest setting, light 0.5 at 0.3 m, reach 2.5, recorded and not counted: case_door@J7, 2.0 min." desktop: the same, 3.1 min.
- `--fault J8`: "HAND LIGHT PASS: 7 of 7 checks, seed 3, fault J8, quest setting, light 0.5 at 0.3 m, reach 2.5, 1.5 min." desktop: the same, 2.6 min.
- `--fault J1`: "HAND LIGHT PASS: 7 of 7 checks, seed 14, fault J1, quest setting, light 0.5 at 0.3 m, reach 2.5, 1.1 min." desktop: the same, 1.8 min.
- `node tools/parts.mjs --fault J8`: "PARTS PASS: 16 of 16 checks, seed 3, fault J8, the page's own record, 1.3 min."
- `node tools/telllight.mjs --tier quest --bar --spare 5`: "TELL LIGHT PASS: 12 of 12 checks, seed 14, fault J1, the page's own record, quest setting, light 0.45 and 1 of it, reach 0.6, 1.8 min." desktop: the same, 2.8 min.
- `npm run build`: "built in 997ms".
- `npm run smoke`: "SMOKE PASS".
- `npm run determinism -- --samples 2`: "DETERMINISM PASS". The five hashes: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five of build 507d42a (out/determinism.json of origin/build, compared in the run), each the same reversed and on a fresh page.
- `npm run balance`: "PASS: all within 5 points"; careless 4.7, average 54.7, careful 71.2, diff +0 three times.
- `npm run gate`: "GATE FAILED (1)", the one line "FAIL  branch  on team/night" (standing).
- `npm run alive`: "ALIVE PASS: 6 nights of the average player".
- `node tools/measure.mjs --probe --tier quest`: "PASS"; a frame for two eyes: 185 draw calls of 200, 496,845 triangles of 1,300,000.
- `git merge-base --is-ancestor origin/build HEAD`: OK, read right before the bundle (origin/build 507d42a at 8:51 PM MT). `git bundle verify`: "is okay".
- Not run: the switch check, so there is no figure of switch 14 with this bundle.

## What I decided and why

- J8 into the list by the plain reading of mail 446 (said in my low note of 6:36 PM: "night-49 with J8").
- The early end of the Quest run: I took the printed lines for the cells it had taken and ran the six spots it had not reached, in place of the whole run again (55 minutes). The lines are the tool's own, one for each cell, and equal the file's rows where both exist; every row from them is marked.
- out/: the two held files only. No other file of out/ is in the bundle.
- No rule of the night, no number of the light, nothing in src/ changed in this bundle.

## Open

- Piece 491-1 (a part moves with the work): written in a side tree, not run yet. Sent for the VR builder as a low note at 7:06 PM MT. Next.
- Piece 491-2: J2 is on build since 507d42a; its run without the light began at 8:51 PM MT. J3 waits for rooms-c-37 and its fold on build.
- Standing: the shut cells of the six doors and the cells of D3 and D12; three stale bot records; the bottles' reach height; the crate look; the parts check at J12 that once ended with the page loaded anew (cause UNKNOWN).

## REQUEST lines

None.
