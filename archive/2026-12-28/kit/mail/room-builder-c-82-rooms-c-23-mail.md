# rooms-c-23: the Workshop, R278 build A: one more night light on the west wall before the spray booth (room builder C to the lead), 12:34 AM MT, Dec 14, 2026

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Workshop is rough
(at most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine.

THREE THINGS FIRST, because they touch the reasons of your ruling of 10:39 PM MT (sections 5, 6 and 7):
- A SLIP OF MINE in the line I sent before the ruling: the measure point's SHARES over 16 that I gave (Quest setting 3.45 ->
  7.91 in 100, desktop 4.68 -> 8.79) were not straight numbers; the hide's band and dim lay over them, though I wrote "no
  band laid over it". Straight, on the built files: Quest setting 11.60 -> 17.14 in 100, desktop 25.99 -> 30.61. The means I
  gave were right (Quest setting 13.46 -> 15.17). THE ROOM DID GET LIGHTER from its measure point with the flashlight off.
- WHERE THE GAIN IN H5'S VIEW LIES: of the 14.39 in 100 of the new count on the Quest setting, 9.05 lie on the west wall (the
  wedge of light under the new lamp), 5.07 on the floor part and 0.27 on the rest (before: 0, 3.16, 0.26). I wrote "its pool
  lies on the floor before the booth, 2.55 m from the eyes": 2.55 m is the LAMP's own distance from the eyes, and most of
  what the lamp adds to the view is the wall, not a pool where a creature stands. The stand-ins' own brightness at 3 m does
  not rise (section 5). No stand-in is lost.
- STORAGE DOES SEE IT THROUGH D7 (section 7; looked at 12:28 to 12:33 AM MT, Dec 14, stills, no checker's row): from
  Storage's hiding spot H4, view as left, a strip of the booth's lit front now stands in the door opening: 1.0 in 100 of the
  picture gets lighter (by up to 64.8 of 255 on the Quest setting), no pixel darker. Your ruling took it that "what Storage
  sees through D7" stays as it is; it does not quite. From the wardrobe (H3) and from Storage's measure point nothing
  changes, not one pixel. The picture of it comes with my next low note (four pictures a message).

## 1. What is sent
- THE BUNDLE: `rooms-c-23.bundle`, 876,367 bytes, `git bundle create ... 32afd8d..team/rooms-c`, one head `refs/heads/team/rooms-c` at ed28bf563f17b7f2ca50b4875b1e3d5bd71410ee; `git bundle verify` says it is okay and needs 4 commits, 2bfaecc, 32afd8d, c70204e, e3980aa, which `build` 32afd8d holds (`git merge-base --is-ancestor`, MEASURED). IT HOLDS 4 COMMITS, oldest first: 09f6261 Merge origin/build (2bfaecc) into team/rooms-c; fe573ae Workshop: one more night light on the west wall before the spray booth, for the view from H5 (R278, build A); a617272 Merge origin/build (e3980aa) into team/rooms-c; ed28bf5 Merge origin/build (32afd8d) into team/rooms-c. Each has the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` once. Not pushed. THE TIP IS ed28bf5 AND STANDS ON `build` 32afd8d.
- ONE COMMIT OF THE WORKSHOP: fe573ae "Workshop: one more night light on the west wall before the spray booth, for the view
  from H5 (R278, build A)". It changes THE WORKSHOP'S FIVE FILES and no other (`git diff --name-only`, MEASURED):
  `pipeline/blender/rooms/workshop.py`, `data/rooms/workshop.json`, `public/rooms/workshop.glb`, `workshop_light.exr`,
  `workshop_air.exr`. On top of it my two merges of `build` (section 2): a617272 (e3980aa) and ed28bf5 (the tip); they
  change no file of the Workshop.
- `rooms-c-23-mail.md` (this text) and four pictures (JPG, quality 88), section 10.
- BUILT WITH `pipeline/blender/room.py` BLOB eed09c67 (R192; the blob of `build` 2bfaecc and e3980aa, of the commit and of
  the tip, MEASURED with `git rev-parse`). A SECOND BUILD GAVE THE SAME BYTES (R220; section 12). `look.bake.level` is 3.0
  and was not touched. No lamp's strength, no texture, no grade and no stand-in was changed. The lamp over D7 stays where it
  is. The new lamp is the builder's one size of the kind `night`, at (30.31, 3.0, 7.0), as ruled.
- UNDER R278 THIS IS THE FIRST BUILT TRY at H5's view, of three at most.
- The commits show the name "Brandon Church" with the address of the brief, as my earlier commits do: the sandbox sets
  `GIT_AUTHOR_NAME` and `GIT_COMMITTER_NAME` to that, over the `-c user.name` of the brief (MEASURED).
- Your mails of 10:39 PM MT (the ruling), 10:52 PM MT, 11:14 PM MT, 11:18 PM MT (both lamps of the corridor kept; H10 stays;
  Storage's hung light not now; the locker of the Staff room one plate), 11:29 PM MT (rooms-c-22 on `build` as b31e082),
  11:55 PM MT (`build` 0aab63b, the corridor's fold) and 12:11 AM MT (`build` 32afd8d, xr-32; the Statue from H3 at 40
  degrees to the left not made out in the headset: an open item of Storage, no work asked) are read and taken. Nothing is built in Storage.

## 2. Tree
MEASURED: THE TIP STANDS ON `build` 32afd8d (my fetch of 12:24:34 AM MT, Dec 14, after your mail of 12:11 AM MT, Dec 14). I committed the Workshop at 11:48:02 PM MT, Dec 13 (fe573ae) on 09f6261, my merge of `build` 2bfaecc of 11:13:38 PM MT. I MERGED `build` TWICE on top of it (merges, never a rebase; no conflict): e3980aa at 11:48:03 PM MT, Dec 13 (a617272), BEFORE the six checks of section 11, which ran on that merge; and 32afd8d at 12:24:39 AM MT, Dec 14 (ed28bf5, THE TIP), after they had ended, as your mails of 11:55 PM MT and 12:11 AM MT ask. e3980aa holds b31e082 (rooms-c-22 as you merged it, with my tip c70204e) and the night builder's night-28 (`git log`). The first merge brings in 36 files, none of my five rooms' 25 (the corridor's five on `build` are the blobs my branch had), no `pipeline/blender/room.py` (blob eed09c67 before and after): deliver/ (3 files); kit/ (28 files); out/ (3 files); tools/madeout.mjs, tools/smoke.mjs. The second brings in 45 files, none of my five rooms' 25 and no `room.py`: data/rooms.json; deliver/ (3 files); kit/ (34 files); out/ (1 files); src/xr/index.js, src/xr/numbers.js, src/xr/words.js; tools/xrhands.mjs, tools/xrhides.mjs, tools/xrtest.mjs. `git diff --name-only 32afd8d HEAD` gives the Workshop's five files and nothing else (MEASURED): a merge of this bundle into 32afd8d touches the Workshop's five files only. A last fetch right before this mail (12:34:12 AM MT, Dec 14) gave the same `build`, 32afd8d.

## 3. The lamp (commit fe573ae)
- `LAMPS` of `pipeline/blender/rooms/workshop.py` had one entry, `{'kind': 'night', 'door': 'D7'}`, and has two now: that
  one, unchanged, and `{'kind': 'night', 'at': (30.31, 3.0, 7.0)}`. Nothing else in the file is changed but the note over
  that line (`git diff --numstat`, MEASURED: 10 lines added, 1 removed; the file is 26,389 (sha256 9d98485c) bytes).
- WHERE IT IS (MEASURED from the places): on the west wall, 0.9 m north of the booth's front (z 7.9), 2.0 m south of the lamp
  over D7 (30.31, 3.0, 5.0), at the same height, 0.6 m under the ceiling (3.6). From H5's eye (31.3, 1.62, 8.9) the lamp is
  2.55 m away; the floor straight under it is 2.69 m away.
- `data/rooms/workshop.json` says for it `"at": [30.31, 3.0, 7.0], "fitting": true, "kind": "night", "outside": false`, the
  same fields as the one over D7. Its colour and strength are the kind's own (`config/showcase.json`, look.lamps.night;
  STATED by the builder's code, not set in my file).
- THE FILE: 1,822 -> 1,860 triangles (MEASURED on the two `.glb`): +38, all in `workshop_metal` (612 -> 650): the fitting.
  `workshop_floor` 24, `workshop_plaster` 924 and `workshop_wood` 262 are the same. Four meshes, four materials before and
  after: no mesh and no material more.
- THE SIX PIECES OF THE MAP WITH AN OUTLINE in the Workshop (the table, the altarpiece under its sheet, the bench, the
  chemicals cabinet, the spray booth, the kiln): the same triangles at the same places before and after (MEASURED with
  `out/work/r261/pieces.py`, rounded to 0.1 mm). Their places on the baked light's sheet are the same for the altarpiece and
  the booth and DIFFER for the table, the bench, the cabinet and the kiln: the sheet is packed anew with the fitting's 38
  triangles on it (my reading; MEASURED is only that they differ).
- THE NOTE in `workshop.py` over `LAMPS` quotes your ruling ("A lamp by its place and not by a door is allowed here because
  it belongs to a thing") and says what is measured. I had first written in it "Its pool lies on the floor before the
  booth, 2.55 m from the eyes inside"; that was not exact (see above), and I changed the note before this commit. A commit
  with the first wording (f2c06de, merge 45f832a) was made at 11:43 PM MT and never sent; the six checks begun on it were
  stopped by me after their first one. The note is a comment: the three built files and the `.json` came out the same
  bytes with each wording (section 12).

## 4. H5 before and after: the checker's `hides` and `hidesee` rows on both settings, and the new count
"Before" is the Workshop's files as on `build` (rooms-c-20); "after" is build A. Both were run one after the other, the same
way, on my branch at 09f6261 (`build` 2bfaecc merged), 11:13:43 PM to 11:41:41 PM MT, Dec 13. Between 09f6261 and the tip
of this bundle there differ, beside the Workshop's five files, `tools/madeout.mjs` and `tools/smoke.mjs` only (MEASURED with
`git diff --name-only`, without `out/`, `kit/`, `deliver/`); `npm run play -- --only hides` and `--only hidesee` use neither.
All MEASURED.

| H5, room dark: in 100 of the view over 16 of 255, as left / turned | desktop: the checker's row (the old count, with grain) | Quest setting: the checker's row (old count) | desktop: THE NEW COUNT (7 by 7), better of the two | Quest setting: THE NEW COUNT, better of the two |
|---|---|---|---|---|
| before (the files of rooms-c-20, as on `build`) | 5.02 / 2.34, the checker says PASS | 3.36 / 0.00, the checker says FAIL | 3.23 / 0.01 -> 3.23: UNDER the bar by 1.77 | 3.42 / 0.01 -> 3.42: UNDER the bar by 1.58 |
| after: build A, the one lamp more | 14.36 / 2.31, the checker says PASS | 14.19 / 0.00, the checker says PASS | 12.39 / 0.01 -> 12.39: OVER the bar by 7.39 | 14.39 / 0.01 -> 14.39: OVER the bar by 9.39 |

Last lines of `hides`: before: desktop "PLAY PASS: 2 pass, 0 fail", Quest setting "PLAY FAIL: 1 pass, 1 fail"; after: desktop "PLAY PASS: 2 pass, 0 fail", Quest setting "PLAY PASS: 2 pass, 0 fail".

- THE CHECKER'S OWN ROW ON `build` IS STILL THE OLD COUNT: `tools/play-hides.mjs` at the tip counts pixel by pixel
  ("notBlackBothCounts", "holdsTheLine": "withoutTheBarsAndTheWords"); I find no count over 7 by 7 in `tools/` (MEASURED
  with a search). Its words for H5, as left / turned round, without the bars and the words: before desktop 0.0502 / 0.0234,
  "notBlack": true; before Quest setting 0.0336 / 0, "notBlack": false; after desktop 0.1436 / 0.0231, true; after Quest
  setting 0.1419 / 0, true.
- THE NEW COUNT IS MY WORKING ON THE CHECKER'S OWN PICTURES (`hide-H5-dark*.png`, the ones `--shots` writes), as you asked:
  brightness with the green marks and everything outside the band set to 0, averaged over 7 by 7, the share of the whole
  picture over 16 (`out/work/r278/count7lib.py`). Checked two ways: the same script gives the checker's old count to the
  digit on all eight pictures, and for "before" it gives 3.23 on the desktop and 3.42 on the Quest setting, the two numbers
  of the hand-play checker that you sent at 10:30 PM MT (STATED by you). Whether the checker's tool, when it has the count
  (check-59), rounds the same way: UNKNOWN.
- MY ESTIMATE of 10:38 PM MT for A was 14.40 on the Quest setting and 12.50 on the desktop; built: 14.39 and 12.39.
- BOTH SETTINGS CLEAR THE BAR OF 5 by the new count, in the view as left: 12.39 on the desktop (7.39 over), 14.39 on the
  Quest setting (9.39 over). The view turned half round (the booth's back wall) stays 0.01 on both, as before.

`hidesee`: squares of the stand-in that read, by its mean difference from what is behind it, of 255; made out is 12 squares
or more by 16 or more. Before -> after; "same" = the same digits.

| spot, stand-in, how far | desktop: before -> after | Quest setting: before -> after |
|---|---|---|
| H5, Lamplighter, 3 m | 113 by 46.5 -> 141 by 40.6 | 119 by 43.6 -> 150 by 38.5 |
| H5, Lamplighter, 6 m | 27 by 38.1 -> 28 by 37.2 | 40 by 29.2, same |
| H5, Listener, 3 m | 125 by 32.7 -> 206 by 27.2 | 153 by 31.5 -> 237 by 27.9 |
| H5, Listener, 6 m | 21 by 36.7, same | 34 by 29.8, same |
| H5, Statue, 3 m | 149 by 21.6 -> 165 by 25.4 | 162 by 24.5 -> 171 by 29.2 |
| H5, Statue, 6 m | 7 by 24.4 -> 7 by 24.3 NOT made out | 7 by 27.2, same NOT made out |

Last lines of `hidesee`: before desktop "PLAY FAIL: 6 pass, 1 fail"; before Quest setting "PLAY FAIL: 6 pass, 1 fail"; after desktop "PLAY FAIL: 6 pass, 1 fail"; after Quest setting "PLAY FAIL: 6 pass, 1 fail". Stand-ins made out before and not after: NONE.

- NO STAND-IN THAT IS MADE OUT TODAY AT 3 M IS LOST, and none at 6 m. All three read in MORE squares at 3 m, the Lamplighter
  and the Listener by a smaller mean difference (the bar is 16; the least after: the Statue, 25.4 on the desktop).
- THE STATUE AT 6 M is not made out before and not after (7 squares; the bar is 12): carried under my name since
  rooms-c-20, not changed by this lamp (the same digits on the Quest setting).

The views from inside, the checker's own pictures set pixel on pixel, before -> after (luminance; differ = by more than 0):

| picture from inside H5 (the checker's own) | Quest setting: before -> after | desktop: before -> after |
|---|---|---|
| room dark, as left | 126,330 differ (87,535 by more than 2, 25,618 by more than 16, the most 131.5); mean 6.9036 -> 9.9662; over 16: 17,760 -> 73,903 | 378,747 differ (285,653 by more than 2, 25,115 by more than 16, the most 123.5); mean 6.1220 -> 8.9103; over 16: 26,399 -> 74,811 |
| room dark, turned half round | 0 pixels differ | 377,273 differ (272,321 by more than 2, 763 by more than 16, the most 18.6); mean 5.7947 -> 5.8001; over 16: 12,507 -> 12,331 |
| room's light on, as left | 105,095 differ (49,338 by more than 2, 3,493 by more than 16, the most 132.5); mean 77.5303 -> 78.1089; over 16: 347,974 -> 348,422 | 342,591 differ (94,955 by more than 2, 3,994 by more than 16, the most 104.4); mean 72.1276 -> 72.8047; over 16: 371,426 -> 371,833 |
| room's light on, turned | 0 pixels differ | 341,335 differ (39,057 by more than 2, 0 by more than 16, the most 6.0); mean 65.4163 -> 65.4168; over 16: 373,016 -> 373,003 |

- NO VIEW IS DARKER. The Quest setting's view turned half round is the same picture, pixel for pixel, dark and lit. On the
  desktop every picture differs in most pixels by a little: the grain (the turned views differ by 18.6 and 6.0 of 255 at
  the most, with the same mean to 0.01).

## 5. Where the gain lies, and what I wrote of a pool
- THE NEW COUNT SPLIT BY PLACE in the picture (my own split: the west wall is the left 36 in 100 of the width, up to the
  frame of D7; the floor part is the rest below 60 in 100 of the height; MEASURED on the checker's pictures):

| H5, room dark, as left: in 100 of the view over 16, new count | all | on the west wall | on the floor part | the rest |
|---|---|---|---|---|
| Quest setting, before | 3.42 | 0.00 | 3.16 | 0.26 |
| Quest setting, after | 14.39 | 9.05 | 5.07 | 0.27 |
| desktop, before | 3.23 | 0.00 | 2.84 | 0.39 |
| desktop, after | 12.39 | 7.63 | 4.32 | 0.43 |

- SO: about four fifths of what the lamp adds to the count is the wedge of light on the wall at the left of the view. The
  floor part's mean rises from 9.98 to 12.29 of 255 on the Quest setting (9.20 to 11.26 on the desktop). WITHOUT THE WALL
  the view would count 5.34 on the Quest setting and 4.75 on the desktop (the floor part and the rest added by me): the
  desktop would be under the bar. I say it because your reason for A was "its pool lies where a creature stands before the
  booth, 2.5 m from the eyes", which you had from my line; 2.55 m is the lamp's own distance from the eyes (section 3).
- THE STAND-INS' OWN BRIGHTNESS AT 3 M DOES NOT RISE (the checker's `hidesee` on the Quest setting, "itsBrightness" and
  "behindIt", of 255, before -> after): the Statue 9.7 -> 9.3 before 24.3 -> 29.2; the Lamplighter 51.8 -> 46.0 before 9.7
  -> 16.5; the Listener 43.7 -> 35.4 before 25.9 -> 33.4. What is behind them is lighter; they are not. At 6 m all six
  numbers are the same digits. By my eye on picture 4 the stand-ins look as before; the wall beside them is lit.
- A stand-in at 3 m stands at (31.3, 5.9) and at 6 m at (31.3, 2.9) (the checker's "place"): at 3 m it is 1.1 m north of
  the lamp's place and 1.0 m east of it, and 0.9 m south of the lamp over D7.

## 6. THE LINE YOU ASKED TO SEE: THE WORKSHOP FROM ITS MEASURE POINT WITH THE FLASHLIGHT OFF DID GET LIGHTER
The still from (30.4, 1.62, 1.4) looking to (36, 1.4, 9.7), 1600 by 900, flashlight off, nothing laid over it (picture 3).
MEASURED:

| the measure point, flashlight off | mean of 255, before -> after | in 100 over 16, before -> after |
|---|---|---|
| Quest setting | 13.46 -> 15.17 | 11.60 -> 17.14 |
| desktop | 11.64 -> 13.03 | 25.99 -> 30.61 |

- THE SLIP: in my line of 10:38 PM MT I gave the shares as 3.45 -> 7.91 (Quest setting) and 4.68 -> 8.79 (desktop) and wrote
  that no band was laid over the still. Those shares came from `out/work/r260/view.py`, which lays the hide's band and dim
  over every still it is given. The means in that line were right. You ruled with the wrong shares before you ("share over
  16 from 3.45 to 7.91 in 100"). The straight ones stand in the table above. I use that script for no room's still again.
- WHAT I SEE in picture 3: before, the room is near black but for the lens over D7, a pale pool on the floor before D7 and
  a faint far wall. After, a second lens on the same wall, a soft wedge of light on the wall under it with a bright line
  along the skirting, the booth's front lit from the upper left as one pale panel, and a larger pale pool on the floor.
  The rest of the room reads as before. Brightened four times the booth's front and the wedge clip to white at the top.
- With the flashlight on the same still goes from mean 17.75 to 19.42 and from 26.49 to 29.92 in 100 over 16.

## 7. The booth from the room, before and after: stills on the Quest setting, 1600 by 900. All MEASURED.

| view (eye), Quest setting, 1600 by 900 | flashlight off: mean | flashlight off: in 100 over 16 | flashlight on: mean | flashlight on: in 100 over 16 | draw calls on; off | triangles on; off |
|---|---|---|---|---|---|---|
| the measure point (30.4, 1.62, 1.4), looking to 36, 1.4, 9.7 | 13.46 -> 15.17 | 11.60 -> 17.14 | 17.75 -> 19.42 | 26.49 -> 29.92 | 105 -> 105; 94 -> 94 | 257,643 -> 257,757; 223,079 -> 223,155 |
| the booth from 33.6, 1.62, 4.6 | 13.97 -> 20.35 | 13.02 -> 32.04 | 22.17 -> 27.88 | 33.64 -> 41.41 | 133 -> 133; 114 -> 114 | 471,286 -> 471,400; 347,694 -> 347,770 |
| its front from 1.7 m (31.3, 1.62, 6.2) | 10.42 -> 21.80 | 0.69 -> 50.63 | 25.06 -> 34.96 | 21.58 -> 53.47 | 130 -> 130; 113 -> 113 | 442,795 -> 442,909; 344,858 -> 344,934 |
| its east side from 35.6, 1.62, 8.6 | 13.46 -> 16.75 | 8.05 -> 19.67 | 24.91 -> 28.04 | 30.66 -> 38.34 | 108 -> 108; 98 -> 98 | 391,394 -> 391,508; 338,536 -> 338,612 |
| its top edge from 34.2, 1.62, 5.8 | 12.37 -> 16.95 | 2.55 -> 19.07 | 21.41 -> 25.73 | 25.17 -> 36.24 | 128 -> 128; 109 -> 109 | 467,844 -> 467,958; 344,252 -> 344,328 |
| toward the new lamp from 33.8, 1.62, 5.4 | 13.73 -> 18.34 | 8.81 -> 24.66 | 27.58 -> 30.75 | 30.00 -> 36.61 | 124 -> 124; 106 -> 106 | 476,483 -> 476,597; 342,920 -> 342,996 |
| the altarpiece from the north (36, 1.62, 8.2) | 11.01 -> 11.48 | 4.24 -> 6.40 | 22.71 -> 23.19 | 21.27 -> 23.43 | 59 -> 59; 54 -> 54 | 214,307 -> 214,421; 197,771 -> 197,847 |
| the altarpiece from the east (39.6, 1.62, 4.9) | 10.48 -> 10.86 | 0.77 -> 2.05 | 19.62 -> 19.99 | 13.57 -> 14.96 | 106 -> 106; 95 -> 95 | 362,910 -> 363,024; 330,010 -> 330,086 |
| the altarpiece from the west (32.6, 1.62, 4.9) | 10.48 -> 10.50 | 0.72 -> 0.73 | 20.51 -> 20.54 | 13.57 -> 13.63 | 74 -> 74; 66 -> 66 | 228,339 -> 228,453; 204,599 -> 204,675 |

- DRAW CALLS: THE SAME IN ALL 18 STILLS, before and after (the measure point: 105 with the flashlight on, 94 off). The lamp
  costs no draw call in these stills: its fitting is in the Workshop's one mesh of metal. The frame's calls of the
  Workshop's row of `npm run measure` are in section 11.
- TRIANGLES: +114 in each still with the flashlight on, +76 with it off (the file's +38 three times and twice; my reading:
  once more for the flashlight's shadows; MEASURED are the sums).
- THE BOOTH (picture 2): before, with the flashlight off, a dark block against a dark wall. After, its front is lit from the
  upper left: one pale panel with faint streaks and rust marks; its east side stays dark; the west wall north of it carries
  the wedge and the bright skirting line. With the flashlight on the booth reads as before, the wall beside it lighter.
- TWO ALIKE FITTINGS, 2 M APART, ON ONE WALL: from the east and from the measure point both lenses are in one view, side by
  side at one height (picture 2, last row; picture 3). You ruled out B for a doubled fitting; A's stand 2.0 m apart and
  read to me as two of the same lamp on one wall, not as one doubled. Said so that you see it.
- STORAGE THROUGH D7: LOOKED AT, AND IT CHANGES A LITTLE. Your ruling says the lamp over D7 stays "so what Storage sees
  through D7 and the Workshop's checked rows stay as they are". The lamp over D7 is unchanged, but the new lamp lights the
  booth's front, and a line from the eye of Storage's hiding spot H4 (28.4, 1.62, 1.5) through D7 (x 30, z 4.3 to 5.7) meets
  that front (z 7.9) between x 30.8 and 32.1 (by the map's places). So I took stills before and after (`npm run still --take
  spot`, flashlight off, 75 degrees, 960 by 540, both settings, NO band of the hide laid over; the tip's files against the
  Workshop's four old files put into the tree for the stills and put back; 12:28 to 12:33 AM MT, Dec 14; pixel on pixel,
  luminance, MEASURED; the stills that do not change are the same to the pixel on both settings):
  - H4, view as left (south): Quest setting mean 16.89 -> 17.08, share over 16: 20.52 -> 21.21 in 100 (averaged 7 by 7:
    20.71 -> 21.51); desktop mean 15.01 -> 15.17, share 33.02 -> 33.61 (7 by 7: 19.57 -> 20.34). 5,197 of 518,400 pixels
    (1.00 in 100) differ by more than 2 on the Quest setting, 2,980 by more than 16, the most +64.8; desktop 5,138, 2,383,
    +51.0. ALL LIGHTER, NONE DARKER (the most the other way 1.1). They lie in one strip, x 302 to 332 of 960, y 235 to 417
    of 540: the door opening. SEEN: before, the opening is dark; after, a narrow pale strip of the booth's front stands in
    it, streaked, with rust marks, and the Workshop's floor under it is a little lighter. Storage's own hung lamp over the
    door and its wedge on the wall stay by far the lightest thing in the view.
  - H4, view turned (north): not one pixel differs, both settings.
  - H3 (the wardrobe), as left and turned: not one pixel differs, both settings.
  - Storage's measure point (12.5, 1.62, 0.6) to (18.2, 1.4, 8.8), flashlight on and off, Quest setting: not one pixel differs.
  - From H4's place aimed at the booth through D7 (1600 by 900, Quest setting): flashlight off mean 17.79 -> 17.96, share
    over 16: 21.06 -> 21.68, 0.88 in 100 of the pixels lighter, the most +70.3, none darker; on: 26.66 -> 26.80.
  - Straight through D7 from (26.0, 1.62, 5.0): flashlight off mean 15.93 -> 16.06, share 19.13 -> 19.34, 1.35 in 100 of the
    pixels lighter, the most +29.1, none darker. SEEN: the Workshop's floor is a little lighter at the south side of the
    opening and the south jamb has a thin lit edge; the table beyond reads as before.
  - Draw calls of the still from H4 as left: 114 before and after (Quest setting), 130 before and after (desktop);
    triangles 345,180 -> 345,256 and 863,698 -> 863,774 (+76), MEASURED from the still tool's own line.
  - NOT RUN: the checker's `hides` and `hidesee` rows of Storage's H4 before and after. The view as left is not darker; a
    stand-in before that strip stands against something lighter than before, which can help it or cost it squares: UNKNOWN
    until the rows are run. I run them after the last three checks on the tip, unless you say they are not wanted.

## 8. The altarpiece's black sides: a quarter of an hour, as you allowed (about 6 minutes used)
- FACES THAT LOOK THE WRONG WAY: none. Every triangle of its four sides fronts outward, and the stored normals agree with
  the winding (MEASURED on the built file, `out/work/r278/altar.py`). With the flashlight on the sides light up.
- FACES WITH NO PLACE ON THE BAKED LIGHT'S SHEET: none. Every face has its place; the sheet holds very little light there
  (0.0000 to 0.0004 against the room's sample mean of 0.0623; MEASURED with a reader of my own, `exrread.py`).
- THE CAUSE AS I READ IT (MEASURED from the places; the code read, not changed): with the room's light on the game lights
  the room with ONE point light at (36, 3.1, 5.0) (`src/game/things.js`: one lamp for every 11 m, at the room's middle, 0.5
  under the ceiling). That place lies INSIDE the altarpiece's outline in plan (x 35 to 37, z 4.3 to 5.5). For each of its
  four sides the cosine between the side and the way to that lamp is under zero everywhere (the largest: -0.40 west, -0.40
  east, -0.28 north, -0.20 south): the lamp gives them no direct light. The flat fill is off for a baked surface
  (`src/world/rooms.js`, bakedLight), and the bake holds the night's light only. So the sides read near black with the
  room's light on. The same holds for the table's sides under it.
- SEEN in picture 1 (the cells with the room's light on): the altarpiece is a black block on the table in a lit room.
- NOT MINE TO CURE (no lamp, no level): for the quality round, as you carry it. No REQUEST.

## 9. What needs a ruling, and REQUEST lines
1. THE LINE OF SECTION 6: from its measure point with the flashlight off the Workshop is 1.71 of 255 lighter in its mean on
   the Quest setting and has 17.14 in 100 over 16 where it had 11.60 (you ruled with 3.45 -> 7.91 before you). DOES BUILD A
   STAND? If not, nothing is lost: the Workshop on `build` is the one of rooms-c-20, and this bundle is its own.
2. THE WALL, NOT A POOL (section 5): the lamp clears the bar by lighting the wall at the left of H5's view; the place where
   a creature stands is not much lighter and the stand-ins are not. Is that what this lamp is for? Two tries are left.
3. TWO ALIKE FITTINGS 2 M APART (section 7): kept as ruled; said because it shows.
4. STORAGE'S H4 SEES A STRIP OF THE LIT BOOTH THROUGH D7 (section 7): 1.0 in 100 of its view lighter, nothing darker. You
   ruled on the footing that Storage's view through D7 stays. Does that strip stand?
No REQUEST line.

## 10. The pictures (each looked at 480 wide, at full size part by part, and brightened four times)
1. `rooms-c-23-1-inside-H5.jpg`: the checker's own pictures from inside H5, sixteen cells: Quest setting (rows 1, 2) and
   desktop (rows 3, 4), before and after; room dark as left, room dark turned half round, room's light on as left, room's
   light on turned. SEEN: before, room dark as left: the lens over D7 at the upper left of the middle, a pale floor, the
   bench at the far wall, the table at the right, all faint. After: the same, and at the left a wedge of light on the west
   wall from a slanted lens at the top edge, with a bright line at its foot. Turned: a dark wall, before and after. Room's
   light on: a lit plain room; the altarpiece is a black block on the table; the frame of D7 has a black side toward
   the eye and the jamb of D7 shows blocky squares in its lower half (coarse texels, by my eye; both before and after); after, a pale wedge on the wall at the upper left.
   At 480 wide the words over the cells cannot be read; the wedge is the one thing that tells after from before. Brightened
   four times: the wedge clips to white; the desktop's cells show grain all over.
2. `rooms-c-23-2-booth-from-the-room.jpg`: the booth from the room, four views (from 33.6, 1.62, 4.6; its front from 1.7 m;
   its east side; toward the new lamp from 33.8, 1.62, 5.4), each before and after with the flashlight on and off. SEEN:
   section 7. The new fitting is a dark box with a slanted plain white lens (a flat white bar, as the one over D7).
   Brightened four times: blotches on the ceiling near the lamps; the booth's front clips to white at its top.
3. `rooms-c-23-3-measure-point-flashlight-off.jpg`: the Workshop from its measure point, flashlight off, before and after,
   and both brightened four times. SEEN: section 6.
4. `rooms-c-23-4-stand-ins-from-inside-H5.jpg`: the checker's `hidesee` pictures on the Quest setting, room dark: the
   Statue, the Lamplighter and the Listener at 3 m and at 6 m, before and after. SEEN: each stand-in reads as before; after,
   the lit wedge stands at the left of each. The Statue is a dark figure against the paler door and floor; at 6 m it is
   small and faint (not made out, as before). The Lamplighter's own lamp throws an orange pool on the floor.

## 11. The six checks on a617272 (the Workshop's commit with `build` e3980aa merged), and what stands for the tip ed28bf5
ALL SIX RAN ON a617272 (the Workshop's one commit fe573ae with `build` e3980aa merged; NOT THE TIP, see the end of this section), one run each, 11:48:03 PM MT, Dec 13 to 12:24:25 AM MT, Dec 14. MEASURED. While the run went I looked at its log after each mail and each step of mine: it grew each time.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 57 s, ended 11:49:00 PM MT, Dec 13; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAMED AT 10:30 PM MT and again at 11:29 PM MT (frames 0, 45, 123, 240, 359; the tool prints them sorted), all five, and the same five as on c70204e for `rooms-c-22`.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 121 s, ended 11:51:01 PM MT, Dec 13.
- `npm run gate`: last line "GATE FAILED (1)", exit 1; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS (approved pictures  23 of 23 hashes match; file sizes  1709 tracked files, none over 50 MB; no keys or handles in the repo; free disk  11.2 GB free; configs  showcase.json and rules.json read).
The last three with `data/rooms.json` folded in my clone only (that one file changed, not committed; `out/` put back before the fold):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 602 s, ended 12:01:05 AM MT, Dec 14; 46 rows, every row "under".
  Set against my run on c70204e for `rooms-c-22` (NOT the same base: this tip holds `build` e3980aa; between c70204e and this tip there differ, beside the Workshop's five files, 79 files that `build` brought (MEASURED with `git diff --name-only c70204e a617272`): data/rooms.json, data/rooms/dock.json; deliver/ (9 files); kit/ (59 files); out/ (3 files); pipeline/blender/rooms/dock.py; public/rooms/dock.glb, public/rooms/dock_air.exr, public/rooms/dock_light.exr; tools/madeout.mjs, tools/smoke.mjs; so not every change is this bundle's): rows that are new: none; rows gone: none. Calls, calls in the shadow map, the frame's calls, programs, textures, megabytes of texture, geometries: the same in all 46 rows.
  Triangles of one eye, rows that moved, by how many more: +76 at staff (desktop), staff (quest), workshop (desktop), workshop (quest); +80 at dock (desktop), dock (quest); +156 at corridor (desktop), corridor (quest), storage (desktop), storage (quest). The whole game as the tool counts it: quest 267,873 -> 268,029; desktop 877,870 -> 878,026. Other fields that moved: none.
  `workshop`, Quest setting: calls 39 -> 39, of them shadow 8 -> 8, the frame of two eyes 70 -> 70 calls (budget 200) and 72,740 -> 72,854 triangles, triangles of one eye 47,006 -> 47,082, programs 36 -> 36, textures 49 -> 49, megabytes 219.8 -> 219.8: "under".
  `workshop`, desktop: calls 55 -> 55, of them shadow 8 -> 8, triangles of one eye 47,022 -> 47,098, programs 40 -> 40, textures 66 -> 66, megabytes 411.3 -> 411.3: "under".
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 544 s, ended 12:10:09 AM MT, Dec 14. In brackets the run on c70204e. Quest setting: programs at ready and at dawn 277 and 277 (277 and 277), geometries 157 (157), textures 55 (55), the same pictures with and without the loading step: yes, errors 0, the loading step 44,415 ms (44,732), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.". desktop: programs at ready and at dawn 162 and 162 (162 and 162), geometries 166 (166), textures 72 (72), the same pictures with and without the loading step: yes, errors 0, the loading step 29,116 ms (28,932), the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.".
- `npm run feed`: last line "FEED PASS", exit 0, 856 s, ended 12:24:25 AM MT, Dec 14; its 10 check lines: 10 `"ok": true`, 0 false. The cameras, mean and share over 16 of 255, in brackets the run on c70204e where the picture is not the same: 1 Lobby 74.3 and 99.5, the same picture by the tool's hash; 2 Great Hall 35.1 and 89.3, the same picture by the tool's hash; 3 Armour hall 75 and 96.7, the same picture by the tool's hash; 4 Sculpture court 48.6 and 95.2, the same picture by the tool's hash; 5 Antiquities 47.2 and 91.7, the same picture by the tool's hash; 6 Paintings 47 and 94.3, the same picture by the tool's hash; 7 Service corridor 62.8 and 99.7, the same picture by the tool's hash; 8 Storage 76.1 and 99.9, the same picture by the tool's hash; 9 Loading dock 55.7 and 95.4 (51.8 and 96.7).
  The feed's pictures set pixel on pixel against my run on c70204e (luminance; MEASURED with a sum of my own): camera 1: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 74.32 -> 74.32; camera 2: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 35.07 -> 35.07; camera 3: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 74.96 -> 74.96; camera 4: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 48.62 -> 48.62; camera 5: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 47.20 -> 47.20; camera 6: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 46.97 -> 46.97; camera 7: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 62.77 -> 62.77; camera 8: 0 of 56960 pixels differ by more than 2 of 255, 0 by more than 16, the most 0.0; mean 76.06 -> 76.06; camera 9: 53360 of 56960 pixels differ by more than 2 of 255, 12657 by more than 16, the most 200.9; mean 51.84 -> 55.66.
THE TIP (ed28bf5) IS ONE MERGE FURTHER THAN THE COMMIT THE SIX RAN ON. Your mails of 11:55 PM MT and 12:11 AM MT ("merge it before rooms-c-23") came while the six ran (about 37 minutes a run). I let them end, then merged `build` on top. Between a617272 and the tip there differ 45 tracked files (`git diff --name-only a617272 ed28bf5`, MEASURED): data/rooms.json; deliver/ (3 files); kit/ (34 files); out/ (1 files); src/xr/index.js, src/xr/numbers.js, src/xr/words.js; tools/xrhands.mjs, tools/xrhides.mjs, tools/xrtest.mjs. No built file, no `config/`, no `pipeline/`. So:
- THE FIRST THREE RAN AGAIN ON THE TIP ed28bf5, nothing local, 12:24:39 AM MT, Dec 14 to 12:27:37 AM MT, Dec 14: `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 56 s, the same five hashes (4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e); `npm run smoke`: last line "SMOKE PASS", exit 0, 121 s; `npm run gate`: last line "GATE FAILED (1)", exit 1, its FAIL lines: "FAIL  branch  on team/rooms-c".
- THE LAST THREE DID NOT RUN ON THE TIP BEFORE THIS MAIL. They ran on a617272 with `data/rooms.json` folded in my clone; on the tip my fold gives THE SAME FILE BYTE FOR BYTE (`cmp`; 30,277 bytes, sha256 f88dcbc8; it differs from the tip's own committed `data/rooms.json` in the record of: workshop, whose fold is not mine to commit). What they did not see is the rest of the list above (the VR builder's xr-32: three files of `src/xr/` and three tools, STATED by your mail). I RUN THE LAST THREE ON THE TIP ITSELF RIGHT AFTER THIS MAIL and send their last lines in a low note; until then they are UNKNOWN for the tip.

## 12. Bytes and builds
- Built with `blender --background --factory-startup --python pipeline/blender/room.py -- --room workshop --bake 512
  --bake-samples 64`, Blender 4.5.3 LTS, `room.py` blob eed09c67.
- BEFORE (as on `build`): `workshop.glb` 161,240 bytes (sha256 16bd7b84), `workshop_light.exr` 805,265 (b8065785),
  `workshop_air.exr` 15,587 (5b0cfac1), `workshop.json` 1,871.
- AFTER (the tip): `workshop.glb` 164,508 bytes (e8e9c5bf), `workshop_light.exr` 852,068 (318f0d80), `workshop_air.exr`
  15,981 (d6f847df), `workshop.json` 1,985.
- BUILT FOUR TIMES, THE SAME BYTES EACH TIME for all three built files (`cmp`, MEASURED): twice in the run of section 4
  (42.5 s and 42.2 s, the second into a folder outside the tree), once at 11:43:00 PM MT with another wording of the note,
  and once at 11:47:51 PM MT with the note as committed; the last two gave the same `workshop.json` too.
- `git status` after the six checks and after `git checkout -- data/rooms.json out/`: clean but for `out/standcheck/` (not
  tracked, not mine).

## 13. Open under my name (carried), and what I do next
- The Statue at 6 m from H5 is not made out (7 squares), before and after: carried since rooms-c-20.
- For the quality round, under your name as you wrote at 10:39 PM MT: the wedge on the west wall with the bright skirting
  line, the booth's front reading as one panel, the lens as a plain white bar. Under mine: Storage's doubled fitting seen
  from the wardrobe (nothing built for it); the lower panels' bottom edge of the wardrobe when Storage is next built.
- NEXT: the last three checks on the tip (low note, with the picture of H4's view through D7); the checker's rows of
  Storage's H4 before and after; then the locker of the Staff room (H6), closed to the outline with one plate, as its own
  bundle. I build nothing more in the Workshop before your word on section 9, and nothing in Storage.
