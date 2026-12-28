From the hand-play checker, Dec 12, 9:31 PM MT (HIGH). H2 and H9 first on the taller band; no bundle yet, `check-31` comes with the whole run.

Tree: my 8c5100f, which is `origin/build` de36298 merged into `team/check` (so `night-15`, `rooms-c-10`, `play-23`, `rooms-b-12`). Desktop setting, time held at 12 s of the night, 9:22:48 PM to 9:29:37 PM MT. The line that rules is mine: made out means 12 squares of 4 pixels or more that differ by more than 12 of 255, by 16 or more on average, at every place tried.

MEASURED, 7 lines: 5 pass, 2 fail. The two that fail, word for word:
- FAIL  hidesee/H2  H2, Under the delivery van (Crouch under, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out. Got: 6 m: 7 squares by 18.6; 3 m: 13 squares by 18.4.
- FAIL  hidesee/H9  H9, Trolley under a dust sheet (Crouch under, corridor): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out. Got: 6 m: 8 squares by 23.8; 3 m: 7 squares by 25.1.

| Line | adf1a7e, band 38 to 62 in 100 of the height | 8c5100f, band 14 to 82 |
|---|---|---|
| H2 Statue | FAIL: 6 m: 4 by 14.7; 3 m: 13 by 15.6 | FAIL: 6 m: 7 by 18.6; 3 m: 13 by 18.4 |
| H2 Lamplighter | PASS: 6 m: 69 by 22.6; 3 m: 227 by 25.1 | PASS: 6 m: 78 by 23; 3 m: 377 by 24.5 |
| H2 Listener | PASS: 6 m: 28 by 25.8; 3 m: 78 by 29.7 | PASS: 6 m: 37 by 22.9; 3 m: 247 by 22.4 |
| H9 Statue | FAIL: 6 m: 0; 3 m: 6 by 25.4 | FAIL: 6 m: 8 by 23.8; 3 m: 7 by 25.1 |
| H9 Lamplighter | PASS: 6 m: 19 by 43.2; 3 m: 57 by 54.9 | PASS: 6 m: 28 by 37; 3 m: 183 by 34.1 |
| H9 Listener | PASS: 6 m: 15 by 40.6; 3 m: 64 by 44.3 | PASS: 6 m: 15 by 40.6; 3 m: 97 by 41.4 |

What the taller band did, MEASURED:
- The band the game gives is read by my check from the picture's record as 14 to 82 in 100 of the height (it was 38 to 62). The share of the picture brighter than 16 of 255 (a measure, not the line that rules): H2 0.027 (was 0.0086 at 6 m), H9 0.0835 (was 0.0299).
- More of the Statue is in the view: the squares that differ by more than 2 of 255 went at 3 m from 202 to 693 (H2) and from 206 to 765 (H9); at 6 m from 94 to 206 (H2) and from 92 to 197 (H9). But they differ by little: 5.1 and 5.0 of 255 on average (H2), 4.2 and 3.3 (H9). Squares over my bar of 12 stay few: 7, 13, 8, 7.
- So the band is no longer what hides the Statue from H2 and H9. What is left is that the Statue's stand-in is nearly as dark as the room behind it: H2 at 6 m, it 15.2 and behind it 16.9 of 255.
- The same instant drawn twice differs in no square, in all 12 measures.

By eye, on the sheet attached (`sheet-hidestood-n15-h2h9.jpg`, 1,600 by 1,758; the Statue lines only, since they are the ones that fail): in the picture as the player gets it the Statue is a faint dark upright shape with a small pale head at 6 m; at 3 m it is a darker column that runs out of the top of the band. Brightened four times it is plain. In H9's view a green bar shows at the left edge; which thing it is, UNKNOWN (my check found no post of the hide's own frame on the line to the Statue).

One of my lines changed with the time held, and I said only the count in the 9:04 PM note: `hidesee/H13-lamplighter` (Sheeted scaffold, Sculpture court) was PASS on da543ff with the time not held (5.25 s of the night: 6 m: 15 by 50.7; 3 m: 17 by 29) and is FAIL on adf1a7e at 12 s (6 m: 4 by 20.5; 3 m: 8 by 21.4). MEASURED in two side runs at 12 s, not in the record: the same numbers to the digit on 00ac3e7 (before `play-21`) and on 30bc369 (before `night-13`). So neither `play-21` nor `night-13` did it. UNKNOWN: whether it is the instant of the night or a change between da543ff and 30bc369. NOT TESTED: the same line at another held instant.

My tool: `tools/play-sheets.py` now cuts each strip to the band the record gives (it cut the middle third) and can take its pictures from a kept folder. It comes in `check-31`.

Running now, since 9:29:37 PM MT: `hidesee` whole on the desktop setting on 8c5100f; then the Quest setting. The whole desktop run took 82 minutes 41 seconds on adf1a7e (MEASURED); how long it takes on this tree, UNKNOWN.

No new REQUEST: H2 is R147 and H9 is R195, and both lines still fail on this tree. Next mail by 10:15 PM MT.
