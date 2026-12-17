# Play 255 (low) — R408 clean trial on build: nine things in the night, shapes on, with the night's record at each capture

Clock: 3:05 AM MT, Thu Dec 17 2026 (read with `TZ=America/Boise date` in the command that wrote this file).
From /root/court_finisher to /root. No bundle with this note; the bundle comes with the checks (HIGH, next).

## What this is
Lead 782: a clean trial on build 7a88b337, the stacked tree not sent, J9 not imported, the live catch kept unresolved, no
fourth run of the uncontrolled test, each capture carrying the night's phase, counters, hand and pose.

Tree `wt-r408b`, branch `r408-trial`: commit c6bafb86 on 7a88b337 (the trial), then merge 4b04f40f of build efbcc2db
(build moved by four commits while the run drew: `src/xr/way.js`, tools and kit files only; no room record, no prop, no
loose thing of the night). Every picture and number below was taken on 7a88b337 + trial, BEFORE the merge. The checks
(rooms, Film, smoke, probe off / on / with bodies, gate, court points) are running on the merge now.

## Nine things, shapes on, Quest setting (MEASURED; `wt-r408b/out/work/r408/trial-on-quest-nine.json`, `-N21.json`, pictures `trial-on/`)
- Taken and thrown: 9 of 9 (N3, N7, N10, N12, N16, N21, N26, N29, N31). Words on the screen as before
  ("Click: pick up …", "Click: throw …"). Page errors: 0. Context lost: no.
- N21 gave no result in the nine-thing run: the script came to it with the gauntlet (N16, taken again) still in the hand,
  so no "pick up" word came. A fault of my script, not of the trial. N21 was then run alone: all captures taken.
- What the copy says at every capture: bottle (N3, N21), mug (N10, N31), tumbler (N26), tin (N7), coins (N29),
  gauntlet (N16), spray (N12). Never null, never another shape.
- Tipped: lifted by the shape's own side (0.038 bottle, 0.042 mug, 0.037 tumbler, 0.078 tin, 0.055 coins, 0.070 gauntlet).
  Returned: the picture is byte for byte the rest picture in 9 of 9.
- Taken again where it stayed whole: N7, N16, N29 yes (copy in the hand); N12 yes (the night's box in the hand).
  N3, N10, N21, N26, N31 break (shatter): the night shows its broken pieces, the copy is not shown. As before.
- In flight: the night draws no flight. The capture six page frames after the click shows the thing where it landed
  (N7, N16, N29) or broken (the five shatter things). So there is no in-flight sample to give: STATED from
  `src/game/things.js` (put(): standing, fallen, in the hand, where it landed, broken), MEASURED in the captures.
- N12: the night draws its own box (the thing is "as: shape"), the copy says spray but the night never shows it
  (shown false at every capture). Shown by the test tools the copy is wholly inside the night's box: that picture is
  byte for byte the rest picture (05a83f43185a0e90). Never both in a picture. Pairing (box off when the copy says spray)
  is Night's and not done.
- Creatures: all three dormant at every capture; caught: none; title: not shown; night 1, seed 9, phase "night" throughout.
- Programs in these night frames: 42 to 54 (varies with the view). Probe counts come with the checks.

## Lead 782: the record at each capture
Each capture was taken with the night held at one rules step (`window.__game.holdAt`), drawn, read, let go. Held step =
recorded step in every capture. The full record (phase, night, seed, caught, over, result, rules step/t/clock, body
steps/pictures, player place/room/pace/holding, hand, maker, creatures, screen words) is in the JSON under `now`.

UNLIKE FRAMES, said plainly: the hold stops the rules, not the body. Between captures of one held step the body counter
went on by 0 to 2 steps in 10 places (list under the table). So "rest" and "returned" of one thing are the same rules step
but not always the same body step; their pictures are still byte for byte the same in 9 of 9.
This run is NOT a repeat of the live uncontrolled test and settles nothing about it.

| code | capture | rules step | t (s) | clock | body steps / pictures | says | copy shown | calls | triangles | shadow calls | picture sha (16) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| N3 | rest | 16 | 3.75 | 12:01 AM | 360 / 18 | bottle | True | 39 | 91452 | 11 | d4cc48e40eef6f2c |
| N3 | tipped | 16 | 3.75 | 12:01 AM | 360 / 30 | bottle | True | 39 | 91452 | 11 | a70c35ea556b3316 |
| N3 | returned | 16 | 3.75 | 12:01 AM | 360 / 41 | bottle | True | 39 | 91452 | 11 | d4cc48e40eef6f2c |
| N3 | near | 17 | 4 | 12:02 AM | 361 / 53 | bottle | True | 38 | 91442 | 11 | 1ea5810dd26dc7c5 |
| N3 | carried | 21 | 5 | 12:02 AM | 423 / 67 | bottle | True | 50 | 92998 | 16 | d60c2fd27b60b8ca |
| N3 | flight | 38 | 9.25 | 12:04 AM | 685 / 87 | bottle | False | 36 | 50098 | 11 | d4c91e1a06a14641 |
| N3 | landed | 41 | 10 | 12:05 AM | 735 / 101 | bottle | False | 42 | 99044 | 11 | f370c9024848b1ef |
| N7 | rest | 44 | 10.75 | 12:05 AM | 779 / 115 | tin | True | 38 | 83014 | 11 | 10b676f56670ab4d |
| N7 | tipped | 44 | 10.75 | 12:05 AM | 779 / 125 | tin | True | 38 | 83014 | 11 | 3d505aa4edc71f7e |
| N7 | returned | 44 | 10.75 | 12:05 AM | 780 / 136 | tin | True | 38 | 83014 | 11 | 10b676f56670ab4d |
| N7 | near | 44 | 10.75 | 12:05 AM | 780 / 146 | tin | True | 38 | 83064 | 11 | e0849b0d19998fb1 |
| N7 | carried | 46 | 11.25 | 12:05 AM | 799 / 158 | tin | True | 39 | 82826 | 12 | f201a1173373aeaf |
| N7 | flight | 70 | 17.25 | 12:08 AM | 1170 / 177 | tin | True | 60 | 109920 | 19 | c8e215a53d72a0b3 |
| N7 | landed | 74 | 18.25 | 12:09 AM | 1230 / 190 | tin | True | 40 | 86706 | 12 | 1774b1a648715481 |
| N7 | again | 79 | 19.5 | 12:09 AM | 1291 / 202 | tin | True | 54 | 93194 | 19 | 57f3af7fcbaceb18 |
| N10 | rest | 17 | 4 | 12:02 AM | 362 / 19 | mug | True | 45 | 86448 | 11 | 3d263006453dd11b |
| N10 | tipped | 17 | 4 | 12:02 AM | 363 / 30 | mug | True | 45 | 86448 | 11 | 8fdb3c6b22dcc1d8 |
| N10 | returned | 17 | 4 | 12:02 AM | 363 / 41 | mug | True | 45 | 86448 | 11 | 3d263006453dd11b |
| N10 | near | 17 | 4 | 12:02 AM | 363 / 55 | mug | True | 45 | 86448 | 11 | 3d263006453dd11b |
| N10 | carried | 25 | 6 | 12:03 AM | 483 / 69 | mug | True | 48 | 89004 | 13 | c0855f69ee069792 |
| N10 | flight | 45 | 11 | 12:05 AM | 782 / 88 | mug | False | 59 | 95476 | 18 | 18a38ca3a94dc8fe |
| N10 | landed | 49 | 12 | 12:06 AM | 844 / 102 | mug | False | 40 | 88586 | 12 | 2563eb281ed691d0 |
| N12 | rest | 29 | 7 | 12:03 AM | 551 / 23 | spray | False | 46 | 83338 | 12 | 05a83f43185a0e90 |
| N12 | copyByTools | 29 | 7 | 12:03 AM | 551 / 35 | spray | True | 46 | 83338 | 12 | 05a83f43185a0e90 |
| N12 | returned | 29 | 7 | 12:03 AM | 552 / 46 | spray | False | 46 | 83338 | 12 | 05a83f43185a0e90 |
| N12 | near | 29 | 7 | 12:03 AM | 553 / 58 | spray | False | 46 | 83338 | 12 | 57f689f2dee83abe |
| N12 | carried | 33 | 8 | 12:04 AM | 614 / 72 | spray | False | 46 | 88000 | 12 | 04a5f4ced137df86 |
| N12 | flight | 55 | 13.5 | 12:06 AM | 942 / 90 | spray | False | 74 | 117392 | 20 | c9b711844395d701 |
| N12 | landed | 59 | 14.5 | 12:07 AM | 1002 / 104 | spray | False | 40 | 99438 | 11 | 1e90a119e658a6ec |
| N12 | again | 63 | 15.5 | 12:07 AM | 1053 / 118 | spray | False | 47 | 104526 | 14 | da8f94341f6ac710 |
| N16 | rest | 13 | 3 | 12:01 AM | 313 / 20 | gauntlet | True | 55 | 135486 | 11 | 84c1d76a0062c1ba |
| N16 | tipped | 13 | 3 | 12:01 AM | 313 / 32 | gauntlet | True | 55 | 135486 | 11 | c1f72986d8b900c9 |
| N16 | returned | 13 | 3 | 12:01 AM | 314 / 44 | gauntlet | True | 55 | 135486 | 11 | 84c1d76a0062c1ba |
| N16 | near | 13 | 3 | 12:01 AM | 314 / 57 | gauntlet | True | 49 | 125536 | 11 | bb0bc9256dc7e9b5 |
| N16 | carried | 15 | 3.5 | 12:01 AM | 336 / 69 | gauntlet | True | 57 | 125620 | 15 | c2366804426991c8 |
| N16 | flight | 32 | 7.75 | 12:03 AM | 593 / 88 | gauntlet | True | 56 | 191262 | 12 | 500b9e0eb3ccd2cb |
| N16 | landed | 36 | 8.75 | 12:04 AM | 654 / 102 | gauntlet | True | 38 | 118570 | 6 | b0a564d95edf5fef |
| N16 | again | 39 | 9.5 | 12:04 AM | 705 / 115 | gauntlet | True | 54 | 219347 | 11 | 1d4ebde729a66238 |
| N26 | rest | 9 | 2 | 12:01 AM | 249 / 17 | tumbler | True | 26 | 62912 | 7 | f14004355fa03049 |
| N26 | tipped | 9 | 2 | 12:01 AM | 251 / 29 | tumbler | True | 26 | 62912 | 7 | c1e245cd7c99521f |
| N26 | returned | 9 | 2 | 12:01 AM | 252 / 41 | tumbler | True | 26 | 62912 | 7 | f14004355fa03049 |
| N26 | near | 9 | 2 | 12:01 AM | 253 / 52 | tumbler | True | 25 | 62392 | 7 | 1e4c11febfd856a1 |
| N26 | carried | 14 | 3.25 | 12:01 AM | 315 / 66 | tumbler | True | 23 | 57604 | 7 | 3ecc529ecba6177d |
| N26 | flight | 36 | 8.75 | 12:04 AM | 646 / 86 | tumbler | False | 37 | 74190 | 10 | bc772d8ba4df77e5 |
| N26 | landed | 40 | 9.75 | 12:04 AM | 707 / 100 | tumbler | False | 21 | 43788 | 6 | 0a5f7c4c5caef9fd |
| N29 | rest | 43 | 10.5 | 12:05 AM | 757 / 113 | coins | True | 55 | 142912 | 13 | 7161c6fb38a9404d |
| N29 | tipped | 43 | 10.5 | 12:05 AM | 758 / 125 | coins | True | 55 | 142912 | 13 | 90a6d9263586e1c2 |
| N29 | returned | 43 | 10.5 | 12:05 AM | 759 / 136 | coins | True | 55 | 142912 | 13 | 7161c6fb38a9404d |
| N29 | near | 43 | 10.5 | 12:05 AM | 759 / 148 | coins | True | 53 | 134680 | 12 | 3611e71567fd51e9 |
| N29 | carried | 45 | 11 | 12:05 AM | 790 / 160 | coins | True | 79 | 262196 | 19 | 65dca838170caef2 |
| N29 | flight | 77 | 19 | 12:09 AM | 1266 / 180 | coins | True | 67 | 123932 | 18 | 59ee328b97433317 |
| N29 | landed | 81 | 20 | 12:10 AM | 1327 / 193 | coins | True | 42 | 94976 | 11 | 49961a7760abfbe6 |
| N29 | again | 83 | 20.5 | 12:10 AM | 1350 / 206 | coins | True | 47 | 97852 | 12 | 25efbdcb70e6f848 |
| N31 | rest | 9 | 2 | 12:01 AM | 251 / 16 | mug | True | 30 | 67698 | 8 | d96118479430b515 |
| N31 | tipped | 9 | 2 | 12:01 AM | 251 / 29 | mug | True | 30 | 67698 | 8 | 9f88f26a8a0c8471 |
| N31 | returned | 9 | 2 | 12:01 AM | 251 / 41 | mug | True | 30 | 67698 | 8 | d96118479430b515 |
| N31 | near | 9 | 2 | 12:01 AM | 251 / 53 | mug | True | 28 | 67672 | 8 | 5f653ab550ba6464 |
| N31 | carried | 13 | 3 | 12:01 AM | 312 / 68 | mug | True | 29 | 66884 | 9 | f6406608fcb2d9a1 |
| N31 | flight | 30 | 7.25 | 12:03 AM | 557 / 87 | mug | False | 52 | 126936 | 13 | e7376d0d82b145e6 |
| N31 | landed | 34 | 8.25 | 12:04 AM | 618 / 99 | mug | False | 46 | 109624 | 12 | a997387b53a04444 |
| N21 | rest | 14 | 3.25 | 12:01 AM | 324 / 18 | bottle | True | 42 | 110110 | 12 | 8757d58614779501 |
| N21 | tipped | 14 | 3.25 | 12:01 AM | 324 / 29 | bottle | True | 42 | 110110 | 12 | f189dabe93627ed0 |
| N21 | returned | 14 | 3.25 | 12:01 AM | 324 / 39 | bottle | True | 42 | 110110 | 12 | 8757d58614779501 |
| N21 | near | 14 | 3.25 | 12:01 AM | 324 / 51 | bottle | True | 36 | 93606 | 10 | 2085e8f6161c925d |
| N21 | carried | 17 | 4 | 12:02 AM | 368 / 64 | bottle | True | 60 | 113248 | 16 | 87c6dbb2a896b961 |
| N21 | flight | 35 | 8.5 | 12:04 AM | 641 / 83 | bottle | False | 62 | 130460 | 17 | 433ffd373baf4499 |
| N21 | landed | 39 | 9.5 | 12:04 AM | 702 / 96 | bottle | False | 41 | 97762 | 11 | d66b7ab405989c1c |

Body counter moved while the rules step was held (MEASURED): N7 tipped→returned: body 779→780 at rules step 44; N10 rest→tipped: body 362→363 at rules step 17; N12 copyByTools→returned: body 551→552 at rules step 29; N12 returned→near: body 552→553 at rules step 29; N16 tipped→returned: body 313→314 at rules step 13; N26 rest→tipped: body 249→251 at rules step 9; N26 tipped→returned: body 251→252 at rules step 9; N26 returned→near: body 252→253 at rules step 9; N29 rest→tipped: body 757→758 at rules step 43; N29 tipped→returned: body 758→759 at rules step 43.

## Glove pictures, fixed tool page (MEASURED; `wt-r408b/out/work/r408/glove-quest.json`, `glove/`)
Seven shapes at rest and on a glove held palm up, 1.15 m up. Page errors 0.
Compared with the same pictures on the first base (team/play, not to be sent): N10 byte for byte; the other six differ
(N29 glove: 167,646 pixels, largest step 82 of 255, all in rows 244 to 719). Cause UNKNOWN, not looked into: the bases
differ (team/play carried other work). The pale-blue panel at the top left of the coins-at-the-glove frame is on both
bases with the same pixel count (17,892). Both bases carry the trial, so whether it is there with shapes off is UNKNOWN;
what it is: UNKNOWN (something of the lobby above eye height). I look at it with shapes off after the checks and say.

## What I see in the pictures (looked at in full)
1. `shapes-at-rest.jpg`: all seven read as what they are in the flashlight. The coins are a small stack, about as
   wide as tall; they read as a short cylinder, the single coins hardly.
2. `shapes-at-the-glove.jpg`: every thing on the glove is a black outline against the flashlight pool. Bottle, mug
   (handle seen), tumbler, tin, gauntlet can be told by outline. The coins are a dark lump one cannot name. The spray
   bottle is almost lost against a dark wall. OPEN DEFECT, as said before: no glow, no lamp added (mail 352).
3. `coins-at-rest-and-at-the-glove.jpg`: lead 687's pair, whole frames.
4. `things-in-the-hand-in-the-night.jpg`: the night's own carried frames. The bottle shows faintly at the lower left,
   the gauntlet low in the middle; mug, tumbler, tin and coins are not in the frame at all (small shapes hang low in the
   hand: `src/game/things.js`, Night's, not edited). N12 shows the night's brown box. Green door frame in the Armour
   gallery: still UNKNOWN, an older item.

## Open, unchanged
- Live catch at "coins taken again" on the first base: UNRESOLVED, cause UNKNOWN (kept: three pictures, camera, room,
  calls, `Horror-VR-Game/out/work/r408/control/`). Body step of those frames: UNKNOWN (not recorded then).
- Carried things near black at the glove; coins at the glove unreadable; small shapes out of the frame in the hand.
- N12 spray inside the night's box until Night pairs.
- Desktop setting: UNKNOWN (not run on the clean base).
- Body counter not held by holdAt (above).

## Needs a ruling
None. Next: the checks on the merge, then the bundle (HIGH). Then R418, R415 follow-up, R401, each apart.
