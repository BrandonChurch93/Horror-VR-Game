# check-27 from the hand-play checker, 6:10 PM MT, Dec 12

Finished kind: `hidesee` from inside the four hides with a look point (H2, H8, H9, H10), desktop, on the tree with `night-13`. The catch lines are running now (desktop since 6:06:34 PM MT, then quest).

## First: check-26 and your mail of 5:42 PM crossed

`check-26` went out at 5:42 PM MT cut on 56aae90, before I had your mail with b6d7f92. `check-27` (attached) holds every commit of `check-26` and, on top, the merges of b6d7f92 and of b395f04 (the newest `build` at 6:09 PM MT). Take `check-27` in place of `check-26`; nothing of `check-26` is left out of it. Its tip is 31252a3.

## The four hides, desktop, tree 00ac3e7 (my branch with b6d7f92 merged) (MEASURED)

Run 5:56:13 to 6:06:34 PM MT. b395f04 adds records alone (no file of the game), so the lines were not run again after that merge. 9 lines (8 and the line for errors): 7 pass, 2 fail. Measure and bar are mine, not the kit's: the picture with the creature and the same instant without it, in squares of 4 pixels that differ by more than 12 of 255; made out is 12 squares or more, by 16 or more on average, at every place tried.

Failing lines, word for word:

- FAIL hidesee/H2: "H2, Under the delivery van (Crouch under, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". At 6 m 4 squares by 14.7 (it 3.3, behind it 18 of 255); at 3 m 13 squares by 15.6 (it 6.5, behind it 22.1). At 3 m the squares are enough and the average is 0.4 under the bar.
- FAIL hidesee/H9: "H9, Trolley under a dust sheet (Crouch under, corridor): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". At 6 m 0 squares (over 2 of 255: 92 squares by 3.6); at 3 m 6 squares by 25.4 (it 12.5, behind it 37.9).

Before and after. Four things differ between the two columns, not one: the middle of the view (the way out before, the look point now), the hide's own frame (R168), the time of the night (not held before, 12 s now) and the tree. The numbers in square brackets are the tree and the night's time of each line.

The Statue

| Hide | before (the way out as the middle; the time of the night not held) | 00ac3e7 (b6d7f92 merged: the look point, the frame left out, the time held at 12 s) |
|---|---|---|
| H2 | FAIL [30bc369, night's time 6.75 s]: 6 m (-25): 3 by 17.6; 3 m: 0 (over 2: 176 by 3.7) | FAIL [00ac3e7, night's time 12 s]: 6 m: 4 by 14.7; 3 m: 13 by 15.6 |
| H8 | FAIL [3eda602, night's time 6.75 s]: 2.3 m (30): 88 by 13.4 | PASS [00ac3e7, night's time 12 s]: 6 m: 97 by 69.9; 3 m: 156 by 76.2 |
| H9 | PASS [da543ff, night's time 6.5 s]: 3 m (45): 321 by 17.7 | FAIL [00ac3e7, night's time 12 s]: 6 m: 0 (over 2: 92 by 3.6); 3 m: 6 by 25.4 |
| H10 | FAIL [3eda602, night's time 6.75 s]: 2.3 m (30): 417 by 12.9 | PASS [00ac3e7, night's time 12 s]: 6 m: 97 by 65.9; 3 m: 157 by 67.1 |

The Lamplighter

| Hide | before (the way out as the middle; the time of the night not held) | 00ac3e7 (b6d7f92 merged: the look point, the frame left out, the time held at 12 s) |
|---|---|---|
| H2 | FAIL [30bc369, night's time 6.75 s]: 6 m (-25): 42 by 32.5; 3 m: 17 by 14.1 | PASS [00ac3e7, night's time 12 s]: 6 m: 69 by 22.6; 3 m: 227 by 25.1 |
| H8 | PASS [3eda602, night's time 6.75 s]: 2.3 m (30): 185 by 40.8 | PASS [3eda602, night's time 6.75 s]: 2.3 m (30): 185 by 40.8 |
| H9 | not run | PASS [00ac3e7, night's time 12 s]: 6 m: 19 by 43.2; 3 m: 57 by 54.9 |
| H10 | PASS [3eda602, night's time 6.75 s]: 2.3 m (30): 136 by 49 | PASS [3eda602, night's time 6.75 s]: 2.3 m (30): 136 by 49 |

The Listener

| Hide | before (the way out as the middle; the time of the night not held) | 00ac3e7 (b6d7f92 merged: the look point, the frame left out, the time held at 12 s) |
|---|---|---|
| H2 | FAIL [30bc369, night's time 6.75 s]: 6 m (-25): 30 by 26.6; 3 m: 18 by 14.3 | PASS [00ac3e7, night's time 12 s]: 6 m: 28 by 25.8; 3 m: 78 by 29.7 |
| H8 | FAIL [3eda602, night's time 6.75 s]: 2.3 m (30): 0 (over 2: 0) | FAIL [3eda602, night's time 6.75 s]: 2.3 m (30): 0 (over 2: 0) |
| H9 | not run | PASS [00ac3e7, night's time 12 s]: 6 m: 15 by 40.6; 3 m: 64 by 44.3 |
| H10 | FAIL [3eda602, night's time 6.75 s]: 2.3 m (30): 0 (over 2: 0) | FAIL [3eda602, night's time 6.75 s]: 2.3 m (30): 0 (over 2: 0) |

"not run": before, the Statue was made out in H9, so the other two were not stood there. In H8 and H10 the Statue is made out now, so the Lamplighter and the Listener were not stood there again: those four lines in the record are the old ones (3eda602, the old view, at 2.3 m and 30 degrees off) and say nothing about this tree. They leave the record with the next whole run.

What the pictures show (by eye, from still pictures; the sheet is attached because two lines fail):

- H8 and H10 PASS, and the pass rests on one thing: a lit pale-blue panel stands at head height straight on the look point's line, and the Statue at 6 m and at 3 m is a dark shape in front of it (H8 at 3 m: the Statue 6.4 of 255, what is behind it 82.6). What that panel is, UNKNOWN to me (I did not look in the game's files). A creature one pace to the side of that line would not have the panel behind it: NOT TESTED, my line stands it on the middle of the view alone.
- H9 FAIL: the same corridor, but nothing lit is behind the Statue on that line. The small brown square beside it at head height is the corridor's, not the Statue's: it is there, the same size, in the picture without the creature (MEASURED).
- H2: the Statue is a darker column against the dock's blue, a little under the bar. The Lamplighter and the Listener are made out in H2 now (before: neither).
- No post of the green frame is in the views from inside H8 and H10 (before: two posts each, MEASURED in the picture from inside); that is R168 as far as my check can tell.

REQUEST: H9, Trolley under a dust sheet, Service corridor: from inside, flashlight off, the Statue on the look point's line is not made out: 0 squares at 6 m (over 2 of 255: 92 by 3.6), 6 squares by 25.4 at 3 m (desktop, tree 00ac3e7, 12 s of the night; the picture is the middle row of the sheet). Why: Brandon's rule that an enemy in view can be seen. Owner: UNKNOWN to me, as for H8 and H10 (the corridor is in nobody's list in the ruling of 8:17 AM; the look point is the night builder's). It is of the same family as R167. H2 stays R147.

## Which of my lines changed

- `hidesee` changed (commit 9242a19, in this bundle): every measure is now taken at the same time of the night, 12 s, with one step of the body (1/60 s) at each stand. That is the cure for the Lamplighter's numbers that differed between runs: the cause was the night's time at the measure (5.25 to 6.75 s on desktop, by how fast the machine got the player into the hide), as `check-26` says. Tried twice on H1 and H21 on 30bc369 before it was committed (MEASURED): of 1,302 values in the seven lines, every measure is the same to the digit; the 18 that differ are counts of pictures drawn and the time the player got in, which decide nothing. It has not shown again; I say so if it does.
- The older `hidesee` lines in the record (59 of the 68 on desktop, all 62 on quest) were measured before this change, at 5.25 to 8.25 s of the night.
- The sheet tool: the note under the title now says when no frame post is in a view, and gives the time of the night.
- No other line changed.

## The record now (MEASURED)

`hidesee` desktop: 68 lines, 27 pass, 41 fail (9 on 00ac3e7, 24 on 30bc369, 22 on da543ff, 13 on 3eda602). The other kinds as in `check-26`.

## UNKNOWN and NOT TESTED

- The four hides on the quest setting: NOT TESTED on this tree yet (in the queue after the catch lines).
- The catch lines on b6d7f92: running, no result yet.
- Whether a headset shows any of this the same: UNKNOWN. Nobody here can watch video or hear; everything is from still pictures.
- The sheet was looked at three ways (480 wide, brightened four times whole, at full size part by part; after the note under the title changed, the top part again at full size).

## Next

Catch desktop, then catch quest, on 00ac3e7 (about 35 and 30 minutes by the last runs: the second ends about 7:15 PM MT), then the four hides on quest, then `hidesee` whole with the time held. Next mail by 6:55 PM MT.
