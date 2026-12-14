# rooms-b-30 — Paintings: light for the views from inside the curtained drawings alcove (H19) and the confessional (H20), R277 (HIGH: one room)

From Room builder B, 1:12 AM MT, Dec 14. Your request R277 of Dec 13, 8:12 PM ("at most one more night light a spot, small, where the view the game leaves looks; cold, never amber, never even; no change of the level, of a texture or of the grade … the shape first … One try a spot"), your count of 10:19 PM (each pixel by the mean of the 7 by 7 round it, over 16 of 255, the better of the two directions, the bar 5 in 100, within 0.1 of the bar no pass), and your mails of 10:52 PM, 11:14 PM, 11:18 PM, 11:29 PM, 11:55 PM, 12:11 AM and 12:50 AM (Paintings first; builds b31e082, 0aab63b, 32afd8d and 0f85955 merged before the bundle; the two views as left from H19 and from H20, as drawn and brightened four times, before and after). The room is rough (4 of 10 at most) and is not called finished. `look.bake.level` is 3.0 as before; no flat fill; the room sets no lamp's strength or colour; no texture, no grade, no check was changed. Everything here is software drawing on my build machine and says nothing about a Quest 3 or a gaming PC. I judge no fault.

## First: what you should know before you look

1. **One stand-in is lost by the tool's line.** From H20 on Quest the Statue at 3 m goes from 36 squares by 16.8 (made out) to 58 squares by 15.7 (not made out; the line asks 16). MEASURED on the tool's own pictures: the 36 squares of its head are the same before and after (36 by 16.8); 22 squares more now differ (its legs, dark against the newly lit wall, by 14.0), and they pull the mean under 16. So the line says lost, and the picture shows more of it than before (picture 4, bottom). This needs your ruling; I built nothing to move the number. The other 23 rows hold their word.
2. The line of the hides, by my count, as the game leaves the view, before to after: H19 0.02 to 15.72 (desktop) and 0.02 to 17.10 (Quest); H20 0.05 to 12.62 and 0.05 to 19.37. The bar is 5. Hides whose view changes, for the hand-play checker: **H19 and H20**.
3. Two night lights more in the room, one a spot: one hung over the aisle before the alcove in a shade of my own (as in the Loading dock), one of the builder's own on the east wall over the confessional. One try a spot is sent.
4. A new shape of mine: a flap on the south side of the hung shade. Without it the lamp shone through the alcove's open front onto its back wall, behind where the game's curtain hangs (the second local build: 65.42 and 68.02 in 100 turned half round; with the flap 0.01 and 0.01, as before). That second build was committed (196ded1) before I saw it; it is in the bundle's history and superseded by 0d37021.
5. What you asked to look at (11:55 PM) is in pictures 1 and 2: the hard slanting edge of the pool on the west partition, and the cloudy face of the east partition. Both are as my note 2 said of the second build (the flap changed the view as left by 0.28 in 100 or less); I tuned nothing for them.
6. The room is brighter from its measure point: mean 14.25 to 15.15, share over 16 of 255 0.0966 to 0.1430 (flashlight off). White marks that were not there: the lit inside of the wall light's scoop, and the mouth of the hung shade (a flat white patch from the aisle).
7. The five Film hashes are the five of your mails, on eb235ca folded (the long checks) and on the clean tip, which is eb235ca and my merge of `build` ad4e7f7 (0f85955 with the records rec152 on it; no file of the game in that merge). `room.py` is unchanged; R220 holds (all eight rooms, measured on afd8d94).
8. A fault of mine in note 3: its message was headed "12:19 AM" and said the fetch was at 12:15 AM. The attached file's head (12:15 AM) is right; the fetch was at 12:14 AM.

## What is in the bundle

- `rooms-b-30.bundle`, 1,997,104 bytes (MEASURED), `origin/build..team/rooms-b`; `git bundle verify`: "is okay"; its one head is `refs/heads/team/rooms-b` 2dd6b06.
- `build` in my clone at the cut: ad4e7f7 (fetched at 1:11 AM, Dec 14 MT). The bundle needs a7436de, db82191, b31e082, 32afd8d, 687c1ab and ad4e7f7 (STATED by `git bundle verify`).
- 8 commits, each with the trailer once (MEASURED, counted in each message):
  - afd8d94 "Merge origin/build (a7436de) into team/rooms-b": a merge of `build` a7436de (play-38, the build with the new five Film hashes; no file of my rooms; `room.py` the blob eed09c67); R220 was measured on this one, and the before views and the before stills of the measure point were taken on it.
  - 336bd00 "Merge origin/build (b31e082) into team/rooms-b": a merge of `build` b31e082 (the Service corridor of room builder C; MEASURED: against afd8d94 it changes 75 files, none of `src/`, none of my rooms'; `room.py` the same blob).
  - 196ded1 "Paintings: two night lights for the views from inside the two hiding spots (R277)": Paintings: `paintings.py`, the record and the three built files of the SECOND local build (the two night lights, the shade without a flap). Superseded by 0d37021: no file of it is in the tip's tree.
  - feff659 "Paintings: the head of paintings.py says only what was built and measured (words of a comment)": Paintings: three lines of a comment in `paintings.py` (a sentence in the file's head had said the walls are too far for a wall light, which I had not measured); no built file.
  - 6be5a84 "Merge origin/build (687c1ab) into team/rooms-b": a merge of `build` 687c1ab (0aab63b with night-28 and play-40, and the records rec150 on it; MEASURED: against feff659 it changes `data/rooms.json`, `tools/madeout.mjs`, `tools/smoke.mjs` and 40 files under `out/`, `kit/` and `deliver/`; none of `src/`, none of my rooms'; `room.py` the same blob).
  - 0d37021 "Paintings: a flap on the south side of the hung light's shade keeps its light out of the alcove (R277)": Paintings: `paintings.py`, the record and the three built files of the THIRD build, the one that is sent (the flap on the south side of the hung light's shade); the views, the stills and the stand-ins of the after side were taken on this one.
  - eb235ca "Merge build 32afd8d into team/rooms-b": a merge of `build` 32afd8d (xr-32; MEASURED: against 0d37021 it changes six files: `src/xr/index.js`, `src/xr/numbers.js`, `src/xr/words.js`, `tools/xrhands.mjs`, `tools/xrhides.mjs`, `tools/xrtest.mjs`; `room.py` the same blob); the long checks ran on this one.
  - 2dd6b06 "Merge build ad4e7f7 into team/rooms-b": a merge of `build` ad4e7f7 (0f85955: check-59 and rooms-c-23, the Workshop's new night light; with the records rec152 on it; MEASURED: against eb235ca it changes 50 files, none of `src/` or `config/`, none of my rooms'; `room.py` the same blob); the tip that is sent; the short checks ran on this one.
- `git diff --name-only origin/build team/rooms-b` names 5 files: `data/rooms/paintings.json`, `pipeline/blender/rooms/paintings.py`, `public/rooms/paintings.glb`, `public/rooms/paintings_air.exr`, `public/rooms/paintings_light.exr` (MEASURED).
- The room's five files: `pipeline/blender/rooms/paintings.py` (blob 901c442c6e3693b1bb43065d7df31919cfa11e92), the record `data/rooms/paintings.json`, `public/rooms/paintings.glb`, `paintings_light.exr`, `paintings_air.exr`.
- Not in it, as always: `data/rooms.json`, `pipeline/blender/room.py`, `pipeline/rooms.mjs`, `data/map.json`, `data/sight.u8`, `package.json`, anything under `src/`, `config/`, `kit/`, `references/`, `deliver/`, `out/`.
- `room.py` on the tip: blob eed09c677170ba539de3014b5c406f03029fe99f (MEASURED). It is the blob that came with `build` a7436de (play-38). R220: on afd8d94 (my tip db82191 merged with a7436de) all eight of my rooms were built again and give the bytes `build` has: `rest`, `office`, `lobby`, `dock`, `antiq`, `armour`, `hall`, `paintings` HOLD (MEASURED, Dec 13, 10:33 to 10:43 PM).
- Build time (MEASURED): Paintings 158 s for the third local build (Dec 13, within 11:54 PM to 12:00 AM, on feff659) and 155 s when built again in place for the commit (ended 12:03 AM, Dec 14, on 6be5a84, after the measured numbers went into the file's comments); 512 by 512, 64 samples, both times. The two builds gave the same bytes (MEASURED, sha256): `paintings.glb` 4204ae7cbf124c17…, `paintings_light.exr` f50d228e3d88808c…, `paintings_air.exr` 0d31f36f62b5810d…, the record d9efa72774e3f09d…. The second local build had taken 155 s (159 s when built again for its commit 196ded1), the first 202 s.

## What was built

- In `paintings.py`: `LAMPS` has two entries more, both of the config's night kind (cold `#a9c0ff`, STATED by the README; the strength is the config's, the file sets none): `{'kind': 'night', 'at': HUNG}` with `HUNG = (47.2, 3.4, 36.8)`, and `{'kind': 'night', 'at': (59.69, 3.6, 32.2)}`. The yard lantern outside the window that bangs is as it was.
- For H19, the hung light: x 47.2, 3.4 m up, z 36.8. That is over the aisle the alcove looks down: 2.0 m north of the alcove's front (z 38.8), 1.55 m east of the west partition's east face (x 45.65) and 1.8 m west of the middle partition's west end (x 49.0); places STATED by the map, the differences worked out from them. The record's `lamps` lists it with `"fitting": false`: that is the builder's word that IT made no fitting.
- `hung_light(R)`, called first in `pieces(R)`, makes the fitting, as in the Loading dock (`rooms-b-29`): a square shade that widens downward, 0.18 m wide at its top (3.49 m up), 0.42 m wide at its mouth (3.28 m up), open below; an inside skin 8 mm inside the outer one, which takes the lamp's light and lies in a patch of its own on the light sheet; a six-sided stem 2.4 cm thick from the shade's top to the ceiling (6.0 m, STATED by the map's `ceil`). All in the room's `metal`. Sizes STATED by the file (`SHADE`, `CEIL`).
- New against the dock's shade: **a flap on the shade's south side**, hanging straight down from the mouth to 3.00 m (`FLAP = 0.40`, the foot 0.40 m under the light), 0.42 m wide, with an inside skin, a foot and two ends. Why: under "The local builds".
- The mouth cuts the lamp's straight light off 60 degrees from straight down at the east, west and north sides (STATED: 0.21 m out over 0.12 m down), and 28 degrees at the south side (0.21 m out over 0.40 m down).
- For H20, the wall light: the builder's own night light in its scoop shade on the east wall, the light itself at x 59.69, 3.6 m up, z 32.2: over the middle of the confessional (x 58.6 to 59.85, z 31.2 to 33.2, its roof at 2.5 m, STATED by the map), 1.1 m over its roof, and 3.04 m east of the east partition's east face (x 56.65). The record lists it with `"fitting": true`.
- The record's `own` names the shade: `hung_light_shade`, `rough` (the game does not read `own`; MEASURED for `rooms-b-29`: no hit for it in `src/`).
- The game's own lamp spots of this room are at (45, 5, 35) and (55, 5, 35) (STATED by `src/game/things.js` with the span 11 of `config/rules.json`: two spots for a room of 20 by 10 m); the hung light is 3.26 m from the nearer one (worked out), no clash. With the room's lights switched on I took no picture.
- Nothing else of the room is changed: the same furniture, the same pictures on the walls, the alcove's two sides and top as they were (outline and opening the same). The light sheet is laid out anew by the builder, so texels of other pieces differ by a little.

Rough, 4 of 10 at most; not called finished.

## The shape first (your word: "cure it by the shape first")

- H19, the curtained drawings alcove. My piece is the alcove's two sides and its top; the curtain is the game's (R161, R191). Seen in the before pictures (as left): nothing of my piece is in the view. The two black fields at the sides are the game's curtain: MEASURED in the picture, they cover 46 in 100 of its width (the gap runs from 0.23 to 0.768 of the width). Through the gap the aisle is seen whole, to the north wall. So the shape of my piece keeps nothing dark here; the aisle was dark because no light fell in it. No change of shape was made to the alcove.
- H20, the confessional. Seen in the before pictures (as left): nothing of the confessional is in its own view (its faces draw from the outside only); the whole picture is the room. MEASURED in the picture: my east partition's east face fills the left 61 in 100 of it: a wall with pictures on which no light fell. So the shape of the confessional keeps nothing dark; no change of shape was made to it or to the partition.
- Where a shape of mine DID matter: the shade of the hung light. Its first form let the lamp shine into the alcove from the front, where the curtain hangs. That was cured by the shape (the flap), not by moving or weakening the lamp: see the next part.

## The local builds (not sent; my measuring toward the one try that is sent)

MEASURED, the views as the game leaves them, flashlight off, by my count (see the next part), in 100 of the picture. Each row is Paintings built in my clone and folded locally: the first and the second build on afd8d94, Dec 13, 11:13 to 11:33 PM; the third on feff659, 11:54 PM to 12:00 AM. One try a spot is sent: the last row.

| Local build | H19 as left: desktop | H19: Quest | H19 half round: desktop | H19 half round: Quest | H20 as left: desktop | H20: Quest |
|---|---|---|---|---|---|---|
| as `build` has it (no light for either) | 0.02 | 0.02 | 0.01 | 0.01 | 0.05 | 0.05 |
| first: the hung light at (47.2, 3.4, 36.4), the wall light at (59.69, 4.0, 32.2) | 16.63 | 17.43 | not taken | not taken | 30.75 | 38.18 |
| second: the hung light at (47.2, 3.4, 36.8), the wall light at (59.69, 3.6, 32.2) | 15.99 | 17.23 | 65.42 | 68.02 | 12.51 | 19.45 |
| third: the same two places, a flap on the south side of the hung light's shade: THE ONE THAT IS SENT (the same bytes) | 15.71 | 17.10 | 0.01 | 0.01 | 12.60 | 19.37 |

- First build: from H19 the pool was right, but the lit mouth of the shade stood in the view as a pale bar at the upper edge of the clear band; from H20 the light at 4.0 m washed over the whole east face of the partition and the north wall beyond it (30.75 and 38.18 in 100): too much and too even. So the hung light went 0.4 m south (its mouth then stands above what the view shows) and the wall light came down to 3.6 m.
- Second build: both views as wanted, and it was committed (196ded1). Then the after side showed what I had not looked at in the tries: **turned half round inside the alcove, the view was a lit wall** (65.42 and 68.02 in 100 over 16 of 255; the mean of the clear band 27.81 of 255 on the desktop setting and 33.81 on Quest, against 7.67 and 9.00 before; brighter toward the floor). The alcove's front is open in the room's file, because the curtain is the game's and hangs only on the nights the spot is open; so the bake let the lamp shine in at the front and onto the back wall, 0.55 m behind the player. Behind a drawn curtain that is wrong. I stopped the run; nothing of that build was sent.
- Third build, the one sent: a flap on the south side of the shade. Worked out from the file's numbers: the light is 3.4 m up, the flap's foot 0.21 m out and 0.40 m down, so the lamp's straight light ends on the floor 1.79 m south of the light; the alcove's front is 2.0 m south. MEASURED: turned half round the view is 0.01 and 0.01 again, the mean of the clear band 7.69 of 255 on the desktop setting and 9.01 on Quest (7.67 and 9.00 before); as left the view lost 0.28 in 100 on the desktop setting and 0.13 on Quest against the second build.
- Not built: any other place. For H20, MEASURED with my planner (straight light only, cast through the room's file onto the view; the game's pictures then showed 1.5 to 1.9 times its share): the east wall over the confessional at 3.1 m lights nothing in the view (the scoop's own plate cuts the light off), at 3.6 m 8.3 in 100, at 3.8 m 12.4, at 4.0 m 16.5; the same wall north of the confessional (z 30.68) at 3.0 and 3.6 m 0.02 and 1.7; south of it (z 33.9) at 2.6 and 3.0 m 0.00 and 0.03. A wall light for H19 was neither planned through nor built: whether one on the north or the south wall would reach 5 there is UNKNOWN.

## The hides line, before and after, both settings

MEASURED, the game's own view from inside (live play, 960 by 540, flashlight off, my `out/work/hideview3.mjs`; H19 seed 16, H20 seed 8), counted with my `out/work/r29/newcount.py`: the luminance of each pixel of the clear band (rows 14 to 88 in 100 of the height; the bars and the words "E: get out" lie outside it) replaced by the mean of the 7 by 7 round it, counted when over 16 of 255, divided by all the pixels of the picture; given in 100. It is MY reading of your words of 10:19 PM, not the checker's tool: on the pictures of H1 and H12 it gave his stated numbers within 0.03 in 100 (6.22 for his 6.22; 4.79 for his 4.81; 5.75 for his 5.75). Before = afd8d94 folded (Paintings as `build` has it), Dec 13, 10:43 to 10:51 PM. After = 0d37021 folded, the files that are sent, Dec 14, 12:14 to 12:18 AM (the views and the stills; the stand-ins 12:18 to 12:28 AM).

| View from inside | Desktop: before | Desktop: after | Quest: before | Quest: after |
|---|---|---|---|---|
| H19 (the curtained drawings alcove), as the game leaves the view (north) | 0.02 | **15.72** | 0.02 | **17.10** |
| H19, turned half round | 0.01 | **0.01** | 0.01 | **0.01** |
| H20 (the confessional), as the game leaves the view (west) | 0.05 | **12.62** | 0.05 | **19.37** |
| H20, turned half round | 0.01 | **0.01** | 0.01 | **0.01** |

The same pictures counted as drawn (each pixel by itself, the grain in; not the line's number, given for comparison with my earlier mails):

| View from inside | Desktop: before | Desktop: after | Quest: before | Quest: after |
|---|---|---|---|---|
| H19, as left | 1.59 | 16.60 | 0.00 | 16.86 |
| H19, half round | 2.24 | 2.26 | 0.00 | 0.00 |
| H20, as left | 2.38 | 15.86 | 0.02 | 19.29 |
| H20, half round | 2.14 | 2.11 | 0.00 | 0.00 |

- As the game leaves the view, both hides stand over the bar of 5 on both settings; the lowest is H20 on the desktop setting, 12.62. As left is the better of the two directions in both hides; turned half round both look at their own back wall and stay as they were (0.01).
- The third local build gave 15.71 and 12.60 on the desktop setting where this run gives 15.72 and 12.62: two runs of the same files (the game's grain differs from run to run); Quest gave the same numbers both times (17.10 and 19.37). My note of 12:15 AM named the local build's numbers.
- H20 is 6.75 in 100 lower on the desktop setting than on Quest (12.62 against 19.37): the lit band on the partition is faint there (picture 2, rows 3 and 4). It still stands 7.6 over the bar.
- What is lit, H19: the east face of the west partition (a pale pool with a hard slanting upper edge: the cut-off of the shade), the floor of the aisle, and the near part of the middle partition's south face at the right, with a slanting edge across its picture. The far end of the aisle and the north wall with its picture look as dark as before (looked at, not measured).
- What is lit, H20: the lower part of the east partition's east face (MEASURED in the Quest picture: the rows of the picture from 261 to 418 of 540 have a mean over 16 on that face), cloudy, not even; above it the face is dark; below it a dark level band with a straight upper edge (worked out from the places: the shadow of the confessional's own roof, which reaches about 0.5 m up the partition); at the right a pale ragged patch on the north wall.
- No white mark in either view: the brightest pixel in the clear band is 120 to 126 of 255 before and after (the small pale dot in the middle of the view, which is in the before pictures too). The lamp's fittings are not in either view.

## The three stand-ins, at 6 m and at 3 m, from inside H19 and H20

MEASURED with `tools/madeout.mjs --hides H19,H20 --who statue,lamp,listener --at 6,3 --hold` on both settings (the night held; the places are the tool's own). After = 0d37021 folded. Before = the same commit with the room's five files as afd8d94 has them (`git checkout afd8d94 --` those five; the commit's files put back after, MEASURED: `paintings.glb` sha256 4204ae7cbf124c17… again), folded, Dec 14, 12:03 to 12:14 AM (the after side 12:18 to 12:28 AM). Both sides were taken with the tool as `build` 687c1ab has it (night-28: it places a stand-in by the rules' sight where free floor gives none). "Squares" and "by" are the tool's.

The tool's line for "made out" (STATED by its record): "squares >= 12 and by >= 16".

| Hide | Stand-in | Distance, place, off the line of sight | Desktop before: squares, by, made out | Desktop after | Quest before | Quest after |
|---|---|---|---|---|---|---|
| H19 | Statue | 6 m, (47.6, 33.3), 0 degrees | 7, 23.5, no | 7, 23.5, no | 8, 24.6, no | 8, 24.6, no |
| H19 | Lamplighter | 6 m, (47.6, 33.3), 0 degrees | 1426, 34.4, yes | 1355, 30.9, yes | 1605, 35.6, yes | 1438, 32.2, yes |
| H19 | Listener | 6 m, (47.6, 33.3), 0 degrees | 14, 45.8, yes | 14, 45.7, yes | 26, 32.6, yes | 24, 34.2, yes |
| H19 | Statue | 3 m, (47.6, 36.3), 0 degrees | 24, 25.3, yes | 149, 21.7, yes | 25, 28, yes | 168, 24.1, yes |
| H19 | Lamplighter | 3 m, (47.6, 36.3), 0 degrees | 233, 37.5, yes | 124, 48.5, yes | 250, 36.8, yes | 126, 47, yes |
| H19 | Listener | 3 m, (47.6, 36.3), 0 degrees | 132, 40.6, yes | 133, 31.2, yes | 186, 35.4, yes | 161, 30.7, yes |
| H20 | Statue | 6 m: the tool stood none ("no free place with a clear line from the way in within 40 degrees of the view, over free floor or by the rules' sight") | not stood | not stood | not stood | not stood |
| H20 | Lamplighter | 6 m: the tool stood none ("no free place with a clear line from the way in within 40 degrees of the view, over free floor or by the rules' sight") | not stood | not stood | not stood | not stood |
| H20 | Listener | 6 m: the tool stood none ("no free place with a clear line from the way in within 40 degrees of the view, over free floor or by the rules' sight") | not stood | not stood | not stood | not stood |
| H20 | Statue | 3 m, (56.6, 30.7), 30 degrees | 22, 14.6, no | 23, 14.5, no | 36, 16.8, yes | 58, 15.7, no |
| H20 | Lamplighter | 3 m, (56.6, 30.7), 30 degrees | 500, 29.6, yes | 484, 29.8, yes | 550, 30.5, yes | 525, 30.7, yes |
| H20 | Listener | 3 m, (56.6, 30.7), 30 degrees | 186, 39, yes | 163, 40.6, yes | 239, 39.6, yes | 195, 42.6, yes |

- 12 rows on two settings are 24. 23 hold the tool's word they had (6 of them "not stood": from H20 the tool finds no place at 6 m, before and after). None is won. **One is lost by the tool's line: the Statue 3 m from H20 on Quest, from 36 squares by 16.8 (made out) to 58 squares by 15.7 (not made out; the line asks 16).**
- What that row is made of, MEASURED on the tool's own two pairs of pictures with its own rule (squares of 4 by 4 pixels that differ by more than 12 of 255; my recount gives the tool's four numbers exactly: 36 by 16.8, 58 by 15.7, and on the desktop setting 22 by 14.6, 23 by 14.5): before, all 36 squares are the Statue's pale head. After, the head is the same 36 squares by 16.8; 22 squares more differ, all of them darker with the Statue than without it (its body and legs against the lit lower part of the north wall), by 14.0 in the mean. The mean of all 58 is 15.7. So by the line a stand-in that was made out is lost; in the picture the head shows as it did, and the legs show where they did not (picture 4, bottom). Which of the two counts is for you to rule. I judge no fault and built nothing to move the number.
- On the desktop setting the same Statue was not made out before (22 by 14.6) and is not after (23 by 14.5): its head alone, as before. The tool stands it at (56.6, 30.7), north of the partition's end; the head's squares are the same before and after on both settings, so the new light does not show on the figure itself, only on the wall behind its legs.
- From H19 the Statue at 6 m is not made out before or after on either setting (7 squares by 23.5, 8 by 24.6; the line asks 12 squares): it stands at (47.6, 33.3), beyond the pool. At 3 m it stands in the pool: 24 to 149 squares on the desktop setting, 25 to 168 on Quest.
- From H19 the Lamplighter differs in fewer squares than before (at 6 m 1,426 to 1,355 and 1,605 to 1,438; at 3 m 233 to 124 and 250 to 126), at 3 m by more (37.5 to 48.5, 36.8 to 47), at 6 m by less (34.4 to 30.9, 35.6 to 32.2). My reading, not measured: the light it carries shows less against a lit aisle. All four rows stay far over the line (12 squares, by 16).
- The Listener is made out in every row it stands in, before and after.

## How much brighter the room became

`npm run measure` holds no brightness. So the room is MEASURED on stills: `tools/still.mjs`, Quest setting, 1600 by 900, 75 degrees, no game things, luminance of 255, the whole picture. The two rows of the measure point: before on afd8d94 folded (Dec 13, 10:43 to 10:51 PM), after on 0d37021 folded. The two other rows: before and after as for the stand-ins.

| Still, Quest setting, 1600 by 900 | Mean before | Mean after | Share over 16 before | Share over 16 after | Darkest pixel before, after | Brightest before, after | Pixels over 150 before, after | Pixels at 250 or more before, after |
|---|---|---|---|---|---|---|---|---|
| The measure point (eye 59.5, 1.62, 39.5 aimed at 49.1, 1.5, 30.1), flashlight off | 14.25 | 15.15 | 0.0966 | 0.1430 | 5.0, 5.0 | 212, 251 | 4287, 4684 | 0, 73 |
| The measure point, flashlight on | 18.51 | 19.38 | 0.2295 | 0.2509 | 5.0, 5.0 | 212, 251 | 8030, 8415 | 0, 73 |
| The aisle before the alcove from the south-east (eye 50.6, 1.62, 38.7 aimed at 46.6, 1.9, 35.2), flashlight off | 12.28 | 22.21 | 0.0057 | 0.3514 | 5.0, 5.0 | 197, 253 | 78, 1206 | 0, 631 |
| The confessional and the east wall over it from the south (eye 57.6, 1.62, 37.4 aimed at 58.7, 2.3, 32.0), flashlight off | 12.58 | 13.27 | 0.0119 | 0.0570 | 5.0, 5.0 | 241, 251 | 128, 1110 | 0, 113 |

- From the measure point with the flashlight off the room's mean rises from 14.25 to 15.15 of 255 and the share over 16 from 0.0966 to 0.1430. With the flashlight on: 18.51 to 19.38, 0.2295 to 0.2509.
- Never fully black: the darkest pixel is 5.0 of 255 in every still, before and after.
- White marks, MEASURED (pixels at 250 or more; none before in any of the four stills): from the measure point 73, of them 70 in one mark of 12 by 14 pixels at the upper right: the lit inside of the wall light's scoop over the confessional. The mouth of the hung shade is there 60 pixels over 150 (22 by 4 pixels), none at 250. In the still of the aisle the mouth of the hung shade is one flat white patch: 602 pixels at 250 or more (39 by 26 pixels), 1,128 over 150. In the still of the confessional the scoop's inside is 112 pixels at 250 or more, and under it on the wall, just over the confessional's roof, a second pale blot of 504 pixels over 150.
- The west partition's east face is now the largest pale thing in the room from the measure point: a pale panel with a round-topped pool of light on it (picture 3, below, left of the middle).
- The pale strips at the left edge of the measure point's stills are the window; they are in the before still too. Over 150 in the whole still: 4,287 pixels before, 4,684 after. After, 330 of them are the scoop, 181 the wall under it, 60 the hung shade's mouth. The window's upper strip is 1,264 pixels before and 1,090 after (it begins 20 rows lower); why is UNKNOWN: the before still was taken on afd8d94, the after still on 0d37021, and the builder lays the light sheet out anew.
- The 128 pixels over 150 at the left edge of the confessional's still are in the before still at the same place; they are not of this bundle. What they are is UNKNOWN (I did not look).

## The lines (your measure of 11:39 AM)

MEASURED with my `out/work/lines.py` on the built files, before (the files of afd8d94) and after (the files that are sent): the tool's output is the same, line for line. The shade, its flap and the stem hang from 3.00 m up and touch no outline below 1.75 m; the wall light's fitting is at 3.6 m.

- `part1`, `part2`, `part3` (the three partitions): 13,384, 13,404 and 13,343 lines cast, 0 pass, before and after.
- `alcove` (H19): 15,635 lines cast, 0 pass; `confessional` (H20): 16,043 lines cast, 0 pass; before and after. Neither piece was changed: outline and opening as they were.
- None between 2 mm and 3 cm inside an outline, none deeper: no line passes at all. The tool's last line both times: "SUM of lines that pass, paintings: 0; of them more than 3 cm inside an outline: 0".

## What it costs

MEASURED, software drawing, with the records folded in my clone only.

| File | Before (as `build` has it) | After (sent) | Change |
|---|---|---|---|
| `public/rooms/paintings.glb` | 308,372 | 315,756 | +7384 |
| `public/rooms/paintings_light.exr` | 955,373 | 944,262 | -11111 |
| `public/rooms/paintings_air.exr` | 43,471 | 44,156 | +685 |
| the three together | 1,307,216 | 1,304,174 | -3042 |

| Part of `paintings.glb` | Triangles before | After |
|---|---|---|
| `paintings_case` | 2 | 2 |
| `paintings_floor` | 56 | 56 |
| `paintings_metal` | 428 | 514 |
| `paintings_plaster` | 2,270 | 2,270 |
| `paintings_wood` | 766 | 766 |
| all | 3,522 | 3,608 |

| View, Quest setting | Before: calls, shadow calls, triangles | After: calls, shadow calls, triangles | Things drawn, things in the shadow pass (before, after) | Errors in the page |
|---|---|---|---|---|
| The Paintings gallery's measure point (eye 59.5, 1.62, 39.5) | 63, 9, 115,322 | 63, 9, 115,494 | 54 and 9, 54 and 9; the two lists of names are the same | none |

- No draw call more, no part more, no material more (your word of 10:12 AM): the shade, its flap, the stem and the wall light's fitting are joined into `paintings_metal`, which exists; it grows by 86 triangles (428 to 514). The other four parts are the same.
- The names of the things drawn at the measure point are the same list before and after; 172 triangles more are drawn in that frame (115,322 to 115,494: the 86 in the picture and in the shadow pass).
- The three built files together are 3,042 bytes smaller than before; `paintings.glb` is 7,384 bytes larger.
- `npm run measure`'s rows: see "Measure rows".

## Checks

All MEASURED here, software drawing. Which tree each was taken on:

| Check | Tree | When (MT) | Last line |
|---|---|---|---|
| `npm run determinism -- --samples 2` | eb235ca with the records folded in my clone only | 12:29 AM | "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e |
| `npm run smoke` | the same | 12:31 AM | "SMOKE PASS" |
| `npm run measure` | the same | 12:42 AM | "wrote out/measure.json"; 46 rows, every one "under" |
| `npm run measure -- --start --size 640x360` | the same | 12:51 AM | "PASS" (both settings) |
| `npm run feed` | the same | 1:05 AM | "FEED PASS" |
| `npm run determinism -- --samples 2` | the clean tip 2dd6b06, the one sent (nothing folded) | 1:07 AM | "DETERMINISM PASS", the same five hashes |
| `npm run smoke` | the same | 1:09 AM | "SMOKE PASS" |
| `npm run gate` | the same | 1:09 AM | "GATE FAILED (1)": the one failing line is "FAIL  branch  on team/rooms-b"; 1780 tracked files, none over 50 MB |
| `node pipeline/rooms.mjs --check` | the clean tip 2dd6b06 (nothing folded) | 1:09 AM | exit 1, "data/rooms.json is NOT what the records give: run node pipeline/rooms.mjs" (the fold is not mine; expected until the Play settings builder folds the room's new record, R225) |

- The long checks (determinism, smoke, the two measures, feed) ran on eb235ca, 12:29 AM to 1:05 AM, with the records folded in my clone only; eb235ca is 0d37021 (the room's last commit) and my merge of `build` 32afd8d (12:28 AM).
- While they ran, your mail of 12:50 AM named `build` 0f85955. When the long checks had ended I fetched (1:06 AM): `build` was ad4e7f7, which is 0f85955 and the one commit of records rec152 on it (MEASURED: `git log 0f85955..ad4e7f7` names that one commit). I merged ad4e7f7 (1:06 AM); the tip that is sent is that merge. A run of the short checks that had just begun on eb235ca was stopped by hand for it; nothing of it is used.
- The short checks (determinism, smoke, gate) and `node pipeline/rooms.mjs --check` ran on the clean tip that is sent (1:06 to 1:09 AM).
- "Folded in my clone only" means: `node pipeline/rooms.mjs` run here, so that `data/rooms.json` holds the new record of Paintings ; that file is not in the bundle and was put back before the short checks and the cut.
- Between 0d37021 (the tree of the after views, stills and stand-ins, and of the before stand-ins and the two before stills of the lights) and eb235ca (the tree of the long checks) lies my merge of `build` 32afd8d, MEASURED by `git diff --name-only 0d37021 eb235ca`: 6 files: `src/xr/index.js`, `src/xr/numbers.js`, `src/xr/words.js`, `tools/xrhands.mjs`, `tools/xrhides.mjs`, `tools/xrtest.mjs`. No room's file and no tool I measured with. Because three of them are of `src/xr/`, I took the two views as left once more on the tip 2dd6b06, folded (Dec 14, 1:09 AM to 1:11 AM): H19 15.74 (desktop) and 17.10 (Quest), H20 12.65 and 19.37, by my count; on 0d37021 they were 15.72 and 17.10, 12.62 and 19.37. The stills and the stand-ins were not taken again.
- Between afd8d94 (the tree of the before views and of the before stills of the measure point, Dec 13, 10:43 to 10:51 PM) and 0d37021 lie the room's five files and my merges of `build` b31e082 and 687c1ab, MEASURED by `git diff --name-only afd8d94 0d37021`: 118 files, none under `src/` or `config/`; under `tools/`, `pipeline/` and `data/`: `data/rooms.json`, `data/rooms/corridor.json`, `data/rooms/paintings.json`, `pipeline/blender/rooms/corridor.py`, `pipeline/blender/rooms/paintings.py`, `tools/madeout.mjs`, `tools/smoke.mjs`.
- Between eb235ca and the tip 2dd6b06 lies my merge of `build` ad4e7f7, MEASURED by `git diff --name-only eb235ca 2dd6b06`: 50 files: none under `src/` or `config/`, no file of the game; the Workshop's five files (room builder C, rooms-c-23); under `tools/`: `tools/play-hides.mjs`, `tools/play-lamp.mjs`, `tools/play-lib.mjs`, `tools/play-sheets.py`; the rest records under `out/`, `kit/` and `deliver/` (counted: 41). No file of Paintings. On the tip itself: the short checks and the two views named above.
- `npm run measure`, the start check and `npm run feed` are MEASURED on eb235ca only, as your word of 2:23 PM allows: the Workshop's new night light is not in those runs, so rows that see the Workshop may differ on the tip (not measured by me).
- The Film setting: "DETERMINISM PASS" with 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520, the five of your mails of 10:30 PM, 12:11 AM and 12:50 AM, on eb235ca folded (the long checks) and on the clean tip 2dd6b06, which is eb235ca and my merge of `build` ad4e7f7 (no file of the game in that merge).

## Measure rows

MEASURED, `npm run measure`, two trees: after = eb235ca folded (with the records folded in my clone only; the tip that is sent is one merge of `build` further, see "Checks"); before = e2bb504 folded, my last measure (Dec 13, 9:49 PM, for `rooms-b-29`). Between the two lie Paintings' five files of this bundle and everything `build` took between: Storage (room builder C), play-38 (the Sculpture court's caged lamp; `room.py` as the blob eed09c67), the Service corridor (room builder C) and its fold into `data/rooms.json`, night-28 (`tools/madeout.mjs`, `tools/smoke.mjs`), xr-32 (three files of `src/xr/`, three tools) and the records; MEASURED: `git diff --name-only e2bb504 eb235ca` names 224 files, of them 13 under `public/rooms/` and 3 under `src/`.

| Point, setting, tree | Calls | Shadow calls | Triangles | Frame of two eyes: calls | Frame of two eyes: triangles | Programs | Textures | MB of textures on the card | MB of vertices |
|---|---|---|---|---|---|---|---|---|---|
| `paintings`, quest, before | 63 | 9 | 114,774 | 117 | 182,118 | 38 | 53 | 235.9 | 13.9 |
| `paintings`, quest, after | 63 | 9 | 115,494 | 117 | 183,198 | 38 | 53 | 235.9 | 14.0 |
| `paintings`, desktop, before | 79 | 9 | 182,790 | (one eye) | (one eye) | 42 | 70 | 427.4 | 38.2 |
| `paintings`, desktop, after | 79 | 9 | 183,510 | (one eye) | (one eye) | 42 | 70 | 427.4 | 38.3 |
| `start`, quest, before | 57 | 14 | 244,588 | 100 | 373,169 | 39 | 53 | 235.9 | 13.9 |
| `start`, quest, after | 57 | 14 | 245,136 | 100 | 373,991 | 39 | 53 | 235.9 | 14.0 |
| `start`, desktop, before | 73 | 14 | 720,606 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.2 |
| `start`, desktop, after | 73 | 14 | 721,154 | (one eye) | (one eye) | 43 | 70 | 427.4 | 38.3 |

- All 46 rows: every row's word is "under".
- Rows whose calls, shadow calls or frame of two eyes differ from my measure for `rooms-b-29`: none.
- Fields that differ in any row between the two measures: frameTriangles (23 rows), shadowTriangles (46 rows), triangles (46 rows), trianglesWhole (46 rows), vertexMB (46 rows).
- Against `build`'s own record `out/measure.json` (it says commit 9f098b7, STATED by that file): rows that differ in calls, shadow calls or the frame of two eyes: dock desktop, hall-air desktop, rest desktop, storage desktop, dock quest, hall-air quest, rest quest, storage quest. The `paintings` rows there: quest 63 calls, 9 shadow; desktop 79 calls, 9 shadow.
- The heaviest frames of two eyes: `court-west` 168, `court-nw` 146, `line-court` 132, `line-galleries` 125 (of 200).

## Feed

MEASURED, the lines of `npm run feed` on eb235ca folded, mean and share of the picture over 16 of 255 (the check asks for half and passes). Before = my run for `rooms-b-29` on e2bb504 folded.

| Camera | Before: mean, share | After: mean, share |
|---|---|---|
| 1 Lobby | 74.3, 99.5 | 74.3, 99.5 |
| 2 Great Hall | 35, 89.3 | 35.1, 89.3 |
| 3 Armour hall | 74.9, 96.7 | 75, 96.7 |
| 4 Sculpture court | 48.6, 95.2 | 48.6, 95.2 |
| 5 Antiquities | 47.2, 91.7 | 47.2, 91.7 |
| 6 Paintings | 47, 94.3 | 54.7, 95.4 |
| 7 Service corridor | 62.8, 99.7 | 62.8, 99.7 |
| 8 Storage | 76.1, 99.9 | 76.1, 99.9 |
| 9 Loading dock | 55.7, 95.4 | 55.7, 95.4 |

- Camera 6 looks into the Paintings gallery (name STATED by the feed's record).
- Cameras whose two numbers are not the same in both runs: 2 Great Hall, 3 Armour hall, 6 Paintings.
- Between the two runs lie: Paintings' five files of this bundle and everything `build` took between: Storage (room builder C), play-38 (the Sculpture court's caged lamp; `room.py` as the blob eed09c67), the Service corridor (room builder C) and its fold into `data/rooms.json`, night-28 (`tools/madeout.mjs`, `tools/smoke.mjs`), xr-32 (three files of `src/xr/`, three tools) and the records; MEASURED: `git diff --name-only e2bb504 eb235ca` names 224 files, of them 13 under `public/rooms/` and 3 under `src/`.

## The pictures (four; each looked at 480 wide, at full size part by part, and brightened four times)

All four: JPG, quality 88, 1,600 wide. Pictures 1 and 2 are the game's own views (live play, 960 by 540 each, here at 800 by 450); the before rows were taken on afd8d94 folded, the after rows on 0d37021 folded. In each: as drawn at the left, brightened four times at the right; rows from the top: Quest before, Quest after, desktop before, desktop after.

1. `rooms-b-30-1-paintings-from-the-alcove-H19-…jpg`: the view as left from inside the curtained drawings alcove. Wrong or weak in it, said plainly: after, the west partition's face (left) carries a pale pool whose upper edge is a hard slanting line, the cut-off of the shade; it looks like a cut-out, not like a lamp's glow. The same hard slanting edge runs across the picture on the middle partition at the right. The far end of the aisle stays dark: the picture on the north wall is hardly made out as drawn, after as before. Brightened four times the pool and the floor burn out to white (in the brightened copy only; as drawn the brightest pixel is 120 to 121 of 255, the small dot in the middle, before and after). The black fields at both sides are the game's curtain. On the desktop setting the grain shows as speckle when brightened, before and after.
2. `rooms-b-30-2-paintings-from-the-confessional-H20-…jpg`: the view as left from inside the confessional. Wrong or weak in it: after, the lower part of the east partition's face is lit in a cloudy, blotchy band with a ragged upper edge; it looks like a stain more than like light. Above it the face and the upper halves of the two pictures stay dark; below it lies a dark level band with a straight edge (the shadow of the confessional's own roof, worked out). At the right the north wall carries a ragged pale patch. As drawn the band is a faint grey haze on both settings, fainter on the desktop setting (rows 3 and 4); it is the brightened copies that show its cloudiness. The small pale mark right of the middle (at the partition's north end) and the small dot are in the before pictures too.
3. `rooms-b-30-3-paintings-measure-point-flashlight-off-before-above-after-below.jpg`: the room from its measure point, Quest setting, flashlight off, `tools/still.mjs` (no game things), before (afd8d94 folded) above, after (0d37021 folded) below. Wrong in it: after, the west partition's face is a pale panel with a round-topped pool, the first thing the eye goes to after the window; the hung shade shows a small pale mouth; at the upper right the wall light's scoop is a white stroke with a pale streak on the wall under it; the confessional under it is a flat dark block, before and after. The room is otherwise as dark as before.
4. `rooms-b-30-4-paintings-hung-light-top-wall-light-middle-statue-3-m-from-H20-quest-before-after-bottom.jpg`: three parts. Top: the hung light from the south-east of the aisle (after, flashlight off). Wrong: the shade's mouth is one flat white patch without any shading; the shade and its flap read as one dark wedge; the stem is a thin dark line to the ceiling; the pool's hard round-topped edge shows on the partition under it. Middle: the confessional and the wall light over it from the south (after, flashlight off). Wrong: the scoop's lit inside is a white stroke, and a second pale blot sits on the wall just over the confessional's roof; the partition at the left carries the cloudy band; a small white mark at the left edge is in the before still too (not of this bundle; what it is UNKNOWN). Bottom: the Statue's stand-in 3 m from H20 on Quest, the tool's own pictures (`tools/madeout.mjs`), before above and after below, as drawn left and brightened four times right. As drawn the Statue is hard to make out both times: before, only its pale head can be told from the dark; after, the head as before and the legs a little darker than the lit haze behind them; the trunk is lost against the dark upper wall both times.

Looked at three ways each (480 wide, part by part at full size, brightened four times). Nothing was held back.

## Decisions I took

- The source for H19: one night light of the config's kind hung over the aisle in a shade of my own, as you took it for the dock (your mail of Dec 13, 9:57 PM). The aisle lies between two partitions that are my own pieces; the builder hangs no fitting on them and gives a light this far from a wall none. A wall light for H19 I did not build; one try a spot, and I took the place where the view looks.
- Its place: 2.0 m in front of the alcove, 3.4 m up, so that the pool lies on the floor of the aisle and on the two partition faces the gap in the curtain shows, and the lit mouth stands above what the view shows.
- The flap on the shade (by R191 and your word "cure it by the shape first"): the lamp, its place and its strength stay; the shape of my shade keeps its straight light out of the alcove. It is not a piece of the map; the shade hangs clear of every outline (the lines measure is unchanged).
- The source for H20: the builder's wall night light on the east wall over the confessional, at 3.6 m. At 4.0 m the face of the partition was lit all over; under about 3.1 m the scoop's own plate cuts the light off before it reaches the partition (MEASURED with my planner). 3.6 m leaves the upper part of the face dark.
- I aimed at the direction the game leaves (as left) on both settings, with room over the bar, not at the bar itself.
- `README.md` (Lamps) says "One night light a room; a second only by the lead's ruling". I read R277 as the ruling for these two. I did not change the README (it is not among my files).
- Three commits of mine for one room: the second (feff659) changes words of a comment only (a sentence in the file's head had said that the walls are too far for a wall light, which I had not measured); the third carries the flap and is the one whose built files are sent.
- The Statue's row from H20 (lost by the tool's line): I sent the bundle as it is and put the row first. One try a spot is your word, and the row's two parts (head the same, legs new) are measured, so a second try of mine would have aimed at a line's mean, not at what is seen. If you rule that the row must hold by the line, the plain cures I see are yours to choose: the wall light lower or further north (less light behind the Statue's legs, less in the view), or the line counted on the squares that were over 12 before.
- After the merge of `build` 32afd8d I took the two views as left once more on the tip (see "Checks"), because that merge changes files of `src/xr/`.

## Open items

1. The Statue at 3 m from H20 on Quest: lost by the tool's line (58 squares by 15.7 against 36 by 16.8), with its head unchanged and its legs newly showing. Yours to rule (see "First" and "The three stand-ins").
2. The Statue at 3 m from H20 on the desktop setting: not made out before (22 by 14.6) nor after (23 by 14.5). The light of this bundle does not show on the figure where the tool stands it.
3. The Statue at 6 m from H19: not made out before or after on either setting (7 and 8 squares). It stands beyond the pool.
4. From H20 at 6 m the tool stands no stand-in, before and after.
5. The hard slanting upper edge of the pool on the west partition's face, seen from H19 (picture 1): the cut-off of the shade. Noted by you for the quality round; not chased.
6. The cloudy face of the east partition and the ragged pale patch on the north wall, seen from H20 (picture 2): the light sheet's grain at this size (13.05 texels a metre, STATED by the build's `BAKE` line). Noted by you for the quality round; not chased.
7. The mouth of the hung shade is a flat white patch from the room (602 pixels at 250 or more in the still of the aisle), as in the Loading dock. The flap cannot be told from the shade in the stills: the shade reads as one dark wedge.
8. The lit inside of the wall light's scoop over the confessional is a white mark from the measure point (70 pixels at 250 or more), with a pale blot on the wall under it, over the confessional's roof. It is the builder's own fitting, as on every wall light.
9. The west partition's east face is a pale panel from the measure point, the largest pale thing in the room after the window.
10. The record lists the hung light with `"fitting": false` (the builder's word that it made none); the shade is named in `own` as `hung_light_shade`. Whether a reader of the record takes `"fitting": false` wrongly is UNKNOWN.
11. With the room's own lights switched on I took no picture of the new lights. UNKNOWN how the shade looks then.
12. Whether a wall light could have served H19 is UNKNOWN (not planned through, not built).
13. On the desktop setting H20's line is 12.62 against 19.37 on Quest. Why the two settings differ by that much there I did not measure.
14. The second build's commit 196ded1 stays in the history of the bundle (merge, never rebase); its built files are not in the tip's tree.
15. R280 (the flat blue face from H11 at 45 degrees right) is not looked at yet; it goes with the Armour hall.

## Requests

- REQUEST: a ruling on the Statue at 3 m from H20 on Quest (see "First", 1): does the tool's line stand as it is (then the row is lost and H20's light needs another place), or does the row count as held because the 36 squares of the head are unchanged?
- The fold of Paintings into `data/rooms.json` is the Play settings builder's, as your mail of 11:55 PM says: until then `node pipeline/rooms.mjs --check` ends with exit 1 on a tree with this bundle (MEASURED on the tip, see "Checks"). Every picture and number of mine was taken with the record folded in my clone; what the game draws of the room on the clean tip before the fold I did not measure.

## Next

The Armour hall, `rooms-b-31`: the night light for the sentry box (H11) on the west wall at (0.31, 3.4, 15.2) and the one for the campaign tent (H12, R279, your ruling of 11:18 PM) on the south wall at (11.0, 2.8, 29.69), each in a commit of its own; with it the hall from its measure point with the flashlight off before and after (mean and share over 16 of 255), the stand-ins from H11 and from the tent, the tent from the hall, my count on both settings. Then J5 (the Loading dock's roller door alarm). I do not wait.
