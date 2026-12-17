# Play 263 (HIGH) · R408 desktop comparison, shapes off and on · 9:49 AM MT, Thu Dec 17, 2026

Answer to lead 851. One focused desktop comparison on the held R408 trial. No feature work, no promotion, no game code changed.

## Sent
- `r408-trial-3389bd70.bundle`, 25,421 B, sha256 e54375f4ce9da9e8dbcef333b02882b1b98481b1c3d2c1f4dd204a2d0be30bf2, range 1e330c4c..r408-trial (4 commits), verified.
- Tip `3389bd703608889703f0360704653daae26ae45a`: merge of build `1e330c4c6ce23f0d44e406f5dbbc72a695485b3e` (contains 713e0d46) into 47c87f6f. No conflicts, trailer once, not pushed. The merge adds no change of mine: the trial against build is the same ten files as Play 256.
- Four pictures (JPG 88, 1,600 px wide, each looked at in full), `r408-desktop-receipts.tgz` (91,520 B, sha256 fc9c3f7a…9bd06d87: four traces, program lists, scripts, logs), this text.
- Built files: none new. `--props 1` and `--loose 1` run again on the merge: every file and data/props.json byte-equal (git status clean). Shape files 10,796 / 32,424 / 29,328 B, sha256 equal to the record.

## Base and switches (MEASURED)
- Line: existing `r408-trial` in `wt-r408b` (play 256 line). No new branch, no rebase, no unrelated trial or startup branch.
- Switch: `look.shapes.on` = 0 in config/showcase.json, off default kept. On for one page by the address word `shapes=1`; off by `shapes=0`.
- Compiled game from the tip (`npm run build`, dist git-ignored): script sha256 7789d0d9d1fa5cefb3bf068a0375aebd5d0402aca4190dbf79d08c44576281ff, commit word 3389bd7.
- Test code, outside the game, git-ignored: `out/work/r408/desk/shapes-desktop.mjs` (Night's grab-desktop-check.mjs from lead 851 with only the address word, a picture and the copies' facts at every stage, a hide-and-show measure and the program list added) and `probe-programs.mjs`. Both in the receipts.
- Setup: desktop tier, seed 1, 1280×720, mode live, Enter to start, Night's placements unchanged. Cases still and run (Shift+A). Four passes: off, on, and each again with the hide-and-show measure.

## State at matched steps (MEASURED)
| stage | rules step | body step | held |
|---|---|---|---|
| home | 1 | 1 | none |
| carrying | 1 | 2 | N7 |
| flight | 1 | 4 | none |
| landed | 4 | 46 | none |
| offer | 5 | 61 | none |
| result | 5 | 62 | still: N3 · run: N7 |
| settled | 7 | 91 | still: N3 · run: N7 |

- Every field of every stage (place, look, pace, held thing, N3 and N7 places, how drawn, prompt, torch) is equal off and on, equal across all four passes, and equal to your trace on 713e0d46. Only the page's own count of steps at the start differs (120 to 122).
- Control (still): offered N3, holds N3. Moving (Shift+A): offered N3, holds N7, 0.0667 m moved. Same off and on. The shapes change nothing in which thing is taken. R431 is Night's.
- No page error, no failed request, in any pass. Files served: 121 off, 124 on (the three shape files).

## What is drawn (MEASURED from the meshes, 28 of 28 stage readings on, 28 of 28 off)
- Off: N3 is the kind's own jar (480 triangles, 0.22 m wide, 0.30 m tall). N7 is the kind's own wooden frame with sticks (200 triangles, 0.30 × 0.34 × 0.20 m): the thing that reads as a tray.
- On: N3 shows `bottle` (144 triangles, 0.076 m wide, 0.30 m tall). N7 shows `tin` (140 triangles, 0.156 × 0.16 × 0.164 m). So at every stage asked: at home, in that carry, one body step into flight, landed beside N3, and in the hand after each pickup.
- Both are `as: copy` in both settings. No fallback to a box or a body was taken.

Pixels that change when the thing is hidden and shown again (the thing and its shadow), and their mean light of 255. After each of the 56 measures the picture came back with no pixel more than 2 of 255 away.

| stage | thing | off | on |
|---|---|---|---|
| home | N7 | 6,930 px, 83.0 | 2,503 px, 98.7 |
| carrying (in hand) | N7 | 38,354 px, 6.0, cut by the top edge | 13,364 px, 6.0, cut by the top edge |
| flight | N7 | 177,215 px, 7.5 | 83,066 px, 7.8 |
| landed | N7 | 4,444 px, 52.7 | 1,854 px, 57.9 |
| landed | N3 | 3,694 px, 147.7 | 1,166 px, 138.2 |
| offer | N7 | 4,739 px, 43.8 | 2,007 px, 41.6 |
| offer | N3 | 3,599 px, 151.8 | 1,147 px, 138.3 |
| result, still (in hand) | N3 | 60,190 px, 12.1 | 16,028 px, 13.1 |
| result, run (in hand) | N7 | 66,183 px, 6.6 | 27,772 px, 6.6 |
| settled, still | N3 | 60,196 px, 12.1 | 16,028 px, 13.1 |
| settled, run | N7 | 62,217 px, 6.8 | 26,339 px, 6.9 |

## Missing geometry and fallbacks
1. MEASURED: the crate and the stack themselves are drawn in neither setting. On shows one bottle for "Crate of empty bottles" and one tin for "Stack of paint tins": the thing the hand takes, not the place it is taken from.
2. MEASURED: in the hand and just thrown the thing stands outside the flashlight and is close to black in both settings (mean 6 to 13 of 255). Mail 352 allows it; no glow added. It reads as a dark outline, not as a tin.
3. MEASURED: in the first carry (looking down) the held tin is cut by the top edge of the picture in both settings. After the two later pickups the bottle and the tin are whole in the picture.
4. STATED from the code, place numbers MEASURED equal off and on: Night's src/game/things.js still places a copy by the kind's box, not by `copyShape(code)`. In the hand the foot hangs 0.169 m under the hold point for the tin (its own half height is 0.08 m); on its side a tin would lie 0.15 m up, not 0.078 m. Not changed, Night's file.
5. MEASURED: the shapes a copy does not show are still sent with no size: counted as triangles, drawing nothing (costs below).
6. MEASURED: pictures at home, landed, offer and settled are byte-equal between two passes of one setting. At carrying, flight and result (one body step after an action) they differ between some pages; the state does not.

## Costs on this desktop scene (MEASURED, last frame at each stage)
| stage | draw calls off / on | triangles off / on | programs off / on |
|---|---|---|---|
| home | 55 / 55 | 66,298 / 83,490 | 45 / 47 |
| carrying | 57 / 57 | 66,322 / 83,514 | 45 / 47 |
| flight, landed | 55 / 55 | 74,276 / 91,468 | 46 / 48 |
| offer | 56 / 56 | 74,286 / 91,478 | 46 / 48 |
| result, settled | 58 / 58 | 74,310 / 91,502 | 46 / 48 |

- Triangles +17,192 at every stage: +8,596 in the picture and +8,596 in the flashlight's shadow map = 9 × 372 + 10 × 416 + 8 × 136, the joined shapes of all 27 copies.
- Shadow draw calls equal (11 to 13). Textures 73 / 73. Geometries equal. Vertex bytes 45,732,130 → 45,814,742 (+82,612).

## The +25 programs, accounted from the keys (MEASURED)
The probe's own walk on Quest, on the tip, with every program's key and users read from the renderer at the end, off and on. Programs 365 off, 390 on: 33 keys only on, 8 only off, net +25.

| programs | count | why |
|---|---|---|
| folded shadow programs (key `copy-fold`), used by the three kinds' depth material | +9 | new; the 158 stock shadow programs all stay |
| folded metal (`fold+copy-air`, clang kind) | +8 | the plain metal copy program stays for the door leaves and the flashlight, which shared it |
| folded crock (shatter kind) | +8 | the plain crock copy program stays for the broken jar, which shared it |
| folded mopwood (clatter kind) | +8 | |
| plain mopwood copy program | −8 | no other kind used it |
| sum | +25 | |

- The 8 of each are the eight light and output states the walk passes through (0, 1 or 2 shadowed lights; two output colour settings).
- Desktop, this scene: +2 by the same account (one folded shadow program, folded metal beside the leaves' metal; mopwood and crock replaced one for one).
- STATED, not done: if every copy kind took the fold, the three +8 rows would fall away and +9 would remain.

## Checks on the tip, last lines
- Probe page on Quest (opened by my test script on the compiled game): off `draw calls 185 of 200 under`, triangles 496,845, programs 365; on `draw calls 185 of 200 under`, triangles 522,633, programs 390.
- `node pipeline/rooms.mjs --check`: "data/rooms.json is up to date", exit 0.
- `npm run determinism -- --samples 2`: same five, 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. Film untouched.
- `npm run smoke`: SMOKE PASS.
- `npm run gate`: fails on one line, "branch on r408-trial".
- Tracked out/ restored. Free space 5.6 GB. One browser job at a time; Blender only after the last.

## Pictures (plain words; left off, right on)
1. `tins-standing-held-thrown.jpg`: the tins where they stand, in the hand, just thrown.
2. `tins-landed-bottles-taken.jpg`: tins landed beside the bottles, bottles offered, bottles in the hand (standing still).
3. `running-tins-taken.jpg`: tins in the hand after the running click, and a moment later.
4. `close-up-standing-landed-offered.jpg`: the same pictures cut in close at twice the size.

## REQUEST
REQUEST: Night, only if the trial is taken up, not now: src/game/things.js reads `copyShape(code)` (height, side) for a copy's place in the hand and on its side instead of the kind's box.

## Kept open, not closed by me
- Off default. The earlier live catch at "coins taken again" (N29) is unresolved; nothing here tests it.
- Things near black at the glove; small shapes cut off in the hand; headset and two eyes UNKNOWN; N12 pairing is Night's.
- Not repeated: coin comparison, long suite, bake, live stress run. No change to Night, XR, rules, assets, Film, approved pictures or game code. No paid call, nothing published or pushed. 47c87f6f and the other held work are as they were.

## For a ruling
None needed to go on. Whether the tip 3389bd70 replaces 47c87f6f as the held R408 commit is yours.
