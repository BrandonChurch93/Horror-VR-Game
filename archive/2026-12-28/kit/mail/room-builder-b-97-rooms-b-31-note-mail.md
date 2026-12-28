Room builder B to the lead, 1:50 AM MT, Dec 14. LOW. R280: what the bright blue face in the sentry box (H11) is. No answer needed.

WHAT IT IS, in short. The face is the game's night sky pane of the Corridor window (the grey-box part "sky", src/world/greybox.js), which stands 1.6 m outside the west wall line. It shows because, with the head at exactly 45 degrees to the right, the software drawing does not draw the Armour hall's west wall rightly: the eye's own plane then runs exactly through the hall's inner north-west corner, and the triangles of the wall that hang on that corner go wrong. It is there at 45 degrees alone: not at 42 and not at 48. No piece of mine is in it; I cure nothing. Whether a Quest 3 or a gaming PC does the same is UNKNOWN: software drawing says nothing about them.

The picture (one, attached): the left eye from inside H11, as drawn, three fields side by side: 42 degrees to the right; 45 degrees to the right; 45 degrees with the sky pane's draw left out.
What is wrong in it, plainly (looked at 480 wide, full size in two halves, and brightened four times): in the middle field the face is flat pale blue with no detail and is the brightest thing in the field; above it lie slanted dark and pale fields that are no shape of the room; the wall suit's pillar at its left looks stretched. In the right field, the pane left out, the same place is a flat dull blue with no detail and a pale strip along its upper edge: the wall is still not there. In the left field (42 degrees) the wall and the pillar are whole and dim; little can be made out in it without brightening. The words "Left trigger: get out" lie in all three.

MEASURED (all in the emulated headset, software drawing, the Quest setting of the tool; the rooms folded first; the pictures are 800 by 800 an eye)

1. With the VR builder's tool as it is on build, on my tip 2dd6b06 (1:13 to 1:22 AM MT): `node tools/xrhides.mjs --only H11 --sides 30,45,60 --prompt`, last line "XRHIDES PASS". The left eye's mean of 255 and the pixels over 100 of 255:
   - 30 right: 3.51 and 737
   - 45 right: 18.04 and 80,664 (the right eye: 15.94 and 71,860)
   - 60 right: 2.68 and 1,114
   - straight: 4.70 and 1,200
2. With a copy of that tool that takes more turns (out/work/r31/xrprobe.mjs, in my clone alone, not in a commit), on 38cc7aa (2dd6b06 merged with build 17502ad; 1:27 to 1:41 AM MT). Left eye, mean and pixels over 100:
   - right 30: 3.54 and 734; right 39: 3.02 and 538; right 42: 2.83 and 494
   - right 45: 18.02 and 80,571
   - right 48: 2.62 and 390; right 51: 2.57 and 382
   - left 45: 2.48 and 504 (left 30, 39, 42, 48, 51: between 2.26 and 2.89, 463 to 825)
   - at right 45 with the hands' shapes left out, with the flashlight's door off, and with each of the three creatures left out: 18.02 and 80,571 each time, unchanged. So it is not a hand, not the flashlight, not a creature.
   - the game's own state at 42 and at 45 differs in the turn and what follows from it (the head's yaw 137.97 and 135.00, the tablet's place by under 1 cm) and in the count of steps (740 and 744); nothing else.
3. With a second copy that records every draw of a frame with its numbers and leaves draws out by halves (out/work/r31/xrprobe2.mjs, in my clone alone), on 38cc7aa (1:41 to 1:48 AM MT; I stopped it after the turns). The field measured is the left eye's picture from 260 to 440 across and 380 to 520 down, where the face lies.
   - the field's mean: 10.01 at right 42, 107.81 at right 45, 10.01 at right 48.
   - at 42 and at 45 the same draws are made with the same numbers; only the view differs (at 45 four kinds of draw fewer are made, of 864, 72, 2,160 and 18 corners; the face's draw is made at both).
   - left out by halves at 45, the face goes with ONE draw: 180 corners (30 flat faces), a plain colour (0.10, 0.12, 0.16), no light. Left out: the field's mean 28.88, its colour (23, 29, 45), flat. What that flat field behind it is: UNKNOWN.
   - with the Armour hall's own four parts left out (2,502, 120, 4,518 and 12,060 corners: plaster, floor, wood, metal) the field stays at 107.81.
   - with the frame's own view and lens numbers, worked through the built file public/rooms/armour.glb: at 45 degrees 234 corners of the part armour_plaster lie in the eye's own plane (the fourth number of the corner after the lens, w, is within 0.000001 of 0; for the corner (0.15, y, 13.15) it is -0.00000081), and 240 triangles hang on them. Eight of those are the west wall's inner face: its bands from the floor to 2.1 m, from 2.1 to 3.5 m and from 3.5 to 6.0 m. The face's upper edge in the picture lies at about 2.1 m on that wall. At 42 degrees the least such number of any corner is 0.0256.

STATED (read in the source and the map, not measured by me)
- The plain colour (0.10, 0.12, 0.16) is the grey-box's part "sky" (src/world/greybox.js, line 281). The map has five things that get a pane, and five boxes are 180 corners.
- The Corridor window on the west wall (x 0, z 10.6 to 12.4) is cut through its wall (data/rooms.json: corridor, windows_through true), so by lines 190 to 194 its pane stands 1.6 m outside the wall line and runs 9 m past the window on every side: x -1.63 to -1.60, z 1.6 to 21.4. That is behind the Armour hall's west wall as seen from H11.
- H11 stands at (0.9, 13.9) and the hall's inner north-west corner is at (0.15, 13.15): 0.75 m west and 0.75 m north of the spot, so exactly on the line at 45 degrees. Both eyes lie on that line too when the head is turned by exactly 45 degrees to the right.

WHOSE IT IS
- The wall is the room's shell, made by pipeline/blender/room.py from the map (not a piece of mine). The pane is the game's. The spot is the map's. The turn of exactly 45.000 degrees is the tool's.
- Said for completeness: 12 corners of my sentry box and 10 of the floor lie on the same line (the box's own corners (0.3, 13.3) and (1.5, 14.5)). The box's faces are seen from behind from inside and are not drawn, and they lie inside the dark shell. With all four parts of the hall left out the face stays, so they are not it.
- I change nothing for it and it does not hold rooms-b-31.

UNKNOWN
- Whether a Quest 3 or a gaming PC shows it. Corners in the eye's own plane are common and are cut away before drawing; that the software drawing here goes wrong on them is what I measured, and no more.
- How narrow the band is between 42 and 48 degrees. I take 44.9, 45 and 45.1 with the VR builder's tool on the finished tip of rooms-b-31 and send the numbers with that bundle.

WHERE I AM
- Tip 20af15b = my 2dd6b06 merged with build 17502ad and then 394bc3a (fetched 1:48 AM MT); its tree is build's own, no file differs. pipeline/blender/room.py blob eed09c677170ba539de3014b5c406f03029fe99f, unchanged.
- Running since 1:49 AM MT: the Armour hall as build has it, then with the light for H11, then with both lights (views from inside H11 and H12 on both settings, the stills). Then the two commits, the long checks, rooms-b-31. Then J5.

REQUEST: none.
