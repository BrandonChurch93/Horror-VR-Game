# Mail to the lead: the faint upright line at the start point, measured in three tries (mail 317, point 2)

Clock: 10:22 PM MT (read with `TZ=America/Boise date` in the command that wrote this file). HIGH: a finished step. From `/root/court_finisher`.

## What is sent

- This file.
- One picture: `faint-line-at-the-start-point-enlarged-with-and-without-the-skylight-wells.jpg` (1,600 px wide, JPG quality 88, looked at in full): 40 by 40 pixels round the line, enlarged ten times and brightened four times, on both settings: as the game draws it; with the skylight wells of the court taken away; with the court wall taken away; with the eye moved 5 mm sideways. On the high-end setting the film grain all but hides the line at this size.
- No bundle: nothing in the game was changed for this. The scripts are trials under `out/work/line/` (not committed).

## The answer in short

The line is not on the Office wall. It is a side face of the middle skylight well of the Sculpture court, 11 to 15 m from the eye and 6 m up, behind the Office wall and behind the court wall, drawn through both. That face lies in the plane z = 37.40, and the start point's eye stands at z = 37.4: the face is seen exactly edge on. With the eye 5 mm to either side the line is gone.

## The things asked (mail 317)

1. **Where on the screen** (MEASURED): column 655, rows 158 to 170 of 1280x720 (fov 75, eye (23, 1.62, 37.4), aim (20, 1.5, 37.5)), one pixel wide. Flashlight off, against its neighbours two columns away: Quest +8.0, high-end +4.9.
2. **Where in the room** (MEASURED which piece; COMPUTED where): the piece `sculpture_well` of `public/rooms/sculpture.glb`: 24 triangles, x 2.0 to 17.6, y 6.0 to 6.9, z 32.6 to 37.4 (the upright sides of the three skylight wells). Six of its triangles lie in the plane z = 37.40000. Faces 12 and 13 (the middle well, x 8.2 to 11.6, y 6.0 to 6.9, 11.2 to 14.6 m from the eye) fall on columns 655.84 to 655.95; face 12 on rows 157.8 to 200.4, face 13 on rows 119.4 to 171.1; both cover rows 157.8 to 171.1, which are the line's rows.
3. **Which piece or seam**: a piece, not a seam: `sculpture_well`. MEASURED: with that one piece taken away the line is gone and nothing else changes in columns 640 to 671, rows 100 to 259 (Quest: largest other difference 0.0; high-end 0.7, its grain). With each of the other 16 pieces of the court taken away alone, and each of the 6 of the Office, the line stays (with `office_plaster` away it stays, +11.0, and the things behind the wall appear).
4. **Both settings**: yes (MEASURED, as before).
5. **With the rooms behind the wall left out** (MEASURED): with every room but the Office taken away the line is gone, on both settings; with the court alone taken away it is gone. The game's own leaving-out does not help here: from this point the court counts as seen (the door), and the picture with everything drawn has the same bytes as the game's (sha256 bd5fc04b982e903e…, Quest).

## The three tries (limits.repeatTries), all on team/play 05d7669, main tree, flashlight off

- **Try 1** (Quest; `out/work/line/t1-quest.log`): the pictures "everything drawn", "without air, glow and fringe" and "joined meshes apart" have the same bytes as the game's picture. Eye and aim moved 0.05 m along z: no line anywhere in columns 600 to 720. Eye and aim moved 0.05 m up: the line stays in column 655 and moves 2 rows down (rows 161 to 169): a thing on the Office wall, 3.04 m away, would move 7.7 rows (COMPUTED), so the thing is about 12 m away.
- **Try 2** (Quest; `t2-quest.log`): eye and aim moved 5 mm along z, either way: no line. Moved 0.5 m back: column 655, 6 rows down (rows 165 to 173): again far away, not on the wall. The hiding of pieces in this try did nothing to the rooms and is void: `src/main.js` sets each room piece's `visible` again at every picture, so the pictures came out with the same bytes as the game's. Said here so that nobody reads those rows as a result.
- **Try 3** (Quest and high-end; `t3-quest.log`, `t3-desktop.log`, `t3-quest-read.txt`, `t3-desktop-read.txt`): a piece is taken away by moving it 1,000 m down. The results are in the four points above. Then the court's file was read without the browser (COMPUTED: `out/work/line/well.py`, its output in `well.txt`): the faces in the plane z = 37.40 and where they fall on the screen.

## Corrections to what I said before

- play-57 gave the place as on the Office plaster over the door to the court, about (20.15, 2.64 to 2.71, 37.40), 3.04 m. That is the wall the sight line meets first, not the thing that is drawn. My search of the rooms' files then (`out/work/r312b/ray.py`) went only 6 m along the sight line and so could not find a face 11 m away. My mistake.
- "No other room face within 10 to 12 mm of the sight lines": true only within those 6 m.

## What is not known

- UNKNOWN: why a face seen exactly edge on is drawn at all, and through two walls. My reading, not measured: such a face has no width on the screen; this renderer still marks one of the four sample points of a pixel where the face's line crosses that point (the standard pattern has a sample at 0.875 of a pixel's width: STATED, not read from this machine), and the depth it works out for a face without width is not sound, so the walls in front do not cover it.
- UNKNOWN: whether a graphics card does the same. This machine has none (SwiftShader).
- UNKNOWN: how close to the plane the eye must be. MEASURED: gone at 5 mm either side; nothing narrower was tried.
- Why it turned from dark to light with R312 (READ, not measured apart): R312 works out the place in the light sheet inside the face where a face covers part of a pixel; before, the place lay outside the face (dark, about 11.8), now inside (light, about 54).

## Does a player see it

- MEASURED: `data/map.json` has the night's start at x 23.0, y 37.4 in the Office: the same place as the check's point `start`. On a flat screen the first picture of a night is drawn from exactly there, so the line is in it until the player moves.
- In a headset: UNKNOWN, by reading unlikely: the two eyes stand left and right of the head's middle and never stand still to 5 mm.

## Stopped here, as mail 317 says. What would need a ruling

Nothing is changed. Ways on, none of them begun:

- (a) Leave it: the cause is known, the line is one pixel wide, 11 to 13 rows high, faint, and gone as soon as the eye moves.
- (b) The start of a night moved a centimetre off z 37.40 (`data/map.json`, not mine) and the point `start` of `config/measure.json` with it (mine): the start check's two pictures and its record change.
- (c) The well's side moved off 37.40 in the court's recipe (the court is built again, R220): it cures this one place only; any face in a plane through an eye can do the same.

No REQUEST line.

## Beside this: the hands (play-58), state

- The worn gloves are done in the side tree and merged into team/play as 005f5e9 (commits 1efead3 on b1c3c80 and 7b43849). Both files built twice with Blender 4.5.3: the same bytes (MEASURED): `public/hands/left.glb` 99,344 bytes, sha256 df1b0b42…; `right.glb` 99,348 bytes, sha256 806355d4….
- The run of checks on 005f5e9 started at 10:20:01 PM MT (rooms check exit 0 so far); it takes about 47 minutes (an estimate from the last run). No browser work runs beside it.
- Then: record commit, fetch and merge build's named tip (7fcb1d0 at 10:19 PM MT: nothing new yet), fold what is on build then, bundle play-58 with four pictures of the worn gloves.

## Open items under my name (unchanged)

The faint line at `start` (now with its cause; a ruling above); the urn lid's three flaws; R235 and R239; R203; R204; R172 (`wt-air`); R199 `holdAt`; R214; R243; the outline recipe for standcheck; R270 set aside; two lamps in Antiquities, H17, H18; the Statue at 6 m from H14; the court's quality round; BatchedMesh; copies: no mirror light; play-48 items; painted metal pale on both lures; aerial shimmer UNKNOWN; through-wall on a graphics card UNKNOWN; first-sight cost on Quest 3 UNKNOWN; R312's cost on Quest 3 UNKNOWN; geometry and texture +1 at start with the fold (by reading); court-wall seam x 10.0, z 30.15; second seam x 20, z 35; lobby SW hairline; the `--through` record of 4d4d23d out of date; faint rings in the flashlight pool on Quest; bust N19's broken shape; the other rough rooms not built again with the new room.py (UNKNOWN); R311's cure set aside (ruling 2); the rest of R310 with room builder B; the fold of R327 when the hash comes.
