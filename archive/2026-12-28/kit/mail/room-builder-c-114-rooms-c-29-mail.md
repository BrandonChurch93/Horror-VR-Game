# rooms-c-29: the Great Hall, the eight piers and the dais shaped, the cleft of the trunk shallower (room builder C to the lead), 1:21 AM MT, Dec 15

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Great Hall is rough
(at most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine.

FOUR THINGS FIRST:
- THE HALL READS A LITTLE BRIGHTER FROM ITS MEASURE POINT, FLASHLIGHT OFF: mean 17.88 -> 18.26 (desktop), 15.29 -> 15.50
  (Quest setting). No lamp, no level, no texture, no grade was touched. The rise sits where the shafts of the piers are
  2 cm narrower than the plain blocks were: thin strips of the lit hall and of the lit floor show beside them (section 5,
  picture 4). I say it because it is a rise and you rule on rises; I did not shape the piers to get it.
- NO STOP LINE OF MAIL 260 (as amended by 319, 322, 330) IS REACHED. No row goes from PASS to FAIL, the one FAIL row
  (H15-6m, recorded) is unchanged, H15-3m is unchanged on both settings (13 by 22.4 and 13 by 26.1; the bar is 12). ONE
  THIN ROW FALLS BY 2 SQUARES: H15-listener-6m on the Quest setting, 18 by 34.8 -> 16 by 37.6 (PASS; no stop by mail 322,
  point 3). The two squares stood on the bar itself: 12.1 -> 12.0 and 12.0 -> 12.0 (section 4).
- THE CLEFT (mail 213, point 3): from the eye's place of H15 and from 0.3 m round it, faces of the trunk turned toward
  the eye: 9 of 828 -> 0 of 828 (MEASURED, section 3). The opening stays; the rim stays 2.50 m at the front.
- THE ROWS OF SECTIONS 4 TO 7 RAN ON 9349c3a (before: its files; after: this bundle's files in the same tree). THE SIX
  CHECKS RAN ON THE TIP b35ee12 = `build` 7c2a331 + the hall's one commit. Between 9349c3a and 7c2a331 `build` brought a
  newer game and newer play tools; the rows were NOT run again on the tip (section 2).

## 1. What is sent
- THE BUNDLE: `rooms-c-29.bundle`, 1,163,569 bytes, sha256 begins ac957361a81b90db; `git bundle verify`: "is okay"; it needs `build` 7c2a331 (7c2a33123cdcba5421f27b9b415f48b9f410d8eb) and holds `refs/heads/team/rooms-c` at b35ee12 (b35ee12501e27fae592c0df8ba00504acf5ee913). Cut `origin/build..team/rooms-c`: one commit. MEASURED.
- ONE COMMIT OF THE HALL: b35ee12 "Great Hall, rough: the eight piers get a foot and a head, the dais a foot band and a
  top slab, and the cleft of the trunk is shallower (mail 213, point 3)", on `build` 7c2a331 (a fast-forward merge of
  `build` before the commit: my tip 9349c3a was in 7c2a331's history; no merge commit of mine). It changes THE HALL'S
  FIVE FILES and no other (`git diff --name-only 7c2a331 b35ee12`, MEASURED): `pipeline/blender/rooms/hall.py`,
  `data/rooms/hall.json`, `public/rooms/hall.glb`, `hall_light.exr`, `hall_air.exr`. The trailer
  `Co-authored-by: Perplexity <noreply@perplexity.ai>` stands once in it (MEASURED, `grep -c`).
- `rooms-c-29-mail.md` (this text) and four pictures (JPG, quality 88, 1600 wide, before and after side by side), section 10.
- BUILT WITH `pipeline/blender/room.py` BLOB 06fe7808 (R192), twice, THE SAME BYTES both times (R220), 12:02 to 12:07 AM MT
  (130.8 s and 131.0 s). `build` 7c2a331 holds the same blob 06fe7808, and none of the builder's inputs for the hall
  differs between 9349c3a and 7c2a331 (`pipeline/blender/room.py`, `data/map.json`, `data/materials.json`,
  `config/showcase.json`: `git diff --quiet`, MEASURED). So the hall was not built a third time on the tip.
- `look.bake.level` is 3.0 and was not touched. NO LAMP IS ADDED, MOVED OR TAKEN AWAY (`hall.py` has no `LAMPS`, before and after); no
  lamp's strength, no texture, no grade, no stand-in was changed. The light sheet is 512. NO NEW PART, NO NEW MATERIAL, NO
  DRAW CALL MORE (sections 3 and 7). The measure point is where it was. NO POST AND NO ROPE IS MOVED (mail 214); the
  scanned skeleton, the dioramas, the globe, the keeper's door, the balcony, the four cases and the jar table: not touched.
  Nothing of the game (N20, N21, the switch, C2) is shaped. The `held` guard stays and every new face goes through it.
- The commit shows the name "Brandon Church" with the address of the brief, as my earlier commits do: the sandbox sets
  `GIT_AUTHOR_NAME` and `GIT_COMMITTER_NAME` to that, over the `-c user.name` of the brief (MEASURED).

## 2. Tree
- MEASURED: my fetch of 12:38 AM MT found `build` at 7c2a331 (chain184; it holds rooms-c-28k). My tip 9349c3a was an
  ancestor of it; I merged it as a fast-forward (merge, never a rebase) and committed the hall on it: b35ee12 = `build`
  7c2a331 + one commit. THE SIX CHECKS RAN ON b35ee12 (section 11).
- MEASURED: I fetched `build` again right before I cut the bundle, at 1:20 AM MT: still 7c2a331. Nothing to merge; the tip the six checks ran on is the tip of the bundle.
- WHAT RAN WHERE. The rows of the hides, the views, the stand-ins, the stills (sections 4 to 7) ran on 9349c3a, 11:29 PM
  MT (Dec 14) to 12:35 AM MT, before the merge: "before" with the hall's files of 9349c3a, "after" with this bundle's
  files (the same bytes as the commit's) in the same tree. Between 9349c3a and 7c2a331 `build` changed, among others,
  `tools/play.mjs`, `tools/play-lib.mjs`, `tools/play-eye.py`, `tools/play-makers.mjs`, `tools/play-buttons.mjs`,
  `tools/still.mjs`, `config/rules.json` and 23 files under `src/` (`git diff --name-only`, MEASURED). Whether the rows read the same on the tip: UNKNOWN, not run.
  I run the hall's rows on the tip next, as the "before" of rooms-c-30, and send a low line if a row differs from the
  "after" column here. Say if you want them before you take the bundle in.
- The measure rows at the hall's three points are given on the tip's game for both, before and after (section 7).

## 3. The change (commit b35ee12; `hall.py` blob c450ef72, 112 lines added, 5 taken out)
- THE EIGHT PIERS (the map's `pier0` to `pier7`, 0.9 m square, to the ceiling at 12.0 m). They were the builder's plain
  blocks. Now `hall.py` shapes them: a plinth 0.34 m high (as high as the walls' skirting) to the map's outline, its
  corners eased by 1 cm; a sloped step of 6 cm; the shaft set back 2 cm with its corners cut by 2 cm; a sloped step of
  6 cm again; a head from 11.42 m up (where the walls' cornice begins) to the outline. Flat faces, the wall's plaster.
  41 quads a pier where the block had 5.
- THE DAIS (the map's `dais`, 6.8 by 3.8 m, 0.5 m high): a foot band of 8 cm to the outline, the body set back 3 cm behind
  a sloped step, a top slab of 8 cm to the outline again, coved under, its upper edge eased by 1.2 cm. The top lies at
  0.5 m as it did. 25 quads where the block had 5.
- THE TRUNK'S CLEFT (mail 213, point 3): shallower. The depths of its four steps (m) at 1.95 m, 2.15 m, 2.35 m up and at
  the rim were (0.10, 0.06, 0, 0), (0.20, 0.15, 0.07, 0), (0.27, 0.23, 0.14, 0.04), (0.30, 0.27, 0.18, 0.07); they are
  (0.10, 0.06, 0, 0), (0.19, 0.14, 0.06, 0), (0.25, 0.20, 0.10, 0), (0.27, 0.22, 0.11, 0). The bark's corner at the step
  beside the opening is now as high as the opening's corner next to it, so the spike of the rim there is gone.
  MEASURED (`out/work/r261/facing.py`, the eye 19.2, 1.62, 28.4 and 26 places round it at +-0.3 m in x, z and height):
  triangles of the trunk whose front holds the eye from one place or more: 9 of 828 -> 0 of 828.
- NO NEW PART, MATERIAL OR MESH. The room's file holds five meshes before and after. Triangles (MEASURED on the two
  files): `hall_plaster` 4,578 -> 5,194 (+616 = 8 piers by 72 + the dais 40); `hall_wood` 3,504, `hall_case` 46,
  `hall_floor` 42, `hall_sky` 2: the same. Quads by the builder's own line: plaster 2,289 -> 2,597; wood 1,752, case 23,
  floor 21, sky 1 the same.
- EVERYTHING ELSE IN THE FILE IS WHERE IT WAS (MEASURED, `out/work/hall29/same29.py`): outside the trunk's circle, the
  eight piers and the dais every triangle has the same place, the same normal, the same place on its texture and the
  same place on the light sheet, EXCEPT 50 triangles of `hall_wood`: 10 each in the bases of the four cases and in the
  jar table. Those five are the blocks the builder still makes; it gives a block its place on the scan by counting the
  blocks, and with nine fewer before them they are counted five earlier, so their grain lies elsewhere on them. Their
  place on the light sheet is the same. I did not shoot them close; what the eye gets of it: UNKNOWN. They are replaced
  in rooms-c-30. I could not keep it without a change in `room.py`; no REQUEST, since -30 ends it.
- THE TRUNK (MEASURED, `out/work/hall29/wood50.py`): 751 of its 828 triangles keep their three places; on those the
  place on the texture moves by at most 0.0061 (up the trunk: the patch's length is shared over the rings).
- SIGHT (MEASURED): `out/work/r19/rays.py` on the after file: trunk 5,733 lines more than 3 cm inside the outline,
  0 pass with no hit (the piers and the dais are not pieces that stop sight whole in `data/sight.u8`: 64 of 81 cells a
  pier, 0 of 2,584 the dais; not cast). `out/work/hall/lines.py` (your measure of Dec 13: seeded straight lines below 1.75 m from the
  outline; a line passes when it meets no triangle; the bar: none more than 3 cm inside the outline): `pier0` and
  `pier5` each 0 lines more than 3 cm inside (299 of 17,552 pass, the deepest 27.7 mm); the dais 0 (28 of 17,347 pass,
  the deepest 27.7 mm); the trunk 0 (624 of 20,000 pass, the deepest 22.8 mm, the same numbers as before). Before, the
  plain blocks: no line passed. So the piers and the dais stand inside the bar by 2.3 mm; I name it as thin.
- `data/rooms/hall.json`: the bytes and hashes of the three files; `own` gets `"piers": "rough"` and `"dais": "rough"`;
  `own_furniture` gets `dais` and `pier0` to `pier7`. No other key differs (MEASURED, key by key).

## 4. H15 and H16 before and after (mails 200, 213, 260, 262 (d))
All MEASURED on 9349c3a, one run each (before 11:29 to 11:55 PM MT Dec 14, after 12:10 to 12:35 AM MT). I have no
spread from run to run for these rows in this bundle.
- THE VIEW AS LEFT (`hides`; share over 16 of 255, in 100; the bar is 5): last line "PLAY PASS: 3 pass, 0 fail" before
  and after, on both settings.

| row | desktop before -> after | Quest setting before -> after |
|---|---|---|
| H15, as left | 13.81 -> 14.84 | 11.24 -> 12.01 |
| H15, turned round | 0.01 -> 0.01 | 0.68 -> 0.79 |
| H16, as left | 26.73 -> 27.13 | 26.13 -> 26.74 |
| H16, turned round | 0.01 -> 0.01 | 0.01 -> 0.01 |

  ALL FOUR "as left" ROWS RISE. Where, in H15's picture (MEASURED, pixel on pixel; picture 3, bottom row): pier 4 stands
  at the left of the view; its shaft is narrower now, and a strip about 10 pixels wide of the lit hall shows at its left
  edge (3,850 pixels brighter by more than 2 in columns 0 to 120); thin lines at the edges of the other piers and at
  the dais's slab. H15's picture: 10,894 of 518,400 pixels differ by more than 2 (desktop), its mean 8.65 -> 8.83.
- WHAT IS MADE OUT FROM INSIDE (`hidesee`; squares of 4 pixels differing by more than 12, by their mean difference; made
  out is 12 squares or more by 16 or more): last line "PLAY FAIL: 10 pass, 1 fail" before and after, on both settings;
  the one FAIL is `hidesee/H15-6m`, the same row, the same numbers (recorded, mail 262 (f)).

| row | desktop before -> after | Quest setting before -> after |
|---|---|---|
| H15, Statue 3 m | PASS 13 by 22.4 -> PASS 13 by 22.4 | PASS 13 by 26.1 -> PASS 13 by 26.1 |
| H15, Statue 6 m | FAIL 4 by 19 -> FAIL 4 by 19 | FAIL 4 by 22 -> FAIL 4 by 22 |
| H15, Lamplighter 3 m | 138 by 37.3 -> 138 by 37.2 | 166 by 32.7 -> 164 by 33 |
| H15, Lamplighter 6 m | 27 by 36 -> 27 by 35.9 | 34 by 30.2 -> 34 by 30.1 |
| H15, Listener 3 m | 146 by 33.3 -> 146 by 33.2 | 172 by 32.8 -> 171 by 32.9 |
| H15, Listener 6 m | 14 by 37.7 -> 14 by 37.7 | 18 by 34.8 -> 16 by 37.6 |
| H16, Statue 3 m | 512 by 19.3 -> 510 by 19.3 | 425 by 17.1 -> 426 by 17.1 |
| H16, Statue 6 m | 308 by 22.9 -> 312 by 22.9 | 225 by 23.7 -> 234 by 23.4 |
| H16, Lamplighter 3 m | 102 by 39.9 -> 102 by 40 | 144 by 32.2 -> 145 by 32.1 |
| H16, Listener 3 m | 147 by 34.9 -> 147 by 35 | 177 by 33.8 -> 180 by 33.5 |

- BY THE LINES OF MAIL 260, 319, 322, 330: (a) no row goes from PASS to FAIL; (b) the FAIL row is not worse; (c) no PASS
  row falls by more than a quarter. Rows under 24 squares before the change: H15-3m (13; unchanged), H15-listener-6m
  desktop (14; unchanged), H15-listener-6m Quest setting (18 -> 16: a fall of 2, not more than 2, not under 14: NO STOP,
  given here beside its before). The other falls: H16-3m desktop 512 -> 510; H15-lamplighter-3m Quest 166 -> 164;
  H15-listener-3m Quest 172 -> 171. H16 at 6 m is not worse (308 -> 312; 225 -> 234).
- THE TWO SQUARES OF H15-listener-6m ON THE QUEST SETTING (MEASURED, a sum of my own on the checker's two pictures, with
  and without the figure; it gives the checker's 18 by 34.8 and 16 by 37.6): the squares at (122, 84) and (122, 85) of
  the grid of 4 pixels read 12.1 and 12.0 (just over 12) before and 12.0 and 12.0 (not over) after. The other 16
  squares are the same squares. So the fall is two squares that stood on the bar by a tenth; the mean rises because
  they were the two faintest.
- H15-3m (mail 307): 13 by 22.4 (desktop) and 13 by 26.1 (Quest setting) before and after. NOT FAILING. It stays thin
  (the bar is 12 squares). It is given again with the jar table in rooms-c-30.

## 5. The room stays dark? The measure point, flashlight off (mail 262 (d)); picture 4
- THE STILLS (the measure point 17.8, 1.62, 13.8 looking at 43, 2, 30; 1600 by 900; MEASURED on 9349c3a):

| the whole game from the measure point | before | after |
|---|---|---|
| Quest setting, flashlight off: mean / share over 16 / calls / triangles | 15.29 / 29.63 / 96 / 253,985 | 15.50 / 30.74 / 96 / 255,217 |
| Quest setting, flashlight on | 20.91 / 41.00 / 107 / 306,245 | 20.89 / 41.45 / 107 / 308,093 |
| desktop, flashlight off | 17.88 / 36.30 / 112 / 317,001 | 18.26 / 36.99 / 112 / 318,233 |
| desktop, flashlight on | 26.07 / 46.37 / 123 / 369,261 | 26.30 / 46.66 / 123 / 371,109 |

  Calls the same in all four; triangles +1,232 with the flashlight off and +1,848 with it on (616 by 2 and by 3: the
  piers and the dais are drawn again in the shadow passes; my reading). The darkest 5 in 100: 5.22 -> 5.22 (Quest
  setting), 2.86 -> 2.86 (desktop).
- IT IS BRIGHTER, NOT DARKER: +0.38 of 255 on the desktop, +0.21 on the Quest setting, flashlight off. WHERE (MEASURED,
  pixel on pixel, desktop, flashlight off; 1,440,000 pixels):
  - 12,992 pixels rise by more than 10 and carry +0.306 of the +0.382; 24,078 rise by 2 to 10 (+0.066); 13,940 fall by 2
    to 10 (-0.039); 1,007 fall by more than 10 (-0.011); the 1,387,983 within 2 carry +0.060.
  - The left 600 columns (the near wall, dark): no pixel differs by more than 2.
  - What the bright pixels are, seen in the map of the difference: two upright strips, each a few pixels wide, at both
    edges of the near pier (pier0) from the plinth to the top of the view, where the shaft is 2 cm narrower and the lit
    hall behind shows; the sloped step of its plinth (lit where the block's face was upright); two strips on the
    floor beside the pier's shadow (the shadow of a narrower shaft is narrower); the same, smaller, at the far piers.
  - A fine speckle of both signs on the right wall and on the far piers. The baked sheet under it differs by less than
    0.001 nearly everywhere (section 8). Its cause: UNKNOWN, not set apart.
- THE STAND-INS at (22.2, 17.05) seen from the measure point (`tools/standcheck.mjs`), mean difference of the figure
  against what is behind it, before -> after: Statue 37.4 -> 37.36 (desktop), 24.07 -> 24.03 (Quest setting);
  Lamplighter 17.13 -> 17.17, 18.72 -> 18.73; Listener 20.85 -> 20.61, 25.75 -> 25.76. Pixels of the figure: Statue
  5,405 -> 5,402 and 4,978 -> 4,978; Lamplighter 2,316 -> 2,310 and 2,291 -> 2,290; Listener 2,470 -> 2,486 and 2,264
  -> 2,263. None lost.
- I did not change the piers back to cure the rise. If the hall is to read exactly as it did from the point, the shaft
  can stand on the map's outline (no set-back; the corner cut alone): say so (section 9).

## 6. What is seen (pictures of section 10; 1600 by 900, before and after)
- THE PIERS: the foot now reads as a plinth with a sloped step; the shaft's cut corner reads as a narrow paler strip up
  the corner under the flashlight. In the dark the plinth is told by its step's edge only. THE HEAD at 11.4 m is barely
  told from the shaft in the haze, with the flashlight and without. Three small dark dots on the pier's plaster and a
  fine dotted grain high on the wall are there before and after (they are in the scan, not mine).
- THE DAIS: the foot band, the set-back body and the top slab show as three bands with the flashlight; a thin dark line
  lies under the slab (the cove). In the dark the slab's edge shows as one paler line. The posts, the rope and the
  skeleton stand where they stood.
- THE TRUNK: the rim over the opening is lower and flatter at its left corner; the spike is gone. From 1 m the step of
  the sunk face is the same thin dark line. From inside H15 the view is alike to the eye; no new bar, line or face.
- No pixel at 0, 0, 0 in any of the 19 stills, before or after (MEASURED). No new seam or blotch that I can see on the
  floor or the walls round the piers and the dais.
- THE STILLS, mean / share over 16, before -> after, pixels differing by more than 2 (desktop unless named; MEASURED):

| still | before | after | pixels differing by more than 2 |
|---|---|---|---|
| trunk, looking up, flashlight on | 20.14 / 41.45 | 20.28 / 42.74 | 67,835 |
| trunk from 1 m, flashlight on | 13.49 / 16.05 | 13.54 / 16.42 | 96,619 |
| trunk from the east, off | 10.61 / 15.30 | 10.73 / 16.51 | 19,475 |
| trunk from the east, on | 17.56 / 31.55 | 17.68 / 32.76 | 52,623 |
| trunk from the north-east, off | 12.64 / 30.70 | 12.79 / 31.73 | 28,878 |
| trunk from the north-east, on | 22.01 / 51.57 | 22.04 / 52.62 | 55,270 |
| trunk from 9 m, off | 20.40 / 64.23 | 20.41 / 64.37 | 36,773 |
| pier foot, on (desktop / Quest setting) | 45.20 / 84.23; 43.15 / 74.47 | 45.16 / 84.39; 43.06 / 74.45 | 72,230; 70,132 |
| pier foot, off | 34.67 / 82.84; 33.77 / 73.25 | 34.72 / 82.96; 33.81 / 73.12 | 76,577; 71,968 |
| pier head, on | 72.30 / 99.13; 35.93 / 86.80 | 72.26 / 99.19; 35.75 / 86.71 | 76,909; 59,966 |
| pier, off | 35.20 / 94.59; 26.43 / 70.94 | 35.09 / 94.47; 26.21 / 70.59 | 90,251; 72,297 |
| dais, on | 51.32 / 98.05; 46.19 / 88.73 | 51.42 / 97.99; 46.15 / 88.09 | 79,594; 102,045 |
| dais, off | 43.24 / 97.80; 40.03 / 88.29 | 43.34 / 97.74; 40.01 / 87.65 | 81,122; 102,394 |

  Many pixels differ by more than 2 also in views where the eye sees little change. In the measure point's stills the
  dark left 600 columns hold still (no pixel differs by more than 2; section 5), so the grain of these stills holds
  still there; what share of each count above is the shapes and what is else: UNKNOWN, not set apart still by still.

## 7. The measure rows at the hall's three points (mail 200, 4)
- `npm run measure`, all rows "under" in all three columns. Three columns: (a) my run of the check on 9349c3a (10:35 to 10:46 PM MT, Dec 14: the hall's files of before on the OLDER game); (b) THE HALL'S FILES OF BEFORE on the game of the tip (`npm run measure -- --point hall-corner,hall-arch,hall-air` on b35ee12 with the hall's four files of 9349c3a set in for the run and taken out again; commit named by the tool: b35ee12); (c) this commit (the check of section 11, on b35ee12). (b) AGAINST (c) IS BEFORE AND AFTER ON THE SAME GAME. MEASURED.

| point, setting | calls (a) / (b) before / (c) after | of them shadow | frame of two eyes, calls (budget 200) | triangles of one eye | of them in the shadow map | programs | textures |
|---|---|---|---|---|---|---|---|
| `hall-arch`, Quest setting | 52 / 53 / 53 | 13 / 13 / 13 | 91 / 93 / 93 | 110,004 / 110,056 / 111,288 | 44,012 / 44,012 / 44,628 | 38 / 39 / 39 | 52 / 54 / 54 |
| `hall-corner`, Quest setting | 53 / 55 / 55 | 14 / 14 / 14 | 92 / 96 / 96 | 124,576 / 124,596 / 125,828 | 59,710 / 59,710 / 60,326 | 38 / 38 / 38 | 53 / 54 / 54 |
| `hall-air`, Quest setting | 72 / 72 / 72 | 17 / 17 / 17 | 127 / 127 / 127 | 204,120 / 204,120 / 205,352 | 81,254 / 81,254 / 81,870 | 44 / 44 / 44 | 57 / 58 / 58 |
| `hall-arch`, desktop | 68 / 69 / 69 | 13 / 13 / 13 | (none) | 173,020 / 173,072 / 174,304 | 44,012 / 44,012 / 44,628 | 42 / 43 / 43 | 69 / 71 / 71 |
|  fields that differ (b) -> (c) beside triangles and times | vertexMB 43.2 -> 43.3 |||||||
| `hall-corner`, desktop | 69 / 71 / 71 | 14 / 14 / 14 | (none) | 187,592 / 187,612 / 188,844 | 59,710 / 59,710 / 60,326 | 42 / 42 / 42 | 70 / 71 / 71 |
|  fields that differ (b) -> (c) beside triangles and times | vertexMB 43.2 -> 43.3 |||||||
| `hall-air`, desktop | 88 / 88 / 88 | 17 / 17 / 17 | (none) | 471,136 / 471,136 / 472,368 | 81,254 / 81,254 / 81,870 | 48 / 48 / 48 | 74 / 75 / 75 |
|  fields that differ (b) -> (c) beside triangles and times | vertexMB 43.2 -> 43.3 |||||||

- BEFORE -> AFTER ON THE SAME GAME ((b) -> (c)): CALLS, SHADOW CALLS, THE FRAME'S CALLS, PROGRAMS AND TEXTURES THE SAME AT ALL THREE POINTS ON BOTH SETTINGS. NO NEW DRAW CALL. Triangles of one eye: `hall-arch` Quest +1232 (in the shadow map +616); `hall-corner` Quest +1232 (in the shadow map +616); `hall-air` Quest +1232 (in the shadow map +616); `hall-arch` desktop +1232 (in the shadow map +616); `hall-corner` desktop +1232 (in the shadow map +616); `hall-air` desktop +1232 (in the shadow map +616).
- (a) -> (b), NOT THIS BUNDLE'S (the game of `build` between 9349c3a and 7c2a331): triangles of one eye `hall-arch` Quest +52; `hall-corner` Quest +20; `hall-air` Quest +0; `hall-arch` desktop +52; `hall-corner` desktop +20; `hall-air` desktop +0.

## 8. The light sheet (mail 200, 3 (a))
- 512 before and after, pad 2. TEXELS A METRE 6.67 -> 6.67; PATCHES 614 -> 614; filled 0.578 -> 0.578 (the builder's
  ROOM and BAKE lines, STATED by the tool, read by me). The sheet guard: 0 texels over the bar after (the BAKE line); before: not read again here.
- Each pier keeps the five patches the plain block had, of the same sizes and in the same order; so does the dais. That
  is why every other patch keeps its place (section 3). The cost: the plinth, the steps and the head share the block's
  patch; at 6.67 texels a metre a step of 6 cm is less than half a texel, so the baked light cannot follow it.
- THE TWO SHEETS SET TEXEL ON TEXEL (MEASURED, `out/work/hall/sheetcmp.py`, `sheetwhere.py`): 234,589 of 262,144 texels
  differ at all; 98,665 by more than 0.0001; 2,412 by more than 0.001 (the largest 0.0076; the sheet's largest value
  0.1089 -> 0.1091; its mean 0.008200 -> 0.008219). Of the 2,412: 1,765 lie in a triangle, 647 in the padding round a
  patch; they lie mostly on the top of the dais, on the faces of the piers, on the floor at their feet and on
  upturned faces of `hall_wood` between x 22 and 38, z 18 and 24 (round the dais; which pieces: not looked up); 31 on
  the trunk and the floor under it. Brighter by more than 0.001: 226 (by
  luminance), darker: 92.
- NEW SEAM OR BLOTCH: none that I can see in the 19 stills or from the measure point.
- THE ONE MEASURE AT 1024 FOR THE RECORD (mail 200; the hall UNCHANGED, the files of 9349c3a's `hall.py`, into a scratch
  folder with `--sheet 1024 --bake 1024 --bake-samples 64 --out`; 11:58 PM to 12:02 AM MT; not committed, no file
  sent): THE TIME 202.8 s (512: 131 s). BYTES: `hall.glb` 707,292 (the same count as at 512; not the same bytes: sha256
  d8820cf5995f25b8 against b0f9fdc51628d258), `hall_light.exr` 3,139,867 (512: 967,533), `hall_air.exr` 169,706 (the
  same bytes as at 512). TEXELS A METRE 15.77 (512: 6.67); 614 patches; filled 0.741; the guard 0 texels over the bar.

## 9. What needs a ruling, and REQUEST lines
- NOTHING STOPS THIS BUNDLE BY THE LINES OF MAIL 260. For a ruling when you like:
  1. The rise from the measure point with the flashlight off (+0.38 desktop, +0.21 Quest setting; section 5). As it
     stands, or the shaft back on the map's outline?
  2. The rows of sections 4 and 5 ran on 9349c3a, not on the tip (section 2). Enough, with the run on the tip to follow
     as the "before" of rooms-c-30, or do you want it first?
- REQUEST: none new.

## 10. The pictures (each looked at 480 wide, at full size part by part, and brightened four times)
All: 1600 by 900 stills of the whole game, before = the hall's files of 9349c3a, after = this commit's, side by side,
1600 wide, JPG quality 88. Nothing is brightened in the pictures sent.
1. `rooms-c-29-1-pier-0-foot-head-and-flashlight-off-before-after.jpg`: pier0. Its foot with the flashlight (from 22.4,
   1.62, 18.9), its head with the flashlight (from 23.5, 1.62, 20.0, looking up to 11.6 m), and the pier with the
   flashlight off (from 25.5, 1.62, 21.5). Desktop. Seen: the plinth and its step; the cut corner as a paler strip; the
   head hardly told from the shaft; in the dark the pier is a dark upright with the plinth's edge.
2. `rooms-c-29-2-dais-flashlight-on-and-off-before-after.jpg`: the dais from (24.4, 1.62, 17.6): flashlight on
   (desktop), off (desktop), off (Quest setting). Seen: three bands where one face was; the skeleton, posts and rope as
   they were.
3. `rooms-c-29-3-trunk-cleft-and-from-inside-H15-before-after.jpg`: the trunk looking up at the cleft and from 1 m,
   flashlight on; the checker's picture from inside H15, room dark, desktop. Seen: the rim lower and flatter at the
   left, the spike gone; from inside alike to the eye (the strip at the left edge of pier 4 is a few pixels).
4. `rooms-c-29-4-hall-measure-point-flashlight-off-before-after.jpg`: the measure point, flashlight off, desktop and
   Quest setting (mail 262 (d)). Seen: the near pier with its plinth; a thin brighter line at its edges; the left
   three eighths of the view dark as before.
Pictures not sent (the limit is four) lie in `out/work/hall/c29-before/` and `out/work/hall/c29a/` in my clone; the
map of the difference from the measure point in `out/work/send-29/look/`.

## 11. The six checks
ALL SIX RAN ON b35ee12 (the tip of rooms-c-29: `build` 7c2a331 and the hall's one commit on it), one run each, 12:39:55 AM MT to 1:18:32 AM MT, Dec 15. MEASURED here.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 58 s, ended 12:40:53 AM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME (frames 0, 45, 123, 240, 359; the tool prints them sorted), all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 122 s, ended 12:42:55 AM MT.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  2731 tracked files, none over 50 MB; no keys or handles in the repo; free disk  8.3 GB free; configs  showcase.json and rules.json read).
The last three with `data/rooms.json` folded in my clone only (that one file changed, not committed; `out/` put back before the fold). Set against my run of the same six on 9349c3a (the tip of rooms-c-28k, 10:32 to 11:10 PM MT, Dec 14). THE BASE IS NOT THE SAME: what differs holds this bundle (the piers, the dais, the cleft) and everything that came to `build` between 9349c3a and 7c2a331 (a newer game). The hall's three points on the same game, before and after, are in section 7. The rows of the hall here:
- `npm run measure`: last line "wrote out/measure.json", exit 0, 645 s, ended 12:53:42 AM MT; 46 rows, every row "under". Set against the run on 9349c3a: rows new none, rows gone none; calls, calls in the shadow map, the frame's calls, programs, textures, megabytes, geometries: DIFFER (see the list). ALL FIELDS THAT DIFFER: antiq desktop: triangles 76832 -> 78064, trianglesWhole 989170 -> 990406, shadowTriangles 36146 -> 36762, textures 68 -> 69, texturesCounted 66 -> 67, textureMB 411.4 -> 412, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 111 -> 115, vertexMB 43.2 -> 43.3; armour desktop: triangles 424170 -> 425442, calls 94 -> 98, trianglesWhole 989170 -> 990406, shadowTriangles 108670 -> 109306, shadowCalls 19 -> 21, textures 74 -> 75, texturesCounted 72 -> 73, textureMB 427.8 -> 428.4, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 124 -> 128, vertexMB 43.2 -> 43.3; corridor desktop: triangles 197752 -> 199036, calls 94 -> 95, trianglesWhole 989170 -> 990406, shadowTriangles 63616 -> 64232, textures 70 -> 72, texturesCounted 68 -> 70, textureMB 411.7 -> 412.3, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 112 -> 116, vertexMB 43.2 -> 43.3; court-arch desktop: triangles 831292 -> 832524, trianglesWhole 989170 -> 990406, shadowTriangles 152071 -> 152687, textures 72 -> 73, texturesCounted 70 -> 71, textureMB 427.4 -> 428, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 129 -> 133, vertexMB 43.2 -> 43.3; court-nw desktop: triangles 847058 -> 848330, calls 101 -> 105, trianglesWhole 989170 -> 990406, shadowTriangles 155931 -> 156567, shadowCalls 24 -> 26, textures 73 -> 74, texturesCounted 71 -> 72, textureMB 427.5 -> 428.1, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 129 -> 133, vertexMB 43.2 -> 43.3; court-se desktop: triangles 829922 -> 830538, trianglesWhole 989170 -> 990406, textures 72 -> 73, texturesCounted 70 -> 71, textureMB 427.4 -> 428, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 129 -> 133, vertexMB 43.2 -> 43.3; court-west desktop: triangles 949170 -> 950442, calls 114 -> 118, trianglesWhole 989170 -> 990406, shadowTriangles 175423 -> 176059, shadowCalls 27 -> 29, textures 74 -> 75, texturesCounted 72 -> 73, textureMB 427.8 -> 428.4, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 130 -> 134, vertexMB 43.2 -> 43.3; dock desktop: triangles 54814 -> 54934, calls 51 -> 52, trianglesWhole 989170 -> 990406, programs 40 -> 41, textures 69 -> 70, texturesCounted 67 -> 68, textureMB 411.4 -> 412, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 111 -> 115, vertexMB 43.2 -> 43.3; hall-air desktop: triangles 471136 -> 472368, trianglesWhole 989170 -> 990406, shadowTriangles 81254 -> 81870, textures 74 -> 75, texturesCounted 72 -> 73, textureMB 427.8 -> 428.4, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 120 -> 124, vertexMB 43.2 -> 43.3; hall-arch desktop: triangles 173020 -> 174304, calls 68 -> 69, trianglesWhole 989170 -> 990406, shadowTriangles 44012 -> 44628, programs 42 -> 43, textures 69 -> 71, texturesCounted 67 -> 69, textureMB 411.6 -> 412.3, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 112 -> 116, vertexMB 43.2 -> 43.3; hall-corner desktop: triangles 187592 -> 188844, calls 69 -> 71, trianglesWhole 989170 -> 990406, shadowTriangles 59710 -> 60326, textures 70 -> 71, texturesCounted 68 -> 69, textureMB 411.7 -> 412.3, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 112 -> 116, vertexMB 43.2 -> 43.3; line-court desktop: triangles 470540 -> 471812, calls 92 -> 96, trianglesWhole 989170 -> 990406, shadowTriangles 76648 -> 77284, shadowCalls 15 -> 17, textures 74 -> 75, texturesCounted 72 -> 73, textureMB 427.8 -> 428.4, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 125 -> 129, vertexMB 43.2 -> 43.3; line-galleries desktop: triangles 460697 -> 461929, trianglesWhole 989170 -> 990406, shadowTriangles 78154 -> 78770, textures 73 -> 74, texturesCounted 71 -> 72, textureMB 427.7 -> 428.3, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 124 -> 128, vertexMB 43.2 -> 43.3; line-north desktop: triangles 171644 -> 172876, trianglesWhole 989170 -> 990406, shadowTriangles 44022 -> 44638, textures 70 -> 71, texturesCounted 68 -> 69, textureMB 411.7 -> 412.3, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 115 -> 119, vertexMB 43.2 -> 43.3; lobby desktop: triangles 506660 -> 507932, calls 90 -> 94, trianglesWhole 989170 -> 990406, shadowTriangles 115641 -> 116277, shadowCalls 20 -> 22, textures 73 -> 74, texturesCounted 71 -> 72, textureMB 427.5 -> 428.1, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 125 -> 129, vertexMB 43.2 -> 43.3; office desktop: triangles 87062 -> 87698, calls 62 -> 64, trianglesWhole 989170 -> 990406, programs 38 -> 39, textures 68 -> 70, texturesCounted 66 -> 68, textureMB 411.4 -> 412, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 112 -> 116, vertexMB 43.2 -> 43.3; paintings desktop: triangles 298578 -> 299830, calls 83 -> 85, trianglesWhole 989170 -> 990406, shadowTriangles 73846 -> 74462, textures 74 -> 75, texturesCounted 72 -> 73, textureMB 427.8 -> 428.4, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 118 -> 122, vertexMB 43.2 -> 43.3; plant desktop: triangles 65196 -> 66480, calls 63 -> 64, trianglesWhole 989170 -> 990406, shadowTriangles 30010 -> 30626, programs 44 -> 45, textures 68 -> 70, texturesCounted 66 -> 68, textureMB 411.4 -> 412, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 111 -> 115, vertexMB 43.2 -> 43.3; rest desktop: triangles 233654 -> 234290, calls 70 -> 72, trianglesWhole 989170 -> 990406, programs 43 -> 44, textures 69 -> 71, texturesCounted 67 -> 69, textureMB 411.4 -> 412.1, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 117 -> 121, vertexMB 43.2 -> 43.3; staff desktop: triangles 67902 -> 69186, calls 58 -> 59, trianglesWhole 989170 -> 990406, shadowTriangles 31864 -> 32480, programs 39 -> 40, textures 68 -> 70, texturesCounted 66 -> 68, textureMB 411.4 -> 412, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 111 -> 115, vertexMB 43.2 -> 43.3; start desktop: triangles 744136 -> 744752, trianglesWhole 989170 -> 990406, textures 72 -> 73, texturesCounted 70 -> 71, textureMB 427.4 -> 428, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 123 -> 127, vertexMB 43.2 -> 43.3; storage desktop: triangles 75992 -> 77224, trianglesWhole 989170 -> 990406, shadowTriangles 35548 -> 36164, textures 68 -> 69, texturesCounted 66 -> 67, textureMB 411.4 -> 412, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 111 -> 115, vertexMB 43.2 -> 43.3; workshop desktop: triangles 69152 -> 70384, trianglesWhole 989170 -> 990406, shadowTriangles 32354 -> 32970, textures 68 -> 69, texturesCounted 66 -> 67, textureMB 411.4 -> 412, texturesWhole 79 -> 81, textureWholeMB 436.2 -> 439.8, geometries 111 -> 115, vertexMB 43.2 -> 43.3; antiq quest: triangles 76816 -> 78048, trianglesWhole 304173 -> 305409, shadowTriangles 36146 -> 36762, textures 51 -> 52, texturesCounted 49 -> 50, textureMB 219.9 -> 220.5, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 110 -> 114, frameTriangles 117486 -> 119334; armour quest: triangles 225154 -> 226426, calls 78 -> 82, trianglesWhole 304173 -> 305409, shadowTriangles 108670 -> 109306, shadowCalls 19 -> 21, textures 57 -> 58, texturesCounted 55 -> 56, textureMB 236.3 -> 236.9, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 120 -> 124, frameTriangles 341638 -> 343546, frameCalls 137 -> 143; corridor quest: triangles 134736 -> 136020, calls 78 -> 79, trianglesWhole 304173 -> 305409, shadowTriangles 63616 -> 64232, textures 53 -> 55, texturesCounted 51 -> 53, textureMB 220.2 -> 220.8, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 110 -> 114, frameTriangles 205856 -> 207808, frameCalls 135 -> 137; court-arch quest: triangles 312774 -> 314006, trianglesWhole 304173 -> 305409, shadowTriangles 152071 -> 152687, textures 55 -> 56, texturesCounted 53 -> 54, textureMB 235.9 -> 236.6, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 120 -> 124, frameTriangles 473477 -> 475325; court-nw quest: triangles 328540 -> 329812, calls 85 -> 89, trianglesWhole 304173 -> 305409, shadowTriangles 155931 -> 156567, shadowCalls 24 -> 26, textures 56 -> 57, texturesCounted 54 -> 55, textureMB 236 -> 236.6, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 120 -> 124, frameTriangles 501149 -> 503057, frameCalls 146 -> 152; court-se quest: triangles 311404 -> 312020, trianglesWhole 304173 -> 305409, textures 55 -> 56, texturesCounted 53 -> 54, textureMB 235.9 -> 236.6, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 120 -> 124, frameTriangles 476017 -> 477249; court-west quest: triangles 367652 -> 368924, calls 98 -> 102, trianglesWhole 304173 -> 305409, shadowTriangles 175423 -> 176059, shadowCalls 27 -> 29, textures 57 -> 58, texturesCounted 55 -> 56, textureMB 236.3 -> 236.9, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 120 -> 124, frameTriangles 559881 -> 561789, frameCalls 169 -> 175; dock quest: triangles 54798 -> 54918, calls 35 -> 36, trianglesWhole 304173 -> 305409, programs 36 -> 37, textures 52 -> 53, texturesCounted 50 -> 51, textureMB 219.9 -> 220.5, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 110 -> 114, frameTriangles 84346 -> 84586, frameCalls 60 -> 62; hall-air quest: triangles 204120 -> 205352, trianglesWhole 304173 -> 305409, shadowTriangles 81254 -> 81870, textures 57 -> 58, texturesCounted 55 -> 56, textureMB 236.3 -> 236.9, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 115 -> 119, frameTriangles 326986 -> 328834; hall-arch quest: triangles 110004 -> 111288, calls 52 -> 53, trianglesWhole 304173 -> 305409, shadowTriangles 44012 -> 44628, programs 38 -> 39, textures 52 -> 54, texturesCounted 50 -> 52, textureMB 220.2 -> 220.8, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 110 -> 114, frameTriangles 175996 -> 177948, frameCalls 91 -> 93; hall-corner quest: triangles 124576 -> 125828, calls 53 -> 55, trianglesWhole 304173 -> 305409, shadowTriangles 59710 -> 60326, textures 53 -> 54, texturesCounted 51 -> 52, textureMB 220.2 -> 220.8, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 110 -> 114, frameTriangles 189442 -> 191330, frameCalls 92 -> 96; line-court quest: triangles 203524 -> 204796, calls 76 -> 80, trianglesWhole 304173 -> 305409, shadowTriangles 76648 -> 77284, shadowCalls 15 -> 17, textures 57 -> 58, texturesCounted 55 -> 56, textureMB 236.3 -> 236.9, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 120 -> 124, frameTriangles 330400 -> 332308, frameCalls 137 -> 143; line-galleries quest: triangles 193679 -> 194911, trianglesWhole 304173 -> 305409, shadowTriangles 78154 -> 78770, textures 56 -> 57, texturesCounted 54 -> 55, textureMB 236.2 -> 236.8, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 119 -> 123, frameTriangles 309204 -> 311052; line-north quest: triangles 108628 -> 109860, trianglesWhole 304173 -> 305409, shadowTriangles 44022 -> 44638, textures 53 -> 54, texturesCounted 51 -> 52, textureMB 220.2 -> 220.8, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 113 -> 117, frameTriangles 173234 -> 175082; lobby quest: triangles 234642 -> 235914, calls 74 -> 78, trianglesWhole 304173 -> 305409, shadowTriangles 115641 -> 116277, shadowCalls 20 -> 22, textures 56 -> 57, texturesCounted 54 -> 55, textureMB 236 -> 236.6, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 120 -> 124, frameTriangles 353643 -> 355551, frameCalls 128 -> 134; office quest: triangles 87046 -> 87682, calls 46 -> 48, trianglesWhole 304173 -> 305409, programs 34 -> 35, textures 51 -> 53, texturesCounted 49 -> 51, textureMB 219.9 -> 220.6, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 111 -> 115, frameTriangles 129016 -> 130288, frameCalls 83 -> 87; paintings quest: triangles 167562 -> 168814, calls 67 -> 69, trianglesWhole 304173 -> 305409, shadowTriangles 73846 -> 74462, textures 57 -> 58, texturesCounted 55 -> 56, textureMB 236.3 -> 236.9, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 115 -> 119, frameTriangles 261278 -> 263166, frameCalls 120 -> 124; plant quest: triangles 65180 -> 66464, calls 47 -> 48, trianglesWhole 304173 -> 305409, shadowTriangles 30010 -> 30626, programs 40 -> 41, textures 51 -> 53, texturesCounted 49 -> 51, textureMB 219.9 -> 220.5, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 110 -> 114, frameTriangles 100350 -> 102302, frameCalls 81 -> 83; rest quest: triangles 97638 -> 98274, calls 54 -> 56, trianglesWhole 304173 -> 305409, programs 39 -> 40, textures 52 -> 54, texturesCounted 50 -> 52, textureMB 219.9 -> 220.6, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 114 -> 118, frameTriangles 170966 -> 172238, frameCalls 99 -> 103; staff quest: triangles 67886 -> 69170, calls 42 -> 43, trianglesWhole 304173 -> 305409, shadowTriangles 31864 -> 32480, programs 35 -> 36, textures 51 -> 53, texturesCounted 49 -> 51, textureMB 219.9 -> 220.5, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 110 -> 114, frameTriangles 103908 -> 105860, frameCalls 72 -> 74; start quest: triangles 268118 -> 268734, trianglesWhole 304173 -> 305409, textures 55 -> 56, texturesCounted 53 -> 54, textureMB 235.9 -> 236.6, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 115 -> 119, frameTriangles 406729 -> 407961; storage quest: triangles 75976 -> 77208, trianglesWhole 304173 -> 305409, shadowTriangles 35548 -> 36164, textures 51 -> 52, texturesCounted 49 -> 50, textureMB 219.9 -> 220.5, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 110 -> 114, frameTriangles 116404 -> 118252; workshop quest: triangles 69136 -> 70368, trianglesWhole 304173 -> 305409, shadowTriangles 32354 -> 32970, textures 51 -> 52, texturesCounted 49 -> 50, textureMB 219.9 -> 220.5, texturesWhole 61 -> 63, textureWholeMB 244.7 -> 248.3, geometries 110 -> 114, frameTriangles 105918 -> 107766.
  `hall-arch`, Quest setting: calls 52 -> 53, of them shadow 13 -> 13, the frame of two eyes 91 -> 93 calls (budget 200) and 175,996 -> 177,948 triangles, triangles of one eye 110,004 -> 111,288, programs 38 -> 39, textures 52 -> 54: "under".
  `hall-corner`, Quest setting: calls 53 -> 55, of them shadow 14 -> 14, the frame of two eyes 92 -> 96 calls (budget 200) and 189,442 -> 191,330 triangles, triangles of one eye 124,576 -> 125,828, programs 38 -> 38, textures 53 -> 54: "under".
  `hall-air`, Quest setting: calls 72 -> 72, of them shadow 17 -> 17, the frame of two eyes 127 -> 127 calls (budget 200) and 326,986 -> 328,834 triangles, triangles of one eye 204,120 -> 205,352, programs 44 -> 44, textures 57 -> 58: "under".
  `hall-arch`, desktop: calls 68 -> 69, of them shadow 13 -> 13, triangles of one eye 173,020 -> 174,304, programs 42 -> 43, textures 69 -> 71: "under".
  `hall-corner`, desktop: calls 69 -> 71, of them shadow 14 -> 14, triangles of one eye 187,592 -> 188,844, programs 42 -> 42, textures 70 -> 71: "under".
  `hall-air`, desktop: calls 88 -> 88, of them shadow 17 -> 17, triangles of one eye 471,136 -> 472,368, programs 48 -> 48, textures 74 -> 75: "under".
  The highest frame of two eyes on the Quest setting in these rows: 175 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 600 s, ended 1:03:42 AM MT. In brackets the run on 9349c3a. Quest setting: programs at ready and at dawn 341 and 341 (341 and 341), geometries at ready and at dawn 172 and 172 (171 and 171), textures 61 (60), the same pictures with and without the loading step: yes, its two pictures NOT the hashes of 9349c3a (['aaaf4e55540bfee5', 'a6e7a2b664ce9a9d'] against ['5f83ec2b6291c80e', '15599ae5862c2bb4']), errors 0, the loading step 52,998 ms (53,098), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". desktop: programs at ready and at dawn 198 and 198 (198 and 198), geometries at ready and at dawn 182 and 182 (181 and 181), textures 78 (77), the same pictures with and without the loading step: yes, its two pictures NOT the hashes of 9349c3a (['6f139aca7d6f74ce', 'aac1ed81d78b5e76'] against ['6ec9141b11daf390', '6210dd1c48158bac']), errors 0, the loading step 33,865 ms (33,349), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". The tool's own word on its two rows: Quest setting ok, desktop ok.
- `npm run feed`: last line "FEED PASS", exit 0, 890 s, ended 1:18:32 AM MT; its 10 check lines: 10 `"ok": true`, 0 false. The cameras, mean and share over 16 of 255: 1 Lobby 73.8 and 99.4 (NOT the same picture: 73.7 and 99.4); 2 Great Hall 34.2 and 88.6 (NOT the same picture: 33.9 and 88.6); 3 Armour hall 80.7 and 96.5 (NOT the same picture: 80.6 and 96.5); 4 Sculpture court 48.2 and 95.2 (NOT the same picture: 48.1 and 95.1); 5 Antiquities 44.3 and 91.9 (NOT the same picture: 44.2 and 91.9); 6 Paintings 55.8 and 94.8 (NOT the same picture: 55.7 and 94.8); 7 Service corridor 45.4 and 95.5 (NOT the same picture: 45.4 and 95.4); 8 Storage 79.4 and 99.9 (NOT the same picture: 79.4 and 99.9); 9 Loading dock 72.9 and 99.4 (NOT the same picture: 72.8 and 99.4). NOT ALL THE SAME PICTURES AS ON 9349c3a.
  The nine pictures set pixel on pixel against the run on 9349c3a (luminance, a sum of my own): camera 1: 9629 differ, 30 by more than 2, the most 3.8; camera 2: 33951 differ, 1976 by more than 2, the most 121.3; camera 3: 10430 differ, 111 by more than 2, the most 88.1; camera 4: 12725 differ, 138 by more than 2, the most 3.6; camera 5: 12076 differ, 107 by more than 2, the most 3.7; camera 6: 9501 differ, 23 by more than 2, the most 8.1; camera 7: 9933 differ, 65 by more than 2, the most 3.4; camera 8: 5757 differ, 6 by more than 2, the most 2.6; camera 9: 5269 differ, 6 by more than 2, the most 2.6.
  Camera 2 (the Great Hall, 320 by 178): mean luminance 33.85 -> 34.19 (a rise). Of its 1,975 pixels that differ by more than 2, 1,494 rise and 481 fall; the 677 that differ by more than 10 (599 rise, 78 fall) lie as thin strokes along the edges of the piers and along the edge of the dais (MEASURED and looked at, the two pictures side by side and their difference times 8): the shafts 2 cm narrower, as from the measure point (section 5). No lamp is in this. Cameras 1 and 3 to 9 hold nothing of the hall's change: what differs there came with `build` (UNKNOWN which commit; not looked for).

## 12. Bytes and builds (all MEASURED; Blender 4.5.3 LTS, `--bake 512 --bake-samples 64`)
| file | before (`build` 7c2a331 = 9349c3a) | after (this commit) |
|---|---|---|
| `public/rooms/hall.glb` | 707,292 bytes, sha256 b0f9fdc51628d258 | 760,272 bytes, 710da4100d73851a |
| `public/rooms/hall_light.exr` | 967,533 bytes, bb158aa1ad40ed17 | 967,037 bytes, 45e594b937446f2c |
| `public/rooms/hall_air.exr` | 169,706 bytes, 3b6346db208f1b99 | 169,363 bytes, 35060f3bcf253c15 |

- This commit's hall: built twice, 12:02 to 12:07 AM MT, with room.py blob 06fe7808 (130.8 s and 131.0 s): THE SAME
  BYTES, all three files, both times (R220). The files of the commit are the first build's.
- The builder's inputs are the same on the tip (section 1); not built again there.

## 13. Open under my name, and what I do next
- OPEN, the hall, for the quality rounds: (1) the head of the piers is hardly seen at 11.4 m; (2) the shaft's cut corner
  reads as a pale strip under the flashlight, not as a moulding; (3) the plinth, steps and head share the block's patch
  of the light sheet (section 8); (4) the grain of the five blocks moved (section 3) until rooms-c-30; (5) H15-6m FAIL
  (recorded, mail 262 (f)); (6) H15-3m thin (13 squares, the bar 12; mail 307, way 1: watched); (7) H15-listener-6m
  thin (14 desktop, 16 Quest setting); (8) the fine speckle of section 5, cause UNKNOWN; (9) the opening of the trunk
  does not read as an opening below 1.75 m (rooms-c-27, after R169).
- NEXT, without waiting: the hall's rows on the tip (the "before" of rooms-c-30); rooms-c-30 (the four cases and the
  jar table; H15-3m before and after on both settings; if it fails: a high line and way 3 of mail 307); rooms-c-31 (the
  confessional and the drinks table); the corridor rows of mail 315, point 4; then J8 (mail 328).
