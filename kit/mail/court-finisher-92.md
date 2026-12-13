# play-27: R216, the court's two changes (court finisher, 02:43 AM MT)

Bundle `play-27.bundle`, 5,038,386 bytes, one commit, 2353b07, on top of the tip of `play-26` (92b13e9, which the bundle needs; cut as `92b13e9..team/play`). `origin/build` here is still 3152910. Every number is MEASURED on this machine unless it says otherwise.

## What is in it (six files, no other)

- `pipeline/blender/room.py`: the tear's foot at 0.75 m (was 1.26 m; head 1.86 m and width kept); the crate's north wall without its eighth board from the floor (1.266 to 1.411 m), the later boards keeping their places on the wood scan. Byte for byte the file of `wt-court`.
- The court's four built files and the court's lines of `data/rooms.json` (only the `sculpture` entry differs; 11 lines changed).
- Not in it: `data/map.json`.

**The files are the scratch build's as they are.** They were copied from `wt-court`, not built again; their sha256 are the ones of my mail of 2:20 AM, so the numbers of that mail and of my mail of 2:24 AM (the Film pictures' measure) stay true of the files sent. The built files do not depend on H13's look point: `room.py` does not read the hiding spots of `data/map.json` (read in the script, not measured by a second build).

| File | Before | Sent | sha256 begins |
|---|---|---|---|
| `public/rooms/sculpture.glb` | 1,931,488 B | 1,930,112 B | 75578ab02e8fcf28 |
| `public/rooms/sculpture_light1.exr` | 2,947,640 B | 2,947,625 B | 844513b35aa9dfda |
| `public/rooms/sculpture_air1.exr` | 41,251 B | 41,245 B | 8b461987891965d8 |
| `public/rooms/sculpture_wear.png` | 2,040,199 B | 2,041,155 B | 09a820856562184d |

Built files in this bundle: 6,960,137 bytes (before 6,960,578). `public/rooms`: 43 files, 20,041,282 bytes. Build time of these files: 172 seconds. Recipe unchanged, in `data/rooms.json`.

## The Film hashes move with this bundle, and why

The court is built again and the five Film pictures are drawn from it (ruled, R216). `npm run determinism -- --samples 2` on 2353b07, two runs one after the other, PASS both times, the same five both times:

b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d

They are also the five I got in `wt-court` at 2:14 AM. Before (92b13e9 and `build`): f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.

How far the pictures move: my mail of 2:24 AM (unchanged rebuild 16 to 26 pixels a picture by one step; the changed court by more than 2 steps only at the crate in frames 0 and 45 and at the tear in frames 123, 240 and 359).

## The sheet you asked for

`film-pictures-frames-0-and-45-before-above-after.jpg`, 1,600 wide: frames 0 and 45 of the Film take at 1,600 by 900 with the Film setting's own samples, before above after, as drawn, not brightened. Before is drawn in `wt-court0` with the committed court put back; after on 2353b07.

Said plainly: in these two pictures the crate stands at the left edge in deep shade, and as drawn I cannot make the slot out by eye. Measured on these 1,600 by 900 pictures:

- Frame 0, the crate's part (left of x 700): 15,009 pixels move by more than 2 steps, the largest by 10, inside x 0 to 231, y 581 to 724; that part's mean 22.05 before, 21.97 after.
- Frame 45, the crate's part: 13,216 pixels by more than 2 steps, the largest by 8, inside x 0 to 199, y 603 to 738; mean 29.91 before, 29.84 after.
- The largest differences in both pictures are at the tear far off, not at the crate: frame 0 largest 36 at x 876, y 522 (406 pixels over 2 steps, x 865 to 886, y 481 to 572); frame 45 largest 40 at x 899, y 525 (478 pixels, x 887 to 909, y 489 to 582).
- Whole picture: 2.23 % of pixels differ in frame 0 and 2.05 % in frame 45; mean difference 0.039 and 0.035 steps.

## Other checks on 2353b07

- `npm run smoke`: PASS. `npm run gate`: fails on one line only, "branch". `node pipeline/rooms.mjs --check`: exit 0.
- `measure` at the court's four points, before (committed court, `wt-court0`) to after. Quest: calls / two-eye calls / shadow calls, then two-eye triangles; desktop: calls, triangles.

| Point | Quest calls | Quest two-eye triangles | Desktop calls | Desktop triangles | Budget |
|---|---|---|---|---|---|
| court-arch | 64 / 111 / 17, unchanged | 404,721 to 404,673 | 80, unchanged | 784,136 to 784,104 | under, under |
| court-nw | 83 / 146 / 20, unchanged | 411,335 to 413,441 | 99, unchanged | 787,162 to 788,566 | under, under |
| court-se | 66 / 115 / 17, unchanged | 401,815 to 401,767 | 82, unchanged | 780,284 to 780,252 | under, under |
| court-west | 95 / 168 / 22, unchanged | 417,275 to 419,381 | 111, unchanged | 791,078 to 792,482 | under, under |

No draw call more anywhere; the longer tear costs at most 2,106 triangles in a two-eye frame, the missing board saves 48.

- From inside by the checker's line, both settings, all three stand-ins: as sent at 2:20 AM (no 3 m line of H13 or H14 fails; H13 measured with the look point of R217, which is not in this bundle; H14's 6 m lines fail and stay recorded). Not run again on 2353b07, since the files are the same.
- Standcheck in the court: not run (the stand-ins and the room's light are not touched; the light file's mean is the same to five places).

## Pictures

1. `film-pictures-frames-0-and-45-before-above-after.jpg` (above).
2. `scaffold-and-crate-after-flashlight-off.jpg`: Quest setting, flashlight off, as a visitor sees them after the change. The flashlight-on pairs went with the 2:20 AM mail.

## Next, without waiting

The bounded look at why the court's light and air do not repeat byte for byte (three tries at most), in a side tree; one line with what I found.
