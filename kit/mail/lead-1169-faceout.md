# The turn inside the Security office locker

Dec 25, 2:03:48 PM MT, lead 1169. MEASURED in Quest 3 emulation on SwiftShader. The normal turn showed the Statue through the shut steel door in both eyes. Its head came within 89.278 mm of the midpoint between the eyes, short of the 110 mm minimum. The later flashlight switch still led to dawn with all three repairs done.

## Which way the guard looks

The [earlier catch](lead-1168-latched.md#where-the-guard-faced) left the guard looking at plaster. The [usual turn](../../src/xr/index.js#L329) runs on a normal entry, but the game had already changed from play to caught. The [test patch](../../tools/lib/faceout-R704.patch) records one transition. The Statue has to catch the guard at H22 on the very step that changes entering to hidden. The game must still have a fully black entry frame to turn under. Both turn settings still have to allow it.

The test uses the direction a player would look to step out of that locker. It does not aim at a hunter, change the catch time, steer the wrist, move the guard to another spot or change the light. The game still reads the head and the sticks during play. The catch has its own movement after play ends.

The [scripted turn checks](../../tools/lib/faceout-cuts.mjs) covered 23 hiding spots in 1,173 sequences and 3,854 displayed updates. They include 207 disabled-turn cases and 116 targeted turns. These are tests of the XR code, not that many nights in a browser. Other hunters, other hiding spots, ordinary entries and turns disabled at either switch must still agree with the installed code.

## The same two runs

Both start at the title on Night 1, seed 9. Follow the [existing route](../../FLOWS.md#switching-off-at-the-office-locker). Both finish three repairs. The left glove pulls from 199 to 201 mm and asks to hide at step 39,452. The only deliberate change between the two routes is the right trigger timing.

- Earlier: the beam goes out at 39,352. At 39,540 the picture is black and the guard still faces the back. At 39,541 the guard is both hidden and caught at 659 seconds, 5:29 AM. In the test the view faces out as the picture returns. The night still ends in a loss.
- Later: the beam goes out at 39,528. The guard looks out through the locker and wins at 43,186, 6:00 AM. 19 matching stereo observations on that visit had identical live pixels to the installed game. The night report and start of Night 2 passed on both visits.

The full capture stopped after 1,440 monitored seconds. The replacement retained every control and simulation step but took fewer photographs: 20 on the loss and 19 on the win. The early lunge samples are listed here; times between them are not measured images.

## Is the view clear

The left and right images are 640 by 640 each. Compare the normal picture with a paused redraw of the same pose without the Statue. The numbers are from the eye buffers before JPEG compression. A difference can confirm there is something on the screen. It cannot tell whether it belongs there.

| Steps from contact | Entry darkness | Flashlight | Changed pixels, L / R | Strong pixels, L / R | Clears contrast, L / R |
| ---: | ---: | --- | ---: | ---: | --- |
| +0 | 0.944444 | on | 10,654 / 15,617 | 1,319 / 2,276 | no / no |
| +1 | 0.888889 | on | 25,714 / 31,113 | 4,790 / 5,686 | yes / yes |
| +6 | 0.611111 | on | 26,330 / 26,073 | 19,249 / 19,028 | yes / yes |
| +12 | 0.277778 | off | 23,322 / 23,085 | 21,238 / 21,106 | yes / yes |
| +17 | 0 | on | 27,743 / 27,724 | 26,660 / 26,681 | yes / yes |
| +18 | 0 | off | 28,759 / 28,952 | 26,294 / 26,444 | yes / yes |
| +22 | 0 | off | 43,321 / 43,439 | 37,717 / 38,225 | yes / yes |
| +27 | 0 | off | 53,702 / 53,630 | 45,337 / 45,680 | yes / yes |
| +42 | 0 | on | 224,921 / 224,907 | 221,704 / 221,480 | yes / yes |
| +72 | 0 | on | 381,129 / 392,183 | 375,446 / 389,842 | yes / yes |
| +84 | 0 | on | 381,129 / 392,183 | 375,446 / 389,842 | yes / yes |

The first sampled contrast passes were +1 and +1 in the left and right eye respectively. At +17, removing the Statue changed 27,743 / 27,724 pixels (left / right) in the trial. In the installed view at that instant, it changed none.

## The solid surfaces

The [motion check](../../tools/lib/faceout-track.mjs) follows the actual stand-in through the lunge. It compares the photographed head positions and their projections to the reconstructed path. Between the photographs, the collision check uses quarter-step poses. These are calculated poses, not extra photographs.

Across 337 reconstructed poses the closest distances to the Statue mesh were: left eye 94.511 mm (head, +48.25); right eye 92.251 mm (head, +48.25); midpoint 89.278 mm (head, +48.25). The 110 mm test failed. Contact with the room or locker: +0 to +9, +39.25 to +84.

The [head test](../../tools/lib/faceout-rays.mjs) and [whole-body test](../../tools/lib/faceout-gate.mjs) ask different questions. The first checks the head footprint. The second casts rays through a fixed grid of pixel centres at 16-pixel intervals, using the actual deformed triangles. It compares how the renderer draws each surface with where that same surface would block the view from either side. It requires a colour change at the same pixel and a depth margin over 1 mm. The counts are sampled rays, not a count of every bad pixel.

In left / right order, 1,763 / 1,787 sampled rays met a solid surface before the visible Statue. Of those, 154 / 168 hit its head first among the body parts. Another 2,711 / 2,830 reached the Statue clear of the tested surfaces. These are totals across 11 photographed instants.

The [separate check](../../tools/lib/faceout-witness.mjs) uses Three's Raycaster on the indexed office mesh and the skinned body, rather than reusing the first intersection calculations. Distances here are measured along the ray, not along the camera axis. The pixel coordinates are for one eye from its top left.

| Step | Eye | Pixel | Surface | Metal or plaster | Statue | Behind |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| +17 | Left | 328, 168 | front | 382.929 mm | head at 2202.815 mm | 1819.886 mm |
| +17 | Right | 312, 168 | front | 382.904 mm | head at 2201.718 mm | 1818.814 mm |

Verified 22 selected examples against the original meshes. Counts are not headset performance measurements.

The lines from both eyes to the centre of the head cross the [middle door](../../pipeline/blender/rooms/office.py#L249) at 1,792 mm above the floor at +17, above the highest vent. At +0 and +1 the same lines cross above the door's 1,840 mm top edge. This locates the metal that an opening would need to clear. A line to the centre does not by itself prove a visible pixel.

Reject the turn on its own. At +17 the door blocked every tested line to the projected head in both eyes, including all 2,499 strong pixels per eye. The door is drawn from the outside only. The moving grip plate is not an opening in that steel. The reconstructed head also intersected the plaster at the start and the locker later in the lunge. Opening the door alone would not solve the wall contact or the clearance failure.

## Pictures

All eight rows are live stereo images with no brightness change, mask removal or camera substitution. Captions sit outside the two eye buffers. Only the top row of 1473 is the installed game. These are stand-ins, not final creature artwork.

- [1473: the same instant after the fade](../../deliver/Horror%20VR%20Game%20-%201473%20-%20Office%20locker%20at%20the%20same%20instant%20before%20and%20during%20the%20turn%20test%20in%20emulated%20VR%20-%201280x1400.jpg). The top row faces the back. The bottom row shows what the ordinary turn does during the interrupted entry.
- [1474: the lunge](../../deliver/Horror%20VR%20Game%20-%201474%20-%20Statue%20stand-in%20lunging%20toward%20the%20locker%20in%20the%20emulated%20VR%20turn%20test%20-%201280x2100.jpg). The trial at +12, +27 and +72 steps. Each step is one sixtieth of a second.
- [1475: the later switch](../../deliver/Horror%20VR%20Game%20-%201475%20-%20Later%20flashlight%20switch%2C%20view%20from%20the%20locker%20and%20dawn%20in%20the%20emulated%20VR%20test%20-%201280x2100.jpg). The grip, the view through the locker and the three-repair win in the trial. This is a different run from the catch.

The attached [Preview 06](lead-991-night.md#preview-06) is the earlier silent desktop edit, not this test. It lasts 26 seconds and contains flashes at 13–14.5 seconds.

## Repeat the check

Use the [installed game](https://github.com/BrandonChurch93/Horror-VR-Game/commit/ccc461ec6de4e2e139d459430f9be4c31c96f35f) with these test files, the [R703 replays](lead-1168-latched.md#repeat-the-check) and their dependencies. The [build script](../../tools/lib/faceout-build.mjs) loads the [fixture](../../tools/lib/faceout-source.mjs) into the build in memory and checks the full package against the isolated build. The local trial ID is a label, not a pushed revision. The installed XR file stays untouched.

Run from the project root, one command at a time. Use the saved archives with read. To make new ones use run instead of read for each visit in a separate workspace with the same input archives. Never overwrite the controls.

```sh
export DIORAMA=out/work/diorama532 FACEOUT_WINDOW=1
node tools/lib/faceout-cuts.mjs
node tools/lib/faceout-build.mjs
node tools/lib/faceout-window.mjs read latched
node tools/lib/faceout-window.mjs read locker
node tools/lib/faceout-check.mjs latched locker
node tools/lib/faceout-gate.mjs
node tools/lib/faceout-stills.mjs read out/work/proof461
```

Read the failed list in Decision, not just the process exit. A successful measurement of a collision is still a failed candidate. The separate loopback client also reached the Security office. That check is not a measurement on a physical Quest.

| Record | Identifier |
| --- | --- |
| Installed package | c966e8b63c7568193b285040ed5f405b06602d80a0bb9d56d0ed876aee30aeaa |
| Isolated test and XR file | 13da8e9c0596704e1635c1f40cd3988c81f20c84 / ef7b6bd31a209e3a734834fa5472324e5caf9f4b |
| Isolated and rebuilt package | 6851d925a1edd89a4a84ff18ffaf7d624a4a836625eace5c99278dabaf8b6943 |
| Turn cases | 84c1464e132f79a92ba38f63e9fbc0a2142361f061216c724258fb18ab50bf93 |
| Early and late visits | 2fc19399a9a59cb9441e6102168531e0938ef2ee515dedfe626a17172108ab8a / 30d011dacec35df9e7cd6c677e429aa8ba965413e5da0c7278b55856468c8c18 |
| Common pull and both reports | 6cec68a281d0d5f81299a2f72417598c7c0a78b1f7828ce1b7caac2affe12a91 |
| Solid surfaces and head clearance | 482c516a04b49ff5329d52455d506a16117907d00de2ca1568eb543fe4e73d26 |
| Picture record | b521cb12372ff643611bbfbaad7e71e35e0823c4c381ad0299e688d46ae30a8f |

## The next run

R705: Test a separate, solid middle door on the office locker. Keep the fixed frame, top rail, adjacent steel and plaster in place. Check the full swing against the guard and the Statue, then check the approach and lunge through the real opening in both eyes with at least 110 mm clearance. Do this in isolation before changing play. Do not hide surfaces, point the headset at the hunter or steer the player's wrist. Preserve the same pull, the later win, disabled turns, other catches and Night 2.

UNKNOWN: what a player perceives during the flicker, real headset performance, comfort and the revision served by the private preview. No independent art or film review here.
