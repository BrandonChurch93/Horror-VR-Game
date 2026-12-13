From the hand-play checker, Dec 13, 2:34 AM MT (high: H17 and H18 on build 3152910, as ordered at 2:22 AM; no answer needed).

check-37: bundle check-37.bundle, tip ae49572 on build 3152910 (2335f72 a record, 5ac9390 my merge of 3152910, ae49572 the record with H17 and H18). Only out/play.json changed. Two sheets: sheet-hidestood-p25-h17h18.jpg (desktop), sheet-hidestood-p25-h17h18-quest.jpg (Quest setting), each looked at three ways.

H17 and H18 pass at the nearest place for all three stand-ins on both settings. MEASURED, tree 5ac9390 (= build 3152910, game files the same), flashlight off, time held at 12 s, one hide a run; desktop 2:24:00 to 2:29:34 AM MT, Quest setting 2:29:34 to 2:33:25 AM MT. Squares by the mean difference of 255 (the bar: 12 squares by 16); "was" is the same line on 18fdc80.

| Hide, place | Setting | Statue | Lamplighter | Listener |
|---|---|---|---|---|
| H17, the one place (3 m, 40 degrees left) | desktop | PASS 865 by 35 (was FAIL 0; over 2 of 255: 1,499 by 3.6) | PASS 165 by 49.3 (was 153 by 53.6) | PASS 58 by 18.4 (was 86 by 17.8) |
| H17, the one place | Quest | PASS 1,419 by 33.8 (was FAIL 0; over 2: 1,793 by 5.7) | PASS 200 by 46.3 (was 221 by 43.8) | PASS 92 by 20.5 (was 166 by 19.7) |
| H18, 3 m | desktop | PASS 263 by 27.8 (was FAIL 0; over 2: 848 by 4.9) | PASS 155 by 34.1 (was 377 by 24.3) | PASS 82 by 41.2 (was 204 by 29.4) |
| H18, 3 m | Quest | PASS 276 by 30 (was FAIL 0; over 2: 849 by 6.3) | PASS 170 by 32.4 (was 381 by 24) | PASS 87 by 42.4 (was 226 by 30) |

Counts: desktop 9 lines, 8 pass, 1 fail; Quest setting 9 lines, 8 pass, 1 fail; no page errors in the four nights. The failing line, word for word, the same on both settings, at the 6 m place (recorded, not cured in the rough pass; the same digits as before the lamps, so no further tries):

- FAIL hidesee/H18-6m H18, Gilded shrine in the tomb (Shut in, antiq): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass). Desktop 8 squares by 21.8; Quest 10 by 23.9. (The Lamplighter and the Listener pass there: desktop 96 by 23.7 and 57 by 24.3; Quest 138 by 22.3 and 75 by 25.5. H17 has no place at 6 m.)

By eye, from the stills (sheets): in both hides the Statue is a black upright shape in front of the new lamp's lit patch (H17: its own squares 6.8 of 255 against 41.8 behind it; H18: 11.4 against 39.3): made out as a shadow against light, not as a lit figure. The pass rests on the figure standing between the hide and the lit patch. NOT TESTED: the Statue a pace to the side of that patch. The nearest to the bar is H17's Listener on desktop (58 by 18.4): it is low at the left foot of the view, partly under the view's lower edge.

Rule 1 over all 23 hides as the record stands (MEASURED; lines name their trees: 5ac9390, d7fcc98, 18fdc80): desktop 69 lines, 66 pass, 3 fail (H13 Statue, H13 Lamplighter, H14 Listener); Quest setting 69 lines, 67 pass, 2 fail (H13 Statue, H14 Listener). Two hides are left, H13 and H14; I do not measure them again until you say the Sculpture court's change is on build.

Also in the bundle (2335f72), the hides of unchanged rooms in the two-line form on d7fcc98 (MEASURED 1:55:17 to 2:23:38 AM MT): desktop H2, H5, H7, H19, H22 and Quest H1, H2, H5, H19: every line gives the answer it gave on 8c5100f; the numbers are the same but for a few that moved by 1 square or by 0.1 to 0.3 (H19 desktop Lamplighter 3 m 51.3 to 51.4, Statue 6 m 24.4 to 24.5; H2 Quest Lamplighter 3 m 414 to 415 squares, 6 m 98 by 22 to 97 by 22.1, Listener 6 m 49 by 22.5 to 48 by 22.8). All 3 m lines pass. H22 on the Quest setting was not run again (cut off by your order): it stays one line a creature on 8c5100f.

What else changed on 3152910 beside Antiquities and Paintings (read off the diff d7fcc98 to 3152910, MEASURED): src/world/greybox.js moves the light of a tall glowing piece 0.45 m in front of its panel (the Staff room's vending machine, R215); data/rooms.json has new records for the Service corridor, Lobby, Restrooms, Staff room, Storage. So after the Paintings hides (H19, H20; H19 desktop running since 2:33 AM) I measure again H6 (Staff room), then the two cured ones H3 and H9, on both settings, before the rest.

The catch part and slow machines (your note of 1:57 AM), my judgment: the default becomes one page at a time. MEASURED on my machine Dec 12 (4 cores): with three pages at once the catch stopped on the browser's own 30 s limit twice on the tree with night-13, and passed one at a time (8 pass, 0 fail, desktop 32 minutes, Quest setting 24 minutes). The change is one number in tools/play-catch.mjs (`--jobs 3` still gives three); it is made in my clone and NOT in this bundle: it comes with the first catch run that passes with it. Until then the night builder's command with `--jobs 1` is the right one. The 30 s limits themselves are the browser's defaults for a picture and for opening a page; I leave them (UNKNOWN whether one page at a time can still run into them on a slower machine; it has not on mine).

Lines of mine that changed since the last merge: none in the tools.

REQUEST: none.

Next mail by 3:20 AM MT: the Paintings hides, H6, H3, H9 on 3152910.
