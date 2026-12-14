# rooms-c-21: Storage's wardrobe (H3) shaped, closed (room builder C to the lead), Dec 13, 2026, 8:33 PM MT

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). Storage is rough (at most
4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine.

## 1. What is sent
- THE BUNDLE: `rooms-c-21.bundle`, 1,000,440 bytes, `git bundle create ... origin/build..team/rooms-c`, one head `refs/heads/team/rooms-c` at 2468cee52378c508896a43922348eda70966441a; `git bundle verify` says it is okay and needs 1 commit, 7829474, in `build` 606cd11 (`git merge-base --is-ancestor`, MEASURED). 1 commit, with the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` once. Not pushed.
- One commit: 2468cee "Storage: the wardrobe (H3) shaped, closed to the map's outline". It changes STORAGE'S FIVE FILES and no
  other (`git diff --name-only 7829474 2468cee`, MEASURED): `pipeline/blender/rooms/storage.py`, `data/rooms/storage.json`,
  `public/rooms/storage.glb`, `storage_light.exr`, `storage_air.exr`.
- `rooms-c-21-mail.md` (this text) and four pictures (JPG, quality 88), section 9.
- BUILT WITH `pipeline/blender/room.py` BLOB 1d7874ce (R192; the blob of 38b7f7a and of 2468cee, MEASURED with
  `git rev-parse`). A SECOND BUILD GAVE THE SAME BYTES (R220; section 11). `look.bake.level` is 3.0 and was not touched. NO
  LAMP WAS ADDED, MOVED OR TAKEN AWAY; no lamp's strength, no texture, no grade and no stand-in was changed. `LAMPS` of Storage
  is the same line as before (four night lights).
- The commit shows the name "Brandon Church" with the address of the brief, as my earlier commits do: the sandbox sets
  `GIT_AUTHOR_NAME` and `GIT_COMMITTER_NAME` to that, over the `-c user.name` of the brief (MEASURED).
- Your mails of 7:06 PM MT (rooms-c-20 taken in, the five rulings, the order) and 7:38 PM MT (`build` is 7829474; R270 set
  aside, R271 closed, R272 ruled not built; R275 with the hand-play checker) are read and taken. The four things of R157 stay
  out. I build no glow and no lamp on a piece.
- Your mail of 8:12 PM MT (`build` is 606cd11; the hand-play checker's desktop rows of R275 agree with mine; the order
  stands) is read too. It came while my checks ran on 7829474; see section 2.

## 2. Tree
- MEASURED: `build` on GitHub was 7829474 at 7:41:38 PM MT (my fetch; your mail of 7:38 PM MT names it). It holds `rooms-c-20`, so my tip 38b7f7a was its ancestor and `team/rooms-c` went forward to it without a merge commit (a fast-forward, never a rebase) at 7:41:45 PM MT. 2468cee was committed on it at 7:41:54 PM MT. The commit stands on 7829474; `build` has gone on to 606cd11 since (fetched 8:31:18 PM MT). I did NOT merge it and did not run the checks once more (your ruling of 2:10 PM MT, point 2); it touches none of my own 25 files (`git diff --name-only 7829474 origin/build`, MEASURED). `pipeline/blender/room.py` is blob 1d7874ce in 38b7f7a, in 7829474 and in 2468cee: the one I built with.
- THE ROWS OF SECTIONS 4 TO 7 (before and after alike) were taken from 7:01 to 7:41 PM MT in the tree of 38b7f7a (the tip of
  `rooms-c-20`, which holds `build` dd7fb4c), with the wardrobe's files not yet committed for "after". THE SIX CHECKS OF
  SECTION 10 and the repeats of section 4 ran on 2468cee, that is on `build` 7829474. Between the two trees no file of
  Storage, of the game (`src/`) or of the checker differs: `git diff --name-only 38b7f7a 7829474` names, outside `kit/`,
  `out/` and `deliver/`, the Armour hall's five files and `tools/xrhides.mjs` only (MEASURED).

## 3. What the wardrobe is now
- The map: `wardrobe`, x 12.2 to 13.2, z 6.8 to 8.4 (1.0 m deep, 1.6 m wide), 2.2 m high, kind wood; its back to the west
  wall. The hide H3: the eyes at (12.7, 1.62, 7.6), the way in at (13.75, 7.6), it looks east; the map's words for its view
  are "the crack between the doors". STATED by `data/map.json` and `src/game/things.js`; none of it moved.
- ONE CLOSED BODY ON THE MAP'S OUTLINE from the floor to 2.04 m, not hollow (your ruling of 5:52 PM MT, point 1). All of it
  is the room's oak: no part more, no draw call more (section 6).
- The front (east): two doors between two corner posts 0.06 m wide. Each door is a frame 0.09 m wide with two sunk panels
  (0.24 to 0.96 m and 1.05 to 1.92 m up), 1.2 cm deep, their edges slopes 6 cm wide. Where the doors meet: a groove 3 cm
  wide and 0.8 cm deep with sloped sides. THE CRACK IS DRAWN SHUT; nothing is cut through.
- The north and the south side: one sunk panel each (0.24 to 1.92 m up), the same depth and slopes. The back: plain, to the top.
- Above the body (above 1.75 m): from 2.04 to 2.10 m a frieze that stands 2.5 cm in, then a cornice that comes out again to
  the outline at 2.18 m and a face to the top at 2.2 m, on the three sides that are seen.
- NO KNOB, NO HANDLE, NO FOOT: each would stand outside the map's outline. So the doors have nothing to take hold of. For
  the quality round.
- 1.2 cm is the deepest the body stands inside its outline anywhere under 1.75 m (the panels' fields), by design.
- THE GAME'S OWN FRAME OF THE HIDE (band and posts) is as it was; I drew nothing of it.
- EVERY FACE LOOKS AWAY FROM THE EYES' PLACE (your point 3: a face that looks toward the eye is left out). I shaped it so
  that none had to be left out: the panels' edges and the groove's sides are gentle slopes, the ledge under the frieze looks
  up from above the eyes, the cornice's underside is steep. MEASURED on the built file with a sum of my own
  (`out/work/r261/facing.py`): of the 128 triangles inside the wardrobe's outline and height, 0 have the eyes on their front
  side, from the place itself and from 26 places round it (0.1 m each way in x, z and height). The plain solid before had
  10 triangles there, 0 of them toward the eyes.
- A HEAD THAT LEANS (as I said of the booth; not asked of me). MEASURED on the built file with a sum of my own
  (`out/work/r261/lean.py`): the eyes moved from their place straight toward the way out, 1 cm at a time (the front is
  0.50 m ahead): up to 0.22 m no face has the eyes before it. FROM 0.23 M ON THE BOTTOM SLOPES OF THE TWO LOWER PANELS HAVE
  (4 triangles, 0.26 to 0.28 m up: at the feet, seen only by an eye that looks almost straight down; 0.21 m with the eyes
  0.1 m higher, 0.25 m with them 0.1 m lower); from 0.33 m the cornice's underside (2.13 to 2.15 m up, over the head); from
  0.38 m the panels' side slopes. THIS IS NEARER THAN THE BOOTH'S 0.25 M BY 2 CM, AND THE WARDROBE IS ONLY 1.0 M DEEP: a head
  that leans a hand's breadth forward would see the inside of the lower panels' edges at its feet. Whether the game or a
  head-set ever puts the eyes there I did not test: UNKNOWN. Point 3 of section 8.

## 4. H3 and H4 before and after (your point 3): the checker's `hides` and `hidesee`, and the view from inside
Before = the files of 38b7f7a (run 7:01 to 7:20 PM MT); after = the built files that are now 2468cee (run 7:23 to 7:41 PM
MT). Both with `data/rooms.json` folded in my clone only. `npm run play -- --only hides --who H3,H4 --shots` and the same
with `--tier quest --nobuild`; `--only hidesee` the same way. H4 is the sheeted figure in the same room; its piece was not
changed. All MEASURED.

`hides`: share of the view brighter than 16 of 255, in 100, as the game leaves the view / turned half round; the bar is 5
in 100 in one of the two.

| | H3 desktop | H3 Quest setting | H4 desktop | H4 Quest setting |
|---|---|---|---|---|
| before | 10.55 / 2.01 PASS | 12.04 / 0.00 PASS | 8.88 / 2.73 PASS | 8.85 / 0.00 PASS |
| after | 10.48 / 1.98 PASS | 12.05 / 0.00 PASS | 8.87 / 2.76 PASS | 8.86 / 0.00 PASS |

Last lines: "PLAY PASS: 3 pass, 0 fail" on both settings, before and after.

`hidesee`: squares of the stand-in that read, by its mean difference from what is behind it, of 255; made out is 12
squares or more by 16 or more. H3 has one place for the stand-in (2.7 m); H4 has 3 m and 6 m. Before -> after; "same" =
the same digits.

| stand-in | H3, desktop | H3, Quest setting | H4 3 m, desktop | H4 6 m, desktop | H4 3 m, Quest setting | H4 6 m, Quest setting |
|---|---|---|---|---|---|---|
| Statue | 1823 by 41.8 -> 1807 by 41.8 | 2209 by 50.2 -> 2213 by 49.8 | 22 by 20.5, same | 5 by 21.9, same, NOT made out | 55 by 17.7, same | 5 by 25, same, NOT made out |
| Lamplighter | 403 by 48.9 -> 364 by 52.4 | 565 by 42.3 -> 544 by 42.8 | 144 by 37 -> 143 by 37.1 | 40 by 31, same | 158 by 34.3, same | 41 by 28.6, same |
| Listener | 163 by 24.6 -> 161 by 24.5 | 187 by 30 -> 185 by 29.7 | 143 by 34.3 -> 143 by 34.4 | 15 by 36.4, same | 167 by 34.2, same | 23 by 30.4, same |

Last lines: "PLAY FAIL: 9 pass, 1 fail" on both settings, before and after; the one fail is H4-6m, the Statue at 6 m, a
place of your rule (2) of Dec 12, 10:54 PM MT: recorded, not cured. NO STAND-IN THAT WAS MADE OUT BEFORE IS LOST. The
Lamplighter from H3 reads in fewer squares after (39 fewer on the desktop, 21 fewer on the Quest setting) and stays far over
the bar of 12; why is in the next lines.

THE VIEW FROM INSIDE, the checker's own pictures (960 by 540), set pixel on pixel, before against after (a sum of my own,
`out/work/r261/incmp.py`):

| picture | Quest setting | desktop |
|---|---|---|
| H3, room dark, as left | 73,563 of 518,400 pixels differ (20,101 by more than 2 of 255, 1,292 by more than 16, the most 56.8); MEAN 9.5891 -> 9.5537; pixels over 16: 62,788 -> 62,848 | mean 8.0576 -> 8.0419; over 16: 55,058 -> 54,699 |
| H3, room dark, turned half round | 0 pixels differ | mean 5.6884 -> 5.6823; over 16: 10,766 -> 10,596 |
| H3, room's light on, as left | 45,025 differ (1,473 by more than 2, 4 by more than 16); mean 65.4102 -> 65.4030 | mean 62.2735 -> 62.2641 |
| H3, room's light on, turned | 0 pixels differ | mean 91.0496 -> 91.0502 |
| H4, room dark, as left | 34,947 differ (2,750 by more than 2, 296 by more than 16, the most 35.9); mean 8.3225 -> 8.3403; over 16: 46,257 -> 46,313 | mean 7.5551 -> 7.5621; over 16: 46,368 -> 46,355 |
| H4, room dark, turned half round | 0 pixels differ | mean 5.9607 -> 5.9704; over 16: 14,519 -> 14,661 |
| H4, room's light on, as left | 11,899 differ (152 by more than 2, none by more than 4.1); mean 83.9150 -> 83.9150 | mean 80.3649 -> 80.3652 |
| H4, room's light on, turned | 0 pixels differ | mean 76.7790 -> 76.7829 |

- The desktop picture has a grain that is not the same from run to run: about 375,000 of 518,400 pixels differ between the
  before and the after picture over the whole view. So I ran
  the desktop check of H3 and H4 three times on each set of files (MEASURED; as left / turned, in 100; all PASS):
  H3 BEFORE 10.55 / 2.01, 10.53 / 1.99, 10.52 / 1.98; AFTER 10.48 / 1.98, 10.51 / 2.01, 10.52 / 1.98.
  H4 BEFORE 8.88 / 2.73, 8.87 / 2.76, 8.87 / 2.70; AFTER 8.87 / 2.76, 8.90 / 2.74, 8.86 / 2.74.
  For H3 the runs of one set lie 0.03 (before) and 0.04 (after) apart, the two sets meet at 10.52 and their middle runs
  are 10.53 and 10.51: the first pair's 0.07 lies in the grain, and no change by the wardrobe is shown on the desktop. A
  change smaller than about 0.04 in 100 would not be seen in three runs: UNKNOWN below that. H4 the same (8.87 and 8.87).
  (The two runs more of BEFORE were made with 38b7f7a's five Storage files put into the tree, 8:25 to 8:31 PM MT, and the
  tip's files put back; nothing committed. Records: out/work/r261/repeat-r30-{2,3}, repeat-r30-before-{2,3}.) Your mail
  of 8:12 PM MT gives the hand-play checker's desktop rows on dd7fb4c as H3 10.55 and 2.01, H4 8.83 and 2.76 (STATED):
  the same grain.
- NOTHING OF THE WARDROBE IS DRAWN IN ANY OF THE SIXTEEN PICTURES, before or after (looked at; pictures 3 and 4).

## 5. THE LINE YOUR POINT 3 ASKS FOR ("the view as left darker"): H3 on the Quest setting. I send it before I go on.
- MEASURED: from H3 on the Quest setting the dark view as left reads 0.035 of 255 LOWER in its mean after (9.5891 ->
  9.5537), while 60 pixels MORE of it are over 16 (62,788 -> 62,848) and the checker's own digit rises by 0.01 (12.04 ->
  12.05 in 100). The Quest setting has no grain here (the turned views differ in 0 pixels), so this is a real change, small.
- WHERE IT LIES, MEASURED: all of the loss lies in the pool of the two night lights on the south wall, at the right of the
  view (columns 700 to 959: mean 23.279 -> 23.142; there 10,381 pixels are darker by more than 2 and 9,541 brighter; all 1,292
  pixels that differ by more than 16 lie in columns 762 to 901, rows 113 to 353, 878 darker and 414 brighter). THE DARK
  PART OF THE VIEW IS THE SAME: in columns 0 to 699 the mean is 4.504 before and 4.507 after, no pixel differs by more
  than 4.1 of 255, and 179 differ by more than 2. The last row of picture 3 shows the pool before, after, and the difference.
- WHY, as I read it (not proven): the room's light was baked anew with the wardrobe's 128 triangles for 10, and its sheet
  packed anew (its bytes changed: section 11); the pool's soft edge on the wall falls on other texels. The wardrobe itself is
  not in the view. H4's view shows the same kind of change the other way: 296 pixels brighter by more than 16 in the lamp's
  pool by the door D6 (columns 235 to 283, rows 134 to 202), mean 0.018 higher.
- The Lamplighter's stand-in from H3 stands before that pool (looked at in the checker's own pictures of `hidesee`, which
  I do not send; picture 3 has no stand-in): its squares fall from 565 to 544 on the Quest setting, the bar is 12.
- HOW I READ IT: NOT WORSE BY THE CHECKER'S ROW (the digit is up, every stand-in is made out as before), DARKER BY 0.035 OF
  255 IN THE MEAN, in the lit part only. I cure nothing with a lamp and tune nothing. You wrote "stop and send it with a line
  before going on": this is that line, sent with the bundle. I go on to the corridor in my own files (not committed until
  its rows are taken) and stop at once if you say this is worse. If you rule it worse: the one cure I know without a lamp is
  to put the plain solid back (the commit reverted), which I do on your word.

## 6. The room from outside: stills on the Quest setting, 1600 by 900, before -> after. All MEASURED.
| view (eye) | flashlight on: mean, in 100 over 16 | flashlight off: mean, in 100 over 16 | calls on / off | triangles on / off |
|---|---|---|---|---|
| the measure point (12.5, 1.62, 0.6) | 16.40 -> 16.40, 24.69 -> 24.69 | 12.00 -> 12.00, 9.66 -> 9.65 | 144 -> 144 / 127 -> 127 | +354 / +236 |
| the front from 14.3, 1.62, 5.2 | 20.56 -> 20.56, 35.01 -> 35.08 | 15.47 -> 15.48, 22.14 -> 22.16 | 116 -> 116 / 100 -> 100 | +354 / +236 |
| the front from 1.25 m (14.45, 1.62, 7.6) | 18.07 -> 17.80, 29.20 -> 29.07 | 12.72 -> 12.71, 16.27 -> 16.30 | 62 -> 62 / 55 -> 55 | +354 / +236 |
| the south side from 13.9, 1.62, 9.5 | 15.72 -> 15.68, 21.27 -> 21.39 | 13.17 -> 13.17, 14.36 -> 14.35 | 58 -> 58 / 52 -> 52 | +354 / +236 |
| the top from 14.3, 1.62, 5.6 | 21.21 -> 21.26, 26.23 -> 26.28 | 13.78 -> 13.78, 8.67 -> 8.70 | 105 -> 105 / 94 -> 94 | +354 / +236 |

- No draw call more in any of the ten stills. The room's file has 2,890 -> 3,008 triangles (118 more: the wardrobe's 128
  for the plain solid's 10), all in the part `storage_wood` (204 -> 322); 354 and 236 are 118 three times and twice (the
  picture and the shadow maps that draw it, as I read the sums; which map draws it is not proven).
- The room from its measure point with the flashlight off: mean 12.00 -> 12.00, share over 16 9.66 -> 9.65. The room did
  not get lighter or darker by anything I set.
- From 1.25 m with the flashlight on the mean falls by 0.27 (18.07 -> 17.80): the sunk panels and their slopes take the
  flashlight at other angles than the flat face did. Nothing was tuned for it.

## 7. Sight: the wardrobe stops every line the map's outline stops. MEASURED on the built file with `out/work/r19/rays.py`.
- Lines that pass more than 3 cm inside the outline under 1.75 m (your measure ruling of 11:39 AM MT): 6,050 cast, 0 pass.
- Lines from 2 mm inside: 6,333 cast, 0 pass; from 1.1 cm: 6,230 cast, 0 pass.
- The deepest the body stands inside its outline under 1.75 m: 1.2 cm (the panels' fields), by design.
- Kind 2 ruling: closed to the outline to 1.75 m at the least (here to 2.04 m), shaped only above that and on its faces.
- The other fifteen pieces of the room: at 3 cm 0 pass, as before. Their lines from 2 mm are the same before and after
  (`crate_pile` 101 pass, `sheeted0` 6, `sheeted1` 3, `sheeted3` 10, `sheeted4` 7: known, said
  before; those pieces were not changed).

## 8. What needs a ruling, and REQUEST lines
1. THE LINE OF SECTION 5: H3's dark view as left on the Quest setting is 0.035 of 255 lower in its mean, in the lamps' pool
   only; the checker's digit is 0.01 higher; no stand-in is lost. I read it as not worse and go on. Say so if that is wrong.
2. THE LAMPLIGHTER FROM H3 reads in fewer squares (403 -> 364 desktop, 565 -> 544 Quest setting; the bar is 12). Recorded.
3. A HEAD THAT LEANS 0.23 M OR MORE in the wardrobe has the bottom slopes of the two lower panels before it, at its feet
   (section 3). They can be made plain (the lower panels' bottom edge a step outside instead of a slope, or the lower
   panels left out) in a later bundle if you rule so; I did not build the room a third time for it.
4. NO KNOB AND NO FOOT, because of the outline (section 3): for the quality round, unless you rule otherwise.
- I have no REQUEST. No file but Storage's five is touched.

## 9. The pictures (each looked at 480 wide, at full size part by part, and brightened four times)
1. `rooms-c-21-1-wardrobe-flashlight-on.jpg`: the wardrobe from the room, from 1.25 m, its south side and its top,
   flashlight on, Quest setting, before and after.
   SEEN: before, a flat brown box. After, from 1.25 m the two doors read: the groove and the panels' edges as darker upright
   bars, and the lower sloped edge of the right door's upper panel shines bright under the flashlight. From farther off the
   panels read only as faint upright bands and the frieze and cornice as a small step at the top. IT IS STILL MOSTLY A BOX.
   Brightened, the flashlight's circle clips to white.
2. `rooms-c-21-2-wardrobe-flashlight-off.jpg`: the same front and the room from its measure point, flashlight off, before
   and after, and each brightened four times.
   SEEN: as drawn the wardrobe is a dark block in both; the doors do not read without the flashlight. Brightened, the
   stepped top reads against the wall and nothing else of the shaping does.
3. `rooms-c-21-3-inside-H3.jpg`: the checker's own pictures from inside H3: room dark and room's light on, as left and
   turned half round, before and after, Quest setting and desktop (sixteen cells); and a last row: the lamps' pool at the
   right of the dark view on the Quest setting before, after, after brightened, and after minus before (green lighter, red
   darker, four times).
   SEEN: nothing of the wardrobe in any cell. Dark, as left: at the right the two night lights on the south wall (two
   slanted lenses) and their pool on the wall; a rack and a shelf near black at the left. Turned half round: a flat dark
   field (the west wall). With the light on: the back of the rack before the eyes is near BLACK-BLUE under a lit room,
   before and after alike (not from this change; the same kind of thing as the altarpiece's sides in the Workshop, cause
   UNKNOWN). In the last row the pool's soft edge has another shape after: red and green patches side by side, and a small
   pale spot left of the lower lamp's box that was not there before. The band above and below is the game's own frame.
4. `rooms-c-21-4-inside-H4.jpg`: the same sixteen cells from inside H4 (the sheeted figure).
   SEEN: before and after look alike. Dark, as left: the door D6 with its night light at the left, racks as dark blocks,
   a pale patch on the floor; turned: near black, brightened the rounded heads of three sheeted figures. With the light on,
   as left: a rack's side near BLACK at the right edge; turned: the sheeted figures pale, and at the left a near BLACK
   upright slab between two of them (the dark side of a figure or of a rack: which, I did not look into; UNKNOWN). On the
   desktop the dark cells are grainy when brightened.

## 10. The six checks, once, on 2468cee (`build` 7829474 and this one commit)
ALL SIX RAN ON 2468cee (one commit on `build` 7829474, which holds `rooms-c-20` and `rooms-b-27`), one run each, 7:42:07 PM MT to 8:19:30 PM MT, Dec 13. MEASURED.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 57 s, ended 7:43:04 PM MT; the five hashes 110a6fcc62e4f66d, 55bfd377f8c65a50, 691d58a0a4c259b6, b58ac4ac1c157b17, ef51b765732632c1: the five of the brief, the same as on dd042f6.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 122 s, ended 7:45:06 PM MT.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  1554 tracked files, none over 50 MB; no keys or handles in the repo; free disk  11.6 GB free; configs  showcase.json and rules.json read).
The last three with `data/rooms.json` folded in my clone only (that one file changed, not committed; `out/` put back before the fold):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 627 s, ended 7:55:34 PM MT; 46 rows, every row "under".
  Set against my run on dd042f6 for `rooms-c-20` (NOT the same base: between dd042f6 and this commit lie the merges of `build` up to 7829474, in which the files of six other rooms differ (Armour hall, Loading dock, Great Hall, Lobby, Paintings, Restrooms: MEASURED with `git diff --name-only`) and files of the game and of the tools, so not every change is this commit's): rows that are new: none; rows gone: none. Calls, calls in the shadow map, the frame's calls, programs, textures, megabytes of texture, geometries: DIFFER in 2 rows: storage quest: calls 41 -> 42, frameCalls 72 -> 74; storage desktop: calls 57 -> 58.
  Triangles of one eye, rows that moved, by how many more: +312 at dock (desktop), dock (quest); +320 at start (desktop), start (quest); +1060 at plant (desktop), plant (quest), staff (desktop), staff (quest); +1178 at workshop (desktop), workshop (quest); +1194 at court-arch (desktop), court-arch (quest), court-se (desktop), court-se (quest); +1412 at line-galleries (desktop), line-galleries (quest); +1556 at hall-arch (desktop), hall-arch (quest); +1724 at corridor (desktop), corridor (quest); +1732 at hall-air (desktop), hall-air (quest); +1802 at office (desktop), office (quest); +1850 at armour (desktop), armour (quest); +2116 at hall-corner (desktop), hall-corner (quest); +2708 at storage (desktop), storage (quest); +2862 at line-north (desktop), line-north (quest); +3464 at antiq (desktop), antiq (quest); +3822 at rest (desktop), rest (quest); +4136 at court-nw (desktop), court-nw (quest); +4344 at line-court (desktop), line-court (quest), lobby (desktop), lobby (quest), paintings (desktop), paintings (quest); +4696 at court-west (desktop), court-west (quest). The whole game as the tool counts it: quest 261,109 -> 266,117; desktop 871,106 -> 876,114. Other fields that moved: vertexMB 13.6 -> 13.9 in 23 rows (every Quest setting row); vertexMB 38 -> 38.2 in 23 rows (every desktop row).
  `storage`, Quest setting: calls 41 -> 42, of them shadow 10 -> 10, the frame of two eyes 72 -> 74 calls (budget 200) and 75,304 -> 80,026 triangles, triangles of one eye 49,008 -> 51,716, programs 36 -> 36, textures 49 -> 49, megabytes 219.8 -> 219.8: "under".
  `storage`, desktop: calls 57 -> 58, of them shadow 10 -> 10, triangles of one eye 49,024 -> 51,732, programs 40 -> 40, textures 66 -> 66, megabytes 411.3 -> 411.3: "under".
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 557 s, ended 8:04:51 PM MT. In brackets the run on dd042f6. Quest setting: programs at ready and at dawn 277 and 277 (277 and 277), geometries 157 (157), textures 55 (55), the same pictures with and without the loading step: yes, errors 0, the loading step 44,382 ms (44,715), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". desktop: programs at ready and at dawn 162 and 162 (162 and 162), geometries 166 (166), textures 72 (72), the same pictures with and without the loading step: yes, errors 0, the loading step 30,465 ms (29,199), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.".
- `npm run feed`: last line "FEED PASS", exit 0, 879 s, ended 8:19:30 PM MT; its 10 check lines: 10 `"ok": true`, 0 false. The cameras, mean and share over 16 of 255, in brackets the run on dd042f6 where the picture is not the same: 1 Lobby 74.3 and 99.5 (74.4 and 99.7); 2 Great Hall 35 and 89.3 (32.3 and 85.3); 3 Armour hall 74.9 and 96.7 (75 and 96.7); 4 Sculpture court 48.7 and 95.2 (48.7 and 95.2); 5 Antiquities 47.4 and 91.9 (47.4 and 91.9); 6 Paintings 47 and 94.3 (47.2 and 94.2); 7 Service corridor 62.8 and 99.7, the same picture by the tool's hash; 8 Storage 76.1 and 99.9 (76.1 and 99.9); 9 Loading dock 51.8 and 96.7 (48.2 and 97.7).
  The feed's pictures set pixel on pixel against my run on dd042f6 (luminance; MEASURED with a sum of my own): camera 1: 4638 of 56960 pixels differ by more than 2 of 255, 384 by more than 16, the most 79.6; mean 74.43 -> 74.32; camera 2: 41876 of 56960 pixels differ by more than 2 of 255, 486 by more than 16, the most 119.0; mean 32.32 -> 34.98; camera 3: 3246 of 56960 pixels differ by more than 2 of 255, 162 by more than 16, the most 165.3; mean 75.03 -> 74.90; camera 4: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.7; mean 48.66 -> 48.66; camera 5: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.2; mean 47.40 -> 47.40; camera 6: 4732 of 56960 pixels differ by more than 2 of 255, 78 by more than 16, the most 29.1; mean 47.19 -> 46.98; camera 7: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 62.82 -> 62.82; camera 8: 2070 of 56960 pixels differ by more than 2 of 255, 27 by more than 16, the most 26.2; mean 76.11 -> 76.06; camera 9: 55700 of 56960 pixels differ by more than 2 of 255, 8847 by more than 16, the most 194.7; mean 48.20 -> 51.84.
- CAMERA 8 (Storage) in the feed, 320 by 178: the 2,070 pixels that differ by more than 2 lie on the floor and on the end of a rack in the lower half (rows 51 to 177, columns 0 to 241); the 27 by more than 16 lie in columns 167 to 231, rows 53 to 123 (17 brighter, 10 darker). MEASURED, and looked at side by side with the difference drawn. As I read it this is the room's light baked anew with the wardrobe (section 5), and the base is not the same either; which share is which is UNKNOWN. The check's own lines are all ok.
- A MISTAKE OF MINE, SAID PLAINLY: from 7:50:50 to 7:51:05 PM MT, while `npm run measure` ran, I started `npm run still -- --help` to read the still tool's options; it does not print help, it starts the tool (a browser and the game's page). I stopped it after about 15 seconds; it wrote no picture and changed no file (`git status`, MEASURED). So for 15 seconds two heavy jobs ran at once, against my own rule. What `measure` reports are counts (calls, triangles, programs, textures, megabytes), not times; the run took 627 s (625 s for `rooms-c-20`), exit 0, 46 rows, every row "under", and the rows of Storage are the ones you named at 6:28 PM MT (42 and 58 calls, the frame 74). I see no row that it disturbed; that it disturbed none is not proven. I did not run the check a second time (once a bundle); say so if you want it run again.

## 11. Bytes and builds
- `pipeline/blender/rooms/storage.py` 17,342 -> 23,535 bytes; `data/rooms/storage.json` 2,457 -> 2,471 (its list
  `own_furniture` has 16 names now, `wardrobe` new; the hashes and bytes of the three built files);
  `public/rooms/storage.glb` 253,092 -> 263,240 (sha256 74b106f9 -> a957265d); `storage_light.exr` 957,182 -> 957,882
  (3d202c0f -> f3b0f5cc); `storage_air.exr` 23,519 -> 23,523 (eb4bc4b5 -> d2a322ee). Built in 47.0 s (7:20 PM MT), exit 0.
- THE SECOND BUILD into another folder (the README's line with `--out`), 45.5 s, 7:21 PM MT: `cmp` says all three built
  files are byte for byte the same as the committed ones. MEASURED.
- The parts are the four the room had (floor, metal, plaster, wood). The light's sheet is 512 by 512 with 64 samples, as before.
- R220: `room.py` is the blob I built rooms-c-18, rooms-c-19 and rooms-c-20 with; I took no new one. The other four rooms
  were not built again.
- `BUILD` 606cd11 HAS A NEW `room.py`, BLOB ee13185d (play-36: its one change is in the function `crate`, three boards out
  for the court's H14; MEASURED with `git diff 7829474 origin/build -- pipeline/blender/room.py`: 5 lines in, 1 out). That
  function runs only for a room that is not rough (`if not ROUGH and ...`, read in the file), and my five rooms are rough.
  MEASURED all the same: A THIRD BUILD OF STORAGE WITH BLOB ee13185d (a work tree of 606cd11 beside my clone, with the five
  Storage files of 2468cee put in, `--out` to another folder, 47.1 s, exit 0, ended 8:32:47 PM MT) GAVE THE SAME BYTES in
  all three built files (`cmp`). So the room need not be built again on 606cd11. My other four rooms I did not build with
  ee13185d: UNKNOWN by measure, the same reading of the file holds for them.

## 12. Open under my name (carried), and what I do next
- Carried: camera 7's bright strip; the tank's bands; the head and shoulders of Storage's sheeted figures; Storage's doubled
  lamp from the wardrobe and lamp 3's stepped cone; Storage's 5 m place of mine under the bar on the Quest setting; the lit
  gap of the Plant room; the pale block in camera 8's picture; H9 at 6 m at the bar; H4, H5, H6 at 6 m for the Statue; the
  three spots under the bar of `hides` (H5 on the Quest setting, H8 on both, H9 on the Quest setting: cured as you ruled at
  7:06 PM MT, H8 and H9 with the next bundle, H5 after the locker); the altarpiece's black sides in the Workshop (a quarter of
  an hour's look when I next build the Workshop); the booth's collar and strips (known, ruled); R275 with the hand-play checker.
- New with this mail: section 8's four points; the rack's near black back with the room's light on from H3 (picture 3).
- NEXT, without waiting: the corridor's two cupboards (H8, H10) as `rooms-c-22`, closed to the outline, with at most one
  more small night light for H8 and one for H9 in the view the game leaves (they stand 22 m apart, so one lamp cannot serve
  both: MEASURED from the map's places), the trolley as it is; the rows before and after on both settings and the corridor's
  still from its measure point with the flashlight off. Then the Staff room's locker (H6), then the lamp for H5.
