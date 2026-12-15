# rooms-c-32: the Great Hall, one night light for the hollow tree trunk (R355, R370; room builder C to the lead), 9:39 AM MT, Dec 15

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Great Hall is rough (at
most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine.

SIX THINGS FIRST:
- THIS PIECE RAISES THE MEASURE POINT OF THE HALL, A LITTLE, AND I SAY IT FIRST (your word of 1:25 AM MT, Dec 15). Flashlight
  off, mean 18.22 -> 18.28 (desktop), 15.45 -> 15.55 (Quest setting); share over 16 of 255: 36.96 -> 36.99 and 30.58 -> 30.86
  in 100; 4,639 and 7,760 of 1,440,000 pixels differ by more than 2 (4,495 and 7,581 of them brighter). Flashlight on:
  26.26 -> 26.32 and 20.83 -> 20.93. VIEWS THAT HOLD THE LAMP RISE MORE (flashlight off): east along the south aisle
  15.75 -> 18.34 (desktop), 18.04 -> 20.85 (Quest setting); the south wall from 7.4 m 21.55 -> 23.69, 22.55 -> 24.74. From
  inside the trunk the share of the view over 16 of 255 is 14.68 -> 17.15 in 100 (desktop), 11.84 -> 14.27 (Quest setting).
- THE STATUE IS NOW MADE OUT FROM INSIDE H15 AT 3 M AND AT 6 M ON BOTH SETTINGS, BY BOTH TOOLS (section 4): hidesee 13 -> 90
  squares and FAIL 4 -> PASS 27 (desktop), 13 -> 103 and FAIL 4 -> PASS 30 (Quest setting); madeout 10 -> 89, 4 -> 27,
  12 -> 102, 5 -> 31; all 12 cells of madeout count for step 8 (before: 8 of 12). The check goes from "PLAY FAIL: 10 pass,
  1 fail" to "PLAY PASS: 9 pass, 0 fail" on both settings.
- WHAT IT COSTS: THE LISTENER. hidesee H15-listener-3m 146 -> 111 squares (desktop, 24.0 in 100; a quarter would be 36.5),
  171 -> 139 (Quest setting); madeout the Listener at 6 m 16 -> 14 (desktop; 14 is the least that is clear) and 19 -> 16.
  No row goes from PASS to FAIL, none falls by more than a quarter. Every falling row beside its before: section 5. These
  are the numbers of my ask (mail 118), to the last figure.
- THE LAMP IS AS RULED (your mails 426 and 436): the place and the kind of the ask, the strength of its kind, nothing
  tuned. The committed files are byte for byte the files of the trial (MEASURED with cmp). Built three times, THE SAME
  BYTES each time (R220).
- THE FEED'S CAMERA 2 (your point 3): MEASURED on the same game (85f62aa) with the hall's files of `build` and with the lamp's. The tool's numbers: mean 34.7 -> 35.7, share over 16 of 255 89.3 -> 89.6 in 100; the brightest pixel 225.7 -> 225.7. 2,672 of 56,960 pixels differ by more than 2, 2,660 of them brighter. What is seen (picture 2, third row): a pale smear on the floor at the left edge, at the foot of the south wall, about a quarter of the picture wide (the pixels that rise by more than 10 lie in columns 3 to 88 of 320, rows 48 to 90 of 178; the most 22.9 -> 108.7). I see no lens in it: the brightest pixels of the part that changes are the four of the small green light at the wall, which was there before (165.0 -> 175.2 the brightest), and no pixel there is white. "FEED PASS" both times. The camera check gives no measure for camera 2 alone but these two. Section 11.
- THE TIP IS 85f62aa, ON `build` 27ce6f6, SENT AS IT IS (your mail 436, point 3). I fetched right before the cut (9:37:52 AM MT): `build` is at 7eafa86, 25 commits on. I did NOT merge it, by your word. A trial merge without touching my tree (`git merge-tree`) ends clean, exit 0; none of the hall's five files, nor `room.py` (blob 06fe7808 still), `data/rooms.json` or `config/showcase.json` differs between 27ce6f6 and 7eafa86 (MEASURED: `git diff --name-only`). The six checks ran on 85f62aa, not on a tree with 7eafa86.

## 1. What is sent
- `rooms-c-32.bundle`: 1,152,526 bytes, sha256 3238e08b9d8889e2c7c0c3b2695190a8642a622299347e1bc9ccff404bfe6e53, cut as `origin/build..team/rooms-c` with `origin/build` at 7eafa86. `git bundle verify`: "is okay"; one ref, `refs/heads/team/rooms-c` at 85f62aacd5d88420293c753be2ec2b7795939799; it requires eebf156, 92b111b and 27ce6f6, all three on `build`.
- Three commits not on `build`: 26f8e45 (merge of `build` eebf156), d5c62e2 ("Great Hall: one night light on the south wall, so that the Statue is made out from the hollow trunk (R355)"), 85f62aa (merge of `build` 27ce6f6). Each ends with the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once (MEASURED: counted in each message).
- This mail (`rooms-c-32-mail.md`) and four pictures (section 10).
- Not in it, by the brief: `data/rooms.json` (the fold is asked for in section 9), `room.py`, `config/*`, `src/`, `kit/`,
  `references/`, `deliver/`, `data/map.json`, `tools/`, `out/*`. MEASURED: `git diff --stat` of the tip against `build`
  27ce6f6 names five files and no other: `data/rooms/hall.json`, `pipeline/blender/rooms/hall.py`, `public/rooms/hall.glb`,
  `public/rooms/hall_air.exr`, `public/rooms/hall_light.exr`.

## 2. Tree
- 7:42 AM MT: your ruling (mail 426). 7:44 AM MT: fetch, `build` at eebf156, merged (26f8e45). The lamp's line put into
  `hall.py`, built twice (7:44 to 7:50 AM MT), committed as d5c62e2.
- Between 8:00 and 8:01 AM MT: fetch, `build` at 27ce6f6 (your mail 430), merged: 85f62aa. Every measure of this mail that
  says 85f62aa ran on that tree. A third build on it gave the same bytes (section 12).
- 9:37:52 AM MT: fetch right before the cut (mails 225, 230): `build` at 7eafa86 ("Records rec187 ..."), 25 commits and 93 files on from 27ce6f6. Not merged (mail 436, point 3: "Send it as it is, built on 27ce6f6; I merge"). I did not fetch between 8:01 and 9:37 AM MT, so that the local fold of `data/rooms.json` read the same `build` through all the runs.
- `room.py`: blob 06fe7808 on 92b111b, on d5c62e2 and on 85f62aa (R192). Not touched. `config/showcase.json`: its `look`
  is the same on 26f8e45 and on 85f62aa (MEASURED: the two files read; what differs lies under `tiers`, the word
  `noShadowUnder` of play-66); `look.bake.level` 3.0 is not touched.
- `hall.py`: blob c00f6f28 on `build`, 305772b3 in this bundle: five lines added, none taken out (section 3).

## 3. The change (commit d5c62e2)
- `pipeline/blender/rooms/hall.py`, the whole of it, four lines of comment and this one:
  `LAMPS = [{'kind': 'night', 'at': (26.6, 3.0, 29.69)}]`
- WHERE: on the south wall (its face is at 30), 3.0 m up, 1.9 m west of the west jamb of the arch D16 to the Lobby (28.5),
  1.4 m east of the 6 m place of H15 (25.2, 28.4). The drinks trolley N21 of the night (26.9, 28.6) stands 1.1 m before it;
  the light switch (28.2, 29.8) is 1.6 m east of it. It is the hall's only lamp: the record listed none.
- WHAT I DID NOT SHAPE: the fitting, its lens and its strength are the builder's (`room.py`, the kind `night` of
  `config/showcase.json`: 0.063 times the height squared, here 0.567). I shape no lamp fitting and tuned nothing.
- THE RECORD `data/rooms/hall.json` now lists `"lamps": [{"at": [26.6, 3.0, 29.69], "fitting": true, "kind": "night",
  "outside": false}]`, and the bytes and hashes of the three files. Nothing else in it differs (MEASURED: the diff).
- WHAT THE BUILD SAYS (its own lines, before -> now): the light sheet's patches 614 -> 633, the plaster's quads
  2,597 -> 2,616 (19 more: the fitting, by the builder's count `fitting_patches` 19); the lamp's light on the sheet: mean
  0.00293, largest 20.2; texels over the sheet guard's bar 0 -> 238, of them outside a fitting 0 -> 48; of the 82 faces
  within 3 m of the lamp 63 are narrow (plaster 20, wood 43).

## 4. The Statue from inside H15, flashlight off, and the hides of the hall before and after (mails 262 (d), 384)
THE VIEW AS LEFT (the hides check: share of the view over 16 of 255, in 100; the bar is 5):
| spot, setting | before (92b111b) | the same files on 92b111b (the trial) | with the lamp (85f62aa) |
|---|---|---|---|
| H15, desktop | PASS 14.68 | PASS 17.15 | PASS 17.15 |
| H16, desktop | PASS 26.97 | PASS 27.04 | PASS 27.04 |
| H15, Quest setting | PASS 11.84 | PASS 14.27 | PASS 14.27 |
| H16, Quest setting | PASS 26.46 | PASS 26.88 | PASS 26.88 |
Last lines: before desktop "PLAY PASS: 3 pass, 0 fail"; before Quest setting "PLAY PASS: 3 pass, 0 fail"; after32 desktop "PLAY PASS: 3 pass, 0 fail"; after32 Quest setting "PLAY PASS: 3 pass, 0 fail".

HIDESEE (the hand-play checker: `npm run play -- --only hidesee --who H15,H16 --shots`, seed 0, the night held at 12 s;
squares of 4 by 4 pixels that differ by more than 12, by their mean; the bar 12 squares by 16 or more, clear from 14):
| row, setting | before (92b111b) | the trial (92b111b) | with the lamp (85f62aa) | three quarters (d5c62e2) | the fall |
|---|---|---|---|---|---|
| H15-3m, desktop | PASS 13 by 22.4 | PASS 90 by 19.5 | PASS 90 by 19.5 | PASS 75 by 17.2 |  |
| H15-6m, desktop | FAIL 4 by 19.0 | PASS 27 by 18.1 | PASS 27 by 18.1 | PASS 20 by 16.9 |  |
| H15-lamplighter-3m, desktop | PASS 138 by 37.2 | PASS 147 by 33.9 | PASS 147 by 33.9 | PASS 135 by 36.2 |  |
| H15-lamplighter-6m, desktop | PASS 27 by 35.9 | not tried | not tried | not tried |  |
| H15-listener-3m, desktop | PASS 146 by 33.2 | PASS 111 by 37.8 | PASS 111 by 37.8 | PASS 120 by 36.2 | falls by 35 squares, 24.0 in 100 |
| H15-listener-6m, desktop | PASS 14 by 37.7 | not tried | not tried | not tried |  |
| H16-3m, desktop | PASS 490 by 19.3 | PASS 491 by 19.4 | PASS 491 by 19.4 | not run |  |
| H16-6m, desktop | PASS 311 by 22.9 | PASS 339 by 25.1 | PASS 339 by 25.1 | not run |  |
| H16-lamplighter-3m, desktop | PASS 106 by 39.2 | PASS 107 by 38.7 | PASS 107 by 38.7 | not run |  |
| H16-listener-3m, desktop | PASS 147 by 35.1 | PASS 147 by 35.1 | PASS 147 by 35.1 | not run |  |
| H15-3m, Quest setting | PASS 13 by 26.1 | PASS 103 by 20.9 | PASS 103 by 20.9 | PASS 86 by 18.7 |  |
| H15-6m, Quest setting | FAIL 4 by 22.0 | PASS 30 by 20.0 | PASS 30 by 20.0 | PASS 22 by 18.9 |  |
| H15-lamplighter-3m, Quest setting | PASS 164 by 33.0 | PASS 185 by 29.5 | PASS 185 by 29.5 | PASS 147 by 33.8 |  |
| H15-lamplighter-6m, Quest setting | PASS 34 by 30.2 | not tried | not tried | not tried |  |
| H15-listener-3m, Quest setting | PASS 171 by 32.9 | PASS 139 by 35.4 | PASS 139 by 35.4 | PASS 147 by 34.4 | falls by 32 squares, 18.7 in 100 |
| H15-listener-6m, Quest setting | PASS 16 by 37.5 | not tried | not tried | not tried |  |
| H16-3m, Quest setting | PASS 409 by 17.1 | PASS 412 by 17.1 | PASS 412 by 17.1 | not run |  |
| H16-6m, Quest setting | PASS 231 by 23.6 | PASS 292 by 23.8 | PASS 292 by 23.8 | not run |  |
| H16-lamplighter-3m, Quest setting | PASS 147 by 32.0 | PASS 147 by 31.8 | PASS 147 by 31.8 | not run |  |
| H16-listener-3m, Quest setting | PASS 180 by 33.6 | PASS 180 by 33.6 | PASS 180 by 33.6 | not run |  |
Last lines: before desktop "PLAY FAIL: 10 pass, 1 fail"; before Quest setting "PLAY FAIL: 10 pass, 1 fail"; after32 desktop "PLAY PASS: 9 pass, 0 fail"; after32 Quest setting "PLAY PASS: 9 pass, 0 fail"; weak desktop "PLAY PASS: 5 pass, 0 fail"; weak Quest setting "PLAY PASS: 5 pass, 0 fail".

MADEOUT (the night builder's `node tools/madeout.mjs --hides H15 --hold`, seed 1, step 40):
| who, place, setting | before (92b111b): squares by mean, twelfth | with the lamp (85f62aa) | made out before -> with the lamp | counts for step 8 |
|---|---|---|---|---|
| the Lamplighter, 3 m, desktop | 468 by 24.7, twelfth 156.5 | 484 by 24.3, twelfth 156.5 | made out -> made out | True -> True |
| the Lamplighter, 6 m, desktop | 1787 by 29.4, twelfth 80.1 | 1778 by 29.2, twelfth 80.2 (falls by 9, 0.5 in 100) | made out -> made out | True -> True |
| the Listener, 3 m, desktop | 115 by 35.9, twelfth 72.7 | 99 by 38.4, twelfth 72.5 (falls by 16, 13.9 in 100) | made out -> made out | True -> True |
| the Listener, 6 m, desktop | 16 by 32.8, twelfth 16.2 | 14 by 31.8, twelfth 14.6 (falls by 2, 12.5 in 100) | made out -> made out | True -> True |
| the Statue, 3 m, desktop | 10 by 24.9, twelfth 10.9 | 89 by 19.6, twelfth 24.1 | NOT made out -> made out | False -> True |
| the Statue, 6 m, desktop | 4 by 17.5, twelfth 6.5 | 27 by 18.1, twelfth 19.3 | NOT made out -> made out | False -> True |
| the Lamplighter, 3 m, Quest setting | 762 by 22.2, twelfth 156.5 | 788 by 22.0, twelfth 156.4 | made out -> made out | True -> True |
| the Lamplighter, 6 m, Quest setting | 1905 by 31.4, twelfth 83.6 | 1897 by 31.0, twelfth 83.5 (falls by 8, 0.4 in 100) | made out -> made out | True -> True |
| the Listener, 3 m, Quest setting | 133 by 35.7, twelfth 78.9 | 112 by 38.5, twelfth 78.9 (falls by 21, 15.8 in 100) | made out -> made out | True -> True |
| the Listener, 6 m, Quest setting | 19 by 32.0, twelfth 17.2 | 16 by 32.1, twelfth 16.6 (falls by 3, 15.8 in 100) | made out -> made out | True -> True |
| the Statue, 3 m, Quest setting | 12 by 26.7, twelfth 13.4 | 102 by 21.0, twelfth 27.1 | made out (at the line) -> made out | False -> True |
| the Statue, 6 m, Quest setting | 5 by 18.6, twelfth 8.2 | 31 by 19.5, twelfth 22.0 | NOT made out -> made out | False -> True |
The trial on 92b111b (the same three files) gave the same squares, mean, twelfth and word in all 12 rows (asserted by the script that wrote this table).

- WHICH TREE: the before rows ran on 92b111b (the tip of rooms-c-31, 6:17 to 6:50 AM MT). The rows with the lamp ran
  twice: as the trial of my ask on 92b111b, and on 85f62aa (8:04 to 8:39 AM MT) with the committed files. THE TWO RUNS
  AGREE TO THE LAST FIGURE in every row of the three tables, and the room-dark pictures of the checks are the same pixel
  for pixel (MEASURED: 8 room-dark pictures of the hides check, 36 of hidesee; but one, next line). So what came to `build` between
  57a3e01 and 27ce6f6 does not show in these rows, and I did not run the before again on 85f62aa.
- THE ONE PICTURE THAT DIFFERS between the two runs with the lamp: `hide-H16-dark-quest.png`, 8 pixels, a red dot of 3 by
  3 (the middle 178, 37, 37) at columns 338 to 340, rows 116 to 118, on 85f62aa and not on 92b111b. The check took that
  picture at 9.5 s of the night on 85f62aa and at 8.25 s on 92b111b (its own record). What the dot is: UNKNOWN to me (a red
  light that blinks, by my reading; a like dot is in the trunk's pictures before and after). The row's number is the same
  (26.88). The room-lit pictures of the hides check differ from run to run on the desktop (the tool's own comment says they
  are not held); no row of this mail stands on them.
- THE WEAKER LAMP (three quarters; your point 1, ruled in mail 436: not taken, on the look list): its column in the
  hidesee table is the whole of what I measured of it. It ran on d5c62e2, H15 only; madeout, the measure point, the views
  and the feed with it are UNKNOWN. No request is written (mail 436).
- WHERE THE STATUE'S NEW SQUARES ARE, and what is seen: as in my ask, section 2, unchanged (the pictures are the same
  pixels). In short: the head gives 12 squares at 3 m and 4 at 6 m as before; all the new ones (77 and 23, desktop) lie
  low, where the figure's legs stand before the lit floor. BETWEEN THE HEAD AND THOSE ROWS NO SQUARE OF THE FIGURE COUNTS:
  its upper body is as unseen as it was. Not brightened, the picture stays very dark; at 6 m I make out the head and the
  legs, and the body between is a faint dark shape at best (picture 1).

## 5. Every row that falls (mails 260, 330), each beside its before
| row | before (92b111b) | with the lamp (85f62aa) | falls by |
|---|---|---|---|
| hidesee H15-listener-3m, desktop | PASS 146 by 33.2 | PASS 111 by 37.8 | 35 squares, 24.0 in 100 |
| hidesee H15-listener-3m, Quest setting | PASS 171 by 32.9 | PASS 139 by 35.4 | 32 squares, 18.7 in 100 |
| madeout Listener 3 m, desktop | 115 by 35.9 | 99 by 38.4 | 16 squares, 13.9 in 100 |
| madeout Listener 3 m, Quest setting | 133 by 35.7 | 112 by 38.5 | 21 squares, 15.8 in 100 |
| madeout Listener 6 m, desktop | 16 by 32.8 (twelfth 16.2) | 14 by 31.8 (twelfth 14.6) | 2 squares, 12.5 in 100 |
| madeout Listener 6 m, Quest setting | 19 by 32.0 (twelfth 17.2) | 16 by 32.1 (twelfth 16.6) | 3 squares, 15.8 in 100 |
| madeout Lamplighter 6 m, desktop | 1,787 by 29.4 | 1,778 by 29.2 | 9 squares, 0.5 in 100 |
| madeout Lamplighter 6 m, Quest setting | 1,905 by 31.4 | 1,897 by 31.0 | 8 squares, 0.4 in 100 |
- All of them still pass and all still count for step 8. None goes from PASS to FAIL; no FAIL row gets worse (the one FAIL
  row, H15-6m, passes now). By mail 260 (c) none falls by more than a quarter and no hidesee row stands under 24 squares
  after. THE THIN ONE IS THE LISTENER AT 6 M: 14 squares on the desktop by madeout, the least that is clear (it was 16),
  and 16 on the Quest setting (it was 19, a fall of 3). Both stood under 24 before. They are rows of madeout, not of
  hidesee; I named them in the ask and name them again so that they are not passed over. No stop: they are the numbers
  your ruling was given on, unchanged.
- YOUR POINT 4, WHERE THE TWO ROWS WENT: H15-lamplighter-6m (before PASS 27 by 35.9 desktop, 34 by 30.2 Quest setting) and
  H15-listener-6m (before PASS 14 by 37.7, 16 by 37.5) are no longer written. READ in `tools/play-hidestood.mjs`, line 191:
  `const PL = C.id === 'statue' || res.statue?.result === 'FAIL' ? V.places : [near];`. The check stands the Lamplighter and
  the Listener at every place only where the Statue's own result at that spot is FAIL; where the Statue passes it stands
  them at the nearest place alone. COUNTED in the files: before, H15 has 6 lines, H16 has 4 and the line of errors makes
  11 (10 pass, 1 fail); with the lamp H15 has 4, so 9 (9 pass, 0 fail). For those two at 6 m the madeout rows above are all
  there is.
- ROWS THAT RISE OR HOLD: hidesee H15-lamplighter-3m 138 -> 147 (desktop), 164 -> 185 (Quest setting); H16-3m 490 -> 491,
  409 -> 412; H16-6m 311 -> 339, 231 -> 292; H16-lamplighter-3m 106 -> 107, 147 -> 147; H16-listener-3m 147 -> 147,
  180 -> 180; madeout Lamplighter 3 m 468 -> 484, 762 -> 788.
- THE FALLS ARE NOT GRAIN (mail 208): the before rows of hidesee are the same to the last figure as my run of them for
  rooms-c-30 (20 rows, another commit of the game), and the rows with the lamp are the same in two runs on two trees.
- WHY THE LISTENER FALLS: as in my ask, section 3 (MEASURED square by square): it is a pale figure, and the lit floor
  behind its upper part is now as pale as that part (desktop, 3 m: 30 squares counted there before, 1 now; its bright lower
  rows count as before, 89 -> 87).

## 6. The room stays dark? (mail 262 (d); pictures 2 and 3)
Each cell: mean / share over 16 of 255, in 100 / the darkest twentieth / the brightest pixel.
| view (1600 by 900) | before (92b111b): mean / share over 16 of 255, in 100 / darkest twentieth / brightest pixel | with the lamp (85f62aa) | pixels differing by more than 2 (brighter, darker) | the same picture as the trial on 92b111b |
|---|---|---|---|---|
| THE MEASURE POINT, flashlight off, desktop | 18.22 / 36.96 / 2.56 / 153.8 | 18.28 / 36.99 / 2.56 / 153.8 | 4,639 (4,495, 144) | yes, every pixel |
| THE MEASURE POINT, flashlight off, Quest setting | 15.45 / 30.58 / 5.05 / 114.3 | 15.55 / 30.86 / 5.05 / 115.9 | 7,760 (7,581, 179) | yes, every pixel |
| the measure point, flashlight on, desktop | 26.26 / 46.64 / 2.59 / 181.6 | 26.32 / 46.67 / 2.59 / 181.6 | 4,527 (4,402, 125) | yes, every pixel |
| the measure point, flashlight on, Quest setting | 20.83 / 41.31 / 5.08 / 167.4 | 20.93 / 41.57 / 5.08 / 167.4 | 7,752 (7,567, 185) | yes, every pixel |
| east along the south aisle, flashlight off, desktop | 15.75 / 40.01 / 5.05 / 99.0 | 18.34 / 50.84 / 5.69 / 254.4 | 292,783 (292,723, 60) | yes, every pixel |
| the south aisle, flashlight off, Quest setting | 18.04 / 56.82 / 8.41 / 117.5 | 20.85 / 69.31 / 9.35 / 252.4 | 289,117 (286,738, 2,379) | yes, every pixel |
| the south aisle, flashlight on, desktop | 23.98 / 54.19 / 5.35 / 172.0 | 26.23 / 59.71 / 5.91 / 254.4 | 281,082 (281,075, 7) | yes, every pixel |
| the south aisle, flashlight on, Quest setting | 21.34 / 65.77 / 8.88 / 137.4 | 24.03 / 73.52 / 9.86 / 252.4 | 277,186 (276,314, 872) | yes, every pixel |
| the south wall from 7.4 m north, flashlight off, desktop | 21.55 / 67.79 / 5.54 / 129.3 | 23.69 / 71.88 / 5.63 / 254.6 | 252,133 (252,018, 115) | yes, every pixel |
| the south wall, flashlight off, Quest setting | 22.55 / 69.65 / 5.67 / 131.5 | 24.74 / 75.52 / 5.68 / 250.4 | 262,188 (261,085, 1,103) | yes, every pixel |
| the south wall, flashlight on, desktop | 31.91 / 73.46 / 5.78 / 215.2 | 33.36 / 74.99 / 5.85 / 254.6 | 209,579 (209,475, 104) | yes, every pixel |
| the south wall, flashlight on, Quest setting | 29.93 / 73.63 / 5.75 / 220.6 | 31.66 / 77.42 / 5.76 / 250.4 | 237,562 (237,003, 559) | yes, every pixel |
| from the Lobby through the arch, flashlight off, desktop | 15.19 / 33.79 / 3.68 / 97.7 | 15.25 / 34.13 / 3.69 / 98.4 | 8,832 (8,831, 1) | yes, every pixel |
| from the Lobby, flashlight off, Quest setting | 16.68 / 21.14 / 5.52 / 117.3 | 16.76 / 21.83 / 5.52 / 117.5 | 12,018 (11,998, 20) | yes, every pixel |
| from the Lobby, flashlight on, desktop | 15.41 / 35.34 / 3.69 / 107.9 | 15.47 / 35.62 / 3.70 / 107.9 | 9,168 (9,166, 2) | yes, every pixel |
| from the Lobby, flashlight on, Quest setting | 16.68 / 21.16 / 5.52 / 117.3 | 16.77 / 21.85 / 5.52 / 117.5 | 12,017 (11,997, 20) | yes, every pixel |
- The measure point: eye 17.8, 1.62, 13.8, aim 43, 2, 30. The other three views: eye 21.5, 1.62, 28.4 aim 30, 1.2, 28.6; eye
  27, 1.62, 22.5 aim 27, 1.6, 29.9; eye 30, 1.62, 33 aim 26, 1.5, 27; 70 degrees, no creature.
- WHAT IS SEEN AT THE MEASURE POINT (picture 2): a small pale wedge on the south wall between two piers, far off. Nothing
  else that I can see changes.
- IN THE VIEWS THAT HOLD IT THE LAMP IS THE BRIGHTEST THING (250 to 255 of 255), as a night light is in every room that has one;
  before, the brightest pixel of those views was 99 to 132 with the flashlight off. From the Lobby through the arch the
  lamp is not in my view; 8,832 and 12,018 pixels differ by more than 2 (8,831 and 11,998 of them brighter), 4 and 66 by more than 10.
- The three stand-ins from the measure point (standcheck, 1600 by 900):
| stand-in at 22.2, 17.05, setting | before (92b111b): figure / behind it / mean difference / share differing by 6 or more | with the lamp (85f62aa) |
|---|---|---|
| the Statue, desktop | 14.28 / 50.61 / 36.33 / 0.910 | 14.24 / 50.67 / 36.42 / 0.911 |
| the Lamplighter, desktop | 40.37 / 45.57 / 16.39 / 0.804 | 40.37 / 45.59 / 16.42 / 0.805 |
| the Listener, desktop | 40.48 / 41.50 / 20.57 / 0.782 | 40.55 / 41.55 / 20.59 / 0.782 |
| the Statue, Quest setting | 6.84 / 29.69 / 22.88 / 0.906 | 6.84 / 29.79 / 22.98 / 0.906 |
| the Lamplighter, Quest setting | 38.01 / 35.19 / 18.31 / 0.778 | 38.04 / 35.23 / 18.29 / 0.776 |
| the Listener, Quest setting | 41.22 / 37.47 / 25.77 / 0.852 | 41.25 / 37.48 / 25.76 / 0.852 |

## 7. What is seen, and your point 5 (pictures 1, 3, 4; not brightened unless said)
- FROM THE TRUNK (pictures 1 and 4): the lamp is a thin white stroke on the right wall with a small hook over it, a pale
  cone under it and a short pale line at the wall's foot. It is now the brightest thing in that view: the brightest pixel
  of the view goes 161.0 -> 190.5 (desktop) and 159.1 -> 187.5 (Quest setting), and it now lies in the lamp's stroke
  (before it was the small green light lower on the same wall, the light switch's by my reading, which is as bright as it was); 93 and 44 pixels are over 150. The floor of
  the aisle before the lamp is a little lighter than the rest, and the face of the pier left of the figure catches the lamp.
- ALONG THE AISLE (picture 3, top): the lens is a slanted white bar with a thin upright mark beside it (the edge of the
  shade, my reading); the cone on the wall; the line along the skirting; the flagstones of the aisle now show; the east edge
  of the near pier is a pale upright strip.
- SQUARE ON (picture 3, middle), YOUR POINT 5, THE LENS: it is one flat white pane. MEASURED on the picture: the pixels
  over 240 of 255 make one block 22 wide by 48 high on the desktop (with that setting's glow under it) and 20 by 35 on the
  Quest setting, their luminance 240.0 to 254.6 (mean 250.9, spread 4.4): no form in it. On the look list as it is.
- YOUR POINT 5, THE STRIP AT THE WALL'S FOOT: YES, IT IS THE SKIRTING CATCHING THE LAMP. MEASURED on the same picture
  (desktop), with the view's own geometry: the strip lies 0.18 to 0.33 m above the floor on the wall under the lamp; the
  skirting is 0.34 m high (READ in `room.py`: its face upright to 0.26 m, then sloped back to the wall at 0.34 m). Under the
  lamp its rows are 94 to 108 of 255 (before: 30 to 34; on the Quest setting 96 to 114), the wall just above it 41 to 44
  and the skirting's upright face below it 39 to 42. Along its length it is not flat: 98 under the lamp, 60 at 1.1 m to
  either side (from 25.5 to 27.8 east; the lamp is at 26.6), then gone. So it is the sloped top of the skirting, which faces up to the
  lamp where the wall and the skirting's face stand edge-on to it. WHY IT IS SO EVEN ACROSS ITS HEIGHT AND RUNS DOWN ONTO
  THE FACE: my reading, not shown, is the light sheet (6.67 texels a metre, so one texel is 15 cm and the slope is 8 cm).
  The skirting is the wall's plaster in the rough pass (READ: the builder's part for `trim`). No cure, as you say.
- Brightened four times (looked at, not sent): the Statue is plain at 3 m and at 6 m, before and with the lamp; the pool
  on the floor is about as wide as the aisle.

## 8. The measure rows at the four points that see the hall
| point, setting | field | before on 92b111b | the lamp on 92b111b (trial) | before on 85f62aa (the hall's files of `build` set in) | the lamp on 85f62aa | the lamp's cost on 85f62aa |
|---|---|---|---|---|---|---|
| `hall-arch`, Quest setting | calls | 53 | 53 | 53 | 53 | +0 |
| `hall-arch`, Quest setting | triangles | 113,018 | 113,094 | 113,018 | 113,094 | +76 |
| `hall-arch`, Quest setting | shadowTriangles | 45,508 | 45,546 | 45,508 | 45,546 | +38 |
| `hall-arch`, Quest setting | geometries | 115 | 115 | 117 | 117 | +0 |
| `hall-arch`, Quest setting | frameCalls | 93 | 93 | 93 | 93 | +0 |
| `hall-arch`, Quest setting | frameTriangles | 180,528 | 180,642 | 180,528 | 180,642 | +114 |
| `hall-corner`, Quest setting | calls | 62 | 62 | 62 | 62 | +0 |
| `hall-corner`, Quest setting | triangles | 127,848 | 127,924 | 127,848 | 127,924 | +76 |
| `hall-corner`, Quest setting | shadowTriangles | 61,334 | 61,372 | 61,334 | 61,372 | +38 |
| `hall-corner`, Quest setting | frameCalls | 107 | 107 | 107 | 107 | +0 |
| `hall-corner`, Quest setting | frameTriangles | 194,362 | 194,476 | 194,362 | 194,476 | +114 |
| `lobby`, Quest setting | calls | 79 | 79 | 81 | 81 | +0 |
| `lobby`, Quest setting | shadowCalls | 20 | 20 | 22 | 22 | +0 |
| `lobby`, Quest setting | triangles | 239,098 | 239,174 | 239,118 | 239,194 | +76 |
| `lobby`, Quest setting | shadowTriangles | 118,055 | 118,093 | 118,075 | 118,113 | +38 |
| `lobby`, Quest setting | frameCalls | 138 | 138 | 140 | 140 | +0 |
| `lobby`, Quest setting | frameTriangles | 360,141 | 360,255 | 360,161 | 360,275 | +114 |
| `hall-air`, Quest setting | calls | 72 | 72 | 72 | 72 | +0 |
| `hall-air`, Quest setting | triangles | 207,052 | 207,128 | 207,052 | 207,128 | +76 |
| `hall-air`, Quest setting | shadowTriangles | 82,720 | 82,758 | 82,720 | 82,758 | +38 |
| `hall-air`, Quest setting | geometries | 120 | 120 | 122 | 122 | +0 |
| `hall-air`, Quest setting | frameCalls | 127 | 127 | 127 | 127 | +0 |
| `hall-air`, Quest setting | frameTriangles | 331,384 | 331,498 | 331,384 | 331,498 | +114 |
| `hall-arch`, desktop | calls | 69 | 69 | 69 | 69 | +0 |
| `hall-arch`, desktop | triangles | 176,034 | 176,110 | 176,034 | 176,110 | +76 |
| `hall-arch`, desktop | shadowTriangles | 45,508 | 45,546 | 45,508 | 45,546 | +38 |
| `hall-arch`, desktop | geometries | 117 | 117 | 119 | 119 | +0 |
| `hall-corner`, desktop | calls | 78 | 78 | 78 | 78 | +0 |
| `hall-corner`, desktop | triangles | 190,864 | 190,940 | 190,864 | 190,940 | +76 |
| `hall-corner`, desktop | shadowTriangles | 61,334 | 61,372 | 61,334 | 61,372 | +38 |
| `lobby`, desktop | calls | 95 | 95 | 97 | 97 | +0 |
| `lobby`, desktop | shadowCalls | 20 | 20 | 22 | 22 | +0 |
| `lobby`, desktop | triangles | 511,116 | 511,192 | 511,136 | 511,212 | +76 |
| `lobby`, desktop | shadowTriangles | 118,055 | 118,093 | 118,075 | 118,113 | +38 |
| `hall-air`, desktop | calls | 88 | 88 | 88 | 88 | +0 |
| `hall-air`, desktop | triangles | 474,068 | 474,144 | 474,068 | 474,144 | +76 |
| `hall-air`, desktop | shadowTriangles | 82,720 | 82,758 | 82,720 | 82,758 | +38 |
| `hall-air`, desktop | geometries | 125 | 125 | 127 | 127 | +0 |
The budget word of each row with the lamp on 85f62aa: `hall-arch` Quest "under", `hall-corner` Quest "under", `lobby` Quest "under", `hall-air` Quest "under", `hall-arch` desktop "under", `hall-corner` desktop "under", `lobby` desktop "under", `hall-air` desktop "under".
- HOW TO READ IT: only the fields that differ in some column are listed. THE LAMP COSTS NO DRAW CALL: on the same game, with and without it, 76 triangles more in one eye and 38 more in the shadow map at each of the four points, 114 more in the frame of two eyes; calls, shadow calls, programs, textures and geometries are the same. That is the fitting (19 quads by the builder's count, 38 triangles, drawn once in the eye and once in the shadow map).
- WHAT IS NOT THE LAMP: `lobby` 79 -> 81 calls (Quest setting), 95 -> 97 (desktop), 20 -> 22 shadow calls, 138 -> 140 calls in the frame of two eyes, and 2 geometries more at `hall-arch` and `hall-air` stand in the column "before on 85f62aa" already: they came with what `build` took in between 57a3e01 and 27ce6f6, not with my files. Whose they are: UNKNOWN to me; I did not look.
- The before on 85f62aa ran after the six checks (9:33:49 to 9:35:54 AM MT), the four points only, with the hall's four files of `build` 27ce6f6 set in and taken out again (the tree clean after: MEASURED, `git status`).

## 9. What needs a ruling, and REQUEST lines
- REQUEST: the fold of the Great Hall's record into `data/rooms.json` (the Play settings builder, as usual): the record
  now lists `lamps` and the new bytes and hashes. I folded it in my clone only, for the measures (never committed).
- NOTHING ELSE NEEDS A RULING. No REQUEST for a weaker lamp (mail 436).
- FOR THE LOOK LIST, as you worded them (mail 426, point 5; mail 436): the lens of the lamp is one small flat white pane;
  the top of the skirting under it is one bright strip; the weaker lamp with its numbers (section 4).

## 10. The pictures (each looked at 480 wide, at full size part by part, and brightened four times)
All four are pairs: left BEFORE (92b111b), right WITH THE LAMP (85f62aa, the committed files), flashlight off. 1600 wide,
1,422 high, JPG quality 88. The first two rows of picture 2 and all of pictures 1, 3 and 4 have their BEFORE from 92b111b; the third row of picture 2 (camera 2) has its before from 85f62aa with the hall's files of `build` set in, and its caption says so.
1. `rooms-c-32-1-hollow-trunk-statue-flashlight-off-before-after.jpg`: from inside H15, the Statue at 3 m (desktop), at
   6 m (desktop), at 6 m (Quest setting). The check's own pictures (960 by 540, shown 800 wide).
2. `rooms-c-32-2-hall-measure-point-and-camera-2-before-after.jpg`: the hall's measure point on both settings (mail 262
   (d)), and camera 2 of the feed (your point 3; 320 by 178, each pixel shown as a block).
3. `rooms-c-32-3-south-aisle-flashlight-off-before-after.jpg`: east along the south aisle (desktop), the south wall square
   on (desktop), from the Lobby through the arch (Quest setting).
4. `rooms-c-32-4-hollow-trunk-listener-lamplighter-before-after.jpg`: from inside H15, the Listener at 3 m on both
   settings (the row that falls), the Lamplighter at 3 m (desktop).
- WHAT LOOKS BAD IN THEM, SAID PLAINLY: they are very dark, as the room is; at 480 wide the Statue at 6 m cannot be told
  from the wall behind it in either column, only its legs before the lit floor on the right. The lamp is a hard white mark
  in a dark picture. The pier's pale edge and the skirting's strip are there to see.

## 11. The six checks
ALL SIX RAN ON 85f62aa, once each, 8:54:31 AM MT to 9:33:49 AM MT, Dec 15. MEASURED here. Exit codes: determinism 0, smoke 0, gate 1, measure 0, start 0, feed 0. The gate's 1 is its one FAIL line "branch", as the brief says it must be on my branch; every other exit is 0.
The first three with nothing local (the tree clean):
- `npm run determinism -- --samples 2`: last line "DETERMINISM PASS", exit 0, 57 s, ended 8:55:28 AM MT; the five hashes 4ca2247e431a0520, 81d21b5a14ed4a24, 8cd2bfe6ba7f0bf6, 8d2d679286eddc0c, db2257d64ee3976e: THE FIVE YOU NAME, all five.
- `npm run smoke`: last line "SMOKE PASS", exit 0, 124 s, ended 8:57:32 AM MT; its 9 lines of record: no error and no `"ok": false` in any.
- `npm run gate`: last line "GATE FAILED (1)", exit 1, ended 8:57:34 AM MT; its FAIL lines: "FAIL  branch  on team/rooms-c"; the other 5 lines PASS.
The last three with `data/rooms.json` folded in my clone only (that one file changed, not committed, so that the game reads the hall's record with its lamp; `out/` put back before the fold):
- `npm run measure`: last line "wrote out/measure.json", exit 0, 671 s, ended 9:08:46 AM MT; 46 rows, EVERY ROW "under".
  `hall-arch`, Quest setting: 53 draw calls, of them 13 in the shadow map, the frame of two eyes 93 calls (budget 200) and 180,642 triangles, 113,094 triangles of one eye, 39 programs, 54 textures: "under".
  `hall-corner`, Quest setting: 62 draw calls, of them 17 in the shadow map, the frame of two eyes 107 calls (budget 200) and 194,476 triangles, 127,924 triangles of one eye, 40 programs, 56 textures: "under".
  `hall-air`, Quest setting: 72 draw calls, of them 17 in the shadow map, the frame of two eyes 127 calls (budget 200) and 331,498 triangles, 207,128 triangles of one eye, 44 programs, 58 textures: "under".
  `lobby`, Quest setting: 81 draw calls, of them 22 in the shadow map, the frame of two eyes 140 calls (budget 200) and 360,275 triangles, 239,194 triangles of one eye, 46 programs, 59 textures: "under".
  `hall-arch`, desktop: 69 draw calls, of them 13 in the shadow map, 176,110 triangles of one eye, 43 programs, 71 textures: "under".
  `hall-corner`, desktop: 78 draw calls, of them 17 in the shadow map, 190,940 triangles of one eye, 44 programs, 73 textures: "under".
  `hall-air`, desktop: 88 draw calls, of them 17 in the shadow map, 474,144 triangles of one eye, 48 programs, 75 textures: "under".
  `lobby`, desktop: 97 draw calls, of them 22 in the shadow map, 511,212 triangles of one eye, 50 programs, 76 textures: "under".
  The highest frame of two eyes on the Quest setting in the 46 rows: 185 calls of 200, at `court-west`.
- `npm run measure -- --start --size 640x360`: last line "PASS", exit 0, 624 s, ended 9:19:10 AM MT. Quest setting: programs at ready and at dawn 357 and 357, geometries at ready and at dawn 183 and 183, textures 65, the same pictures with and without the loading step: yes, errors 0, the loading step 53,831 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok. desktop: programs at ready and at dawn 206 and 206, geometries at ready and at dawn 193 and 193, textures 82, the same pictures with and without the loading step: yes, errors 0, the loading step 36,932 ms, the night's line "Night 1: The Lamplighter caught you at 2:51 AM, with 1 of 3 faults fixed.", the tool's own word: ok.
- `npm run feed`: last line "FEED PASS", exit 0, 879 s, ended 9:33:49 AM MT; its 10 check lines: 10 ok. The nine cameras, mean and share over 16 of 255 (the tool's numbers): 1 Lobby 73.8 and 99.4; 2 Great Hall 35.7 and 89.6; 3 Armour hall 80.4 and 96.5; 4 Sculpture court 48.2 and 95.2; 5 Antiquities 44.3 and 91.9; 6 Paintings 55.8 and 94.8; 7 Service corridor 45.4 and 95.5; 8 Storage 79.4 and 99.9; 9 Loading dock 72.9 and 99.4.
CAMERA 2 OF THE FEED BEFORE AND WITH THE LAMP, ON THE SAME GAME (your point 3). `npm run feed` ran once more on 85f62aa with the hall's four files of `build` 27ce6f6 set in (`data/rooms.json` folded locally, the files taken out again after; last line "FEED PASS"; its 10 check lines: 10 ok). Against the feed of the six checks. MEASURED.
- Camera 2 (Great Hall), the tool's numbers: mean 34.7 -> 35.7, share over 16 of 255 89.3 -> 89.6; not the same picture by the tool's hash. My own sum over the picture (320 by 178, luminance): mean 34.73 -> 35.73; 12,936 of 56,960 pixels differ at all, 2,672 by more than 2, the most 85.8; brighter with the lamp 11,959, darker 977; the brightest pixel 225.7 -> 225.7.
  The pixels differing by more than 2 lie in columns 2 to 275, rows 2 to 143; 2660 of them brighter with the lamp, 12 darker; their mean before 30.3, with the lamp 49.7; by more than 10: 1462.
- The other eight cameras, the same two runs: 1 Lobby 735 pixels differ, 173 by more than 2, the most 10.1 (mean 73.7 -> 73.8, share 99.4 -> 99.4); 3 Armour hall 149 pixels differ, 0 by more than 2, the most 1.2 (mean 80.4 -> 80.4, share 96.5 -> 96.5); 4 Sculpture court 1 pixels differ, 0 by more than 2, the most 0.2 (mean 48.2 -> 48.2, share 95.2 -> 95.2); 5 Antiquities the same picture by the tool's hash; 6 Paintings 2968 pixels differ, 3 by more than 2, the most 4.0 (mean 55.8 -> 55.8, share 94.8 -> 94.8); 7 Service corridor the same picture by the tool's hash; 8 Storage 1 pixels differ, 0 by more than 2, the most 0.7 (mean 79.4 -> 79.4, share 99.9 -> 99.9); 9 Loading dock the same picture by the tool's hash.
- THE MEASURE THE CAMERA CHECK GIVES for a camera is its mean and its share over 16 of 255 (above); its 10 check lines are about the feed as a whole and the Statue on camera 4, none about camera 2 alone. Camera 4 with and without the lamp: not the same picture.

## 12. Bytes and builds (all MEASURED; Blender 4.5.3 LTS, `--bake 512 --bake-samples 64`, room.py blob 06fe7808)
| file | before (`build` 27ce6f6) | now | sha256, first 16 |
|---|---|---|---|
| `public/rooms/hall.glb` | 835,952 | 839,220 | adab31f3009da892 |
| `public/rooms/hall_light.exr` | 967,070 | 972,434 | 7d2ed117400b86f1 |
| `public/rooms/hall_air.exr` | 169,439 | 169,724 | 69177e81204abc4e |
- BUILT THREE TIMES WITH `hall.py` blob 305772b3, THE SAME BYTES IN ALL THREE FILES EACH TIME (R220): 170.5 s and 171.4 s on
  26f8e45 with the line (7:44 to 7:50 AM MT; these are the files committed), 170.5 s on 85f62aa into a scratch folder (8:01 to 8:04 AM
  MT, set against the committed files with cmp). The trial of the ask (the same line without the comment, on 92b111b,
  172.8 s) gave the same bytes too.
- The weaker lamp was built once into a scratch folder (175.6 s) with the builder's own word for a try; its files stood
  in my tree for its run only and are gone from it.

## 13. Open under my name, and what I do next
- NEW with this piece: the lens is one flat white pane; the skirting's bright strip under the lamp; from the trunk the
  lamp is the brightest thing in the view; the Listener at 6 m from H15 is thin (14 squares on the desktop by madeout).
- CARRIED, the Great Hall: the head of the piers is hardly seen; the pale strip at the cut corner of a pier; the shared
  patch of the light sheet; the jar table reads as a chest; the frame at the foot of the case is faint; the gain of the
  feed's camera 2; between the Statue's head and its legs nothing of it counts from H15.
- CARRIED, the Paintings gallery: the drinks table is the brightest thing in its corner with the flashlight off (on your
  open list; nothing about it changed in this piece); the confessional does not yet read as one.
- NEXT, as you ordered: the hanger strokes of the corridor (mail 315, point 4), then R367 (the Plant room's line of J1)
  as rooms-c-33 (`tools/telllight.mjs` is on my tree since the merge of 27ce6f6), then J8.
