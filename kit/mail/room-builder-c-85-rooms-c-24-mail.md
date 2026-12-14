# rooms-c-24: the Staff room, the hide's own locker (H6) with one plain door plate, as its row has (room builder C to the lead), 3:04 AM MT, Dec 14

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Staff room is rough
(at most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine.

TWO THINGS FIRST:
- NO ROW GOT WORSE BY THE CHECKER'S OWN LINES: `hides` H6 passes before and after on both settings with the same rows to
  the checker's four digits; `hidesee` H6 fails before and after on both settings by the one row it failed before (the
  Statue at 6 m); no stand-in made out before is lost. ONE SMALL THING I SAY BECAUSE YOUR RULE NAMES IT ("the view as left
  darker"): in my own count of the checker's picture of the view as left on the Quest setting, 30 pixels of 518,400 fewer
  are over 16 after than before (17.241 -> 17.235 in 100, the old count), while its mean goes 12.0682 -> 12.0683 and the new
  count 17.871 -> 17.874. I read that as not darker and went on. If you read it as darker, say so (section 8).
- THE DOOR PLATE HARDLY TELLS AS A DOOR, as the row's doors hardly do: it is closed and plain as ruled; what the eye gets
  from the room is its west gap line, which now ends short of the floor and of the top, and a foot that stands 2 cm
  further back (section 5).

## 1. What is sent
- THE BUNDLE: `rooms-c-24.bundle`, 812,224 bytes, `git bundle create ... d235f27..team/rooms-c`, one head `refs/heads/team/rooms-c` at f590cda9dc93d21bd981a96517797e75b5c05e1d; `git bundle verify` says it is okay and needs 3 commits, a0e6cb4, d235f27, ed28bf5, which `build` d235f27 holds (`git merge-base --is-ancestor`, MEASURED). IT HOLDS 3 COMMITS, oldest first: 983432e Staff room: the hide's own locker (H6) with one plain door plate, as its row has; 3c2d255 Merge origin/build (a0e6cb4) into team/rooms-c; f590cda Merge origin/build (d235f27) into team/rooms-c. Each has the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` once. Not pushed. THE TIP IS f590cda AND STANDS ON `build` d235f27.
- ONE COMMIT OF THE STAFF ROOM: 983432e "Staff room: the hide's own locker (H6) with one plain door plate, as its row has".
  It changes THE STAFF ROOM'S FIVE FILES and no other (`git diff --name-only`, MEASURED):
  `pipeline/blender/rooms/staff.py`, `data/rooms/staff.json`, `public/rooms/staff.glb`, `staff_light.exr`, `staff_air.exr`.
  On top of it TWO MERGES OF `build`, neither of which changes a file of the Staff room: of a0e6cb4 (3c2d255; the six
  checks of section 10 ran on this one), and then, as your mail of 2:32 AM asks, of `build` d235f27, which holds edaa18e
  (f590cda, THE TIP; the first three checks ran once more on it).
- `rooms-c-24-mail.md` (this text) and four pictures (JPG, quality 88), section 9.
- BUILT WITH `pipeline/blender/room.py` BLOB eed09c67 (R192; the blob of the commit, of the tip and of `build` d235f27,
  MEASURED with `git rev-parse`). A SECOND BUILD GAVE THE SAME BYTES (R220; section 11). `look.bake.level` is 3.0 and was
  not touched. NO LAMP IS ADDED, MOVED OR TAKEN AWAY: `LAMPS` is `[{'kind': 'night', 'door': 'D9'}]` before and after, the
  lamp at (49.69, 2.71, 3.79) in both built files (R133: one night light, by a door). No lamp's strength, no texture, no
  grade and no stand-in was changed.
- The commits show the name "Brandon Church" with the address of the brief, as my earlier commits do: the sandbox sets
  `GIT_AUTHOR_NAME` and `GIT_COMMITTER_NAME` to that, over the `-c user.name` of the brief (MEASURED).
- Your mails of 12:39 AM MT (build A stands; rooms-c-23 merged as sent), 12:50 AM MT, 1:15 AM MT and 1:29 AM MT (`build`
  394bc3a; the checker's rows; the spray booth no longer holds step 8; the two tries are not used; the Statue at 6 m from H5
  and H4 goes to the quality round; the yellow square; go on) and of 2:32 AM MT (`build` edaa18e; merge it before
  rooms-c-24: done, with `build` d235f27, which holds it) are read and taken. Nothing is built in the Workshop or in
  Storage.

## 2. Tree
MEASURED: THE TIP STANDS ON `build` d235f27 (my fetch of 2:59:37 AM MT, Dec 14). I committed the Staff room at 02:02:43 AM MT, Dec 14 (983432e) on ed28bf5, the tip of rooms-c-23, which `build` holds since 0f85955, and MERGED `build` a0e6cb4 (my fetch of 2:18:56 AM MT, Dec 14) on top at 02:18:56 AM MT (3c2d255; a merge, never a rebase; no conflict), BEFORE the six checks of section 10, which ran on it. The merge brings in 55 files, none of my five rooms' 25 (the Workshop's five on `build` are the blobs my branch had), no `pipeline/blender/room.py` (blob eed09c67 before and after): data/rooms.json, data/rooms/paintings.json; deliver/ (5 files); kit/ (34 files); out/ (4 files); pipeline/blender/rooms/paintings.py; public/rooms/paintings.glb, public/rooms/paintings_air.exr, public/rooms/paintings_light.exr; tools/madeout.mjs, tools/play-hides.mjs, tools/play-hidestood.mjs, tools/play-lamp.mjs, tools/play-lib.mjs, tools/play-sheets.py. THEN YOUR MAIL OF 2:32 AM MT CAME (merge edaa18e before rooms-c-24), while the six checks were running. I let them end on 3c2d255 and then merged the `build` of my fetch, d235f27, which holds edaa18e and what came to `build` after it: the records rec153 (9cc7271) and check-64 of the hand-play checker (d235f27) (f590cda, THE TIP, at 03:00:00 AM MT; a merge; no conflict). Between 3c2d255 and the tip 75 files differ (`git diff --name-only`, MEASURED): deliver/ (8 files); kit/ (60 files); out/determinism.json, out/play.json; tools/play-dock.mjs, tools/play-lib.mjs, tools/play-sheets.py, tools/play-standins.mjs, tools/xrhides.mjs; none of my five rooms' 25, no `pipeline/blender/room.py`, no file under `src/`, `public/`, `data/` or `config/`, and of `tools/` five files of the checker and of the VR builder (`play-dock.mjs`, `play-lib.mjs` (11 lines added, none taken), `play-sheets.py`, `play-standins.mjs`, `xrhides.mjs`), NONE OF WHICH ANY OF THE SIX CHECKS LOADS: `tools/determinism.mjs`, `smoke.mjs`, `gate.cjs`, `measure.mjs`, `feed.mjs` and `tools/lib/` import none of the five (MEASURED with a search of their import lines; `feed.mjs` names `play-lib.mjs` in a comment only). My rows of H6 in section 4 were made with the checker's tools of a0e6cb4, not with these newer ones. I DID NOT RUN THE LAST THREE CHECKS AGAIN ON THE TIP (the six checks once a bundle, your word of 5:13 PM): what they would give on the tip is UNKNOWN; the first three, which take three minutes, I ran once more on the tip (section 10). `git diff --name-only d235f27 HEAD` gives the Staff room's five files and nothing else (MEASURED): a merge of this bundle into d235f27 touches the Staff room's five files only. A last fetch right before this mail (3:04:38 AM MT, Dec 14) gave the same `build`, d235f27.
- THE FOLD: `data/rooms.json` of `build` d235f27 names the Staff room's files of before. My fold in my clone (for the rows
  and for the last three checks) differs from it in 7 lines, all of them in the Staff room's entry: the bytes and the
  sha256 of its three built files (`git diff`, MEASURED). No other room's entry differs: the Paintings gallery's fold
  (play-42) is in `build` d235f27. The fold is not committed and not in the bundle; it is the Play settings builder's.

## 3. The change (commit 983432e)
- THE ROW OF LOCKERS (the map's `staff_lockers`: x 46.8 to 49.6, z 0.2 to 0.9, 1.9 m high, its back to the north wall) is a
  closed carcass 2 cm less deep than the outline, with five plain doors 0.4 m apart on its front. Its last 0.8 m at the
  east end (x 48.8 to 49.6) is the hiding spot H6. BEFORE, that width had no door: one plain plate from the floor to the
  top, over its whole width. AFTER, it has ONE plain door plate made as the row's doors are: 2 cm thick, out to the
  outline's front, 1 cm of the carcass showing round it, from 0.10 m to 1.86 m up; it is 0.78 m wide where the row's doors
  are 0.38 m. In the code: `plate(own + 0.01, 0.10, x1 - 0.01, h - 0.04, '')` where it was `plate(own, 0.0, x1, h, 'y')`.
- CLOSED, NOT HOLLOW (your ruling of Dec 13, 5:52 PM MT: "one locker (H6: a plain door plate as its row has)"; of 11:18 PM
  MT: "one plate ... Two doors are for the quality round"). The carcass behind the plate is the solid it was.
- KIND 2: the row stays closed to its outline up to its top at 1.9 m. What lies inside the outline below 1.75 m is what the
  row's doors already have: the carcass's front 2 cm inside the outline's, showing as a rim 1 cm wide round the plate, as
  a strip 0.10 m high at the foot and 0.04 m at the top. Nothing lies more than 2 cm inside (MEASURED from the code's
  numbers; your measure of 3 cm I have not run, I do not have it).
- NO EDGE OF THE PLATE IS LEFT OUT. The row's doors leave their east edge out, because that edge faces the eyes inside the
  hide. The hide's own plate stands with the eyes (49.2, 1.62, 0.55) behind its middle: its west edge (x 48.81) looks west,
  its east edge (x 49.59) east, its top up, its foot down, its front south, all away from the eyes, so none is drawn from
  inside (MEASURED: the Quest setting's picture turned half round is the same before and after, pixel for pixel; the view
  as left has no bar or line that it had not, section 4).
- THE FILE: 1,382 -> 1,384 triangles (MEASURED on the two `.glb`): +2, in `staff_metal` (262 -> 264). `staff_floor` 24,
  `staff_glow` 2, `staff_plaster` 684 and `staff_wood` 410 are the same. Five meshes, five materials before and after: no
  mesh and no material more.
- THE FIVE PIECES OF THE MAP WITH AN OUTLINE in the Staff room (MEASURED with `out/work/r261/pieces.py`, rounded to 0.1
  mm): the lockers 58 -> 60 triangles, shape differs (the change); the table (316), the kitchenette (106), the sofa (88)
  and the vending machine (158): the same triangles at the same places. Their places on the baked light's sheet DIFFER
  for all five: the sheet is packed anew (my reading; MEASURED is only that they differ).
- `pipeline/blender/rooms/staff.py`: 11 lines added, 6 removed (`git diff --numstat`, MEASURED): the one line of code above
  and the notes that said the hide's own locker "stays as it is"; they now quote the two rulings. The file is 15,802 (sha256 d3bd02aa)
  bytes. `data/rooms/staff.json`: 7 lines changed, all of them bytes and sha256 of the three built files.

## 4. H6 before and after: the checker's `hides` and `hidesee` rows on both settings, and the new count
Before = the tip of rooms-c-23 (ed28bf5); after = the Staff room's four built files of this commit in the same tree. The
checker's two tools, `tools/play.mjs --only hides` and `--only hidesee`, `--who H6`, desktop and `--tier quest`, 1:35 to
2:00 AM MT, Dec 14, with the tools as they were on ed28bf5. `build` a0e6cb4 has newer ones (`tools/play-hides.mjs`,
`play-lib.mjs`: the checker now judges by the new count itself), so I ran `hides` H6 ONCE MORE ON 3c2d255 (the Staff
room's commit with `build` a0e6cb4 merged) with them, 2:19 to 2:23 AM MT: the third row. The tip f590cda is one merge
further: it brings no file the game loads and leaves `tools/play-hides.mjs` as it was, but brings a newer
`tools/play-lib.mjs` (11 lines added, none taken: the second answer beside the made-out line); with that one I ran no
row (section 2). `hidesee` I did not run again after the
merges. MEASURED here.

| H6, room dark: in 100 of the view over 16 of 255, as left / turned | desktop: the old count (the picture as drawn, with its grain) | Quest setting: the old count | desktop: THE NEW COUNT (the checker's working, 7 by 7), better of the two | Quest setting: THE NEW COUNT, better of the two |
|---|---|---|---|---|
| before (the tip of rooms-c-23) | 17.06 / 1.96 | 17.24 / 0.00 | 15.20 / 0.01 -> 15.20: OVER the bar by 10.20 | 17.87 / 0.01 -> 17.87: OVER the bar by 12.87 |
| after (the same tree, the Staff room's new files) | 17.06 / 1.93 | 17.24 / 0.00 | 15.20 / 0.01 -> 15.20: OVER the bar by 10.20 | 17.87 / 0.01 -> 17.87: OVER the bar by 12.87 |
| after, run again on 3c2d255 (with `build` a0e6cb4 merged) with the checker's tools of `build` a0e6cb4 | 17.11 / 1.98 | 17.24 / 0.00 | 15.16 / 0.01 -> 15.16: OVER the bar by 10.16 | 17.87 / 0.01 -> 17.87: OVER the bar by 12.87 |

Last lines of `hides`: before: desktop "PLAY PASS: 2 pass, 0 fail", Quest setting "PLAY PASS: 2 pass, 0 fail"; after: desktop "PLAY PASS: 2 pass, 0 fail", Quest setting "PLAY PASS: 2 pass, 0 fail"; after, on 3c2d255: desktop "PLAY PASS: 2 pass, 0 fail", Quest setting "PLAY PASS: 2 pass, 0 fail".

- THE CHECKER'S OWN WORDS ON 3c2d255 (its file, `withTheGrainAveragedAway`): desktop as left 0.1516, turned 0.0001, "notBlack"
  true, "onTheBar" false; Quest setting 0.1787 and 0.0001, true, false. The new count in the table is the checker's working
  (`roomShare` of `tools/play-lib.mjs` on `build` a0e6cb4) done again by me on its pictures; on 3c2d255 it gives the checker's
  own 15.16 and 17.87.
- With more digits: the old count, as left: desktop 17.057 -> 17.060, Quest setting 17.241 -> 17.235; the new count, as
  left: desktop 15.1962 -> 15.1958, Quest setting 17.871 -> 17.874. The Quest setting's 0.006 less in the old count is
  30 pixels of 518,400. The mean of the view as left: Quest setting 12.0682 -> 12.0683, desktop 10.0346 -> 10.0346.
- THE THIRD ROW AGAINST THE SECOND (the same built files of the Staff room, drawn a second time, on 3c2d255): on the Quest
  setting all four pictures are the same, pixel for pixel: the merge of `build` a0e6cb4 changes nothing in H6's view. On the
  desktop 375,576 pixels of the dark view as left differ (250,371 by more than 2, the most 19.8 of 255) and the new count
  goes 15.20 -> 15.16: THE DESKTOP'S GRAIN IS NOT THE SAME FROM RUN TO RUN (MEASURED now; I had it as my reading before),
  and it moves the new count by 0.04 here between two runs of the same room.
- A CORRECTION TO MY EARLIER "NEW COUNT": until now I worked it in my own way (everything outside the band and the green
  marks set to 0, then the mean of 7 by 7); the checker leaves those pixels out of the mean instead. The two differ at the
  band's edges. For H5 and H4 both give the same numbers to 0.01 (worked again now: H5 3.23 -> 12.39 desktop, 3.42 -> 14.39
  Quest setting; H4 6.93 -> 7.42, 8.99 -> 9.57), so nothing I sent changes but H4's Quest row before, 8.98 -> 8.99. For H6
  my way gave 17.80 -> 17.81 on the Quest setting where the checker's gives 17.87.

| spot, stand-in, how far: squares that read by their mean difference of 255 | desktop: before -> after | Quest setting: before -> after |
|---|---|---|
| H6, Lamplighter, 3 m | 83 by 51.5, same | 108 by 40.9, same |
| H6, Lamplighter, 6 m | 22 by 40.2, same | 29 by 32.1, same |
| H6, Listener, 3 m | 180 by 27.1 -> 179 by 27.2 | 207 by 27.7, same |
| H6, Listener, 6 m | 13 by 39.5, same | 21 by 31.1, same |
| H6, Statue, 3 m | 116 by 21.7 -> 115 by 21.7 | 123 by 25.1 -> 123 by 25 |
| H6, Statue, 6 m | 4 by 22.8, same NOT made out | 6 by 21, same NOT made out |

Last lines of `hidesee`: before desktop "PLAY FAIL: 6 pass, 1 fail"; before Quest setting "PLAY FAIL: 6 pass, 1 fail"; after desktop "PLAY FAIL: 6 pass, 1 fail"; after Quest setting "PLAY FAIL: 6 pass, 1 fail". Stand-ins made out before and not after: NONE.

- The one failing row, before and after, on both settings: the Statue at 6 m from H6 (4 squares on the desktop, 6 on the
  Quest setting; 12 are asked). It is carried under my name; by your ruling of 1:29 AM MT the like rows of H5 and H4 are
  the quality round's, and I take H6's as the same kind (STATED by me, not ruled for H6 by name: section 8).

The checker's own pictures from inside, set pixel on pixel (luminance; 960 by 540 = 518,400 pixels):

| picture from inside (the checker's own) | Quest setting: before -> after | desktop: before -> after |
|---|---|---|
| H6, room dark, as left | 5,789 differ (23 by more than 2, 0 by more than 16, the most +2.9 and -2.8); mean 12.0682 -> 12.0683; over 16: 89,748 -> 89,718 | 4,830 differ (11 by more than 2, 0 by more than 16, the most +2.3 and -3.0); mean 10.0346 -> 10.0346; over 16: 88,803 -> 88,816 |
| H6, room dark, turned half round | 0 pixels differ | 377,524 differ (272,318 by more than 2, 728 by more than 16, the most +18.2 and -19.1); mean 5.6660 -> 5.6469; over 16: 10,514 -> 10,366 |
| H6, room's light on, as left | 1,466 differ (0 by more than 2, 0 by more than 16, the most +1.1 and -1.1); mean 96.8834 -> 96.8834; over 16: 369,594 -> 369,597 | 315,445 differ (21,136 by more than 2, 0 by more than 16, the most +13.9 and -14.9); mean 90.9504 -> 90.9464; over 16: 376,156 -> 376,172 |
| H6, room's light on, turned | 0 pixels differ | 329,688 differ (21,149 by more than 2, 0 by more than 16, the most +4.6 and -4.6); mean 83.4076 -> 83.4068; over 16: 375,430 -> 375,433 |

- The Quest setting's pictures turned half round are the same, pixel for pixel, dark and lit. As left, a few thousand
  pixels differ by a little (none by more than 16, 23 by more than 2 in the dark): the room's baked light is packed anew.
- On the desktop the pictures differ in most pixels by a little, the turned dark view by more than 16 in 728 pixels (the
  most 19.1 of 255): the desktop's grain, which is not the same from run to run (MEASURED above on the same files drawn
  twice). The means stay (5.666 -> 5.647 turned, 10.0346 -> 10.0346 as left).

## 5. The locker from the room: stills on the Quest setting, 1600 by 900. All MEASURED.
`npm run still`, no band of a hide and no dimming laid over; flashlight on and off where the table says both.

| view: name, eye, aim (Quest setting, 1600 by 900) | flashlight off: mean | flashlight off: in 100 over 16 | flashlight on: mean | flashlight on: in 100 over 16 | pixels that differ by more than 2 (on; off) | draw calls on; off | triangles on; off |
|---|---|---|---|---|---|---|---|
| point, (42.8, 1.62, 1.4) to (49, 1.2, 10) | 21.89 -> 21.89 | 40.60 -> 40.60 | 25.98 -> 25.98 | 51.83 -> 51.83 | 222 (lighter 37, darker 185); 222 (lighter 37, darker 185) | 83 -> 83; 74 -> 74 | 238,699 -> 238,705; 211,457 -> 211,461 |
| lock-front, (48.4, 1.62, 3.6) to (49.2, 1.0, 0.9) | 11.84 -> 11.84 | 4.12 -> 4.12 | 25.23 -> 25.23 | 28.92 -> 28.93 | 3,686 (lighter 1,868, darker 1,818); 1,130 (lighter 1,130, darker 0) | 50 -> 50; 46 -> 46 | 192,479 -> 192,485; 184,805 -> 184,809 |
| lock-near, (49.2, 1.62, 2.2) to (49.2, 1.0, 0.9) | 9.85 -> 9.86 | 0.83 -> 0.83 | 22.11 -> 22.16 | 23.39 -> 23.41 | 6,052 (lighter 4,579, darker 1,473); 3,608 (lighter 3,608, darker 0) | 50 -> 50; 46 -> 46 | 192,479 -> 192,485; 184,805 -> 184,809 |
| lock-west, (45.2, 1.62, 2.2) to (49.2, 1.0, 0.9) | 15.95 -> 15.95 | 18.91 -> 18.92 | 25.48 -> 25.50 | 38.67 -> 38.68 | 1,975 (lighter 1,152, darker 823); 937 (lighter 391, darker 546) | 50 -> 50; 46 -> 46 | 192,479 -> 192,485; 184,805 -> 184,809 |
| lock-east, (49.85, 1.62, 2.0) to (49.3, 1.0, 0.9) | not taken | not taken | 11.14 -> 11.15 | 5.56 -> 5.56 | 1,363 (lighter 1,363, darker 0) | 58 -> 58 | 197,097 -> 197,103 |
| lock-foot, (49.2, 0.5, 1.8) to (49.2, 0.06, 0.9) | not taken | not taken | 24.44 -> 24.41 | 24.89 -> 24.94 | 20,498 (lighter 14,014, darker 6,484) | 50 -> 50 | 192,479 -> 192,485 |
| lock-row, (47.6, 1.62, 4.6) to (48.2, 1.0, 0.9) | 14.54 -> 14.54 | 17.09 -> 17.08 | 25.23 -> 25.23 | 39.15 -> 39.14 | 2,476 (lighter 1,447, darker 1,029); 649 (lighter 633, darker 16) | 50 -> 50; 46 -> 46 | 192,479 -> 192,485; 184,805 -> 184,809 |

- DRAW CALLS: the same in all twelve stills (the measure point 83 with the flashlight on, 74 off; the locker's views 50
  and 46; from the east 58). TRIANGLES: +6 with the flashlight on, +4 off, in every still (the plate's two triangles,
  drawn in the passes of that still).
- THE MEASURE POINT (42.8, 1.62, 1.4) looking to (49, 1.2, 10): the lockers are not in this view. Flashlight off: mean
  21.89 -> 21.89, over 16: 40.60 -> 40.60 in 100; 222 pixels differ by more than 2 (the most +3.9 and -3.8), all of them
  on the wall under the night light by D9 (x 290 to 377, y 366 to 606 of the picture). THE ROOM IS NOT LIGHTER AND NOT
  DARKER from its measure point.
- WHAT I SEE, flashlight on, from 1.3 m (`lock-near`) and from (48.4, 1.62, 3.6) (`lock-front`): BEFORE, the hide's width
  is a plain front that reaches the floor and the row's top, with a thin dark upright line at its west side (the 2 cm gap
  to the fifth door). AFTER, the same plain front with the same marks of the metal's texture on it; the dark line at its
  west side now ends short of the floor and short of the top; the foot of the front stands a little higher in the
  picture (2 cm further back) and its east side a pixel or so further in. I cannot see the plate's lower edge at 0.10 m
  or its upper edge as a line in any still: plate and carcass have the same texture laid by their place, and the same
  light. The row's five doors read the same way: their gaps are thin dark lines that break into pieces at 4 m
  (`lock-row`; a 2 cm gap is under a pixel wide there), their feet and tops are not seen as lines.
- From the west along the row (`lock-west`): the doors' lit west edges stand as thin pale upright lines, before and after;
  the last one is the hide's plate's, where before it was the plain front's.
- From low down at the foot (`lock-foot`, eye 0.5 m up): the front's foot line is straight and stands 2 cm further back
  after; 2,629 pixels are darker by more than 16 and 516 lighter, all along that line. No hole, no gap to the floor, no
  line of light under the plate.
- With the flashlight off the locker's views are dark before and after (means 9.85 to 15.95): the row is a dark block
  with no door to be seen on it, in neither; brightened four times it is a dark blue block before the paler wall, and in
  `lock-west` the night light by D9 with its wedge stands beside it.
- A thing not of this change that the stills show again: the marks of the metal's texture come round again along the row
  (the same rust streak at three heights in `lock-row`), before and after.

## 6. The corridor's "cupboards only" run: the row that was never run
The checker's `hidesee` for H8, H9 and H10 on the state "cupboards only" of the corridor (the two cupboards closed, no
lamp more: the built files of 9:05 PM MT, Dec 13, put into the tree for the run and put back after it; nothing of it is
committed or sent), both settings, on 983432e. MEASURED here.

| spot, stand-in, how far: squares that read by their mean difference of 255 | desktop: before -> cupboards only -> after | Quest setting: before -> cupboards only -> after |
|---|---|---|
| H10, Lamplighter, 3 m | 130 by 45.2, the same in all three | 191 by 33, the same in all three |
| H10, Listener, 3 m | 156 by 36.4, the same in all three | 222 by 31.9, the same in all three |
| H10, Statue, 3 m | 151 by 64, the same in all three | 150 by 61.5, the same in all three |
| H10, Statue, 6 m | 95 by 61.8, the same in all three | 94 by 59.7, the same in all three |
| H8, Lamplighter, 3 m | 128 by 42.3 -> 128 by 42.3 -> 100 by 49.9 | 181 by 32.6 -> 181 by 32.6 -> 93 by 49.8 |
| H8, Listener, 3 m | 170 by 40.5 -> 170 by 40.5 -> 163 by 35 | 228 by 36.4 -> 228 by 36.4 -> 171 by 36.8 |
| H8, Statue, 3 m | 186 by 61.7 -> 186 by 61.7 -> 264 by 47.7 | 186 by 61.9 -> 186 by 61.9 -> 285 by 46.3 |
| H8, Statue, 6 m | 99 by 63.6, the same in all three | 101 by 63.1, the same in all three |
| H9, Lamplighter, 3 m | 160 by 37.1 -> 160 by 37.1 -> 112 by 46.1 | 196 by 32.7 -> 196 by 32.7 -> 133 by 39.6 |
| H9, Listener, 3 m | 89 by 40.2 -> 89 by 40.2 -> 82 by 42.6 | 194 by 26.3 -> 194 by 26.3 -> 100 by 38.9 |
| H9, Statue, 3 m | 14 by 19.1 -> 14 by 19.1 -> 90 by 17 | 23 by 16.1 -> 23 by 16.1 -> 99 by 17.1 |
| H9, Statue, 6 m | 13 by 22.3 -> 13 by 22.3 -> 16 by 26 | 14 by 21.8 -> 14 by 21.8 -> 17 by 20.5 |

Last lines of `hidesee`: before: desktop "PLAY PASS: 13 pass, 0 fail", Quest setting "PLAY PASS: 13 pass, 0 fail"; cupboards only: desktop "PLAY PASS: 13 pass, 0 fail", Quest setting "PLAY PASS: 13 pass, 0 fail"; after: desktop "PLAY PASS: 13 pass, 0 fail", Quest setting "PLAY PASS: 13 pass, 0 fail".
Rows that are made out in one state and not in another: NONE (before and cupboards only; cupboards only and after).

- THE CUPBOARDS ALONE CHANGE NO ROW: every row of "cupboards only" is the row of "before", to the last digit, on both
  settings; all 13 lines pass in all three states. What differs between "before" and "after" in this table came with the
  two night lights by D10 and D11 (kept by your ruling of 11:18 PM MT, Dec 13), not with the cupboards.
- The checker's pictures of this run on the Quest setting set pixel on pixel against those of "before" (luminance, 27
  pictures): H8 and H10, 18 pictures: not one pixel differs; H9 (the trolley), 9 pictures: 352 to 455 pixels differ, none
  by more than 2 (the most 0.8 of 255). Against "after": H8 and H9 differ widely (the lamps), H10 in 3 pixels by 0.7.
- That the files of "cupboards only" were the ones in the tree for the run: `corridor.glb` 321,364 bytes (sha256
  de9702af; "before" 284,724, 0a866884; "after", the tip's, 327,900, 4c5ab2e5), MEASURED; after the run the tip's files
  were put back (`git status` clean, the tip's sha256 again).
- The run: 2:02:58 to 2:18:12 AM MT, Dec 14; desktop 536 s, exit 0, "PLAY PASS: 13 pass, 0 fail"; Quest setting 377 s,
  exit 0, "PLAY PASS: 13 pass, 0 fail". "Before" and "after" are the runs of Dec 13 in the tree of b0259c8 (rooms-c-22's
  mail, sections 5 to 8); this run stood on 983432e, with the checker's tools as they were on ed28bf5. NOT THE SAME TREE:
  between them `build` brought other builders' files; the rows that agree agree to the last digit all the same.

## 7. Carried from my low note of 1:40 AM MT, Dec 14 (nothing dropped)
- THE SMALL YELLOW SQUARE the checker saw from inside H5: 11 by 9 pixels at x 504 to 514, y 292 to 300 of the checker's
  960 by 540 pictures, the same before and after the lamp, about (83, 75, 22) of 255 in the dark (MEASURED). It is THE
  GAME'S OWN STAND-IN FOR THE NOISE MAKER N8, "Radio on the bench": the map has a `noise` of kind `lure` at (32.0, 0.55), and
  `src/game/things.js` (lines 153 to 156) draws a `lure` as a box of 0.26 by 0.2 by 0.18 m with the tint '#d8c040'. It
  stands 8.38 m from H5 in plan (the map's two points). Not a file of mine; no work done on it.
- MY OWN ROWS OF STORAGE'S H4, before and after the Workshop's lamp (build A), 1:18 to 1:33 AM MT: the new count desktop
  6.93 -> 7.42, Quest setting 8.98 -> 9.57 (yours, STATED: 7.52, was 6.89; 9.57, was 8.99; the desktop row differs from
  mine by 0.10 after and 0.04 before; the desktop's grain moved H6's new count by 0.04 between two runs of the same room
  (section 4), whether it moves H4's by 0.10 is UNKNOWN); the old count as left / turned: desktop 8.88 / 2.72 -> 9.37 / 2.76,
  Quest setting 8.86 / 0.00 -> 9.36 / 0.00; `hides` "PLAY PASS: 2 pass, 0 fail" all four; `hidesee` "PLAY FAIL: 6 pass, 1
  fail" all four (the Statue at 6 m, 5 squares, before and after); no stand-in lost; the rows the same but the Listener at
  3 m on the desktop, 143 by 34.4 -> 142 by 34.5. The tables are in the low note's `.md`.
- ONE ROW OF THOSE WAS CUT OFF BY ME AND RUN AGAIN WHOLE: the `hidesee` of "after", Quest setting, ended with exit 143 at
  1:18:53 AM MT because I stopped a waiting shell of my own while it ran; run again 1:29:41 to 1:32:49 AM MT.
- THE ORDER WAS CHANGED against what I wrote and you repeated: the Staff room's locker ran first (1:32:50 to 2:00:00 AM
  MT), the corridor's "cupboards only" run after the Staff room's commit (section 6).

## 8. What needs a ruling, and REQUEST lines
1. THE 30 PIXELS (section 4): the view as left from H6 on the Quest setting has 0.006 in 100 fewer pixels over 16 in the
   old count, the same mean, and 0.003 in 100 more in the new count; the checker's rows are the same to its four digits. I
   took it as "not darker" and did not stop. If that is to count as darker, the Staff room on `build` is the one of before
   and this bundle is its own: nothing is lost by leaving it out.
2. THE STATUE AT 6 M FROM H6 is not made out, before and after (4 and 6 squares of 12). You sent the like rows of H5 and H4
   to the quality round; H6's is not named in that ruling. I do nothing for it without your word.
3. THE CHECKS AND THE TIP: your mail of 2:32 AM MT (merge edaa18e) came while the six checks ran on 3c2d255. The tip
   f590cda is one merge of `build` further (no file the game loads, no file a check loads; section 2). The first three I
   ran again on the tip; the last three (`measure`, the start, `feed`: 34 minutes) I did not. If you want them on the tip,
   say so and I run them.
No REQUEST line.

## 9. The pictures (each looked at 480 wide, at full size part by part, and brightened four times)
1. `rooms-c-24-1-inside-H6.jpg`: the checker's own pictures from inside H6, sixteen cells: Quest setting (rows 1, 2) and
   desktop (rows 3, 4), before and after; room dark as left, room dark turned half round, room's light on as left, room's
   light on turned. SEEN: room dark as left, before and after alike: the left third a dark wall; the night light by D9 as a
   slanted pale lens with a wedge of light under it; the far door, the table with its chairs as dark shapes, the vending
   machine's lit panel at the right with its light on the floor; a small pale box on the table and a small orange box on
   the floor at the right (the game's stand-ins; not mine); a white dot in the middle (the game's own mark). I cannot
   tell after from before by eye. Turned: a dark wall. Room's light on: a plain lit room, the lamp's fitting a black box,
   the chairs' backs black, the same before and after. At 480 wide the words over the cells cannot be read. Brightened
   four times: the panel and its pool clip to white; the desktop's cells show grain all over.
2. `rooms-c-24-2-locker-from-the-room.jpg`: the lockers from the room, four views (`lock-front`, `lock-near`, `lock-west`,
   `lock-row`), each before and after with the flashlight on and off. SEEN: section 5. With the flashlight off the cells
   are dark; brightened four times they show the row as a dark blue block before the paler wall, and I cannot tell after
   from before in them by eye.
3. `rooms-c-24-3-measure-point-flashlight-off.jpg`: the Staff room from its measure point, flashlight off, before and
   after, and both brightened four times. SEEN: at the left the night light by D9 with its wedge on the wall and D9's dark
   opening beside it; the table and chairs as dark shapes; at the right the vending machine as a black block with its
   panel's light on the floor and the wall behind; the far door's frame. The lockers are not in it. I cannot tell after
   from before by eye. Brightened four times: the wall under the lamp and the floor before the machine clip to white.
4. `rooms-c-24-4-stand-ins-from-inside-H6.jpg`: the checker's `hidesee` pictures on the Quest setting, room dark: the
   Statue, the Lamplighter and the Listener at 3 m and at 6 m, before and after. SEEN: each stand-in reads as before. The
   Statue is a dark figure before the night light's wedge; at 6 m it is small and faint (not made out, as before). The
   Lamplighter's own lamp throws an orange pool on the floor. The Listener is low on the floor, pale at 3 m.

## 10. The six checks (on 3c2d255), and the first three once more on the tip f590cda
ALL SIX RAN ON 3c2d255 (the Staff room's one commit with `build` a0e6cb4 merged; NOT THE TIP, which is one merge of `build` further and came after, section 2), one run each, 2:22:55 AM MT to 2:59:20 AM MT, Dec 14. MEASURED here.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 54 s, ended 2:23:49 AM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME (frames 0, 45, 123, 240, 359; the tool prints them sorted), all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 120 s, ended 2:25:49 AM MT.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  1780 tracked files, none over 50 MB; no keys or handles in the repo; free disk  11.0 GB free; configs  showcase.json and rules.json read).
The last three with `data/rooms.json` folded in my clone only (that one file changed, not committed; `out/` put back before the fold). Set against my run on ed28bf5 (rooms-c-23's tip; NOT the same base: `build` brought other builders' files between, see section 2, so not every change is this bundle's):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 619 s, ended 2:36:09 AM MT; 46 rows, every row "under". Set against the run on ed28bf5: rows new none, rows gone none; calls, calls in the shadow map, the frame's calls, programs, textures, megabytes, geometries: the same in all 46 rows. ALL FIELDS THAT DIFFER: antiq desktop: triangles 48464 -> 48636, trianglesWhole 878026 -> 878202, shadowTriangles 21940 -> 22026; armour desktop: trianglesWhole 878026 -> 878202; corridor desktop: triangles 77002 -> 77006, trianglesWhole 878026 -> 878202, shadowTriangles 34732 -> 34734; court-arch desktop: trianglesWhole 878026 -> 878202; court-nw desktop: triangles 821394 -> 821566, trianglesWhole 878026 -> 878202, shadowTriangles 143077 -> 143163; court-se desktop: trianglesWhole 878026 -> 878202; court-west desktop: triangles 830198 -> 830370, trianglesWhole 878026 -> 878202, shadowTriangles 147415 -> 147501; dock desktop: trianglesWhole 878026 -> 878202; hall-air desktop: trianglesWhole 878026 -> 878202; hall-arch desktop: trianglesWhole 878026 -> 878202; hall-corner desktop: trianglesWhole 878026 -> 878202; line-court desktop: triangles 355298 -> 355470, trianglesWhole 878026 -> 878202, shadowTriangles 50506 -> 50592; line-galleries desktop: trianglesWhole 878026 -> 878202; line-north desktop: trianglesWhole 878026 -> 878202; lobby desktop: triangles 484776 -> 484862, trianglesWhole 878026 -> 878202, shadowTriangles 104653 -> 104739; office desktop: triangles 63994 -> 64080, trianglesWhole 878026 -> 878202; paintings desktop: triangles 183338 -> 183510, trianglesWhole 878026 -> 878202, shadowTriangles 47704 -> 47790; plant desktop: triangles 43202 -> 43206, trianglesWhole 878026 -> 878202, shadowTriangles 18996 -> 18998; rest desktop: triangles 209834 -> 209920, trianglesWhole 878026 -> 878202, shadowTriangles 10998 -> 11084; staff desktop: triangles 45882 -> 45886, trianglesWhole 878026 -> 878202, shadowTriangles 20832 -> 20834; start desktop: trianglesWhole 878026 -> 878202; storage desktop: trianglesWhole 878026 -> 878202; workshop desktop: triangles 47098 -> 47102, trianglesWhole 878026 -> 878202, shadowTriangles 21310 -> 21312; antiq quest: triangles 48448 -> 48620, trianglesWhole 268029 -> 268205, shadowTriangles 21940 -> 22026, frameTriangles 74956 -> 75214; armour quest: trianglesWhole 268029 -> 268205; corridor quest: triangles 76986 -> 76990, trianglesWhole 268029 -> 268205, shadowTriangles 34732 -> 34734, frameTriangles 119240 -> 119246; court-arch quest: trianglesWhole 268029 -> 268205; court-nw quest: triangles 302876 -> 303048, trianglesWhole 268029 -> 268205, shadowTriangles 143077 -> 143163, frameTriangles 462675 -> 462933; court-se quest: trianglesWhole 268029 -> 268205; court-west quest: triangles 311680 -> 311852, trianglesWhole 268029 -> 268205, shadowTriangles 147415 -> 147501, frameTriangles 475945 -> 476203; dock quest: trianglesWhole 268029 -> 268205; hall-air quest: trianglesWhole 268029 -> 268205; hall-arch quest: trianglesWhole 268029 -> 268205; hall-corner quest: trianglesWhole 268029 -> 268205; line-court quest: triangles 151282 -> 151454, trianglesWhole 268029 -> 268205, shadowTriangles 50506 -> 50592, frameTriangles 252058 -> 252316; line-galleries quest: trianglesWhole 268029 -> 268205; line-north quest: trianglesWhole 268029 -> 268205; lobby quest: triangles 212758 -> 212844, trianglesWhole 268029 -> 268205, shadowTriangles 104653 -> 104739, frameTriangles 320863 -> 320949; office quest: triangles 63978 -> 64064, trianglesWhole 268029 -> 268205, frameTriangles 96106 -> 96278; paintings quest: triangles 115322 -> 115494, trianglesWhole 268029 -> 268205, shadowTriangles 47704 -> 47790, frameTriangles 182940 -> 183198; plant quest: triangles 43186 -> 43190, trianglesWhole 268029 -> 268205, shadowTriangles 18996 -> 18998, frameTriangles 67376 -> 67382; rest quest: triangles 73818 -> 73904, trianglesWhole 268029 -> 268205, shadowTriangles 10998 -> 11084, frameTriangles 136638 -> 136724; staff quest: triangles 45866 -> 45870, trianglesWhole 268029 -> 268205, shadowTriangles 20832 -> 20834, frameTriangles 70900 -> 70906; start quest: trianglesWhole 268029 -> 268205; storage quest: trianglesWhole 268029 -> 268205; workshop quest: triangles 47082 -> 47086, trianglesWhole 268029 -> 268205, shadowTriangles 21310 -> 21312, frameTriangles 72854 -> 72860.
  `staff`, Quest setting: calls 36 -> 36, of them shadow 8 -> 8, the frame of two eyes 64 -> 64 calls (budget 200) and 70,900 -> 70,906 triangles, triangles of one eye 45,866 -> 45,870, programs 34 -> 34, textures 49 -> 49: "under".
  `staff`, desktop: calls 52 -> 52, of them shadow 8 -> 8, triangles of one eye 45,882 -> 45,886, programs 38 -> 38, textures 66 -> 66: "under".
  The highest frame of two eyes on the Quest setting in these rows: 168 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 549 s, ended 2:45:18 AM MT. In brackets the run on ed28bf5. Quest setting: programs at ready and at dawn 277 and 277 (277 and 277), geometries 157 (157), textures 55 (55), the same pictures with and without the loading step: yes, its two pictures the same two hashes as on ed28bf5, errors 0, the loading step 44,665 ms (44,615), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". desktop: programs at ready and at dawn 162 and 162 (162 and 162), geometries 166 (166), textures 72 (72), the same pictures with and without the loading step: yes, its two pictures the same two hashes as on ed28bf5, errors 0, the loading step 30,032 ms (30,082), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.".
- `npm run feed`: last line "FEED PASS", exit 0, 842 s, ended 2:59:20 AM MT; its 10 check lines: 10 `"ok": true`, 0 false. The cameras, mean and share over 16 of 255: 1 Lobby 74.3 and 99.5 (NOT the same picture: 74.3 and 99.5); 2 Great Hall 35.1 and 89.3; 3 Armour hall 75 and 96.7; 4 Sculpture court 48.6 and 95.2; 5 Antiquities 47.2 and 91.7; 6 Paintings 54.7 and 95.4 (NOT the same picture: 47 and 94.3); 7 Service corridor 62.8 and 99.7; 8 Storage 76.1 and 99.9; 9 Loading dock 55.7 and 95.4. NOT ALL THE SAME PICTURES AS ON ed28bf5.
  The nine pictures set pixel on pixel against the run on ed28bf5 (luminance, a sum of my own): camera 1: 189 differ, 62 by more than 2, the most 17.1; camera 2: 0 differ, 0 by more than 2, the most 0.0; camera 3: 0 differ, 0 by more than 2, the most 0.0; camera 4: 0 differ, 0 by more than 2, the most 0.0; camera 5: 0 differ, 0 by more than 2, the most 0.0; camera 6: 43628 differ, 10615 by more than 2, the most 185.8; camera 7: 0 differ, 0 by more than 2, the most 0.0; camera 8: 0 differ, 0 by more than 2, the most 0.0; camera 9: 0 differ, 0 by more than 2, the most 0.0.
THE FIRST THREE ONCE MORE ON THE TIP f590cda (the tree clean, nothing local), 3:00:00 AM MT to 3:02:59 AM MT. The last three I did not run again on the tip (section 2 says what differs between 3c2d255 and the tip). MEASURED here.
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 56 s; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: the five you name, all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 122 s.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  1845 tracked files, none over 50 MB; no keys or handles in the repo; free disk  11.0 GB free; configs  showcase.json and rules.json read).
WHAT DIFFERS FROM THE RUN ON ed28bf5, AND WHOSE IT IS (MEASURED where it says so):
- `measure`: no calls, programs, textures, megabytes or geometries differ in any of the 46 rows; only triangle counts do.
  Triangles of the view: +4 at four points on both settings (`staff`, `corridor`, `workshop`, `plant`: the points that draw the
  Staff room; the Staff room's own stills gave +4 with the flashlight off, section 6), +172 at five points (`paintings`,
  `antiq`, `court-nw`, `court-west`, `line-court`) and +86 at three (`lobby`, `office`, `rest`); the whole museum +176 in all 23
  rows of each setting (4 + 172). The built files that came between ed28bf5 and 3c2d255 are the Staff room's (mine) and the
  Paintings gallery's (room builder B's, rooms-b-30) and no others (`git diff --name-only`, MEASURED): I take the 172 and the 86
  as the Paintings gallery's by that; I did not measure the two apart.
- `feed`: seven of nine pictures are the same pixel for pixel. Camera 6 (Paintings) differs all over (mean 47.0 -> 54.7): the
  Paintings gallery's own change. Camera 1 (Lobby) differs in 189 pixels of 56,960 (62 by more than 2, the most 17.1; the
  mean 74.32 -> 74.33): nearly all in one warm patch in the opening at the upper left, through which the next room's wall with
  picture frames shows, the rest single pixels around it. I READ IT AS THE PAINTINGS GALLERY'S NEW NIGHT LIGHT SEEN THROUGH THE
  ARCH (the Lobby is x 20 to 40, z 30 to 40 and adjoins the Paintings gallery at x 40; the Staff room is x 42 to 50, z 0 to
  10, in the back wing). Not measured apart from the Staff room's change: UNKNOWN by measure, read from the picture.
- After the run: `git checkout -- data/rooms.json out/`; `git status` clean but for `out/standcheck/` (not tracked, not
  mine).

## 11. Bytes and builds
- Built with `blender --background --factory-startup --python pipeline/blender/room.py -- --room staff --bake 512
  --bake-samples 64`, Blender 4.5.3 LTS, `room.py` blob eed09c67.
- BEFORE (as on `build`): `staff.glb` 124,244 bytes (sha256 6d6a4270), `staff_light.exr` 791,769 (7c98e85b),
  `staff_air.exr` 11,286 (a4754128).
- AFTER (the tip): `staff.glb` 124,416 bytes (8923de26), `staff_light.exr` 790,498 (54eddbf1), `staff_air.exr` 11,286
  (bff8bb7b), `staff.json` 1,761 (0aab0461).
- BUILT TWICE, THE SAME BYTES BOTH TIMES for all three built files (`cmp`, MEASURED): 38.9 s (ended 1:46:26 AM MT) and
  38.3 s (ended 1:47:04 AM MT), the second into a folder outside the tree. The committed files are the first build's.

## 12. Open under my name (carried), and what I do next
- The Statue at 6 m is not made out from H5 (7 squares), from H4 (5) and from H6 (4 and 6): H5's and H4's are the quality
  round's by your ruling; H6's is point 2 of section 8.
- Storage's doubled fitting seen from the wardrobe (nothing built for it); the lower panels' bottom edge of the wardrobe
  when Storage is next built; the VR builder's finding (the Statue at 3 m at (15, 5.67) from H3 not made out in the
  headset), an open item of Storage with no work asked.
- For the quality round, as ruled: two doors on the hide's locker; slats, handles, hinges of the row.
- NEXT: nothing ruled is left on my list after this bundle. I build nothing in the Workshop, in Storage or in the corridor
  without your word, and wait for it.
