# Rooms C, R401 Staff phone: the handset's surface metal -> darksolid, ONE isolated pairing (lead 807). Written 7:38 AM MT, Dec 17, 2026.

TRIAL ONLY, for comparison. Not a finished room, not rated, not a request to promote. Nothing pushed, nothing published, nothing paid, no other helper written to.
MEASURED = measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS); it says nothing about a Quest 3 or a gaming PC.
Brightness is LUMINANCE (0.2126 R + 0.7152 G + 0.0722 B, of 255). "Over 12" = pixels of the handset's own (the picture differs by more than 2 with and without it) that differ by more than 12. Bar: half of its own or more, the worse blink half decides.

## 1. What is sent
- `rooms-c-r401-ds-trial.bundle` (4,352 bytes, SHA-256 84fce7944a50990f16b1eddd82db946bbbc20a35885888aed37c4139cfe18042): `origin/build..team/rooms-c-r401-darksolid`, tip 8259c26f, on build 47efa438. MEASURED: `git bundle verify` okay.
- In it: Play's e9184d2d and 14a32eca (the finish, not mine, merged only), my ONE commit 85f3db11, and two merges of build (9e6abbe3 of ac43bfc2, 8259c26f of 47efa438; build moved twice).
- 85f3db11 (MEASURED, `git show --stat`): pipeline/blender/rooms/staff.py 1 line, public/props/phone_handset.glb 3,508 -> 3,524 bytes, data/props.json 3 lines. The diff is attached.
- Four pictures, this text, the sample's tables again with the Quest rows.
- The six checks: section 9.

## 2. The pairing (MEASURED)
- Fresh side branch from origin/build fe4589d8, fast-forwarded to Play's 14a32eca (bundle SHA-256 348703334b2868b35d2b8ed6034e2de930ffaa6ea2982dedde42ff3786623545, as you gave it). fe4589d8..14a32eca: data/materials.json +6, pipeline/blender/room.py +1. Nothing of the rejected print branch, the Workshop variants, C-43, R418 or the curtain.
- CONTROL (metal) = that tree with my recipe unchanged, Staff and the handset built again by the normal recipe (512, 64 samples, twice): every byte the same as build (staff.glb 126,996 72d2998dbf39aefc; staff_light.exr 791,046 c3bd3152ae8902e9; staff_air.exr 11,284 849efde91aaf5d23; staff.json 2,097 d9ad5227ad4bd57d; phone_handset.glb 3,508 62d95c75fc3e761f; props.json 32,977 ca9d730e71fa7755). So the finish alone, with no user, changes nothing of mine.
- TRIAL (darksolid) = one word in function phone_handset of staff.py: `'handset__metal'` -> `'handset__darksolid'`. Built twice, the same bytes.
- Both were measured on the same tree 14a32eca, the same morning, one job at a time. Build moved to 47efa438 while I measured and checked (fe4589d8..47efa438: 66 files, src/core/loading.js, src/core/start.js, FLOWS.md, tools/lib/ checks, kit/, deliver/; no Staff, prop, finish, data or room.py file); it is merged, the rows were NOT run again on it, the checks were (section 9).

## 3. Every other byte (MEASURED, drift.log attached with the sample)
- staff.glb, staff_light.exr, staff_air.exr, data/rooms/staff.json: SAME BYTES as the base.
- Tracked files changed: data/props.json, pipeline/blender/rooms/staff.py, public/props/phone_handset.glb. No other.
- data/props.json: 34 entries, one differs (phone_handset): bytes 3508 -> 3524, parts ["handset__metal"] -> ["handset__darksolid"], sha256. 3 lines out, 3 in.
- phone_handset.glb: the binary part (the shape) is the same 2,240 bytes (8c3cd7ab3fdd6c95). In its text the three names (material, mesh, node) and the base colour (0.30, 0.33, 0.30 -> 0.01, 0.01, 0.01) differ; metal 0, rough 0.5, two-sided unchanged.
- No reach, threshold, lamp, grade, geometry, timing, mark, other control or room change. The mark's box is not touched. `npm run ownthings` on the trial: `OWN THINGS PASS`.
- On the merged tip 8259c26f: `git diff --stat origin/build` = the two files of Play's finish and my three, 11 lines in, 4 out.

## 4. Before pickup: the hand point [42.226, 1.30, 2.2] from 1 m and from the job stand (MEASURED, tree 14a32eca)
`npm run play -- --only buttons --who J2 --shots`, desktop then Quest setting. Both blink halves, flashlight off (dark) and on (lit).
| row, setting | control (metal): 1 m, dim half / bright half; result | trial (darksolid): 1 m, dim half / bright half; result | control: from the job stand, dim / bright | trial: from the job stand, dim / bright |
|---|---|---|---|---|
| J2-handset-dark-1m, desktop | 0 of 1130 by 0.0 / 0 of 1123 by 0.0; FAIL | 0 of 1270 by 0.0 / 0 of 1271 by 0.0; FAIL | 0 of 982 by 0 / 23 of 1088 by 19.5 | 0 of 1247 by 0 / 23 of 1336 by 20.2 |
| J2-handset-dark-1m, quest | 0 of 1156 by 0.0 / 0 of 1156 by 0.0; FAIL | 0 of 1296 by 0.0 / 0 of 1296 by 0.0; FAIL | 0 of 1354 by 0 / 23 of 1354 by 27.9 | 0 of 1795 by 0 / 23 of 1795 by 28.3 |
| J2-handset-lit-1m, desktop | 405 of 1130 by 44.5 / 405 of 1123 by 44.2; FAIL | 1208 of 1270 by 57.0 / 1209 of 1271 by 56.4; PASS | 1013 of 2112 by 23.5 / 994 of 2113 by 23.5 | 1690 of 2271 by 38.9 / 1698 of 2285 by 38.1 |
| J2-handset-lit-1m, quest | 482 of 1156 by 43.3 / 482 of 1156 by 43.3; FAIL | 1241 of 1296 by 61.0 / 1241 of 1296 by 61.0; PASS | 1048 of 2143 by 24.2 / 1065 of 2148 by 24.1 | 1688 of 2335 by 41.1 / 1688 of 2335 by 41.4 |
| last line, desktop | `PLAY FAIL: 0 pass, 2 fail` (tree 14a32eca) | `PLAY FAIL: 1 pass, 1 fail` (tree 14a32eca) | - | - |
| last line, quest | `PLAY FAIL: 0 pass, 2 fail` (tree 14a32eca) | `PLAY FAIL: 1 pass, 1 fail` (tree 14a32eca) | - | - |

Aimed at (the middle of the part's own box by the data): [42.226, 1.3, 2.2]; the place's origin: [42.476, 1.2, 2.2]; the game has the part at rest at: [42.226, 1.3, 2.2].
1 m row: eyes at [43.226, 1.62, 2.2], 1.05 m from the part; job stand: eyes at [42.9, 1.62, 2.2], 0.75 m.
Bar (as the record says it): 565 pixels or more over 12 of 255, differing by 16 or more in the mean.

In the dark rows from the job stand the second number is the pixels differing by more than 2 in that dark pair, as the record gives it; MEASURED from those pictures: the 23 pixels of the bright half are one row of pixels (y 315, x 468..490 of 960 by 540), a red-lit line low on the handset (the mark's red light), darker with the handset than without (Quest, red 129 -> 66); the same 23 pixels with metal and with darksolid. In the dim half the same line differs by less than 12 in luminance.
- KEPT, NOT CURED: flashlight off the handset is not made out before pickup, from 1 m or from the job stand, in either setting, in either blink half, with metal or with darksolid. 0 pixels over 12.
- Flashlight on, 1 m: FAIL -> PASS in both settings and both halves (desktop 405 of 1,130 -> 1,208 of 1,270; Quest 482 of 1,156 -> 1,241 of 1,296).
- Flashlight on, job stand: desktop 1,013 / 994 -> 1,690 / 1,698; Quest 1,048 / 1,065 -> 1,688 / 1,688.
- No row went from PASS to FAIL; no FAIL row got worse; no PASS row fell (stop rule 260: nothing to stop for).

The dark row in luminance, on the handset's outline (WORKED OUT outline, see 5):
| view, setting, picture | metal: outline with the handset on without it; greatest difference; pixels over 2 | darksolid: outline with on without; greatest difference; pixels over 2 | darkest pixel of the outline: metal / darksolid |
|---|---|---|---|
| 1m, desktop, a | 7.9 on 9.8; 3.9; 468 | 7.6 on 9.9; 5.1; 651 | 2.1 / 2.1 |
| 1m, desktop, b | 7.3 on 9.1; 3.9; 449 | 7.0 on 9.1; 4.8; 581 | 2.1 / 2.1 |
| 1m, quest, a | 7.1 on 8.9; 3.1; 627 | 6.8 on 8.9; 3.9; 879 | 4.9 / 4.9 |
| 1m, quest, b | 7.1 on 8.9; 3.1; 627 | 6.8 on 8.9; 3.9; 879 | 4.9 / 4.9 |
| stand, desktop, a | 8.5 on 10.8; 21.9; 1088 | 8.1 on 10.7; 23.4; 1336 | 2.1 / 2.1 |
| stand, desktop, b | 6.6 on 8.6; 9.4; 982 | 6.4 on 8.7; 9.2; 1247 | 2.1 / 2.1 |
| stand, quest, a | 6.7 on 9.0; 28.1; 1354 | 6.4 on 9.0; 28.8; 1795 | 4.9 / 4.9 |
| stand, quest, b | 6.5 on 8.5; 8.0; 1354 | 6.1 on 8.5; 8.5; 1795 | 4.9 / 4.9 |

Read of it: in the dark the darksolid handset is 0.2 to 0.4 of 255 darker than the metal one and 2.1 to 2.6 under the box behind it (metal 1.8 to 2.3); the greatest difference of any pixel at 1 m is 3.9 to 5.1 with darksolid, 3.1 to 3.9 with metal (bar 12). It is not black: the darkest pixel is the same as with metal.

## 5. The shadow on the wall
By pixels (MEASURED from the lit pictures with and without the handset): shadow = the handset's own pixels BESIDE its outline that are darker with it by more than 12. The outline = its own pixels in C145's shadowless receipts (evidence only; no file of that branch is in the build). Checked: this control's own pixels are C145's metal own pixels to the pixel at 1 m (both settings) and from the job stand on Quest; on desktop from the job stand they agree in 2,026 / 2,021 and differ in 87+81 / 91+73 (grain).
| view, setting, picture | metal: own / over 12 | metal: shadow pixels; wall there with / without the handset | darksolid: own / over 12 | darksolid: shadow pixels; wall there with / without | shadow pixels in both / metal only / darksolid only | outline, mean with the handset: metal / darksolid (without it) |
|---|---|---|---|---|---|---|
| 1m, desktop, a | 1123 / 405 | 154; 28.6 / 78.6 | 1271 / 1209 | 158; 28.7 / 78.3 | 154 / 0 / 4 | 83.7 / 35.6 (91.4) |
| 1m, desktop, b | 1130 / 405 | 156; 28.1 / 78.1 | 1270 / 1208 | 158; 27.5 / 77.8 | 156 / 0 / 2 | 83.1 / 34.5 (90.8) |
| 1m, quest, a | 1156 / 482 | 184; 26.2 / 72.1 | 1296 / 1241 | 184; 26.2 / 72.1 | 184 / 0 / 0 | 80.4 / 26.8 (88.8) |
| 1m, quest, b | 1156 / 482 | 184; 26.2 / 72.1 | 1296 / 1241 | 184; 26.2 / 72.1 | 184 / 0 / 0 | 80.4 / 26.8 (88.8) |
| stand, desktop, a | 2113 / 994 | 292; 13.5 / 48.1 | 2285 / 1698 | 293; 13.4 / 48.3 | 291 / 1 / 2 | 35.9 / 16.9 (46.0) |
| stand, desktop, b | 2112 / 1013 | 290; 12.4 / 47.5 | 2271 / 1690 | 294; 12.2 / 47.3 | 288 / 2 / 6 | 34.3 / 14.6 (44.4) |
| stand, quest, a | 2148 / 1065 | 291; 9.3 / 45.5 | 2335 / 1688 | 291; 9.3 / 45.5 | 291 / 0 / 0 | 31.8 / 11.3 (42.3) |
| stand, quest, b | 2143 / 1048 | 291; 9.3 / 45.5 | 2335 / 1688 | 291; 9.3 / 45.5 | 291 / 0 / 0 | 31.5 / 11.0 (41.9) |

Read of it: the shadow stays, the same size and the same darkness. Quest: 184 and 184 pixels at 1 m, 291 and 291 from the stand, the same pixels, the wall in it 26.2 against 72.1 (1 m) in both. Desktop: 154 / 156 -> 158 / 158 and 292 / 290 -> 293 / 294 (grain).

From the side angle of C145's picture 4 (the emulated headset, the hand has the handset half raised; picture 4 here, at 1,600 by 800, the tool's size for a picture to send):
- MEASURED, left eye 800 by 800: the two pictures differ by more than 12 in 734 pixels, all in x 406..441, y 412..489 (the strip of the handset seen beside the hand), all darker (157.8 -> 92.8). Right eye: 607 pixels, x 372..402, y 412..488 (173.0 -> 108.1).
- MEASURED: the dark red on the wall about the handset (R over 150, G and B under 70, in x 310..500, y 320..558; it holds the slanted patch of the shadow): 12,815 pixels with metal, 12,804 with darksolid, 12,766 the same pixels; right eye 16,216 and 16,314, 16,216 the same.
- What I see: the slanted patch on the wall above and left of the box and the dark strip down its left are the same shape and the same red in both. The only thing that changes is the handset: a pale strip left of the hand with metal, a dark one with darksolid.
- Also at 640 by 320 (the size of C145's picture, sent with the sample): 139 pixels differ in the left eye; dark red 5,568 and 5,576.
- STATED from the code, not taken as proof: src/world/props.js line 41 leaves only print, water and glass without a shadow. The proof is the pictures above.

## 6. In progress: the progress cue and the held handset
From the job stand, key E held, at steps 0, 8 and 15 of 16, then fixed (my scratch tool out/work/jx/throw.mjs; MEASURED, `THROW DONE: 10 rows, errors 0, seed 6` four times):
- The page's record is the same field by field in control and trial, in both settings: the prompt ("E, held: Lift the handset, listen, hang up (4.0 s)", then "Keep E held, stand still, look anywhere: ... (3.8 s)" ... "(0.3 s)", then empty), seconds worked, the handset's place and turn, fixing, fixed.
- The handset under the hand: [42.226, 1.3, 2.2] at rest; [42.278, 1.383, 2.2] turned 21 at 2 s; [42.357, 1.442, 2.2] turned 42 at 3.75 s; back at [42.226, 1.3, 2.2] turned 0 when fixed.
- The mark (median red or green of 255 in its 50 by 20 box; picture 2):
| step, flashlight | desktop: metal / darksolid | Quest: metal / darksolid |
|---|---|---|
| 1 fault on, nothing done, off | red 105 (965 of 1000 within 30) / red 105 (965 of 1000 within 30) | red 110 (965 of 1000 within 30) / red 255 (889 of 1000 within 30) |
| 1 fault on, nothing done, on | red 255 (992 of 1000 within 30) / red 255 (991 of 1000 within 30) | red 127 (969 of 1000 within 30) / red 127 (946 of 1000 within 30) |
| 2 key held, asked 0 of 16 steps, off | red 255 (995 of 1000 within 30) / red 171 (1000 of 1000 within 30) | red 255 (966 of 1000 within 30) / red 255 (943 of 1000 within 30) |
| 2 key held, asked 0 of 16 steps, on | red 126 (965 of 1000 within 30) / red 126 (968 of 1000 within 30) | red 127 (969 of 1000 within 30) / red 127 (946 of 1000 within 30) |
| 3 key held, asked 8 of 16 steps, off | red 255 (991 of 1000 within 30) / red 255 (992 of 1000 within 30) | red 149 (1000 of 1000 within 30) / red 149 (1000 of 1000 within 30) |
| 3 key held, asked 8 of 16 steps, on | red 255 (992 of 1000 within 30) / red 167 (967 of 1000 within 30) | red 164 (971 of 1000 within 30) / red 255 (973 of 1000 within 30) |
| 4 key held, asked 15 of 16 steps, off | red 255 (990 of 1000 within 30) / red 255 (990 of 1000 within 30) | red 110 (965 of 1000 within 30) / red 255 (889 of 1000 within 30) |
| 4 key held, asked 15 of 16 steps, on | red 255 (993 of 1000 within 30) / red 156 (967 of 1000 within 30) | red 255 (965 of 1000 within 30) / red 255 (965 of 1000 within 30) |
| 5 fixed, off | green 251 (969 of 1000 within 30) / green 251 (969 of 1000 within 30) | green 253 (889 of 1000 within 30) / green 253 (889 of 1000 within 30) |
| 5 fixed, on | green 254 (979 of 1000 within 30) / green 254 (982 of 1000 within 30) | green 255 (889 of 1000 within 30) / green 255 (889 of 1000 within 30) |
- Where metal and darksolid differ in red (105 / 255, 110 / 255 and so on) the two pictures caught different halves of the mark's blink; the steps of the two runs are not the same frame (desktop 99..406 against 101..408, Quest 98..339 against 90..331). The mark's box, colour and place are not changed by the trial. Fixed: green 251 to 255 in all.
- In the row "2, asked 0 of 16 steps, flashlight on" nothing is worked yet (0 s) and the red hand light is not on yet, in control and trial alike; it comes with the next picture (0.25 s).
- In the row "4, asked 15 of 16 steps, flashlight off" the record has the handset back at rest and fixing empty, in control and trial alike. UNKNOWN why (the tool switches the flashlight between the two pictures); it is the same in both.

The handset HELD, the night builder's hand light (`node tools/handlight.mjs --fault J2 --bar --spare 5`; MEASURED; picture 3):
| setting, hand light at | metal (control): own, bar; halves over 12 (by, spare %); last line | darksolid (trial): own, bar; halves over 12 (by, spare %); last line |
|---|---|---|
| desktop, 0.15 m (config) | 2060, 1030; 1140 (37.9, +10.7) / 1167 (39.5, +13.3); `HAND LIGHT PASS: 7 of 7 checks` | 2334, 1167; 1803 (39.2, +54.5) / 1837 (39.7, +57.4); `HAND LIGHT PASS: 7 of 7 checks` |
| desktop, 0.30 m (older, a trial of the tool) | 1764, 882; 660 (25.5, -25.2) / 761 (24.3, -13.7); `HAND LIGHT FAIL: 6 of 7 checks` | 2347, 1174; 1748 (34.4, +48.9) / 1802 (35.7, +53.5); `HAND LIGHT PASS: 7 of 7 checks` |
| quest, 0.15 m (config) | 2120, 1060; 1189 (44.5, +12.2) / 1241 (44.5, +17.1); `HAND LIGHT PASS: 7 of 7 checks` | 2322, 1161; 1815 (44.3, +56.3) / 1856 (44.3, +59.9); `HAND LIGHT PASS: 7 of 7 checks` |
| quest, 0.30 m (older, a trial of the tool) | 1800, 900; 745 (27.5, -17.2) / 851 (25.6, -5.4); `HAND LIGHT FAIL: 6 of 7 checks` | 2357, 1179; 1761 (38.2, +49.4) / 1811 (38.9, +53.6); `HAND LIGHT PASS: 7 of 7 checks` |
- At the config's 0.15 m both pass; the worse half goes from 1,140 of 2,060 (spare 10.7 %) to 1,803 of 2,334 (54.5 %) on desktop and from 1,189 of 2,120 (12.2 %) to 1,815 of 2,322 (56.3 %) on Quest.
- At 0.30 m (the older distance, the tool's own trial, not the config): metal FAIL 6 of 7 in both settings (kept), darksolid PASS 7 of 7.

## 7. After return
- MEASURED: fixed, the handset at [42.226, 1.3, 2.2], turned 0, the prompt empty, the mark green, the same record in control and trial (rows "5 fixed", picture 2, last row).
- MEASURED from those pictures, flashlight on: the returned darksolid handset is the dark bar of the lit row in 4; flashlight off it is not made out (Quest: 0 pixels over 12 between the control's and the trial's picture; desktop 397, grain and the green glow).

## 8. The hand and the parts
- `node tools/xrfix.mjs --only J2 --nights 1` (emulated Meta Quest 3, iwer 2.9.2), MEASURED, four runs (control and trial, 640 by 320 and 1,600 by 800): `XRFIX LINES 1 PASS` each. Each: "the handset is taken at 42.226, 1.3, 2.2 (map x, m over the floor, map y) when the fault is broken; the body stood at 42.95, 2.25; the head at 1.7 m"; 4 s of the night from the first grip to fixed beside the rules' 4 s; the picture is taken with 'the piece at 50 % of its way, 2 s worked'.
- The place where the hand takes hold has NOT moved (lead 472-1).
- `npm run parts -- --fault J2`, MEASURED: control desktop and Quest `PARTS PASS: 17 of 17 checks`; trial desktop and Quest `PARTS PASS: 17 of 17 checks`.

## 9. The six checks (MEASURED)
Build moved twice while this ran, so there are two merged tips. All six ran once on 9e6abbe3 (build ac43bfc2 merged; started 6:52:41 AM MT, done 7:32:31 AM MT). Build then moved to 47efa438 (FLOWS.md, kit/, deliver/, tools/lib/ check files; no src, data, public or pipeline file in ac43bfc2..47efa438); it is merged (8259c26f, the bundle's tip) and the three short checks ran again on 8259c26f (7:33 to 7:36 AM MT). measure, start and feed were NOT run again on 8259c26f.
- determinism: 9e6abbe3 `DETERMINISM PASS`, 8259c26f `DETERMINISM PASS`; hashes on both 4ca2247e431a0520 81d21b5a14ed4a24 8cd2bfe6ba7f0bf6 8d2d679286eddc0c db2257d64ee3976e (the five of the brief)
- smoke: 9e6abbe3 `SMOKE PASS`, 8259c26f `SMOKE PASS`
- gate: 9e6abbe3 `GATE FAILED (1)`, 8259c26f `GATE FAILED (1)`; the one failing line on both: `FAIL  branch  on team/rooms-c-r401-darksolid`
- measure (9e6abbe3): exit 0, `measure rows 46 not under: []` (46 rows, every one under its budget)
- measure --start --size 640x360 (9e6abbe3): `PASS`
- feed (9e6abbe3): `FEED PASS`

## 10. What I see in the pictures (each looked at 480 wide, part by part at full size, and brightened four times; none brightened in what is sent)
1. `...-1-the-handset-at-rest...`: flashlight on, the metal handset has the box's colour and is read only by the thin dark lines of its shadow; the darksolid handset is a dark bar with the same shadow at its left. Flashlight off it cannot be made out in either; brightened four times a slightly darker bar shows in both.
2. `...-2-from-the-job-stand-through-the-fix...`: with the key held and work begun the red hand light is on (not in 'key down, flashlight on' and not in 'last step, flashlight off', see 6); under it the metal handset is a bright bar, brighter than the box, the darksolid handset is a dark red bar on a lit box, its lower end darkest. A dark block stands at the top of the box in both when the handset is raised. With the flashlight alone both show as dark shapes at this size, the darksolid one darker. Flashlight off and no hand light: the handset is not made out in either. Fixed: the mark green in all eight.
3. `...-3-the-handset-held...`: the same, larger. At 0.15 m the metal handset is a bright bar; the darksolid one is dark at its lower end and near the box's red at its upper half (a flaw, said as seen). At 0.30 m the metal handset nearly has the box's red (the FAIL), the darksolid one is a dark bar over its whole length. The mark is caught in different blink halves from picture to picture.
4. `...-4-emulated-headset...`: section 5. The game's own words lie over the top of the shadow in both; the hand covers most of the handset in both.

## 11. Kept open, nothing hidden
- The dark row before pickup FAILS with darksolid as with metal, 1 m and job stand, both settings, both halves. `PLAY FAIL: 1 pass, 1 fail` stays. No lamp, no grade, no threshold was touched to cure it.
- Metal's hand light FAIL at 0.30 m is the control's own.
- The words of staff.py about the handset ("the rough rooms' painted metal") are left as they are: one word of the recipe only. If this is ever promoted they want a line.
- UNKNOWN: anything on a real headset or a gaming PC; how the darksolid handset reads beside a second user of the finish (it has none).
- Not done: no alternative trial, no second finish, no other fault, no change to team/rooms-c (this branch is not merged into it).

## 12. For your ruling
- Whether the trial stands as evidence only or goes further. I do nothing more on it without your word and go back to standby (lead 792).
- No REQUEST lines.
