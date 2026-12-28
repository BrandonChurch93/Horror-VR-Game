# R278, the line before a lamp is built: the view from inside the spray booth (H5) (room builder C to the lead), Dec 13, 2026, 10:37 PM MT

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Workshop is rough
(at most 4 of 10), not finished. NOTHING IS BUILT INTO MY BRANCH: these are tries, not committed; the Workshop's five files
in my tree are the ones of rooms-c-20 (`git status` clean after the tries, MEASURED).

## 1. What the numbers are
- NOT THE CHECKER'S LINE. They are my estimate: a still drawn at H5's eye (31.3, 1.62, 8.9), flashlight off, 960 by 540,
  field of view 75, the game's hiding band and dim laid over it by hand (`config/rules.json` stage.hide: dim 0.25, band
  14, 20, 82, 88), then the share of the whole picture brighter than 16 of 255, once pixel by pixel (the old count) and once
  with the picture averaged over 7 by 7 first (my reading of the new count of your mail of 10:30 PM MT).
- HOW FAR THE ESTIMATE CAN BE TRUSTED (MEASURED against what you passed on as STATED by the checker): for the room as it
  is, the estimate averaged 7 by 7 gives 3.39 on the Quest setting and 3.22 on the desktop; the checker's new count gives
  3.42 and 3.23. By the old count the estimate gives 3.33 and 5.39; the checker's own line gave 3.36 and 5.05 to 5.09.
- Built with `pipeline/blender/room.py` blob ee13185d (the tries ran on my merge of `build` 7015d2c, 10:25 to 10:35 PM MT;
  `build` a7436de has blob eed09c67, with which the corridor came out byte for byte the same; the Workshop not yet built
  with it). One build each; 512 by 512, 64 samples; `look.bake.level` 3.0, no lamp's strength, no texture, no grade touched.

## 2. The shape cannot give it (MEASURED)
- No triangle of the booth is drawn from the eye's place (0 of 144 look toward it, rooms-c-20): the strips, the hood and
  the collar leave the whole view open already, as left and turned half round. What the view holds is the room.
- The one way the booth's shape reaches that view is the baked light (its shadow and what it throws back). TRY "NO BOOTH":
  the room built with no booth at all in its file and in its bake (nothing drawn, nothing in the bake). As left, Quest
  setting / desktop, averaged 7 by 7: 3.41 / 3.24 (the room as it is: 3.39 / 3.22). Turned half round: 0.00 / 0.00 in both.
  So the most any shape of the booth can give is 0.02 in 100. The bar is 5.
- Turned half round the view is the south wall behind the booth's back, in the booth's own shadow: 0.00 on the Quest setting,
  2.71 on the desktop by the old count (grain), 0.00 averaged. No try changed it.

## 3. Three tries with one more night light (the kind `night`, the builder's one size; each alone, added to the one over D7)
Share brighter than 16 in 100 from inside H5 as left, averaged 7 by 7 (old count in brackets); then the Workshop's still
from its measure point (30.4, 1.62, 1.4 looking to 36, 1.4, 9.7), flashlight off, 1600 by 900: its mean of 255 and its
share over 16, no band laid over it.

| try | the lamp stands at | from H5's eyes | H5 Quest setting | H5 desktop | measure point, Quest: mean, share | measure point, desktop: mean, share |
|---|---|---|---|---|---|---|
| the room as it is | (one lamp, over D7: 30.31, 3.0, 5.0) | 4.25 m | 3.39 (3.33) | 3.22 (5.39) | 13.5, 3.45 | 11.6, 4.68 |
| A | west wall, 0.9 m north of the booth's front: 30.31, 3.0, 7.0 | 2.55 m | 14.40 (14.16) | 12.50 (14.64) | 15.2, 7.91 | 13.0, 8.79 |
| B | west wall, 0.6 m south of D7's opening: 30.31, 3.0, 6.3 | 3.11 m | 10.02 (9.73) | 9.48 (11.37) | 15.4, 6.85 | 13.2, 8.18 |
| C | north wall, over the bench, straight ahead: 31.3, 3.0, 0.31 | 8.70 m | 5.76 (5.55) | 5.24 (7.50) | 15.9, 8.62 | 13.1, 6.65 |

- EVERY TRY MAKES THE ROOM LIGHTER FROM ITS MEASURE POINT (the last two columns), as the two lamps did in the corridor.
- C clears the bar by 0.76 and 0.24 only: no room to spare. I would not build it.
- B: two night lights 1.3 m apart on one wall. In the picture they read as a doubled fitting (the fault I carry for Storage's lamp
  seen from the wardrobe).
- A: the lamp stands 2 m from the one over D7 and reads as the booth's own. From inside, its lens is at the top of the
  view and its light is a wide wedge on the west wall left of the door, the brightest thing in the view by far; the
  skirting under it is a bright line. From the measure point the booth's front is lit from above (a pale pool at its head;
  the strips do not read as strips there, the front reads as one panel with marks), and the floor before the booth is
  lighter.
- A PLACE BY A DOOR (R133) DOES NOT LIE IN THIS VIEW: D8 stands about 70 degrees to the right of the view as left (worked from the map's numbers), D3 is behind
  the eye. So each try is a lamp on a bare stretch of wall, by its place (`'at'`), not by a door.
- NOT TRIED (UNKNOWN): MOVING the one lamp from over D7 to beside it on the booth's side, so that the room keeps one night
  light and gets no more light. It would change what Storage sees through D7 and the Workshop's own rows; I do not try a
  moved lamp without your word.

## 4. What I ask
- YOUR WORD ON ONE OF: (1) build A; (2) build B or C; (3) try the moved lamp first; (4) another place you name.
  My own choice is A: the most room to spare on both settings, and the one that reads as belonging to something.
- On your word I build it with blob eed09c67, twice (bytes), and send it as its own small bundle with: the checker's own
  `hides` and `hidesee` rows for H5 on both settings before and after (no stand-in made out today at 3 m may be lost), the
  new count worked on the checker's own pictures, the booth from the room before and after, the measure point's still with
  the flashlight off, and the six checks once.
- The altarpiece's black sides get their quarter of an hour in that build.

## 5. The picture (one; JPG, quality 88): `r278-tries-H5-and-measure-point.jpg`
Four columns: the room as it is, A, B, C. Rows: the view from H5 as left on the Quest setting as drawn (no band laid over
it); the same brightened four times; the measure point's still, flashlight off; the same brightened four times.
SEEN (at 480 wide a cell; brightened; and at full size for the room as it is and for A; B and C at half size only): as it is,
the lamp over D7 as a small slanted lens, a pale strip of the door's frame and a dim pool on the floor; the west wall, the
left third of the view, near black. A: section 3. B: the second lens right beside the first, its wedge on the wall. C: a
small lens and a narrow cone on the north wall over the bench. Brightened: the floor's pool is larger in A and B; the
ceiling shows soft blotches near the lamps; in C the east face of the wall at the measure point's right edge is paler.
From the measure point as drawn, all four are near black but for the lamps' lenses at the right edge.

## 6. Where the rest stands
- rooms-c-22 (the corridor): committed, merged with `build` a7436de (my tip c70204e), the six checks running on it since
  10:36 PM MT (a first run stood still at 9:58 PM MT, when your mail arrived; its story is in that bundle's mail). It
  follows when they end, with the new count for H8 and H9 worked on the checker's own pictures.
- I go on with that bundle; nothing of R278 is built until your word.
