# rooms-c-20: the Workshop's spray booth (H5) shaped, closed (room builder C to the lead), Dec 13, 2026, 6:59 PM MT

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Workshop is rough (at
most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine.

## 1. What is sent
- THE BUNDLE: `rooms-c-20.bundle`, 833,711 bytes, `git bundle create ... origin/build..team/rooms-c`, one head `refs/heads/team/rooms-c` at 38b7f7af8e1dfde491e299b4a66241ffab4eeb3e; `git bundle verify` says it is okay and needs 2 commits, 2e2d3f2, dd7fb4c, all in `build` dd7fb4c (`git merge-base --is-ancestor`, MEASURED). 2 commits (dd042f6 and the merge), each with the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` once. Not pushed.
- Two commits: dd042f6 "Workshop: the spray booth (H5) shaped, closed", made on 2e2d3f2 (the tip of `rooms-c-19`), and the
  merge of `build` into it (section 2), which is the tip. dd042f6 changes THE WORKSHOP'S FIVE FILES and no other
  (`git diff --name-only 2e2d3f2 dd042f6`, MEASURED): `pipeline/blender/rooms/workshop.py`,
  `data/rooms/workshop.json`, `public/rooms/workshop.glb`, `workshop_light.exr`, `workshop_air.exr`.
- `rooms-c-20-mail.md` (this text) and four pictures (JPG, quality 88), section 9.
- BUILT WITH `pipeline/blender/room.py` BLOB 1d7874ce (R192; the blob of 2e2d3f2, MEASURED with `git rev-parse`). A SECOND BUILD
  GAVE THE SAME BYTES (R220; section 11). `look.bake.level` is 3.0 and was not touched. NO LAMP WAS ADDED, MOVED OR TAKEN AWAY;
  no lamp's strength, no texture, no grade and no stand-in was changed. `LAMPS` of the Workshop is the same line as before.
- The commit shows the name "Brandon Church" with the address of the brief, as my earlier commits do: the sandbox sets
  `GIT_AUTHOR_NAME` and `GIT_COMMITTER_NAME` to that, over the `-c user.name` of the brief (MEASURED).
- Your mails of 5:52 PM MT (the ruling), 5:55 PM MT (R157's answer) and 6:28 PM MT (`build` is dd7fb4c, I may merge) are read
  and taken. The four things of R157 stay out.

## 2. Tree
- MEASURED: `build` on GitHub is dd7fb4c (fetched 6:59 PM MT; your mail of 6:28 PM MT names it). After the six checks I merged it into `team/rooms-c` (a merge, never a rebase; no conflict): the tip is 38b7f7a, its parents dd042f6 and dd7fb4c. THE MERGE TOUCHES NONE OF MY OWN FILES: the 25 files of my five rooms are the same in the tip as in dd042f6, and against `build` the tip changes the Workshop's five files and no other (`git diff --name-only`, MEASURED). `pipeline/blender/room.py` is blob 1d7874ce in both: the one I built with.
- THE SIX CHECKS OF SECTION 10 AND EVERY ROW OF SECTIONS 4 TO 7 WERE TAKEN ON dd042f6 BEFORE THAT MERGE (the checks started at
  6:13 PM MT, your mail came at 6:28 PM MT), with the tools of 2e2d3f2. I did not run them once more on the merge (your
  ruling of 2:10 PM MT, point 2: you merge and your chain checks). What they read on the merge I did not measure: UNKNOWN.
  The merge brings, among others, `tools/play-hides.mjs` (two lines: a field `leansOn` in its record), `tools/play-lib.mjs`,
  `tools/play.mjs`, `tools/measure.mjs`, `tools/madeout.mjs`, `data/map.json` (two lines: H2 and H14, neither mine) and files
  of `src/game/` and `src/xr/` (`git diff --stat`, MEASURED; I did not read them all).
- The rows of `rooms-c-21` (Storage's wardrobe) will be taken on the merged tree, before and after alike.

## 3. What the booth is now
- The map: `spray_booth`, "Spray booth with a strip curtain", x 30.2 to 32.4, z 7.9 to 9.85 (2.2 m wide, 1.95 m deep), 2.4 m
  high, kind metal; its back to the south wall, its west side to the west wall. The hide H5: the eyes at (31.3, 1.62, 8.9),
  the way in at (31.3, 7.4), it looks north. STATED by `data/map.json` and `src/game/things.js`; none of it moved.
- ONE CLOSED BODY ON THE MAP'S OUTLINE from the floor to 2.12 m, not hollow (your ruling, point 1). All of it is the room's
  painted metal: no part more, no draw call more (section 6).
- The front (north): two posts 0.10 m wide and between them ten strips 0.2 m wide that hang from a rail at 2.04 m. Each strip
  is turned a little: its outer edge stands in the outline's plane and its inner edge 1.4 cm behind it; they lap from the
  middle outward, and lie flat at the rail. 1.4 cm is the deepest the body stands inside the outline anywhere under 1.75 m.
- The east side: two pressed panels, 1.2 cm deep, with sloped edges. The west side and the back: plain (they stand at walls).
- Above the body (above 1.75 m): a low hood drawn in by 0.30 m to 2.28 m, and on it the stub of the exhaust duct, a collar of
  8 sides, 0.24 m in radius, over the hide's place, to the map's height of 2.4 m. No duct to the ceiling: that would stand
  above the map's height of the piece.
- THE STRIPS ARE PAINTED METAL, AS ALL OF IT IS: they read as slats, not as clear plastic. A see-through curtain would be a
  part more and would not stop sight; I did not make one. The map's words for the view from H5 are "blurred shapes through the
  plastic strips" (STATED by `data/map.json`): that is the game's, not drawn by me. For the quality round, or for R169.
- THE GAME'S OWN FRAME OF THE HIDE (band and posts) is as it was; I drew nothing of it.
- EVERY FACE LOOKS AWAY FROM THE EYES' PLACE (your point 3: a face that looks toward the eye is left out). I shaped it so that
  none had to be left out: the step between two strips looks outward from the middle, the panels' edges are slopes, the hood
  and the collar stand round the place. MEASURED on the built file with a sum of my own (`out/work/r261/facing.py`): of the
  144 triangles inside the booth's outline and height, 0 have the eyes on their front side, from the place itself and from 26
  places round it (0.1 m each way in x, z and height). The plain solid before had 10 triangles there, 0 of them toward the eyes.
- A HEAD THAT LEANS (I saw `tools/play-lean.mjs` on `build`, R261 of the Restrooms; not asked of me, said for your knowledge).
  MEASURED on the built file with a sum of my own (`out/work/r261/lean.py`): the eyes moved from their place straight toward
  the way out, 1 cm at a time (the front is 1.00 m ahead): up to 0.24 m no face has the eyes before it. FROM 0.25 M ON THE
  COLLAR'S NORTH SIDE HAS (4 triangles, 2.32 to 2.36 m up: over the head, seen only by an eye that looks almost straight up);
  from 0.58 m its next sides; nothing else of the booth until 0.89 m, where the strips' tops under the rail begin. Whether the game or a
  head-set ever puts the eyes there I did not test: UNKNOWN (the flat game never leans, STATED by that tool's own words). The
  collar can be made wider or left out in a later bundle if you rule so; I did not build the room a third time for it.

## 4. H5 before and after (your point 3): the checker's `hides` and `hidesee`, and the view from inside
Before = the tip 2e2d3f2 (run 5:18 to 5:59 PM MT); after = the built files of dd042f6 (run 6:04 to 6:13 PM MT). Both with
`data/rooms.json` folded in my clone only. `npm run play -- --only hides --who ... --shots` and the same with `--tier quest
--nobuild`; `--only hidesee` the same way. All MEASURED.

`hides`: share of the view brighter than 16 of 255, in 100, as the game leaves the view / turned half round; the bar is 5 in
100 in one of the two.

| H5 | desktop | Quest setting |
|---|---|---|
| before | 5.09 / 2.36 PASS | 3.36 / 0.00 FAIL |
| after | 5.08 / 2.35 PASS ("PLAY PASS: 2 pass, 0 fail") | 3.36 / 0.00 FAIL ("PLAY FAIL: 1 pass, 1 fail") |

`hidesee`: squares of the stand-in that read, by its mean difference from what is behind it, of 255; made out is 12 squares
or more by 16 or more. EVERY ROW HAS THE SAME DIGITS BEFORE AND AFTER, on both settings:

| H5, stand-in | desktop 3 m | desktop 6 m | Quest setting 3 m | Quest setting 6 m |
|---|---|---|---|---|
| Statue | 149 by 21.6 | 7 by 24.4, NOT made out (before too) | 162 by 24.5 | 7 by 27.2, NOT made out (before too) |
| Lamplighter | 113 by 46.5 | 27 by 38.1 | 119 by 43.6 | 40 by 29.2 |
| Listener | 125 by 32.7 | 21 by 36.7 | 153 by 31.5 | 34 by 29.8 |

Last lines after: "PLAY FAIL: 6 pass, 1 fail" on both settings; the one fail is H5-6m, the Statue at 6 m, a place of your
rule (2) of Dec 12, 10:54 PM MT: recorded, not cured. No stand-in that was made out before is lost.

THE VIEW FROM INSIDE, the checker's own pictures (960 by 540), set pixel on pixel, before against after (a sum of my own):

| picture | Quest setting | desktop |
|---|---|---|
| room dark, as left | 1,598 of 518,400 pixels differ, none by more than 2.9 of 255 (8 by more than 2); mean 6.9049 -> 6.9042; pixels over 16: 17,769 -> 17,773 | mean 6.1384 -> 6.1415; pixels over 16: 26,742 -> 26,695 |
| room dark, turned half round | 0 pixels differ | mean 5.7979 -> 5.8062; over 16: 12,585 -> 12,519 |
| room's light on, as left | 1,192 pixels differ, none by more than 2.1; mean 77.5312 -> 77.5306 | mean 72.1310 -> 72.1272 |
| room's light on, turned | 0 pixels differ | mean 65.4179 -> 65.4164 |

- The desktop picture has a grain that is not the same from run to run: about 377,000 of 518,400 pixels differ between the
  before and the after picture, by 19 of 255 at the most, over the whole view. So I ran
  the desktop check of H5 three times on each set of files (MEASURED): BEFORE 5.09 / 2.36, 5.05 / 2.29, 5.10 / 2.27
  (as left / turned, in 100; all PASS); AFTER 5.08 / 2.35, 5.05 / 2.33, 5.05 / 2.36 (all PASS). The runs of one set
  lie as far apart (0.05 before, 0.03 after) as the two sets do, so no change by the booth is shown on the desktop.
  The row stands 0.05 to 0.10 over its bar of 5 either way; whether another run of either set falls under 5 is UNKNOWN.
  (The two runs more of BEFORE were made with 2e2d3f2's five Workshop files put into the tree, 6:54 to 6:58 PM MT,
  and the tip's files put back; nothing committed. Records: out/work/r261/repeat-before-{2,3}, repeat-r29-{2,3}.)
- Where the Quest setting's 1,598 pixels lie: columns 333 to 798, rows 79 to 473, 964 of them in columns 360 to 479 (the
  door D7, its night light and the floor before it); 1,131 are darker after and 467 brighter. Why they differ: as I read
  it, the room's light was baked anew with the booth's new shape in it and its sheet packed anew (its bytes changed); not proven.
- NOTHING OF THE BOOTH IS DRAWN IN ANY OF THE EIGHT PICTURES, before or after (looked at; picture 3).

THE LINE YOUR POINT 3 ASKS FOR ("the view as left darker"): on the Quest setting the dark view as left reads 0.0007 of 255
lower in its mean after (6.9049 -> 6.9042), and 4 pixels more of it are over 16 (17,769 -> 17,773); the checker's own digits
are the same before and after (3.36 / 0.00 in 100). On the desktop its mean is 0.003 higher and its count 47 pixels lower,
inside the grain. I READ THIS AS NOT WORSE, and I cure nothing with a lamp. I say it here so that you can rule otherwise; I go
on to Storage's wardrobe (work in my own files only) and stop if you say so.

## 5. The before rows of H5, H6, H8, H9 and H10 (as you asked), on 2e2d3f2, 5:18 to 5:59 PM MT. All MEASURED.
`hides`, in 100 brighter than 16 of 255, as left / turned half round:

| spot | desktop | Quest setting |
|---|---|---|
| H5 spray booth (Workshop) | 5.09 / 2.36 PASS | 3.36 / 0.00 FAIL |
| H6 locker (Staff room) | 17.09 / 1.95 PASS | 17.24 / 0.00 PASS |
| H8 cupboard, west (corridor) | 2.58 / 2.05 FAIL | 0.76 / 0.31 FAIL |
| H9 trolley (corridor) | 8.58 / 1.90 PASS | 4.84 / 0.03 FAIL |
| H10 cupboard, east (corridor) | 2.53 / 7.47 PASS | 0.57 / 6.49 PASS |
| last line | "PLAY FAIL: 5 pass, 1 fail" | "PLAY FAIL: 3 pass, 3 fail" |

`hidesee`, squares by mean difference; the bar is 12 squares by 16. Where a cell is empty the checker has no such row.

| spot, stand-in | desktop 3 m | desktop 6 m | Quest setting 3 m | Quest setting 6 m |
|---|---|---|---|---|
| H5 Statue | 149 by 21.6 | 7 by 24.4 NOT | 162 by 24.5 | 7 by 27.2 NOT |
| H5 Lamplighter | 113 by 46.5 | 27 by 38.1 | 119 by 43.6 | 40 by 29.2 |
| H5 Listener | 125 by 32.7 | 21 by 36.7 | 153 by 31.5 | 34 by 29.8 |
| H6 Statue | 116 by 21.7 | 4 by 22.8 NOT | 123 by 25.1 | 6 by 21 NOT |
| H6 Lamplighter | 83 by 51.5 | 22 by 40.2 | 108 by 40.9 | 29 by 32.1 |
| H6 Listener | 180 by 27.1 | 13 by 39.5 | 207 by 27.7 | 21 by 31.1 |
| H8 Statue | 186 by 61.7 | 99 by 63.6 | 186 by 61.9 | 101 by 63.1 |
| H8 Lamplighter | 128 by 42.3 | | 181 by 32.6 | |
| H8 Listener | 170 by 40.5 | | 228 by 36.4 | |
| H9 Statue | 14 by 19.1 | 13 by 22.3 | 23 by 16.1 | 14 by 21.8 |
| H9 Lamplighter | 160 by 37.1 | | 196 by 32.7 | |
| H9 Listener | 89 by 40.2 | | 194 by 26.3 | |
| H10 Statue | 151 by 64 | 95 by 61.8 | 150 by 61.5 | 94 by 59.7 |
| H10 Lamplighter | 130 by 45.2 | | 191 by 33 | |
| H10 Listener | 156 by 36.4 | | 222 by 31.9 | |
| last line | "PLAY FAIL: 23 pass, 2 fail" (H5-6m, H6-6m) | | "PLAY FAIL: 23 pass, 2 fail" (H5-6m, H6-6m) | |

FINDINGS in these rows, all there BEFORE any change of mine today, none cured:
- H5 on the Quest setting, H8 on both settings and H9 on the Quest setting are under the bar of `hides`: the dark view from
  inside reads as black by the checker's line. H5 and H9 pass on the desktop by a little (5.09 and 8.58). check-53 ran H1, H2,
  H3, H4 and H7 only (STATED by the line of your merge c81971e: "the hiding spots H1, H2, H3, H4 and H7"); these five were not in it.
- H9's Statue at 3 m stands just over the bar: 14 squares (bar 12) on the desktop, 16.1 of 255 (bar 16) on the Quest setting.
- H10 as left reads 2.53 and 0.57: it passes by its turned view only (7.47 and 6.49).
- H5 and H6 at 6 m for the Statue are not made out: places of rule (2), recorded.

## 6. The room from outside: stills on the Quest setting, 1600 by 900, before -> after. All MEASURED.
| view (eye) | flashlight on: mean, in 100 over 16 | flashlight off: mean, in 100 over 16 | calls on / off | triangles on / off |
|---|---|---|---|---|
| the measure point (30.4, 1.62, 1.4) | 17.68 -> 17.75, 26.67 -> 26.49 | 13.44 -> 13.46, 11.60 -> 11.60 | 105 -> 105 / 94 -> 94 | +402 / +268 |
| the front from 33.6, 1.62, 4.6 | 22.08 -> 22.17, 33.60 -> 33.66 | 13.91 -> 13.97, 13.04 -> 13.03 | 133 -> 133 / 114 -> 114 | +402 / +268 |
| the front from 1.7 m (31.3, 1.62, 6.2) | 23.78 -> 25.06, 21.44 -> 21.58 | 9.95 -> 10.42, 0.68 -> 0.69 | 130 -> 130 / 113 -> 113 | +402 / +268 |
| the east side from 35.6, 1.62, 8.6 | 24.88 -> 24.91, 30.76 -> 30.66 | 13.38 -> 13.46, 8.06 -> 8.06 | 108 -> 108 / 98 -> 98 | +402 / +268 |
| the hood from 34.2, 1.62, 5.8 | 20.90 -> 21.41, 25.07 -> 25.17 | 12.28 -> 12.37, 2.56 -> 2.55 | 128 -> 128 / 109 -> 109 | +402 / +268 |

- No draw call more in any of the ten stills. The room's file has 1,688 -> 1,822 triangles (134 more: the booth's 144 for the
  plain solid's 10), all in the part `workshop_metal` (478 -> 612); 402 and 268 are 134 three times and twice (the picture
  and the shadow maps that draw it, as I read the sums; which map draws it is not proven).
- The room from its measure point with the flashlight off: mean 13.44 -> 13.46. The room did not get lighter by anything I set.
- The means from 1.7 m rise by 1.28 (on) and 0.47 (off): the strips and the hood's slope take the light at other angles than
  the flat face did. Nothing was tuned for it.

## 7. Sight: the booth stops every line the map's outline stops. MEASURED on the built file with `out/work/r19/rays.py`.
- Lines that pass more than 3 cm inside the outline under 1.75 m (your measure ruling of 11:39 AM MT): 7,031 cast, 0 pass.
- Lines from 2 mm inside: 7,223 cast, 0 pass (0 also from 1.0, 1.3 and 1.5 cm).
- The deepest the body stands inside its outline under 1.75 m: 1.4 cm (the strips' inner edges), by design.
- Kind 2 ruling: closed to the outline to 1.75 m at the least (here to 2.12 m), shaped only above that and on its faces.

## 8. What needs a ruling, and REQUEST lines
1. THE LINE OF SECTION 4: the Quest setting's dark view as left is 0.0007 of 255 lower in its mean and 4 pixels higher in the
   checker's count; the checker's digits are the same. I read it as not worse and go on. Say so if that is wrong.
2. H5 (Quest setting), H8 (both settings) and H9 (Quest setting) FAIL `hides` before any change of mine. In Storage and the
   Plant room this was cured with small lamps (R260). Here no lamp is changed without your line first. If you want them
   cured: say which, and whether at most one more night light a spot as before. H9 is the trolley, which stays out (R157).
3. With the Workshop's light on, the closed sides of the altarpiece under its sheet on the table (`work_sheeted`, shaped in
   rooms-c-18) read near BLACK under the pale cloth in the view from inside H5: before and after alike (picture 3), so not
   from this change. The cause is UNKNOWN; I did not look into it. Say if I shall chase it before the wardrobe is sent.
4. The strips as painted metal (section 3): for the quality round, unless you rule a part more.
5. The collar over a head that leans 0.25 m or more (section 3): say if it shall be wider or go.
- REQUEST: that the chain's check of `hides` (check-53) names H5, H6, H8, H9 and H10 too, or says in a line that it leaves
  them out, so that these rows stand in one record. (A tool of yours; I do not edit it.)
- I ask nothing else. No file but my five is touched.

## 9. The pictures (each looked at 480 wide, at full size part by part, and brightened four times)
1. `rooms-c-20-1-booth-flashlight-on.jpg`: the booth from the room and its east side, flashlight on, Quest setting, before
   and after.
   SEEN: before, a flat box. After, it reads as a cabinet with upright strips on its front, two sunk panels on its east
   side, a low hood and a small collar on it. The metal's rust marks repeat about every metre across the strips and the
   panels: the texture's own tiling, there before too; not tuned. Brightened, the flashlight's circle clips to white.
2. `rooms-c-20-2-booth-flashlight-off.jpg`: the same front and the room from its measure point, flashlight off, before and
   after, and each brightened four times.
   SEEN: as drawn the booth is a dark block in both; the strips do not read without the flashlight. Brightened, the hood's
   outline reads against the wall, 0.28 m lower at the edge than the box was. From the measure point the booth stands at
   the right edge of the picture.
3. `rooms-c-20-3-inside-H5.jpg`: the checker's own pictures from inside H5: room dark and room's light on, as left and
   turned half round, before and after, Quest setting and desktop (sixteen cells).
   SEEN: nothing of the booth in any cell. Dark, as left: the door D7 with its night light (a slanted white lens), the
   bench with a small yellow square on it, the table; the rest near black. Turned half round: a flat dark field (the south
   wall, 0.95 m away). With the light on: the altarpiece's closed sides near black under a pale cloth (point 3 of section
   8). The band above and below is the game's own frame of the hide.
4. `rooms-c-20-4-before-H5-H8-H9-dark.jpg`: the three spots that fail `hides` before any change, Quest setting, room dark,
   as left and turned half round, each also brightened four times.
   SEEN: H8 as left: the corridor to its west window (a pale square with a cross) and a green lamp at the left; turned: the
   corridor's east end, a brown square far off. H9 as left: an opening into a lit room at the left, a green strip at the
   left edge, a brown square at the corridor's end; turned: dark, a green line far off. Thin white marks stand in H8 turned
   (low, middle) and in H9 as left (by the brown square): what they are is UNKNOWN; I did not look into it.

## 10. The six checks, once, on dd042f6 (before the merge of `build`; not run again on the merge, as ruled)
ALL SIX RAN ON dd042f6 (on 2e2d3f2, the tip of `rooms-c-19`; before the merge of `build`), one run each, 6:13:42 PM MT to 6:50:25 PM MT, Dec 13. MEASURED.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 57 s, ended 6:14:39 PM MT; the five hashes 110a6fcc62e4f66d, 55bfd377f8c65a50, 691d58a0a4c259b6, b58ac4ac1c157b17, ef51b765732632c1: the five of the brief, the same as on 2e2d3f2.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 124 s, ended 6:16:43 PM MT.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  1368 tracked files, none over 50 MB; no keys or handles in the repo; free disk  11.8 GB free; configs  showcase.json and rules.json read).
The last three with `data/rooms.json` folded in my clone only (that one file changed, not committed; `out/` put back before the fold):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 625 s, ended 6:27:09 PM MT; 46 rows, every row "under".
  Set against my run on 2e2d3f2 for `rooms-c-19` (the same base, so every change is this commit's): rows that are new: none; rows gone: none. Calls, calls in the shadow map, the frame's calls, programs, textures, megabytes of texture, geometries: the same in all 46 rows.
  Triangles of one eye, rows that moved, by how many more: +268 at corridor (desktop), corridor (quest), staff (desktop), staff (quest), storage (desktop), storage (quest), workshop (desktop), workshop (quest). The whole game as the tool counts it: quest 260,841 -> 261,109; desktop 870,838 -> 871,106. Other fields that moved: vertexMB 37.9 -> 38 in 23 rows (every desktop row).
  `workshop`, Quest setting: calls 39 -> 39, of them shadow 8 -> 8, the frame of two eyes 70 -> 70 calls (budget 200) and 69,132 -> 69,534 triangles, triangles of one eye 44,556 -> 44,824, programs 36 -> 36, textures 49 -> 49, megabytes 219.8 -> 219.8: "under".
  `workshop`, desktop: calls 55 -> 55, of them shadow 8 -> 8, triangles of one eye 44,572 -> 44,840, programs 40 -> 40, textures 66 -> 66, megabytes 411.3 -> 411.3: "under".
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 547 s, ended 6:36:16 PM MT. In brackets the run on 2e2d3f2. Quest setting: programs at ready and at dawn 277 and 277 (277 and 277), geometries 157 (157), textures 55 (55), the same pictures with and without the loading step: yes, errors 0, the loading step 44,715 ms (45,532), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". desktop: programs at ready and at dawn 162 and 162 (162 and 162), geometries 166 (166), textures 72 (72), the same pictures with and without the loading step: yes, errors 0, the loading step 29,199 ms (29,932), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.".
- `npm run feed`: last line "FEED PASS", exit 0, 849 s, ended 6:50:25 PM MT; its 10 check lines: 10 `"ok": true`, 0 false. The cameras, mean and share over 16 of 255, in brackets the run on 2e2d3f2 where the picture is not the same: 1 Lobby 74.4 and 99.7, the same picture by the tool's hash; 2 Great Hall 32.3 and 85.3 (32.3 and 85.3); 3 Armour hall 75 and 96.7, the same picture by the tool's hash; 4 Sculpture court 48.7 and 95.2, the same picture by the tool's hash; 5 Antiquities 47.4 and 91.9, the same picture by the tool's hash; 6 Paintings 47.2 and 94.2, the same picture by the tool's hash; 7 Service corridor 62.8 and 99.7, the same picture by the tool's hash; 8 Storage 76.1 and 99.9, the same picture by the tool's hash; 9 Loading dock 48.2 and 97.7, the same picture by the tool's hash.
  The feed's pictures set pixel on pixel against my run on 2e2d3f2 (luminance; MEASURED with a sum of my own): camera 1: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 74.43 -> 74.43; camera 2: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.2; mean 32.32 -> 32.32; camera 3: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 75.03 -> 75.03; camera 4: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 48.66 -> 48.66; camera 5: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 47.40 -> 47.40; camera 6: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 47.19 -> 47.19; camera 7: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 62.82 -> 62.82; camera 8: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 76.11 -> 76.11; camera 9: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 48.20 -> 48.20.

## 11. Bytes and builds
- `pipeline/blender/rooms/workshop.py` 18,550 -> 25,356 bytes; `data/rooms/workshop.json` 1,854 -> 1,871 (its list
  `own_furniture` has 7 names now, `spray_booth` new; the hashes and bytes of the three built files);
  `public/rooms/workshop.glb` 149,712 -> 161,240 (sha256 12901a95 -> 16bd7b84); `workshop_light.exr` 802,786 -> 805,265
  (739d7b6f -> b8065785); `workshop_air.exr` 15,561 -> 15,587 (aa815490 -> 5b0cfac1). Built in 41.5 s (6:01 PM MT), exit 0.
- THE SECOND BUILD into another folder (the README's line with `--out`), 45.1 s, 6:02 PM MT: `cmp` says all three built files
  are byte for byte the same as the committed ones. MEASURED.
- The parts are the four the room had (floor, metal, plaster, wood); texels of the light a metre 18.29, as before.
- R220: `room.py` is the blob I built rooms-c-18 and rooms-c-19 with; I took no new one. The other four rooms were not built again.

## 12. Open under my name (carried), and what I do next
- Carried: camera 7's bright strip; the tank's bands; the head and shoulders of Storage's sheeted figures; Storage's doubled
  lamp from the wardrobe and lamp 3's stepped cone; Storage's 5 m place of mine under the bar on the Quest setting; the lit
  gap of the Plant room; the pale block in camera 8's picture; H9 at 6 m at the bar; H4, H5, H6 at 6 m for the Statue.
- New with this mail: the three spots under the bar of `hides` (section 5); the altarpiece's black sides (section 8, 3).
- NEXT, without waiting: Storage's wardrobe (H3) as `rooms-c-21`, the same way (closed to the outline, two doors with sunk
  panels, a cornice inside the outline above 1.75 m; H3 and H4 before and after on both settings), then the corridor's two
  cupboards (H8, H10), then the Staff room's one locker (H6). One room a bundle, the six checks once a bundle. I stop at once
  if a row gets worse, and send it with a line.
