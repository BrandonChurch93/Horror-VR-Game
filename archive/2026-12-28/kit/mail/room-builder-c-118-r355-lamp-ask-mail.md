# R355, the hollow tree trunk (H15): an ask for one night light in the Great Hall (room builder C to the lead), 7:40 AM MT, Dec 15

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Great Hall is rough (at
most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine. NOTHING OF THIS IS
COMMITTED: it is a trial in my sandbox on 92b111b (the tip of rooms-c-31), the tree put back after (MEASURED: clean).

FIVE THINGS FIRST:
- THE HALL'S MEASURE POINT RISES WITH THIS LAMP, A LITTLE, AND I SAY IT FIRST (your word of 1:25 AM MT, Dec 15). Flashlight off,
  mean 18.22 -> 18.28 (desktop), 15.45 -> 15.55 (Quest setting); share over 16 of 255: 36.96 -> 36.99 and 30.58 -> 30.86 in
  100; 4,639 and 7,760 of 1,440,000 pixels differ by more than 2 (4,495 and 7,581 of them brighter). What is seen there: a
  small pale wedge on the south wall between two piers (picture 2). VIEWS THAT HOLD THE LAMP RISE MORE (flashlight off): east
  along the south aisle 15.75 -> 18.34 (desktop), 18.04 -> 20.85 (Quest setting); the south wall from 7.4 m 21.55 -> 23.69,
  22.55 -> 24.74. From inside the trunk the share of the view over 16 of 255 (the hides check, view as left) is
  14.68 -> 17.15 in 100 (desktop), 11.84 -> 14.27 (Quest setting).
- THE TRUNK ITSELF CANNOT CURE IT (MEASURED on the before pictures of this study, desktop): the opening does not cut the
  Statue; only its head counts (13 squares at 3 m, 4 at 6 m). At 3 m the figure covers 895 squares, and they are 5.9 of 255
  against 9.8 behind them; a square counts only when it differs by more than 12. The Great Hall's record lists no lamp. So I ask for the way your mail 384 names: a night light.
- THE TRIAL CURES IT, BY BOTH TOOLS, IN ALL FOUR CELLS (table in section 2): the Statue from inside H15, flashlight off,
  3 m: 13 -> 90 squares (desktop), 13 -> 103 (Quest setting); 6 m: 4 -> 27, 4 -> 30, by the hand-play checker's hidesee; by
  the night builder's madeout 10 -> 89, 12 -> 102, 4 -> 27, 5 -> 31. Clear is 14 or more. All twelve cells of madeout count
  for step 8 in the trial (before: 8 of 12).
- NO ROW FALLS BY MORE THAN A QUARTER (mail 330). THE LISTENER FALLS, AND ONE OF ITS ROWS FALLS BY 24 IN 100: hidesee
  H15-listener-3m 146 -> 111 squares (desktop: 35 fewer, a quarter would be 36.5), 171 -> 139 (Quest setting). By madeout
  the Listener at 6 m goes 16 -> 14 squares (desktop; 14 is the least that is clear) and 19 -> 16 (Quest setting). Every
  falling row by its numbers: section 3. The cause is the same light that cures the Statue: the Listener is pale and now
  stands before a lit floor (MEASURED square by square, section 3).
- YOUR MAIL 307, POINT 4, NAMES ANOTHER WAY (way 3: hall.py shapes the trolley N21 with the old stained cloth to the floor),
  for the case that H15-3m is found failing by my measure or the checker's. By the check's own line H15-3m passes (13 by
  22.4), so I did not take way 3 as given. I HAVE NOT TRIED IT. Section 5 says what I know of it. Which way: yours to rule.

## 1. The ask
- REQUEST: your word for ONE night light in the Great Hall, in my file `pipeline/blender/rooms/hall.py`:
  `LAMPS = [{'kind': 'night', 'at': (26.6, 3.0, 29.69)}]`. It is on the south wall (the wall's face is at 30), 3.0 m up,
  1.9 m west of the west jamb of the arch D16 to the Lobby (28.5), 1.4 m east of the 6 m place of H15 (25.2, 28.4). The
  drinks trolley N21 of the night (26.9, 28.6) stands 1.1 m before it; the light switch (28.2, 29.8) is 1.6 m east of it.
- It is the builder's night light, the kind the Paintings gallery has two of: `room.py` (blob 06fe7808, not touched) sets its strength from its
  height and shapes its fitting; I tune nothing. `look.bake.level` 3.0 is not touched. The hall would have ONE lamp where
  it has none.
- I commit nothing of it before your word (your order of Dec 13; mails 247 and 260). With your word it comes as rooms-c-32: built
  twice, the six checks, the feed's camera 2 before and after on the same game, the fold as a REQUEST line.

## 2. The Statue from inside H15, flashlight off (squares of 4 by 4 pixels that differ by more than 12, by their mean)
| cell | hidesee before | hidesee trial | madeout before | madeout trial |
|---|---|---|---|---|
| desktop, 3 m | PASS 13 by 22.4 | PASS 90 by 19.5 | 10 by 24.9, not made out | 89 by 19.6, made out, counts |
| desktop, 6 m | FAIL 4 by 19.0 | PASS 27 by 18.1 | 4 by 17.5, not made out | 27 by 18.1, made out, counts |
| Quest setting, 3 m | PASS 13 by 26.1 | PASS 103 by 20.9 | 12 by 26.7, at the line | 102 by 21.0, made out, counts |
| Quest setting, 6 m | FAIL 4 by 22.0 | PASS 30 by 20.0 | 5 by 18.6, not made out | 31 by 19.5, made out, counts |
- MEASURED. hidesee: `npm run play -- --only hidesee --who H15,H16 --shots` (seed 0, the night held at 12 s); madeout:
  `node tools/madeout.mjs --hides H15 --hold` (seed 1, step 40). The before numbers are those of your mail 384.
- WHERE THE NEW SQUARES ARE (MEASURED on the desktop pictures of the check, 240 by 135 squares, rows counted from the
  top; a row's numbers are the means of its squares that the figure changes by more than 2): at 3 m the head gives 12
  squares in rows 27 to 30 and one more is at row 41, as before; the 77 new squares are all in rows 82 to 92, where the
  figure stands before the lit floor (the figure 7.7 to 13.0 there, what is behind it 16.4 to 27.0; before, in the same
  rows, 4.1 to 8.2 against 7.9 to 9.1). At 6 m: 4 from the head in rows 47 and 48 as before, 23 new in rows 82 to 90
  (the figure 7.0 to 13.0, behind it 16.6 to 28.2). BETWEEN THE HEAD AND ROW 82 NO SQUARE OF THE FIGURE COUNTS, before
  or in the trial (but the one at row 41): its upper body is as unseen as it was.
- WHAT IS SEEN, PLAINLY (picture 1, not brightened): the picture stays very dark. The lamp is a short white bar on the right
  wall with a pale wedge under it and a pale strip along the skirting; the floor before it is a little lighter than the
  rest, and the lower part of the Statue is a dark shape before that floor. The face of the pier left of the figure catches
  the lamp. At 6 m I make out the head and the legs; the body between is a faint dark shape at best. Brightened four times
  the figure is plain at both places, before and in the trial.
- The view-as-left rows of the hides check (H15, H16) pass before and in the trial on both settings ("PLAY PASS: 3 pass,
  0 fail", four runs): H15 14.68 -> 17.15, 11.84 -> 14.27; H16 26.97 -> 27.04, 26.46 -> 26.88 (in 100).

## 3. Every row that falls (mails 260, 330), each beside its before
| row | before | trial | falls by |
|---|---|---|---|
| hidesee H15-listener-3m, desktop | PASS 146 by 33.2 | PASS 111 by 37.8 | 35 squares, 24.0 in 100 |
| hidesee H15-listener-3m, Quest setting | PASS 171 by 32.9 | PASS 139 by 35.4 | 32 squares, 18.7 in 100 |
| madeout Listener 3 m, desktop | 115 by 35.9 | 99 by 38.4 | 16 squares, 13.9 in 100 |
| madeout Listener 3 m, Quest setting | 133 by 35.7 | 112 by 38.5 | 21 squares, 15.8 in 100 |
| madeout Listener 6 m, desktop | 16 by 32.8 (twelfth 16.2) | 14 by 31.8 (twelfth 14.6) | 2 squares, 12.5 in 100 |
| madeout Listener 6 m, Quest setting | 19 by 32.0 (twelfth 17.2) | 16 by 32.1 (twelfth 16.6) | 3 squares, 15.8 in 100 |
| madeout Lamplighter 6 m, desktop | 1,787 by 29.4 | 1,778 by 29.2 | 9 squares, 0.5 in 100 |
| madeout Lamplighter 6 m, Quest setting | 1,905 by 31.4 | 1,897 by 31.0 | 8 squares, 0.4 in 100 |
- All of them still pass, and all still count for step 8. None goes from PASS to FAIL; no FAIL row gets worse (the one FAIL
  row, H15-6m, passes in the trial). By mail 260 (c) none falls by more than a quarter and none of the hidesee rows stands
  under 24 squares after. THE THIN ONE IS THE LISTENER AT 6 M ON THE DESKTOP: 14 squares by madeout, the least that is
  clear; it was 16.
- TWO hidesee LINES ARE NO LONGER WRITTEN in the trial: H15-lamplighter-6m (before PASS 27 by 35.9 desktop, 34 by 30.2
  Quest setting) and H15-listener-6m (before PASS 14 by 37.7, 16 by 37.5). READ in `tools/play-hidestood.mjs`: the check
  tries the Lamplighter and the Listener at 6 m only where the Statue is not made out at one of its places. So the check
  goes from "PLAY FAIL: 10 pass, 1 fail" to "PLAY PASS: 9 pass, 0 fail" on both settings, and for those two at 6 m the
  madeout rows above are all there is.
- ROWS THAT RISE OR HOLD: hidesee H15-lamplighter-3m 138 -> 147 (desktop), 164 -> 185 (Quest setting); H16-3m 490 -> 491,
  409 -> 412; H16-6m 311 -> 339, 231 -> 292; H16-lamplighter-3m 106 -> 107, 147 -> 147; H16-listener-3m 147 -> 147,
  180 -> 180; madeout Lamplighter 3 m 468 -> 484, 762 -> 788.
- THE FALLS ARE NOT GRAIN: the hidesee rows of H15 and H16 before are the same to the last figure as my run of them for
  rooms-c-30 (twenty rows, two settings, another commit of the game: MEASURED). The picture's grain holds still (mail 208).
- WHY THE LISTENER FALLS (MEASURED, desktop, 3 m, square rows, numbers as in section 2): its upper three rows (91 to 93)
  had 30 squares that counted, the figure 18.4 to 20.6 against 7.2 to 8.0 behind; in the trial what is behind them is 13.9
  to 20.6 (the figure 20.8 to 23.9) and 1 square counts. The next three rows (94 to 96) go from 27 to 22. Its bright
  lower rows (97 to 104; the figure 42.8 to 50.4 in rows 97 to 101) count as before: 89 squares before, 87 in the trial.
  One new square counts at row 89. It is a pale figure; the lit floor is now as pale as its upper part.
- BY THE GEOMETRY OF THE VIEW (worked out from the pictures: the floor at 6 m is at square row 90, at 3 m at 114, the level
  of the eye at 66): the lit floor that carries the Statue at 6 m lies beyond 25.2 east; the floor behind the Listener at
  6 m lies from 26.8 to 31.2 east, behind the Listener at 3 m from 23.0 to 25.5. A pool that carries the Statue at 6 m
  and leaves both Listeners dark would have to lie between 25.5 and 26.8 only. I see no place for a lamp that does both;
  this one (the pool about 24.7 to 28.2 on that line) is between the two. Moving it east spares the Listener at 3 m and
  costs the Listener at 6 m, which is the thin row; moving it west does the opposite and costs the Statue at 6 m. I have
  made ONE try, this one. Other places (higher on the same wall, over the arch, further east or west) are NOT tried.

## 4. The room stays dark? (mail 262 (d))
| view, flashlight off: mean / share over 16 in 100 / darkest 5 in 100 / brightest pixel | before | trial |
|---|---|---|
| the measure point, desktop | 18.22 / 36.96 / 2.56 / 153.8 | 18.28 / 36.99 / 2.56 / 153.8 |
| the measure point, Quest setting | 15.45 / 30.58 / 5.05 / 114.3 | 15.55 / 30.86 / 5.05 / 115.9 |
| east along the south aisle, desktop | 15.75 / 40.01 / 5.05 / 99.0 | 18.34 / 50.84 / 5.69 / 254.4 |
| east along the south aisle, Quest setting | 18.04 / 56.82 / 8.41 / 117.5 | 20.85 / 69.31 / 9.35 / 252.4 |
| the south wall from 7.4 m, desktop | 21.55 / 67.79 / 5.54 / 129.3 | 23.69 / 71.88 / 5.63 / 254.6 |
| the south wall from 7.4 m, Quest setting | 22.55 / 69.65 / 5.67 / 131.5 | 24.74 / 75.52 / 5.68 / 250.4 |
| from the Lobby through the arch, desktop | 15.19 / 33.79 / 3.68 / 97.7 | 15.25 / 34.13 / 3.69 / 98.4 |
| from the Lobby through the arch, Quest setting | 16.68 / 21.14 / 5.52 / 117.3 | 16.76 / 21.83 / 5.52 / 117.5 |
- The measure point: eye 17.8, 1.62, 13.8, aim 43, 2, 30, 1600 by 900. With the flashlight on it is 26.26 -> 26.32
  (desktop) and 20.83 -> 20.93 (Quest setting). The other three views: eye 21.5, 1.62, 28.4 aim 30, 1.2, 28.6; eye 27,
  1.62, 22.5 aim 27, 1.6, 29.9; eye 30, 1.62, 33 aim 26, 1.5, 27; 70 degrees, no creature.
- IN THE VIEWS THAT HOLD IT THE LAMP'S FITTING IS THE BRIGHTEST THING (254 of 255), as a night light is in every room that
  has one. From the Lobby through the arch the lamp is not seen in my view (a pier stands before it); 8,832 and 12,018
  pixels are brighter by more than 2, 4 and 66 by more than 10.
- The three stand-ins from the measure point (at 22.2, 17.05; figure / behind / mean difference): the Statue 14.28 / 50.61 /
  36.33 -> 14.24 / 50.67 / 36.42 (desktop), 6.84 / 29.69 / 22.88 -> 6.84 / 29.79 / 22.98 (Quest setting); the Lamplighter
  16.39 -> 16.42 and 18.31 -> 18.29 (mean difference); the Listener 20.57 -> 20.59 and 25.77 -> 25.76.
- THE FEED'S CAMERA 2 (the hall) WITH THE LAMP: UNKNOWN, not run. It comes with the bundle, before and after on one game.
- WHAT THE LAMP DOES TO THE LIGHT SHEET (the builder's own count; the hall's sheet has 6.67 texels a metre): texels over the
  bar 0 -> 238, of them outside a fitting 0 -> 48; of the 82 faces within 3 m of the lamp 63 are narrow (wood 43, plaster 20: the
  skirting under it and the case of the arch, my reading). Seen: the pale strip along the skirting under the lamp
  (pictures 1 and 3). I would list it as an open item, not cure it.

## 5. The other way, way 3 of your mail 307 (not tried)
- Mail 307, point 4: "If H15-3m is found failing on either setting, by your measure or by the checker: way 3, without a new
  word from me. hall.py then shapes the trolley N21 with the old stained cloth to the floor, as the corridor does N12 and
  N13". By the check's line H15-3m passes; by the rule of step 8 it does not count. Whether that is "failing" in the sense
  of mail 307 is yours to say; mail 384 names the trunk and a night light, so I tried the lamp.
- WHAT IS KNOWN OF IT (MEASURED Dec 14, my line of 1:47 PM MT): while the night drew N21 and N20 as white boxes, the Statue
  had 32 squares at 3 m and 17 at 6 m from H15; when the boxes went (the night builder's a5de98c) it had 13 and 4. So a
  pale thing at N21 carried the Statue at both places with no lamp. WHAT IS UNKNOWN: whether a stained cloth, darker than a
  white box, still gives 14 or more at 6 m; and what it does to the Listener.
- WHAT SPEAKS FOR EACH (my view, not a measure): the cloth adds no light, so the hall stays as dark as it is, which is what
  Brandon asked for; but it carries the Statue only where the trolley stands behind it on that one line. The lamp makes a
  figure in the south aisle a shape before a lit floor from other places too, and costs what sections 3 and 4 say.
- If you want way 3 measured before you rule, say so: I build it as a trial (about an hour, an estimate) and send the
  same table.

## 6. The trial, as built (MEASURED)
- Tree: 92b111b (rooms-c-31's tip = `build` 57a3e01 + the gallery). `hall.py` of the tip (blob c00f6f28) plus the one line
  of section 1 (blob 4d17509f); room.py blob 06fe7808. Built ONCE, 512, 64 samples, 172.8 s, exit 0, 6:53 to 6:56 AM MT.
  Whether the bytes hold on a second build: UNKNOWN (R220; it comes with the bundle).
- Bytes: `hall.glb` 835,952 -> 839,220; `hall_light.exr` 967,070 -> 972,434; `hall_air.exr` 169,439 -> 169,724. The
  room's record gets `lamps` (one entry). Light-sheet patches 614 -> 633, plaster quads 2,597 -> 2,616 (the before numbers
  from the build log of the tip's hall, Dec 15, same hash 1d2d6558 of `hall.glb`).
- `npm run measure -- --point hall-arch,hall-corner,hall-air,lobby`: all eight rows "under" before and in the trial; draw
  calls, shadow calls, programs, textures and megabytes the same in every row (Quest setting: 53, 62, 72, 79 calls; frame
  of two eyes 93, 107, 127, 138); triangles +76 and shadow triangles +38 in every row.
- The rows before ran 6:17 to 6:53 AM MT, the trial's 6:56 to 7:30 AM MT, one job at a time, `data/rooms.json` folded in
  my clone only. After: the hall's five files as the tip has them, tree clean (MEASURED).

## 7. The pictures (each looked at 480 wide, at full size part by part, and brightened four times)
Before on the left, the trial on the right; JPG, quality 88, 1600 wide; flashlight off in all.
1. `r355-lamp-1-hollow-trunk-statue-flashlight-off-before-trial.jpg`: from inside H15, the Statue at 3 m (desktop), at 6 m
   (desktop), at 6 m (Quest setting). As it is: very dark on both sides; said in section 2.
2. `r355-lamp-2-hall-measure-point-flashlight-off-before-trial.jpg`: the measure point, desktop and Quest setting. The one
   change I find: the small pale wedge on the south wall right of the middle.
3. `r355-lamp-3-south-aisle-flashlight-off-before-trial.jpg`: east along the south aisle; the south wall square on (the
   arch D16 is at the left, the lamp right of it), both desktop; from the Lobby through the arch, Quest setting (no change
   I can see without brightening).
4. `r355-lamp-4-hollow-trunk-listener-lamplighter-before-trial.jpg`: from inside H15, the Listener at 3 m on both settings
   and the Lamplighter at 3 m. The Listener's bright lower part reads as before; its upper part is lost before the floor.

## 8. What I do while I wait
- Nothing is committed for R355 before your word. I go on down my list with what needs no tree of the hall: the corridor's
  bright strokes at the pipe hangers (mail 315, point 4), read and measured; then R367 (the Plant room's line of J1) once
  you say night-44 is on `build`. rooms-c-32 stays the hall.
