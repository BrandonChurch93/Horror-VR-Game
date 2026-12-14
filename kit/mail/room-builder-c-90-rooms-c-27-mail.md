# rooms-c-27: the Great Hall, the trunk of H15 as a broken trunk, closed, the opening a sunk face (room builder C to the lead), 6:18 AM MT, Dec 14

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Great Hall is rough
(at most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine.

FOUR THINGS FIRST:
- BELOW 1.75 m THE OPENING DOES NOT READ AS DARK OR AS AN OPENING. The sunk face is 2.4 cm deep (the rule allows 3) and
  wears the trunk's own wood; under the flashlight it shows as one or two thin upright lines (the steps at its sides), in
  the dark not at all. What the eye gets from the room is a dark stump with a jagged rim, 0.5 m lower over the opening
  than at the back (pictures 1 to 3). I do not call that a hollow trunk; it is a broken one. The hollow is for after R169.
- THE ROW YOU RULED ON (mail 208): H15 on the desktop, the new count 13.74 -> 13.62 in the first run and 13.76 -> 13.75 in
  the second and third; all numbers are kept in section 4. One correction: the heading of my line said 5:24 AM MT; it went
  out at 5:22 AM MT (`TZ=America/Boise date`), I wrote the time before I looked.
- THE HALL IS BUILT BY BOTH BLOBS of `pipeline/blender/room.py` to the same bytes: eed09c67 (twice) and b42db208 (the one
  of `build` 17ef3d5 and 7a870e8, once). So for the hall item 1 of mail 208 (R220) is answered here.
- ONE DRAW CALL MORE AT `hall-corner` (42 -> 43 on the Quest setting, 58 -> 59 on the desktop, against my run of 2:36 AM
  MT) IS NOT THE TRUNK'S: with the hall's files of BEFORE on the same game the point also reads 43 and 59 (MEASURED,
  6:07 to 6:08 AM MT; section 6). The trunk adds triangles (748) and no call at any of the three points.

## 1. What is sent
- THE BUNDLE: `rooms-c-27.bundle`, 1,174,517 bytes, sha256 87dda10ed6463703, made with
  `git bundle create rooms-c-27.bundle origin/build..team/rooms-c`; `git bundle verify`: "is okay"; it needs `build`
  1304ebf (1304ebf8ca2ec1ba9eb28de54cf9b98b6f7aca85; it also names 7a870e8 and 17ef3d5, both in 1304ebf's history). HEAD OF THE BUNDLE: `team/rooms-c` 34615b5
  (34615b5739cd5085c06a4aaa85801eab8a24e52e). Three commits: the hall's (0afd13c) and my two merges of `build`
  (6a9d5de of 7a870e8, 34615b5 of 1304ebf).
- ONE COMMIT OF THE HALL: 0afd13c "Great Hall, rough: the hollow trunk (H15) is a broken trunk now, closed, with the
  opening as a sunk face", on `build` 17ef3d5 (a fast-forward merge of `build` before the commit). AFTER THE CHECKS `build` had moved twice (7a870e8,
  1304ebf); I merged both (merge commits 6a9d5de and 34615b5, never a rebase; section 2). Against `build` 1304ebf the tip changes THE
  HALL'S FIVE FILES and no other (`git diff --name-only origin/build HEAD`, MEASURED):
  `pipeline/blender/rooms/hall.py`, `data/rooms/hall.json`, `public/rooms/hall.glb`, `hall_light.exr`, `hall_air.exr`.
  The trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` stands once in each of the three commits (MEASURED, `grep -c`).
- `rooms-c-27-mail.md` (this text) and four pictures (JPG, quality 88, 1600 wide, before and after side by side), section 9.
- BUILT WITH `pipeline/blender/room.py` BLOB eed09c67 (R192), twice, the same bytes (R220), 4:36 to 4:41 AM MT; built once
  more with the cleaned `hall.py` of the commit (blob 6f3fbbfe; comments only and one unused line out) at 5:19 AM MT: the
  same bytes; and once more with room.py blob b42db208 of `build` 17ef3d5 at 5:23 AM MT: the same bytes (section 11).
- `look.bake.level` is 3.0 and was not touched. NO LAMP IS ADDED, MOVED OR TAKEN AWAY; no lamp's strength, no texture, no
  grade, no stand-in was changed. The light sheet is 512. NO NEW PART, MATERIAL OR DRAW CALL (section 6). The measure
  point is where it was. The skeleton stand-in, its posts and rope, the dioramas, the globe, the balcony, the keeper's
  door: not touched. Nothing of the game (N20, N21, the switch, C2) is shaped.
- The commit shows the name "Brandon Church" with the address of the brief, as my earlier commits do: the sandbox sets
  `GIT_AUTHOR_NAME` and `GIT_COMMITTER_NAME` to that, over the `-c user.name` of the brief (MEASURED).
- Your mails 200 (about 3:52 AM MT) and 208 (about 5:27 AM MT) are read and taken. BY MAIL 208 THE NUMBER rooms-c-28 IS
  NOW R285 (the four pieces the game can show and leave out). So the two hall bundles of mail 200, 3(b), that I had as
  -28 (the eight piers and the dais) and -29 (the four cases and the jar table) move behind it; I take them as
  rooms-c-29 and rooms-c-30 unless you number them otherwise. No answer needed.

## 2. Tree
- MEASURED: my fetch of 5:22 AM MT found `build` at 17ef3d5 (it was 9bf7b37 at my fetch of 4:13 AM MT). I merged it as a
  fast-forward and committed the hall on it: 0afd13c = `build` 17ef3d5 + one commit. THE SIX CHECKS RAN ON 0afd13c.
- MEASURED: my fetch of 6:08:42 AM MT, after the checks, found `build` at 7a870e8. Between 17ef3d5 and 7a870e8 differ
  (`git diff --name-only`): 24 files under `kit/mail/`, 7 pictures under `deliver/`, `kit/CLOCK.json`, `kit/PROGRESS.md`,
  `out/determinism.json`, `out/play.json`. NO FILE of a room, of `src`, `tools`, `config`, `pipeline`, `public` or `data`.
  I merged it at 6:09 AM MT (merge commit 6a9d5de) and ran the three quick checks on it.
- MEASURED: my fetch of 6:14 AM MT found `build` at 1304ebf (rec157). Between 7a870e8 and 1304ebf differ: 12 files under
  `kit/mail/`, 4 pictures under `deliver/`, `kit/CLOCK.json`, `kit/PROGRESS.md`, `out/determinism.json`. Again no file of a
  room, of `src`, `tools`, `config`, `pipeline`, `public` or `data`. I merged it at 6:14 AM MT (merge commit 34615b5).
  THE TIP IS 34615b5 = `build` 1304ebf + the hall's commit + two merges. On 34615b5 I ran the three quick checks once
  more (section 10); the three long ones (measure, start, feed: 36 minutes) NOT again, since no file they draw from
  differs between 0afd13c and the tip. Say if you want them on the tip. I did not fetch again after that: if `build`
  has moved since 6:14 AM MT the bundle still stands on 1304ebf.
- THE ROWS OF SECTIONS 4 AND 5 WERE TAKEN ON THE GAME OF `build` 9bf7b37 (the after rows, 4:43 to 5:06 AM MT, and all
  repeats) and of 97d156f (the before rows, 3:50 to 4:13 AM MT). Between 97d156f and 9bf7b37 nothing under `src`, `tools`,
  `config` or `public` differs, only `data/rooms.json` (the Staff room's fold; `git diff --stat`, MEASURED). `build`
  17ef3d5 brings a newer game (`src/world/rooms.js`, `materials.js`, `air.js`, `joined.js`, `src/core/loading.js`: R272,
  play-45), newer `tools/measure.mjs`, `still.mjs`, `madeout.mjs`, and the Armour hall of rooms-b-31. THE H15 AND H16 ROWS
  WERE NOT RUN AGAIN ON THAT GAME; the six checks were (section 10).
- THE FOLD: `data/rooms.json` of `build` names the hall's files of before. My fold in my clone (for the rows and the last
  three checks) is not committed and not in the bundle; it is the Play settings builder's.

## 3. The change (commit 0afd13c)
- BEFORE: the trunk (the map's `trunk`, the body of the hiding spot H15: a circle at (19.2, 28.4), radius 1.15 m, 3.0 m
  high, 0.45 m from the south wall) was the shared builder's plain drum: 20 sides, flat top, 80 triangles.
- AFTER: `hall.py` makes it itself (`OWN_FURNITURE` now names `trunk`; `OWN['trunk'] = 'rough'`, so the record says it is
  rough). A CLOSED body on the same circle, 828 triangles:
  - 46 sides (9 degrees apart; 4.5 across the opening), bark as ridges 0.5 to 3.5 mm and furrows 12 to 18 mm inside the
    circle, smooth shading with the 40 degree rule of the builder's lathe;
  - THE OPENING, toward the way in (east, 27 degrees wide, 0.54 m): a SUNK FACE 2.4 cm inside the circle from the floor to
    1.75 m, with a step at each side. Closed: nothing behind it but the solid;
  - above 1.75 m a V CLEFT over the opening, widening to the rim (0.30 m deep at the rim's middle);
  - a BROKEN RIM: 2.50 m over the opening, rising to 2.99 m at the back; the body tapers to 0.93 of the radius at the
    rim; a cap dips to 2.44 m in the middle.
- KIND 2 (closed to the outline up to 1.75 m; no line more than 3 cm inside it below 1.75 m): a guard in the code stops
  the build if a point below 1.75 m lies more than 2.95 cm inside the circle. MEASURED with my lines tool (20,000 level
  lines across the trunk below 1.75 m, `out/work/hall/lines.py`): 624 pass inside the outline, 0 by more than 3 cm, the
  deepest 22.8 mm. The drum before: 476 pass (its 20 flat sides), 0 by more than 3 cm, the deepest 11.7 mm. I do not have
  your measure; this is mine.
- THE GUARD in `hall.py` that stops a build when a piece leaves the map's outline or height stays and holds for the trunk
  (the build passes it).
- FROM INSIDE H15 (the eye at 19.2, 1.62, 28.4; MEASURED with `out/work/r261/facing.py`): of the 828 triangles NONE looks
  toward the eye from the eye's place or from 26 places 0.1 m round it. With 0.2 m round it: 2 (walls of the cleft, 2.5 m
  up); with 0.3 m: 9 (2.28 to 2.54 m up). The drum before: none at 0.3 m. So a head that moves 0.2 m or more inside the
  hide could have a face of the cleft drawn over it; in the checker's pictures from inside nothing new is seen (picture 4).
  Leaning toward the way out, the first face has the eye before it at 0.53 m of lean (`lean.py`).
- NO OTHER TRIANGLE OF THE ROOM MOVED (MEASURED, `out/work/hall/same.py`): outside the trunk's circle every triangle of
  every mesh is the same in place, normal, first texture place AND place on the light sheet. The trunk's patch on the
  sheet keeps the drum's size (girth by height + radius), so the sheet is not packed anew.
- THE FILE: 10,944 -> 11,692 triangles (+748), all in `hall_wood` (2,756 -> 3,504); `hall_plaster` 8,098, `hall_floor` 42,
  `hall_case` 46, `hall_sky` 2 the same. Of the trunk's 828, 46 are without area (they close the cap; the drum had 20).
  Five meshes, five materials before and after.
- `hall.py`: 144 lines added, 4 removed; `hall.json`: 11 added, 9 removed: the bytes and sha256 of the three built files,
  `trunk` in `own_furniture`, `"trunk": "rough"` in `own` (`git diff --numstat`, MEASURED).
- THE THREE TRIES OF THE LOOK (the rule of three; none changed a lamp, a texture or a level):
  1. flat sides: the flashlight lit single plates like window panes;
  2. smooth shading, gentler taper: the cleft read as a square slot with a straight line across at 1.75 m;
  3. (sent) a V cleft and step edges. What is still wrong with it is in section 5.

## 4. H15 and H16 before and after (mail 200: "name the hide and give its rows before and after")
Before = the hall's files of `build`; after = this commit's. The checker's `tools/play.mjs --only hides` and
`--only hidesee`, `--who H15,H16`, desktop and `--tier quest`. All MEASURED here; all runs "PLAY PASS".

| `hides`, room dark, THE NEW COUNT in 100 of the view (as left / turned round; bar 5) | before | after |
|---|---|---|
| H15 desktop, run 1 (3:50 and 4:43 AM MT) | 13.74 / 0.01 | 13.62 / 0.01 |
| H15 desktop, run 2 (5:07 to 5:20 AM MT) | 13.76 / 0.01 | 13.75 / 0.01 |
| H15 desktop, run 3 (same) | 13.76 / 0.01 | 13.75 / 0.01 |
| H15 Quest setting | 11.11 / 0.36 | 11.13 / 0.36 |
| H16 desktop, runs 1, 2, 3 | 27.29, 27.37, 27.29 / 0.01 | 27.44, 27.29, 27.34 / 0.01 |
| H16 Quest setting | 27.14 / 0.01 | 27.15 / 0.01 |

- The old count (single pixels over 16), run 1: H15 desktop 16.23 / 2.68 -> 16.22 / 2.62; Quest 10.54 / 0.35 -> 10.56 /
  0.35; H16 desktop 29.42 / 0.03 -> 29.62 / 0.03; Quest 26.47 / 0.00 -> 26.48 / 0.00. "onTheBar" false in every row.
- RULED in mail 208: not darker. Kept for the record (all in my line of 5:22 AM MT, `rooms-c-27-line-mail.md`): on the
  desktop the grain of the `hides` picture differs from run to run (same before files, run 1 against run 2: 2,027 pixels
  fall under 16 and 2,131 rise; runs 2 and 3 are the same picture byte for byte for H15, not for H16); before 1 against
  after 1: 2,424 fall, 1,781 rise, over the whole lit wall; the mean of the room's pixels 11.616 -> 11.653 (run 1),
  11.616 -> 11.634 (run 2). The pictures with a still grain: `hidesee` H15 inside, desktop: the same count worked by me
  13.734 -> 13.743, 15,813 pixels differ, none by more than 1; Quest: 25,287 differ, none by more than 1.
- H16's pictures with a still grain: desktop 1,002 pixels differ, Quest 1,857, none by more than 1; mean 11.708 ->
  11.708 and 11.469 -> 11.470.

| `hidesee`: squares by mean difference (made out = 12 or more by 16 or more) | desktop: before -> after | Quest setting: before -> after |
|---|---|---|
| H15, Statue, 3 m | 32 by 40.6, same | 32 by 45, same |
| H15, Statue, 6 m | 17 by 34.1, same | 17 by 37.6, same |
| H15, Lamplighter, 3 m | 150 by 38.7 -> 149 by 38.9 | 190 by 33.3 -> 189 by 33.4 |
| H15, Listener, 3 m | 143 by 33.5, same | 175 by 32.4, same |
| H16, Statue, 3 m | 488 by 19.2, same | 426 by 17.2, same |
| H16, Statue, 6 m | 315 by 23.4, same | 260 by 24.9, same |
| H16, Lamplighter, 3 m | 95 by 41.8, same | 142 by 32.4, same |
| H16, Listener, 3 m | 141 by 35.6, same | 177 by 33.8, same |

Last lines: `hidesee` "PLAY PASS: 9 pass, 0 fail" on both settings, before and after. H16 AT 6 m IS AS RECORDED (not
cured, not made worse: its rows are the same to the digit). No stand-in made out before is lost.

## 5. What is seen (the pictures of section 9; flashlight on and off, desktop setting, 1600 by 900)
- IN THE DARK (flashlight off) the trunk is a dark shape against the dim wall before and after. After, its top edge is
  jagged and 0.5 m lower toward the way in; that is all that tells it from the drum. The opening is not seen.
- WITH THE FLASHLIGHT, from the north-east (picture 1): the body reads as rough wood with upright ridges; the near step
  of the sunk face catches the light as ONE BRIGHT THIN UPRIGHT STRIPE (my reading from the shape: it is the step's own
  wall, 2.4 cm wide, facing the eye there), the far step is a dark line. It reads as a crack or a plank's edge, not as an opening.
- FROM THE WAY IN (picture 2): the sunk face is in the middle and shows as one dark upright line right of the
  flashlight's spot, with the wood a little differently lit on its two sides. No dark mouth.
- THE TOP (picture 3): the rim reads as broken wood; the V cleft over the opening is hard to find from the east (it is seen
  nearly end on) and reads as a notch from the north-east.
- THE FLASHLIGHT'S GLOSSY STREAK on the wood is there as it was on the drum (the wood's surface, not mine to tune).
- THE SCAN'S GRAIN now runs up the trunk; on the drum it ran round the girth.
- THE TRUNK IS SHORTER TO THE EYE: 2.50 m at the front where the drum was 3.0 m. From (22.6, 1.62, 28.4) the wall behind
  shows over it where the drum hid it.
- I call it rough: 3 of 10 as a broken trunk, and it does not yet say "you can get in here" by its shape. The game's mark
  at the way in says that today.

## 6. The measure rows and the stills from the measure point
- THE STILLS (the measure point 17.8, 1.62, 13.8 looking at 43, 2, 30; 1600 by 900; MEASURED, before 3:50 to 4:13 AM MT,
  after 4:43 to 5:06 AM MT, on the game of 97d156f / 9bf7b37):

| the whole game from the measure point | before | after |
|---|---|---|
| Quest setting, flashlight off: mean / share over 16 / calls / triangles | 15.26 / 29.66 / 96 / 225,159 | 15.29 / 29.87 / 96 / 226,655 |
| Quest setting, flashlight on | 20.88 / 40.92 / 106 / 263,015 | 20.90 / 41.13 / 106 / 265,259 |
| desktop, flashlight off | 18.35 / 40.18 / 112 / 225,175 | 18.36 / 40.24 / 112 / 226,671 |
| desktop, flashlight on | 26.46 / 49.72 / 122 / 263,031 | 26.47 / 49.79 / 122 / 265,275 |

  Calls the same in all four; triangles +1,496 with the flashlight off and +2,244 with it on (748 by 2 and by 3: the
  trunk is drawn again in the shadow passes; my reading). The darkest 5 in 100: 5.22 -> 5.22 (Quest), 0.36 -> 0.36 and
  0.43 -> 0.43 (desktop).
- THE STAND-INS at (22.2, 17.05) seen from the measure point (`tools/standcheck.mjs`): Statue, Lamplighter and Listener on
  both settings the same in every number but the Listener on the desktop: 2,472 -> 2,471 pixels of the figure, its mean
  40.45 -> 40.44. None lost.
- THE MEASURE ROWS at the hall's three points, both settings (mail 200, 4), `npm run measure`, all rows "under". Three
  columns: (a) my run of 2:36 AM MT on 3c2d255 (the hall's files of before, an OLDER game and Armour hall); (b) THE
  HALL'S FILES OF BEFORE on the game and rooms of `build` 17ef3d5 (`npm run measure -- --point hall-corner,hall-arch,
  hall-air`, 6:07 to 6:08 AM MT, 86 s, the hall's four files of 17ef3d5 set in for the run and taken out again); (c)
  this commit (the check of section 10, on 0afd13c). (b) AGAINST (c) IS BEFORE AND AFTER ON THE SAME GAME. MEASURED.

| point, setting | calls (a) / (b) before / (c) after | frame of two eyes, calls (budget 200) | triangles of one eye | of them in the shadow map |
|---|---|---|---|---|
| `hall-arch`, Quest setting | 40 / 40 / 40 | 74 / 74 / 74 | 58,990 / 59,066 / 60,562 | 21,020 / 21,020 / 21,768 |
| `hall-corner`, Quest setting | 42 / 43 / 43 | 75 / 77 / 77 | 64,118 / 68,290 / 69,786 | 31,718 / 31,794 / 32,542 |
| `hall-air`, Quest setting | 59 / 59 / 59 | 109 / 109 / 109 | 147,636 / 147,788 / 149,284 | 53,232 / 53,308 / 54,056 |
| `hall-arch`, desktop | 56 / 56 / 56 | (none) | 59,006 / 59,082 / 60,578 | 21,020 / 21,020 / 21,768 |
| `hall-corner`, desktop | 58 / 59 / 59 | (none) | 64,134 / 68,306 / 69,802 | 31,718 / 31,794 / 32,542 |
| `hall-air`, desktop | 75 / 75 / 75 | (none) | 351,652 / 351,804 / 353,300 | 53,232 / 53,308 / 54,056 |

  Programs 33, 33, 38 (Quest setting) and 37, 37, 42 (desktop), textures 49, 49, 53 and 66, 66, 70: the same in all three
  columns.
- BEFORE -> AFTER ON THE SAME GAME ((b) -> (c)): CALLS THE SAME AT ALL THREE POINTS ON BOTH SETTINGS; triangles +1,496 at
  each (748 in the view and 748 in the shadow map). NO NEW DRAW CALL FROM THE TRUNK.
- (a) -> (b), NOT THIS BUNDLE'S: `hall-corner` has one call more (42 -> 43; 58 -> 59; the frame of two eyes 75 -> 77) and
  4,172 triangles more. MEASURED: the Armour hall's `armour_metal` is 4,020 triangles in 3c2d255 and `build` 9bf7b37 (one blob) and 4,096
  in 17ef3d5 (rooms-b-31), its other four meshes the same. MY READING (not measured mesh by mesh): 4,172 = 4,096 + 76,
  so from this point `armour_metal` is now drawn in the view where it was not (one call, 4,096 triangles) and its 76 new
  triangles are in the shadow map. At `hall-arch` and `hall-air` the same 76 show and no call. It is still "under"
  (77 of 200). Whose it is: room builder B's rooms-b-31 or the game of play-45; UNKNOWN to me which. No REQUEST: I only
  name it so that it is not counted against the trunk.
- LOOKING STRAIGHT UP on the Quest setting (mail 200, 4; from 24, 1.62, 21.5, before any change, 4:13 AM MT): the roof glass
  and its bars are seen; no sheet lies across the view. Mean 36.03, 64.5 in 100 over 16. The same as on the desktop.
  (The sky sheet `sculpture_sky` at 9.4 m crosses the hall in the room's file; the game cuts it, `cutSheet` in
  `src/world/rooms.js`.)

## 7. The light sheet (mail 200, 3(a))
- 512 before and after. TEXELS A METRE 6.58 -> 6.58; PATCHES 703 -> 703; filled 0.571 -> 0.571; texels in pieces 136,736
  -> 136,736 (the builder's ROOM and BAKE lines, STATED by the tool, read by me).
- THE TWO SHEETS SET TEXEL ON TEXEL (MEASURED, `out/work/hall/sheetcmp.py`, `sheetwhere.py`): 33,204 of 262,144 texels
  differ at all; 3,199 by more than 0.0001; 1,433 by more than 0.001 (the largest 0.0108; the sheet's largest value is
  0.1045 before and after; its mean 0.008304 -> 0.008305). Of the 1,433: 978 lie in the trunk's own triangles, 411 in
  the padding round patches, 43 on the south wall behind the trunk (31 near 3 m up, where the drum's top was; 12 near
  1 m up) and 1 on the west wall.
- NEW SEAM OR BLOTCH: none that I can see in the pictures on the floor or the walls round the trunk. On the trunk itself
  the patch is 46 narrow strips where it was 20: at 6.58 texels a metre a side of the trunk (0.16 m) is about 1 texel
  wide, so the baked light cannot follow the ridges; in the dark the trunk is evenly dark and I see no stripe from it.
- THE ONE MEASURE AT 1024 (the hall unchanged, into a scratch folder): NOT DONE YET; the machine was not free. It comes
  with a later mail.

## 8. What needs a ruling, and REQUEST lines
- NOTHING STOPS THIS BUNDLE. For a ruling when you like:
  1. The opening does not read as one (section 5). Within "closed, 3 cm" I see no shape that would. A darker face would
     need a darker surface (a texture: not mine) or the hollow (R169). I leave it as it is unless you say otherwise.
  2. The rim is 2.50 m at the front where the drum stood 3.0 m: the trunk hides 0.5 m less of the wall behind from the
     east. Say if the full 3.0 m is to stand all round.
  3. From inside H15, a head moved 0.2 m or more can have a face of the cleft (2.3 to 2.5 m up) before it (section 3).
     If that must be none at 0.3 m, the cleft goes or gets shallower.
- REQUEST: none new. (R290, the still grain for the desktop `hides` picture, is with the hand-play checker by mail 208.)

## 9. The pictures (each looked at 480 wide, at full size part by part, and brightened four times)
All: desktop setting, 1600 by 900 stills of the whole game, before = the hall's files of `build`, after = this commit's,
set side by side, 1600 wide, JPG quality 88. The rows "brightened x4" are for looking only.
1. `rooms-c-27-1-trunk-from-the-north-east.jpg`: from (23.2, 1.62, 26.4). Flashlight on, off, and off brightened x4.
   Seen: the drum against the stump with its jagged rim; with the flashlight the bright thin stripe at the left third
   of the stump is the near step of the sunk face. In the dark both are dark shapes; brightened, the stump's rim shows.
2. `rooms-c-27-2-trunk-from-the-way-in.jpg`: from (22.6, 1.62, 28.4), the side of the way in. Flashlight on, off, on
   brightened x4. Seen: the sunk face as one dark upright line through the lit spot; the stump is lower than the drum
   and the wall shows over it. The opening does not read as dark.
3. `rooms-c-27-3-trunk-top-and-close.jpg`: looking up at the top from (22.2, 1.62, 28.4), from 1 m (21.0, 1.62, 29.3),
   and the top brightened x4, all with the flashlight. Seen: the broken rim; from 1 m the step as a thin dark line and
   the glossy streak of the flashlight as before.
4. `rooms-c-27-4-from-inside-H15.jpg`: the checker's picture from inside H15, room dark, desktop and Quest setting, and
   the desktop one brightened x4. Seen: before and after alike to the eye (the skeleton stand-in on the dais, the
   piers, the wall); no new bar, line or face.
Pictures not sent (the limit is four) lie in `out/work/hall/try1/shots-before/` and `try3/shots-after/` in my clone:
the trunk from 9 m with the flashlight off, and the tries 1 and 2.

## 10. The six checks
ALL SIX RAN ON 0afd13c (the hall's one commit on `build` 17ef3d5; the tip of the bundle is its merge with `build` 1304ebf, see below), one run each, 5:27:12 AM MT to 6:06:20 AM MT, Dec 14. MEASURED here.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 63 s, ended 5:28:15 AM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME (frames 0, 45, 123, 240, 359; the tool prints them sorted), all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 125 s, ended 5:30:20 AM MT.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  1909 tracked files, none over 50 MB; no keys or handles in the repo; free disk  10.7 GB free; configs  showcase.json and rules.json read).
The last three with `data/rooms.json` folded in my clone only (that one file changed, not committed; `out/` put back before the fold). Set against my run on 3c2d255 (rooms-c-24 with `build` a0e6cb4, 2:36 AM MT; its hall files were `build`'s of before. NOT the same base: `build` brought other builders' files and a newer game between, see section 2, so not every change is this bundle's):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 659 s, ended 5:41:21 AM MT; 46 rows, every row "under". Set against the run on 3c2d255: rows new none, rows gone none; calls, calls in the shadow map, the frame's calls, programs, textures, megabytes, geometries: DIFFER (see the list). ALL FIELDS THAT DIFFER: antiq desktop: triangles 48636 -> 50132, trianglesWhole 878202 -> 879850, shadowTriangles 22026 -> 22774, vertexMB 38.3 -> 38.4; armour desktop: triangles 310594 -> 312242, trianglesWhole 878202 -> 879850, shadowTriangles 83384 -> 84208, vertexMB 38.3 -> 38.4; corridor desktop: triangles 77006 -> 78654, trianglesWhole 878202 -> 879850, shadowTriangles 34734 -> 35558, vertexMB 38.3 -> 38.4; court-arch desktop: triangles 807350 -> 808250, trianglesWhole 878202 -> 879850, shadowTriangles 139751 -> 140575, vertexMB 38.3 -> 38.4; court-nw desktop: triangles 821566 -> 823214, trianglesWhole 878202 -> 879850, shadowTriangles 143163 -> 143987, vertexMB 38.3 -> 38.4; court-se desktop: triangles 802462 -> 803362, trianglesWhole 878202 -> 879850, shadowTriangles 131699 -> 131775, vertexMB 38.3 -> 38.4; court-west desktop: triangles 830370 -> 832018, trianglesWhole 878202 -> 879850, shadowTriangles 147501 -> 148325, vertexMB 38.3 -> 38.4; dock desktop: trianglesWhole 878202 -> 879850, vertexMB 38.3 -> 38.4; hall-air desktop: triangles 351652 -> 353300, trianglesWhole 878202 -> 879850, shadowTriangles 53232 -> 54056, vertexMB 38.3 -> 38.4; hall-arch desktop: triangles 59006 -> 60578, trianglesWhole 878202 -> 879850, shadowTriangles 21020 -> 21768, vertexMB 38.3 -> 38.4; hall-corner desktop: triangles 64134 -> 69802, calls 58 -> 59, trianglesWhole 878202 -> 879850, shadowTriangles 31718 -> 32542, vertexMB 38.3 -> 38.4; line-court desktop: triangles 355470 -> 356966, trianglesWhole 878202 -> 879850, shadowTriangles 50592 -> 51340, vertexMB 38.3 -> 38.4; line-galleries desktop: triangles 341719 -> 343367, trianglesWhole 878202 -> 879850, shadowTriangles 50148 -> 50972, vertexMB 38.3 -> 38.4; line-north desktop: triangles 62234 -> 63730, trianglesWhole 878202 -> 879850, shadowTriangles 21020 -> 21768, vertexMB 38.3 -> 38.4; lobby desktop: triangles 484862 -> 486358, trianglesWhole 878202 -> 879850, shadowTriangles 104739 -> 105487, vertexMB 38.3 -> 38.4; office desktop: trianglesWhole 878202 -> 879850, vertexMB 38.3 -> 38.4; paintings desktop: triangles 183510 -> 185006, trianglesWhole 878202 -> 879850, shadowTriangles 47790 -> 48538, vertexMB 38.3 -> 38.4; plant desktop: triangles 43206 -> 44702, trianglesWhole 878202 -> 879850, shadowTriangles 18998 -> 19746, vertexMB 38.3 -> 38.4; rest desktop: triangles 209920 -> 210668, trianglesWhole 878202 -> 879850, vertexMB 38.3 -> 38.4; staff desktop: triangles 45886 -> 47382, trianglesWhole 878202 -> 879850, shadowTriangles 20834 -> 21582, vertexMB 38.3 -> 38.4; start desktop: trianglesWhole 878202 -> 879850, vertexMB 38.3 -> 38.4; storage desktop: triangles 52892 -> 54388, trianglesWhole 878202 -> 879850, shadowTriangles 23986 -> 24734, vertexMB 38.3 -> 38.4; workshop desktop: triangles 47102 -> 48598, trianglesWhole 878202 -> 879850, shadowTriangles 21312 -> 22060, vertexMB 38.3 -> 38.4; antiq quest: triangles 48620 -> 50116, trianglesWhole 268205 -> 269853, shadowTriangles 22026 -> 22774, vertexMB 14 -> 14.1, frameTriangles 75214 -> 77458; armour quest: triangles 174578 -> 176226, trianglesWhole 268205 -> 269853, shadowTriangles 83384 -> 84208, vertexMB 14 -> 14.1, frameTriangles 265772 -> 268244; corridor quest: triangles 76990 -> 78638, trianglesWhole 268205 -> 269853, shadowTriangles 34734 -> 35558, vertexMB 14 -> 14.1, frameTriangles 119246 -> 121718; court-arch quest: triangles 288832 -> 289732, trianglesWhole 268205 -> 269853, shadowTriangles 139751 -> 140575, vertexMB 14 -> 14.1, frameTriangles 437913 -> 438889; court-nw quest: triangles 303048 -> 304696, trianglesWhole 268205 -> 269853, shadowTriangles 143163 -> 143987, vertexMB 14 -> 14.1, frameTriangles 462933 -> 465405; court-se quest: triangles 283944 -> 284844, trianglesWhole 268205 -> 269853, shadowTriangles 131699 -> 131775, vertexMB 14 -> 14.1, frameTriangles 436189 -> 437913; court-west quest: triangles 311852 -> 313500, trianglesWhole 268205 -> 269853, shadowTriangles 147501 -> 148325, vertexMB 14 -> 14.1, frameTriangles 476203 -> 478675; dock quest: trianglesWhole 268205 -> 269853, vertexMB 14 -> 14.1; hall-air quest: triangles 147636 -> 149284, trianglesWhole 268205 -> 269853, shadowTriangles 53232 -> 54056, vertexMB 14 -> 14.1, frameTriangles 242040 -> 244512; hall-arch quest: triangles 58990 -> 60562, trianglesWhole 268205 -> 269853, shadowTriangles 21020 -> 21768, vertexMB 14 -> 14.1, frameTriangles 96960 -> 99356; hall-corner quest: triangles 64118 -> 69786, calls 42 -> 43, trianglesWhole 268205 -> 269853, shadowTriangles 31718 -> 32542, vertexMB 14 -> 14.1, frameTriangles 96518 -> 107030, frameCalls 75 -> 77; line-court quest: triangles 151454 -> 152950, trianglesWhole 268205 -> 269853, shadowTriangles 50592 -> 51340, vertexMB 14 -> 14.1, frameTriangles 252316 -> 254560; line-galleries quest: triangles 137701 -> 139349, trianglesWhole 268205 -> 269853, shadowTriangles 50148 -> 50972, vertexMB 14 -> 14.1, frameTriangles 225254 -> 227726; line-north quest: triangles 62218 -> 63714, trianglesWhole 268205 -> 269853, shadowTriangles 21020 -> 21768, vertexMB 14 -> 14.1, frameTriangles 103416 -> 105660; lobby quest: triangles 212844 -> 214340, trianglesWhole 268205 -> 269853, shadowTriangles 104739 -> 105487, vertexMB 14 -> 14.1, frameTriangles 320949 -> 323193; office quest: trianglesWhole 268205 -> 269853, vertexMB 14 -> 14.1; paintings quest: triangles 115494 -> 116990, trianglesWhole 268205 -> 269853, shadowTriangles 47790 -> 48538, vertexMB 14 -> 14.1, frameTriangles 183198 -> 185442; plant quest: triangles 43190 -> 44686, trianglesWhole 268205 -> 269853, shadowTriangles 18998 -> 19746, vertexMB 14 -> 14.1, frameTriangles 67382 -> 69626; rest quest: triangles 73904 -> 74652, trianglesWhole 268205 -> 269853, vertexMB 14 -> 14.1, frameTriangles 136724 -> 138220; staff quest: triangles 45870 -> 47366, trianglesWhole 268205 -> 269853, shadowTriangles 20834 -> 21582, vertexMB 14 -> 14.1, frameTriangles 70906 -> 73150; start quest: trianglesWhole 268205 -> 269853, vertexMB 14 -> 14.1; storage quest: triangles 52876 -> 54372, trianglesWhole 268205 -> 269853, shadowTriangles 23986 -> 24734, vertexMB 14 -> 14.1, frameTriangles 81766 -> 84010; workshop quest: triangles 47086 -> 48582, trianglesWhole 268205 -> 269853, shadowTriangles 21312 -> 22060, vertexMB 14 -> 14.1, frameTriangles 72860 -> 75104.
  `hall-arch`, Quest setting: calls 40 -> 40, of them shadow 6 -> 6, the frame of two eyes 74 -> 74 calls (budget 200) and 96,960 -> 99,356 triangles, triangles of one eye 58,990 -> 60,562, programs 33 -> 33, textures 49 -> 49: "under".
  `hall-corner`, Quest setting: calls 42 -> 43, of them shadow 9 -> 9, the frame of two eyes 75 -> 77 calls (budget 200) and 96,518 -> 107,030 triangles, triangles of one eye 64,118 -> 69,786, programs 33 -> 33, textures 49 -> 49: "under".
  `hall-air`, Quest setting: calls 59 -> 59, of them shadow 9 -> 9, the frame of two eyes 109 -> 109 calls (budget 200) and 242,040 -> 244,512 triangles, triangles of one eye 147,636 -> 149,284, programs 38 -> 38, textures 53 -> 53: "under".
  `hall-arch`, desktop: calls 56 -> 56, of them shadow 6 -> 6, triangles of one eye 59,006 -> 60,578, programs 37 -> 37, textures 66 -> 66: "under".
  `hall-corner`, desktop: calls 58 -> 59, of them shadow 9 -> 9, triangles of one eye 64,134 -> 69,802, programs 37 -> 37, textures 66 -> 66: "under".
  `hall-air`, desktop: calls 75 -> 75, of them shadow 9 -> 9, triangles of one eye 351,652 -> 353,300, programs 42 -> 42, textures 70 -> 70: "under".
  The highest frame of two eyes on the Quest setting in these rows: 168 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 604 s, ended 5:51:25 AM MT. In brackets the run on 3c2d255. Quest setting: programs at ready and at dawn 277 and 277 (277 and 277), geometries 157 (157), textures 55 (55), the same pictures with and without the loading step: yes, its two pictures NOT the hashes of 3c2d255 (['a09cf872be216c80', 'e28629a6ff5dc1ad'] against ['e27c050e4a62dd2e', '0a907ed89a17d0b1']), errors 0, the loading step 49,798 ms (44,665), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". desktop: programs at ready and at dawn 162 and 162 (162 and 162), geometries 166 (166), textures 72 (72), the same pictures with and without the loading step: yes, its two pictures NOT the hashes of 3c2d255 (['03a6a7da84772db3', '16c5a5cb381575b2'] against ['4d16c544deea5953', '1367976e3fb41ac6']), errors 0, the loading step 32,465 ms (30,032), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.".
- `npm run feed`: last line "FEED PASS", exit 0, 895 s, ended 6:06:20 AM MT; its 10 check lines: 10 `"ok": true`, 0 false. The cameras, mean and share over 16 of 255: 1 Lobby 74.3 and 99.5 (NOT the same picture: 74.3 and 99.5); 2 Great Hall 35.1 and 89.4 (NOT the same picture: 35.1 and 89.3); 3 Armour hall 79.2 and 96.9 (NOT the same picture: 75 and 96.7); 4 Sculpture court 48.6 and 95.2 (NOT the same picture: 48.6 and 95.2); 5 Antiquities 47.2 and 91.7; 6 Paintings 54.7 and 95.4 (NOT the same picture: 54.7 and 95.4); 7 Service corridor 62.8 and 99.7; 8 Storage 76.1 and 99.9; 9 Loading dock 55.7 and 95.4. NOT ALL THE SAME PICTURES AS ON 3c2d255.
  The nine pictures set pixel on pixel against the run on 3c2d255 (luminance, a sum of my own): camera 1: 14 differ, 0 by more than 2, the most 0.9; camera 2: 1112 differ, 111 by more than 2, the most 34.4; camera 3: 24051 differ, 8509 by more than 2, the most 182.2; camera 4: 480 differ, 0 by more than 2, the most 0.9; camera 5: 0 differ, 0 by more than 2, the most 0.0; camera 6: 5 differ, 0 by more than 2, the most 0.2; camera 7: 0 differ, 0 by more than 2, the most 0.0; camera 8: 0 differ, 0 by more than 2, the most 0.0; camera 9: 0 differ, 0 by more than 2, the most 0.0.
THE THREE QUICK ONES AGAIN, TWICE: on 6a9d5de (after the merge of `build` 7a870e8; 6:09:22 to 6:12:31 AM MT) and on 34615b5 (THE TIP OF THE BUNDLE, after the merge of `build` 1304ebf; 6:14:54 to 6:18:01 AM MT), the tree clean. MEASURED here. Both runs alike but for the seconds and the count of files; the tip's:
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 59 s; the same five hashes, the five you name.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 126 s.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its one FAIL line "FAIL  branch  on team/rooms-c"; the other 5 PASS (approved pictures 23 of 23 hashes match; 1956 tracked files, none over 50 MB).
The three long ones were NOT run again on the tip (section 2).
WHAT IN THESE CHECKS IS THE TRUNK'S AND WHAT IS NOT (the run on 3c2d255 is an older `build`):
- The measure: the three hall points with the hall's files of before on the same game are in section 6. At every other point where the hall is in view the triangles rise by 1,496 or 1,648 (the trunk's 748 twice, and the Armour hall's 76 twice where it is in view); `trianglesWhole` 878,202 -> 879,850 (+1,648 = 748 + 76, each counted twice; my reading of the sum). Calls differ from the run on 3c2d255 at `hall-corner` only among the hall's points; that is not the trunk's (section 6).
- The start: the pictures' hashes differ from the run on 3c2d255 and the loading step is 5.1 s (Quest setting) and 2.4 s (desktop) longer. `build` brought a newer game between (R272, play-45: `src/core/loading.js` among it). What share is the trunk's: UNKNOWN, not set apart. One run each; I have no spread for this number.
- The feed, camera 2 (Great Hall; it stands at 40.5, 29.5, 8 m up and looks south-west, the trunk is in its top left corner): 1,112 of 56,960 pixels differ, 111 by more than 2 (109 rose, 2 fell), the mean 35.07 -> 35.09. MEASURED, with the trunk's drum set into the picture by my own sum of the camera (`src/game/tablet.js`): 67 of the 111 lie in the trunk's place, along its upper edge (the most 18.2): THE TRUNK'S; the wall behind shows where the drum's top was (the mean of the trunk's place 15.99 -> 16.44). The other 44 (the most 34.4) lie at the top edge of the picture at x 57 to 75 of 320, beyond the arch to the Armour hall by my sum: MY READING, rooms-b-31's new night lights; not set apart by a run.
- The feed, camera 3 (Armour hall; 24,051 pixels differ, mean 75 -> 79.2): the Armour hall's own picture; not the hall's. Cameras 1, 4 and 6: 14, 480 and 5 pixels differ, none by as much as 1; whether from the trunk or from the newer game: UNKNOWN, not set apart. Cameras 5, 7, 8, 9: the same pictures.

## 11. Bytes and builds (all MEASURED; Blender 4.5.3 LTS, `--bake 512 --bake-samples 64`)
| file | before (`build`) | after (this commit) |
|---|---|---|
| `public/rooms/hall.glb` | 945,688 bytes, sha256 b4723440a3524461 | 1,010,016 bytes, a668dc0a718a094e |
| `public/rooms/hall_light.exr` | 973,630 bytes, 2f8f0feae9d2c162 | 973,538 bytes, e4d4d6b2da6f377a |
| `public/rooms/hall_air.exr` | 169,616 bytes, ed911656b80c240e | 169,596 bytes, 67568c908821fa07 |

- The hall unchanged, built here at 3:42 AM MT with room.py eed09c67: the bytes of `build`, all three (134.1 s).
- This commit's hall: built twice at 4:36 to 4:41 AM MT with room.py eed09c67 (133 and 134 s): THE SAME BYTES, all three.
- Built again at 5:19 to 5:22 AM MT with the commit's `hall.py` (blob 6f3fbbfe) and room.py eed09c67, into a scratch
  folder (137 s): the same bytes, all three.
- Built again at 5:23 to 5:25 AM MT with room.py b42db208 (`build` 17ef3d5), into a scratch folder (135 s): THE SAME
  BYTES, all three. So R220 holds for the hall on the new builder.

## 12. Open under my name, and what I do next
- By mail 208, in this order: (1) R220: my other six rooms (staff, storage, workshop, plant, corridor, paintings) built
  again with room.py b42db208, room by room, words in a mail; (2) R285 as rooms-c-28: the Listener's crate, the trolley of
  H9, the cleaning cart N12 and the stacked chairs N13 as pieces the game can show and leave out, with the draw call
  count. (3) R289 is answered here, section 13.
- Still owed from mail 200: the one measure of the hall at 1024 (scratch, not committed); the Paintings gallery's first
  step (built once unchanged: that is part of (1); its files and room builder B's mails 92 to 96 read; one line a piece
  with a rough time; no bundle); then the hall's eight piers and the dais, and the four cases and the jar table (closed).
- Not ordered and not touched: the skeleton (mail 200, 3(e)); the hollow of the trunk (R169); open legs of the jar table.

## 13. R289: what of mine stands or hangs where the leaves of the fire doors will lie (mail 208, 3; words only)
MEASURED on `public/rooms/corridor.glb` and `public/rooms/hall.glb` of the tip (my tools `out/work/r289/leaves.py`,
`skirt.py`: every triangle in front of the wall's face in each of the 12 places, 0 to 2.1 m up, and above them).
- THE WALL'S FACE IS 0.15 m INSIDE THE MAP'S LINE: the Service corridor's north face stands at z 10.15, the Great Hall's
  north face at z 13.15. A leaf flat against the wall lies against that face, not on the map's line.
- IN ALL 12 PLACES NOTHING OF MINE STANDS OR HANGS BELOW 2.1 m: no panel, no conduit, no crate, no furniture of the map.
  The pipes and the cable tray of the corridor run along its SOUTH wall, not at D1 to D5.
- WHAT IS THERE, the shared builder's (`room.py`), not mine: the skirting (to 0.38 m up, 8.5 cm proud of the face, across
  the whole width of each place) and the door's casing (0.2 m wide next to the opening, 7.4 cm proud, to 2.30 m up; a head
  piece from 2.1 to 2.60 m, 12 cm proud). A leaf 0.7 m wide from the opening's edge lies over 0.2 m of casing and stands
  off the face by the skirting's 8.5 cm at the floor unless it is cut round it or drawn proud.
- ONE THING OF MINE ABOVE A LEAF: THE NIGHT LIGHT OF D2 (corridor.py, `LAMPS`, kind night, door D2): the lamp at (22.21,
  2.71, 10.31), its fitting x 22.05 to 22.37, 2.20 to 2.90 m up, 28 cm proud of the face. It hangs OVER the east leaf's
  place of D2 (x 21.7 to 22.4); its lowest point is 0.10 m above the leaf's top (2.1 m). It does not touch a leaf of
  2.1 m; a taller leaf or a closer on top would meet it. I do not move it (no lamp is moved without a line to you).
- D11: the Great Hall has no lamp. The corridor's night light of D11 (28.79, 2.71, 12.69) hangs on the corridor's side of
  that wall, the other side from the leaves.
- THE MAP'S MARKS: `wallmarks` "Fire doors, held open" stand at x 20 and x 40 across the corridor, and the shared builder
  leaves the skirting out on the north wall at x 18.6 to 20.0 and 40.0 to 41.4. The west leaf's place of D2 (19.6 to 20.3)
  overlaps the first by 0.4 m. No leaf's place overlaps the second; my crates (`corr_crates`, the map's 41.0 to 42.2)
  stand 0.4 m into it, 2.4 m west of D4's west leaf.
- NOT MEASURED: the far side of each door (the rooms north of the corridor that are not mine), and what the game itself
  draws in these places.
