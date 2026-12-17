# Rooms C, R401 Staff handset metal -> darksolid: the SAMPLE first (lead 807). Written 5:37 AM MT, Dec 17, 2026.

TRIAL ONLY. Not a finished room, not a bundle yet, not a request to promote. Nothing pushed, nothing published, nothing paid.
MEASURED = measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC.
Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255).

## What was done
- STATED (lead 807): Play's branch, SHA-256 348703334b2868b35d2b8ed6034e2de930ffaa6ea2982dedde42ff3786623545, tip 14a32eca on fe4589d8.
- MEASURED: the attached bundle's SHA-256 is that; `git bundle verify` okay; fe4589d8..14a32eca is 2 files, 7 lines (data/materials.json +6, pipeline/blender/room.py +1). Both are Play's; I only merged them.
- MEASURED: fresh side branch `team/rooms-c-r401-darksolid` from origin/build fe4589d8, fast-forwarded to 14a32eca. Nothing of the rejected print branch, the Workshop variants, C-43, R418 or the curtain is in it.
- MEASURED: CONTROL = the material branch with my recipe unchanged, Staff and the handset built again by the normal recipe (512, 64 samples, twice): staff.glb 126,996 72d2998dbf39aefc, staff_light.exr 791,046 c3bd3152ae8902e9, staff_air.exr 11,284 849efde91aaf5d23, staff.json 2,097 d9ad5227ad4bd57d, phone_handset.glb 3,508 62d95c75fc3e761f, props.json 32,977 ca9d730e71fa7755: the same bytes as build; no tracked file changed.
- MEASURED: TRIAL = one word in `pipeline/blender/rooms/staff.py`, function phone_handset: `'handset__metal'` -> `'handset__darksolid'`. Built twice, the same bytes both times.

## Drift (MEASURED, out/work/r401/ds/drift.log, attached)
- staff.glb, staff_light.exr, staff_air.exr, data/rooms/staff.json: SAME BYTES as the base.
- Tracked files changed: data/props.json, pipeline/blender/rooms/staff.py, public/props/phone_handset.glb. No other.
- data/props.json: 34 entries, one differs (phone_handset): bytes 3508 -> 3524, parts ["handset__metal"] -> ["handset__darksolid"], sha256 62d95c75... -> 024b92bf.... 3 lines out, 3 in.
- phone_handset.glb: the binary part (the shape) is the same 2,240 bytes (8c3cd7ab3fdd6c95). In its text only the three names (material, mesh, node) and the base colour (0.30, 0.33, 0.30 -> 0.01, 0.01, 0.01) differ. Metal 0, rough 0.5, two-sided: unchanged.
- `npm run ownthings` on the trial: `OWN THINGS PASS`.

## Rows, desktop setting only so far (MEASURED, tree 14a32eca; `npm run play -- --only buttons --who J2 --shots`)
| row, setting | control (metal): 1 m, dim half / bright half; result | trial (darksolid): 1 m, dim half / bright half; result | control: from the job stand, dim / bright | trial: from the job stand, dim / bright |
|---|---|---|---|---|
| J2-handset-dark-1m, desktop | 0 of 1130 by 0.0 / 0 of 1123 by 0.0; FAIL | 0 of 1270 by 0.0 / 0 of 1271 by 0.0; FAIL | 0 of 982 by 0 / 23 of 1088 by 19.5 | 0 of 1247 by 0 / 23 of 1336 by 20.2 |
| J2-handset-dark-1m, quest | - | - | - | - |
| J2-handset-lit-1m, desktop | 405 of 1130 by 44.5 / 405 of 1123 by 44.2; FAIL | 1208 of 1270 by 57.0 / 1209 of 1271 by 56.4; PASS | 1013 of 2112 by 23.5 / 994 of 2113 by 23.5 | 1690 of 2271 by 38.9 / 1698 of 2285 by 38.1 |
| J2-handset-lit-1m, quest | - | - | - | - |
| last line, desktop | `PLAY FAIL: 0 pass, 2 fail` (tree 14a32eca) | `PLAY FAIL: 1 pass, 1 fail` (tree 14a32eca) | - | - |
| last line, quest | - | - | - | - |

Aimed at (the middle of the part's own box by the data): [42.226, 1.3, 2.2]; the place's origin: [42.476, 1.2, 2.2]; the game has the part at rest at: [42.226, 1.3, 2.2].
1 m row: eyes at [43.226, 1.62, 2.2], 1.05 m from the part; job stand: eyes at [42.9, 1.62, 2.2], 0.75 m.
Bar (as the record says it): 565 pixels or more over 12 of 255, differing by 16 or more in the mean.

Read of it: the dark row before pickup FAILS in both (0 pixels over 12): kept, not cured. The lit row at 1 m goes FAIL -> PASS on desktop (405 of 1,130 -> 1,208 of 1,270 in the worse half). The trial's own pixels are more (1,270 against 1,130) because the dark body differs from the box behind it over its whole outline. In the dark rows at the job stand the second number is the pixels differing by more than 2 in that dark pair, as the record gives it.
Quest setting: UNKNOWN until the rest has run (it is running now).

## The shadow on the wall, by pixels (MEASURED from the lit pictures with and without the handset; WORKED OUT outline)
The outline of the handset's body = its own pixels in C145's shadowless receipts (evidence only, no file of that branch is used in the build). Checked: at 1 m this control's own pixels are C145's metal own pixels to the pixel (1,123 of 1,123 and 1,130 of 1,130); from the job stand they agree in 2,026 / 2,021 and differ in 87+81 / 91+73 (desktop grain), so the stand's split is rougher.
| view, half (desktop) | metal: own / over 12 | metal: beside the outline, darker by over 12 (the shadow); wall there with / without | darksolid: own / over 12 | darksolid: shadow; wall there with / without | shadow pixels in both / metal only / darksolid only | outline mean with the handset: metal / darksolid (without it) |
|---|---|---|---|---|---|---|
| 1m, desktop, a | 1123 / 405 | 154; 28.6 / 78.6 | 1271 / 1209 | 158; 28.7 / 78.3 | 154 / 0 / 4 | 83.7 / 35.6 (91.4) |
| 1m, desktop, b | 1130 / 405 | 156; 28.1 / 78.1 | 1270 / 1208 | 158; 27.5 / 77.8 | 156 / 0 / 2 | 83.1 / 34.5 (90.8) |
| stand, desktop, a | 2113 / 994 | 292; 13.5 / 48.1 | 2285 / 1698 | 293; 13.4 / 48.3 | 291 / 1 / 2 | 35.9 / 16.9 (46.0) |
| stand, desktop, b | 2112 / 1013 | 290; 12.4 / 47.5 | 2271 / 1690 | 294; 12.2 / 47.3 | 288 / 2 / 6 | 34.3 / 14.6 (44.4) |

Read of it: the shadow stays. At 1 m 154 / 156 shadow pixels with metal, 158 / 158 with darksolid, every metal shadow pixel is also a darksolid one; the wall in it is 28 to 29 of 255 against 78 without the handset, the same in both. From the job stand 292 / 290 and 293 / 294.

## The emulated headset, the handset half raised (the side angle of C145's picture 4)
- MEASURED: control `XRFIX LINES 1 PASS`, trial `XRFIX LINES 1 PASS`; both: "the handset is taken at 42.226, 1.3, 2.2 ... the body stood at 42.95, 2.25; the head at 1.7 m"; 4 s of the night from the first grip to fixed beside the rules' 4 s. The place where the hand takes hold has NOT moved.
- MEASURED (640 by 320 picture, left eye 320 by 320): the two pictures differ by more than 12 in 139 pixels (x 160..176, y 165..196: the piece of the handset seen beside the hand; 132 darker, mean 148.0 -> 93.6); right eye 114. The slanted dark-red patch on the wall (the shadow): 5,568 pixels (R over 150, G and B under 70, in x 100..220, y 110..260) with metal, 5,576 with darksolid.
- The picture is small (the tool's default). A 1,600 by 800 one of both follows with the full mail.

## What I see in the picture (looked at 480 wide, part by part, brightened four times)
- Flashlight on, 1 m and job stand: the metal handset is the box's colour and is read only by the thin dark lines of its shadow; the darksolid handset is a dark bar with the same shadow at its left.
- Flashlight off: the handset cannot be made out in either. Brightened four times a slightly darker bar shows in both; it is under the bar of 12. This is the open failure, kept.
- The mark (red box) is the same in both.

## Not done yet (running, about an hour: Quest rows, parts, throw through the fix and after return, hand light 0.15 m and 0.30 m, then the same for the control)
No regression seen so far, so the run goes on. No alternative trial is made. The six checks are not run on this trial unless you ask.
