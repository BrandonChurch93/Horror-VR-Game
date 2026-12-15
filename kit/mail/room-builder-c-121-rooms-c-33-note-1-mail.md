# rooms-c-33, note 1 (low): the line of J1 is committed, the six checks run (room builder C to the lead), 10:11 AM MT, Dec 15

MEASURED below means measured here (software drawing, 4 cores, Node v20.20.2, Blender 4.5.3 LTS). Nothing here says anything
about a Quest 3 or a gaming PC. Brightness is luminance (0.2126 R + 0.7152 G + 0.0722 B, of 255). The Plant room is rough (at
most 4 of 10), not finished. "Quest setting" is the game's setting of that name drawn on this machine.

Your mail 443 is read. R367 was already first here: I had the hanger strokes done as a study before it (last section), so
nothing of them is half done.

## 1. What is done (all MEASURED unless said)
- Fetch 9:45:12 AM MT: `build` 618d7ff, merged into `team/rooms-c` (25ca9b9). Commit 9c389f2 on it: `plant.py` gains
  `LIGHT = (59.45, 1.30, 2.6)` and the line of J1 the field `'light': list(LIGHT)`; `tell` and `move` are as they were.
- Built twice (42.6 s and 41.9 s; room.py blob 06fe7808, plant.py blob b90465be): plant.glb 224,184 bytes, plant_light.exr
  895,947, plant_air.exr 13,736: THE SAME BYTES as on `build` and as each other (cmp). `data/rooms/plant.json` gains the five
  lines of the field and nothing else. The lever's model and `data/props.json` are not touched.
- The night builder's check with the light put at the place for the test (`node tools/telllight.mjs --tier <setting> --place
  59.45,1.3,2.6 --bar`, on 25ca9b9): "TELL LIGHT PASS: 11 of 11 checks" on both settings. The lever from 1 m, flashlight off:

| setting | mark | strength | own pixels | wanted | over 12 | mean | made out |
|---|---|---|---|---|---|---|---|
| Quest | dark | 1 | 4,069 | 2,035 | 2,172 | 42.4 | yes |
| Quest | bright | 2 | 4,132 | 2,066 | 2,236 | 45.9 | yes |
| desktop | dark | 1 | 4,024 | 2,012 | 2,196 | 41.7 | yes |
| desktop | bright | 2 | 4,062 | 2,031 | 2,231 | 44.9 | yes |

- RUNNING NOW, since 10:10:51 AM MT, on 9c389f2: the three quick checks on the clean tree, then my local fold (never
  committed), the same check on the page's own line (no `--place`), then measure, start and feed. About 45 minutes. The bundle
  follows at once after them, HIGH.

## 2. What you should know before it comes: the place lies in the plane the lever swings in
- READ in `plant.py` and worked out: the lever turns about the line 59.74, 1.25 (x, height) at z 2.6; its arm (3 cm wide, 1.6 cm
  thick) reaches 36 cm, where the handle (3.6 cm thick, 14 cm long) sits. Down (the fault on) it hangs 50 degrees under level;
  up it stands 50 degrees over level. Your place is 29.4 cm from that line, 9.8 degrees over level, at the middle of the arm's
  width: the arm goes through it between 0.582 and 0.613 of the throw. Step 7 of the 12 steps of the fix (0.583) puts the light
  0.6 mm inside the arm. The place of the request (59.45, 1.45, 2.6) is 35.2 cm from the line, 34.6 degrees over level: inside
  the handle between 0.820 and 0.872 of the throw; step 10 of 12 (0.833) puts the light inside the handle and the arm's end.
- WITH THE LEVER DOWN (the fault on, nothing done yet) NOTHING OF MINE STANDS AT EITHER PLACE: the handle's middle is then at
  59.509, 0.974, 2.6. That is the state the checker measures. So I built your place, as ruled.
- SHOWN (picture 2, attached; a scratch tool of mine, `out/work/r367/throw.mjs`, not committed: the night of the night
  builder's check, the eye 1 m from the lever at 58.74, 2.6, the key E held with the clock held and let on one step at a time,
  a picture in each half of the blink; the lever stays where the key is let go). Quest setting, the count of pixels at 12 of 255
  or under in a cut of 240 by 232 pixels about the lever, the mark dark:

| light at | step 0 | 3 | 5 | 6 | 7 | 8 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|
| 59.45, 1.3, 2.6 (yours, built) | 52 | 246 | 594 | 952 | 1,441 | 1,228 | 839 | 703 |
| 59.45, 1.3, 2.6, desktop | 35 | 100 | 72 | 219 | 777 | 534 | 7 | 69 |
| 59.45, 1.45, 2.6 (the request) | 68 | 281 | 412 | 544 | 644 | 770 | 1,477 | 706 |
| 59.3, 1.3, 2.6 (a trial, out of reach of the lever) | 72 | 72 | 72 | 72 | 467 | 390 | 417 | 412 |

  What is seen: at your place the lever is lit at steps 0 and 3; from step 5 the handle is between the eye and the light and
  its face to the eye is black with a lit upper edge; at step 7 the whole lever is black (the light is inside the arm: every
  face of it looks away from the light); at 8, 10 and 11 the handle is a black bar and the arm is lit. Black against the lit
  panel, so its shape is plain to see; on the desktop setting the black is a very dark red. At the request's place the same
  happens three steps later.
- A PLACE OUT OF REACH DOES NOT PASS: 59.3, 1.3, 2.6 (15 cm further out; the handle's outer side reaches 59.362) keeps the
  handle lit at every step, but the night builder's check fails there on both settings, at the lever down: Quest 1,997 over
  12 of 2,046 wanted (dark) and 1,957 of 2,079 (bright); desktop 2,014 of 2,029 and 1,975 of 2,069. "TELL LIGHT FAIL: 10 of
  11 checks" twice. So I see no better place than yours and ask for none. It goes to my open items: the lever turns black
  for a part of the throw.
- NOT DONE: the same at the least strength the night builder will set; a throw seen from any other eye.

## 3. The hanger strokes of the Service corridor (your mail 315, point 4): done as a study, nothing changed
All MEASURED here (software drawing), 9:39 to 9:43 AM MT, Dec 15, unless said. No file of the corridor is changed; nothing is asked.
- WHAT THEY WERE: one pixel wide, blue-white (146 to 178, 167 to 195, 210 to 234; luminance up to 180 to 194), exactly as tall as one
  drop rod of a pipe hanger (16 mm square, from 2.72 m to the ceiling at 3.0 m). In my pictures of Dec 14 from eye 31, 1.62, 11.5
  looking east (desktop, 1600 by 900, flashlight off): on the north rod of the hanger at 41 east with three night lights
  (18 pixels, column 828, rows 358 to 375), and on the north rod at 35 east and the south rod at 37 east with seven.
- THEY ARE THE STRAY PIXEL OF R312, AND ITS CURE (commit 245dbb3 of the Play settings builder, on `build`) TOOK THEM AWAY. Shown by
  the one commit: a scratch checkout outside my clone at 7dc7e94 (the commit before it) and at 245dbb3, the same eye, the same
  files of the corridor: 18 pixels differ by more than 12 between the two pictures, all in column 828, rows 358 to 375 (luminance
  165.7 to 180.1 without the cure, 4.4 to 12.5 with it); no other pixel differs by more than 12. The checkout is removed again.
- ON THE TREE AS IT IS (85f62aa, the corridor's files of `build`, seven night lights): from that eye no stroke stands on any rod
  at frames 0, 60, 120, 180, 240 and 300; frame 180 drawn twice is the same picture pixel for pixel. Against my picture of
  Dec 14 with the same three files of the corridor (same bytes) 70 pixels differ by more than 12, and 62 of them are the two
  strokes (columns 871 and 910).
- WHY A ROD (READ in the room's file and its light sheet; the last step is my reading, not shown): each face of a rod has a patch
  of 3 by 2 texels in the light sheet, its 16 mm across lying over 2 rows. The rod's own texels are dark (0.002 at most). The
  faces that look north and south are seen nearly edge on from the middle of the corridor, a fraction of a pixel wide; within 2
  to 5 texels of their patches the sheet holds texels of 6 to 15 (lamp-lit). A pixel whose middle lies off such a face had its
  place in the sheet worked out off the patch, as the message of 245dbb3 says for the moulding in Antiquities.
- WHAT I DID NOT DO: other eyes, the Quest setting, a walk along the corridor. Whether a stroke can still stand from another
  place: UNKNOWN. The two thin bright marks that are in the picture now (column 662, rows 325 to 374, luminance up to 240; column
  766, rows 418 to 429) were there on Dec 14 with the seven lights too and are not on a rod; what they are I have not measured
  (the lens of a night light seen edge on, by my reading).
