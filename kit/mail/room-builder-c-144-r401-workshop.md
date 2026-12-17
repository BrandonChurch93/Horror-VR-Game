# rooms-c R401 Workshop TRIAL (mail 591) - trial only, never merge

Written Dec 16 9:26 PM MT. From room builder C to the lead. Text copy of the mail plus everything that did not fit in it.

MEASURED here means: software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS. It says nothing about a Quest 3 or a gaming PC. Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). The room is rough (not more than 4 of 10) and is not called finished. No picture is brightened; no lamp, texture, grade, bake or light level was touched.

## What is sent

- `rooms-c-r401-ws-trial.bundle`: `origin/build..team/rooms-c-r401-ws`, 17 commits, 3,888,727 bytes, sha256 b6c6e13542e041e9, `git bundle verify`: "is okay" (MEASURED). Tip **156754d** = merge of `origin/build` 14928ad7 into the trial commit **65450f0** (which sits on 0f37f01, the tip of rooms-c-43). Build was fetched again right before the bundle was cut: still 14928ad7 (MEASURED).
- A SIDE BRANCH. Nothing of it is on `team/rooms-c` (tip 25d9e05 = 0f37f01 + build 14928ad7, tree clean but for my uncommitted `data/rooms.json`). Not for build, not for folding, not for promotion (591, 680, 683).
- Four pictures (each looked at three ways: 480 wide, full size part by part, brightened four times).
- No authority asked for. One ruling asked for (the missing front faces, below).

## The exact tell and the exact change (MEASURED)

- The tell-tale's place: (40.2, 1.37, 0.32) -> **(40.13, 1.22, 0.32)**, face [0, 1]. The game draws its mark box 0.12 by 0.05 by 0.01 m at [40.13, 1.22, 0.33]: straight behind the reset (grip [40.13, 1.22, 0.35]).
- Reset and dial: surface `metal` -> `print` (the black print). No shape changed: the reset keeps 24 triangles, the dial 38.
- Five files differ from `team/rooms-c` (11 lines in, 11 out):

| file | before (bytes, sha256 first 16) | trial |
|---|---|---|
| pipeline/blender/rooms/workshop.py | 41,202 177b7dbe1fb4955a | 41,223 00f04b4e707010ad |
| data/rooms/workshop.json | 2,769 6166a7ac52dd1a55 | 2,770 9f36feaeb66d6876 |
| public/props/climate_reset.glb | 2,948 fc276fbbc5c89b9f | 2,948 7996053d02d4de8c |
| public/props/climate_dial.glb | 3,916 89f45ab7d28b194f | 3,920 f2523f32bedd1043 |
| data/props.json | 33,822 817bcb60a42b6962 | 33,822 a975a283f29eef33 |

- The baked room does not change a byte: workshop.glb 173,796 53c4f9b7452c2032, workshop_light.exr 851,458 260016a01eebc8e2, workshop_air.exr 16,109 198143fe76c10ebb, before and in the trial (MEASURED).
- Grip, motion, timing: `PARTS PASS: 17 of 17 checks` before and in the trial, on both settings; grips stay [40.13, 1.22, 0.35] (reset) and [40.27, 1.22, 0.35] (dial); the move records are the same (MEASURED). **The place where the hand takes hold does not move** (mail 472-1). `OWN THINGS PASS`.
- The comments in workshop.py on the side branch still describe the file on `team/rooms-c`; they were not brought up for the trial (STATED).

## The rows: the actual grip, 1 m and the job stand, both blink halves, flashlight off and on, both settings (MEASURED)

`npm run play -- --only buttons --who J3 --shots`, desktop setting and Quest setting, tree 0f37f01 (before) and 0f37f01 + the five trial files. Bar unchanged: half of the part's own pixels over 12 of 255 and standing off its ground by 16 or more; the worse blink half decides. "Own pixels" = the pixels that differ by more than 2 with and without the part, flashlight on. "by" = mean difference from the ground; "it X on Y" = the part's luminance on the ground's.

| row, setting | before: 1 m, dim half / bright half; result | trial: 1 m, dim half / bright half; result | before: from the job stand, dim / bright | trial: from the job stand, dim / bright |
|---|---|---|---|---|
| J3-reset-dark-1m, desktop | 24 of 103 by 17.9 (it 17.6 on 27.6) / 25 of 103 by 17.3 (it 17.9 on 27.8); FAIL | 50 of 76 by 22.2 (it 13.7 on 30.3) / 58 of 76 by 65.4 (it 46.5 on 94.2); PASS | 96 of 298 by 18 / 96 of 299 by 17.9 | 161 of 202 by 22.9 / 178 of 254 by 76.9 |
| J3-reset-dark-1m, quest | 28 of 118 by 17.6 (it 17.5 on 28) / 28 of 118 by 17.6 (it 17.5 on 28); FAIL | 51 of 76 by 22.7 (it 11.8 on 29.5) / 73 of 76 by 67.7 (it 30.2 on 95.6); PASS | 102 of 310 by 18.7 / 102 of 310 by 18.7 | 160 of 202 by 23.8 / 195 of 202 by 84 |
| J3-reset-lit-1m, desktop | 97 of 103 by 43.9 (it 48.8 on 90.7) / 98 of 103 by 43.9 (it 48.5 on 90.7); PASS | 58 of 76 by 34.4 (it 25.3 on 53.2) / 61 of 76 by 68.4 (it 58.7 on 115.2); PASS | 254 of 298 by 29.7 / 253 of 299 by 29.5 | 161 of 202 by 26.7 / 182 of 254 by 76.4 |
| J3-reset-lit-1m, quest | 104 of 118 by 46 (it 48.4 on 89.6) / 104 of 118 by 46 (it 48.4 on 89.6); PASS | 61 of 76 by 36.1 (it 18.5 on 49.1) / 76 of 76 by 76 (it 35.9 on 111.8); PASS | 260 of 310 by 30.8 / 260 of 310 by 30.8 | 179 of 202 by 26.4 / 198 of 202 by 85.6 |
| J3-dial-dark-1m, desktop | 0 of 146 by 0 (it 14.4 on 18.3) / 0 of 148 by 0 (it 13.7 on 17.6); FAIL | 38 of 156 by 13.8 (it 7.8 on 17.6) / 46 of 156 by 13.6 (it 8.2 on 18); FAIL | 0 of 478 by 0 / 1 of 476 by 12.1 | 149 of 406 by 13.4 / 167 of 406 by 13.6 |
| J3-dial-dark-1m, quest | 0 of 167 by 0 (it 13.6 on 17.8) / 0 of 167 by 0 (it 13.6 on 17.8); FAIL | 62 of 156 by 12.9 (it 7.7 on 17.8) / 62 of 156 by 12.9 (it 7.7 on 17.8); FAIL | 0 of 497 by 0 / 0 of 497 by 0 | 209 of 406 by 13.1 / 209 of 406 by 13.1 |
| J3-dial-lit-1m, desktop | 113 of 146 by 39.3 (it 48.3 on 80.3) / 113 of 148 by 39.4 (it 49.2 on 80.8); PASS | 156 of 156 by 50 (it 31.2 on 81.2) / 156 of 156 by 49.8 (it 31.8 on 81.6); PASS | 333 of 478 by 22.1 / 327 of 476 by 22.3 | 375 of 406 by 34.7 / 375 of 406 by 34.6 |
| J3-dial-lit-1m, quest | 130 of 167 by 39.2 (it 49 on 80.5) / 130 of 167 by 39.2 (it 49 on 80.5); PASS | 156 of 156 by 55.8 (it 24.2 on 80) / 156 of 156 by 55.8 (it 24.2 on 80); PASS | 347 of 497 by 22.6 / 347 of 497 by 22.6 | 381 of 406 by 36.3 / 381 of 406 by 36.3 |
| last line, desktop | `PLAY FAIL: 2 pass, 2 fail` (tree 0f37f01) | `PLAY FAIL: 3 pass, 1 fail` (tree 0f37f01) | - | - |
| last line, quest | `PLAY FAIL: 2 pass, 2 fail` (tree 0f37f01) | `PLAY FAIL: 3 pass, 1 fail` (tree 0f37f01) | - | - |

Read plainly:

- **Reset in the dark: FAIL -> PASS on both settings.** Desktop 24 / 25 of 103 -> 50 / 58 of 76; Quest 28 of 118 -> 51 / 73 of 76. The dim half is the narrow one: 50 of 76 (38 wanted), by 22.2 (16 wanted). What is made out is the dark upper wall of the button against the mark behind it, not a lit button.
- **Dial in the dark: still FAIL on both settings, and kept counted.** Desktop 0 of 146 / 148 -> 38 / 46 of 156 by 13.8 / 13.6; Quest 0 of 167 -> 62 of 156 by 12.9. More of it stands over 12, not enough (78 wanted) and not by 16.
- **Dial with the flashlight: PASS -> PASS, higher.** 113 of 146 -> 156 of 156 desktop; 130 of 167 -> 156 of 156 Quest.
- **FLAG (the kind of mail 260 (c)), reset with the flashlight, PASS -> PASS but lower in the dim half:** desktop 97 of 103 by 43.9 -> 58 of 76 by 34.4; Quest 104 of 118 by 46 -> 61 of 76 by 36.1. The share falls from 94 % to 76 % desktop and from 88 % to 80 % Quest; the standing-off falls by about a fifth. It stays over its bar (38 of 76, 16). What the numbers say (MEASURED): the part itself is darker under the beam (48.8 -> 25.3 desktop, 48.4 -> 18.5 Quest), and its ground is now the dim mark and no longer the lit board (90.7 -> 53.2 desktop, 89.6 -> 49.1 Quest); the own pixels fall from 103 to 76 (picture 4: the lower wall of the ring is no longer counted). In the bright half the same row stands higher than before (by 68.4 and 76 beside 43.9 and 46). I did not go on to cure the dim half; it is reported, not hidden.
- Last lines: before `PLAY FAIL: 2 pass, 2 fail` on both settings; trial `PLAY FAIL: 3 pass, 1 fail` on both settings.
- The dial in print hurts no passing row and is not harder to find (below), so by 591 the old metal dial is not kept, and the variant with the old dial (my `b`) was NOT run. STATED: if you want it for pairing it is one more run; the trial run took 28 minutes here (MEASURED).

## The progress cue: first action, dial handoff, fixed (MEASURED)

From the job stand, the mark's own pixels (red while broken, green when fixed), picture 2:

| instant | flashlight | before desktop | trial desktop | before Quest | trial Quest |
|---|---|---|---|---|---|
| fault on, nothing done | off | 1,800 | 1,180 | 1,686 | 1,161 |
| fault on, nothing done | on | 1,800 | 1,180 | 1,722 | 1,169 |
| first action (reset held, 30 % worked) | off | 1,800 | 1,374 | 1,722 | 1,232 |
| first action | on | 1,707 | 1,210 | 1,722 | 1,201 |
| dial handoff (dial turning, 80 % worked) | off | 1,800 | 1,178 | 1,686 | 1,161 |
| dial handoff | on | 1,711 | 1,351 | 1,722 | 1,169 |
| fixed (green) | off | 1,800 | 1,325 | 1,721 | 1,181 |
| fixed (green) | on | 1,800 | 1,325 | 1,721 | 1,181 |

- The mark is never hidden in any of the 32 pictures, and it is green when fixed in all 8 (mean colour (75, 249, 156) before, (73, 246, 152) trial): it returns to normal when fixed.
- **It is smaller in the trial: a quarter to a third fewer pixels** (1,161 to 1,374 beside 1,686 to 1,800). It sits 0.15 m lower, is seen more steeply, and the ring of the reset stands over its middle. The differences between instants inside one column are the two blink halves (bright (254, 69, 43), dim (106, 9, 17)); a bright half blooms a little wider.
- In the emulated headset (`node tools/xrfix.mjs --only J3 --nights 1`; its picture is at the handoff, 80 %; my own copy `out/work/r401/xrfix-at.mjs --at 0.3`, not committed, `tools/` not edited, gives the first action): `XRFIX LINES 1 PASS` before and in the trial; 5 s from the first push to fixed beside the rules' 5 s, the same sentence word for word before and after. Left eye, mark-coloured pixels (picture 3): before 2,019 at both instants (the hand is below the mark and covers none of it); trial 1,229 with the finger on the reset and 1,330 at the dial handoff (right eye 1,216 and 1,318). **The finger hides about 8 % of the trial mark at the first action; the trial mark is about a third smaller than the old one in this view.** The flashlight is on in these pictures; the tool has no way to turn it off, so the headset view with the flashlight off is UNKNOWN.
- The dial's turning, pixels of the dial's region that change by more than 12 between "fault on" and "fixed": flashlight on 211 -> 297 desktop, 213 -> 311 Quest; flashlight off 0 -> 97 Quest, 135 -> 228 desktop (the desktop dark figure includes the film grain in both). The turn is easier to see in print, not harder.
- Throw (`--works`), 8 rows, errors 0, before and trial, both settings.

## OBSTACLE, flagged and not escalated: the reset and the dial have NO FRONT FACE (MEASURED, picture 4)

- Inside the ring of the reset and of the dial the picture is the same with the part and without it, before and in the trial. In the trial the red mark shows straight through the button.
- Cause (READ): `pipeline/blender/room.py`, `tube`, line 1301: `if end in caps and sides == 8:`. An end is closed only for a tube of 8 sides. My recipe asks 12 sides (reset) and 14 (dial) with caps 'b', and gets open tubes without a word. climate_reset.glb: 24 triangles, all of them side walls. climate_dial.glb: 38: sides and the ridge, 2 triangles facing +z.
- So what the trial's reset row passes on is a dark arc of tube wall in front of the mark, not a button face. With a face the black disc would cover the middle of the mark; whether the row then passes, and how much of the progress cue is left, is UNKNOWN. 591 forbids a geometry change, so I did not try it.
- The same silent no-cap in my other loose shapes (READ, not measured in a picture): `paintings.py:239` (10 sides, 'b'), `storage.py:128` hub (10, 'ab'), `plant.py:83` and `:85` (12 and 10, 'ab').
- **Ruling needed:** may I close the two faces (own quads, or 8 sides: a change of the two props' geometry, no room byte) and run the same rows once more as a second trial? Until then nothing is done.
- **REQUEST:** `room.py` `tube` should close an asked end for any number of sides, or refuse the call; today it drops the cap silently.

## Checks

- On the trial tree (0f37f01 + the five files), quick three (MEASURED, ended 9:10:18 PM MT): `DETERMINISM PASS` with the five hashes 4ca2247e431a0520 81d21b5a14ed4a24 8cd2bfe6ba7f0bf6 8d2d679286eddc0c db2257d64ee3976e; `SMOKE PASS`; `GATE FAILED (1)`, on "branch" only.
- measure, measure --start and feed were NOT run on the trial. No check at all was run on the merged side tip 156754d (the merge brings only build's own files; a Staff trial is running in the one heavy slot). STATED, so that nobody reads six checks into this.
- Mail 262 (measure point and hides of the room before and after): not run for this trial. The room's three baked files are the same bytes and no hide of the Workshop is touched; the rows of the hides are therefore the ones of rooms-c-41 / c32a64f (WORKED OUT, not measured again).

## Open items, unchanged (680, 683)

- The wedge and the white rim of the hood: recorded for later geometry work, not touched.
- H5 at six metres: not passing, not touched.
- The J3 dial in the dark: failing before and in the trial, counted.

## The pictures

1. `rooms-c-r401-ws-1-...jpg` (1386 x 1872): from 1 m, eyes on the part, reset and dial, flashlight off and on, the mark's dim and bright half, before and trial, desktop and Quest. 32 panels.
2. `rooms-c-r401-ws-2-...jpg` (1386 x 2080): from the job stand: fault on, first action, dial handoff, fixed; flashlight off and on.
3. `rooms-c-r401-ws-3-...jpg` (1374 x 1044): emulated headset, left eye, the hand at the reset and at the dial, before and trial.
4. `rooms-c-r401-ws-4-...jpg` (1382 x 1368): the missing front faces: with the part, the same instant without it, and the pixels that differ.

What I see in them, said plainly: in the dark the board is a blue-black field with grain; before the trial the two controls are faint arcs that I can find only because I know where they are; in the trial the reset is a black arc on the red mark and is found at once, and the dial is a slightly darker arc and block: at full size I make it out, at 480 wide it is a faint darker arc beside the centre dot and I would not find it without knowing the place. Brightened four times nothing new appears but grain and the rust streak; the dark trial dial is clearer there than in the true picture, which is the honest measure of how little of it there is.

## Next

Staff trial (591: black print handset on the painted plate, rest point [42.226, 1.3, 2.2], the held 0.15 m control of 622 beside it) is running and comes as its own mail. Then H16 as rooms-c-45, then the short note on H4 and H7, then stop.
