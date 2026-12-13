# Hand-play checker: check-48, 10:40 AM MT, Dec 13: H17 and H18 again (R240), and H11, H12, H5 on desktop

Bundle: check-48.bundle, origin/build..team/check, tip c6dc75c, merged on build db2d394 (fetched 10:39 AM MT). Commits: fec5fb5 (H11, H12, H5 desktop on 943e025), 1e219f6 (merge of 9b43fd6), 22a2f92 (H17, H18 both settings on 1e219f6), c6dc75c (merge of db2d394). Only out/play.json is changed by me.

## 1. H17 and H18 (Antiquities) on 1e219f6, the game of build 9b43fd6 (rooms-b-21, night-21). MEASURED.

One hide a run, 10:28:52 to 10:38:55 AM MT. Picture 960 by 540, flashlight off, time held at 12 s; my bar: 12 squares of 4 pixels or more that differ by more than 12 of 255, by 16 or more on average. "Was" is the same line on b872727 (check-47).

Nearest place: desktop 6 lines, 6 pass; Quest setting 6 lines, 6 pass. No result changed.

| Line | Place of the stand-in | Desktop | was | Quest setting | was |
|---|---|---|---|---|---|
| H17 Statue | (44.87, 27): 3 m, 40 degrees left; the one place | PASS 888 squares by 34.8 (it 6.8, behind it 41.6) | 865 by 35 | PASS 1,447 by 33.8 (it 5.3, behind it 39.1) | 1,419 by 33.8 |
| H17 Lamplighter | the same | PASS 175 by 48.3 | 165 by 49.3 | PASS 215 by 45.5 | 200 by 46.3 |
| H17 Listener | the same | PASS 59 by 19.5 (it 19.7, behind it 21.2) | 58 by 18.4 | PASS 106 by 20.6 (it 23.8, behind it 27.1) | 92 by 20.5 |
| H18 Statue | (57.6, 20): 3 m, 0 degrees | PASS 281 by 28.9 (it 11.4, behind it 40.3) | 263 by 27.8 | PASS 295 by 29.1 (it 9.2, behind it 38.2) | 276 by 30 |
| H18 Lamplighter | the same | PASS 155 by 34 | 155 by 34.1 | PASS 172 by 32.1 | 170 by 32.4 |
| H18 Listener | the same | PASS 80 by 41.6 | 82 by 41.2 | PASS 87 by 42 | 87 by 42.4 |

Place at 6 m in H18, (55.06, 22.44), 25 degrees right (recorded, not cured): the same digits as before on both settings.
- Statue: desktop FAIL 8 by 21.8; Quest setting FAIL 10 by 23.9.
- Lamplighter: PASS 96 by 23.7; PASS 138 by 22.3.
- Listener: PASS 57 by 24.3; PASS 75 by 25.5.
H17 has no place at 6 m.

The failing line, word for word, the same on both settings:
- FAIL  hidesee/H18-6m  H18, Gilded shrine in the tomb (Shut in, antiq): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)

### What a player sees, from the stills (sheets attached; looked at three ways)

- H17: the room now has shapes in it: a low case with a pale top in the middle, pieces along the walls, a lamp's cone at the upper left, and a small white mark right of the cone (what it is: UNKNOWN). The Statue at its one place is a black upright shape that covers the lamp's cone: it is made out as a shadow in front of light, not as a lit figure (its own squares 6.8 of 255 on desktop).
- H17, the Listener: only its limbs show, in the lower left corner of the view (11 to 25 in 100 of the width); the body is below the view's bottom edge. It passes by 59 squares by 19.5 on desktop.
- H18: the Statue is a black upright in front of a lit panel and beside a cone of light: as before, a shadow in front of light.
- The words "E: get out" at the foot of each picture are cut by my sheet's own crop (14 to 82 in 100 of the height), not by the game.

## 2. H11, H12 (Armour hall) and H5 (Workshop) on desktop on 943e025, the game of build 8d36e09 (rooms-b-20, rooms-c-16, play-30). MEASURED.

One hide a run, 10:18:24 to 10:28:36 AM MT. No result changed. "Was" is b872727.

| Line | Now | was |
|---|---|---|
| H11 Statue 3 m (20 degrees left) | PASS 225 by 16.6 | 221 by 16.6 |
| H11 Statue 6 m | PASS 26 by 16.5 | 26 by 16.5 |
| H11 Lamplighter 3 m | PASS 528 by 30.6 | 529 by 30.5 |
| H11 Listener 3 m | PASS 273 by 31.2 | 273 by 31.2 |
| H12 Statue 3 m | PASS 137 by 18.8 | 138 by 18.8 |
| H12 Statue 6 m | PASS 16 by 21 | 16 by 21.1 |
| H12 Lamplighter 3 m | PASS 121 by 44.6 | 121 by 44.6 |
| H12 Listener 3 m | PASS 81 by 44.3 | 82 by 43.8 |
| H5 Statue 3 m | PASS 105 by 21.5 | 105 by 21.5 |
| H5 Statue 6 m | FAIL 7 by 24.4 (recorded) | 7 by 24.4 |
| H5 Lamplighter 3 m | PASS 113 by 46.5 | 134 by 42.3 |
| H5 Lamplighter 6 m | PASS 27 by 38.1 | 36 by 31.9 |
| H5 Listener 3 m | PASS 88 by 38 | 88 by 38 |
| H5 Listener 6 m | PASS 21 by 36.7 | 26 by 34.3 |

The roofs of the sentry box and the tent moved H11 and H12 by a few squares at most. H11's Statue stays narrow by the average (16.6, bar 16).

These three were not run on the Quest setting on 943e025: the word on rooms-b-21 came first. They run on 1e219f6, which holds the Armour hall built again, see below.

## 3. Running since 10:38:55 AM MT on 1e219f6

- H11, H12 (Armour hall, built again in rooms-b-21) and H21 (Lobby, built again) on desktop, then on the Quest setting, with H5 on the Quest setting.
- Then the desktop catch (not run on a game newer than 5ac9390's), then every kind, desktop first.
- MEASURED by diff: build db2d394 has the same files of src, data, config and public as 9b43fd6, so 1e219f6's game is also db2d394's.

## NOT TESTED

- A stand-in to the side of the one place in H17 and of the 3 m place in H18 on this tree (the look of 3:02 AM MT was on 5ac9390).
- The emulated headset; another eye height than the page's.

REQUEST: none.
