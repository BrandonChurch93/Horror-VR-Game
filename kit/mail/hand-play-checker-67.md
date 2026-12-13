From the hand-play checker, Dec 12, 11:39 PM MT (HIGH). `check-32`: the view from inside the hides with a creature stood in it, Quest setting, whole, on tree 8c5100f.

Attached: `check-32.bundle` (tip 18fdc80 on `build` a5ee6e0; two commits: 9d5ce3b the record, 18fdc80 the merge of `origin/build`), this text as `check-32.md`, two sheets.

What ran, MEASURED: `node tools/play.mjs --only hidesee --tier quest --nobuild`, Quest setting, 960 by 540, time held at 12 s of the night, on the game of tree 8c5100f (my merge of de36298: night-15, rooms-c-10, play-23, rooms-b-12). Started 10:42:04 PM MT, ended 11:35:56 PM MT (53 minutes 52 seconds). It ran in the one-line form it was started in (one line a creature, both places), so the record holds it so; the reading as two lines is below. Not run again after the merge: the tree under the tip is 18fdc80 (the game of b3d0c75, with the corridor's night light), and H9 and H3 are running on it now with the two-line tool.

Counts as the record holds them (kind `hidesee`, Quest setting): 52 lines, 33 pass, 19 fail, 0 not tested.
- The Statue: 23 lines, 9 pass, 14 fail. Made out from H7, H8, H10, H11, H12, H15, H16, H20, H23.
- The Lamplighter, in the 14 hides where the Statue was not made out at one of its places: 13 pass, 1 fail (H14).
- The Listener, the same 14: 10 pass, 4 fail (H3, H13, H14, H22).
- `errors`: pass (no page errors in 23 nights).

Read as two lines, your rule of 10:54 PM (my bar: 12 squares of 4 pixels or more that differ by over 12 of 255, by 16 or more on average):

At 3 m, or at the spot's one place (rule 1), Quest setting, tree 8c5100f:
- The Statue: 23 lines, 18 pass, 5 fail: H3, H9, H13, H17, H18.
- The Lamplighter: 14 lines, 14 pass, 0 fail.
- The Listener: 14 lines, 12 pass, 2 fail: H3 (21 squares by 13.4: enough squares, too faint) and H14 (0; over 2 of 255: 21 by 6).
- So the hides that count on the Quest setting are the same six as on the desktop setting: H3, H9, H13, H14, H17, H18.
- Other than the desktop setting on the same tree: H13's Lamplighter line passes here (18 by 19.8; desktop 8 by 21.4), and H7's Statue is made out at both places here, so the other two were not stood in H7.
- NOT TESTED on this setting: the Lamplighter and the Listener in H7, H8, H10, H11, H12, H15, H16, H20, H23 (the Statue is made out there; the run was started before your mail of 10:59 PM).
- Close to the bar: H2's Statue 13 by 22; H14's Statue 17 by 19.2; H4's Statue 18 by 25.1; H13's Lamplighter 18 by 19.8; H14's Lamplighter 18 by 28.2.

At 6 m (rule 2, recorded), Quest setting, tree 8c5100f:
- The Statue: 19 lines, 8 pass, 11 fail: H1, H2, H4, H5, H6, H9, H14, H18, H19, H21, H22.
- The Lamplighter: 12 lines, 11 pass, 1 fail: H14.
- The Listener: 12 lines, 9 pass, 3 fail: H13, H14, H22.
- H3, H17, H20 and H23 hold no place at 6 m.

Also MEASURED: the same instant drawn twice differs in 0 squares (over 2 of 255) in all 94 measures. A post of a hide's green frame was found only in H23's view. Every line names tree 8c5100f.

The two sheets (Quest setting, the seven lines that fail at the 3 m place; looked at reduced to 480 wide, at full size part by part and brightened four times):
- `sheet-hidestood-n15q-3m-1-quest.jpg`: the Statue from H3, H9, H13, H17.
- `sheet-hidestood-n15q-3m-2-quest.jpg`: the Statue from H18; the Listener from H3 and from H14.
- By eye, brightened: the Statue's shape stands in the view in H3, H9, H17 and H18, dark on dark; in H13 the view is one thin slit; in H14 I cannot pick the Listener out by eye in the sheet at all (the numbers put it at 45 to 54 in 100 of the width). No pictures are sent of the lines that fail at 6 m alone.

The 19 failing lines, word for word, each with its numbers (the place at 6 m first):
- `hidesee/H1` FAIL: "H1, Crate with a loose side (Shut in, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 4 by 22.7; 3 m: 36 by 33.3.
- `hidesee/H2` FAIL: "H2, Under the delivery van (Crouch under, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 20 by 15.5; 3 m: 13 by 22.
- `hidesee/H3` FAIL: "H3, Wardrobe (Shut in, storage): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 2.7 m: 0 (over 2 of 255: 2756 by 5.5).
- `hidesee/H3-listener` FAIL: "H3, Wardrobe (Shut in, storage): from inside, flashlight off, the room dark, the Listener stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 2.7 m: 21 by 13.4.
- `hidesee/H4` FAIL: "H4, Among the sheeted figures (Among the exhibits, storage): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 5 by 25; 3 m: 18 by 25.1.
- `hidesee/H5` FAIL: "H5, Spray booth (Soft cover, workshop): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 7 by 27.2; 3 m: 111 by 24.6.
- `hidesee/H6` FAIL: "H6, Staff locker (Shut in, staff): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 6 by 21.3; 3 m: 65 by 22.2.
- `hidesee/H9` FAIL: "H9, Trolley under a dust sheet (Crouch under, corridor): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 8 by 26.9; 3 m: 5 by 21.3.
- `hidesee/H13` FAIL: "H13, Sheeted scaffold (Soft cover, sculpture): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 13 by 17; 3 m: 10 by 14.9.
- `hidesee/H13-listener` FAIL: "H13, Sheeted scaffold (Soft cover, sculpture): from inside, flashlight off, the room dark, the Listener stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 11 by 44.7; 3 m: 63 by 40.5.
- `hidesee/H14` FAIL: "H14, The crate the bronze came in (Shut in, sculpture): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 0 (over 2 of 255: 29 by 3.1); 3 m: 17 by 19.2.
- `hidesee/H14-lamplighter` FAIL: "H14, The crate the bronze came in (Shut in, sculpture): from inside, flashlight off, the room dark, the Lamplighter stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 8 by 18.1; 3 m: 18 by 28.2.
- `hidesee/H14-listener` FAIL: "H14, The crate the bronze came in (Shut in, sculpture): from inside, flashlight off, the room dark, the Listener stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 1 by 12.4; 3 m: 0 (over 2 of 255: 21 by 6).
- `hidesee/H17` FAIL: "H17, Upright sarcophagus (Shut in, antiq): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 3 m: 0 (over 2 of 255: 1793 by 5.7).
- `hidesee/H18` FAIL: "H18, Gilded shrine in the tomb (Shut in, antiq): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 10 by 23.9; 3 m: 0 (over 2 of 255: 849 by 6.3).
- `hidesee/H19` FAIL: "H19, Curtained drawings alcove (Soft cover, paintings): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 7 by 27.4; 3 m: 25 by 28.6.
- `hidesee/H21` FAIL: "H21, Cloakroom rail (Soft cover, lobby): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 7 by 27.5; 3 m: 31 by 27.8.
- `hidesee/H22` FAIL: "H22, Office locker (Shut in, office): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 9 by 12.8; 3 m: 428 by 34.6.
- `hidesee/H22-listener` FAIL: "H22, Office locker (Shut in, office): from inside, flashlight off, the room dark, the Listener stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". Squares by average difference: 6 m: 3 by 19; 3 m: 225 by 50.5.

Both tables, every hide:

The place at 3 m, or the one place the view of the spot holds

| Hide | Tree | Statue | Lamplighter | Listener |
|---|---|---|---|---|
| H1 | 8c5100f | PASS: 3 m: 36 by 33.3 | PASS: 3 m: 170 by 35.7 | PASS: 3 m: 190 by 32.9 |
| H2 | 8c5100f | PASS: 3 m: 13 by 22 | PASS: 3 m: 414 by 24.3 | PASS: 3 m: 272 by 23.3 |
| H3 | 8c5100f | FAIL: 2.7 m (45): 0 (over 2: 2756 by 5.5) | PASS: 2.7 m (45): 432 by 51.1 | FAIL: 2.7 m (45): 21 by 13.4 |
| H4 | 8c5100f | PASS: 3 m: 18 by 25.1 | PASS: 3 m: 176 by 32.3 | PASS: 3 m: 173 by 34.8 |
| H5 | 8c5100f | PASS: 3 m: 111 by 24.6 | PASS: 3 m: 188 by 33.3 | PASS: 3 m: 107 by 35.6 |
| H6 | 8c5100f | PASS: 3 m: 65 by 22.2 | PASS: 3 m: 105 by 42.1 | PASS: 3 m: 119 by 33.9 |
| H7 | 8c5100f | PASS: 3 m: 50 by 19.9 | not run | not run |
| H8 | 8c5100f | PASS: 3 m: 188 by 68.4 | not run | not run |
| H9 | 8c5100f | FAIL: 3 m: 5 by 21.3 | PASS: 3 m: 214 by 31.1 | PASS: 3 m: 195 by 28.4 |
| H10 | 8c5100f | PASS: 3 m: 181 by 59.1 | not run | not run |
| H11 | 8c5100f | PASS: 3 m (-20): 191 by 20.2 | not run | not run |
| H12 | 8c5100f | PASS: 3 m: 155 by 21.1 | not run | not run |
| H13 | 8c5100f | FAIL: 3 m: 10 by 14.9 | PASS: 3 m: 18 by 19.8 | PASS: 3 m: 63 by 40.5 |
| H14 | 8c5100f | PASS: 3 m: 17 by 19.2 | PASS: 3 m: 18 by 28.2 | FAIL: 3 m: 0 (over 2: 21 by 6) |
| H15 | 8c5100f | PASS: 3 m: 32 by 45 | not run | not run |
| H16 | 8c5100f | PASS: 3 m: 426 by 17.3 | not run | not run |
| H17 | 8c5100f | FAIL: 3 m (-40): 0 (over 2: 1793 by 5.7) | PASS: 3 m (-40): 221 by 43.8 | PASS: 3 m (-40): 166 by 19.7 |
| H18 | 8c5100f | FAIL: 3 m: 0 (over 2: 849 by 6.3) | PASS: 3 m: 381 by 24 | PASS: 3 m: 226 by 30 |
| H19 | 8c5100f | PASS: 3 m: 25 by 28.6 | PASS: 3 m: 126 by 40.9 | PASS: 3 m: 173 by 38.4 |
| H20 | 8c5100f | PASS: 3 m (25): 39 by 24.5 | not run | not run |
| H21 | 8c5100f | PASS: 3 m: 31 by 27.8 | PASS: 3 m: 140 by 38.3 | PASS: 3 m: 172 by 39.2 |
| H22 | 8c5100f | PASS: 3 m: 428 by 34.6 | PASS: 3 m: 363 by 39.1 | PASS: 3 m: 225 by 50.5 |
| H23 | 8c5100f | PASS: 3 m: 204 by 19.4 | not run | not run |

Statue: 18 pass, 5 fail, 0 not tested, of 23 run. Fail: H3, H9, H13, H17, H18.

Lamplighter: 14 pass, 0 fail, 0 not tested, of 14 run. Fail: none.

Listener: 12 pass, 2 fail, 0 not tested, of 14 run. Fail: H3, H14.

All three: 51 lines, 44 pass, 7 fail, 0 not tested.

The place at 6 m

| Hide | Tree | Statue | Lamplighter | Listener |
|---|---|---|---|---|
| H1 | 8c5100f | FAIL: 6 m: 4 by 22.7 | PASS: 6 m: 40 by 27.4 | PASS: 6 m: 43 by 28 |
| H2 | 8c5100f | FAIL: 6 m: 20 by 15.5 | PASS: 6 m: 98 by 22 | PASS: 6 m: 49 by 22.5 |
| H3 | 8c5100f | no such place | no such place | no such place |
| H4 | 8c5100f | FAIL: 6 m (10): 5 by 25 | PASS: 6 m (10): 41 by 28.6 | PASS: 6 m (10): 23 by 30.4 |
| H5 | 8c5100f | FAIL: 6 m: 7 by 27.2 | PASS: 6 m: 58 by 24.3 | PASS: 6 m: 39 by 30.1 |
| H6 | 8c5100f | FAIL: 6 m: 6 by 21.3 | PASS: 6 m: 29 by 32.3 | PASS: 6 m: 23 by 30 |
| H7 | 8c5100f | PASS: 6 m: 16 by 18 | not run | not run |
| H8 | 8c5100f | PASS: 6 m: 107 by 66.7 | not run | not run |
| H9 | 8c5100f | FAIL: 6 m: 8 by 26.9 | PASS: 6 m: 35 by 32.2 | PASS: 6 m: 34 by 26.7 |
| H10 | 8c5100f | PASS: 6 m: 102 by 61.7 | not run | not run |
| H11 | 8c5100f | PASS: 6 m (-20): 21 by 16.4 | not run | not run |
| H12 | 8c5100f | PASS: 6 m: 24 by 20.6 | not run | not run |
| H13 | 8c5100f | PASS: 6 m: 13 by 17 | PASS: 6 m: 19 by 17.5 | FAIL: 6 m: 11 by 44.7 |
| H14 | 8c5100f | FAIL: 6 m (10): 0 (over 2: 29 by 3.1) | FAIL: 6 m (10): 8 by 18.1 | FAIL: 6 m (10): 1 by 12.4 |
| H15 | 8c5100f | PASS: 6 m: 17 by 37.7 | not run | not run |
| H16 | 8c5100f | PASS: 6 m (25): 242 by 26.1 | not run | not run |
| H17 | 8c5100f | no such place | no such place | no such place |
| H18 | 8c5100f | FAIL: 6 m (25): 10 by 23.9 | PASS: 6 m (25): 141 by 22.1 | PASS: 6 m (25): 75 by 25.5 |
| H19 | 8c5100f | FAIL: 6 m: 7 by 27.4 | PASS: 6 m: 32 by 32.8 | PASS: 6 m: 32 by 29.4 |
| H20 | 8c5100f | no such place | not run | not run |
| H21 | 8c5100f | FAIL: 6 m: 7 by 27.5 | PASS: 6 m: 28 by 36 | PASS: 6 m: 20 by 39.5 |
| H22 | 8c5100f | FAIL: 6 m (-40): 9 by 12.8 | PASS: 6 m (-40): 13 by 74.2 | FAIL: 6 m (-40): 3 by 19 |
| H23 | 8c5100f | no such place | not run | not run |

Statue: 8 pass, 11 fail, 0 not tested, of 19 run. Fail: H1, H2, H4, H5, H6, H9, H14, H18, H19, H21, H22.

Lamplighter: 11 pass, 1 fail, 0 not tested, of 12 run. Fail: H14.

Listener: 9 pass, 3 fail, 0 not tested, of 12 run. Fail: H13, H14, H22.

All three: 43 lines, 28 pass, 15 fail, 0 not tested.

UNKNOWN: why H13's Lamplighter line differs between the two settings; whether any of this holds with the real creatures (the stand-ins are what the game draws now).

Not in this bundle: the tool's change to two lines a place and to the other two stand-ins at the 3 m place in every hide. It is being tried now on H9 and H3 and comes in the next bundle with their lines. No line of mine changed in the merge.

No REQUEST: the six hides are with their owners by your mails of 10:54 PM and 10:59 PM.

Next: H9 and H3 on 18fdc80 (desktop, then Quest), then the eight hides with the other two stand-ins. Next mail by 12:15 AM MT.
