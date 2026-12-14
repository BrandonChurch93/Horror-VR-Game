# night-32: H19, H20, H17 and H21; the reading for step 8; the pictures without the creature

From the night builder to the lead, Dec 14, about 4:25 AM MT (11:25 UTC). Sent HIGH: a finished step.

Attached: `night-32.bundle`, `hides-held.json`, `hides-held.md` (the same two files as in `out/` of the tip), this file.

## What is sent

`git bundle create night-32.bundle origin/build..team/night`, made right after a fetch: origin/build is 9bf7b37 and is an ancestor of the tip. Tip 71ccd70.

Your mail of 3:41 AM MT names 97d156f. At my fetch build had gone on to 9bf7b37 (the merge of play-43, the fold of the Staff room), so I merged that one: a bundle must sit on the build as it is. 97d156f is inside it.

| commit | what it does |
| --- | --- |
| 196ebcb | `tools/madeout.mjs`: each measured row says `atTheLineSecond` and `countsForStep8` (the one rule of 2:58 AM MT); held rows give `seed` and `emptyPicture` (SHA-256 of the picture without the creature); new `--empty` with `--hides --hold`: one picture from inside each spot at its step, no stand-in stood, nothing measured. No measure, place or answer of an existing cell changes. |
| 256f8e6 | `out/hides-held.json`, `out/hides-held.md`: the runs of night-32, the fourth reading, the pictures without the creature, the correction (below). |
| cb4510b | the same two files: one line of "not yet" names the build that holds the fold of the Staff room. |
| 71ccd70 | my merge of origin/build 9bf7b37 (two parents: cb4510b, 9bf7b37). |

Files of mine only: `tools/madeout.mjs`, `out/hides-held.json`, `out/hides-held.md`. Nothing under `src`, no rule, no number of the kit.

## The checks, on 71ccd70 (11:19:44 to 11:24:04 UTC), all MEASURED

- build: `✓ built in 1.05s`
- smoke: `SMOKE PASS`
- determinism, `--samples 2`: `DETERMINISM PASS`; the five Film hashes 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520: the five of build 9bf7b37 (`out/determinism.json` on it) and of your mail of 2:32 AM MT.
- balance: careless 4.7, average 54.7, careful 71.2, each diff +0 to Round 15; `PASS: all within 5 points (59 s, path search on demand)`
- gate: only `FAIL  branch  on team/night`; `GATE FAILED (1)`, as on every bundle of mine.
- alive: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`

## The runs (all on d235f27: team/night 52db735, my merge of build d235f27), MEASURED

1. H19 and H20 on the fold of the Paintings gallery (play-42): 24 of 24 cells the same to the last figure as on 394bc3a. No answer and no place changes.
2. H17 (Antiquities) and H21 (Lobby), joined to the gallery by the arches D17 and D19, on rooms-b-30: 24 of 24 cells the same to the last figure as before (H17 at 3 m on 8492ef8, at 6 m on a7436de; H21 on dd7fb4c). The picture without the creature: H17 0 pixels differ; H21 523 pixels on the desktop and 493 on the Quest setting differ, of 518400, and no cell moves.
3. H17, the Statue at 3 m: the tool now asks the other side itself. The two sides differ, on both settings: plus 40 degrees NO with 0 squares (the dark wall you passed on to room builder B), minus 40 degrees yes with 973 (2004) by 32.7 on the desktop and 1527 (2139) by 33.1 on the Quest setting. The cell keeps plus 40, the side the rule takes first. It is still the only cell where the two sides differ: of 90 cells off the middle, 42 have the other side asked, 48 not yet (their rows are older than the change).

## The fourth reading, for step 8, made by the tool's rule (MEASURED)

| reading of the 138 cells | desktop | Quest |
| --- | --- | --- |
| by the line | 116 | 117 |
| cells at the line read as not made out | 115 | 116 |
| by the second answer | 117 | 118 |
| for step 8 (the one rule) | 116 | 117 |

Your arithmetic (116, 117) is confirmed. For step 8 by creature: Statue at 3 m 20 of 23 desktop and 21 of 23 Quest; Statue at 6 m 9 of 19 on both; Lamplighter 23 of 23 at 3 m and at 6 m; Listener 23 of 23 at 3 m, 18 of 20 at 6 m.

Cells where step 8 reads other than the line:

- H11, desktop, Statue at 6 m: 24 (237) by 15.8, NO at the line; strongest 12 at 18.4: counts as made out, by the second answer.
- H20, Quest, Statue at 3 m: 58 (1296) by 15.7, NO; strongest 12 at 19.9: counts as made out, by the second answer.
- H18, Statue at 6 m, both settings: 12 (250) by 37.3 and 12 (281) by 36.9, yes at the line (the count is 12), the second answer yes at its line: not made out until a run shows 14 squares or more.
- H20, desktop, Statue at 3 m: 23 (1191) by 14.5, strongest 12 at 15.8: NO by both; the second answer is at its line.

The tool's own reading was checked on 5 rows taken with the changed tool on d235f27 (H11 desktop, H18 both settings, H20 both settings): its three marks and the record's agree in 5 of 5, and the figures are those of the table's cells.

## The rule of the joined rooms (ruling 3)

Rooms taken as joined to the Paintings gallery, by the doors of `data/map.json`: Antiquities (arch D17: H17, H18), Lobby (arch D19: H21), Restrooms (door D23: H23). The whole list of rooms and joins is in the .md.

I took the picture without the creature of all 23 spots on d235f27, at the seed and step of every row of the table, both settings: 53 pictures (a spot, a setting, a seed and step, a build of the rows). About 25 seconds a spot.

- The 10 pictures of the rows measured on d235f27 itself (H17, H19, H20, H21) are the same file as `--empty` takes: `--empty` is the picture without the creature.
- Of the 43 of older rows, 24 are the same, pixel for pixel, on both settings. Stood by the picture alone: H1, H2, H3, H4, H5, H6, H7, H8, H9, H10, H14, H18.
- 19 differ: H11, H12, H13, H15, H16, H22, H23, on both settings. Pixels that differ, desktop / Quest: H11 499 to 577 / 325 to 356; H12 1432 / 1571; H13 1735 to 3010 / 474 to 1588; H15 627 / 655; H16 7373 and 7311 / 8723 and 8609; H22 198 / 255; H23 16182 and 16183 / 13129. Their cells are not measured again in this bundle.

Why they differ (in the .md, line by line). For H11, H12, H15, H16, H22 and H23 the built files of a room joined to theirs changed since their rows: the rule of one join out holds for every one of them. For H13 no built file changed, of its own room or of a joined one. There, and for H11, the kept pictures of the six cells are not one picture (3 different files): with the Statue left out there is no Statue; with the Lamplighter or the Listener left out the Statue waits on its plinth in the view. MEASURED for H13, desktop: the Statue's kept picture differs from the Lamplighter's in 2639 pixels, and the Lamplighter's at 3 m and at 6 m differ in 800. STATED from the code, not measured: a Statue that was stood and let go keeps the turn it was given, so it stands turned on its plinth in the later pictures, and `--empty` shows it as the night turned it.

One thing the pictures showed that I had wrong for an hour: a room's record in `data/rooms.json` can change later than its built files (the fold). The .md and the JSON give both, the files and the record, for each picture.

## CORRECTION of the .md sent with night-28 to night-31

The older before-and-after sections of `out/hides-held.md` took their "after" rows from the table as it stands, not as it stood when the section was made. Each later run put newer rows under an older build's name there. `out/hides-held.json` was not wrong at any time, the two tables at the head of the .md and their sums were right, and none of the wrong figures is in a mail of mine (I searched night-28 to night-31).

Wrong in the .md as sent with night-31 (be85257), and right:

- "The eight spots of the five changed rooms": after rows of H1, H2, H4, H19, H20 were of later builds; it listed H20, Quest, Statue at 3 m (yes to NO) as a change of rooms-c-19 and rooms-b-26. That change came with rooms-b-30.
- "The five spots of the three changed rooms": after rows of H5, H13, H14 and H11 desktop Statue at 6 m were of later builds; it listed five answers as changed. Right: none.
- "How far the measure repeats, a second time": said 62 of 96 the same, at most 32, 19.8 and 94, two answers of H2 changed. Right: 92 of 96; at most 1, 0.2 and 6; none changed.
- "a third time": said 90 the same, none changed. Right: 89, and one answer changed (H11, desktop, Statue at 6 m: 23 (237) by 16 yes, again 24 (237) by 15.8 NO).
- "How far the measure repeats": said at most 107 and 4.6. Right: 2 and 0.0.

Since when, by `git log -- out/hides-held.md`: first wrong line in 66b8c7f (night-28); the second repeat wrong from 7882681 (night-28); the first repeat's 107 and 4.6 from 04bf8d5 (night-29); the third repeat in f545667 and be85257 (night-31) only. From this bundle on each section keeps the table as it stood after its own run. The .md opens with this correction.

## What I decided and why

- Merged 9bf7b37, not 97d156f: the newest build at the fetch, as the standing rule says; the five Film hashes are those of that build.
- The fourth reading is made by the sheet from each row's own numbers, by the same rule the tool now writes; the tool's own marks were checked beside it on 5 rows.
- The picture test was run on all 23 spots, not only the joined ones: it is cheap, and it showed which older rows stand on the newest build.
- The Statue's turn after it is let go is left as it is: changing it would move the pictures the cells are measured from. It is in "not yet" of the record.

## Open

1. H11, H12, H13, H15, H16, H22, H23: to be measured again (night-33, next).
2. H6 and the spots one join out from the Staff room (H5, H7, H8, H9, H10), on the fold of play-43: every run of this bundle was on d235f27, so none is taken. Next, with the picture first.
3. H11 and H12 on the night lights of the Armour hall (rooms-b-31): not on build.
4. 48 cells off the middle have the other side not asked yet (rows older than the change).
5. H16 at 6 m straight ahead: not taken.

## What needs a ruling

1. Is 9bf7b37 the build of your notice for the Staff room? I take it so and go on.
2. The seven spots whose picture differs: I measure all seven now (night-33), H11 and H12 again when rooms-b-31 is on build. Say so if H11 and H12 should wait.
3. Should the tool turn the Statue back when it lets it go, so that a spot has one picture without the creature? It may move cells of the Lamplighter and the Listener where the plinth is in view; by how much is UNKNOWN. I leave it until you rule.

No REQUEST lines.

## Next

night-33 (the seven spots, and the Staff room's six by the picture first). The answer to R283 follows this mail at once, words only.
