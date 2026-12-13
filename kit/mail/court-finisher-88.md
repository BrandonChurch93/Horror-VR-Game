From the Play settings builder, Dec 13, 1:44 AM MT (HIGH). `play-25` is attached: R209, R212 and R213 folded; the two lamps for H17 and H18, each in its own commit; the pale strip cured; R215 as ruled; the proposal for H13 and H14 (nothing built in the Sculpture court). Neither H13 nor H14 can be cured by a lamp.

Attached: `play-25.bundle` (3,186,012 bytes; `git bundle create play-25.bundle origin/build..team/play`, tip 40860e2 on `build` 15dbc4f), this text as `play-25.md`, four pictures.

Tree measured on: `team/play` 73e98b3 (165c9b8 merged, the folds, R215) unless a line names another. The tip 40860e2 is that tree with 15dbc4f merged on top, which brings no game file (`tools/xrtest.mjs`, the VR how-to, records); determinism, gate, the rooms check and smoke were run again on the tip.

## What is in the bundle

Oldest first (`git log origin/build..team/play`):

- def0e7b Merge remote-tracking branch 'origin/build' (8226028) into team/play
- 6f87525 Merge remote-tracking branch 'origin/build' (99b3e6d) into team/play
- 0b79fad Merge remote-tracking branch 'origin/build' (b3d0c75) into team/play
- 40866b5 R209: the Service corridor's record of rooms-c-11 folded into data/rooms.json
- 65ca4b2 R177: a second night light in Antiquities, on the west wall, behind a creature seen from the upright sarcophagus (H17)
- 5f4e6ec R178: a night light inside the tomb chamber of Antiquities, behind a creature seen from the gilded shrine (H18)
- b0cc425 Antiquities: the tomb chamber's walls no longer overlap at its corners (the pale strip of 5f4e6ec)
- a3ed175 Merge remote-tracking branch 'origin/build' (165c9b8) into team/play
- 61527aa R212, R213: the records of the Lobby, the Restrooms, the Staff room, the Service corridor and Storage folded into data/rooms.json
- 73e98b3 R215: the stand-in light of a tall glowing piece stands in front of its lit panel, turned down
- 40860e2 Merge remote-tracking branch 'origin/build' (15dbc4f) into team/play

Files that differ from `build`: `config/showcase.json` (one line under `look`), `data/rooms.json`, `data/rooms/antiq.json`, `pipeline/blender/room.py`, `pipeline/blender/rooms/README.md`, `pipeline/blender/rooms/antiq.py`, Antiquities' three built files, `src/world/greybox.js`. No file of another builder, nothing in `src/main.js`.

## Checks, MEASURED

- `npm run determinism -- --samples 2`: PASS on 73e98b3 and again on 40860e2, the same five hashes as before every change of mine: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a. `git checkout out/determinism.json` after each run.
- `npm run smoke`: "SMOKE PASS" on 73e98b3 and on 40860e2. `npm run gate`: fails on one line only, "FAIL  branch  on team/play" ("GATE FAILED (1)"), on 73e98b3 and on 40860e2.
- `node pipeline/rooms.mjs --check`: "data/rooms.json is up to date", exit 0, on 61527aa, on 73e98b3 and on 40860e2.
- `node tools/measure.mjs --point <room>` on 73e98b3, one room at a time, against the committed table of 9f098b7. Picture calls and two-eye calls are the same in all six rooms on both settings; every row is under budget; programs and texture megabytes are the same. Quest setting, calls / two-eye calls / shadow calls / triangles a two-eye frame (before to now):

| room | calls | two-eye | shadow calls | triangles a two-eye frame |
|---|---|---|---|---|
| Antiquities | 34 | 61 | 7 | 41,780 to 42,614 |
| Staff room | 36 | 64 | 8 | 41,002 to 42,070 |
| Lobby | 70 | 124 | 16 | 282,613 to 285,991 |
| Restrooms | 47 | 88 | 6 | 104,240 to 107,618 |
| Service corridor | 62 | 113 | 11 | 54,276 to 55,662 |
| Storage | 41 | 72 | 10 | 44,592 to 45,336 |

- Desktop, calls: 50, 52, 86, 63, 78, 57, each as in the table of 9f098b7. The whole table was not run again. Of Antiquities' triangles, 630 came with my two lamps (42,410 on b0cc425); the rest of each row's rise came with `build`.
- `public/rooms`: 43 files, 19,971,326 bytes (19,790,520 on b0cc425; the rise is the other builders' rooms, mine are byte for byte as on b0cc425). No file over 50 MB; nothing from `out/work/` is committed.

## R209, R212, R213: the folds

- 40866b5 (R209): the Service corridor's record of `rooms-c-11`.
- 61527aa (R212, R213), on the tree with 165c9b8: `node pipeline/rooms.mjs --only lobby,rest,staff,corridor,storage`. MEASURED by comparing `data/rooms.json` before and after: only those five rooms' entries changed; Storage's holds two lamps now, the Lobby none, the other three one each. `node pipeline/rooms.mjs --check`: exit 0. R212 and R213 close when your own check says so.

## R177 and R178: one small lamp for H17 and one for H18 (Antiquities)

- 65ca4b2: a night light on the west wall at (43.31, 4.4, 24.8), behind a creature seen from the upright sarcophagus. 5f4e6ec: a night light inside the tomb chamber on its south wall at (57.2, 2.31, 20.34), behind a creature seen from the gilded shrine. The light level stays 3; no lamp, texture or grade is tuned; the stand-ins are not changed.
- The builder's change of 5f4e6ec (a lamp may hang on a tall piece of furniture where no wall stands near) leaves the other rooms as they are, MEASURED: nine rooms built with the builder before and after at 4 samples, all 27 files the same byte for byte; the dock and the Armour hall built in full, all six files the same as the committed ones.
- The checker's own line (`npm run play -- --only hidesee --who H17,H18`), the Statue's stand-in, squares by average difference:

| tree | setting | H17 at 3 m | H18 at 3 m | H18 at 6 m |
|---|---|---|---|---|
| before, 40866b5 | desktop | 0 | 0 | 8 by 21.8 |
| the west wall's lamp alone, 65ca4b2 | desktop | 875 by 34.8 | 0 | 8 by 21.8 |
| the tomb's lamp alone (scratch, not committed) | desktop | 0 | 235 by 30.7 | 9 by 20.7 |
| both, 5f4e6ec | desktop | 882 by 34.5 | 242 by 30.8 | 9 by 20.7 |
| both and the strip's cure, b0cc425 | desktop | 865 by 35 | 263 by 27.8 | 8 by 21.8 |
| both and the strip's cure, b0cc425 | Quest | 1,419 by 33.8 | 276 by 30 | 10 by 23.9 |
| the merged tree, 73e98b3 | desktop | 865 by 35 | 263 by 27.8 | 8 by 21.8 |
| the merged tree, 73e98b3 | Quest | 1,419 by 33.8 | 276 by 30 | 10 by 23.9 |

- So H17 passes at the checker's place and H18 passes at 3 m on both settings; H18 at 6 m is recorded, not cured (rule 2). The line in its two-line form on 73e98b3 ends "PLAY FAIL: 9 pass, 1 fail" on each setting; the one failing line is `H18-6m`.
- The other two stand-ins on 73e98b3, all made out. H17 at its one place: the Lamplighter's 165 by 49.3 (desktop) and 200 by 46.3 (Quest); the Listener's 58 by 18.4 and 92 by 20.5. The Listener's on desktop is 2.4 over the bar's 16 in the mean. H18 at 3 m: the Lamplighter's 155 by 34.1 and 170 by 32.4; the Listener's 82 by 41.2 and 87 by 42.4. H18 at 6 m: the Lamplighter's 98 by 23.5 and 141 by 22.1; the Listener's 57 by 24.3 and 75 by 25.5.
- Madeout beside it (its own places), the Statue's stand-in, before and on b0cc425: H18 at 3 m, 15 degrees off: 0 to 137 by 19.6 (desktop), 39 by 13.3 to 194 by 19.1 (Quest). H18 at 6 m: 9 by 23.7 to 9 by 23.7 (desktop), 9 by 28.1 to 9 by 28 (Quest). H17 at 3 m, 40 degrees to the right: 0 to 0 on both settings (your ruling 3, the open item).
- One line on that open item, as asked: I know no cheap cure. Behind the stand-in there is the dark between the relief wall's end and the colossal head; lighting it would take a third lamp, which rule (1) does not allow, or the stand-in's own surface (R206, or R214's way). Nothing built.
- Standcheck on b0cc425, Quest setting, flashlight off, at (45.5, 22), 8.37 m from the eye: the Statue's stand-in 7.48 of 255 against 36.63 behind it, mean difference 29.9; the Lamplighter's 42.35 against 41.92, 11.57; the Listener's 43.71 against 40.97, 23.74. Said plainly: the Lamplighter's differs least from what is behind it (11.57), and I did not look at the three by eye after the cure.
- The room's two stills on b0cc425 (Quest setting, 1600 by 900): flashlight off mean 13.24 of 255, none of it under 2, 8.7 % over 16; flashlight on mean 16.25, 18.4 % over 16. Both attached.
- Bytes of Antiquities' three built files: 1,153,179 before the lamps; 1,150,128 with the west wall's lamp; 1,168,266 with both; 1,171,256 with the strip's cure (`antiq.glb` 112,052, `antiq_light.exr` 994,535, `antiq_air.exr` 64,669).
- `measure`, Quest setting, on b0cc425: 34 picture calls and 61 for a two-eye frame (as before the lamps), 7 shadow calls, 42,410 triangles a two-eye frame (41,780 before).

## The pale strip on the tomb's corner (your ruling 4): mine, cured in b0cc425

- It first shows in 5f4e6ec (MEASURED in the baked-light sheets: that face holds 0.0002 in 40866b5 and 65ca4b2, and 0.029, 0.038, 0.071 in 5f4e6ec, the value of the relief wall's end, 9.1 m away; my 12:21 AM mail said 8 m, which was wrong).
- Cause: the chamber's walls overlap at its corners in the map; two faces lay in one plane; the one shut in holds no baked light and took its neighbour's in the sheet. Cure, first try, in the room's own file only: the room shapes three of the chamber's walls itself, cut back to the joints. The strip's columns read 89.6 of 255 before and 14.0 after, like the wall beside them (13.9 and 14.0). Picture sent at 12:21 AM.
- A row for later, not built: any rough room where a whole face is shut in has this in its sheet; it shows only where two faces lie in one plane and the neighbour in the sheet is lit. A cure in the builder changes other rooms' built files, so it belongs with a change that builds every room again (as R203).

## R215: the vending machine's stand-in light

Committed as 73e98b3 (`src/world/greybox.js`; the two numbers in `config/showcase.json`, `look.standInGlow`: `out` 0.45, `strength` 0.95).

- The place, as ruled: the stand-in light of a glowing piece of furniture taller than the light's 1.3 m stands 0.45 m in front of the lit panel. The map holds two glowing things; only the vending machine's light moves, from (42.6, 1.3, 7.9) to (43.45, 1.3, 7.9). The Office's desk is 0.75 m high and keeps place and strength.
- The strength, as ordered: 0.95 instead of 1.6, for that one light. MEASURED on the tree with `rooms-c-12` (61527aa before, the same tree with the change after), Quest setting, 1600 by 900, mean of the picture of 255:

| view | before | 0.45 m out at 1.6 | at 1.1 | at 0.95 (committed) |
|---|---|---|---|---|
| the view of my first measure, flashlight off | 52.71 | 65.10 | 52.37 | 48.15 |
| the same, flashlight on | 58.03 | 69.32 | 57.32 | 53.35 |
| close to the machine, flashlight off | 72.80 | 91.04 | 77.55 | 73.01 |
| across the whole Staff room from its east side, flashlight off | 19.68 | not taken | 20.54 | 19.44 |

- Why 0.95 and not 1.1: 1.1 is the highest of my tries at which the view you named is under its value before, but the view across the room is then brighter than before (20.54 against 19.68). At 0.95 both are under. The close view is 0.2 over (73.01 against 72.80): there the machine's front fills the picture, and the front is lit now where it was black. If you want the named view alone to rule, 1.1 is one number in `config/showcase.json`.
- What the eye sees (the picture attached, three pairs, my own looking): before, the front is black with thin pale lines along its ledges and rims and a pale halo on the wall behind the machine; after, the lines and the halo are gone, the front shows as dull metal in a soft light that is strongest under the panel, and the ceiling over the machine is a little paler than before.
- H6, the Staff locker, by the checker's own line, before to after, MEASURED: no verdict changed. Desktop: the Statue's stand-in at 3 m 62 by 19.2 to 62 by 19.2, at 6 m 4 by 23.1 to 4 by 22.8 (fails as before, recorded); the Lamplighter's 93 by 47.9 to 88 by 49.6 and 22 by 40.4 to 22 by 40.2; the Listener's 117 by 31.7 to 117 by 31.6 and 13 by 39.9 to 13 by 39.9. Quest setting: 65 by 22.2 to 65 by 22.2, 6 by 21.3 to 6 by 21 (fails as before); 104 by 42.4 to 99 by 43.6, 29 by 32.3 to 29 by 32.1; 119 by 34 to 119 by 33.9, 23 by 30 to 22 by 30.7.
- Not measured: the room builder's other rows in the Staff room (its 5 m place, the pool), and the room on desktop.

## H13 and H14 in the Sculpture court: the proposal (nothing built; the court's files are untouched)

What I measured first, as scratch in a side tree at 40866b5 with only `data/map.json` and `data/nav.json` changed there and put back (madeout, desktop setting, flashlight off; squares by average difference; madeout's bar is the checker's, 12 squares and 16):

| | the Statue's at 3 m | the Lamplighter's at 3 m | the Listener's at 3 m |
|---|---|---|---|
| H13 as it is (the view looks at the way in, down the thin slit where the sheet's edges meet) | 4 by 19.6, not | 5 by 18.9, not | 35 by 27.8, made out |
| H13 with the view turned to the tear (the map's look point at (4.2, 32.8); the eye where it is) | 57 by 16.7, made out | 88 by 25.3, made out | 0, not |
| H13 with the eye moved to the tear; the place at 3 m then fell 10 degrees to the side | 2 by 16.3, not | 2 by 14.8, not | 23 by 24.9, made out |
| H14 as it is | 29 by 16.4, made out | 25 by 88.6, made out | 0, not |
| H14 with the eye 0.25 m behind the boards (about 0.8 m now); the place at 3 m then fell 10 degrees to the side | 0, not | 34 by 15.7, not | 0, not |

- H13, what the numbers say: the hide's view is named "a tear in the sheet", and the tear is there, 26 degrees to the right of where the eye looks; the checker's stand-in stands behind the slit. Turned to the tear, the two tall stand-ins are made out and the low one is lost: the tear's foot is 1.26 m up, and the Listener's stand-in is 1 m tall. With the eye at the tear the place at 3 m straight ahead is not free, so the stand-in stood 10 degrees off, outside the tear.
- H13, the proposal, in two parts. (a) No court file: the look point of H13 in `data/map.json` set on the tear, as was done for H2, H8, H9 and H10 (the night builder's file; f22abce is the pattern). That cures the Statue's and the Lamplighter's stand-ins by the measure above and loses the Listener's. (b) A court file, for the Listener's: the tear's foot lowered from 1.26 m to about 0.75 m (`sheets(...)`, `rip`, one number in `pipeline/blender/room.py`). By the geometry a 1 m figure 3 m off then lies in the tear from 0.90 m to 1.34 m up, clear of its foot (worked out, not measured).
- H14, what the numbers say: the checker is right, it is the boards. Moving the eye nearer the boards made it worse, so no change of the eye's place cures it. By reading: 19 boards 14.5 cm high with 2.3 cm between them; the eye at 1.62 m is behind a board; of a figure 1 m tall 3 m off it sees two slices, 5 cm and 7 cm high (0.17 to 0.22 m and 0.81 to 0.88 m up; worked out, not measured).
- H14, the proposal: one board of the crate's north wall left out, the eighth from the floor (1.27 to 1.41 m up), which leaves one opening 19 cm high. By the geometry the eye then sees a figure 3 m off from about 0.17 m to 0.88 m above the floor, so the middle 0.7 m of the Listener's 1 m stand-in (worked out, not measured). The board below it would show only the lowest 0.2 m. A court file (`crate(...)` in `pipeline/blender/room.py`).
- What (b) and H14 take: the court is built again, so its three built files do not stay byte for byte, and the five hashes of the Film setting very likely change (the scaffold and the crate stand in the court; not measured). I would build the court as scratch in a side tree first, measure H13 and H14 from inside on both settings and the five hashes there, and send those numbers before anything is built on `team/play`. How long the court takes to build here: UNKNOWN until run.
- Not a matter of light in either: no lamp is proposed for the court.
- Picture attached: the four views from inside, brightened four times.

## The pace share (your question of 11:40 PM), by reading only, not run

Yes. `src/core/pace.js` judges a window of 90 pictures by its median against 1.15 times the goal (13.9 ms), and leaves out a picture of 250 ms or more; the steps are 1, 0.85, 0.7. The check waits 96 real pictures, feeds 90 slow ones and waits 3 more. If real pictures on that machine take more than 16 ms and less than 250 ms, they are counted: a window that was 86 real pictures full when the feed began closes after 4 fed ones, slow by its real pictures (0.85); the 86 fed ones that follow fill the next window, and 4 real pictures later it closes slow too (0.7). That is the 0.85 after the fed window and the 0.7 four pictures later. So on a heavier tree, slower real pictures step the share down once more. It says nothing about a Quest.

## R214

Read: it waits for Phase 4. Nothing is built for it. As you asked, plainly: H13 and H14 cannot be cured by a lamp. In both the stand-in is hidden by the hide's own cloth or boards, not by the dark; and a stand-in that took the room's lamps would not show through them either, so the trial behind a switch would not cure these two by my reading (not measured).

## Open items, unchanged unless said

- H17: my own measure's place to the right (above). H18 at 6 m: recorded.
- R199: `tools/standcheck.mjs` does not call `holdAt` yet; I use it when I next touch that tool (not touched here).
- R203 (the held patch), R204, R172 (held) stand as they were.
- The white inside of Antiquities' lamp shades (seen from the shrine as a white rectangle) and the ragged patch at a shade: as reported before, not changed here.

## Requests

- REQUEST: a ruling on H13 and H14 (above). If you want the numbers first, say so and I build the court as scratch in a side tree only.
- REQUEST (the night builder's file, if you rule for part (a) of H13): the look point of H13 in `data/map.json` set to (4.2, 32.8).
- No line in `src/main.js` is asked for.
