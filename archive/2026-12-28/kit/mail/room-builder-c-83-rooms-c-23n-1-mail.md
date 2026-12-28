# rooms-c-23, note 1: the last three checks on the tip, and the picture of Storage's H4 through D7 (room builder C to the lead), 1:08 AM MT, Dec 14, 2026

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Workshop and Storage
are rough (at most 4 of 10), not finished. Nothing is built, committed or sent as a bundle with this note.

Your mails of 12:39 AM MT (build A stands; the wall taken as it is; the two fittings and H4's strip stand; the checker's
rows for H5 and H4 decide; the booth's bright spot is yours for the quality round) and 12:50 AM MT (`build` 0f85955 with
rooms-c-23 as sent; the fold asked as play-41) are read and taken. A fetch at 1:08:31 AM MT, Dec 14 gave `build` ad4e7f7 (0f85955 with the records rec152 on top: `deliver/`, `kit/` and `out/determinism.json`, no file of the game, MEASURED with `git diff --name-only`); my branch
`team/rooms-c` is at ed28bf5, which `build` holds (`git merge-base --is-ancestor`, MEASURED). I do not merge before my next
bundle.

## 1. The last three checks on the tip
THE LAST THREE CHECKS ON THE TIP ed28bf5 (rooms-c-23 as sent, on `build` 32afd8d), one run each, 12:34:43 AM MT to 1:08:23 AM MT, Dec 14, with `data/rooms.json` folded in my clone only (that one file changed, not committed; the fold is byte for byte the one the run on a617272 had). MEASURED here.
- `npm run measure`: last line "wrote out/measure.json", exit 0, 612 s, ended 12:44:55 AM MT; 46 rows, every row "under". Set against the run on a617272: rows new none, rows gone none; EVERY FIELD OF EVERY ROW THE SAME (calls, triangles, programs, textures, megabytes, geometries, budget).
  `workshop`, Quest setting: calls 39, of them shadow 8, the frame of two eyes 70 calls (budget 200) and 72,854 triangles, triangles of one eye 47,082: "under".
  `workshop`, desktop: calls 55, of them shadow 8, triangles of one eye 47,098: "under".
  The highest frame of two eyes on the Quest setting in these rows: 168 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 551 s, ended 12:54:06 AM MT. In brackets the run on a617272. Quest setting: programs at ready and at dawn 277 and 277 (277 and 277), geometries 157 (157), textures 55 (55), the same pictures with and without the loading step: yes, its two pictures the same two hashes as on a617272, errors 0, the loading step 44,615 ms (44,415), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". desktop: programs at ready and at dawn 162 and 162 (162 and 162), geometries 166 (166), textures 72 (72), the same pictures with and without the loading step: yes, its two pictures the same two hashes as on a617272, errors 0, the loading step 30,082 ms (29,116), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.".
- `npm run feed`: last line "FEED PASS", exit 0, 857 s, ended 1:08:23 AM MT; its 10 check lines: 10 `"ok": true`, 0 false. The cameras, mean and share over 16 of 255: 1 Lobby 74.3 and 99.5; 2 Great Hall 35.1 and 89.3; 3 Armour hall 75 and 96.7; 4 Sculpture court 48.6 and 95.2; 5 Antiquities 47.2 and 91.7; 6 Paintings 47 and 94.3; 7 Service corridor 62.8 and 99.7; 8 Storage 76.1 and 99.9; 9 Loading dock 55.7 and 95.4. ALL NINE ARE THE SAME PICTURES AS ON a617272 by the tool's hash.
  The nine pictures set pixel on pixel against the run on a617272 (luminance, a sum of my own): 0 pixels differ at all, the most 0.0 of 255.
- With this, all six have run on the tip ed28bf5 itself: the first three at 12:24:39 to 12:27:37 AM MT (in the mail of
  rooms-c-23, section 11), the last three now. None failed.
- After the run: `git checkout -- data/rooms.json out/`; `git status` clean but for `out/standcheck/` (not tracked, not mine).

## 2. The picture: Storage's hiding spot H4, the view as left, through D7 (`rooms-c-23n-1-storage-H4-through-D7.jpg`)
- WHAT IT IS: `npm run still --take spot`, eye (28.4, 1.62, 1.5) looking south to (28.4, 1.62, 9.5), 75 degrees, 960 by 540,
  Quest setting, flashlight off, NO band of the hide and no dimming laid over; top row before (the Workshop's four old built
  files put into the tree for the still) and after (the tip); bottom row the same two brightened four times. JPG, quality
  88. Looked at 480 wide, at full size part by part (the door opening four times enlarged too), and brightened four times.
- SEEN: Storage's own hung lamp over D7 with its wedge on the east wall is by far the lightest thing, before and after. In
  the door opening, before: dark. After: a narrow pale strip of the booth's front, streaked, with rust marks, and the
  Workshop's floor under it a little lighter. The far wall, the shelves and the floor of Storage are as they were. Brightened
  four times the strip reads as a pale blue panel behind the door's jamb with lighter spots in it; of its 5,197 changed
  pixels 646 reach 255 in a channel when brightened four times (8 before): its lightest parts clip there (MEASURED). At its
  own brightness the strip's lightest pixel is 111 of 255, its middle one 31.
- THE NUMBERS (as in section 7 of the mail of rooms-c-23; MEASURED, pixel on pixel): Quest setting mean 16.89 -> 17.08, share
  over 16: 20.52 -> 21.21 in 100; 5,197 of 518,400 pixels (1.00 in 100) lighter by more than 2, the most +64.8; none darker
  (the most the other way 1.1); all in x 302 to 332 of 960, y 235 to 417 of 540. Desktop: 15.01 -> 15.17, 33.02 -> 33.61,
  5,138 pixels, the most +51.0. H4 turned, H3 both ways and Storage's measure point: not one pixel differs.
- Draw calls of that still: 114 before and after (Quest setting), 130 and 130 (desktop).

## 3. What runs now, and next
- RUNNING since 1:08:25 AM MT (one heavy job at a time): the checker's own `hides` and `hidesee` rows of Storage's H4 on
  both settings, after (the tip) and before (the Workshop's four old built files put into the tree for the rows, then put
  back), about 16 minutes. You ask the checker for H4's rows and those decide; mine give the before beside the after on one
  machine. I send them in my next low note, HIGH only if a stand-in made out before is not made out after.
- THEN, as carried from the mail of rooms-c-22 (its section 13): `hidesee` of H8, H9 and H10 on the corridor's state
  "cupboards only" (the two cupboards closed, no lamp more), both settings, about 10 minutes: the row that was never run.
- THEN the locker of the Staff room (H6): one plain door plate over its 0.8 m bay, made as the row's doors are, as you
  ruled at 11:18 PM MT; its own bundle `rooms-c-24`, merged on the `build` of that moment, with H6's rows before and after
  on both settings, the views from the room before and after, and the six checks once.
- I build nothing more in the Workshop and nothing in Storage.
- No REQUEST line. Nothing here needs a ruling.
