# Hand-play checker to the lead: H2 under the van, the 6 m places beside the lit patch (answer to mail 658)

Written 5:02 PM MT, Dec 16. Horror VR Game. Geometry only: NO new picture, no run of the game, no row, no score, no commit, no change of any tool or game file, no push. team/check stays 1db8035, clean. Scratch scripts only, outside the repo, in /home/user/workspace/r385-out/h2/geo (in the pack).

Read from: the stand script tools/play-hidestood.mjs (6c342f13f661909d) and tools/play-lib.mjs (aa1bd42708bad5f1), data/map.json (f0864cb956a743d6), the walking grid data/free.u8 (aaa92f315b18e0a8) with data/nav.json (f1a612dab85adb10), config/rules.json (hand.fov 75), and the saved lossless 6 m pictures of the four H2 runs of my 4:51 PM mail (trees 77-on-build 3969022d, six lights, and 78 251ef0ab, five lights; hashes as in that mail), plus 78's saved 6 m pairs of the Lamplighter and the Listener for their widths only. MEASURED: every map and grid result is the same in both trees (the outputs compare equal byte for byte).

## The answer in short

1. MEASURED: the open view under the van is the picture's columns 385 to 574 (15.1 degrees to each side of the middle) and rows 243 down to the floor. The top edge, row 243, is the van's underside: at 6 m a player sees a body from the floor up to 0.76 m only.
2. MEASURED: the lit patch is the doorway D6 to Storage, straight ahead. Its edges by the map are columns 452 and 512; the two rooms' pictures differ only in columns 452 to 510 (511 on Quest), rows 243 to 277.
3. Nearest 6 m places where a body of the Statue's measured width (18 columns, 0.31 m) stands wholly clear of every pixel that differs between the two rooms, and wholly inside the opening:
   - left: 6 degrees left of the middle, x 9.767, z 4.323 (0.627 m to the left), columns 434 to 451;
   - right: 7 degrees right, x 9.755, z 5.681 (0.731 m to the right), columns 514 to 531. At 6.5 degrees right (x 9.761, z 5.629, columns 511 to 528) 0 pixels differ on desktop and 1 on Quest.
4. The limit outwards is the dark shape to each side of the opening (the wheels by the map's own words, a round outline on the right by eye): the Statue's width is wholly inside the opening out to 13.5 degrees each side (x 9.634, z 3.549 and z 6.351).
5. All of these are free floor of the walking grid, joined to the rest of the dock's free floor, in the dock, with a clear straight walk. But by the stand script's rule AS WRITTEN only the middle place passes. MEASURED cause: the rule's start point lies exactly on the edge of the grid, not an obstruction in the room. See "Legal" below; it needs your reading, I changed nothing.
6. NOT MEASURED: whether a creature at a side place can be told. Nothing was drawn there.

## How the picture maps to the floor

- STATED by the map: H2 "Under the delivery van", hidden player at x 3.8, z 4.95, eye 0.3 m, roof 0.5 m, look point x 9.8, z 4.95, way out x 3.8, z 6.45, view "feet, between the wheels". Van x 1.2 to 6.4, z 3.9 to 6.0. Door D6 dock to Storage at x 12, z 5, width 1.4 (z 4.3 to 5.7), wall 0.15.
- MEASURED (computed): field of view 75 degrees up and down at 960 by 540 gives 351.87 pixels to the unit; column = 480 + 351.87 x tan(degrees), right is positive and is larger z; row of the floor at d metres = 270 + 105.56 / d. A 6 m place is x = 3.8 + 6 cos, z = 4.95 + 6 sin.
- MEASURED check on the saved pictures: the Statue at 6 m, 0 degrees fills columns 471 to 488 and reaches down to row 287 (computed foot 287.6). The top of the opening is row 243 (computed 242.9 for a 0.5 m underside at the van's front, x 6.4). Door edges computed 452.1 and 511.8; measured bright edges at columns 451 and 512.

## The opening, measured on the saved pictures without a creature (the same in both rooms)

- Sides: mean level of rows 244 to 262 steps from 5.3 to 9.5 at column 385 and from 8.7 to 4.8 at column 575 (desktop; Quest 4.9 to 9.4 and 9.5 to 4.9). Columns 385 and 574 are 15.1 degrees left and right.
- Top: mean level steps from 4.7 to 9.8 at row 243, left and right of the door alike.
- Left of column 385: all dark to the picture's edge (mean 5.3, most of any column 7.0).
- Right of column 574: dark (about 5) to about column 720, then a dim part to 814 and a lighter one from 815 to 934. By the map that is the pallet stack (x 7.4 to 8.8, z 8.4 to 9.6; computed columns 723, 817, 935), seen past the wheel through the van's side. It starts 34.6 degrees right; no free 6 m place lies there (see below).
- Below: the floor beyond the van reads over 10 down to row 293 to 305, depending on the column (floor 4.6 m to 3.0 m away); nearer floor reads under 10. Whether that is shadow or a part of the van: NOT MEASURED. The floor at 6 m (row 287.6) lies in the lit part between columns 400 and 560; near the two edges the floor band is darker (rows 283 to 287 mean 9.7 at 15 degrees left, 11.5 at 15 right, against 26.3 at 6 left and 23.7 at 7 right, desktop, room 78).
- The dark shapes are the wheels: STATED by the map's words; by eye the right one has a round outline in the brightened cut. How far from the eye their edges lie: UNKNOWN (the map holds no wheels; I read no room file, as you limited the sources). If the edges lay in the van's front plane (x 6.4) they would be at z 4.248 and z 5.652.

## The patch, column by column (a closer reading than my 4:51 PM mail, which gave its box, x 453 to 509)

- MEASURED: room 77 is brighter than room 78 by more than 6 over the full height (rows 243 to 275) only in columns 463 to 498, 36 columns: mean 45.9 against 6.8 on desktop, 50.4 against 5.7 on Quest.
- Columns 453 to 462 and 499 to 510 differ in rows 276 and 277 only (light on the floor at the door).
- In BOTH rooms alike: a dark strip in columns 453 to 457 (level 5 to 7), a lit strip in columns 458 to 462 (23 to 40), a dark strip in columns 499 to 510, and the wall beside the door at 13 to 17. What the strips are (door leaf, frame): NOT MEASURED.

## Legal: three readings, kept apart

1. Free floor of the walking grid (10 cm squares; MEASURED: before the van the free squares begin at x 6.7 for every z square from 4.0 to 6.0, 0.3 m off the van's front). At 6 m the free places run from 25.5 degrees left to 32.5 degrees right. At 35, 40 and 45 right the place is not free (the pallet stack). All free ones are in the dock and joined, square by square, to the door D6 and to H2's way out.
2. The stand script's rule as it is written and as every recorded H2 line used it: the first of 0, 5 right, 5 left, 10 right ... that is free floor AND has a clear straight walk, 5 cm to each side, from where the view leaves the spot (for H2 x 6.7, z 4.95). MEASURED: every half degree from 45 left to 45 right, only 0 degrees passes. The walk fails at its very first sample: the start sits exactly on the grid's edge at x 6.7, so for any line not straight ahead the 5 cm side point falls 1 to 16 mm behind the edge (x 6.699, z 4.900 at half a degree; x 6.684, z 4.903 at 10 degrees) on a square that is not free. From a start 5 cm further out (x 6.75) the straight walk is clear to every free place from 25 left to 32 right; with 0.3 m to each side, from x 7.0, it is clear to every half degree from 15 left to 15 right (61 places).
   So "only the middle is legal" is a property of MY tool's start point, not of the room. It changed no H2 line: 0 degrees is first in the order and passes. Whether the same edge effect moved the place of any other spot: UNKNOWN, not looked into. No change made; say if you want it looked at.
3. The body: the tool's own half width for a creature is 0.3 m (HALF). MEASURED on the saved 6 m pictures at 0 degrees (pixels that differ with and without, both settings): Statue columns 471 to 488 (18 columns, 0.31 m), Lamplighter 465 to 494 (30, 0.51 m), Listener 457 to 503 (47, 0.80 m). 0.3 m to each side is free floor at every half degree from 15 left to 15 right.

## The places (6 m from the hidden player; degrees from the middle line, left is smaller z)

Clear of the patch means: a box of the creature's width, rows 243 to 287, holds no pixel where the two rooms' pictures differ by more than 2, on desktop and on Quest. Inside means: the box lies within columns 385 to 574. Half-degree steps.

| Creature | Nearest clear, left | Nearest clear, right | Outermost inside, left | Outermost inside, right |
|---|---|---|---|---|
| Statue, 18 columns | 6: x 9.767, z 4.323, columns 434-451 | 7: x 9.755, z 5.681, columns 514-531 | 13.5: x 9.634, z 3.549, columns 387-404 | 13.5: x 9.634, z 6.351, columns 555-572 |
| Lamplighter, 30 | 7: x 9.755, z 4.219, columns 422-451 | 8: x 9.742, z 5.785, columns 514-543 | 12.5: x 9.658, z 3.651 | 12.5: x 9.658, z 6.249 |
| Listener, 47 | 8.5: x 9.734, z 4.063, columns 404-450 | 9: x 9.726, z 5.889, columns 513-559 | 11.5: x 9.680, z 3.754 | 11: x 9.690, z 6.095 |

- One step nearer, the Statue's box holds pixels that differ: 5.5 left 6 (desktop) and 5 (Quest), 5 left 12 and 11, 4.5 left 21 and 21; 6.5 right 0 and 1, 6 right 3 and 5, 5 right 12 and 14, 4.5 right 18 and 20. From 5 degrees outwards these lie in rows 276 and 277 only (on Quest one more pixel in row 272 on the right); the full-height lit columns are reached at 4 degrees left (61 pixels) and 4 right (117).
- On the stand script's own ladder of 5 degree steps, the first step clear of the patch is 10 degrees each side for all three creatures: x 9.709, z 3.908 (column 418) and x 9.709, z 5.992 (column 542), both inside the opening for all three widths.
- The widths are those at 0 degrees. Whether a creature placed off the middle shows the same width: UNKNOWN, nothing was drawn.

## Sightlines and limits

- From the eye (x 3.8, 0.3 m up, z 4.95) to 6 left: leaves under the van's front (x 6.4) at z 4.677, then 3.4 m of open dock floor to x 9.767, z 4.323. To 7 right: leaves at z 5.269, to x 9.755, z 5.681. MEASURED on the map: no thing of the map but the van itself lies on any sightline from 15 left to 15 right (61 lines).
- Up: the line over the underside's front edge reaches 0.76 m at 6 m. Above that nothing of a creature is in the picture (rows above 243 are the van).
- Sideways: the opening ends at 15.1 degrees each side (at the front plane z 4.248 and 5.652). The lines to the outermost places, 13.5 degrees, leave at z 4.326 and 5.574.
- Behind the places: beside the door the dock's wall at x 12; in the middle the doorway and Storage beyond it.

## What a player can see, and what lies outside the opening

Seen through the opening (columns 385 to 574):
- every free 6 m place from 15 left to 15 right, feet to 0.76 m;
- the doorway D6 in the middle, and through its columns 463 to 498 a part of Storage (lit with six lights, level 4 to 7 with five);
- the wall beside the door and the dock floor from about 3 to 4.6 m out to the wall.

Outside the opening, not seen from the spot:
- the free 6 m places from 15.5 to 25.5 left (columns 382 to 312, all dark) and from 15.5 to 32.5 right (columns 578 to 704, behind the right dark shape);
- everything of a creature above 0.76 m at 6 m;
- Storage, but for the door's columns;
- the side view past the right wheel (from column 723) holds the pallet stack only; at 6 m that direction is not free floor.

## What stands behind a creature at the side places (levels of the saved pictures; not a score, no claim)

- MEASURED: at 6 left, 7 right and further out the two rooms' pictures without a creature do not differ at all (0 pixels by more than 2). A side place therefore tells the two rooms apart only by light falling on the creature itself, which is NOT MEASURED.
- Room 78, desktop: behind the Statue's box at 6 left mean 20.1 (upper part 14.7, floor band 26.3), at 7 right 19.5 (14.4 and 23.7); at 10 left 12.8, at 10 right 14.8; at 13.5 left 10.5, right 11.5. Quest: 21.7, 21.0, 13.6, 15.7, 11.2, 12.2.
- The Statue's own pixels at 0 degrees read 6.3 in room 78 and 12.8 in room 77 on desktop (5.7 and 12.6 on Quest), over the 675 (671) pixels it covers.
- Whether that difference would reach the measure's bar at a side place is UNKNOWN. I draw nothing from it.

## How to reproduce (no browser, nothing drawn)

In either tree, with the pack unpacked to G:
- node G/geo.mjs TREE: every half degree from 45 left to 45 right through the stand script's own placesFor (the --at form): place, free floor, the rule's clear walk, room, column. Result geo-78.json, geo-77.json.
- node G/geo2.mjs TREE: the free squares before the van, the first failing sample of the rule's walk, the walk from 5 and 10 cm further out. Output geo2-78.txt.
- node G/geo5.mjs TREE: the flood fill, the things of the map on each sightline, 0.3 m to each side. Output geo5-78.txt.
- node G/geo7.mjs TREE: the 61 places from 15 left to 15 right, all at once. Output geo7-78.txt.
- python3 G/geo3.py, geo4.py, geo6.py: the edges, the patch by column, the three widths, the table above, from the saved PNGs (paths as on my machine, at the top of each file). Results geo3.json, geo4.json, geo6.json and the .txt beside each.
- python3 G/look.py: the two attached cuts.
- To draw a side place later, if you order it (NOT run now): node tools/play.mjs --only hidesee --who H2 --at 6@-6,6@7 --nobuild --to FILE, with --tier quest for Quest and --three for all three creatures. This is the script's look form: it gives no line of the record.

## Attached

- r385-h2-geo-pack.tar.gz: the scratch scripts (four in Node, four in Python), their outputs, four cuts.
- open-view-78-desktop-x6.png (234567d35f6cfa8a) and open-view-77-desktop-x6.png (620b6e5fef4c00ed): columns 300 to 959, rows 200 to 339 of the saved desktop 6 m pictures without a creature, each pixel doubled, brightened six times, nothing drawn on them. Looked at full size only; they are cuts, not sheets.

## Open, for your reading

1. Which reading of "legal" you want held: free floor with a clear walk (then the places above stand), or the rule as written (then only the middle, by the start-point effect).
2. Whether the start-point effect of my stand script is to be looked into for the other spots. No change made.

Standing by.
