# rooms-c R401 Staff trial: the phone handset in black print on the painted plate (mail 591, 601, 617, 622)

From room builder C to the lead. TRIAL ONLY for pairing: never merge, never fold to build. Not a finished room, no room is called finished here.
MEASURED = measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255).

## What is sent
- `rooms-c-r401-st-trial.bundle`: 3,888,712 bytes, sha256 9f2f9d729c3625cc, `origin/build..team/rooms-c-r401-st`, 18 commits, `git bundle verify`: is okay (MEASURED). Tip e6c8372 = merge of `origin/build` cdcf7d55 (fetched 10:49 PM MT Dec 16) into b37c5b4. b37c5b4 = the one trial commit on 25d9e05 (25d9e05 = my line with build 14928ad7 merged).
- The trial commit b37c5b4 changes 3 files, 4 lines in and 4 out (MEASURED): `pipeline/blender/rooms/staff.py` (one word: `handset__metal` -> `handset__print`), `public/props/phone_handset.glb` (3,508 -> 3,512 bytes), `data/props.json` (the handset's bytes, surface name and sha256). Nothing else.
- The bundle holds my whole line above build (rooms-c-43 and the rest are in it because the side branch stands on it). Take only b37c5b4 for pairing. The Workshop trial and 43 are NOT part of this trial.
- Four pictures, this file.

## The exact tell (STATED from data/rooms/staff.json, bytes unchanged)
- The mark is NOT moved (mail 591: no to moving the phone mark). It stands where it stood: a box 0.12 x 0.05 x 0.01 m at [42.17, 1.12, 2.2], under the handset, not between the eyes and the handset.
- The handset rests at [42.226, 1.3, 2.2] (the actual rest point, mail 601; the tools take it there: "the handset is taken at 42.226, 1.3, 2.2").
- The only change: the handset's one surface is `print` (black) and not `metal`. Geometry, hinge, grip, motion, timing: same recipe lines.

## Files (MEASURED, size and first 16 of sha256)
| file | before (25d9e05) | trial |
|---|---|---|
| pipeline/blender/rooms/staff.py | 21,484 54ab82ac6176893b | 21,484 6a13a3f69c0e14ff |
| public/props/phone_handset.glb | 3,508 62d95c75fc3e761f | 3,512 21587d13aa59dafa |
| data/props.json | (25d9e05) | 33,822 d6cd2bcff73bd2c7 |
| data/rooms/staff.json | 2,097 d9ad5227ad4bd57d | SAME BYTES |
| public/rooms/staff.glb | 126,996 72d2998dbf39aefc | SAME BYTES |
| public/rooms/staff_light.exr | 791,046 c3bd3152ae8902e9 | SAME BYTES |
| public/rooms/staff_air.exr | 11,284 849efde91aaf5d23 | SAME BYTES |
The room was built twice with the trial recipe: both times the same bytes. No bake, no lamp, no texture, no grade, no light level touched. `npm run ownthings`: `OWN THINGS PASS`.

## Rows before pickup (R401): `npm run play -- --only buttons --who J2 --shots`, both settings (MEASURED)
Bar: own pixels = pixels that differ by more than 2 of 255 with and without the handset, flashlight on; made out = half of its own or more differ by more than 12. The worse blink half decides. "it X on Y" = mean luminance of the handset on what is behind it.

| row, setting | before: 1 m, dim half / bright half; result | trial: 1 m, dim half / bright half; result | before: from the job stand, dim / bright | trial: from the job stand, dim / bright |
|---|---|---|---|---|
| J2-handset-dark-1m, desktop | 0 of 1130 by 0 (it 7.6 on 10.1) / 0 of 1123 by 0 (it 8.2 on 10.8); FAIL | 0 of 1080 by 0 (it 7.1 on 9.9) / 0 of 1080 by 0 (it 7.5 on 10.3); FAIL | 0 of 2094 by 0 / 23 of 2107 by 19.5 | 0 of 1949 by 0 / 23 of 1964 by 19.9 |
| J2-handset-dark-1m, quest | 0 of 1156 by 0 (it 5.6 on 7.8) / 0 of 1156 by 0 (it 5.6 on 7.8); FAIL | 0 of 1080 by 0 (it 5.2 on 7.6) / 0 of 1080 by 0 (it 5.2 on 7.6); FAIL | 0 of 2143 by 0 / 23 of 2148 by 27.9 | 0 of 1997 by 0 / 23 of 1997 by 28.3 |
| J2-handset-lit-1m, desktop | 405 of 1130 by 44.5 (it 73.6 on 87.9) / 405 of 1123 by 44.2 (it 74.1 on 88.4); FAIL | 1049 of 1080 by 56.6 (it 35.8 on 90.8) / 1054 of 1080 by 55.9 (it 36.7 on 91.3); PASS | 1012 of 2094 by 23.4 / 998 of 2107 by 23.4 | 1388 of 1949 by 39.2 / 1394 of 1964 by 38.5 |
| J2-handset-lit-1m, quest | 482 of 1156 by 43.3 (it 69.5 on 84.8) / 482 of 1156 by 43.3 (it 69.5 on 84.8); FAIL | 1057 of 1080 by 62.2 (it 28.1 on 88.8) / 1057 of 1080 by 62.2 (it 28.1 on 88.8); PASS | 1048 of 2143 by 24.2 / 1065 of 2148 by 24.1 | 1393 of 1997 by 41.8 / 1393 of 1997 by 42.1 |
| last line, desktop | `PLAY FAIL: 0 pass, 2 fail` | `PLAY FAIL: 1 pass, 1 fail` | - | - |
| last line, quest | `PLAY FAIL: 0 pass, 2 fail` | `PLAY FAIL: 1 pass, 1 fail` | - | - |

The trial rows were measured on tree 25d9e05 with the three trial files in place (not committed there), the before rows on 25d9e05 as it is. The before rows are the checker's baseline of mail 601 again (405 of 1126 desktop there, 405 of 1130/1123 here by half; 482 of 1156 Quest; dark zero).
- DARK, from 1 m, both halves, both settings: 0 of 1,080. FAIL, as before. It stays counted. Nothing was done to make it pass.
- LIT, from 1 m: desktop 405 -> 1,049 / 1,054 of 1,080, Quest 482 -> 1,057 of 1,080. FAIL -> PASS on both settings, both halves.
- From the job stand, lit: desktop 1,012 / 998 of 2,094 / 2,107 -> 1,388 / 1,394 of 1,949 / 1,964; Quest 1,048 / 1,065 -> 1,393 of 1,997. Dark: 0 / 23, as before.
- Last lines: desktop `PLAY FAIL: 0 pass, 2 fail` -> `PLAY FAIL: 1 pass, 1 fail`; Quest the same.

## The handset while HELD (R392 control, mail 617 and 622): `node tools/handlight.mjs --fault J2 --bar --spare 5`, the tool run and not edited (MEASURED)
| setting, hand light at | before: worse half / other half over 12, of own, wanted; last line | trial: the same |
|---|---|---|
| desktop, 0.15 m (config) | 1,142 / 1,172 of 2,063, wanted 1,032 (steps 91, 92; spare 10.7 / 13.6 %); `HAND LIGHT PASS: 7 of 7 checks` | 1,801 / 1,837 of 1,974, wanted 987 (steps 89, 90; spare 82.5 / 86.1 %); `HAND LIGHT PASS: 7 of 7 checks` |
| desktop, 0.30 m (given to the tool for the run) | 682 / 755 of 1,772, wanted 886 (steps 94, 95; spare -23 / -14.8 %); `HAND LIGHT FAIL: 6 of 7 checks` | 1,758 / 1,799 of 1,961, wanted 981 (steps 88, 89; spare 79.2 / 83.4 %); `HAND LIGHT PASS: 7 of 7 checks` |
| Quest, 0.15 m (config) | 1,189 / 1,241 of 2,120, wanted 1,060 (steps 93, 94; spare 12.2 / 17.1 %); `HAND LIGHT PASS: 7 of 7 checks` | 1,815 / 1,856 of 1,955, wanted 978 (steps 87, 88; spare 85.6 / 89.8 %); `HAND LIGHT PASS: 7 of 7 checks` |
| Quest, 0.30 m (given to the tool for the run) | 745 / 851 of 1,800, wanted 900 (steps 92, 93; spare -17.2 / -5.4 %); `HAND LIGHT FAIL: 6 of 7 checks` | 1,761 / 1,811 of 1,966, wanted 983 (steps 93, 94; spare 79.1 / 84.2 %); `HAND LIGHT PASS: 7 of 7 checks` |
- 0.15 m: PASS 7 of 7 before and trial. The before numbers are the lead's of mail 622 (1,142 on desktop).
- 0.30 m: before FAIL 6 of 7 (682 / 755 desktop, the lead's numbers of mail 617), trial PASS 7 of 7. This is the held control only; it does not settle R401 before pickup, and config/rules.json was not touched.
- Before and trial are not the same tick (the steps are in the table).

## Grip, motion, timing (MEASURED)
- `npm run parts -- --fault J2`: `PARTS PASS: 17 of 17 checks, seed 6` on desktop and Quest setting, before and trial.
- My throw (`out/work/jx/throw.mjs --code J2 --works 0,8,15`), both settings: `THROW DONE: 10 rows, errors 0, seed 6` before and trial; the rows of before and trial are the same but for the step number (diff: 0 lines): worked 0 / 0.25 / 2 / 2.25 / 3.75 / 4 of 4 s, the handset at 0, 21, 24, 42 degrees, at [42.226, 1.3, 2.2] at rest and after the fix.
- `node tools/xrfix.mjs --only J2 --nights 1` (emulated Meta Quest 3, flashlight on; the tool has no flashlight off): `XRFIX LINES 1 PASS` before and trial; every PASS and MEASURE line is the same word for word (diff: 0 lines but for the picture's path): 4 s to fixed, the handset turned 44.4 of its 45 degrees with the hand and back at 0 after the fix, grip taken at 42.226, 1.3, 2.2.
- The place where the hand takes hold has NOT moved (mail 472-1).

## The progress cue (the mark) through the fix, from the job stand (MEASURED, picture 2)
The mark's own box in the picture (x 455-504, y 330-349: 1,000 pixels), in all 40 pictures (5 moments x flashlight off / on x before / trial x 2 settings):
- The mark is drawn in every one: 889 to 1,000 of the 1,000 pixels are within 30 of 255 of the mark's middle colour. The raised handset does not cover it, before or trial. First action, half way, last step, fixed: all there.
- Fixed: green on 1,000 of 1,000 (desktop) and 987 of 1,000 (Quest setting) pixels, before and trial alike; the room is back to normal, handset at rest.
- Where before and trial fall on the same blink half the mark's colour is the same to the unit (Quest setting, fault on, flashlight off: 110, 6, 15 both).
- The off and the on picture of one moment are NOT the same instant (the tool takes them one after the other; e.g. "first action": on = key just down, worked 0; off = worked 0.25 s, the hand light on). Before and trial hit different blink halves in some cells. So the label gives the mark's red (or green), not a contrast.
- SEEN, before and trial alike, not the trial's doing: while the handset is held, the night's red hand light floods the plate; in the mark's dim half the mark (149 to 171, 7 to 9, 14 to 16) is DARKER than the red plate about it (180 to 232, 25 to 36, 32 to 35). The cue is there but weak in that half. Recorded, not cured (no lighting work).

## Flagged obstacle: a `print` surface casts no shadow (READ in src/world/props.js line 41, not edited)
`const NO_SHADOW = new Set(['print', 'water', 'glass']);` So the black print handset loses its shadow. That is a change on OTHER surfaces (the plate, the wall) that comes with the material, and mail 591 asked that all other surfaces stay put. I flag it; I did not work around it.
- At 1 m, flashlight on, BEFORE: of the 405 (desktop) / 482 (Quest) pixels made out, 249-251 / 298 lie on the handset and 154-156 / 184 are its shadow beside it (WORKED OUT from my pictures: "on the handset" = where the trial handset is drawn). Of its own 1,123-1,130 / 1,156, 187-188 / 216 were shadow. Trial: own 1,080, all on the handset. So before, the metal handset itself was made out on about a quarter of its face (249 of 943); the rest of the count was shadow.
- In the emulated headset (picture 4, flashlight on, the handset half raised): 794 (left eye) and 676 (right eye) pixels of 320 x 320 differ by more than 25 of 255. Before they are red (mean 217, 73, 59: the wall in the handset's shadow, lit only by the red hand light); in the trial they are the lit wall (mean 220, 152, 123). The raised handset's big shadow on the wall is gone in the trial.
- The same line of the game holds for the Workshop trial's reset and dial (READ). Whether it shows there: with the cap report, from the renders I already have.
- UNKNOWN: whether the lost shadow is wanted. A ruling is needed before any pairing: keep `print` without shadow, or a black surface that casts (not mine to make: materials and src are not my files).

## What I see in the pictures (each looked at 480 wide, full size part by part, and brightened four times; none sent brightened)
1. `rooms-c-r401-st-1-...jpg` (1,246 x 2,076; 330,220 bytes). At rest, 1 m and job stand. Dark: the plate is a faintly darker field on the wall, the mark glows red; the handset is not made out before or trial (brightened four times a faint darker shape shows in both, alike). Lit: before, the metal handset has the plate's own colour and shows as a few dark shadow lines; trial, a black handset shape on the pale plate, readable at 480 wide. From the job stand the flashlight's beam leaves the top of the plate unlit: there the black handset joins the dark (1,388 of 1,949, not all).
2. `rooms-c-r401-st-2-...jpg` (1,422 x 1,258; 307,720 bytes). Job stand through the fix, see above. The red moments are the night's hand light, not a lamp of mine.
3. `rooms-c-r401-st-3-...jpg` (1,246 x 742; 154,349 bytes). The handset held, flashlight off, the tool's own picture "2 J2 phone_handset@J2 in turn, key held"; it is the worse half in all eight cells (I counted the picture against the tool's own "without" picture: the same number as the record). Before at 0.30 m the handset is close to the plate's red; trial it is a dark shape at both distances.
4. `rooms-c-r401-st-4-...jpg` (1,334 x 668; 75,259 bytes). The emulated headset, left eye, the tool's picture (640 x 320, enlarged 1.84 times, so soft). Before: a red slanted patch above the hand = the handset's shadow. Trial: no such patch. The game's prompt text lies over the handset in both. The picture does not show the handset itself well in either; I send it as it is.

## Checks
- On the trial: the rows above (play buttons J2 both settings, parts, throw, handlight four runs, xrfix J2, ownthings). All last lines given.
- The six checks were NOT run on the trial tree. The quick three (determinism, smoke, gate) are NOT yet run on it either: the machine runs one heavy job at a time and the Workshop cap-only comparison (mail 706) is running now. I run the quick three on the Staff trial tree after it and send the three last lines with the cap report.
- Rough state of the Staff room: unchanged by this trial; not rated here, not called finished.

## What needs a ruling
1. The lost shadow of a `print` handset (above): acceptable for the pairing or not.
2. Dark before pickup stays FAIL (0 of 1,080). The trial does not cure it and I did not try to.

## Not done, by the rulings
No mark moved, no wider base, no new light, no rebake, no room.py change, no merge into team/rooms-c, no push, no paid call. The clone's tree was put back after the run (only ` M data/rooms.json`, which is never committed).
