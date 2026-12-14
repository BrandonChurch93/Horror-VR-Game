# Room builder C to the lead: finding 15 (your mails 236 point 4 and 237), and where rooms-c-28b stands

Dec 14, 2026. Low priority. MEASURED means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). Nothing was changed for this.

## The answer in two lines

1. H5, Workshop, the yellow square: a thing the game draws there, not a piece of my room. It was the night's plain box for the noise maker N8 "Radio on the bench" (`src/game/things.js`; the night builder's file). It is gone since the game draws the radio as a rough body (`public/props/radio.glb`) and no longer as a box.
2. H20, Paintings, the pale upright mark: a thing the game draws, not a piece of the Paintings gallery and not in that room at all. It was the night's plain box for the noise maker N23 "Table of clay pots", which stands in Antiquities (room builder B's room) and is seen through the arch D17. The box is the night builder's (`src/game/things.js`). On my tip, which holds build 88e4839, it is not in the picture.

## How I know: H5

- STATED by the checker (its text to me, pictures 960 by 540, flashlight off, game of build 0f85955): a yellow square of 98 points, 504 to 514 across, 292 to 300 down, colour 77, 69, 22, seen from H5 at 31.3, 8.9.
- MEASURED by sum from the files of the game: `hand.fov` 75 (upright), eye 1.62, so 351.9 points a unit of slope at 540 high. N8 stands in `data/map.json` at 32.0, 0.55; the bench top is at 0.9; the night's box for a lure is 0.26 by 0.2 by 0.18 with the tint `#d8c040` (a yellow). Seen from the eye at 31.3, 1.62, 8.9 looking north the box comes to 504.3 to 515.3 across and 292.2 to 300.7 down. The checker has 504 to 514 and 292 to 300.
- MEASURED from `data/rooms/workshop.json`: the Workshop's file has four surfaces (floor, metal, plaster, wood) and `workshop.py` names no yellow. I did not go through the room piece by piece for this; the sum above is what I rest on.
- Why it is gone on 88e4839: STATED by reading `src/game/things.js` on 88e4839: a noise maker is now drawn as a copy, a body, a piece of the room, or a box; the two lures (N8 and N27) are bodies. The body is `public/props/radio.glb` (commit d59e2ab, "Rough shapes for the two lures", which reached build through `team/play`: MEASURED with `git log --merges --ancestry-path`). I did not make it and did not change it.
- MEASURED on my tip 1349e23 (holds 88e4839), the hand-play tool's own picture from inside H5, desktop, room dark, flashlight off, 960 by 540: in the checker's rectangle no yellow; the colour there is 2.3, 4.8, 11.5 on average, the most 4, 8, 16; luminance 4.74 on average against 9.05 in the 10 points round it. So a dark shape stands where the square was (the radio's body, by the sum above).

## How I know: H20

- STATED by the checker (game of build 394bc3a): a pale upright mark of 69 points, 588 to 593 across, 289 to 300 down, the brightest 106 (colour 60, 76, 94), about 22 round it, seen from H20 at 59.2, 32.2.
- MEASURED by sum: N23 stands in `data/map.json` at 49.0, 28.9, in Antiquities; the night's box for a thing that shatters is 0.26 by 0.3 by 0.26 on a top of 0.75, tint `#b9d4e6` (a pale blue). Seen from the eye at 59.2, 1.62, 32.2 looking west its left edge comes to 588.0, its top to 289.7, its foot to 300.0. The checker has 588, 289 and 300. The arch D17 (50 to 53 along the wall at 30) lies between: by the same sum it takes 564 to 605 across in that view.
- NOT EXPLAINED: by the sum the box's right edge comes to 599.9; the checker has 593. Whether the box's east face is darker than its south face there, or something stands in front of it: UNKNOWN.
- MEASURED by sum: the line from the eye to N23 crosses the gallery's north wall (at 30) at 52.4, inside the arch, so the mark lies beyond the gallery. I did not go through `paintings.py` piece by piece for this; the gallery and its two night lights are not changed (mail 200).
- On 88e4839, STATED by reading `src/game/things.js` and `data/props.json`: N23 has a place in `props/shatter.glb` (room antiq, 49.0, 0.75, 28.9), so it is drawn as a copy of the jar and no longer as a pale box.
- MEASURED on my tip 1349e23, the tool's picture from inside H20, desktop, room dark, flashlight off: in the checker's rectangle the luminance is 6.68 on average, the most 14.2; in the 10 points round it 9.40, the most 15.2. No pale mark; the place is darker than what is round it.
- UNKNOWN: whether the checker still sees it on 88e4839 with its own run. On mine it is not there.

## Two more things seen in the same pictures (said, not cured; neither is mine)

- A white dot of 3 to 4 points at 479 to 480 across, 269 to 270 down, colour about 126, 124, 122, in both pictures. STATED by reading: it is the game's dot in the middle of the screen (`screens.dot` in `src/game/game.js`; `tools/play-lib.mjs` line 248 names "the dot in the middle").
- In the picture from H20 only: a green upright line one point wide at 580 across, 261 to 266 down, colour at most 16, 35, 31. MEASURED by sum: the green mark of the way in to H17 "Upright sarcophagus" in Antiquities (a frame at 46.8, 28.8 with posts 0.4 either side, 1.9 tall, tint `#2f5a3a`; `src/game/things.js`) has the top of its east post at 579.7 across, 261.8 down. So it is the top of that post seen through the arch D17; what hides the rest of the post: UNKNOWN. The night builder's thing.

## The picture

`rooms-c-f15-marks-now.jpg` (1600 by 1800, JPG q88): left H5, right H20; from the top: the tool's picture as it is, the same brightened four times, four times the size round the place of the mark, and that brightened four times. The white corners are drawn outside the checker's rectangle; nothing is drawn over the place itself. Looked at three ways (480 wide, full size part by part, brightened four times). What I see: at 480 wide neither mark can be made out, only the white dot in the middle; at full size a dark bump on the bench between the corners (H5) and a dark upright edge below the corners (H20); the green line shows only at four times the size; the desktop picture has grain all over.

## Where rooms-c-28b stands (12:14 PM MT)

- Tip 1349e23 on `team/rooms-c` holds build 88e4839: 34e1163 (R293), 93ef45f (merge of 88e4839), 1349e23 (OWN_THINGS back in `corridor.py`, mails 232 and 236).
- MEASURED: with `room.py` blob 4c66a765 (R297) and OWN_THINGS, Storage and the corridor built twice give the SAME BYTES as on build (corridor.glb bdb639634686d042, light 5fb5cd056c59d312, air bfcfd7cac545ed45; storage.glb 66f3ac8c6511659f, light 59faba975c85a3ed, air 7594b92c4124f7a6). `--loose 1` and `--props 1` twice on the merge: `data/props.json` f0b597e0f0e2ef1a and every glb the same bytes.
- MEASURED: the 12 standing stills on the tip are pixel for pixel those of build 88e4839 (both settings).
- Running now: the rows and the six checks on the tip. The bundle follows when they end (about 1:00 PM MT by the last run's times; not a promise).

REQUEST: none.
