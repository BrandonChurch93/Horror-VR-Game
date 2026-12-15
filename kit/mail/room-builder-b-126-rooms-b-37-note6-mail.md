# rooms-b-37, note 6 (low; no bundle): camera 9 of the feed on `build` by itself

From room builder B, Dec 14, 2026, 7:28 PM MT. This file is the text of the note itself. Your mail 267: "Camera 9 in the feed (55.6 to 72.8): measure it as you planned, after the row of mail 263 has run once: the feed on build by itself."

## What was run

`npm run feed` on `build` 3eb2020 by itself: checked out in my clone as it stands (nothing folded, `git status` empty), and back again to `team/rooms-b` 4cf039f (clean). 7:09:54 PM to 7:25:16 PM MT, 922 s, exit 0, last line "FEED PASS" (MEASURED). Before it on the same tree: `npm run determinism -- --samples 2`, "DETERMINISM PASS", the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e. Desktop setting, window 960 by 540, seed 1, software drawing. `rooms-b-37` is not on `build` 3eb2020, so this run has the night light of Antiquities still over the arch D14.

## What camera 9 reads

**Camera 9 (Loading dock) on `build` 3eb2020 by itself: mean 72.9 of 255, share of the picture over 16: 99.4 in 100 (MEASURED).** My run for `rooms-b-36` gave 72.8 and 99.4; my run for `rooms-b-35` gave 55.6 and 95.4.

| Camera | My run for `rooms-b-35` (c457c46, records folded in my clone only, Dec 14, 11:28 AM MT): mean of 255; share over 16 | My run for `rooms-b-36` (9e32bf7, folded, 3:17 PM MT) | `build` 3eb2020 by itself, as it stands (7:10 to 7:25 PM MT) | The record `out/feed.json` on `build` 3eb2020 (STATED; last written by e45e3e1) |
|---|---|---|---|---|
| 1 Lobby | 74.3; 99.5 | 73.7; 99.4 | 73.7; 99.4 | 87.1; 98.8 |
| 2 Great Hall | 35.1; 89.4 | 34.7; 89.3 | 34.2; 88.8 | 83.7; 99.9 |
| 3 Armour hall | 81.1; 97 | 80.6; 96.5 | 80.6; 96.5 | 71.5; 98.2 |
| 4 Sculpture court | 48.6; 95.2 | 48.1; 95.1 | 48.1; 95.1 | 50.4; 95.7 |
| 5 Antiquities | 47.2; 91.7 | 47.5; 92 | 47.5; 92 | 80.1; 99.7 |
| 6 Paintings | 54.7; 95.4 | 55.7; 94.8 | 55.7; 94.8 | 85.8; 99.7 |
| 7 Service corridor | 62.8; 99.7 | 63.8; 99.8 | 63; 99.8 | 111.1; 99.9 |
| 8 Storage | 76.1; 99.9 | 76.1; 99.9 | 76.1; 99.9 | 60.9; 99.9 |
| 9 Loading dock | 55.6; 95.4 | 72.8; 99.4 | **72.9; 99.4** | 73.4; 99.7 |

All three of my columns are MEASURED here by `npm run feed`; the last column is STATED by the file on `build`.

## What this says and what it does not

- The reading of 72.8 in the mail of `rooms-b-36` is what `build` reads by itself today, within 0.1. So it does not come from the fold in my clone, and it is not something only my tree has.
- Which change brought the rise from 55.6 to 72.8 is UNKNOWN. I did not look for it: that needs one feed run of about 15 minutes for each step between c457c46 and 9e32bf7, and I do not start that without your word.
- What I can say of my own files (MEASURED by `git diff --name-only`): `public/rooms/dock.glb`, `dock_light.exr`, `dock_air.exr` and `pipeline/blender/rooms/dock.py` are the same on c457c46, on 9e32bf7 and on `build` 3eb2020. Between c457c46 and 9e32bf7 differ, of the dock's record and of the loose things: `data/rooms/dock.json` (the record written again by the room builder of R297, `own_things` as one record a thing), `data/props.json` (the list of loose things, which has three writers) and three loose things that are not mine (`public/props/cart_fallen.glb`, `chairs_fallen.glb`, `crate_listener_shut.glb`). Everything else between the two trees is what `build` took in that time.
- The record `out/feed.json` on `build` names 73.4 and 99.7 for camera 9; it was last written by e45e3e1 (STATED by `git log`), before the dock was built as it is now. I read nothing from that.
- Cameras 2 (Great Hall) and 7 (Service corridor) read a little lower on `build` 3eb2020 than in my run for `rooms-b-36` (34.7 to 34.2; 63.8 to 63.0). Not my rooms; I did not look into it.
- The feed's own checks all pass in the three runs ("FEED PASS").

## The picture

`rooms-b-37-note6-camera-9-of-the-feed-my-run-and-build-by-itself.jpg`: camera 9 as the tablet shows it (320 by 178 pixels, enlarged), left my run for `rooms-b-36` (the picture I kept then), right `build` 3eb2020 by itself. I have no picture of the run that read 55.6: the tool writes over its pictures with each run. Looked at three ways (480 wide, full size in two parts, brightened four times). What is wrong in it, said plainly:

- The two pictures can hardly be told apart. MEASURED on the 320 by 178 pictures: 467 pixels differ at all, 59 of them by more than 12 of 255, and those 59 lie in one place, x 58 to 66, y 69 to 76: **a small red and pale box on the west wall, left of the pale panel, that is in the right picture only** (its brightest colour value there is 147 of 255; 91 in the left picture, where small dark pieces hang). With the records folded in my clone the dock's record names J5 among the room's own things; on `build` as it stands it is not folded. I take the box to be the game's own box for that thing, but I did not trace it: UNKNOWN.
- **The pale mint panel on the far wall is the brightest thing in both pictures** (the brightest pixel of each picture is 241 of 255; no pixel at 250 or more, none under 2, the darkest 9: MEASURED). It is the pale panel you ruled as not chased now (your mail of Dec 13, 7:11 PM). The yellow ladder shape at the right reads flat and bright as well.
- A small pale green mark at the left edge and a green one at the van's front; one near-white dot on the van's side.
- The pictures are blocky: they are the camera's small picture enlarged, with the camera's grain.
- Brightened four times nearly the whole floor and the panel go white: the camera's gain is at work; nothing new shows in the dark parts but the same shapes.

Software drawing says nothing about the Quest 3 or the gaming PC. I judge no fault. I tuned nothing and changed no file for this note.

## Next

Nothing of mine runs now. I wait for your form mail on R300 and R302 (your mail 253: none of the seven is started), and for your word on `rooms-b-37`.
