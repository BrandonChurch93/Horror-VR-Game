# rooms-c-33: the Plant room, the line of J1 names the place of the night's small red light (R367; room builder C to the lead), 11:11 AM MT, Dec 15

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Plant room is rough (at
most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine.

FIVE THINGS FIRST:
- THIS PIECE DOES NOT RAISE THE MEASURE POINT OF THE PLANT ROOM: the still from the measure point with the flashlight off is THE SAME FILE with and without the field on both settings (0 of 1,440,000 pixels differ; mean 9.98 of 255 on the Quest setting, 8.77 on desktop); no fault is on at the measure point. One row of the hide H7 reads HIGHER than its before, the view as left (Quest setting 1.72 -> 2.31 in 100): that is the corridor's night light beside D5 of my earlier commit 9349c3a seen through the doorway, not this piece (section 4, picture 3).
- THE LINE OF J1 HAS THE FIELD `light`: 59.45, 1.3, 2.6, THE PLACE OF YOUR MAIL 418. `tell` (59.78, 1.4, 2.32), `face` and `move`
  are as they were: my mark stays where I built it. One commit, 9c389f2, two files (`plant.py`, `data/rooms/plant.json`).
- NO BUILT FILE CHANGES. Built twice: plant.glb, plant_light.exr and plant_air.exr are THE SAME BYTES as on `build` and as each
  other (R220). No lamp is added, moved or taken away; the light is the night builder's and is on only while J1 is broken.
- WITH THE FOLD IN MY CLONE THE NIGHT BUILDER'S CHECK PASSES ON THE PAGE'S OWN LINE, with no `--place`: "TELL LIGHT PASS: 11 of 11 checks" on both settings; the lever's pixels over 12 of 255: Quest setting dark 2,172 of 2,035 wanted; Quest setting bright 2,236 of 2,066 wanted; desktop dark 2,198 of 2,011 wanted; desktop bright 2,231 of 2,033 wanted (section 3,
  picture 1).
- THE PLACE LIES IN THE PLANE THE LEVER SWINGS IN. With the lever down (the fault on) nothing stands there. Thrown, the light
  is inside the arm at step 7 of the 12 steps of the fix and the whole lever is black; from step 5 on the handle's face to the
  eye is black. The place of the request does the same at step 10. A place out of the lever's reach fails the check. So I
  built your place and ask for no other; it is an open item (section 2, picture 2). No ruling is needed unless you want one.

## 1. What is sent
- Bundle `rooms-c-33.bundle`: 3,407 bytes, sha256 c509a503e748e82e103143c487eaa4b54acb7da0ddf327d28aca9451df207cd6, `git bundle verify`: "is okay"; one head, `refs/heads/team/rooms-c` at 9c389f2381ffc715f2b86a6aa2b31bdd8114c80a; cut as `origin/build..team/rooms-c`. NOT MERGED WITH THE NEWEST `build`, by your mail 443 ("on your tip as it is"): my tip stands on 618d7ff, the six checks ran there; `build` is e4b5888 now. A trial merge without touching the tree (`git merge-tree --write-tree HEAD origin/build`) is clean, exit 0. Between 618d7ff and e4b5888 `build` changes none of `plant.py`, `data/rooms/plant.json`, the three built files of the Plant room and `data/rooms.json` (READ: `git diff --stat`). The commits of rooms-c-32 are on `build` now and are not in this bundle
- Commits not on `build` (fetched at 11:09:11 AM MT, `build` is e4b5888):
  - 9c389f2 Plant room: the line of J1 names the place of the night's small red light (R367): the piece.
  - 25ca9b9 Merge origin/build 618d7ff into team/rooms-c before the Plant room's line of J1 (R367): the merge the piece stands on.
- The change of 9c389f2 (11 lines added, 1 taken away, 2 files):
  `pipeline/blender/rooms/plant.py`: `LIGHT = (59.45, 1.30, 2.6)` with five lines of comment (R367, your mail 418; that it
  lies in the plane the arm swings in), and `'light': list(LIGHT)` on the line of J1 in `OWN_THINGS`.
  `data/rooms/plant.json`: the five lines of the field `light` in `own_things`, written by the build; no other line changes.
- BUILT FILES (MEASURED; `blender --background --factory-startup --python pipeline/blender/room.py -- --room plant --bake 512
  --bake-samples 64`, Blender 4.5.3 LTS; `room.py` blob 06fe7808, R192; `plant.py` blob b90465be), two builds, 42.6 s and 41.9 s:

| file | bytes | sha256, first 16 | second build | against the file of `build` 618d7ff |
|---|---|---|---|---|
| public/rooms/plant.glb | 224,184 | ccc86e5537f9b463 | the same bytes | the same bytes |
| public/rooms/plant_light.exr | 895,947 | 63a4475a245ce315 | the same bytes | the same bytes |
| public/rooms/plant_air.exr | 13,736 | 756a981ec334db86 | the same bytes | the same bytes |

  So none of the three is in the bundle. The lever's model (`public/props/breaker_lever.glb`, 4,928 bytes) and `data/props.json`
  are not built again and not touched.
- NOT IN THE BUNDLE, by the brief: `data/rooms.json` (folded in my clone only for the checks that need it), `out/`.

## 2. The place and the lever (READ in `plant.py`, worked out, then SHOWN)
- The lever turns about the line 59.74, 1.25 (x, height) at z 2.6, 4 cm before the panel's face. Its arm is 3 cm wide and 1.6 cm
  thick and reaches 36 cm, where the handle (3.6 cm thick, 14 cm long, along the wall) sits. Down (the fault on, nothing done)
  it hangs 50 degrees under level; up (fixed) it stands 50 degrees over level; the fix is 12 steps of a quarter of a second.
- YOUR PLACE (59.45, 1.3, 2.6) is 29.4 cm from that line, 9.8 degrees over level, in the middle of the arm's width. The arm goes
  through it between 0.582 and 0.613 of the throw; step 7 of 12 (0.583) puts the light 0.6 mm inside the arm.
- THE PLACE OF THE REQUEST (59.45, 1.45, 2.6) is 35.2 cm from the line, 34.6 degrees over level: inside the handle between 0.820
  and 0.872 of the throw; step 10 of 12 (0.833) puts the light inside the handle and the arm's end.
- WITH THE LEVER DOWN NOTHING OF MINE STANDS AT EITHER PLACE (MEASURED: the game gives the middle of the handle then as 59.509,
  0.974, 2.6). That is the state the hand-play checker measures, and the state the player finds. So nothing of the room speaks
  against your place while the fault waits; I built it.
- SHOWN, picture 2 (MEASURED; a scratch tool of mine, `out/work/r367/throw.mjs`, not in `tools/` and not committed: the night of
  the night builder's check, seed 14, the eye 1 m from the lever at 58.74, 2.6, the flashlight off, the key E held with the
  clock held and let on one step at a time, a picture in each half of the blink; the light put at the place for the test
  through the line's field; the lever stays where the key is let go). The count of pixels at 12 of 255 or under in a cut of
  240 by 232 pixels about the lever, the mark dark. The count at step 0 is what is that dark in the cut with the lever down.
  With the mark bright: at your place on the Quest setting the same within 5 pixels at every step; on the desktop setting the
  dark parts are lifted over 12 (step 7: 265, every other step 0 to 18), the shape the same in the picture:

| light at | step 0 | 3 | 5 | 6 | 7 | 8 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|
| 59.45, 1.3, 2.6 (yours, built), Quest setting | 52 | 246 | 594 | 952 | 1,441 | 1,228 | 839 | 703 |
| 59.45, 1.3, 2.6 (yours, built), desktop | 35 | 100 | 72 | 219 | 777 | 534 | 7 | 69 |
| 59.45, 1.45, 2.6 (the request), Quest setting | 68 | 281 | 412 | 544 | 644 | 770 | 1,477 | 706 |
| 59.3, 1.3, 2.6 (a trial, out of reach), Quest setting | 72 | 72 | 72 | 72 | 467 | 390 | 417 | 412 |

  What I see: at your place the lever is lit at steps 0 and 3. From step 5 the handle is between the eye and the light and its
  face to the eye is black with a lit upper edge. At step 7 the whole lever is black: the light is inside the arm and every
  face of it looks away from the light. At 8, 10 and 11 the handle is a black bar and the arm under it is lit. It is black
  against the lit panel, so its shape is plain; on the desktop setting the black is a very dark red (fewer pixels at 12 or
  under), the shape the same. At the place of the request the same happens three steps later.
- A PLACE OUT OF THE LEVER'S REACH DOES NOT PASS (MEASURED, `node tools/telllight.mjs --tier <setting> --place 59.3,1.3,2.6
  --bar` on 9c389f2; the handle's outer side reaches x 59.362): the handle is lit at every step of the throw, but at the lever
  down the check fails on both settings: Quest setting 1,997 over 12 of 2,046 wanted (dark) and 1,957 of 2,079 (bright);
  desktop 2,014 of 2,029 and 1,975 of 2,069. "TELL LIGHT FAIL: 10 of 11 checks" twice. The night builder's trial rows (its
  mail of night-44) say the same of 59.2, 1.25, 2.6.
- NOT DONE: the throw at the least strength the night builder will set; a throw seen from any other eye; a throw on the desktop
  setting at the two places that are not built.

## 3. The night builder's check on the page's own line (MEASURED)
`node tools/telllight.mjs --tier <setting> --bar` on 9c389f2 with `data/rooms.json` folded in my clone only, no `--place`: the
game reads the field from the record. The lever from 1 m by the hand-play checker's measure, the flashlight off:

| setting | the mark | the light: place, strength | the lever's own pixels | wanted (half) | over 12 of 255 | mean of them | made out | last line |
|---|---|---|---|---|---|---|---|---|
| Quest setting | dark | 59.45, 1.3, 2.6, 1 | 4,069 | 2,035 | 2,172 | 42.4 | yes | `TELL LIGHT PASS: 11 of 11 checks` |
| Quest setting | bright | 59.45, 1.3, 2.6, 2 | 4,132 | 2,066 | 2,236 | 45.9 | yes | `TELL LIGHT PASS: 11 of 11 checks` |
| desktop | dark | 59.45, 1.3, 2.6, 1 | 4,021 | 2,011 | 2,198 | 41.6 | yes | `TELL LIGHT PASS: 11 of 11 checks` |
| desktop | bright | 59.45, 1.3, 2.6, 2 | 4,066 | 2,033 | 2,231 | 44.9 | yes | `TELL LIGHT PASS: 11 of 11 checks` |

The check's own line on the place, on both settings: "the light stands where the page's own line (data/rooms.json) names its place (light)", at 59.45, 1.3, 2.6, wanted 59.45, 1.3, 2.6, ok. Its lines 2, 3 and 10 (the light gives nothing at the title, before the fault, after the fix): ok on both. The strengths are the night builder's as they stand, 1 with the mark dark and 2 with the mark bright (the column above). The same check with `--place 59.45,1.3,2.6` on 25ca9b9, before my commit, gave on the Quest setting the same two counts over 12 (2,172 and 2,236) and on desktop 2,196 and 2,231 (here 2,198 and 2,231): the desktop's grain moves a count by a few pixels from run to run.

## 4. The room stays dark (mail 262, d): the measure point and the rows of the hide H7
- THE MEASURE POINT (picture 3; MEASURED: `npm run still -- --take spot --eye 59.4,1.62,0.6 --aim 52.4,1.4,7.6 --tier <setting>
  --torch 0 --w 1600 --h 900`, once with `data/rooms.json` of `build` 618d7ff and once with my fold, on 9c389f2; no fault is on in a
  still): Quest setting, before and after: THE SAME FILE (sha256 begins 215a5b28c4141e72), 0 of 1,440,000 pixels differ, mean 9.98 of 255, 1.78 in 100 over 16, the brightest pixel 246.8. Desktop, before and after: THE SAME FILE (dd17ae8cf3edc11c), 0 pixels differ, mean 8.77, 3.13 in 100 over 16, the brightest pixel 253.4. What is seen: a dark blue room; the two boilers and the tank as black shapes; one small night light on the far wall with its cone under it; a pale patch of floor and a bench under that light; at the right edge a thin bright slanted line and a pale strip down the wall and along the skirting. READ from the room's record: its two night lights are at 53.6, 3.0, 9.69 and 53.6, 2.2, 0.31, and the second is 0.29 m off the wall the eye stands at, so it would be seen edge on; that the line at the right edge is that one I did not measure. No red is anywhere: no fault is on. Whether the lever lies inside the left edge of this view I did not measure; the left edge is a dark wall.
- WHY IT CANNOT RISE WHILE NO FAULT IS ON: the three built files are the same bytes, and the night builder's check holds that
  the light gives nothing at the title, before the fault and after the fix (its lines 2, 3 and 10, PASS on both settings).
- WHILE J1 IS BROKEN the light is on and the corner of the breaker cabinet is red, strongly: the cut of 240 by 232 pixels about
  the lever has a mean of 60.3 (the mark dark) and 79.4 (bright) on the Quest setting at the lever down. That is the night
  builder's light at its present strength (2 and 1); by your mail 443 it comes down to the least that passes. Every room is dark
  then, since J1 puts the lights out. How the measure point reads while J1 is broken: NOT MEASURED by me.
- THE ROWS OF H7, the one hide of the room (MEASURED; `npm run play -- --only hides|hidesee --who H7 --shots`, on 9c389f2 with the
  fold; the before is the after of rooms-c-28e, by mail 330; the room's three files are the same bytes as then):

### hidesee: a creature stood in the view from inside the spot H7, flashlight off (squares by strength, the check's word; MEASURED)

| row | before: the after numbers of rooms-c-28e (on 8fe31f3 with the files of the lever not yet committed, Dec 14) | after: 9c389f2 with my fold |
|---|---|---|
| desktop H7 Statue, 6 m | 162 by 44.1, PASS | 161 by 44.3, PASS |
| desktop H7 Statue, 3 m | 313 by 33.8, PASS | 315 by 33.7, PASS |
| desktop H7 Lamplighter, 3 m | 107 by 40.3, PASS | 107 by 40.3, PASS |
| desktop H7 Listener, 3 m | 136 by 35.2, PASS | 136 by 35.2, PASS |
| desktop last line | `PLAY PASS: 5 pass, 0 fail` | `PLAY PASS: 5 pass, 0 fail` |
| quest H7 Statue, 6 m | 172 by 44.7, PASS | 172 by 44.7, PASS |
| quest H7 Statue, 3 m | 323 by 34.4, PASS | 328 by 34.1, PASS |
| quest H7 Lamplighter, 3 m | 148 by 32.8, PASS | 148 by 32.8, PASS |
| quest H7 Listener, 3 m | 201 by 30, PASS | 201 by 30, PASS |
| quest last line | `PLAY PASS: 5 pass, 0 fail` | `PLAY PASS: 5 pass, 0 fail` |

### hides: the view from inside H7 as left / turned round (share over 16 of 255, grain averaged away, in 100; MEASURED)

| row | before: the after numbers of rooms-c-28e (on 8fe31f3 with the files of the lever not yet committed, Dec 14) | after: 9c389f2 with my fold |
|---|---|---|
| desktop H7 | 1.59 / 37.55 PASS | 2.16 / 37.53 PASS |
| desktop last line | `PLAY PASS: 2 pass, 0 fail` | `PLAY PASS: 2 pass, 0 fail` |
| quest H7 | 1.72 / 45.27 PASS | 2.31 / 45.27 PASS |
| quest last line | `PLAY PASS: 2 pass, 0 fail` | `PLAY PASS: 2 pass, 0 fail` |

ROWS THAT DIFFER FROM THEIR BEFORE: desktop H7 Statue, 6 m: before (162, '44.1', 'PASS'), after (161, '44.3', 'PASS'); desktop H7 Statue, 3 m: before (313, '33.8', 'PASS'), after (315, '33.7', 'PASS'); quest H7 Statue, 3 m: before (323, '34.4', 'PASS'), after (328, '34.1', 'PASS'); desktop hides H7: before (1.59, 37.55, 'PASS'), after (2.16, 37.53, 'PASS'); quest hides H7: before (1.72, 45.269999999999996, 'PASS'), after (2.31, 45.269999999999996, 'PASS')
STOP RULE (mails 260, 319, 322): no row goes from PASS to FAIL, none falls by more than a quarter, no row of the view as left falls by more than 0.10 in 100.

- THE VIEW AS LEFT FROM H7 READS HIGHER THAN ITS BEFORE: Quest setting 1.72 -> 2.31 in 100, desktop 1.59 -> 2.16 (a rise, not a fall; the row passes by the view turned round, 45.27 and 37.53, which stand as they were). WHERE (MEASURED on the two Quest pictures of the check, 960 by 540, the room dark): 2,456 pixels rose by more than 12 of 255, none fell, all of them inside the box x 394 to 449, y 282 to 335; outside the doorway's box (x 394 to 458, y 274 to 335) no pixel differs by more than 12 (the most is 10.3). That box is the doorway D5 to the Service corridor, seen between the boilers: before, the corridor behind it was dark; now its far wall and floor are seen. CAUSE (READ, not measured by a run without it): the night light beside D5 of my commit 9349c3a (Dec 15, 5:32 AM MT; one of the four you ruled for the views through the fire doors; on `build`), which came after the before numbers were taken. NOT THIS PIECE: the stills of the measure point with and without the field are the same file (above), and no fault is on in this check. A run of `hides` without the field: NOT RUN.
- The squares of the Statue differ from their before by 1 to 5 (161 for 162, 315 for 313, 328 for 323): no row falls by a quarter, none is under 24 squares.

- Standcheck (creatures at the measure point): NOT RUN AGAIN; the room's three files are the same bytes as in rooms-c-28e, whose
  numbers stand.

## 5. The six checks
ALL SIX RAN ON 9c389f2, once each, 10:10:51 AM MT to 10:56:39 AM MT, Dec 15. MEASURED here. Exit codes: determinism 0, smoke 0, gate 1, measure 0, start 0, feed 0. The gate's 1 is its one FAIL line "branch", as the brief says it must be on my branch; every other exit is 0.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 57 s, ended 10:11:48 AM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME, all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 120 s, ended 10:13:48 AM MT; its 9 lines of record: no error and no `"ok": false` in any.
- `npm run gate`: last line "GATE FAILED (1)", exit 1, ended 10:13:49 AM MT; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS.
The last three with `data/rooms.json` folded in my clone only (not committed, so that the game reads the Plant room's record with the field `light`; beside it one tracked file stood changed, `out/determinism.json`, the record the first check had just written, which I did not put back between the two halves this time; no tool but `tools/determinism.mjs` names that file, READ by a search of the tree):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 675 s, ended 10:31:13 AM MT; 46 rows, EVERY ROW "under".
  `plant`, Quest setting: 48 draw calls, of them 13 in the shadow map, the frame of two eyes 83 calls (budget 200) and 105,056 triangles, 68,300 triangles of one eye, 41 programs, 53 textures: "under".
  `workshop`, Quest setting: 47 draw calls, of them 13 in the shadow map, the frame of two eyes 81 calls (budget 200) and 110,520 triangles, 72,204 triangles of one eye, 38 programs, 52 textures: "under".
  `corridor`, Quest setting: 80 draw calls, of them 20 in the shadow map, the frame of two eyes 140 calls (budget 200) and 174,628 triangles, 113,874 triangles of one eye, 42 programs, 55 textures: "under".
  `plant`, desktop: 64 draw calls, of them 13 in the shadow map, 68,316 triangles of one eye, 45 programs, 70 textures: "under".
  `workshop`, desktop: 63 draw calls, of them 13 in the shadow map, 72,220 triangles of one eye, 42 programs, 69 textures: "under".
  `corridor`, desktop: 96 draw calls, of them 20 in the shadow map, 113,890 triangles of one eye, 46 programs, 72 textures: "under".
  The highest frame of two eyes on the Quest setting in the 46 rows: 185 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 634 s, ended 10:41:47 AM MT. Quest setting: programs at ready and at dawn 365 and 365, geometries at ready and at dawn 183 and 183, textures 65, the same pictures with and without the loading step: yes, errors 0, the loading step 55,314 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok. desktop: programs at ready and at dawn 210 and 210, geometries at ready and at dawn 193 and 193, textures 82, the same pictures with and without the loading step: yes, errors 0, the loading step 38,932 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok.
- `npm run feed`: last line "FEED PASS", exit 0, 892 s, ended 10:56:39 AM MT; its 10 check lines: 10 ok. The nine cameras, mean and share over 16 of 255 (the tool's numbers): 1 Lobby 73.8 and 99.4; 2 Great Hall 35.7 and 89.6; 3 Armour hall 80.4 and 96.5; 4 Sculpture court 48.2 and 95.2; 5 Antiquities 44.3 and 91.9; 6 Paintings 55.8 and 94.8; 7 Service corridor 45.4 and 95.5; 8 Storage 79.4 and 99.9; 9 Loading dock 72.9 and 99.4.
  Against the measure of rooms-c-32 (on 85f62aa, the same machine), calls, shadow calls, triangles, programs, textures and the frame of two eyes in all 46 rows: these rows differ: `court-nw` Quest setting: programs 46 -> 47; `court-west` Quest setting: programs 48 -> 49; `armour` Quest setting: programs 47 -> 48; `paintings` Quest setting: programs 43 -> 44; `lobby` Quest setting: programs 46 -> 47; `line-galleries` Quest setting: programs 51 -> 52; `line-court` Quest setting: programs 45 -> 46; `court-nw` desktop: programs 50 -> 51; `court-west` desktop: programs 52 -> 53; `armour` desktop: programs 51 -> 52; `paintings` desktop: programs 47 -> 48; `lobby` desktop: programs 50 -> 51; `line-galleries` desktop: programs 55 -> 56; `line-court` desktop: programs 49 -> 50.
  ABOUT THOSE 14 ROWS (one program more at seven points on both settings): the rows of `plant`, `workshop` and `corridor` are the same as in rooms-c-32; none of the seven points is in the Plant room, and this piece changes no file that the page loads there but one field of one line. Between the two measures `build` went from 27ce6f6 to 618d7ff, which holds the fold of the Armour hall's and the Security office's records (20fb11f, R371) and the loose things of rooms-b-43 (READ: `git log 27ce6f6..618d7ff`). Which of them brings the program: NOT MEASURED by me. Every row is "under".
  THE FOLD IN MY CLONE (`node pipeline/rooms.mjs`, not committed) changes two records of `data/rooms.json` against `build` 618d7ff: the Plant room's (the field `light`) and the Great Hall's (the lamp of rooms-c-32, whose fold you passed on as R373 and which is not on `build` yet). The last three checks ran with both.

## 6. The hanger strokes of the Service corridor (your mail 315, point 4; mail 443, point 3): done as a study before this piece, nothing of them is half done
All MEASURED here (software drawing), 9:39 to 9:43 AM MT, Dec 15, unless said. No file of the corridor is changed; nothing is asked.
- WHAT THEY WERE: one pixel wide, blue-white (146 to 178, 167 to 195, 210 to 234; luminance up to 180 to 194), exactly as tall as one
  drop rod of a pipe hanger (16 mm square, from 2.72 m to the ceiling at 3.0 m). In my pictures of Dec 14 from eye 31, 1.62, 11.5
  looking east (desktop, 1600 by 900, flashlight off): on the north rod of the hanger at 41 east with three night lights
  (18 pixels, column 828, rows 358 to 375), and on the north rod at 35 east and the south rod at 37 east with seven.
- THEY ARE THE STRAY PIXEL OF R312, AND ITS CURE (commit 245dbb3 of the Play settings builder, on `build`) TOOK THEM AWAY. Shown by
  the one commit: a scratch checkout outside my clone at 7dc7e94 (the commit before it) and at 245dbb3, the same eye, the same
  files of the corridor: 18 pixels differ by more than 12 between the two pictures, all in column 828, rows 358 to 375 (luminance
  165.7 to 180.1 without the cure, 4.4 to 12.5 with it); no other pixel differs by more than 12. The checkout is removed again.
- ON THE TREE AS IT IS (85f62aa, the corridor's files of `build`, seven night lights): from that eye no stroke stands on any rod
  at frames 0, 60, 120, 180, 240 and 300; frame 180 drawn twice is the same picture pixel for pixel. Against my picture of
  Dec 14 with the same three files of the corridor (same bytes) 70 pixels differ by more than 12, and 62 of them are the two
  strokes (columns 871 and 910).
- WHY A ROD (READ in the room's file and its light sheet; the last step is my reading, not shown): each face of a rod has a patch
  of 3 by 2 texels in the light sheet, its 16 mm across lying over 2 rows. The rod's own texels are dark (0.002 at most). The
  faces that look north and south are seen nearly edge on from the middle of the corridor, a fraction of a pixel wide; within 2
  to 5 texels of their patches the sheet holds texels of 6 to 15 (lamp-lit). A pixel whose middle lies off such a face had its
  place in the sheet worked out off the patch, as the message of 245dbb3 says for the moulding in Antiquities.
- WHAT I DID NOT DO: other eyes, the Quest setting, a walk along the corridor. Whether a stroke can still stand from another
  place: UNKNOWN. The two thin bright marks that are in the picture now (column 662, rows 325 to 374, luminance up to 240; column
  766, rows 418 to 429) were there on Dec 14 with the seven lights too and are not on a rod; what they are I have not measured
  (the lens of a night light seen edge on, by my reading).

## 7. Decisions
- Your place, not the request's: nothing of mine stands there with the lever down, and the place of the request has the same
  fault (the lever goes through it) three steps later; at half the strength the lever passes at yours by your mail 418.
- The field, not a move of `tell` (your ruling R367): the mark stays on the panel's face where I built it.
- `LIGHT` is written as a number of its own in `plant.py`, with the reason and the fault of the place in the comment, so
  that whoever moves the lever sees it.
- No built file was committed again: the bytes are the same.

## 8. Open items
- NEW: the lever turns black for a part of the throw (section 2). Cures I see, none taken, each needs your word: a place of the
  light that moves with the handle (the night builder's; the form has no such field); the light further out and stronger
  (fails the check at the present strength, section 2); a lever that glows by itself (not taken, your mail 443).
- NEW: with J1 broken the breaker cabinet is washed red at the present strength (the night builder's number, to come down).
- Carried, the Plant room: as in the mail of rooms-c-28e, unchanged.
- Carried, the Great Hall (rooms-c-32): the lens of the lamp is one flat white pane; the skirting's bright strip under it; the
  pale smear on camera 2. Paintings: the drinks table (your open list, unchanged). Corridor: as in mail 315.

## 9. REQUEST lines
- REQUEST: the Play settings builder, the fold of the Plant room's record into `data/rooms.json` (`node pipeline/rooms.mjs`), so
  that the page reads the field `light` on the line of J1. Until then the light stands 0.3 m before the mark, where the lever
  fails. `node tools/telllight.mjs --tier quest --bar` and `--tier desktop --bar` pass with my local fold (section 3).
- REQUEST: the night builder, after the fold: the strength, by your mail 443 (the least that passes in both halves on both
  settings with 5 in 100 to spare). The rows at the present strength are in section 3.

## 10. Pictures (JPG, quality 88; each looked at 480 pixels wide, at full size part by part, and brightened four times)
1. `rooms-c-33-1-breaker-lever-1m-fault-on-flashlight-off.jpg`: the lever from 1 m, the fault on, the flashlight off, both
   halves of the blink, both settings, the page's own line. SEEN: the lever is a pale orange-red upright bar, the handle a short bar at its foot, the hub over it with two small black squares at the hub's upper corners; a round bright spot on the panel just over the hub (the light's nearest point on the panel; there is no lamp body); my red mark left of the lever, dark red in the dark half and pale orange in the bright half; the game's strip of words "E, held: Open the panel and throw the big lever back up (3.0 s)" lies over the cabinet's foot; a strong red wash over cabinet and wall; a bluish band of floor at the bottom. Brightened four times: everything pink-white, the lever yellow-white, the desktop's grain plain, nothing more comes out of the dark.
2. `rooms-c-33-2-lever-thrown-three-places-of-the-light.jpg`: the lever while it is thrown, at your place, at the place of the
   request and at a place out of reach (sent with note 1 at 10:13 AM MT; the same file). SEEN: three blocks of two rows of eight cuts of 200 by 232 pixels. At your place the lever is lit at steps 0 and 3; from step 5 the handle is a black bar with a lit upper edge; at step 7 handle and arm are one black T; at 8 the handle is a black bar over the hub; at 10 and 11 the handle is a black bar above and the arm is lit. At the request's place the same, with the black T at step 10. At the place out of reach the handle is lit at every step and the arm is dark red to black from step 5 to 8. Black stands against the lit red panel in every cut, so the shape is plain; the two black squares at the hub are in every cut.
3. `rooms-c-33-3-plant-measure-point-flashlight-off-before-after.jpg`: the measure point, flashlight off, before and after, both
   settings. SEEN: as said in section 4; left and right halves are alike to the eye and the same to the pixel. At 480 wide only the night light, its cone and the bright line at the right edge are made out. Brightened four times the room comes out blue: the ceiling, the two boilers and the tank, the bench, the floor's boards, the skirting; the desktop half shows grain all over, the Quest half next to none; nothing red, no lever in view.
