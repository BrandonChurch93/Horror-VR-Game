# rooms-c-46 (HIGH): Paintings, R425 TRIAL: the one grip of H19 at the west hem of the curtain, alone on clean build (the lead's mails 772, 777, 788). Room builder C, 3:18 AM MT, Dec 17, 2026.

Labels: MEASURED = measured here, in this sandbox (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC. READ = read in a file. WORKED OUT = arithmetic on read or measured numbers. STATED = somebody's word. UNKNOWN = not known. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). Places are map metres [x east, up, z south].

Paintings stays a ROUGH room (the record says `rough: true`; no more than 4 of 10). This trial changes nothing that is drawn, so it does not change that. TRIAL ONLY: nothing here is called finished, and the branch is not to be merged into `team/rooms-c`.

## 1. What is sent

- `rooms-c-46-r425-h19.bundle` (3,231 bytes, sha256 3bdbc20b1084a64a; `git bundle verify`: okay; needs `build` a5afd6c5 (the bundle names two commits it needs: a5afd6c5 and its ancestor 4b8b1074)): branch `team/rooms-c-r425-h19`, tip `1a2286ae` = `build` a5afd6c5 merged (fetched right before the cut, 3:14 AM MT; your mail 788; a merge, no rebase) over the ONE commit of the trial, `37d847c9`, whose parent is `build` 4b8b1074 (the build at your mail 772). Two commits that `build` lacks: the trial and the merge. `git diff origin/build..1a2286ae` (MEASURED): two files, 29 lines added, nothing else: `pipeline/blender/rooms/paintings.py` (+21) and `data/rooms/paintings.json` (+8). No `data/rooms.json`, no built file.
- `rooms-c-46-mail.md`: this file.
- `rooms-c-46-r425-h19.diff`: `git show 37d847c9` (the whole trial).
- Four pictures (section 9).

SAID PLAINLY ABOUT THE BASE: control, placement, the drift check and all six checks stand on 4b8b1074 and on `37d847c9` (4b8b1074 plus the trial). `build` moved twice meanwhile (efbcc2db seen 2:34 AM MT, a5afd6c5 at 3:14 AM MT: my H16 commit d8ebece5 and its fold, VR's R427, Night's R421). By your mails 777 and 788 I did NOT restart the H19 work on it; I merged it before the cut and on the merged tip ran the quick three checks and the VR code's `edgeOf` again (sections 4 and 8). The control and placement rows, `xrhides`, measure, start and feed were NOT run on the merged tip. What I can say about it:
- MEASURED (`git diff --name-only 4b8b1074 a5afd6c5`): between the two builds no file of Paintings changes (not its recipe, record or built files), nor `room.py`, `data/props.json`, `data/map.json` or anything under `config/`; under `pipeline/` only `hall.py` (my H16 lines); `data/rooms.json` gains the Hall's H16 fold.
- MEASURED: the merge had no conflict; on the merged tip my fold adds the same 8 lines of H19 to `data/rooms.json` and nothing else (not committed).
- READ (`git diff 4b8b1074 efbcc2db -- src/xr/way.js`): the change there touches only a spot of kind `take` hidden `among` (H16: `upright`); for kind `soft` (H19) the lines that give `rest`, `way` and `mid` are the same.

## 2. What is changed, and what is not

Changed (the lines of my held commit a5411ee and no others; MEASURED: the added lines of both files are the same text as a5411ee's, compared line by line):
- `paintings.py`: `OWN_THINGS` gains `{'code': 'H19', 'grip': [47.24, 1.05, 38.81]}`, with three numbers beside it (`CURTAIN_GAP` 0.72, `CURTAIN_IN` 0.01, `GRIP_UP` 1.05), a comment, and one `assert` in `pieces()` that holds the point to the map's alcove and spot. Nothing is built for it.
- `paintings.json` (written by the room build, not by hand): `own_things` gains that one line, 8 lines of text.

NOT changed, each MEASURED (section 3): `paintings.glb`, `paintings_light.exr`, `paintings_air.exr`, `data/props.json`, `window_leaf.glb`, `window_latch.glb`, the 17 other fields of the record. No lamp added, moved, taken away or tuned; the latch and the fault J8 as on build; no other H19 change (no mesh, no curtain: the curtain is the game's); H4, H7, H16, Staff, Workshop, Storage, Corridor, Hall, Plant: not touched. `room.py` (blob 06fe7808), `src/`, `config/`, `tools/`, `kit/`, `data/map.json`: not touched. `data/rooms.json` was folded in my tree for the checks (the same 8 lines, MEASURED) and is NOT committed.

A NOTE ON THE COMMENT: the recipe's comment still names R397 and your mail 519, as in a5411ee; I left the lines as they were so that the trial is those lines and nothing else.

## 3. The exact room build, and the drift check (mail 772: "verify all other record fields and built assets match that base or stop")

MEASURED. `bash` driver: `blender --background --python pipeline/blender/room.py -- paintings`, the build as the brief gives it, run twice on the patched recipe (154.7 s and 155.3 s; ended 1:53:17 and 1:55:53 AM MT). The record after the second build is the same as after the first.

| file | on build 4b8b1074 | after the trial's build (both runs) | |
|---|---|---|---|
| `public/rooms/paintings.glb` | 382,316 bytes, sha256 5fd2aacb3496a08a | 382,316 bytes, 5fd2aacb3496a08a | SAME BYTES |
| `public/rooms/paintings_light.exr` | 939,765 bytes, ff1d82e09e83d07d | 939,765 bytes, ff1d82e09e83d07d | SAME BYTES |
| `public/rooms/paintings_air.exr` | 44,040 bytes, aab55aacab3368e7 | 44,040 bytes, aab55aacab3368e7 | SAME BYTES |
| `data/props.json` | 32,977 bytes, ca9d730e71fa7755 | 32,977 bytes, ca9d730e71fa7755 | SAME BYTES |
| `public/props/window_leaf.glb` | 11,248 bytes, da5e2a72ec873ee1 | 11,248 bytes, da5e2a72ec873ee1 | SAME BYTES |
| `public/props/window_latch.glb` | 5,048 bytes, 0c241c301ec9b114 | 5,048 bytes, 0c241c301ec9b114 | SAME BYTES |
| `data/rooms/paintings.json` | 2,913 bytes, 2a9bc18528f837f1 | 2,989 bytes, 773750890dc19570 | +8 lines, see under |

The record, field by field (my `out/work/r425/drift.py`, not committed): 18 fields; the 17 other than `own_things` are THE SAME; `own_things` had 1 line (J8) and has 2 (H19, J8; the J8 line the same). NO DRIFT. `git status` after the build: the two files of the commit and nothing else (plus the fold). `npm run ownthings`: last line "OWN THINGS PASS".

## 4. The place, and where the hand's place moves (mail 472-1)

THE HAND'S PLACE AT H19 MOVES ON THIS TRIAL, for the VR builder and the night builder to follow:
- CONTROL (build 4b8b1074, no line of the room; MEASURED, the VR builder's own `edgeOf` of `src/xr/way.js` run through Vite's loader, my reading tool `out/work/h19g/edge.mjs`, not committed): `given` false; the place [47.42, 1.05, 38.75] with the default hands (the flashlight right, the left hand uses), the pull [1, 0, 0] by 0.2 m; with `?xrlight=left` [47.78, 1.05, 38.75], the pull [-1, 0, 0]. Both are in the air of the gap, 0.190 m from the nearest hem (WORKED OUT: 0.18 across, 0.06 north), outside the 0.14 m within which a hand takes an edge (`way.grip`, MEASURED in the tool's `numbers`).
- PLACEMENT (the same function on the trial's tree, folded; MEASURED): `given` TRUE; the place [47.24, 1.05, 38.81] with the default hands AND with `?xrlight=left`; the pull [1, 0, 0] by 0.2 m, ending at [47.44, 1.05, 38.81]; `mid` [47.42, 1.05, 38.81]. The VR code's own list (`grips()`) names H19 among 10 places given (H1, H11, H12, H17, H18, H19, H2, H21, H22, H23; 9 on build, without H19); its list of refused lines is empty.
- H20, the other spot of Paintings: the same before and after (`given` false, [58.55, 1.05, 32.02] / [58.55, 1.05, 32.38]).
- ON THE MERGED TIP 1a2286ae (build a5afd6c5, folded; MEASURED, the same tool, 3:15 AM MT): H19 `given` true, [47.24, 1.05, 38.81] with both hand settings, pull [1, 0, 0] by 0.2 m, `mid` [47.42, 1.05, 38.81]: every number of both spots the same as on 4b8b1074 with the grip. `grips()` there names 11 places (the 10 above and H16); none refused.

THE ACTUAL CLOTH (READ, `src/game/things.js`, dressOf, lines 111 to 114 on 4b8b1074; WORKED OUT with the map's alcove x 46.4 to 48.8, z 38.8 to 39.85, 2.6 m high): two halves just inside the opening, each (2.4 - 0.2 - 0.72) / 2 = 0.74 m wide and 0.06 m thick about the line z 38.84, from the floor to 2.48 m. The west half: x 46.50 to 47.24; the east half: x 47.96 to 48.70; the gap x 47.24 to 47.96. The north faces: z 38.81. So [47.24, 1.05, 38.81] is the inner hem of the west half on its north face, 0.000 m off the cloth by these numbers, and 1.05 m up is well inside its height. The recipe's `assert` holds the point to the map's alcove and to the two curtain numbers (0.72, 0.01), which are held in the recipe by hand: if the game's curtain changes, the recipe does not learn of it (it runs in Blender and cannot read `src/`).

FROM THE WAY IN (47.6, 38.3; the player faces south; WORKED OUT): the hem is 0.51 m ahead and 0.36 m to the player's right (west); 0.36 m off the spot's line, inside `way.far` (1 m), so the VR code does not refuse it.

THE PULL: with the line the VR code pulls EAST (toward the spot's middle line, across the open gap). By your mail 694 the west hem should draw WEST into its cloth, and VR handles that: I changed nothing of the VR builder's, and nothing here tries a westward pull. Your mail 748 (VR 187): the grip works with either hand but the real curtain stays still: nothing in this trial moves the curtain (it is the game's, R191), so that stands as it was (STATED by you; not measured by me).

IN THE EMULATED HEADSET (section 6): the body got into H19 by the left hand and out again, control and placement, at both head heights; the tool's record says the hand was 0.0000 m from the edge's place when it took it, both times. The record does not write down WHERE that place was (UNKNOWN from the record; by `edgeOf` it is the control's place before and the hem after). The right hand as the using hand: NOT run.

## 5. The room is as it was: the hides of Paintings and its measure point (mail 262), control and placement

Both on 4b8b1074, one after the other, the same commands (`npm run play -- --only hidesee|hides --hides H19,H20 --shots`, desktop and `--tier quest`; the measure point's stills, flashlight off; `npm run measure -- --point paintings`). Control 1:11 to 1:50 AM MT, placement 1:56 to 2:34 AM MT. "before" in the tables = CONTROL (build, untouched), "after" = PLACEMENT.

THE FAILURE, COUNTED AND NOT CURED (your mail 777): row **H19-6m FAILS on build 4b8b1074 itself and on the trial, on both settings**: the Statue at 6 m from inside H19, flashlight off, the room dark: desktop 7 squares by 24.2 (control) and 7 by 24.4 (placement); Quest setting 7 by 27.4 and 7 by 27.4. It is not worse and not better. No lamp, no visibility rule and no target was touched for it. Picture 3 shows it, control and placement, both settings. What I see there: at full size the Statue is a thin black upright against the dark blue far wall, its head a little paler and one pale dot at its chest; the legs show against the boards, the body hardly parts from the wall. At 480 wide I cannot tell it from the wall without knowing where it stands. Brightened four times it stands clear.

### hidesee: a creature stood in the view from inside the spot, flashlight off (squares by strength, the check's word; MEASURED)

| row | before | after |
|---|---|---|
| desktop H19, 6 m | 7 by 24.2, FAIL | 7 by 24.4, FAIL |
| desktop H19, 3 m | 156 by 21.8, PASS | 155 by 21.9, PASS |
| desktop H19-lamplighter, 6 m | 23 by 40.7, PASS | 24 by 39.5, PASS |
| desktop H19-lamplighter, 3 m | 99 by 50.3, PASS | 100 by 49.9, PASS |
| desktop H19-listener, 6 m | 17 by 40.9, PASS | 17 by 40.4, PASS |
| desktop H19-listener, 3 m | 142 by 31.9, PASS | 142 by 31.9, PASS |
| desktop H20, 3 m | 35 by 21, PASS | 35 by 21, PASS |
| desktop H20-lamplighter, 3 m | 148 by 50.1, PASS | 149 by 49.9, PASS |
| desktop H20-listener, 3 m | 175 by 40.3, PASS | 177 by 39.9, PASS |
| desktop last line | `PLAY FAIL: 9 pass, 1 fail` | `PLAY FAIL: 9 pass, 1 fail` |
| quest H19, 6 m | 7 by 27.4, FAIL | 7 by 27.4, FAIL |
| quest H19, 3 m | 168 by 24.2, PASS | 168 by 24.2, PASS |
| quest H19-lamplighter, 6 m | 31 by 32.1, PASS | 31 by 32.1, PASS |
| quest H19-lamplighter, 3 m | 105 by 46.8, PASS | 105 by 46.8, PASS |
| quest H19-listener, 6 m | 28 by 31.6, PASS | 28 by 31.6, PASS |
| quest H19-listener, 3 m | 171 by 31.2, PASS | 171 by 31.2, PASS |
| quest H20, 3 m | 39 by 24.5, PASS | 39 by 24.5, PASS |
| quest H20-lamplighter, 3 m | 174 by 44.9, PASS | 174 by 44.9, PASS |
| quest H20-listener, 3 m | 200 by 42.1, PASS | 200 by 42.1, PASS |
| quest last line | `PLAY FAIL: 9 pass, 1 fail` | `PLAY FAIL: 9 pass, 1 fail` |

### hides: the view from inside the spot as left / turned round (share over 16 of 255, grain averaged away, in 100; MEASURED)

| row | before | after |
|---|---|---|
| desktop H19 | 15.73 / 0.01 PASS | 15.73 / 0.01 PASS |
| desktop H20 | 12.81 / 0.01 PASS | 12.81 / 0.01 PASS |
| desktop last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |
| quest H19 | 17.12 / 0.01 PASS | 17.12 / 0.01 PASS |
| quest H20 | 19.22 / 0.01 PASS | 19.22 / 0.01 PASS |
| quest last line | `PLAY PASS: 3 pass, 0 fail` | `PLAY PASS: 3 pass, 0 fail` |

ROWS THAT DIFFER FROM THEIR BEFORE: desktop H19, 6 m: before 7 by 24.2, after 7 by 24.4; desktop H19, 3 m: before 156 by 21.8, after 155 by 21.9; desktop H19-lamplighter, 6 m: before 23 by 40.7, after 24 by 39.5; desktop H19-lamplighter, 3 m: before 99 by 50.3, after 100 by 49.9; desktop H19-listener, 6 m: before 17 by 40.9, after 17 by 40.4; desktop H20-lamplighter, 3 m: before 148 by 50.1, after 149 by 49.9; desktop H20-listener, 3 m: before 175 by 40.3, after 177 by 39.9
STOP RULE (mails 260, 319, 322): no row goes from PASS to FAIL, no FAIL row is worse, no PASS row falls by more than a quarter or comes under twice its bar by a fall.

### the measure point of the room, flashlight off, 1600 by 900 (luminance of 255; MEASURED in the two pictures)

| setting | mean | share over 16, in 100 | darkest 5 in 100 | brightest 1 in 100 | pixels at 0,0,0 | pixels differing by more than 2 (up, down) | calls | triangles |
|---|---|---|---|---|---|---|---|---|
| quest | 13.733 -> 13.733 | 12.23 -> 12.23 | 5.73 -> 5.73 | 63.30 -> 63.30 | 0 -> 0 | 0 (0, 0) | 129 -> 129 | 390088 -> 390088 |
| desktop | 11.774 -> 11.774 | 15.65 -> 15.65 | 4.08 -> 4.08 | 47.94 -> 47.94 | 0 -> 0 | 0 (0, 0) | 145 -> 145 | 971606 -> 971606 |

### the point `paintings`, before -> after (counts of one frame; MEASURED by `npm run measure -- --point ...`, 2 rows)

| point, setting | budget | calls | shadowCalls | frameCalls | triangles | frameTriangles | programs | textures | geometries | other counts that differ |
|---|---|---|---|---|---|---|---|---|---|---|
| paintings, quest | under -> under | 76 | 13 | 139 | 148724 | 233202 | 44 | 61 | 134 |  |
| paintings, desktop | under -> under | 92 | 13 | - | 216740 | - | 48 | 78 | 136 |  |

The pictures behind the rows, pixel by pixel (MEASURED, control against placement):
- The same to the pixel (0 differ): both stills of the measure point (1,600 by 900 each), every picture on the Quest setting (8 of `hides`, 20 of `hidesee`), the four DARK pictures of `hides` on the desktop setting, the six headset pictures.
- The desktop setting's 4 lit pictures of `hides` and its 20 pictures of `hidesee` differ in 333,547 to 371,530 of 518,400 pixels, by 15 of 255 at the most; the mean of each picture moves by 0.005 at the most. In the lit picture from inside H19: 44 pixels differ by more than 12, none of them with another within 2 pixels; averaged over 8 by 8 pixels the largest difference is 2.34. In the H19-6m picture: 64 by more than 12, one pair of neighbours; 8 by 8: 2.17 at the most. I read this as the desktop setting's grain, as in my mail 45 (Hall: 350,241 pixels), and that is why the desktop rows move by one or two squares; no patch of the picture differs. No blinking camera light in view here (in mail 45 one was).

## 6. From inside H19 in the emulated headset (MEASURED, `npm run xrhides -- --only H19 --heads 1.62,1.7 --tell`; the VR builder's tool, run, not edited; it draws stand-ins, not the creatures)

Last line before: `XRHIDES PASS` (1022 s, on commit 4b8b1074); after: `XRHIDES PASS` (1028 s, on commit 4b8b1074 and changes not committed yet).
Checks passed/failed: before 8/0, after 8/0. The bar (READ in the tool's record): squares of 4 pixels that differ by more than 12, at least 12 of them, mean difference at least 16, in both eyes.

| head | creature | eye | squares before | by | squares after | by | made out in both eyes before -> after |
|---|---|---|---|---|---|---|---|
| 1.62 m | statue | left | 245 | 23.2 | 245 | 23.2 | True -> True |
| 1.62 m | statue | right | 243 | 23.5 | 243 | 23.5 | True -> True |
| 1.62 m | lamp | left | 154 | 43.3 | 154 | 43.3 | True -> True |
| 1.62 m | lamp | right | 157 | 42.9 | 157 | 42.9 | True -> True |
| 1.62 m | listener | left | 226 | 31.1 | 226 | 31.1 | True -> True |
| 1.62 m | listener | right | 207 | 32.8 | 207 | 32.8 | True -> True |
| 1.7 m | statue | left | 245 | 23.2 | 245 | 23.2 | True -> True |
| 1.7 m | statue | right | 243 | 23.5 | 243 | 23.5 | True -> True |
| 1.7 m | lamp | left | 154 | 43.3 | 154 | 43.3 | True -> True |
| 1.7 m | lamp | right | 157 | 42.9 | 157 | 42.9 | True -> True |
| 1.7 m | listener | left | 226 | 31.1 | 226 | 31.1 | True -> True |
| 1.7 m | listener | right | 207 | 32.8 | 207 | 32.8 | True -> True |

- Head 1.62 m, before: got in True (the hand 0.0000 m from the edge's place when it took it; kind soft), looked out True, got out True (free); the opening 1.364 m wide, 0.476 tall; the hands over the game's floor left 0.98 right 1.30; squares of the hands in the picture [0, 0]; the prompt "Left grip on the edge, drawn aside: get out".
- Head 1.62 m, after: got in True (the hand 0.0000 m from the edge's place when it took it; kind soft), looked out True, got out True (free); the opening 1.364 m wide, 0.476 tall; the hands over the game's floor left 0.98 right 1.30; squares of the hands in the picture [0, 0]; the prompt "Left grip on the edge, drawn aside: get out".
- Head 1.7 m, before: got in True (the hand 0.0000 m from the edge's place when it took it; kind soft), looked out True, got out True (free); the opening 1.364 m wide, 0.476 tall; the hands over the game's floor left 0.90 right 1.22; squares of the hands in the picture [0, 0]; the prompt "Left grip on the edge, drawn aside: get out".
- Head 1.7 m, after: got in True (the hand 0.0000 m from the edge's place when it took it; kind soft), looked out True, got out True (free); the opening 1.364 m wide, 0.476 tall; the hands over the game's floor left 0.90 right 1.22; squares of the hands in the picture [0, 0]; the prompt "Left grip on the edge, drawn aside: get out".

Lines of the tool, before -> after:
- every hiding spot is got into by the left hand and looked out of in the headset: pass -> pass. After: 1 of 1, each with the head at 1.62 m and at 1.7 m over the floor (2 of 2 times got into); inside each: the flashlight off by itself, the dark shell up, the head level and looking out of the middle of the opening; the openings: 1.3
- from inside every hiding spot, flashlight off, the Statue's stand-in in the spot's view at 3 m (or at the spot's one place) is made out in both eyes: pass -> pass. After: 1 of 1 with the head at 1.62 m and at 1.7 m over the floor (at 1.62 m: 1 of 1, 1.7 m: 1 of 1)
- from inside every hiding spot, flashlight off, the Lamplighter's stand-in in the spot's view at 3 m (or at the spot's one place) is made out in both eyes: pass -> pass. After: 1 of 1 with the head at 1.62 m and at 1.7 m over the floor (at 1.62 m: 1 of 1, 1.7 m: 1 of 1)
- from inside every hiding spot, flashlight off, the Listener's stand-in in the spot's view at 3 m (or at the spot's one place) is made out in both eyes: pass -> pass. After: 1 of 1 with the head at 1.62 m and at 1.7 m over the floor (at 1.62 m: 1 of 1, 1.7 m: 1 of 1)
- the same instant drawn twice with the stand-in in it is the same picture, within the measure: pass -> pass. After: 12 pairs (each eye of each stand-in in each spot at each height): at the most 0 squares differ by more than 12 of 255 (H19 at 1.62 m), and 0 by more than 2 (H19 at 1.62 m)
- inside every hiding spot the prompt lies on the dark shell, in the black next to the opening, and no part of it in the opening: pass -> pass. After: 1 of 1, each with the head at 1.62 m and at 1.7 m over the floor; the board "Left grip on the edge, drawn aside: get out" lies in the opening's own plane (0.5 m out): 0.375 m wide and 0.094 m high, under the opening, from 0.302 to
- each night starts on the trigger at the title with the hiding spots shut that the rules were worked out to shut: pass -> pass. After: 7 of 7 nights started, 7 as worked out; 6 of 6 ran out and came back to the title
- no page error: pass -> pass. After: 0 errors

STOP RULE (mail 260) on these: NOTHING TRIPS.

## 7. Draw calls and the measure row of Paintings

MEASURED (`npm run measure -- --point paintings`, control and placement, the last table of section 5): the same counts: Quest setting 76 calls, 13 shadow calls, 139 for a frame of two eyes (budget 200), 148,724 triangles (233,202 for the frame); desktop 92 calls, 216,740 triangles; both "under". The trial draws nothing, so nothing is added.

## 8. The six checks

One after another and nothing beside them, the tree clean but for the folded `data/rooms.json` (not committed). MEASURED here. NOT ALL SIX ON THE TIP SENT: all six ran ONCE on the trial commit `37d847c9` (parent `build` 4b8b1074; the record's first line: "tree 37d847c9; changed, not committed:  M data/rooms.json;; 02:35:05 MT"); then `build` a5afd6c5 was merged (tip `1a2286ae`) and the quick three ran again on that; the long three were not run again (mails 777, 788: no restart).

On `37d847c9`:

- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 60 s, ended 2:36:05 AM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: the five you name.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 124 s, ended 2:38:09 AM MT; 9 lines of record, 0 with `"ok":false`. It ended by itself (mail 415).
- `npm run gate`: last line "GATE FAILED (1)", exit 1, ended 2:38:13 AM MT; its FAIL lines: "FAIL  branch  on team/rooms-c-r425-h19"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  3907 tracked files, none over 50 MB; no keys or handles in the repo; free disk  3.7 GB free; configs  show).
- `npm run measure`: last line "wrote out/measure.json", exit 0, 674 s, ended 2:49:27 AM MT; 46 rows, ALL "under"; the highest frame of two eyes on the Quest setting 192 calls of 200 at `court-west`; Paintings' `paintings` 139.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 627 s, ended 2:59:54 AM MT.
- `npm run feed`: last line "FEED PASS", exit 0, 877 s, ended 3:14:31 AM MT; 0 lines with `"ok":false`.

On `1a2286ae` (the tip sent; record's first line: "tree 1a2286ae; changed, not committed:  M data/rooms.json;; 03:15:00 MT"):
- determinism: last line "DETERMINISM PASS", exit 0, 58 s, ended 3:15:58 AM MT; the hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: the five you name.
- smoke: last line "SMOKE PASS", exit 0, 124 s, ended 3:18:02 AM MT; 0 lines with `"ok":false`. It ended by itself.
- gate: last line "GATE FAILED (1)", exit 1, ended 3:18:06 AM MT; its FAIL lines: "FAIL  branch  on team/rooms-c-r425-h19"; the other 5 lines PASS.

The gate fails on the branch only, as on every helper branch. After the checks the four files they write under `out/` were put back (`git checkout --`).

## 9. Pictures (JPG, quality 88; each looked at three ways: 480 wide, full size part by part, brightened four times; none brightened in the file)

1. `rooms-c-46-1-paintings-measure-point-flashlight-off-before-after.jpg` (1,590 by 1,008): the measure point of Paintings, flashlight off, control left and placement right, Quest setting over desktop (mail 262). Same to the pixel on both. Mean 13.73 (Quest setting) and 11.77 (desktop); share over 16: 12.23 and 15.65 in 100; no pixel at 0,0,0. What I see: a dark blue room; one lit patch of wall with a frame at the middle left and a paler patch on the boards in front; frames on the standing walls, a bench, a dark slab at the right (a standing wall's back); a white stroke high at the right and a bright sliver at the far left edge (the window side). At 480 wide: the lit wall, the floor patch and the white stroke read; the frames and the bench hardly. Brightened four times: all walls, the ceiling and the boards are there; the desktop pair shows grain. It is a dark room and I did nothing to make it read.
2. `rooms-c-46-2-h19-plan-the-hand-before-after-and-the-pull.jpg` (1,500 by 1,215): a DRAWING by me to scale, not a render: the alcove, the game's curtain, the control's two places in the air of the gap (blue), the placement at the west hem (green), the eastward pull the VR code gives (orange), the westward draw of your mail 694, not built (purple).
3. `rooms-c-46-3-h19-6m-the-fail-row-statue-at-6m-control-and-placement.jpg` (1,590 by 1,008): the FAIL row H19-6m, the check's own pictures (960 by 540), control left, placement right, desktop over Quest setting; described in section 5.
4. `rooms-c-46-4-h19-from-inside-lit-and-in-the-emulated-headset-control-and-placement.jpg` (1,590 by 959): top, the hide check's picture from inside H19 with the room lit, desktop: the black shell, the opening, the cream room, the frames, and at both sides of the opening a dark red upright band: the two halves of the game's curtain, where they were (the trial moves no cloth). Under, the emulated headset, both eyes, the Statue's stand-in at 3 m, flashlight off: a black upright against the lit wall; the grey block at the lower left of each eye is the hand's stand-in; the prompt under the opening. At 480 wide the red bands and the Statue read. Brightened four times: the lit room burns out, the bands are plain red; in the headset pair all stands clear. Headset pair: 0 pixels differ; lit pair: grain (section 5).

Not sent for want of room (four pictures at most), all kept in my clone: the Lamplighter's and the Listener's headset pictures (0 pixels differ), the dark pictures from inside H19 (0 differ), H20's pictures.

## 10. Decisions, open items, what needs a ruling

Decisions I took (within your word):
- The trial is the lines of a5411ee, applied to clean build by my `out/work/h19g/patch.py`, and the record the exact room build wrote; nothing was typed into the record by hand.
- Per mails 777 and 788: no restart of the H19 work on the newer build; all six checks in full on the trial commit; then the merge of `build` before the cut, and the quick three again on the merged tip (as in rooms-c-45).
- Picture 3 is the FAIL row's own pictures (mail 777), so the dark pictures from inside H19 of my earlier plan are not among the four.

For your ruling:
1. Whether the rows (control and placement, `xrhides`) or the long three checks are wanted again on the merged tip. I ran only the quick three and `edgeOf` there (mails 777, 788: no restart) and do nothing more until you say.
2. BOTH SIX-METRE FAILURES STAND, EXPLICITLY (mail 788): row H19-6m FAILS on the desktop setting (7 squares by 24.2 on build, 7 by 24.4 with the grip) AND on the Quest setting (7 by 27.4, 7 by 27.4). They are build's own, not of this trial; not cured, not hidden. My held lamp piece (932bbc5, on the held line of rooms-c-43) was made for that row and is NOT in this trial. I ask for no light work and do none.

Open, unchanged, not of this bundle: H4 and H7 (no grip in air, no pulling a boiler); the Workshop (c32a64f, isolated candidate only: wedge, the hood's white rim, H5 at 6 m, the dark J3 dial) and Staff trials: evidence only; Storage: held by you, fallback rooms-c-44; rooms-c-43 held; C45's H16 is in your checks (and, I see, on build efbcc2db).

REQUEST: none.

After this mail my clone goes back to `team/rooms-c` (1adc74c7), which this trial never touched (it is not merged with a5afd6c5 yet: I merge `build` into it before its next bundle, as always), and I stop: my list is empty (mail 499).
