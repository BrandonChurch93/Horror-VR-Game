# R409, Horror VR Game: the 12 to 9 Quest loss at I on Camera 8 (Storage), taken apart

Hand-play checker, written Dec 16, 3:23 PM MT. A diagnostic for the lead's mails 598, 600 and 602. Not a scored line, not a bundle, no row in out/play.json, no commit, nothing merged. No file of the game, no rule and no limit was changed in any tree.

Labels: MEASURED = by me, on this machine, with the files named. STATED = read in a file or told to me. UNKNOWN = not tested.

## The answer in short

1. RAW (the game's own gain, what the tablet shows), MEASURED: the Lamplighter at I [24.8, 2.6] on Camera 8, Quest setting, step 56, seed 1: BEFORE 12 squares by 39.9 at the start with the fewest (most 17 over the 16 starts): the feed measure reads PASS. AFTER 9 squares by 41.8 (most 13): FAIL. The bar is unchanged: 12 squares, each differing by more than 12 of 255, by 16 or more in the mean, the least of 16 starts.
2. Can the three be separated? Yes, MEASURED, and they are not equal parts:
   - Whole-frame exposure is the larger part. The camera's gain without a creature falls from 22.6064 to 15.3876 (0.6807 of before), because the mean the gain reads rises from 0.0017694 to 0.0025995 with the new Storage files. In the CONTROL at one fixed gain this change of gain alone costs 4 squares in either room (16 to 12 in the BEFORE room, 15 to 11 in the AFTER room).
   - True obstruction is the smaller part: about 1 square. In the CONTROL the change of room alone costs 1 square at either fixed gain (16 to 15, 12 to 11). The pixels lost at equal gain are 21 (of 206), all in one upright column at x 168 to 170, y 73 to 90 of the cut, where the new dust sheet now stands in the line of sight or beside it; none anywhere else.
   - Local contrast, apart from the gain: none lost. At equal gain, on the pixels that stay, the Lamplighter adds 24.7 before and 24.6 after (at the other gain 27.3 and 27.2), and the picture without it reads 43.8 and 44.2. The fainter pool in the RAW pictures is the lower gain, not a local change.
3. Is the body itself told, or only its light, or the point of the bulb? MEASURED: not the body. What the picture holds of the Lamplighter itself at I is 19 pixels, the same 19 with the same colour numbers before and after: 5 orange (the bulb), 4 dim beside them, 10 pale (2 wide, 6 tall). Its legs and hips are hidden wholly (0 of 74 lines of sight reach them). Bulb and pale pixels together fall in 2 to 5 squares over the 16 starts, in both rooms; the bar is 12. All the other squares are its light on the floor and wall: 9 to 14 before, 6 to 9 after. So the row is carried by the light the lantern throws, and it is that light which the lower gain and the sheet take away. The Listener stood at the same place gives the picture without a creature to the byte, in both rooms.
4. Bright control at G [20.5, 2.0]: whole-image change alone passes the measure there, MEASURED (3,125 of 3,520 squares change outside the local part, in both rooms). At I whole-image change alone changes 0 squares.

Keep apart: point 1 is the RAW result. Points 2 to 4 hold CONTROL pictures made with a feed level set in the page; they are not pictures the game shows and they change no row.

## What was run

- AFTER tree: /home/user/workspace/r409, branch fold75 = 05e1a03 as it is (the play-75 fold of the lead's bundle), built with npm run build.
- BEFORE tree: /home/user/workspace/r409-before, a detached worktree of 05e1a03 with the four Storage files of 932bbc5 (= 4167976^, the lead's mail 600) and data/rooms.json folded again from them (node pipeline/rooms.mjs --only storage; --check exit 0), built. git diff against 05e1a03: only these five files.
- Both trees are isolated copies. Nothing of them is in team/check; the main clone is clean at 1db8035.

Files, bytes, sha256 first 16 (MEASURED):

| file | BEFORE | AFTER |
|---|---|---|
| public/rooms/storage.glb | 270,068 c3f31d4edf7b93c9 | 289,848 09b49848fe29993a |
| public/rooms/storage_air.exr | 23,686 1087b778f0328efc | 24,003 5b32f0fe0ba98e13 |
| public/rooms/storage_light.exr | 963,621 3bd8fcde53794943 | 968,358 8333d0e70577de70 |
| data/rooms/storage.json | 3,044 8e8320ee2517fccc | 3,158 06280b5c8166fbcc |
| data/rooms.json (index) | 39,437 f404b91777f6cf27 | 39,557 5a157d3b82584d47 |

The index: only Storage's entry differs between the two (bytes, hashes, and a lamp at [18.6, 3, 5] that AFTER has and BEFORE has not), STATED from the two files.

The tool (scratch, in the trees only, not in the repo): out/work/r409/cam8x.mjs, sha256 first 16 024422c80ae713e4, the same file in both trees (two earlier forms kept beside it: cam8x-first.mjs 9fe1eed4068b2ebc, cam8x-second.mjs 8bdac0d9421fb8ac). Room C's cam8.mjs was read, not run; my tool is my own and takes the same picture: seed 1, Quest setting, window 960 by 540, the built dist on port 4179, live mode, the creatures' wakes pushed to step 1,000,000, hold to step 40, Tab and 8 steps, Digit8 and 8 steps = step 56 (read at the start and the end of every run: 56 and 56). The cut is x 320, y 196, 320 by 178, as tools/feed.mjs has it. States: no creature; the Lamplighter at I [24.8, 2.6]; the Listener at I; the Lamplighter at G [20.5, 2.0]; each stood by the tests' own setter and facing Camera 8 at (13.5, 9.5). Each normal picture and each gain-1 picture was taken twice.

Proof that it is the same picture as room C's: my four RAW pictures equal room C's four files of mail 602 to the byte (they ran the dev server on 892afd7, I the built dist of 05e1a03):

| picture | sha256 first 16 |
|---|---|
| BEFORE, no creature | fc1d073b6da294b3 |
| BEFORE, Lamplighter at I | 55d8fbb8fd6056bb |
| AFTER, no creature | 1c1516ed1f1bee36 |
| AFTER, Lamplighter at I | f2e7f9456ce5b4f1 |

Every picture taken twice is the same file both times. The AFTER tree was run three times (after, after2, after3) and the BEFORE tree twice (before, before3): the normal pictures are the same files in every run.

## How it was measured

- The measure is the feed measure as tools/feed.mjs has it, written again in Python (told.py): luminance 0.2126 R + 0.7152 G + 0.0722 B of the 8-bit picture; squares of 4 by 4 pixels; a square counts if its mean differs by more than 12 of 255 between the picture with the creature and the picture without; the count is taken for all 16 starts of the grid and the least is judged; told = 12 squares or more, by 16 or more in the mean. No limit was changed. In the checker's own part of the picture (cut x 3 to 317, y 1 to 175) the two RAW counts are the same: 12 and 9.
- The gain. READ in src/game/tablet.js: gain = the larger of 1 and feed level / mean, the mean being the 1 by 1 level of the half-float 480 by 270 picture, as luminance; the feed level is 0.04 in the config. The mean is not given by the game, so I found it from outside: the tests' own setter window.__game.set('stage.feed.level', v) changes the level in the page only; while v is at or under the mean, the gain is 1 and the picture is the gain-1 picture; 15 halvings give the mean to within 0.00000061.
- CONTROL pictures. A fixed gain g for a picture is made by setting the level to g times that picture's own mean; the rule then gives exactly g. Checked: the picture without a creature made this way at its own gain is the normal picture to the byte, in both trees.
- The second control (the game's own rule at the other room's exposure): one level for both pictures of a room, chosen so that the picture without a creature gets the other room's gain; the picture with the Lamplighter then gets its own, a little lower gain, as in the game.
- Lines of sight: each pixel of the cut cast from Camera 8 against the triangles of both storage.glb files (ray.py), to say which pixel sees which surface before and after; the new triangles from a triangle-by-triangle comparison of the two files (glbdiff.py).
- Own surfaces: the gain-1 pictures with and without the Lamplighter, pixels differing by more than 8, sorted by colour (orange = red over green over blue; pale = green not under red).
- Not used: sound, video, anything random or of the clock.

## 1. RAW, the game's own gain (what the tablet shows)

| | BEFORE | AFTER |
|---|---|---|
| mean the gain reads, no creature | 0.0017694 | 0.0025995 |
| gain, no creature | 22.6064 | 15.3876 |
| mean, Lamplighter at I | 0.0018414 | 0.0026666 |
| gain, Lamplighter at I | 21.7222 | 15.0002 |
| gain with / gain without | 0.9609 | 0.9748 |
| mean brightness of the cut, no creature, of 255 | 80.19 | 63.61 |
| squares at the start with the fewest | 12 by 39.9, start [2,1] | 9 by 41.8, start [3,1] |
| squares at the start with the most | 17 | 13 |
| pixels differing by more than 12 | 213 | 162 |
| feed measure | PASS | FAIL |

Counts over the 16 starts, BEFORE: 17 13 16 15 / 15 15 12 13 / 17 16 14 14 / 17 17 14 15. AFTER: 13 10 12 12 / 10 11 10 9 / 10 11 10 9 / 11 13 11 12.

The mean the gain reads rises to 1.469 of before with no creature in the picture; the only files that differ between the trees are the five above. What the lantern itself adds to that mean: 0.0000720 before, 0.0000671 after.

What is new in storage.glb (triangle by triangle, MEASURED): a hung light at x 18.39 to 18.81, y 2.515 to 3.6, z 4.79 to 5.21 (64 triangles, metal); a dust sheet at x 19.6 to 19.9, y 0.14 to 1.9, z 4.2 to 5.8 (166 triangles, plaster); 94 triangles of the pile's wood replaced (x 19.63 to 21.4, top 1.894). In the cut, 197 pixels now end on new geometry (x 163 to 182, y 35 to 92) and 114 see the same place as plaster where it was wood (x 169 to 177, y 68 to 92).

Which of the three new things (the hung light, the dust sheet, the pile) carries how much of the rise of the mean: UNKNOWN. The mean is taken on the half-float picture; the 8-bit cut cannot be turned back into it (the cut at gain 1 has a mean brightness of 9.64 before and 9.82 after), and I did not build trees with one thing each.

The 51 pixels lost at the game's own gain (213 to 162; none new):

| where | pixels | picture without, before to after | the Lamplighter adds, before to after |
|---|---|---|---|
| the line of sight now ends on new geometry (floor 6, metal 1, now the sheet), x 169, y 81 to 90 | 7 | 43.4 to 171.0 | 42.6 to 3.2 |
| the same place, wood before and plaster now (the pile's face, now the sheet), x 169 to 170, y 83 to 89 | 7 | 28.3 to 186.8 | 24.6 to 0.7 |
| within 2 pixels of either, x 168 to 169, y 73 to 80 | 9 | 29.4 to 177.5 | 20.8 to 1.4 |
| the same surface as before, further off (floor 17, metal 2, plaster 9), x 145 to 198, y 68 to 89 | 28 | 67.3 to 50.5 | 13.2 (largest 14.9) to 11.1 |

So of the 51, 23 are at the sheet's column and 28 are the faint rim of the pool, where the Lamplighter added a little over the bar of 12 before and adds a little under it now. On the pixels that stay, at the game's own gain, it adds 30.5 before and 24.8 after. No pixel is darker with the creature by more than 12, before or after.

## 2. CONTROL, one fixed gain for the picture with and the picture without

Not pictures the game shows. Least of the 16 starts, by the mean difference, (most):

| | gain 22.6064 (BEFORE's) | gain 15.3876 (AFTER's) |
|---|---|---|
| BEFORE room | 16 by 35.4 (20) | 12 by 34.3 (18) |
| AFTER room | 15 by 34.6 (18) | 11 by 35.9 (16) |

- The gain alone: 4 squares fewer in either room.
- The room alone: 1 square fewer at either gain.
- Pixels differing by more than 12, at gain 15.3876: 206 before, 186 after: 21 lost, 1 new. All 21 are at the sheet's column (7 where the line of sight ends on new geometry, 7 where the pile's face is now the sheet, 7 within 2 pixels); none further off. At gain 22.6064: 243 to 220: 23 lost (7, 7, 8, and 1 further off), 0 new.
- On the pixels that stay (the lantern's own pixels left out): the Lamplighter adds 24.7 before and 24.6 after at gain 15.3876; 27.3 and 27.2 at gain 22.6064. The picture without reads 43.8 and 44.2; 60.9 and 61.4. The whole cut without a creature, after over before, at one gain: 1.014 and 1.012.

## 3. CONTROL, the game's own rule at the other room's exposure

Not pictures the game shows. Here the picture with the Lamplighter keeps its own, lower gain, as in the game. The two outer cells are the RAW rows.

| | exposure of BEFORE (gain without 22.6064) | exposure of AFTER (gain without 15.3876) |
|---|---|---|
| BEFORE room | 12 by 39.9 (17), RAW | 10 by 38.1 (14); feed level 0.027227, gain with 14.7858 |
| AFTER room | 13 by 35.5 (17); feed level 0.058765, gain with 22.0372 | 9 by 41.8 (13), RAW |

- The exposure alone: 2 squares fewer in the BEFORE room, 4 fewer in the AFTER room.
- The room alone: 1 square more at BEFORE's exposure, 1 fewer at AFTER's.
- The two controls do not give the same split, and I do not make them agree. What differs between them is the lantern's own lowering of the gain: it costs squares too (16 to 12 before, 11 to 9 after, comparing table 2's diagonal with the RAW rows), and it is smaller after (0.9748 against 0.9609) because the same lantern is a smaller share of a larger mean. That whole-frame shift on its own changes 0 squares at I (mean 1.94 of 255 before, 1.06 after; largest 3.2 and 2.0), but it is taken from every square's difference, so squares near the bar fall under it.
- In both controls the exposure is the larger part and the room is about 1 square.

## 4. The body, the bulb, the light (mail 602)

- Own surfaces at I, gain-1 pictures, pixels differing by more than 8: 19, in both rooms the same 19 pixels with no colour number differing between before and after. 5 orange, x 196 to 197, y 65 to 67, mean colour 160, 116, 48 (the bulb). 4 dim beside them, x 196 to 198, y 66 to 68 (the bulb's edge). 10 pale, x 195 to 196, y 62 to 67, mean colour 55, 80, 69, where the picture without reads 3, 6, 16. Elsewhere in the gain-1 picture the largest difference is 5.1.
- Lines of sight (the same before and after): a column 0.3 m round its place from the floor to 1.0 m (legs and hips) would cover 74 pixels; 0 are reached. From the floor to 1.9 m: 141 pixels, 11 reached, x 195 to 196, y 60 to 66. A column 1.0 m round its place: 508 pixels, 82 reached. 8 of the 10 pale pixels lie on lines of sight that reach the 0.3 m column. That the pale pixels are its head and neck is my reading from the place and the colour (the stand-in's pale parts and its bulb, src/creatures/standins.js), STATED, not a measure by part.
- Squares by what is in them, game's own gain. BEFORE at the start with the fewest: 12 = 2 with a bulb pixel, 1 with a pale pixel and no bulb pixel, 9 with neither (light on the room only, by 29.2). AFTER: 9 = 1, 1 and 7 (by 23.1). Over the 16 starts: squares with a bulb pixel 1 to 4, with a pale pixel only 0 to 3, bulb or pale together 2 to 5, the same in both rooms; light-only squares 9 to 14 before, 6 to 9 after.
- So: the body cannot be told as a body at I. Of the Lamplighter itself the picture holds a speck at most 4 pixels wide and 7 tall (x 195 to 198, y 62 to 68 of the 320 by 178 cut), the bulb and a pale part above the crates; it is the same before and after, and on its own it is 2 to 5 squares, under the bar of 12 in both rooms. This is counted from the squares of the pictures taken, not from a picture with the lantern's light on the room switched off; such a picture was not made (no game edits).
- The Listener at I, which carries no light: the picture is the picture without a creature to the byte, at the game's gain, at gain 1 and at the fixed gains, in both rooms. 0 squares.
- The Statue at I: not stood. UNKNOWN.

## 5. The bright control at G [20.5, 2.0] (mail 598, optional)

The Lamplighter at G stands in plain view; its light raises the mean the gain reads to 0.0059210 before and 0.0067548 after, so the gain with it is 6.7556 and 5.9217 (0.2988 and 0.3848 of the gain without).

| | BEFORE | AFTER |
|---|---|---|
| RAW, the game's gain: squares of 3,520, least of 16 | 3,385 by 44.9 | 3,347 by 31.3 |
| CONTROL, with and without at one gain | 16 by 96.7 | 16 by 100.5 |
| whole image only: the picture with the creature against itself at the two gains | 3,390 by 45.0 | 3,353 by 31.4 |
| RAW, squares outside the local part | 3,125 by 44.6 | 3,125 by 31.1 |
| RAW, squares in the local part | 271 by 48.6 | 229 by 35.6 |

Whole-image change alone passes the measure at G many times over: nearly every square of the picture changes because the camera turns the whole picture down. The local shape alone, at equal gain, is 16 squares there. At I the same test gives 0 squares from the whole image. So a RAW count at a bright place says little of the figure; at a place like I it is not blown up this way.

## What the pictures show (four sheets, 1,600 wide, JPG quality 88, words under each, nothing drawn over a game picture)

1. r409-1-raw.jpg (1,600 by 1,365): the four whole cuts as the game shows them. Seen: after, a hung light with a white underside on the left and a white dust sheet standing where the dark upright was; with the Lamplighter, a pale and orange speck over the crates right of the middle and a warm pool on the floor, which is fainter after and ends at the sheet.
2. r409-2-at-I.jpg (1,600 by 1,908): the part round I, enlarged 8 times without smoothing: RAW before, RAW after, and the CONTROL of the AFTER room at BEFORE's gain.
3. r409-3-maps.jpg (1,600 by 1,404): maps worked out from the pictures and the room files, not game pictures: where the Lamplighter changes the picture before and after, which pixels were lost and why, and what each line of sight meets.
4. r409-4-G.jpg (1,600 by 1,308): the bright control at G.

Each sheet was looked at three ways (480 wide, full size part by part, brightened four times). The brightened look of sheet 3's fourth map washes out, as a light map must; the rest reads. The four pictures of the second control (section 3) are in the trees and on no sheet.

## Faults of my own run, and what is UNKNOWN

- The BEFORE run's first try failed after about 40 seconds at the start of the page ("Target page, context or browser has been closed"), before any picture. The second try, unchanged, ran clean, and so did before3. Not the game; the cause is UNKNOWN.
- Desktop setting: not run (the mails ask for Quest). UNKNOWN.
- Other places of Camera 8 than I and G, other cameras, other steps: not run, as ruled.
- Which new thing carries the rise of the mean: UNKNOWN (see section 1).
- Room C's figures were not used for any number here; only their four pictures were compared, by hash.

## Where everything is

- Runs: r409/out/work/r409/after, after2, after3; r409-before/out/work/r409/before, before3; each with run.json.
- Reader: r409/out/work/r409/read.py (7c8619e29031ad04) and read.json; helpers kept in r409/out/work/r409/tmp-kept (told.py, ray.py, glbdiff.py, body.py).
- Sheets: r409/out/work/r409/sheets.
