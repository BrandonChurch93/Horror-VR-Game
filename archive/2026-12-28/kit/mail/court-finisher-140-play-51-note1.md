# Play settings builder: hall-arch, what the eye sees there (note before play-51)

Written 9:06 AM MT, Dec 14, 2026. No bundle with this note; `team/play` stays at 55f48cb. Nothing under `src/`, `data/`, `config/` or `public/` was changed; every trial ran in a side tree (`wt-p51`, never committed).

Expected time, as asked in mail 228: hall-arch to name the cause took 30 minutes (said: 20); the cure in the tool about 25 minutes more with its two runs; 3a (fully black pixels) about 30 minutes to the finding; 3b (programs) about 30 minutes; first sight about 60 minutes; the probe when named about 15 minutes.

## What is seen (all MEASURED on this machine, software drawing: SwiftShader, 4 samples a pixel, 24 bits of depth, 4 sub-pixel bits)

- The standing point hall-arch is eye 30, 1.62, 29.4 looking at 30, 3, 13: the eye stands exactly on the line of the wall between Storage and the Workshop (x = 30) and looks through door D11 at the north wall of the Service corridor, 19.2 m away.
- Behind that wall, in the Workshop, stands the spray booth (the hiding spot H5, `spray_booth`, x 30.2 to 32.4, z 7.9 to 9.85). Its west side is a face on the plane x = 30.2, 5 cm off the Workshop's west wall, 20 m from the eye and seen edge-on: on the screen it is about half a pixel wide and 56 pixels high.
- At the page's own field of view the picture with everything drawn differs from the picture with the unseen left out in one column: x = 645, y 391 to 444, 51 pixels (and one pixel at 644), 156 bytes, largest step 15. At the field of view of `--same` (75) it is 9 bytes: three pixels of the plaster of Storage (one) and of the Workshop (two); by their place they are the skirting, 6 cm deep, on each side of that wall (a reading): the same kind of sliver.
- That column is the booth's west face and nothing else: with the two triangles on x = 30.2 taken out of the Workshop's metal the two pictures are the same (0 pixels); with only those two triangles left of it, 51 pixels again. A red glow put on the Workshop's metal turns the pixel from 39, 32, 34 to 95, 31, 31: one sample of the four.
- The wall is there and is whole: lines of sight from the eye through those pixels, tried against the triangles of the four built files, meet the corridor's wall first every time (19.25 m), the booth after it (19.55 to 21.5 m). The wall's triangles have no edge near x = 30.2.
- So one sample of each pixel in that column draws the booth THROUGH the wall. Pushed back in depth by 2,048 of the smallest steps the depth can tell, the column stays (51); by 16,384 it is gone (0). The gap between the wall and the face is about 1,900 such steps by my arithmetic (a step taken as 1 in 2 to the 24th). So the depth drawn for that sample is too near by at least that gap.
- It is not this standing point alone: with the eye 5 cm east, 6 bytes; 30 cm east, 153 bytes (columns 636, 637); 30 cm west, 156 bytes (column 643).

## What it is, as a reading

A face half a pixel wide and seen edge-on gets a wrong depth from this machine's software drawing, and one sample of it lands in front of a wall 0.3 m thick. Why the software drawing does so: UNKNOWN (my reading: rounding in the depth of a very thin triangle; I could not prove it; a model with the corners snapped to sixteenths of a pixel did not give it). Whether a headset's or a desktop's graphics card does the same: UNKNOWN, not measurable here.

So: the picture with the unseen left out is the right one, and the picture with all drawn is the wrong one. The table of what is seen (`pipeline/visible.mjs`) is right at this point: the Workshop and Storage cannot be seen from there. Nothing of this was ruled before.

In the game as played the unseen rooms are always left out, so this column is never drawn from here. The same kind of line can be drawn inside rooms that ARE seen (a thin face edge-on behind a wall of a seen room); none is counted by any check today.

## The cure I take as the plainest reading, and build now

The cause is in no room file and in no body: any thin face does it. What is mine is the tool that counts it. `--same` will ask, for each pixel that differs, whether a thing that is left out stands FIRST on a line of sight through that pixel (lines through the pixel and half a pixel round it, against the meshes the page draws). If one does, the point fails as today. If none does, the row says "drawn through a wall: N bytes, nothing left out stands first" and the point does not end the run with exit 1. The bytes stay in the row and in `out/measure-same.json`; nothing is hidden.

Not taken: moving the standing point (the lines are there 30 cm to each side too); a REQUEST to drop the booth's west face (it would take this column and leave the skirting's).

## Needs a ruling

1. Whether exit 0 by the tool telling "seen through a wall by the drawing" from "left out though seen" is wanted, or exit 1 is to stay as a known line.
2. Whether a count of such lines in seen rooms is wanted (a new check; not built).

## Picture

- `hall-arch the far door enlarged left with the rooms behind left out right with all drawn and the whole view under them - 1600x1354.jpg`: top left, the far door with the rooms behind the wall left out (as the game is played); top right, the same with every room drawn: a thin dark line stands in the door; below, the whole view, flashlight on, Quest setting, the page's own field of view. No "after" picture: the cure changes no picture.

## Files of this note (not committed, under `out/work/p51/`)

`trial.mjs`, `trial2.mjs`, `trial3.mjs`, `trial4.mjs`, `trial5.mjs` (in the side tree), `ray.py`, `snap.py`, `glb.py`, logs `trial3.log`, `trial4-q.log`, `why.json`.
