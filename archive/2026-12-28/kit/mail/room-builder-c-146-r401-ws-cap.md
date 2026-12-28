# rooms-c R401 Workshop, the cap-only comparison: front faces on the reset and the dial (mail 706, 710, 727, 729)

From room builder C to the lead. TRIAL ONLY, for comparison: never merge, never fold to build, not combined with R418's shared correction. One round, no further round.
MEASURED = measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255).

## What is sent
- `rooms-c-r401-ws-cap.bundle`: 3,836 bytes, sha256 1ec999e33415bcb7, `team/rooms-c-r401-ws ^156754d ^origin/build`, 2 commits, `git bundle verify`: is okay; it needs 156754d (the tip of the Workshop trial bundle sent 9:27 PM) and build cdcf7d55 (MEASURED).
- 06d3c6c = the ONE cap commit on 156754d: 4 files, 31 lines in, 6 out. 0c49a2b = merge of `origin/build` cdcf7d55 (fetched 10:49 PM MT) on top.
- `rooms-c-r401-ws-cap.diff`: 106 lines, the text part of 06d3c6c (workshop.py, props.json).
- Four pictures made from the renders the paired rows wrote anyway (no extra render), this file.

## What the cap commit does (STATED from the recipe, MEASURED on the export)
- `pipeline/blender/rooms/workshop.py`: one local helper `front_end(R, mat, r, sides, out)` (23 lines) and two calls, one after the reset's tube and one after the dial's. A fan of quads on the tube's own rim corners (-r cos a, -r sin a, out), a = 2 pi i / sides, normal (0, 0, 1). No 8-sided substitute, no second copy of the tube, room.py not touched.
- Kept: 12 and 14 sides, radius, depth, ridge, grip, `print`, the moved mark. `data/rooms/workshop.json`: SAME BYTES as the trial (2,770 9f36feaeb66d6876).
- Baked room: SAME BYTES (workshop.glb 173,796 53c4f9b7452c2032; workshop_light.exr 851,458 260016a01eebc8e2; workshop_air.exr 16,109 198143fe76c10ebb). No bake, no lamp, no index, no reach or timing change.

| file | trial (65450f0) | cap (06d3c6c) |
|---|---|---|
| pipeline/blender/rooms/workshop.py | 41,223 00f04b4e707010ad | 42,689 44f73f457507b91b |
| public/props/climate_reset.glb | 2,948 7996053d02d4de8c | 3,652 7059ab47ee9b2a72 |
| public/props/climate_dial.glb | 3,920 f2523f32bedd1043 | 4,764 b81088cfba0220ad |
| data/props.json | 33,822 a975a283f29eef33 | 33,822 79a07c677bf1c1d1 (bytes, quads 12 -> 17 and 19 -> 25, sha256 of the two) |

## The front faces on the actual export (MEASURED, `out/work/r401/ws/capcheck.py`, my checker; yours runs independently)
| | reset (r 0.03, 12 sides) | dial (r 0.035, 14 sides) |
|---|---|---|
| triangles in all | 34 | 50 |
| triangles in the plane z = 0.03 | 10 | 12 |
| their area, m2 | 0.0027 | 0.003720553 |
| the n-gon's area, m2 | 0.0027 | 0.003720553 |
| facing out (+z) by winding | 10 | 12 |
| facing back by winding | 0 | 0 |
| stored normals all +z | True | True |
| corners on the tube's rim | True | True |
| grid points in the n-gon | 30336 | 30681 |
| covered by none (hole) | 0 | 0 |
| covered by more than one (overlap) | 0 | 0 |
| triangles beyond the plane (z > 0.03) | 0 | 2 |
- Before the cap both files had 0 triangles in that plane (the same checker on the trial's files; your number in mail 706). The dial's 2 triangles at z = 0.038 are the ridge's front, still there; the whole disc lies under the ridge (mail 710: the shallow disc underneath).
- Winding and normals: all out. Shared rim: the corners are the tube's own (true). `npm run ownthings`: `OWN THINGS PASS`.
- In the picture (picture 2, 1 m, flashlight on, desktop): the pixels that differ with and without the part go from a ring to a closed disc: reset 76 -> 432 of the 40 x 30 box, dial 156 -> 491. No old hole.

## Paired rows under 591, both settings: `npm run play -- --only buttons --who J3 --shots` (MEASURED)
Inputs match the controls: before and trial were measured on tree 0f37f01; the cap rows were measured on the same tree 0f37f01 (detached) with the cap files in place, so the two controls are reused and not rerun. Bar: own pixels = differ by more than 2 with and without the part, flashlight on; made out = half of its own or more over 12 AND a mean difference of 16 or more; the worse blink half decides.

| row, setting | before: 1 m, dim half / bright half; result | trial (open tubes): 1 m, dim half / bright half; result | cap: 1 m, dim half / bright half; result | before: from the job stand, dim / bright | trial (open tubes): from the job stand, dim / bright | cap: from the job stand, dim / bright |
|---|---|---|---|---|---|---|
| J3-reset-dark-1m, desktop | 24 of 103 by 17.9 (it 17.6 on 27.6) / 25 of 103 by 17.3 (it 17.9 on 27.8); FAIL | 50 of 76 by 22.2 (it 13.7 on 30.3) / 58 of 76 by 65.4 (it 46.5 on 94.2); PASS | 318 of 358 by 22.3 (it 11.5 on 32.2) / 344 of 433 by 82.1 (it 22.8 on 70.2); PASS | 96 of 298 by 18 / 96 of 299 by 17.9 | 161 of 202 by 22.9 / 178 of 254 by 76.9 | 679 of 732 by 22.3 / 709 of 1087 by 81.5 |
| J3-reset-dark-1m, quest | 28 of 118 by 17.6 (it 17.5 on 28) / 28 of 118 by 17.6 (it 17.5 on 28); FAIL | 51 of 76 by 22.7 (it 11.8 on 29.5) / 73 of 76 by 67.7 (it 30.2 on 95.6); PASS | 319 of 358 by 22.9 (it 10.7 on 32.1) / 345 of 358 by 86.4 (it 13.1 on 96.6); PASS | 102 of 310 by 18.7 / 102 of 310 by 18.7 | 160 of 202 by 23.8 / 195 of 202 by 84 | 678 of 732 by 22.9 / 713 of 732 by 84.7 |
| J3-reset-lit-1m, desktop | 97 of 103 by 43.9 (it 48.8 on 90.7) / 98 of 103 by 43.9 (it 48.5 on 90.7); PASS | 58 of 76 by 34.4 (it 25.3 on 53.2) / 61 of 76 by 68.4 (it 58.7 on 115.2); PASS | 332 of 358 by 28.7 (it 31.5 on 58.7) / 349 of 433 by 80.7 (it 47.5 on 113.2); PASS | 254 of 298 by 29.7 / 253 of 299 by 29.5 | 161 of 202 by 26.7 / 182 of 254 by 76.4 | 694 of 732 by 29.3 / 719 of 1087 by 84.7 |
| J3-reset-lit-1m, quest | 104 of 118 by 46 (it 48.4 on 89.6) / 104 of 118 by 46 (it 48.4 on 89.6); PASS | 61 of 76 by 36.1 (it 18.5 on 49.1) / 76 of 76 by 76 (it 35.9 on 111.8); PASS | 334 of 358 by 30.9 (it 25.4 on 54.9) / 358 of 358 by 87.7 (it 27.6 on 115.3); PASS | 260 of 310 by 30.8 / 260 of 310 by 30.8 | 179 of 202 by 26.4 / 198 of 202 by 85.6 | 708 of 732 by 30.2 / 725 of 732 by 89.9 |
| J3-dial-dark-1m, desktop | 0 of 146 by 0 (it 14.4 on 18.3) / 0 of 148 by 0 (it 13.7 on 17.6); FAIL | 38 of 156 by 13.8 (it 7.8 on 17.6) / 46 of 156 by 13.6 (it 8.2 on 18); FAIL | 245 of 491 by 13.8 (it 9.6 on 21) / 261 of 491 by 13.8 (it 9.9 on 21.4); FAIL | 0 of 478 by 0 / 1 of 476 by 12.1 | 149 of 406 by 13.4 / 167 of 406 by 13.6 | 537 of 1006 by 13.8 / 570 of 1006 by 13.7 |
| J3-dial-dark-1m, quest | 0 of 167 by 0 (it 13.6 on 17.8) / 0 of 167 by 0 (it 13.6 on 17.8); FAIL | 62 of 156 by 12.9 (it 7.7 on 17.8) / 62 of 156 by 12.9 (it 7.7 on 17.8); FAIL | 351 of 491 by 13.3 (it 9.1 on 21.1) / 351 of 491 by 13.3 (it 9.1 on 21.1); FAIL | 0 of 497 by 0 / 0 of 497 by 0 | 209 of 406 by 13.1 / 209 of 406 by 13.1 | 726 of 1006 by 13.3 / 726 of 1006 by 13.3 |
| J3-dial-lit-1m, desktop | 113 of 146 by 39.3 (it 48.3 on 80.3) / 113 of 148 by 39.4 (it 49.2 on 80.8); PASS | 156 of 156 by 50 (it 31.2 on 81.2) / 156 of 156 by 49.8 (it 31.8 on 81.6); PASS | 491 of 491 by 52.8 (it 31.1 on 83.9) / 491 of 491 by 52.7 (it 31.4 on 84.1); PASS | 333 of 478 by 22.1 / 327 of 476 by 22.3 | 375 of 406 by 34.7 / 375 of 406 by 34.6 | 983 of 1006 by 38.8 / 984 of 1006 by 38.8 |
| J3-dial-lit-1m, quest | 130 of 167 by 39.2 (it 49 on 80.5) / 130 of 167 by 39.2 (it 49 on 80.5); PASS | 156 of 156 by 55.8 (it 24.2 on 80) / 156 of 156 by 55.8 (it 24.2 on 80); PASS | 491 of 491 by 57.6 (it 25.1 on 82.6) / 491 of 491 by 57.6 (it 25.1 on 82.6); PASS | 347 of 497 by 22.6 / 347 of 497 by 22.6 | 381 of 406 by 36.3 / 381 of 406 by 36.3 | 987 of 1006 by 40.8 / 987 of 1006 by 40.8 |
| last line, desktop | `PLAY FAIL: 2 pass, 2 fail` | `PLAY FAIL: 3 pass, 1 fail` | `PLAY FAIL: 3 pass, 1 fail` | - | - | - |
| last line, quest | `PLAY FAIL: 2 pass, 2 fail` | `PLAY FAIL: 3 pass, 1 fail` | `PLAY FAIL: 3 pass, 1 fail` | - | - | - |

- RESET dark: FAIL (before) -> PASS (trial) -> PASS (cap): 318 / 344 of 358 / 433 desktop, 319 / 345 of 358 Quest.
- RESET lit: PASS all three. LIT LOSS, kept and flagged: the mean difference of the dim half falls 43.9 (before) -> 34.4 (trial) -> 28.7 (cap) on desktop and 46 -> 36.1 -> 30.9 on the Quest setting. That is a fall of more than a quarter of the before number and it stands under twice the bar of 16 (mail 260 c). The count stays high (332 of 358, 334 of 358). I did nothing about it and go no further.
- DIAL dark: FAIL in all three, kept counted. Cap: desktop 245 / 261 of 491 by 13.8 (half would be 246; the mean is under 16), Quest 351 of 491 by 13.3 (the count is over half, the mean under 16).
- DIAL lit: PASS all three: 113 of 146 -> 156 of 156 -> 491 of 491.
- Last lines: desktop `PLAY FAIL: 2 pass, 2 fail` -> `PLAY FAIL: 3 pass, 1 fail` (trial) -> `PLAY FAIL: 3 pass, 1 fail` (cap); Quest setting the same.
- The desktop bright half of the reset counts 433 own and not 358: the 75 more lie on the mark's upper and lower edge (SEEN in picture 2, white scatter): the mark's glow differs a little between the tool's "with" and "without" picture. Not the part.

## Grip, motion, timing (MEASURED)
- `npm run parts -- --fault J3`: `PARTS PASS: 17 of 17 checks, seed 10` on both settings, trial and cap.
- My throw (job stand, both settings): `THROW DONE: 8 rows, errors 0, seed 10`; rows of trial and cap the same but for the step number (diff: 0 lines).
- `node tools/xrfix.mjs --only J3 --nights 1` and my copy at 30 %: `XRFIX LINES 1 PASS` both; every PASS and MEASURE line the same word for word as the trial's (diff: 0 lines but for the path): button face at 40.13, 1.22, 0.35; dial at 40.27, 1.22, 0.35. The place where the hand takes hold has NOT moved.

## The mark through the fix, job stand (MEASURED, picture 3): visible, but less of it
Mark pixels (red or green by colour) in the eight pictures: fault on off/on, pressed off/on, handoff off/on, fixed off/on.
- desktop, before (mark at the old place): 1,800, 1,800, 1,800, 1,707, 1,800, 1,711, 1,800, 1,800
- desktop, trial (open tubes): 1,180, 1,180, 1,374, 1,210, 1,178, 1,351, 1,325, 1,325
- desktop, cap: 873, 873, 879, 877, 873, 756, 873, 873
- Quest setting, before (mark at the old place): 1,686, 1,722, 1,722, 1,722, 1,686, 1,722, 1,721, 1,721
- Quest setting, trial (open tubes): 1,161, 1,169, 1,232, 1,201, 1,161, 1,169, 1,181, 1,181
- Quest setting, cap: 770, 750, 775, 754, 770, 750, 756, 756
- The blink half is NOT matched cell by cell: each picture was taken at the half the step fell on (SEEN in picture 3: in several rows the trial stands dim where the cap stands bright). Like with like, desktop: bright half 1,351 to 1,374 (trial) against 873 to 879 (cap); dim half 1,178 to 1,210 against 756. Quest setting, dim half: 1,161 to 1,201 against 750 to 754.
- The mark is there in every state: pressed, handoff, fixed (green, 873 desktop / 756 Quest pixels), and back to normal after the fix.
- FLAG: the closed face of the reset now covers the middle of the mark that stands behind it. Through the open tube the mark showed; with the cap 750 to 879 pixels show where the trial had 1,161 to 1,374 and the old place 1,686 to 1,800. It shows on both sides of the reset and over it.
- Emulated headset (picture 4, flashlight on): the mark shows beside the finger at the reset and beside the hand at the dial. MY MISS: the cap run left out `--width 1600 --height 800`, so its picture is 640 x 320 against the trial's 1,600 x 800. Mark pixels in its left eye: 145 (first action) and 141 (handoff) at that size; times 6.25 for the area that is about 906 and 881 against the trial's 1,229 and 1,330 (WORKED OUT, rough). No rerun (no extra render).

## The dial's turn (MEASURED, same method as the trial mail: dial region x 488-542, y 283-332, pixels changing by more than 12 between fault on (dial at -90) and fixed (0))
| setting, flashlight | before | trial (open tubes) | cap |
|---|---|---|---|
| desktop, off | 143 (greatest 17.6) | 233 (greatest 23.0) | 83 (greatest 18.5) |
| desktop, on | 211 (greatest 73.5) | 297 (greatest 94.5) | 135 (greatest 81.6) |
| Quest setting, off | 0 (greatest 10.3) | 97 (greatest 19.2) | 0 (greatest 11.9) |
| Quest setting, on | 213 (greatest 69.8) | 311 (greatest 100.7) | 101 (greatest 94.0) |
- FLAG: with the cap the turn is HARDER to read than before and than the trial: a black ridge on a black disc. Lit: 211 -> 135 desktop, 213 -> 101 Quest setting. Dark: 143 -> 83 desktop (desktop counts hold some grain), 0 -> 0 Quest setting. In picture 3 the trial's dial shows a ring and a bar that turns; the cap's dial is one dark disc in the dark and a disc with a faint line in the beam.
- By mail 591 ("if changing the dial hurts a passing row or makes it harder to find, keep the old dial"): no passing row is hurt and the dial is easier to FIND (491 own pixels against 156, lit 491 of 491), but its TURN is harder to read. I leave the ruling to you and build nothing more.

## Shadow findings from the existing views (mail 729): a `print` part casts no shadow
READ: src/world/props.js line 41, `NO_SHADOW = new Set(['print', 'water', 'glass'])`. It holds for the Workshop trial and the cap as for the Staff handset. WORKED OUT from the rows' own pictures at 1 m, flashlight on ("beside" = own pixels of the metal part that lie where the print part is not drawn):
| part, setting | before: own | of them beside the part (I read them as its shadow) | of them over 12 | trial: own |
|---|---|---|---|---|
| reset, desktop | 103 | 27 | 24 | 76 |
| reset, Quest | 118 | 42 | 28 | 76 |
| dial, desktop | 148 / 146 | 30 | 19 / 20 | 156 |
| dial, Quest | 167 | 48 | 25 | 156 |
- So the metal reset's 97 of 103 lit pixels held 24 shadow pixels (28 on the Quest setting); the print reset has none. That accounts for the fall of the own count from 103 to 76 in the trial (103 - 27 = 76; 118 - 42 = 76), which I flagged at 9:27 PM without the cause. The shadows here are small (a button 30 mm across, 30 mm proud): 27 to 48 pixels at 1 m, against 187 to 216 for the handset.
- From the job stand (lit): reset 96 to 108 of 298 to 310 own pixels beside the part, dial 76 to 96 of 476 to 497.
- Staff (sent 10:52 PM): 154 to 184 of the 405 / 482 lit pixels were the handset's shadow; in the emulated headset 794 / 676 pixels of wall changed from shadow red to lit. Variant rejected by mail 729; nothing more built.
- No change made to dial, mark, lighting, controls or any material. No workaround.

## What I see in the pictures (each looked at 480 wide, full size part by part, and brightened four times; none sent brightened)
- `rooms-c-r401-ws-cap-1-from-1-m-before-trial-cap.jpg` (1592 x 1512; 439,167 bytes): From 1 m, both halves, flashlight off and on: before, trial, cap, both settings. With the cap the reset is a black disc in front of the red mark and the dial a black disc on the dark panel. In the dark the dial's disc is barely darker than the panel (by 13.3 to 13.8). In the beam the faces read dark grey-brown, the ridge a darker line.
- `rooms-c-r401-ws-cap-2-the-front-face-trial-open-cap-closed.jpg` (1382 x 1368; 186,499 bytes): 40 x 30 pixels enlarged 10 times: with the part, without it, where they differ. Trial: a ring (and the ridge). Cap: a closed disc. The scatter above and under the reset's disc lies on the mark's edges (see above).
- `rooms-c-r401-ws-cap-3-from-the-job-stand-pressed-handoff-fixed-trial-cap.jpg` (1386 x 2080; 418,878 bytes): Job stand, fault on, pressed, handoff, fixed, flashlight off and on, trial and cap. The mark shows in all; the reset's disc sits on its middle. Blink halves not matched between trial and cap cells. The cap's dial does not show its turn in the dark; in the beam its ridge is a thin dark line that does turn (level at fault on, slanted at handoff, upright at fixed). The grey dot over the controls is in every picture, with and without the parts.
- `rooms-c-r401-ws-cap-4-emulated-headset-the-hand-at-the-reset-and-at-the-dial.jpg` (1374 x 1044; 160,085 bytes): Emulated headset, left eye. The cap column is from a 640 wide picture enlarged 3 times: soft, the prompt text blurred. Sent as it is. The mark shows left and right of the reset's disc beside the finger and beside the hand at the dial; brightened four times the cap's reset face reads lit in the beam.

## Checks
- On the cap tree: capcheck (both parts), ownthings PASS, play buttons J3 both settings, parts both settings, throw both settings, xrfix twice. Last lines above.
- The six checks were NOT run on the cap tree (trial only; mail 706 asked for the paired rows). The quick three were run on the Workshop trial tree (ended 9:10:18 PM MT: `DETERMINISM PASS` with the five hashes, `SMOKE PASS`, `GATE FAILED (1)` on "branch" only; in the 9:27 PM mail); not rerun for the cap.
- The Staff quick three owed in my 10:52 PM mail: SKIPPED by mail 729 (not started).
- The committed side branch stands on build cdcf7d55 merged; the rows were measured on 0f37f01 plus the cap files (not committed there). The clone is back on team/rooms-c 25d9e05, tree only ` M data/rooms.json`.

## Kept open, unchanged (mail 680, 683)
The wedge, the hood's white rim, H5 at six metres, the dark J3 dial (still FAIL with the cap). No lip, lamp, bake or further attempt.

## What needs a ruling
1. Cap or open tubes for the comparison base: the cap closes the hole and makes the dial easier to find, but covers more of the mark behind the reset (873 pixels show where the trial showed 1,180, desktop, fault on) and hides the dial's turn in the dark.
2. The reset's lit mean under twice the bar (28.7 / 30.9), still PASS.

## Next on my list
H16 (R302, mail 694) as rooms-c-45, then the H4 / H7 feasibility note. No Staff build.
