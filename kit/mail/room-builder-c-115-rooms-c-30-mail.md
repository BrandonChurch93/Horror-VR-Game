# rooms-c-30: the Great Hall, the four specimen cases and the jar table shaped (room builder C to the lead), 3:33 AM MT, Dec 15

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Great Hall is rough
(at most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine.

SIX THINGS FIRST:
- ONE PICTURE OF THE HALL IS BRIGHTER, AND I SAY IT FIRST: CAMERA 2 OF THE TABLET'S FEED (the check `feed`), mean 34.2
  -> 34.7 of 255, share over 16 of 255 88.6 -> 89.3 (before and after on the same game, MEASURED, section 11). It is
  the camera's own gain (STATED by `src/game/tablet.js`: a picture under `stage.feed.level` is shown brighter until its
  mean reaches it). MEASURED: the picture away from the bars is 1.020 times what it was, a factor. My reading, the
  picture before the gain not measured: the dark bars lower its mean a little and the gain lifts the rest. THE LIGHT OF THE ROOM IS NOT RAISED (next point). `feed` passes, 10 of 10 lines. If the tablet's picture
  of the hall is not to grow brighter for it, that is a word of yours or of the game's owner; nothing of mine cures it
  without tuning, and I tune nothing.
- THE MEASURE POINT OF THE HALL, FLASHLIGHT OFF, DOES NOT RISE. IT FALLS A LITTLE: mean 18.26 -> 18.22 (desktop), 15.50 ->
  15.45 (Quest setting). I say it because of your word of 1:25 AM MT. The fall is the dark bars of the cases
  (section 5, picture 4). No lamp, no level, no texture, no grade was touched.
- NO STOP LINE OF MAIL 260 (as amended by 319, 322, 330) IS REACHED. No row goes from PASS to FAIL; the one FAIL row
  (H15-6m, recorded) is unchanged; no PASS row falls by a quarter. H15-3m (mail 307) IS UNCHANGED ON BOTH SETTINGS: PASS
  13 by 22.4 (desktop) and PASS 13 by 26.1 (Quest setting), before and after. It is not failing, so way 3 is not taken
  and the trolley N21 is not shaped. The largest fall: H16, Statue 3 m, 510 -> 490 squares (desktop), 427 -> 409 (Quest
  setting); PASS, far over the bar; why, MEASURED, in section 4.
- WHAT RAN WHERE: the rows of sections 4 to 6 ran on b35ee12 (the tip of rooms-c-29), before with its files, after with
  this bundle's files in the same tree. THE SIX CHECKS RAN ON ecf1fda = `build` 60e947a + the hall's one commit. IN THEIR
  FIRST RUN `measure` AND `--start` WERE ENDED FROM OUTSIDE (exit 143; what sent the signal: UNKNOWN); both ran a second
  time on the same tree, exit 0 (section 11). THE TIP IS a08e7c3 = ecf1fda MERGED WITH `build` c55ea50 (chain188). On
  the tip the first three checks ran again (the five hashes, SMOKE PASS, the gate failing on "branch" only); the last
  three did not run again on it, and the rows were not run again on ecf1fda or on the tip (section 2).
- THE PROMISED LINE ON rooms-c-29: its rows run again on its tip b35ee12 equal the "after" column of its mail within 1
  square and 0.02 in 100 (section 4, last point). The open item "the grain of five blocks moved" of rooms-c-29 is CLOSED:
  the grain lies again where the builder had it (section 3).
- WHAT IS SEEN, PLAINLY: the cases read as cases now (bars and glass). THE JAR TABLE IS HARDLY TOLD FROM THE BLOCK IT
  WAS: it reads as a closed chest, its legs a thin line, its top slab hardly seen (picture 3). It is closed as ruled.

## 1. What is sent
- THE BUNDLE: `rooms-c-30.bundle`, 1,153,315 bytes, sha256 beginning 7758b0ff87da56ca, cut as `origin/build..team/rooms-c` with `build` at c55ea50; it holds two commits (ecf1fda and the merge a08e7c3) and needs c55ea50; its head is `refs/heads/team/rooms-c` at a08e7c3; `git bundle verify` says it is okay (MEASURED).
- TWO COMMITS: (1) ecf1fda "Great Hall, rough: the four specimen cases get a framed base and bars round the glass, the
  jar table a top slab and four legs (closed)", on `build` 60e947a (a fast-forward merge of `build` before the commit:
  my tip b35ee12 was in 60e947a's history). It changes THE HALL'S FIVE FILES and no other
  (`git diff --name-only 60e947a ecf1fda`, MEASURED): `pipeline/blender/rooms/hall.py`, `data/rooms/hall.json`,
  `public/rooms/hall.glb`, `hall_light.exr`, `hall_air.exr`. (2) THE TIP a08e7c3 "Merge origin/build (c55ea50) into
  team/rooms-c before rooms-c-30": a true merge (parents ecf1fda and c55ea50), no conflict, nothing of mine in it.
  AGAINST `build` c55ea50 THE TIP DIFFERS IN THE HALL'S FIVE FILES AND NO OTHER (`git diff --name-only origin/build
  HEAD`, MEASURED). The trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` stands once in each of the two
  (MEASURED, `grep -c`).
- `rooms-c-30-mail.md` (this text) and four pictures (JPG, quality 88, 1600 wide, before and after side by side), section 10.
- BUILT WITH `pipeline/blender/room.py` BLOB 06fe7808 (R192), twice, THE SAME BYTES both times (R220), 1:49 to 1:54 AM MT
  (132.2 s and 128.1 s). `build` 60e947a holds the same blob 06fe7808, and none of the builder's inputs for the hall
  differs between b35ee12 and 60e947a (`pipeline/blender/room.py`, `data/map.json`, `data/materials.json`,
  `config/showcase.json`: `git diff --quiet`, MEASURED); the same holds between ecf1fda and the tip a08e7c3, whose
  `room.py` is blob 06fe7808 too. So the hall was not built a third time.
- `look.bake.level` is 3.0 and was not touched. NO LAMP IS ADDED, MOVED OR TAKEN AWAY (`hall.py` has no `LAMPS`, before
  and after); no lamp's strength, no texture, no grade, no stand-in was changed. The light sheet is 512. NO NEW PART, NO
  NEW MATERIAL, NO DRAW CALL MORE (sections 3 and 7). The measure point is where it was. No post and no rope is moved;
  the scanned skeleton, the specimens in the cases, the dioramas, the globe, the keeper's door, the balcony, the piers,
  the dais and the trunk: not touched. Nothing of the game (N20, N21, the switch, C2) is shaped. The `held` guard stays
  and every new face goes through it.
- The two commits show the name "Brandon Church" with the address of the brief, as my earlier commits do: the sandbox sets
  the author's and the committer's name to that, over the `-c user.name` of the brief (MEASURED).

## 2. Tree
- MEASURED: my fetch of 2:22 AM MT found `build` at 60e947a (chain186; it holds rooms-c-29). My tip b35ee12 was an
  ancestor of it; I merged it as a fast-forward (merge, never a rebase) and committed the hall on it: ecf1fda = `build`
  60e947a + one commit. THE SIX CHECKS RAN ON ecf1fda (section 11), 2:23 to 3:09 AM MT.
- Your mail of 2:34 AM MT named `build` ec7db9e (chain187). MEASURED: my fetch of 3:11 AM MT found `build` at c55ea50
  (chain188: check-110, play-60, night-42, rec178; it holds ec7db9e). I merged c55ea50 into my branch (merge, never a
  rebase): the tip a08e7c3. Between 60e947a and c55ea50 `build` changed no file under `src/`, `config/` or of the hall,
  not `tools/feed.mjs`, not `data/map.json`, `data/light.json`, `data/statues.json` (`git diff --quiet`, MEASURED); it
  changed `data/props.json`, `data/rooms.json` (the fold of the Armour hall and the Security office), Antiquities and
  the Restrooms (their `.py`, `.json` and built files), three files under `public/props/`, `tools/play-eye.py`,
  `package.json`, `pipeline/blender/rooms/README.md`, `out/play.json`, `out/hides-held.*`, and files under `kit/` and
  `deliver/`. ON THE TIP a08e7c3 THE FIRST THREE CHECKS RAN AGAIN, the tree clean, 3:11 to 3:14 AM MT (section 11). The
  last three were not run again on the tip: they ran once this bundle (on ecf1fda), as ruled on Dec 13.
- MEASURED: I fetched again at 3:33 AM MT, right before cutting the bundle: `build` is still c55ea50 and is an ancestor of the tip a08e7c3 (`git merge-base --is-ancestor`).
- WHAT RAN WHERE. The rows of the hides, the views, the stand-ins and the stills (sections 4 to 6) ran on b35ee12, 1:21
  to 2:22 AM MT, before the merge: "before" with the hall's files of b35ee12 (the tree clean), "after" with this
  bundle's files (the same bytes as the commit's) in the same tree. Between b35ee12 and 60e947a `build` changed 26 files
  (`git diff --name-only`, MEASURED): `src/world/copies.js`, `tools/play-buttons.mjs`, `tools/play-eye.py`,
  `pipeline/blender/loose.py`, `data/props.json`, `data/rooms.json` (the fold of Storage, the Workshop and the Service
  corridor), the Armour hall and the Security office (their `.py`, `.json` and three built files each), seven files
  under `public/props/`, `ASSETS.md`, `out/play.json`, `out/measure-start.json`. No file of the hall. Whether the hall's
  rows read the same on ecf1fda or on the tip a08e7c3: UNKNOWN, not run. The hand-play checker measures H15 on `build` (R344).
- The measure rows at the hall's three points are given on the game of ecf1fda for both, before and after (section 7).
- `data/rooms.json` on 60e947a and on c55ea50 does not yet hold the hall's record of rooms-c-28k, -29 or -30 (R345 is
  with the Play settings builder; MEASURED on c55ea50: a fold there changes the records of the hall, of Antiquities and
  of the Restrooms). For the last three checks I folded it in my clone only (not committed).

## 3. The change (commit ecf1fda; `hall.py` blob c00f6f28, 113 lines added, 11 taken out)
- THE FOUR CASES (the map's `case_h0` to `case_h3`, each 3.0 by 0.8 m, 1.0 m high). They were the builder's plain
  blocks: a wooden block 0.4 m high and a glass box on it. Now `hall.py` shapes them, inside the map's outline and
  height: a wooden base 0.4 m high with corner posts 5 cm wide, a foot band 6 cm high and a top rail 4 cm high on the
  outline, and between them a field sunk 2 cm; on the base bars 3 cm square up the four corners and a rail of 3 cm
  round the top. The glass stands 1.5 cm inside the outline, in the middle of the bars' depth, its top pane 1.5 cm
  under the top (the builder's glass stood 2 cm inside, its top at the full height). 105 quads of wood a case where
  the block had 5.
- THE JAR TABLE (the map's `jar_table`, 1.6 by 0.8 m, 0.9 m high): a top slab 5 cm thick and four legs 6 cm square on
  the outline; between the legs the body is CLOSED, 2.5 cm inside, down to the floor (mail 200 (d)). No panel lines,
  no drawer. 45 quads where the block had 5.
- NO NEW PART, MATERIAL OR MESH. The room's file holds five meshes before and after. Triangles (MEASURED on the two
  files): `hall_wood` 3,504 -> 4,384 (+880 = four cases by 200 + the jar table 80); `hall_plaster` 5,194, `hall_case`
  46, `hall_floor` 42, `hall_sky` 2: the same. Quads by the builder's own line: wood 1,752 -> 2,192; plaster 2,597,
  case 23, floor 21, sky 1 the same.
- EVERYTHING ELSE IN THE FILE IS WHERE IT WAS (MEASURED, `out/work/hall30/same30.py` on the file of b35ee12 and the new
  one): outside the four cases and the jar table every triangle of all five meshes has the same place, the same
  normal, the same place on its texture and the same place on the light sheet. No exception this time.
- THE GRAIN OF THE FIVE PIECES (the open item of rooms-c-29, section 3 there): each piece now asks for the number on
  the scan that the builder gave its plain block before rooms-c-29. MEASURED (`out/work/hall30/grain30.py`, the 60
  outer corners of the five pieces): against the file of 9349c3a (before rooms-c-29) the place on the texture differs
  by 0.0; against the file of b35ee12 by up to 1.909. So the grain is back where it lay. CLOSED.
- THE LIGHT SHEET'S PATCHES: each piece joins the five patches the plain block had (west, east, top, north, south), of
  the same sizes, in the same order. That is why every other patch keeps its place. The cost is in section 8.
- SIGHT (MEASURED, `out/work/hall/lines.py`, your measure of Dec 13: seeded straight lines below 1.75 m from the
  outline; a line passes when it meets no triangle; the bar: none more than 3 cm inside the outline):
  - `jar_table`: 0 of 17,258 lines pass, before and after. CLOSED, as ruled.
  - `case_h0`: before 167 of 16,649 lines passed (the deepest 19.9 mm inside; none over the bar); after 0 pass.
    `case_h1`, `case_h2`, `case_h3` after: 0 pass each.
  The glass counts as a face in this measure, as it did before. The game's sight grid (`data/sight.u8`) is not mine and
  was not read again for these pieces.
- `data/rooms/hall.json`: the bytes and hashes of the three files; `own` gets `"cases": "rough"` and
  `"jar_table": "rough"`; `own_furniture` gets `case_h0` to `case_h3` and `jar_table`. No other key differs (MEASURED,
  key by key).

## 4. H15 and H16 before and after (mails 200, 260, 262 (d), 307)
All MEASURED on b35ee12, one run each (before 1:21 to 1:50 AM MT, after 1:57 to 2:22 AM MT). For the spread from run to
run see the last point: the same files measured twice.
- THE VIEW AS LEFT (`hides`; share over 16 of 255, in 100; the bar is 5): last line "PLAY PASS: 3 pass, 0 fail" before
  and after, on both settings.

| row | desktop before -> after | Quest setting before -> after |
|---|---|---|
| H15, as left | 14.84 -> 14.68 | 12.02 -> 11.84 |
| H15, turned round | 0.01 -> 0.01 | 0.79 -> 0.77 |
| H16, as left | 27.13 -> 26.97 | 26.76 -> 26.46 |
| H16, turned round | 0.01 -> 0.01 | 0.01 -> 0.01 |

  ALL FOUR "as left" ROWS FALL A LITTLE (the largest 0.30 in 100; all stand over twice the bar). Where, in H15's picture
  (MEASURED, pixel on pixel, desktop): 1,351 of 518,400 pixels differ by more than 2, of them 1,344 darker and 7
  brighter, all in one box 332 by 87 pixels; in the map of the difference they are the corner bars and the top rail of
  two cases. Its mean 8.815 -> 8.743. H16's picture: 1,987 pixels by more than 2 (1,924 darker), mean 11.708 -> 11.647.
- WHAT IS MADE OUT FROM INSIDE (`hidesee`; squares of 4 pixels differing by more than 12, by their mean difference; made
  out is 12 squares or more by 16 or more): last line "PLAY FAIL: 10 pass, 1 fail" before and after, on both settings;
  the one FAIL is `hidesee/H15-6m`, the same row, the same numbers (recorded, mail 262 (f)).

| row | desktop before -> after | Quest setting before -> after |
|---|---|---|
| H15, Statue 3 m | PASS 13 by 22.4 -> PASS 13 by 22.4 | PASS 13 by 26.1 -> PASS 13 by 26.1 |
| H15, Statue 6 m | FAIL 4 by 19 -> FAIL 4 by 19 | FAIL 4 by 22 -> FAIL 4 by 22 |
| H15, Lamplighter 3 m | 138 by 37.2 -> 138 by 37.2 | 164 by 32.9 -> 164 by 33 |
| H15, Lamplighter 6 m | 27 by 35.9 -> 27 by 35.9 | 34 by 30.1 -> 34 by 30.2 |
| H15, Listener 3 m | 146 by 33.2 -> 146 by 33.2 | 171 by 32.9 -> 171 by 32.9 |
| H15, Listener 6 m | 14 by 37.7 -> 14 by 37.7 | 16 by 37.5 -> 16 by 37.5 |
| H16, Statue 3 m | 510 by 19.3 -> 490 by 19.3 | 427 by 17.1 -> 409 by 17.1 |
| H16, Statue 6 m | 311 by 22.9 -> 311 by 22.9 | 233 by 23.5 -> 231 by 23.6 |
| H16, Lamplighter 3 m | 102 by 40 -> 106 by 39.2 | 145 by 32.1 -> 147 by 32 |
| H16, Listener 3 m | 147 by 35 -> 147 by 35.1 | 180 by 33.5 -> 180 by 33.6 |

- BY THE LINES OF MAIL 260, 319, 322, 330: (a) no row goes from PASS to FAIL; (b) the FAIL row is not worse; (c) no PASS
  row falls by more than a quarter. Rows under 24 squares before the change: H15-3m (13; unchanged), H15-listener-6m
  (14 desktop, 16 Quest setting; unchanged). The falls, each beside its before: H16-3m 510 -> 490 (desktop) and 427 ->
  409 (Quest setting); H16-6m Quest setting 233 -> 231. H16 at 6 m on the desktop is the same (311). NO STOP.
- WHY H16-3m LOSES SQUARES (MEASURED, a sum of my own on the checker's two pictures, with and without the figure; it
  gives the checker's 510 and 427 before, and 492 and 411 after, 2 squares more than the checker's 490 and 409; why the
  2: UNKNOWN): on the desktop 18 squares are lost and none won. In the lost squares the figure reads 5.4 before and
  after; what stands behind it falls from 19.9 to 15.2. They lie in two short level rows and one short upright at
  the figure's legs. Seen in the picture: a case stands behind the legs of the Statue in that view, and its dark rail
  and corner bar now lie behind the dark figure where the paler glass and floor showed before. Quest setting: 18 lost, 2 won; behind the figure 18.6 -> 14.7.
- H15-3m (mail 307): 13 by 22.4 (desktop) and 13 by 26.1 (Quest setting) before and after. NOT FAILING. It stays thin
  (the bar is 12 squares).
- THE SAME FILES MEASURED TWICE (the promised line on rooms-c-29; MEASURED): the "after" run of rooms-c-29 on 9349c3a
  (12:10 to 12:35 AM MT) against the "before" run here on b35ee12 (the same hall files; the game of 7c2a331). `hides`:
  the same but Quest setting H15 12.01 -> 12.02 and H16 26.74 -> 26.76. `hidesee`: the same but H16-6m 312 -> 311
  (desktop); Quest setting H15-lamplighter-3m 164 by 33 -> 164 by 32.9, H15-listener-6m 16 by 37.6 -> 16 by 37.5,
  H16-3m 426 -> 427, H16-6m 234 -> 233. The stills of the measure point: the four means the same to 0.01, calls and triangles
  the same. The stand-ins: every mean difference the same to 0.01. So from run to run and game to game these rows
  moved by at most 1 square and 0.02 in 100; the falls of H16-3m above (20 and 18 squares) and of the "as left" rows (0.16 to 0.30) are more than that.

## 5. The room stays dark? The measure point, flashlight off (mail 262 (d)); picture 4
- THE STILLS (the measure point 17.8, 1.62, 13.8 looking at 43, 2, 30; 1600 by 900; MEASURED on b35ee12):

| the whole game from the measure point | before | after |
|---|---|---|
| Quest setting, flashlight off: mean / share over 16 / calls / triangles | 15.50 / 30.74 / 96 / 255,217 | 15.45 / 30.58 / 96 / 256,977 |
| Quest setting, flashlight on | 20.89 / 41.45 / 107 / 308,093 | 20.83 / 41.31 / 107 / 310,733 |
| desktop, flashlight off | 18.26 / 36.99 / 112 / 318,233 | 18.22 / 36.96 / 112 / 319,993 |
| desktop, flashlight on | 26.30 / 46.66 / 123 / 371,109 | 26.26 / 46.64 / 123 / 373,749 |

  Calls the same in all four; triangles +1,760 with the flashlight off and +2,640 with it on (880 by 2 and by 3: the
  new faces are drawn again in the shadow passes; my reading). The darkest 5 in 100: 5.22 -> 5.22 (Quest setting),
  2.86 -> 2.86 (desktop).
- IT IS A LITTLE DARKER, NOT BRIGHTER: -0.04 of 255 on the desktop, -0.05 on the Quest setting, flashlight off. WHERE
  (MEASURED, pixel on pixel, flashlight off; 1,440,000 pixels):
  - desktop: no pixel rises by more than 10; 407 rise by 2 to 10 (+0.001); 1,875 fall by 2 to 10 (-0.006); 1,216 fall
    by more than 10 (-0.024); the 1,436,502 within 2 carry -0.013. Quest setting: 46 rise by 2 to 10; 1,211 fall by 2
    to 10 (-0.005); 1,484 fall by more than 10 (-0.028); the rest within 2 carry -0.017.
  - All pixels that differ by more than 2 lie in one box (columns 798 to 1,303, rows 480 to 647 on the desktop). The
    left 600 columns (the near wall, dark): no pixel differs by more than 2.
  - What the darker pixels are, seen in the map of the difference: the corner bars and the top rail of the two cases
    in view, dark lines before the lit floor and the lit dais, and a dark line at the foot of the near case.
- THE STAND-INS at (22.2, 17.05) seen from the measure point (`tools/standcheck.mjs`), mean difference of the figure
  against what is behind it, before -> after: Statue 37.36 -> 36.33 (desktop), 24.03 -> 22.88 (Quest setting);
  Lamplighter 17.17 -> 16.39, 18.73 -> 18.31; Listener 20.61 -> 20.57, 25.76 -> 25.77. THE STATUE AND THE LAMPLIGHTER
  STAND OUT A LITTLE LESS THERE (the largest fall 1.15 of 24.03, about one twentieth): what is behind them is darker
  (Statue: behind it 51.68 -> 50.61, the figure 14.32 -> 14.28); `case_h0` with its bars stands behind that place as
  seen from the point. Pixels of the figure: Statue 5,403 -> 5,413 and 4,978 -> 4,978; Lamplighter 2,311 -> 2,310 and
  2,290 -> 2,290; Listener 2,486 -> 2,485 and 2,263 -> 2,262. None lost. This is no row of the checker; I give it
  because it is a fall of a creature against its ground.

## 6. What is seen (pictures of section 10; 1600 by 900, before and after)
- THE CASES: read as cases now: dark bars up the four corners and round the top, the glass between them, the wooden
  base under it. The base's frame (posts, foot band, top rail, sunk field) is faint: under the flashlight it shows as
  thin lines near the edges, in the dark not at all. The bars are dark, nearly black against the moonlit floor, with
  the flashlight off and on: they take the light of the base's top edge on the sheet (section 8), and wood in this
  hall is dark. The bars throw thin shadow lines on the floor in the moonlight. The specimens stand where they stood.
  The glass is the game's glass as before; with the flashlight on, the near end of a case glares white, before and
  after (the flashlight on a near face; not mine to tune).
- THE JAR TABLE: HARDLY TOLD FROM THE BLOCK. With the flashlight a thin darker line shows up each corner (the legs)
  and a thin line under the top (the slab); the body between reads as one closed face, as a chest does. In the dark
  it is a dark box, before and after. No jar stands on it in my stills (the game's N20 is not drawn in a still of
  this kind; why: UNKNOWN, not looked up).
- No pixel at 0, 0, 0 in any of the 20 stills, before or after (MEASURED). No new seam or blotch that I can see on the
  floor round the pieces.
- THE STILLS, mean / share over 16, desktop; Quest setting, before -> after, pixels differing by more than 2 (MEASURED):

| still | before | after | pixels differing by more than 2 |
|---|---|---|---|
| case_h0 from 1.9 m, flashlight on | 45.67 / 95.88; 40.03 / 81.85 | 44.55 / 95.15; 39.00 / 80.40 | 118,336; 143,583 |
| case_h0 from 1.9 m, off | 36.23 / 91.99; 33.88 / 74.68 | 35.30 / 90.69; 32.98 / 72.99 | 75,729; 88,878 |
| case_h0, 1.4 m off its corner, on | 47.30 / 95.33; 41.92 / 86.76 | 46.11 / 95.11; 40.79 / 86.03 | 100,414; 116,392 |
| case_h0, 0.9 m off its corner, on | 46.46 / 94.88; 44.13 / 82.27 | 44.03 / 93.97; 41.84 / 80.60 | 184,705; 203,933 |
| jar table from 2.0 m, on | 21.26 / 42.63; 22.31 / 56.36 | 21.33 / 42.56; 22.36 / 56.31 | 64,832; 70,605 |
| jar table from 2.0 m, off | 12.06 / 23.75; 15.05 / 42.43 | 12.05 / 23.69; 15.04 / 42.37 | 1,582; 1,565 |
| jar table, 1.1 m off its corner, on | 20.04 / 40.20; 21.82 / 52.77 | 20.18 / 40.32; 21.95 / 52.98 | 55,516; 60,442 |
| jar table, 1.1 m off its corner, off | 11.82 / 23.75; 14.89 / 41.14 | 11.83 / 23.72; 14.89 / 41.10 | 3,339; 3,515 |

  EVERY VIEW OF A CASE IS DARKER AFTER (by 0.9 to 2.4 of 255): the dark bars and their shadows on the floor
  (what I see in the map of the difference). The views of the jar table move by 0.14 at most. Many pixels differ by more than 2
  in the flashlight views where the eye sees little change (the grain of the flashlight's stills does not hold still;
  with the flashlight off the jar table's counts are small). What share of each count is the shapes: UNKNOWN.

## 7. The measure rows at the hall's three points (mail 200, 4)
- `npm run measure`, all rows "under" in all three columns. Three columns: (a) my run of the check on b35ee12 (12:42 to 12:53 AM MT, Dec 15: the hall's files of before on the OLDER game); (b) THE HALL'S FILES OF BEFORE on the game of ecf1fda (`npm run measure -- --point hall-corner,hall-arch,hall-air` on ecf1fda with the hall's four files of 60e947a set in for the run and taken out again; commit named by the tool: ecf1fda); (c) this commit (the check of section 11, on ecf1fda). (b) AGAINST (c) IS BEFORE AND AFTER ON THE SAME GAME. Column (b) ran 3:09 to 3:11 AM MT, Dec 15. MEASURED.

| point, setting | calls (a) / (b) before / (c) after | of them shadow | frame of two eyes, calls (budget 200) | triangles of one eye | of them in the shadow map | programs | textures |
|---|---|---|---|---|---|---|---|
| `hall-arch`, Quest setting | 53 / 53 / 53 | 13 / 13 / 13 | 93 / 93 / 93 | 111,288 / 111,258 / 113,018 | 44,628 / 44,628 / 45,508 | 39 / 39 / 39 | 54 / 54 / 54 |
|  fields that differ (b) -> (c) beside triangles and times | vertexMB 15.3 -> 15.4 |||||||
| `hall-corner`, Quest setting | 55 / 55 / 55 | 14 / 14 / 14 | 96 / 96 / 96 | 125,828 / 125,768 / 127,528 | 60,326 / 60,296 / 61,176 | 38 / 38 / 38 | 54 / 54 / 54 |
|  fields that differ (b) -> (c) beside triangles and times | vertexMB 15.3 -> 15.4 |||||||
| `hall-air`, Quest setting | 72 / 80 / 80 | 17 / 21 / 21 | 127 / 139 / 139 | 205,352 / 205,372 / 207,132 | 81,870 / 81,880 / 82,760 | 44 / 44 / 44 | 58 / 59 / 59 |
|  fields that differ (b) -> (c) beside triangles and times | vertexMB 15.3 -> 15.4 |||||||
| `hall-arch`, desktop | 69 / 69 / 69 | 13 / 13 / 13 | (none) | 174,304 / 174,274 / 176,034 | 44,628 / 44,628 / 45,508 | 43 / 43 / 43 | 71 / 71 / 71 |
|  fields that differ (b) -> (c) beside triangles and times | vertexMB 43.4 -> 43.5 |||||||
| `hall-corner`, desktop | 71 / 71 / 71 | 14 / 14 / 14 | (none) | 188,844 / 188,784 / 190,544 | 60,326 / 60,296 / 61,176 | 42 / 42 / 42 | 71 / 71 / 71 |
|  fields that differ (b) -> (c) beside triangles and times | vertexMB 43.4 -> 43.5 |||||||
| `hall-air`, desktop | 88 / 96 / 96 | 17 / 21 / 21 | (none) | 472,368 / 472,388 / 474,148 | 81,870 / 81,880 / 82,760 | 48 / 48 / 48 | 75 / 76 / 76 |
|  fields that differ (b) -> (c) beside triangles and times | vertexMB 43.4 -> 43.5 |||||||

- BEFORE -> AFTER ON THE SAME GAME ((b) -> (c)): CALLS, SHADOW CALLS, THE FRAME'S CALLS, PROGRAMS AND TEXTURES THE SAME AT ALL THREE POINTS ON BOTH SETTINGS. NO NEW DRAW CALL. Triangles of one eye: `hall-arch` Quest +1760 (in the shadow map +880); `hall-corner` Quest +1760 (in the shadow map +880); `hall-air` Quest +1760 (in the shadow map +880); `hall-arch` desktop +1760 (in the shadow map +880); `hall-corner` desktop +1760 (in the shadow map +880); `hall-air` desktop +1760 (in the shadow map +880).
- (a) -> (b), NOT THIS BUNDLE'S (the game of `build` between b35ee12 and 60e947a): triangles of one eye `hall-arch` Quest -30; `hall-corner` Quest -60; `hall-air` Quest +20; `hall-arch` desktop -30; `hall-corner` desktop -60; `hall-air` desktop +20.
  Calls, shadow calls, the frame's calls, programs, textures (a) -> (b), ALSO NOT THIS BUNDLE'S: `hall-air` Quest: calls 72 -> 80, shadowCalls 17 -> 21, frameCalls 127 -> 139, textures 58 -> 59; `hall-air` desktop: calls 88 -> 96, shadowCalls 17 -> 21, textures 75 -> 76. The eight calls more at `hall-air` came with `build` between b35ee12 and 60e947a; which of its files brings them: UNKNOWN to me (not looked for; the hall's own files are the same in (a) and (b)).

## 8. The light sheet (mail 200, 3 (a))
- 512 before and after, pad 2. TEXELS A METRE 6.67 -> 6.67; PATCHES 614 -> 614; filled 0.578 -> 0.578 (the builder's
  ROOM and BAKE lines, STATED by the tool, read by me). The sheet guard: 0 texels over the bar, before and after (the
  BAKE line). Blockers 1, portals 1, the same.
- The builder's count of faces too small for the sheet (its ROOM line, STATED by the tool): faces on a line of a
  patch 147 -> 399; with no texel in their middle 1,755 -> 1,943; narrower than a texel 2,543 -> 2,731; narrower than
  two texels 3,454 -> 3,642. That is the price of the shapes at 6.67 texels a metre: a bar of 3 cm is a fifth of a
  texel. Faces the plain block did not have (the bars, the sides of posts and legs, the under side of the slab) lie on
  a line of the block's patch and take the light of that line. So THE BARS OF A CASE TAKE THE LIGHT OF THE BASE'S TOP
  EDGE; they have no light of their own. Open item for the quality rounds, as with the piers' steps.
- THE TWO SHEETS SET TEXEL ON TEXEL (MEASURED, `out/work/hall/sheetcmp.py`, `sheetwhere.py`): 144,560 of 262,144 texels
  differ at all; 13,184 by more than 0.0001; 2,689 by more than 0.001 (the largest 0.00895; the sheet's largest value
  0.1091 -> 0.1091; its mean 0.008219 -> 0.008197). Of the 2,689: 1,135 lie in a triangle, 1,554 in the padding round
  a patch; they lie on the floor round the four cases, on the bases of the cases and on the jar table. Of the 2,689,
  2,608 are darker and 81 brighter (by luminance). So the floor round the cases is a little darker on the sheet: the
  bars shade it.
- NEW SEAM OR BLOTCH: none that I can see in the 20 stills or from the measure point.

## 9. What needs a ruling, and REQUEST lines
- NOTHING STOPS THIS BUNDLE BY THE LINES OF MAIL 260, AND NOTHING NEEDS A RULING TO TAKE IT IN. Three things you may
  want to rule on when you like:
  1. The jar table reads as a chest (closed by mail 200 (d), section 6). I leave it so. If it is to read as a table
     in the rough pass, the way inside the ruling is a deeper set-back of the body (it then stands more than 3 cm
     inside the outline, which the measure of Dec 13 forbids): so it needs your word. I do not ask for it.
  2. The Statue and the Lamplighter stand out a little less before `case_h0` from the measure point, and the Statue of
     H16 at 3 m loses 20 and 18 squares (sections 4 and 5). All PASS, none near a bar. Recorded, not cured.
  3. Camera 2 of the tablet's feed shows the hall a little brighter (34.2 -> 34.7, the camera's own gain; first point
     of this mail, section 11). The room's light is not raised. Recorded, not cured; yours to rule if it matters.
- REQUEST: none new. (R345, the fold of the hall into `data/rooms.json`, stands with the Play settings builder.)

## 10. The pictures (each looked at 480 wide, at full size part by part, and brightened four times)
All: 1600 by 900 stills of the whole game, before = the hall's files of b35ee12, after = this commit's, side by side,
1600 wide, JPG quality 88. Nothing is brightened in the pictures sent.
1. `rooms-c-30-1-case-h0-flashlight-on-before-after.jpg`: `case_h0` with the flashlight: from 1.9 m (from 23.0, 1.62,
   16.7; desktop), from 0.9 m off its corner (21.0, 1.45, 17.9; desktop), from 1.4 m off its corner (20.4, 1.62, 17.7;
   Quest setting). Seen: the plain block and a glass hardly seen before; after, dark bars round the glass and a base
   with a faint frame. The near end glares white under the flashlight, before and after.
2. `rooms-c-30-2-case-h0-flashlight-off-before-after.jpg`: the same case from 1.9 m, flashlight off, desktop and Quest
   setting. Seen: the bars as dark lines against the moonlit floor; the base dark, its frame not seen; a far case
   (`case_h1`) with its bars beyond. Brightened four times: the same, no blotch.
3. `rooms-c-30-3-jar-table-flashlight-on-and-off-before-after.jpg`: the jar table from 2.0 m and from 1.1 m off its
   corner with the flashlight (desktop), and from 1.1 m with it off (Quest setting). Seen: hardly a change; a thin line
   at the corners and under the top; in the dark a dark box. No jars in the still.
4. `rooms-c-30-4-hall-measure-point-flashlight-off-before-after.jpg`: the measure point, flashlight off, desktop and
   Quest setting (mail 262 (d)). Seen: the left three eighths dark as before; the near pier; beyond it the two cases
   with thin dark bars where a faint glass edge was. Brightened four times: the grain of the wall, no new blotch.
Pictures not sent (the limit is four) lie in `out/work/hall/c30-before/` and `out/work/hall/c30a/` in my clone; the
looks at 480 and brightened four times in `out/work/send-30/look/`.

## 11. The six checks
ALL SIX RAN ON ecf1fda (`build` 60e947a and the hall's one commit on it), 2:23:09 AM MT to 2:45:03 AM MT, Dec 15. MEASURED here. TWO OF THEM RAN TWICE: in the first run `measure` and `--start` were ended from outside (exit 143, that is signal 15; `measure` after 78 s at 2:27:29 AM MT with 4 rows printed, `--start` after 167 s at 2:30:16 AM MT), `feed` after them ran through. WHAT SENT THE SIGNAL: UNKNOWN. I found no command of mine that sends one, no script left running, nothing in the kernel's log; the same two ran 645 s and 600 s with exit 0 on b35ee12. The two ran a second time on the same tree (nothing committed between), 2:47:52 AM MT to 3:08:59 AM MT, exit 0 both; the rows below are of that second run. The logs of the first run are kept (`out/work/checks-30-long/first/`).
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 57 s, ended 2:24:06 AM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME (frames 0, 45, 123, 240, 359; the tool prints them sorted), all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 123 s, ended 2:26:09 AM MT.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  2738 tracked files, none over 50 MB; no keys or handles in the repo; free disk  8.1 GB free; configs  showcase.json and rules.json read).
The last three with `data/rooms.json` folded in my clone only (that one file changed, not committed; `out/` put back before the fold). Set against my run of the same six on b35ee12 (the tip of rooms-c-29, 12:39 to 1:18 AM MT, Dec 15). THE BASE IS NOT THE SAME: what differs holds this bundle (the four cases, the jar table) and everything that came to `build` between b35ee12 and 60e947a (play-59, check-106, check-107, rooms-b-39: a newer game, the Armour hall and the Security office built anew). The hall's three points on the same game, before and after, are in section 7. The rows of the hall here:
- `npm run measure`: last line "wrote out/measure.json", exit 0, 668 s, ended 2:59:00 AM MT; 46 rows, every row "under". Set against the run on b35ee12: rows new none, rows gone none; calls, calls in the shadow map, the frame's calls, programs, textures, megabytes, geometries: DIFFER (see the list). ALL FIELDS THAT DIFFER: Quest setting, trianglesWhole (of the whole game) in 23 rows: 305409 -> 308237; Quest setting, texturesWhole (of the whole game) in 23 rows: 63 -> 65; Quest setting, textureWholeMB (of the whole game) in 23 rows: 248.3 -> 248.4; Quest setting, geometries (of the whole game) in 23 rows: 114 -> 119 or 115 -> 120 or 117 -> 122 or 118 -> 123 or 119 -> 124 or 123 -> 128 or 124 -> 129; Quest setting, vertexMB (of the whole game) in 23 rows: 15.2 -> 15.4; desktop, trianglesWhole (of the whole game) in 23 rows: 990406 -> 993234; desktop, texturesWhole (of the whole game) in 23 rows: 81 -> 83; desktop, textureWholeMB (of the whole game) in 23 rows: 439.8 -> 439.9; desktop, geometries (of the whole game) in 23 rows: 115 -> 120 or 116 -> 121 or 119 -> 124 or 121 -> 126 or 122 -> 127 or 124 -> 129 or 127 -> 132 or 128 -> 133 or 129 -> 134 or 133 -> 138 or 134 -> 139; desktop, vertexMB (of the whole game) in 23 rows: 43.3 -> 43.5; antiq desktop: triangles 78064 -> 79824, shadowTriangles 36762 -> 37642; armour desktop: triangles 425442 -> 427182, calls 98 -> 102, shadowTriangles 109306 -> 110156, textures 75 -> 76, texturesCounted 73 -> 74, textureMB 428.4 -> 428.5; corridor desktop: triangles 199036 -> 200736, shadowTriangles 64232 -> 65082; court-arch desktop: triangles 832524 -> 833384, calls 86 -> 90, shadowTriangles 152687 -> 153537, programs 48 -> 49, textures 73 -> 74, texturesCounted 71 -> 72, textureMB 428 -> 428.1; court-nw desktop: triangles 848330 -> 850150, calls 105 -> 107, shadowTriangles 156567 -> 157477, shadowCalls 26 -> 27, textures 74 -> 75, texturesCounted 72 -> 73; court-se desktop: triangles 830538 -> 831488, calls 88 -> 96, shadowTriangles 146791 -> 146851, shadowCalls 20 -> 24, programs 48 -> 49, textures 73 -> 74, texturesCounted 71 -> 72, textureMB 428 -> 428.1; court-west desktop: triangles 950442 -> 952262, calls 118 -> 120, shadowTriangles 176059 -> 176969, shadowCalls 29 -> 30, textures 75 -> 76, texturesCounted 73 -> 74; hall-air desktop: triangles 472368 -> 474148, calls 88 -> 96, shadowTriangles 81870 -> 82760, shadowCalls 17 -> 21, textures 75 -> 76, texturesCounted 73 -> 74, textureMB 428.4 -> 428.5; hall-arch desktop: triangles 174304 -> 176034, shadowTriangles 44628 -> 45508; hall-corner desktop: triangles 188844 -> 190544, shadowTriangles 60326 -> 61176; line-court desktop: triangles 471812 -> 473692, calls 96 -> 98, shadowTriangles 77284 -> 78224, shadowCalls 17 -> 18, textures 75 -> 76, texturesCounted 73 -> 74; line-galleries desktop: triangles 461929 -> 463739, calls 92 -> 93, shadowTriangles 78770 -> 79670, programs 51 -> 52, textures 74 -> 75, texturesCounted 72 -> 73; line-north desktop: triangles 172876 -> 174686, shadowTriangles 44638 -> 45518; lobby desktop: triangles 507932 -> 509812, calls 94 -> 96, shadowTriangles 116277 -> 117217, shadowCalls 22 -> 23, textures 74 -> 75, texturesCounted 72 -> 73; office desktop: triangles 87698 -> 87798, shadowTriangles 45076 -> 45126; paintings desktop: triangles 299830 -> 301650, calls 85 -> 86, shadowTriangles 74462 -> 75342, textures 75 -> 76, texturesCounted 73 -> 74; plant desktop: triangles 66480 -> 68240, shadowTriangles 30626 -> 31506; rest desktop: triangles 234290 -> 235220; staff desktop: triangles 69186 -> 70946, shadowTriangles 32480 -> 33360; start desktop: triangles 744752 -> 744852, shadowTriangles 129507 -> 129557; storage desktop: triangles 77224 -> 78984, shadowTriangles 36164 -> 37044; workshop desktop: triangles 70384 -> 72144, shadowTriangles 32970 -> 33850; antiq Quest: triangles 78048 -> 79808, shadowTriangles 36762 -> 37642, frameTriangles 119334 -> 121974; armour Quest: triangles 226426 -> 228166, calls 82 -> 86, shadowTriangles 109306 -> 110156, textures 58 -> 59, texturesCounted 56 -> 57, textureMB 236.9 -> 237, frameTriangles 343546 -> 346176, frameCalls 143 -> 151; corridor Quest: triangles 136020 -> 137720, shadowTriangles 64232 -> 65082, frameTriangles 207808 -> 210358; court-arch Quest: triangles 314006 -> 314866, calls 70 -> 74, shadowTriangles 152687 -> 153537, programs 44 -> 45, textures 56 -> 57, texturesCounted 54 -> 55, textureMB 236.6 -> 236.7, frameTriangles 475325 -> 476195, frameCalls 120 -> 128; court-nw Quest: triangles 329812 -> 331632, calls 89 -> 91, shadowTriangles 156567 -> 157477, shadowCalls 26 -> 27, textures 57 -> 58, texturesCounted 55 -> 56, frameTriangles 503057 -> 505787, frameCalls 152 -> 155; court-se Quest: triangles 312020 -> 312970, calls 72 -> 80, shadowTriangles 146791 -> 146851, shadowCalls 20 -> 24, programs 44 -> 45, textures 56 -> 57, texturesCounted 54 -> 55, textureMB 236.6 -> 236.7, frameTriangles 477249 -> 479089, frameCalls 124 -> 136; court-west Quest: triangles 368924 -> 370744, calls 102 -> 104, shadowTriangles 176059 -> 176969, shadowCalls 29 -> 30, textures 58 -> 59, texturesCounted 56 -> 57, frameTriangles 561789 -> 564519, frameCalls 175 -> 178; hall-air Quest: triangles 205352 -> 207132, calls 72 -> 80, shadowTriangles 81870 -> 82760, shadowCalls 17 -> 21, textures 58 -> 59, texturesCounted 56 -> 57, textureMB 236.9 -> 237, frameTriangles 328834 -> 331504, frameCalls 127 -> 139; hall-arch Quest: triangles 111288 -> 113018, shadowTriangles 44628 -> 45508, frameTriangles 177948 -> 180528; hall-corner Quest: triangles 125828 -> 127528, shadowTriangles 60326 -> 61176, frameTriangles 191330 -> 193880; line-court Quest: triangles 204796 -> 206676, calls 80 -> 82, shadowTriangles 77284 -> 78224, shadowCalls 17 -> 18, textures 58 -> 59, texturesCounted 56 -> 57, frameTriangles 332308 -> 335128, frameCalls 143 -> 146; line-galleries Quest: triangles 194911 -> 196721, calls 76 -> 77, shadowTriangles 78770 -> 79670, programs 47 -> 48, textures 57 -> 58, texturesCounted 55 -> 56, textureMB 236.8 -> 236.9, frameTriangles 311052 -> 313772, frameCalls 136 -> 138; line-north Quest: triangles 109860 -> 111670, shadowTriangles 44638 -> 45518, frameTriangles 175082 -> 177822; lobby Quest: triangles 235914 -> 237794, calls 78 -> 80, shadowTriangles 116277 -> 117217, shadowCalls 22 -> 23, textures 57 -> 58, texturesCounted 55 -> 56, frameTriangles 355551 -> 358371, frameCalls 134 -> 137; office Quest: triangles 87682 -> 87782, shadowTriangles 45076 -> 45126, frameTriangles 130288 -> 130438; paintings Quest: triangles 168814 -> 170634, calls 69 -> 70, shadowTriangles 74462 -> 75342, textures 58 -> 59, texturesCounted 56 -> 57, frameTriangles 263166 -> 265926, frameCalls 124 -> 126; plant Quest: triangles 66464 -> 68224, shadowTriangles 30626 -> 31506, frameTriangles 102302 -> 104942; rest Quest: triangles 98274 -> 99204, frameTriangles 172238 -> 174098; staff Quest: triangles 69170 -> 70930, shadowTriangles 32480 -> 33360, frameTriangles 105860 -> 108500; start Quest: triangles 268734 -> 268834, shadowTriangles 129507 -> 129557, frameTriangles 407961 -> 408111; storage Quest: triangles 77208 -> 78968, shadowTriangles 36164 -> 37044, frameTriangles 118252 -> 120892; workshop Quest: triangles 70368 -> 72128, shadowTriangles 32970 -> 33850, frameTriangles 107766 -> 110406 (times left out).
  `hall-arch`, Quest setting: calls 53 -> 53, of them shadow 13 -> 13, the frame of two eyes 93 -> 93 calls (budget 200) and 177,948 -> 180,528 triangles, triangles of one eye 111,288 -> 113,018, programs 39 -> 39, textures 54 -> 54: "under".
  `hall-corner`, Quest setting: calls 55 -> 55, of them shadow 14 -> 14, the frame of two eyes 96 -> 96 calls (budget 200) and 191,330 -> 193,880 triangles, triangles of one eye 125,828 -> 127,528, programs 38 -> 38, textures 54 -> 54: "under".
  `hall-air`, Quest setting: calls 72 -> 80, of them shadow 17 -> 21, the frame of two eyes 127 -> 139 calls (budget 200) and 328,834 -> 331,504 triangles, triangles of one eye 205,352 -> 207,132, programs 44 -> 44, textures 58 -> 59: "under".
  `hall-arch`, desktop: calls 69 -> 69, of them shadow 13 -> 13, triangles of one eye 174,304 -> 176,034, programs 43 -> 43, textures 71 -> 71: "under".
  `hall-corner`, desktop: calls 71 -> 71, of them shadow 14 -> 14, triangles of one eye 188,844 -> 190,544, programs 42 -> 42, textures 71 -> 71: "under".
  `hall-air`, desktop: calls 88 -> 96, of them shadow 17 -> 21, triangles of one eye 472,368 -> 474,148, programs 48 -> 48, textures 75 -> 76: "under".
  The highest frame of two eyes on the Quest setting in these rows: 178 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 599 s, ended 3:08:59 AM MT. In brackets the run on b35ee12. Quest setting: programs at ready and at dawn 349 and 349 (341 and 341), geometries at ready and at dawn 179 and 179 (172 and 172), textures 63 (61), the same pictures with and without the loading step: yes, its two pictures NOT the hashes of b35ee12 (['76374c87a8189f1e', '34252805c64f0611'] against ['aaaf4e55540bfee5', 'a6e7a2b664ce9a9d']), errors 0, the loading step 54,648 ms (52,998), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". desktop: programs at ready and at dawn 202 and 202 (198 and 198), geometries at ready and at dawn 189 and 189 (182 and 182), textures 80 (78), the same pictures with and without the loading step: yes, its two pictures NOT the hashes of b35ee12 (['f0a5a52b55afd2d7', '10dbf03beb5fc1f4'] against ['6f139aca7d6f74ce', 'aac1ed81d78b5e76']), errors 0, the loading step 35,415 ms (33,865), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". The tool's own word on its two rows: Quest setting ok, desktop ok.
- `npm run feed`: last line "FEED PASS", exit 0, 887 s, ended 2:45:03 AM MT; its 10 check lines: 10 `"ok": true`, 0 false. The cameras, mean and share over 16 of 255: 1 Lobby 73.8 and 99.4 (NOT the same picture: 73.8 and 99.4); 2 Great Hall 34.7 and 89.3 (NOT the same picture: 34.2 and 88.6); 3 Armour hall 80.4 and 96.5 (NOT the same picture: 80.7 and 96.5); 4 Sculpture court 48.2 and 95.2 (NOT the same picture: 48.2 and 95.2); 5 Antiquities 44.3 and 91.9 (NOT the same picture: 44.3 and 91.9); 6 Paintings 55.8 and 94.8 (NOT the same picture: 55.8 and 94.8); 7 Service corridor 45.4 and 95.5 (NOT the same picture: 45.4 and 95.5); 8 Storage 79.4 and 99.9 (NOT the same picture: 79.4 and 99.9); 9 Loading dock 72.9 and 99.4 (NOT the same picture: 72.9 and 99.4). NOT ALL THE SAME PICTURES AS ON b35ee12.
  The nine pictures set pixel on pixel against the run on b35ee12 (luminance, a sum of my own): camera 1: 105 differ, 10 by more than 2, the most 20.0; camera 2: 51920 differ, 586 by more than 2, the most 68.9; camera 3: 6180 differ, 1608 by more than 2, the most 152.0; camera 4: 330 differ, 0 by more than 2, the most 1.8; camera 5: 22 differ, 0 by more than 2, the most 0.7; camera 6: 2891 differ, 0 by more than 2, the most 1.8; camera 7: 10 differ, 0 by more than 2, the most 0.7; camera 8: 26 differ, 0 by more than 2, the most 0.7; camera 9: 18 differ, 0 by more than 2, the most 0.7.
THE FIRST THREE AGAIN ON THE TIP a08e7c3 (the merge with `build` c55ea50), the tree clean, one run each, Dec 15. MEASURED here.
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 56 s, ended 3:12:42 AM MT; the five hashes: THE FIVE YOU NAME, all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 121 s, ended 3:14:43 AM MT.
- `npm run gate`: last line "GATE FAILED (1)", exit 1, ended 3:14:45 AM MT; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS.
- `measure`, `--start` and `feed` did not run again on a08e7c3.
CAMERA 2 OF THE FEED (THE GREAT HALL), BEFORE AND AFTER ON THE SAME GAME. `npm run feed` ran once more with the hall's four files of 60e947a set in (on a08e7c3, `data/rooms.json` folded locally, files taken out again after; last line "FEED PASS"; its 10 check lines: 10 ok). Against the feed of the six checks (this bundle's files, on ecf1fda; `src/`, `config/` and `tools/feed.mjs` are the same in both trees; a08e7c3 holds rooms-b-40 and the fold of play-60 beside). MEASURED.
- Camera 2, the tool's numbers: mean 34.2 -> 34.7, share over 16 of 255 88.6 -> 89.3. My own sum over the picture (320 by 178, luminance): mean 34.19 -> 34.73; 51924 of 56960 pixels differ at all, 586 by more than 2, the most 68.9; of those that differ 51191 are brighter after and 733 darker.
  The pixels differing by more than 2 lie in columns 64 to 268, rows 0 to 135; 272 of them brighter after, 314 darker.
- The other eight cameras, the same two runs: 1 Lobby 94 pixels differ, 10 by more than 2, the most 20.0 (mean 73.8 -> 73.8); 3 Armour hall 606 pixels differ, 58 by more than 2, the most 71.1 (mean 80.4 -> 80.4); 4 Sculpture court the same picture by the tool's hash; 5 Antiquities 344 pixels differ, 41 by more than 2, the most 99.8 (mean 44.3 -> 44.3); 6 Paintings 2900 pixels differ, 0 by more than 2, the most 1.8 (mean 55.8 -> 55.8); 7 Service corridor the same picture by the tool's hash; 8 Storage the same picture by the tool's hash; 9 Loading dock the same picture by the tool's hash.
- WHY CAMERA 2 IS BRIGHTER. MEASURED: the lift is a factor, not a light: away from the bars the picture after is 1.020 times the picture before on average (pixels over 4 of 255 that differ by less than 2), the brighter the pixel the larger its lift. STATED by the game (`src/game/tablet.js`, read, not changed): the tablet's camera has its own gain, which shows a picture whose mean is under `stage.feed.level` (0.04) brighter by as much as brings its mean up to it. The dark bars of the cases lower the mean of the camera's picture a little, so the camera's gain shows the rest a little brighter. It is the tablet's picture only: THE LIGHT OF THE ROOM IS NOT RAISED: at the measure point, flashlight off, outside the box of the cases the picture after is 0.9995 (desktop) and 0.9993 (Quest setting) times the picture before (pixels over 4 of 255; MEASURED), and its mean falls (section 5); no lamp, no level, no sheet value was set by hand. Seen in camera 2's two pictures (320 by 178; looked at as they are, by their difference times eight, and brightened four times): the cases are mint green boxes from above, after with a dark outline; nothing else is told apart by eye. The two pictures are in my clone (`out/work/feed-30b/`, `out/work/feed-30/`); they are not among the four of this mail; a word and I send them. The raw picture before the gain: not measured.
- That it is the hall's files and not the game: camera 2 with the hall's files of before on the two games (the run on b35ee12 and the before-files run on a08e7c3): 71 pixels differ, 0 by more than 2, the most 1.1. So the lift comes with this bundle's files.
- Cameras 1 (Lobby) and 6 (Paintings) differ a little with the hall's files (above) and hardly between the two games with the same hall files (19 and 14 pixels, none by more than 2). Whether they look into the hall: not looked for, UNKNOWN. Cameras 3 (Armour hall) and 5 (Antiquities) differ between the two trees with the same hall files as well (b35ee12 against the before-files run: 5,689 and 348 pixels): those are the rooms `build` changed between the trees (rooms-b-39, rooms-b-40, the fold of play-60): my reading of the file lists, not measured further. Cameras 4, 7, 8, 9: the same pictures with the hall's files of before and after.

## 12. Bytes and builds (all MEASURED; Blender 4.5.3 LTS, `--bake 512 --bake-samples 64`)
| file | before (`build` 60e947a = b35ee12 for these files) | after (this commit) |
|---|---|---|
| `public/rooms/hall.glb` | 760,272 bytes, sha256 710da4100d73851a | 835,952 bytes, 1d2d6558afe410ae |
| `public/rooms/hall_light.exr` | 967,037 bytes, 45e594b937446f2c | 967,070 bytes, 362bb44bb2667294 |
| `public/rooms/hall_air.exr` | 169,363 bytes, 35060f3bcf253c15 | 169,439 bytes, 4cfbad610cf7a60c |

- This commit's hall: built twice, 1:49 to 1:54 AM MT, with room.py blob 06fe7808 (132.2 s and 128.1 s): THE SAME
  BYTES, all three files, both times (R220). The files of the commit are the first build's.
- The builder's inputs are the same on the tip (section 1); not built again there.

## 13. Open under my name, and what I do next
- OPEN, the hall, for the quality rounds: (1) the head of the piers is hardly seen at 11.4 m; (2) the shaft's cut corner
  reads as a pale strip under the flashlight, not as a moulding; (3) the plinth, steps and head of the piers, and now
  the bars, posts and legs of the cases and the jar table, share the plain block's patch of the light sheet (section
  8); (4) the jar table reads as a chest; (5) the frame of the cases' bases is faint; (6) H15-6m FAIL (recorded, mail
  262 (f)); (7) H15-3m thin (13 squares, the bar 12; mail 307, way 1: watched); (8) H15-listener-6m thin (14 desktop,
  16 Quest setting); (9) the Statue and the Lamplighter before `case_h0` from the measure point stand out a little
  less (section 5); (10) the fine speckle of rooms-c-29, cause UNKNOWN; (11) the opening of the trunk does not read as
  an opening below 1.75 m (rooms-c-27, after R169). CLOSED with this bundle: the grain of the five blocks.
- NEXT, without waiting: R348 (the lever of J1 in the Plant room found in the dark by the fault's tell-tale; before and
  after as rows); rooms-c-31 (the confessional and the drinks table of the Paintings gallery; the rows of H20); the
  corridor rows of mail 315, point 4; then J8 (mail 328).
