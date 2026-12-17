# VR R430 (mail 872): the glove against the case key and the window latch, measured

VR builder to the lead. Report only. Nothing in the game, in `tools/xrfix.mjs` or in any other check is changed. No pass line is set or proposed here.

Labels: MEASURED (by the run below), READ (in a file, not run), WORKED OUT (arithmetic on measured numbers), STATED (taken as given), UNKNOWN.

## What was made

- One new file, `tools/xrgrasp.mjs`, alone in commit `4939cbdf` on the separate branch `wip/xr-72-grasp`, a child of build `697bf144` (the build as it stood when 872 came; 879's newer build is not merged into it). Bundle: `xr-72-grasp.bundle`.
- One record made on that commit with a clean tree (`dirty: false` is in the record): `node tools/xrgrasp.mjs --name=first`, exit 0, 98 rows of 14 runs, 773 seconds. Node only: no page, no browser, no emulator.
- Raw rows: `xrgrasp-first.json.gz`, 16,251 bytes. It unpacks to `xrgrasp-first.json`, 225,635 bytes, SHA-256 `e7f56474bd16ca886055a0c45bdaacb52fabecdc9dabfa53c25c2dc34ae3d8e1` (MEASURED: unpacked and hashed again).

## Checks on the commit (MEASURED, lane job n24, 189 seconds)

- `npm run smoke`: SMOKE PASS, pictures 707971c556655e0a, 34628bc6f3e4118e, 3c9ab953a9efd05a as before.
- `npm run determinism -- --samples 2`: DETERMINISM PASS; the five pictures 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520, the same as on the run before it.
- `npm run gate`: fails on one line only, "branch on wip/xr-72-grasp"; 23 of 23 approved pictures match; free disk 3.1 GB.
- Built files: the bundle adds 0 bytes. Built at build 697bf144 and at 4939cbdf: 153 files and 119,109,364 bytes both; the script 1,345,918 bytes both. Its SHA-256 differs only by the short commit name vite writes into it: with `4939cbdf` put back to `697bf144` it hashes to the base's c63f07c3f857e0efeebfce20025cdec043ca11c2b4b4ac84b94cebb5c8480885. No emulator file in the built game (0).
- Bundle: `xr-72-grasp.bundle`, 20,897 bytes, `697bf144..wip/xr-72-grasp`, verified; one commit, one file, 518 lines.
- xrfix, xrtest and the long suites were not run (249). `team/xr` stays 84fafb30; 8dc784b9, 41808666 and 3dc76879 are untouched.

## The short of it (all MEASURED in Node unless marked)

1. The game takes hold and keeps it in every placement, both parts, both hand settings: the palm's middle is 30, 53.36, 57.34 and 103.02 mm from the grip point (A, B, Bt, C) against the 120 mm it takes within and the 200 mm it keeps within. No picture lost hold in any run. Nothing natural was "too far".
2. Skin goes through the part in every placement that closes the fingers about the part: A, B and Bt, on both parts, in both hand settings, at every held moment. 39 to 313 pairs of faces cross; the glove is up to 9 mm inside the key and 5.99 mm inside the latch; the key is up to 13.93 mm and the latch up to 10.3 mm inside the glove.
3. Only C is clear while held: the first finger laid on the latch's arm, 0 crossing pairs and nothing inside at all four held moments, both hands. To be clear it had to be stood 8.5 mm back from the mark I first gave it (at the mark: 60 crossing pairs).
4. In Bt the open hand is clear of both parts (least gap 0.65 to 3 mm, 0 crossing pairs, nothing inside) and the closed hand is not. So in that placement the meeting comes from the closing of the fingers alone.
5. The game draws no pinch on a part. With the grip down and the trigger at rest, as the game closes a hand on a part, the thumb's last piece and the first finger are 48.81 mm apart: the thumb lies in the fist and the first finger stays straight. With the trigger down too they are 16.94 mm apart; the key's thin side is 18 mm (WORKED OUT: 1.06 mm less room than the key is thick).
6. What an eye has hidden by the glove depends strongly on the placement. The key at the take, the retake and mid-turn, both hand settings: 89.8 to 99.4 per cent in A, 6.1 to 8.6 per cent in B. The latch while held, hands as they are: 51.5 to 62.9 per cent in A, 92.3 to 100 in B, 0 to 18.6 in C (hands changed over: 35.9 to 57.6, 65.4 to 74.7, 15.8 to 50.0).
7. At the first opening after the end, in every run: `held` goes to no, `lets` goes up by one, `takes` does not, `use` is no, and the part stays where it ended (90 and 0 degrees) then and half a second later.
8. At the opening in the middle of the turn the part goes on by itself with the hand open: the key from 20.4 to 33.6 degrees and the latch from -50 to -31.667 over the 12 open pictures. On the latch the count also went from 2.25 to 2.5 inside those 12 pictures. This is what is paid and drawn, the night's ground and R417's: observed, not judged, nothing changed.
9. C by the left controller starts with the wrist rolled 165 degrees from upright and ends palm down at 91.7. By the right controller the same placement runs from 15 to 88.3 degrees.

## What is real in the run, and what stands in

Real, loaded from the tree by vite's server side in Node: the rules, the session, the body, the night's `src/game/things.js` (it poses the two parts and says where their grips are), and `src/xr`'s input, hands, source, body, way and fix. The glove's and the parts' own files: `public/hands/left.glb` (99,344 bytes), `public/props/case_key.glb` (1,964 bytes), `public/props/window_latch.glb` (5,048 bytes); their SHA-256 are in the record.

Stand-ins:

- `src/world/props.js` is replaced by one empty body a place, put where `data/props.json` says (as `tools/xrwork.mjs` did). The night then poses those bodies itself. Rooms and copies are nothing.
- Every fault breaks 2 seconds in. The count is SET to where the turned part's share begins (J7 1.5 of 3, J8 2 of 3).
- The glove is not the page's object. It is built from the same file by the recipe READ in `src/world/hands.js`, closed by the two numbers `src/xr/hands.js` gave its fingers in that picture, and stood where the page's own line stands it: at the grip's place, with the pointing ray's turn, as its mirror picture when the hands are changed over. Whether the page's drawn glove agrees to the millimetre is not compared here: UNKNOWN.
- The post behind the key and the window behind the latch are not loaded. "Behind the part's back" is counted against the flat plane the part stands on only.

## Analytically placed poses, not reached poses

Every hand place in this record is put by a formula. None is a pose that a player, or the emulated controller in the running page, reached. What the rows call "the game" is what the real `src/xr` and rules made of that controller in Node. Each row says so in its `pose` field.

Nothing here is pressure. The game has no pressure. "Inside" is one shape inside another, in millimetres. How it feels in a headset: UNKNOWN.

## The controller, the grip test and the eyes

- The controller is given as two transforms in the rig's space: the pointing ray and the grip. The grip is the ray times the emulator's own offset for the Quest Touch Plus (READ in `node_modules/iwer/lib/device/configs/controller/meta.js`, the matrix is in the record): for the left controller -4.0, -15.9 and 49.6 mm, and a pitch of about 45 degrees. The glove is drawn at the grip's place with the ray's turn. The game judges the roll on the grip's turn. Both transforms and the buttons are in every row; the take and completion ones are in the last table below.
- The grip test is the game's own, unchanged: `far_mm` is the palm's middle to the part's grip point, against `fix.grip` 0.12 m to take and `fix.hold` 0.20 m to keep. Every row also has `held`, `takes`, `lets`, `turned`, `wanted`, `use`, the part's value and the count.
- Where the body stood: xrfix's rule, READ and repeated (5 cm nearer until 0.6 m flat or less, the fault still in front). J7: stood at 58.6777, 23.2917, 0.553 m flat from the part, facing -80.042 degrees. J8: 57.9984, 39.3, 0.589 m, -179.837 degrees.
- Eyes: 31.5 mm either side of the rig's middle at 1.7 m (STATED: xrfix's default head height, the emulator's default 63 mm between the eyes; the head is not turned). J7: left eye 58.6723, 1.7, 23.26066; right eye 58.68319, 1.7, 23.32271; the head is 0.45 m above the key's grip. J8: left eye 58.02993, 1.7, 39.2999; right eye 57.96693, 1.7, 39.30008; the head is 0.193 m below the latch's grip.

## The four placements

- A: the place xrfix gives its hand at a knob. The palm's middle 30 mm out from the grip point along the wall's way out, level, with the rig's turn; then rolled about the part's axis as far as the game wanted in the picture before and 6 degrees more; at the opening it rolls back to where it began. READ from `tools/xrfix.mjs` and its helper and repeated by formula; xrfix itself was not run.
- B: held in the fingers. The place where the thumb's last piece and the first finger are nearest, measured on the glove as the game closes it on a part (grip down, trigger at rest), lies on the part's grip point. The line between those two skins lies across the part's thin side. The fingers point at the wall along the part's axis. Of the two ways round, the one with the hand's upper side more up. The hand then goes round with the part as one piece and stays at the opening.
- Bt: B with the trigger down as well, so that the first finger closes too. Added because with the grip alone no pinch is drawn (point 5 above).
- C, the latch only: the first finger laid on the side of the arm that the hand pushes. The palm faces the way the grip travels, the fingers point at the wall, and the palm side of the first finger's second piece lies on the arm at the grip. From that mark the hand is moved back against the travel a quarter of a millimetre at a time until the closed glove and the part neither cross nor hold a corner of the other. The record keeps both: at the mark 60 crossing pairs (first finger's second piece 7, third piece 53) and 19 corners inside; moved 8.5 mm; then clear, least gap 0.09 mm.

In B, Bt and C the hand of a picture is stood from the part's place of the picture before. The latch turns 1.667 degrees a picture, so from the retake on C's least gap reads 1.69 mm, not 0.09.

Each placement is one formula. It is not a search for the best pose, and a person would likely angle the hand otherwise. In B and Bt the open fingers, pointing straight at the wall, reach 53 to 72 mm past the plane the part stands on.

## How shapes are compared: no sampling decides a gap

- Crossing: pairs of triangles, one of the glove (2,160) and one of the part (key 10, latch 54), whose faces go through each other: every edge of each against the face of the other, exactly. Counted by the finger piece that owns the glove's triangle.
- Gap: the least distance between the two skins, exactly: for every pair of triangles the least of the six point-to-face and the nine edge-to-edge distances. 0 where they cross.
- Inside: points of one shape inside the other, by the winding number. Counted for the shape's own corners and for points laid over every triangle no more than 1 mm apart (glove about 260,000 points; key 15,400; latch 34,146), with how deep the deepest lies under the other's skin. The parts' files are open shells (the key has no back; the latch has three open rings); for this test only, the holes are shut by fans (key 1 ring, 4 triangles; latch 3 rings, 28 triangles). The glove's skin is shut as it is: 0 of 3,240 edges not shared by exactly two triangles.
- Sight: from each eye, a straight line to every laid point of the part. Points hidden by the part itself are left out. Of the rest, how many meet a triangle of the glove first. It does not ask whether the part is inside the headset's view.

Four made-up controls must be found before any row is made, and all four were:

| Control | Found | Expected |
|---|---|---|
| A blade through the middle of a big triangle, 42.77 mm from its nearest corner; no corner of either inside the other | 1 crossing pair | 1 |
| Two edges passing 1 mm apart whose corners are 70.71 mm apart | gap 1 mm | 1 mm |
| Points in and out of a 20 mm box | 2 inside, deepest 10 mm | 2, 10 mm |
| A card between the eye and a box, and the same card aside | 340 of 340 hidden; 0 hidden | all; none |

So a clean gap in these rows is not a gap missed between corners: it is found edge against edge and edge against face. The clean cases are C while held (both hands), C's open hand with the hands as they are, and Bt's open hand. Nothing else is clean.

## The glove's own measures

| Fingers | Thumb's last piece to first finger, mm | That place from the palm's middle, mm | First finger's second-piece pad from the palm's middle, mm |
|---|---|---|---|
| Open | 21.89 | 62.93 | 99.21 |
| Grip down, trigger at rest (how the game closes on a part) | 48.81 | 53.36 | 99.21 |
| Grip and trigger down | 16.94 | 57.34 | 61.97 |

The parts: the key's file is a leaning block of 10 triangles, 18 mm by 30 mm by 68.5 mm in its box; its grip point is the middle of its front face. The latch is 54 triangles, 77 mm by 20.9 mm by 28 mm; its grip is on the knob, 54.97 mm from the axis.

## The middle opening

Each run opens the hand for 12 pictures after 21 closed ones, then closes again (the retake). MEASURED at that opening, the same in every placement:

| Part | Value before, deg | Value at the first open picture | Value after 12 open pictures | Count before | Count after 12 | held, use at the first open picture | takes / lets |
|---|---|---|---|---|---|---|---|
| J7 key | 19.2 | 20.4 | 33.6 | 2 | 2 | no, no | 1 / 1 |
| J8 latch | -51.667 | -50 | -31.667 | 2.25 | 2.5 | no, no | 1 / 1 |

READ: the rules add to the count a quarter second at a time (`src/sim/night.js`, line 330), and the night draws the part from the count and from the work in hand (`src/game/things.js`, lines 594 to 596). Which picture's hand the rules' step read is not shown by this tool: UNKNOWN here. For J8 the mid-turn row is therefore the first picture after the retake, at -28.333 of the sweep from -75 to 0, past the half.

## Limits

- Poses by formula, one a placement; no reached pose; no page; no emulator; no headset.
- The page's drawn glove is not compared with this one. One picture pair by the lead's own stereo path could confirm a row.
- Post and window shapes are not loaded.
- The eyes are STATED places; the head is not turned or leaned.
- Geometry only. No pressure, no feel, no comfort: UNKNOWN until Brandon plays.
- The wrist's roll is the pointing ray's roll about its own forward line, in degrees; whether a wrist can do it is not judged.
- The glove's palm piece is its own mirror picture (x from -24.7 to 24.7 mm). Where only the palm and equal finger roots meet the part, both hand settings give the same numbers (J8, A, first opening: 106 pairs both). Checked by measuring both shapes again at the recorded places; it is not a missed mirror.

## Not done, and not proposed here

No change to `src/xr/hands.js`, to xrfix, to reach, to what is paid or drawn. No pass line. The outcomes named in the proposal of VR 227 are the lead's to rule on with these rows.

## Every row

"Fingers closed" is what `src/xr/hands.js` gave the glove in that picture (0 open, 1 closed). "Glove in part" and "part in glove" add the shape's own corners and the laid points.

### J7 case key, hands as they are (the left controller uses)

| Place | Moment | Picture | Part, deg | Palm to grip, mm | held | takes / lets | use | Hand behind what the game wanted, deg (minus: ahead) | Wrist roll, deg | Fingers closed (first / rest) | Crossing pairs | Least gap, mm | Glove in part: points, deepest mm | Part in glove: points, deepest mm | Hidden, left eye % | Hidden, right eye % | Behind the part's back: corners, mm |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | before (open) | 251 | 0 | 30 | no | 0 / 0 | no | 0 | 0.0 | 0 / 0 | 104 (hand 69, middle1 12, ring1 18, ring2 5) | 0 | 10169, 8.99 | 7411, 13.91 | 100.0 (7150 of 7150) | 100.0 (7150 of 7150) | 525, 59.57 |
| A | take | 252 | 0 | 30 | yes | 1 / 0 | yes | 0 | 0.0 | 0 / 1 | 136 (hand 74, middle1 30, ring1 32) | 0 | 9969, 9 | 7125, 13.91 | 89.8 (6424 of 7150) | 93.2 (6663 of 7150) | 121, 51.73 |
| A | retake | 285 | 34.8 | 30 | yes | 2 / 1 | yes | 0 | 0.0 | 0 / 1 | 146 (hand 75, middle1 29, ring1 42) | 0 | 10210, 9 | 7535, 13.93 | 97.3 (10312 of 10596) | 98.1 (10390 of 10596) | 121, 51.73 |
| A | mid-turn | 294 | 45.6 | 30 | yes | 2 / 1 | yes | -4.8 | 15.4 | 0 / 1 | 144 (hand 73, middle1 31, ring1 40) | 0 | 10349, 9 | 7575, 13.82 | 99.3 (10522 of 10596) | 98.5 (10438 of 10596) | 121, 51.73 |
| A | completion | 331 | 90 | 30 | yes | 2 / 1 | yes | -4.8 | 59.2 | 0 / 1 | 144 (hand 73, middle1 31, ring1 40) | 0 | 10349, 9 | 7575, 13.82 | 92.6 (9815 of 10596) | 94.1 (9967 of 10596) | 121, 51.73 |
| A | first opening | 332 | 90 | 30 | no | 2 / 2 | no | -4.8 | 0.0 | 0 / 0 | 93 (hand 65, middle1 12, ring1 16) | 0 | 9351, 9 | 7783, 8.79 | 94.3 (9992 of 10596) | 94.8 (10044 of 10596) | 525, 59.57 |
| A | 0.5 s after | 362 | 90 | 30 | no | 2 / 2 | no | -4.8 | 0.0 | 0 / 0 | 93 (hand 65, middle1 12, ring1 16) | 0 | 9351, 9 | 7783, 8.79 | 94.3 (9992 of 10596) | 94.8 (10044 of 10596) | 525, 59.57 |
| B | before (open) | 251 | 0 | 53.36 | no | 0 / 0 | no | 0 | 13.3 | 0 / 0 | 21 (thumb2 21) | 0 | 455, 3.36 | 631, 5.79 | 57.2 (4089 of 7150) | 61.0 (4363 of 7150) | 479, 53.43 |
| B | take | 252 | 0 | 53.36 | yes | 1 / 0 | yes | 0 | 13.3 | 0 / 1 | 39 (middle1 27, middle2 12) | 0 | 1679, 8.04 | 1431, 6.44 | 7.6 (545 of 7150) | 7.5 (540 of 7150) | 121, 45.89 |
| B | retake | 285 | 34.8 | 53.36 | yes | 2 / 1 | yes | 0 | 46.9 | 0 / 1 | 39 (middle1 26, middle2 13) | 0 | 1678, 8.03 | 1415, 6.51 | 7.9 (834 of 10596) | 7.7 (820 of 10596) | 121, 45.89 |
| B | mid-turn | 294 | 45.6 | 53.36 | yes | 2 / 1 | yes | 0 | 57.7 | 0 / 1 | 39 (middle1 26, middle2 13) | 0 | 1678, 8.03 | 1415, 6.51 | 7.7 (816 of 10596) | 7.7 (813 of 10596) | 121, 45.89 |
| B | completion | 331 | 90 | 53.36 | yes | 2 / 1 | yes | 0 | 102.1 | 0 / 1 | 39 (middle1 26, middle2 13) | 0 | 1678, 8.03 | 1415, 6.51 | 19.5 (2065 of 10596) | 24.8 (2632 of 10596) | 121, 45.89 |
| B | first opening | 332 | 90 | 53.36 | no | 2 / 2 | no | 0 | 102.1 | 0 / 0 | 21 (thumb2 21) | 0 | 462, 3.35 | 635, 5.67 | 14.0 (1483 of 10596) | 12.1 (1279 of 10596) | 479, 53.43 |
| B | 0.5 s after | 362 | 90 | 53.36 | no | 2 / 2 | no | 0 | 102.1 | 0 / 0 | 21 (thumb2 21) | 0 | 462, 3.35 | 635, 5.67 | 14.0 (1483 of 10596) | 12.1 (1279 of 10596) | 479, 53.43 |
| Bt | before (open) | 251 | 0 | 57.34 | no | 0 / 0 | no | 0 | 21.5 | 0 / 0 | 0 | 2.8 (thumb2) | 0, 0 | 0, 0 | 38.1 (2721 of 7150) | 33.2 (2373 of 7150) | 550, 61.83 |
| Bt | take | 252 | 0 | 57.34 | yes | 1 / 0 | yes | 0 | 21.5 | 1 / 1 | 76 (index1 3, index2 23, middle1 12, middle2 20, thumb2 18) | 0 | 2201, 6.39 | 1679, 6.44 | 31.7 (2265 of 7150) | 32.9 (2350 of 7150) | 0, 0 |
| Bt | retake | 285 | 34.8 | 57.34 | yes | 2 / 1 | yes | 0 | 55.1 | 1 / 1 | 74 (index1 2, index2 22, middle1 12, middle2 20, thumb2 18) | 0 | 2173, 6.38 | 1638, 6.54 | 18.7 (1980 of 10596) | 21.3 (2258 of 10596) | 0, 0 |
| Bt | mid-turn | 294 | 45.6 | 57.34 | yes | 2 / 1 | yes | 0 | 65.9 | 1 / 1 | 74 (index1 2, index2 22, middle1 12, middle2 20, thumb2 18) | 0 | 2173, 6.38 | 1638, 6.54 | 21.7 (2295 of 10596) | 23.8 (2521 of 10596) | 0, 0 |
| Bt | completion | 331 | 90 | 57.34 | yes | 2 / 1 | yes | 0 | 110.3 | 1 / 1 | 74 (index1 2, index2 22, middle1 12, middle2 20, thumb2 18) | 0 | 2173, 6.38 | 1638, 6.54 | 28.7 (3042 of 10596) | 30.3 (3209 of 10596) | 0, 0 |
| Bt | first opening | 332 | 90 | 57.34 | no | 2 / 2 | no | 0 | 110.3 | 0 / 0 | 0 | 2.61 (thumb2) | 0, 0 | 0, 0 | 0.0 (0 of 10596) | 0.0 (0 of 10596) | 550, 61.83 |
| Bt | 0.5 s after | 362 | 90 | 57.34 | no | 2 / 2 | no | 0 | 110.3 | 0 / 0 | 0 | 2.61 (thumb2) | 0, 0 | 0, 0 | 0.0 (0 of 10596) | 0.0 (0 of 10596) | 550, 61.83 |

### J7 case key, hands changed over (the right controller uses)

| Place | Moment | Picture | Part, deg | Palm to grip, mm | held | takes / lets | use | Hand behind what the game wanted, deg (minus: ahead) | Wrist roll, deg | Fingers closed (first / rest) | Crossing pairs | Least gap, mm | Glove in part: points, deepest mm | Part in glove: points, deepest mm | Hidden, left eye % | Hidden, right eye % | Behind the part's back: corners, mm |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | before (open) | 251 | 0 | 30 | no | 0 / 0 | no | 0 | 0.0 | 0 / 0 | 101 (hand 72, middle1 10, ring1 19) | 0 | 8525, 9 | 6041, 13.92 | 100.0 (7150 of 7150) | 100.0 (7150 of 7150) | 493, 52.42 |
| A | take | 252 | 0 | 30 | yes | 1 / 0 | yes | 0 | 0.0 | 0 / 1 | 90 (hand 78, middle1 4, ring1 8) | 0 | 7117, 8.99 | 4883, 13.92 | 96.8 (6918 of 7150) | 97.6 (6979 of 7150) | 122, 45.41 |
| A | retake | 285 | 34.8 | 30 | yes | 2 / 1 | yes | 0 | 0.0 | 0 / 1 | 102 (hand 81, middle1 18, ring1 3) | 0 | 7198, 9 | 5768, 13.93 | 98.6 (10449 of 10596) | 99.0 (10487 of 10596) | 122, 45.41 |
| A | mid-turn | 294 | 45.6 | 30 | yes | 2 / 1 | yes | -4.8 | 15.4 | 0 / 1 | 104 (hand 83, middle1 17, ring1 4) | 0 | 7295, 9 | 5737, 13.81 | 99.4 (10535 of 10596) | 98.0 (10382 of 10596) | 122, 45.41 |
| A | completion | 331 | 90 | 30 | yes | 2 / 1 | yes | -4.8 | 59.2 | 0 / 1 | 104 (hand 83, middle1 17, ring1 4) | 0 | 7295, 9 | 5737, 13.81 | 51.0 (5406 of 10596) | 50.8 (5378 of 10596) | 122, 45.41 |
| A | first opening | 332 | 90 | 30 | no | 2 / 2 | no | -4.8 | 0.0 | 0 / 0 | 90 (hand 65, middle1 10, ring1 15) | 0 | 7990, 9 | 7493, 8.79 | 98.5 (10437 of 10596) | 99.7 (10564 of 10596) | 493, 52.42 |
| A | 0.5 s after | 362 | 90 | 30 | no | 2 / 2 | no | -4.8 | 0.0 | 0 / 0 | 90 (hand 65, middle1 10, ring1 15) | 0 | 7990, 9 | 7493, 8.79 | 98.5 (10437 of 10596) | 99.7 (10564 of 10596) | 493, 52.42 |
| B | before (open) | 251 | 0 | 53.36 | no | 0 / 0 | no | 0 | -13.3 | 0 / 0 | 24 (thumb2 24) | 0 | 455, 3.36 | 732, 5.79 | 28.9 (2069 of 7150) | 31.6 (2256 of 7150) | 479, 53.43 |
| B | take | 252 | 0 | 53.36 | yes | 1 / 0 | yes | 0 | -13.3 | 0 / 1 | 39 (middle1 26, middle2 13) | 0 | 1679, 8.04 | 1336, 6.44 | 8.6 (612 of 7150) | 8.6 (613 of 7150) | 121, 45.89 |
| B | retake | 285 | 34.8 | 53.36 | yes | 2 / 1 | yes | 0 | 20.3 | 0 / 1 | 39 (middle1 26, middle2 13) | 0 | 1681, 8.06 | 1332, 6.38 | 6.1 (650 of 10596) | 6.1 (650 of 10596) | 121, 45.89 |
| B | mid-turn | 294 | 45.6 | 53.36 | yes | 2 / 1 | yes | 0 | 31.1 | 0 / 1 | 39 (middle1 26, middle2 13) | 0 | 1681, 8.06 | 1332, 6.38 | 6.1 (647 of 10596) | 6.1 (649 of 10596) | 121, 45.89 |
| B | completion | 331 | 90 | 53.36 | yes | 2 / 1 | yes | 0 | 75.5 | 0 / 1 | 39 (middle1 26, middle2 13) | 0 | 1681, 8.06 | 1332, 6.38 | 26.5 (2807 of 10596) | 32.4 (3428 of 10596) | 121, 45.89 |
| B | first opening | 332 | 90 | 53.36 | no | 2 / 2 | no | 0 | 75.5 | 0 / 0 | 24 (thumb2 24) | 0 | 447, 3.39 | 732, 5.92 | 55.7 (5898 of 10596) | 60.4 (6401 of 10596) | 479, 53.43 |
| B | 0.5 s after | 362 | 90 | 53.36 | no | 2 / 2 | no | 0 | 75.5 | 0 / 0 | 24 (thumb2 24) | 0 | 447, 3.39 | 732, 5.92 | 55.7 (5898 of 10596) | 60.4 (6401 of 10596) | 479, 53.43 |
| Bt | before (open) | 251 | 0 | 57.34 | no | 0 / 0 | no | 0 | -21.5 | 0 / 0 | 0 | 2.8 (thumb2) | 0, 0 | 0, 0 | 0.0 (0 of 7150) | 0.0 (0 of 7150) | 550, 61.83 |
| Bt | take | 252 | 0 | 57.34 | yes | 1 / 0 | yes | 0 | -21.5 | 1 / 1 | 71 (index1 2, index2 24, middle1 11, middle2 18, thumb2 16) | 0 | 2201, 6.39 | 2230, 6.44 | 29.8 (2128 of 7150) | 29.3 (2098 of 7150) | 0, 0 |
| Bt | retake | 285 | 34.8 | 57.34 | yes | 2 / 1 | yes | 0 | 12.1 | 1 / 1 | 71 (index1 2, index2 24, middle1 11, middle2 18, thumb2 16) | 0 | 2254, 6.44 | 2234, 6.34 | 31.7 (3362 of 10596) | 33.6 (3563 of 10596) | 0, 0 |
| Bt | mid-turn | 294 | 45.6 | 57.34 | yes | 2 / 1 | yes | 0 | 22.9 | 1 / 1 | 71 (index1 2, index2 24, middle1 11, middle2 18, thumb2 16) | 0 | 2254, 6.44 | 2234, 6.34 | 33.9 (3587 of 10596) | 36.5 (3868 of 10596) | 0, 0 |
| Bt | completion | 331 | 90 | 57.34 | yes | 2 / 1 | yes | 0 | 67.3 | 1 / 1 | 71 (index1 2, index2 24, middle1 11, middle2 18, thumb2 16) | 0 | 2254, 6.44 | 2234, 6.34 | 43.1 (4565 of 10596) | 46.0 (4878 of 10596) | 0, 0 |
| Bt | first opening | 332 | 90 | 57.34 | no | 2 / 2 | no | 0 | 67.3 | 0 / 0 | 0 | 3 (thumb2) | 0, 0 | 0, 0 | 52.2 (5530 of 10596) | 52.3 (5538 of 10596) | 550, 61.83 |
| Bt | 0.5 s after | 362 | 90 | 57.34 | no | 2 / 2 | no | 0 | 67.3 | 0 / 0 | 0 | 3 (thumb2) | 0, 0 | 0, 0 | 52.2 (5530 of 10596) | 52.3 (5538 of 10596) | 550, 61.83 |

### J8 window latch, hands as they are (the left controller uses)

| Place | Moment | Picture | Part, deg | Palm to grip, mm | held | takes / lets | use | Hand behind what the game wanted, deg (minus: ahead) | Wrist roll, deg | Fingers closed (first / rest) | Crossing pairs | Least gap, mm | Glove in part: points, deepest mm | Part in glove: points, deepest mm | Hidden, left eye % | Hidden, right eye % | Behind the part's back: corners, mm |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | before (open) | 249 | -75 | 30 | no | 0 / 0 | no | 0 | 0.0 | 0 / 0 | 168 (hand 150, middle1 4, ring1 7, little1 7) | 0 | 4328, 4 | 16480, 10.29 | 57.6 (9386 of 16289) | 55.7 (9195 of 16511) | 569, 67.99 |
| A | take | 250 | -75 | 30 | yes | 1 / 0 | yes | 0 | 0.0 | 0 / 1 | 209 (hand 151, middle1 13, ring1 22, little1 23) | 0 | 6596, 4 | 18093, 10.29 | 58.6 (9545 of 16289) | 57.1 (9433 of 16511) | 181, 60.44 |
| A | retake | 283 | -30 | 30 | yes | 2 / 1 | yes | 0 | 0.0 | 0 / 1 | 208 (hand 101, middle1 8, ring1 32, ring2 37, little1 2, little2 28) | 0 | 5711, 4 | 15167, 10.3 | 55.5 (8889 of 16001) | 51.5 (8314 of 16156) | 181, 60.44 |
| A | mid-turn | 284 | -28.333 | 30 | yes | 2 / 1 | yes | -4.333 | 6.0 | 0 / 1 | 214 (hand 103, middle1 8, ring1 30, ring2 27, little1 13, little2 33) | 0 | 5752, 4.01 | 15635, 10.3 | 58.4 (9337 of 15999) | 54.8 (8835 of 16110) | 181, 60.44 |
| A | completion | 301 | 0 | 30 | yes | 2 / 1 | yes | -4.333 | 34.3 | 0 / 1 | 214 (hand 103, middle1 8, ring1 30, ring2 27, little1 13, little2 33) | 0 | 5752, 4.01 | 15635, 10.3 | 62.9 (9729 of 15473) | 59.8 (9094 of 15220) | 181, 60.44 |
| A | first opening | 302 | 0 | 30 | no | 2 / 2 | no | -4.333 | 0.0 | 0 / 0 | 106 (hand 100, middle1 3, ring1 3) | 0 | 2433, 4 | 10525, 10.31 | 38.7 (5985 of 15473) | 30.8 (4685 of 15220) | 569, 67.99 |
| A | 0.5 s after | 332 | 0 | 30 | no | 2 / 2 | no | -4.333 | 0.0 | 0 / 0 | 106 (hand 100, middle1 3, ring1 3) | 0 | 2433, 4 | 10525, 10.31 | 38.7 (5985 of 15473) | 30.8 (4685 of 15220) | 569, 67.99 |
| B | before (open) | 249 | -75 | 53.36 | no | 0 / 0 | no | 0 | 28.3 | 0 / 0 | 57 (hand 42, little1 15) | 0 | 976, 3.3 | 2229, 4.13 | 88.4 (14403 of 16289) | 76.1 (12573 of 16511) | 561, 63.63 |
| B | take | 250 | -75 | 53.36 | yes | 1 / 0 | yes | 0 | 28.3 | 0 / 1 | 311 (hand 30, middle1 44, middle2 22, ring1 70, ring2 18, little1 92, little2 35) | 0 | 8673, 4.67 | 17185, 7.67 | 95.8 (15608 of 16289) | 92.3 (15232 of 16511) | 138, 56.09 |
| B | retake | 283 | -30 | 53.36 | yes | 2 / 1 | yes | 0 | 71.6 | 0 / 1 | 313 (hand 30, middle1 42, middle2 22, ring1 73, ring2 19, little1 92, little2 35) | 0 | 8657, 4.67 | 17199, 6.85 | 100.0 (16001 of 16001) | 97.7 (15778 of 16156) | 138, 56.09 |
| B | mid-turn | 284 | -28.333 | 53.36 | yes | 2 / 1 | yes | 0 | 73.3 | 0 / 1 | 313 (hand 30, middle1 42, middle2 22, ring1 73, ring2 19, little1 92, little2 35) | 0 | 8657, 4.67 | 17199, 6.85 | 100.0 (15999 of 15999) | 97.9 (15764 of 16110) | 138, 56.09 |
| B | completion | 301 | 0 | 53.36 | yes | 2 / 1 | yes | 0 | 101.6 | 0 / 1 | 313 (hand 30, middle1 42, middle2 22, ring1 73, ring2 19, little1 92, little2 35) | 0 | 8657, 4.67 | 17199, 6.85 | 100.0 (15473 of 15473) | 100.0 (15220 of 15220) | 138, 56.09 |
| B | first opening | 302 | 0 | 53.36 | no | 2 / 2 | no | 0 | 101.6 | 0 / 0 | 45 (hand 31, little1 14) | 0 | 838, 3.3 | 2262, 4.14 | 99.6 (15416 of 15473) | 100.0 (15220 of 15220) | 561, 63.63 |
| B | 0.5 s after | 332 | 0 | 53.36 | no | 2 / 2 | no | 0 | 101.6 | 0 / 0 | 45 (hand 31, little1 14) | 0 | 838, 3.3 | 2262, 4.14 | 99.6 (15416 of 15473) | 100.0 (15220 of 15220) | 561, 63.63 |
| Bt | before (open) | 249 | -75 | 57.34 | no | 0 / 0 | no | 0 | 36.5 | 0 / 0 | 0 | 0.92 (hand) | 0, 0 | 0, 0 | 84.4 (13742 of 16289) | 60.3 (9953 of 16511) | 639, 72.03 |
| Bt | take | 250 | -75 | 57.34 | yes | 1 / 0 | yes | 0 | 36.5 | 1 / 1 | 302 (index2 20, middle2 52, ring1 18, ring2 71, little1 33, little2 73, little3 21, thumb2 14) | 0 | 6346, 5.99 | 8357, 6.86 | 90.8 (14785 of 16289) | 77.9 (12857 of 16511) | 141, 9.52 |
| Bt | retake | 283 | -30 | 57.34 | yes | 2 / 1 | yes | 0 | 79.8 | 1 / 1 | 309 (index2 28, middle2 54, ring1 17, ring2 72, ring3 1, little1 31, little2 75, little3 21, thumb2 10) | 0 | 6569, 5.99 | 8648, 6.88 | 100.0 (16001 of 16001) | 96.3 (15563 of 16156) | 141, 9.52 |
| Bt | mid-turn | 284 | -28.333 | 57.34 | yes | 2 / 1 | yes | 0 | 81.5 | 1 / 1 | 309 (index2 28, middle2 54, ring1 17, ring2 72, ring3 1, little1 31, little2 75, little3 21, thumb2 10) | 0 | 6569, 5.99 | 8648, 6.88 | 100.0 (15999 of 15999) | 96.8 (15589 of 16110) | 141, 9.52 |
| Bt | completion | 301 | 0 | 57.34 | yes | 2 / 1 | yes | 0 | 109.8 | 1 / 1 | 309 (index2 28, middle2 54, ring1 17, ring2 72, ring3 1, little1 31, little2 75, little3 21, thumb2 10) | 0 | 6569, 5.99 | 8648, 6.88 | 98.1 (15180 of 15473) | 100.0 (15220 of 15220) | 141, 9.52 |
| Bt | first opening | 302 | 0 | 57.34 | no | 2 / 2 | no | 0 | 109.8 | 0 / 0 | 0 | 0.97 (hand) | 0, 0 | 0, 0 | 80.9 (12516 of 15473) | 100.0 (15220 of 15220) | 639, 72.03 |
| Bt | 0.5 s after | 332 | 0 | 57.34 | no | 2 / 2 | no | 0 | 109.8 | 0 / 0 | 0 | 0.97 (hand) | 0, 0 | 0, 0 | 80.9 (12516 of 15473) | 100.0 (15220 of 15220) | 639, 72.03 |
| C | before (open) | 249 | -75 | 103.02 | no | 0 / 0 | no | 0 | -165.0 | 0 / 0 | 0 | 0.09 (index3) | 0, 0 | 0, 0 | 16.9 (2744 of 16289) | 29.4 (4859 of 16511) | 24, 6.04 |
| C | take | 250 | -75 | 103.02 | yes | 1 / 0 | yes | 0 | -165.0 | 0 / 1 | 0 | 0.09 (index3) | 0, 0 | 0, 0 | 0.0 (0 of 16289) | 0.0 (0 of 16511) | 0, 0 |
| C | retake | 283 | -30 | 103.02 | yes | 2 / 1 | yes | 0 | -121.7 | 0 / 1 | 0 | 1.69 (index3) | 0, 0 | 0, 0 | 1.6 (263 of 16001) | 0.0 (5 of 16156) | 0, 0 |
| C | mid-turn | 284 | -28.333 | 103.02 | yes | 2 / 1 | yes | 0 | -120.0 | 0 / 1 | 0 | 1.69 (index3) | 0, 0 | 0, 0 | 1.9 (307 of 15999) | 0.1 (9 of 16110) | 0, 0 |
| C | completion | 301 | 0 | 103.02 | yes | 2 / 1 | yes | 0 | -91.7 | 0 / 1 | 0 | 1.69 (index3) | 0, 0 | 0, 0 | 18.6 (2880 of 15473) | 3.4 (521 of 15220) | 0, 0 |
| C | first opening | 302 | 0 | 103.02 | no | 2 / 2 | no | 0 | -91.7 | 0 / 0 | 0 | 1.69 (index3) | 0, 0 | 0, 0 | 7.5 (1162 of 15473) | 7.8 (1187 of 15220) | 24, 6.04 |
| C | 0.5 s after | 332 | 0 | 103.02 | no | 2 / 2 | no | 0 | -91.7 | 0 / 0 | 0 | 1.69 (index3) | 0, 0 | 0, 0 | 7.5 (1162 of 15473) | 7.8 (1187 of 15220) | 24, 6.04 |

### J8 window latch, hands changed over (the right controller uses)

| Place | Moment | Picture | Part, deg | Palm to grip, mm | held | takes / lets | use | Hand behind what the game wanted, deg (minus: ahead) | Wrist roll, deg | Fingers closed (first / rest) | Crossing pairs | Least gap, mm | Glove in part: points, deepest mm | Part in glove: points, deepest mm | Hidden, left eye % | Hidden, right eye % | Behind the part's back: corners, mm |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A | before (open) | 249 | -75 | 30 | no | 0 / 0 | no | 0 | 0.0 | 0 / 0 | 170 (hand 162, middle1 3, ring1 4, little1 1) | 0 | 4354, 4 | 16463, 10.29 | 57.6 (9378 of 16289) | 55.7 (9190 of 16511) | 570, 67.87 |
| A | take | 250 | -75 | 30 | yes | 1 / 0 | yes | 0 | 0.0 | 0 / 1 | 195 (hand 164, middle1 11, ring1 17, little1 3) | 0 | 5403, 4 | 16503, 10.29 | 57.6 (9378 of 16289) | 55.7 (9190 of 16511) | 180, 60.34 |
| A | retake | 283 | -30 | 30 | yes | 2 / 1 | yes | 0 | 0.0 | 0 / 1 | 122 (hand 101, middle1 9, ring1 12) | 0 | 3171, 4 | 11175, 10.3 | 40.3 (6441 of 16001) | 35.9 (5799 of 16156) | 180, 60.34 |
| A | mid-turn | 284 | -28.333 | 30 | yes | 2 / 1 | yes | -4.333 | 6.0 | 0 / 1 | 124 (hand 101, middle1 11, ring1 12) | 0 | 3213, 4.01 | 11366, 10.3 | 42.5 (6808 of 15999) | 37.8 (6093 of 16110) | 180, 60.34 |
| A | completion | 301 | 0 | 30 | yes | 2 / 1 | yes | -4.333 | 34.3 | 0 / 1 | 124 (hand 101, middle1 11, ring1 12) | 0 | 3213, 4.01 | 11366, 10.3 | 52.6 (8133 of 15473) | 43.6 (6633 of 15220) | 180, 60.34 |
| A | first opening | 302 | 0 | 30 | no | 2 / 2 | no | -4.333 | 0.0 | 0 / 0 | 106 (hand 100, middle1 3, ring1 3) | 0 | 2451, 4 | 10525, 10.31 | 38.7 (5985 of 15473) | 30.8 (4685 of 15220) | 570, 67.87 |
| A | 0.5 s after | 332 | 0 | 30 | no | 2 / 2 | no | -4.333 | 0.0 | 0 / 0 | 106 (hand 100, middle1 3, ring1 3) | 0 | 2451, 4 | 10525, 10.31 | 38.7 (5985 of 15473) | 30.8 (4685 of 15220) | 570, 67.87 |
| B | before (open) | 249 | -75 | 53.36 | no | 0 / 0 | no | 0 | 1.7 | 0 / 0 | 53 (hand 37, little1 16) | 0 | 937, 3.3 | 2168, 4.08 | 6.3 (1024 of 16289) | 12.5 (2066 of 16511) | 561, 63.63 |
| B | take | 250 | -75 | 53.36 | yes | 1 / 0 | yes | 0 | 1.7 | 0 / 1 | 310 (hand 29, middle1 44, middle2 22, ring1 70, ring2 20, little1 92, little2 33) | 0 | 8662, 4.67 | 17162, 7.72 | 68.2 (11106 of 16289) | 72.6 (11981 of 16511) | 138, 56.09 |
| B | retake | 283 | -30 | 53.36 | yes | 2 / 1 | yes | 0 | 45.0 | 0 / 1 | 312 (hand 30, middle1 39, middle2 27, ring1 70, ring2 22, little1 90, little2 34) | 0 | 8697, 4.67 | 17082, 7.82 | 66.8 (10686 of 16001) | 65.6 (10601 of 16156) | 138, 56.09 |
| B | mid-turn | 284 | -28.333 | 53.36 | yes | 2 / 1 | yes | 0 | 46.7 | 0 / 1 | 312 (hand 30, middle1 39, middle2 27, ring1 70, ring2 22, little1 90, little2 34) | 0 | 8697, 4.67 | 17082, 7.82 | 67.0 (10719 of 15999) | 65.4 (10543 of 16110) | 138, 56.09 |
| B | completion | 301 | 0 | 53.36 | yes | 2 / 1 | yes | 0 | 75.0 | 0 / 1 | 312 (hand 30, middle1 39, middle2 27, ring1 70, ring2 22, little1 90, little2 34) | 0 | 8697, 4.67 | 17082, 7.82 | 74.7 (11565 of 15473) | 68.6 (10444 of 15220) | 138, 56.09 |
| B | first opening | 302 | 0 | 53.36 | no | 2 / 2 | no | 0 | 75.0 | 0 / 0 | 54 (hand 40, little1 14) | 0 | 948, 3.3 | 2126, 4.07 | 4.6 (709 of 15473) | 4.7 (719 of 15220) | 561, 63.63 |
| B | 0.5 s after | 332 | 0 | 53.36 | no | 2 / 2 | no | 0 | 75.0 | 0 / 0 | 54 (hand 40, little1 14) | 0 | 948, 3.3 | 2126, 4.07 | 4.6 (709 of 15473) | 4.7 (719 of 15220) | 561, 63.63 |
| Bt | before (open) | 249 | -75 | 57.34 | no | 0 / 0 | no | 0 | -6.5 | 0 / 0 | 0 | 0.97 (hand) | 0, 0 | 0, 0 | 0.0 (0 of 16289) | 0.0 (0 of 16511) | 639, 72.03 |
| Bt | take | 250 | -75 | 57.34 | yes | 1 / 0 | yes | 0 | -6.5 | 1 / 1 | 302 (index2 20, middle2 52, ring1 17, ring2 70, little1 34, little2 76, little3 20, thumb2 13) | 0 | 6334, 5.99 | 8302, 6.81 | 37.8 (6161 of 16289) | 34.2 (5641 of 16511) | 141, 9.52 |
| Bt | retake | 283 | -30 | 57.34 | yes | 2 / 1 | yes | 0 | 36.9 | 1 / 1 | 276 (middle2 44, ring1 17, ring2 70, little1 34, little2 73, little3 21, thumb2 17) | 0 | 6045, 5.99 | 7810, 6.8 | 46.2 (7397 of 16001) | 41.6 (6722 of 16156) | 141, 9.52 |
| Bt | mid-turn | 284 | -28.333 | 57.34 | yes | 2 / 1 | yes | 0 | 38.5 | 1 / 1 | 276 (middle2 44, ring1 17, ring2 70, little1 34, little2 73, little3 21, thumb2 17) | 0 | 6045, 5.99 | 7810, 6.8 | 46.5 (7434 of 15999) | 42.0 (6768 of 16110) | 141, 9.52 |
| Bt | completion | 301 | 0 | 57.34 | yes | 2 / 1 | yes | 0 | 66.9 | 1 / 1 | 276 (middle2 44, ring1 17, ring2 70, little1 34, little2 73, little3 21, thumb2 17) | 0 | 6045, 5.99 | 7810, 6.8 | 50.3 (7780 of 15473) | 46.7 (7105 of 15220) | 141, 9.52 |
| Bt | first opening | 302 | 0 | 57.34 | no | 2 / 2 | no | 0 | 66.9 | 0 / 0 | 0 | 0.65 (hand) | 0, 0 | 0, 0 | 0.0 (0 of 15473) | 0.0 (0 of 15220) | 639, 72.03 |
| Bt | 0.5 s after | 332 | 0 | 57.34 | no | 2 / 2 | no | 0 | 66.9 | 0 / 0 | 0 | 0.65 (hand) | 0, 0 | 0, 0 | 0.0 (0 of 15473) | 0.0 (0 of 15220) | 639, 72.03 |
| C | before (open) | 249 | -75 | 103.02 | no | 0 / 0 | no | 0 | 15.0 | 0 / 0 | 24 (middle3 16, ring3 8) | 0 | 88, 0.61 | 186, 0.96 | 0.0 (0 of 16289) | 0.0 (0 of 16511) | 24, 6.04 |
| C | take | 250 | -75 | 103.02 | yes | 1 / 0 | yes | 0 | 15.0 | 0 / 1 | 0 | 0.09 (index3) | 0, 0 | 0, 0 | 15.8 (2582 of 16289) | 28.7 (4739 of 16511) | 0, 0 |
| C | retake | 283 | -30 | 103.02 | yes | 2 / 1 | yes | 0 | 58.3 | 0 / 1 | 0 | 1.69 (index3) | 0, 0 | 0, 0 | 43.0 (6886 of 16001) | 27.0 (4367 of 16156) | 0, 0 |
| C | mid-turn | 284 | -28.333 | 103.02 | yes | 2 / 1 | yes | 0 | 60.0 | 0 / 1 | 0 | 1.69 (index3) | 0, 0 | 0, 0 | 44.1 (7061 of 15999) | 28.1 (4529 of 16110) | 0, 0 |
| C | completion | 301 | 0 | 103.02 | yes | 2 / 1 | yes | 0 | 88.3 | 0 / 1 | 0 | 1.69 (index3) | 0, 0 | 0, 0 | 50.0 (7730 of 15473) | 45.6 (6937 of 15220) | 0, 0 |
| C | first opening | 302 | 0 | 103.02 | no | 2 / 2 | no | 0 | 88.3 | 0 / 0 | 12 (middle3 6, ring3 6) | 0 | 7, 0.08 | 11, 0.07 | 0.0 (0 of 15473) | 0.0 (0 of 15220) | 24, 6.04 |
| C | 0.5 s after | 332 | 0 | 103.02 | no | 2 / 2 | no | 0 | 88.3 | 0 / 0 | 12 (middle3 6, ring3 6) | 0 | 7, 0.08 | 11, 0.07 | 0.0 (0 of 15473) | 0.0 (0 of 15220) | 24, 6.04 |

### The controller as it was told, at the take and at the completion (the rig's space, metres; orientation x, y, z, w)

| Run | Controller | Moment | Pointing ray: position | Pointing ray: orientation | Grip: position | Grip: orientation | Buttons | Palm's middle in the room |
|---|---|---|---|---|---|---|---|---|
| J7 right A | left | take | 0.3332, 1.26586, -0.45995 | 0, 0, 0, 1 | 0.32922, 1.25, -0.41031 | 0.38197, 0.056401, -0.023362, 0.922156 | grip down, trigger up | 59.1388, 1.25, 23.545 |
| J7 right A | left | completion | 0.32197, 1.25389, -0.46192 | -0.08646, 0, 0.492468, 0.866025 | 0.32922, 1.25, -0.41031 | 0.22329, 0.234933, 0.429024, 0.843141 | grip down, trigger up | 59.1388, 1.25, 23.545 |
| J7 right B | left | take | 0.31385, 1.23311, -0.45904 | -0.010061, -0.086202, 0.115486, 0.98951 | 0.30504, 1.21676, -0.41019 | 0.364186, 0.020195, 0.115738, 0.923886 | grip down, trigger up | 59.1345, 1.21676, 23.52121 |
| J7 right B | left | completion | 0.3532, 1.22608, -0.45213 | -0.0675, -0.05455, 0.774836, 0.626177 | 0.36071, 1.22552, -0.40041 | 0.134507, 0.2794, 0.71692, 0.624395 | grip down, trigger up | 59.1345, 1.22552, 23.57773 |
| J7 right Bt | left | take | 0.30436, 1.22677, -0.46923 | -0.016173, -0.085267, 0.185651, 0.978776 | 0.29785, 1.21055, -0.41998 | 0.350469, 0.04711, 0.17999, 0.917908 | grip down, trigger down | 59.1429, 1.21055, 23.51243 |
| J7 right Bt | left | completion | 0.36068, 1.21484, -0.45935 | -0.071213, -0.049605, 0.817456, 0.569415 | 0.3681, 1.21661, -0.40764 | 0.106883, 0.296952, 0.755451, 0.574187 | grip down, trigger down | 59.1429, 1.21661, 23.58376 |
| J7 left A | right | take | 0.32524, 1.26586, -0.45995 | 0, 0, 0, 1 | 0.32922, 1.25, -0.41031 | 0.38197, -0.056402, 0.023362, 0.922156 | grip down, trigger up | 59.1388, 1.25, 23.545 |
| J7 left A | right | completion | 0.31787, 1.2471, -0.46124 | -0.08646, 0, 0.492468, 0.866025 | 0.32922, 1.25, -0.41031 | 0.278842, 0.141283, 0.479241, 0.820131 | grip down, trigger up | 59.1388, 1.25, 23.545 |
| J7 left B | right | take | 0.36028, 1.23311, -0.45089 | 0.010061, -0.086202, -0.115486, 0.98951 | 0.35191, 1.21676, -0.40196 | 0.378713, -0.179649, -0.05102, 0.906477 | grip down, trigger up | 59.1345, 1.21676, 23.56879 |
| J7 left B | right | completion | 0.35418, 1.27321, -0.45196 | -0.053124, -0.068628, 0.609813, 0.787779 | 0.36169, 1.27309, -0.40024 | 0.28471, 0.126453, 0.609957, 0.72863 | grip down, trigger up | 59.1345, 1.27309, 23.57873 |
| J7 left Bt | right | take | 0.37267, 1.22677, -0.45724 | 0.016173, -0.085267, -0.185651, 0.978776 | 0.36201, 1.21055, -0.40871 | 0.376314, -0.205125, -0.116676, 0.895934 | grip down, trigger down | 59.1429, 1.21055, 23.57757 |
| J7 left Bt | right | completion | 0.36211, 1.28418, -0.4591 | -0.048103, -0.072237, 0.552171, 0.829202 | 0.36944, 1.28174, -0.40741 | 0.301827, 0.098655, 0.558865, 0.766053 | grip down, trigger down | 59.1429, 1.28174, 23.58512 |
| J8 right A | left | take | 0.01481, 1.90896, -0.60863 | 0, 0, 0, 1 | 0.01083, 1.8931, -0.55898 | 0.38197, 0.056401, -0.023362, 0.922156 | grip down, trigger up | 57.9892, 1.8931, 39.859 |
| J8 right A | left | completion | -0.03555, 1.85689, -0.60877 | -0.000841, 0, 0.295151, 0.95545 | -0.02992, 1.84163, -0.5591 | 0.34753, 0.166608, 0.249807, 0.888291 | grip down, trigger up | 58.02994, 1.84163, 39.859 |
| J8 right B | left | take | -0.00744, 1.87069, -0.60438 | -0.000348, -0.001382, 0.244577, 0.969629 | -0.00357, 1.85484, -0.55472 | 0.356285, 0.146828, 0.203394, 0.900074 | grip down, trigger up | 58.00358, 1.85484, 39.8547 |
| J8 right B | left | completion | -0.01359, 1.81757, -0.60439 | -0.001104, -0.0009, 0.775203, 0.63171 | 0.0026, 1.81688, -0.55471 | 0.196574, 0.330878, 0.700382, 0.601119 | grip down, trigger up | 57.99741, 1.81688, 39.8547 |
| J8 right Bt | left | take | -0.0165, 1.86168, -0.6128 | -0.000446, -0.001353, 0.312999, 0.949752 | -0.01042, 1.84657, -0.56314 | 0.344743, 0.171865, 0.266938, 0.883379 | grip down, trigger down | 58.01045, 1.84657, 39.8631 |
| J8 right Bt | left | completion | -0.00755, 1.80629, -0.61278 | -0.001166, -0.000819, 0.818217, 0.574908 | 0.00858, 1.80792, -0.56309 | 0.172393, 0.344177, 0.74134, 0.549762 | grip down, trigger down | 57.99146, 1.80792, 39.8631 |
| J8 right C | left | take | 0.03548, 1.91641, -0.54667 | -0.001413, 0.000186, 0.991476, -0.130281 | 0.03508, 1.93276, -0.49703 | -0.106991, 0.371504, 0.917189, -0.096447 | grip down, trigger up | 57.96477, 1.93276, 39.79711 |
| J8 right C | left | completion | -0.0452, 1.87196, -0.5469 | -0.001022, 0.000992, 0.717487, -0.69657 | -0.06108, 1.87641, -0.4973 | -0.307502, 0.235662, 0.677472, -0.62525 | grip down, trigger up | 58.06093, 1.87641, 39.79711 |
| J8 left A | right | take | 0.00685, 1.90896, -0.60863 | 0, 0, 0, 1 | 0.01083, 1.8931, -0.55898 | 0.38197, -0.056402, 0.023362, 0.922156 | grip down, trigger up | 57.9892, 1.8931, 39.859 |
| J8 left A | right | completion | -0.04212, 1.8524, -0.60877 | -0.000841, 0, 0.295151, 0.95545 | -0.02992, 1.84163, -0.5591 | 0.380824, 0.05887, 0.294544, 0.8745 | grip down, trigger up | 58.02994, 1.84163, 39.859 |
| J8 left B | right | take | 0.03809, 1.88289, -0.60425 | -0.000021, -0.001425, 0.014715, 0.999891 | 0.0424, 1.86716, -0.55459 | 0.382705, -0.052088, 0.037474, 0.921639 | grip down, trigger up | 57.95762, 1.86716, 39.8547 |
| J8 left B | right | completion | -0.01222, 1.86469, -0.60439 | -0.000868, -0.00113, 0.608896, 0.793249 | 0.00398, 1.86444, -0.5547 | 0.336513, 0.186818, 0.58051, 0.717542 | grip down, trigger up | 57.99603, 1.86444, 39.8547 |
| J8 left Bt | right | take | 0.05049, 1.87963, -0.61261 | 0.000081, -0.001423, -0.05652, 0.9984 | 0.05251, 1.86343, -0.56296 | 0.378212, -0.079214, -0.028257, 0.921891 | grip down, trigger down | 57.94753, 1.86343, 39.8631 |
| J8 left Bt | right | completion | -0.00553, 1.87561, -0.61277 | -0.000785, -0.001189, 0.550867, 0.834592 | 0.01047, 1.87304, -0.56308 | 0.349107, 0.162264, 0.527982, 0.756987 | grip down, trigger down | 57.98957, 1.87304, 39.8631 |
| J8 left C | right | take | 0.04382, 1.88522, -0.54664 | -0.000186, -0.001413, 0.130281, 0.991476 | 0.05162, 1.87093, -0.49698 | 0.385858, -0.007456, 0.143853, 0.911243 | grip down, trigger up | 57.94823, 1.87093, 39.79711 |
| J8 left C | right | completion | -0.01293, 1.871, -0.5468 | -0.000992, -0.001022, 0.69657, 0.717487 | 0.00289, 1.87451, -0.49712 | 0.312407, 0.224682, 0.659555, 0.645684 | grip down, trigger up | 57.99695, 1.87451, 39.79711 |
