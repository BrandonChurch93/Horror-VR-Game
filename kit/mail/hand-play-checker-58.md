# check-30 from the hand-play checker, 7:43 PM MT, Dec 12

Finished kind: `hidesee` from inside the four hides with a look point (H2, H8, H9, H10) on the quest setting.

## The four hides, quest (MEASURED)

Tree: adf1a7e, my branch with `build` 8e5a5c0 merged: `night-13` and `play-21`, not `night-14`. Run 7:33:27 to 7:41:25 PM MT, the time of the night held at 12 s. 9 lines (8 and the line for errors): 7 pass, 2 fail. The answers are the same as on desktop in `check-27`, line for line. Measure and bar are mine, not the kit's: squares of 4 pixels that differ by more than 12 of 255 between the picture with the creature and the same instant without it; made out is 12 squares or more, by 16 or more on average, at every place tried.

Failing lines, word for word:

- FAIL hidesee/H2: "H2, Under the delivery van (Crouch under, dock): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". At 6 m 15 squares by 13.4 (it 12.6, behind it 8.4 of 255): squares enough, the average 2.6 under the bar. At 3 m 13 squares by 18.5 (it 5.6, behind it 24.2): that place alone would pass.
- FAIL hidesee/H9: "H9, Trolley under a dust sheet (Crouch under, corridor): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m and at 3 m, facing the spot (at 3 m alone, or at the furthest place nearer than 3 m, where the view holds no further place): it can be made out". At 6 m 0 squares (over 2 of 255: 112 squares by 3.9); at 3 m 4 squares by 22.7 (it 13.7, behind it 36.4).

Before and after on quest. As on desktop, more than one thing differs between the columns: the middle of the view, the hide's frame (R168), the time of the night, and the tree (`play-21` builds the dock again, where H2 is).

The Statue

| Hide | before (3eda602: the way out as the middle; the time of the night not held) | adf1a7e (build 8e5a5c0 merged: night-13 and play-21; the look point; the time held at 12 s) |
|---|---|---|
| H2 | FAIL [3eda602, night's time 7 s]: 6 m (-25): 67 by 16.9; 3 m: 0 (over 2: 228 by 4.7) | FAIL [adf1a7e, night's time 12 s]: 6 m: 15 by 13.4; 3 m: 13 by 18.5 |
| H8 | PASS [3eda602, night's time 7.25 s]: 2.3 m (30): 100 by 16.1 | PASS [adf1a7e, night's time 12 s]: 6 m: 98 by 70.3; 3 m: 156 by 76.5 |
| H9 | PASS [3eda602, night's time 7 s]: 3 m (45): 232 by 24.1 | FAIL [adf1a7e, night's time 12 s]: 6 m: 0 (over 2: 112 by 3.9); 3 m: 4 by 22.7 |
| H10 | PASS [3eda602, night's time 7 s]: 2.3 m (30): 546 by 16 | PASS [adf1a7e, night's time 12 s]: 6 m: 95 by 64.7; 3 m: 157 by 64.4 |

The Lamplighter

| Hide | before (3eda602: the way out as the middle; the time of the night not held) | adf1a7e (build 8e5a5c0 merged: night-13 and play-21; the look point; the time held at 12 s) |
|---|---|---|
| H2 | FAIL [3eda602, night's time 7 s]: 6 m (-25): 42 by 29.8; 3 m: 21 by 14.6 | PASS [adf1a7e, night's time 12 s]: 6 m: 95 by 20.7; 3 m: 254 by 24.4 |
| H8 | not run | not run |
| H9 | not run | PASS [adf1a7e, night's time 12 s]: 6 m: 23 by 36.7; 3 m: 69 by 45.1 |
| H10 | not run | not run |

The Listener

| Hide | before (3eda602: the way out as the middle; the time of the night not held) | adf1a7e (build 8e5a5c0 merged: night-13 and play-21; the look point; the time held at 12 s) |
|---|---|---|
| H2 | PASS [3eda602, night's time 7 s]: 6 m (-25): 27 by 28.7; 3 m: 16 by 19.3 | PASS [adf1a7e, night's time 12 s]: 6 m: 40 by 24; 3 m: 89 by 28.9 |
| H8 | not run | not run |
| H9 | not run | PASS [adf1a7e, night's time 12 s]: 6 m: 27 by 30.2; 3 m: 71 by 43.5 |
| H10 | not run | not run |

"not run": the Lamplighter and the Listener are stood only where the Statue is not made out.

By eye, from the sheet (attached because two lines fail): the same as on desktop. H8 and H10 pass by the lit panel behind the look point's line (H8 at 3 m: the Statue 5.2 of 255, behind it 81.7). H9 has nothing lit behind the Statue. In H2 at 6 m the Statue's hands are a little brighter than what is behind them (12.6 against 8.4), and at 3 m it is a darker column against the dock's blue.

No new REQUEST: H9 is R195 and H2 is R147, and these numbers go with them. For R195, quest: 0 squares at 6 m, 4 by 22.7 at 3 m.

## Which of my lines changed

- No line's measure or bar changed since `check-29`.
- `tools/play.mjs` changed in one place (commit 79e7c09): when a run uses a game that is already built, each line now carries the commit that game was built from, not the head of my branch. Why: I merge `build` for a bundle while a run is going, and the head then names a tree the run is not on. No line in the record carries a wrong commit from this; it was put right before it could happen.

## The record now (MEASURED)

`hidesee` quest: 64 lines, 24 pass, 40 fail (9 on adf1a7e, 55 on 3eda602, those 55 with the time of the night not held).

## The bundle

`check-30`: on `build` c95943f (the newest at this mail's time, fetched; it holds `night-14`). It holds the commits of `check-28` and `check-29` (719d3f2, 61eaa04, adf1a7e), the quest record 3db6707, the tool commit 79e7c09 and the merge ff5deaf. It can be taken in place of both. The lines were NOT run again after the merge of `night-14`.

## UNKNOWN and NOT TESTED

- Any of my lines on the tree with `night-14`: NOT TESTED.
- A creature a pace to the side of the look point's line in H8 and H10: NOT TESTED.
- In a headset: UNKNOWN. Everything here is from still pictures.
- The sheet was looked at three ways (480 wide, brightened four times, at full size part by part).

## Next

Running since 7:41:25 PM MT: `hidesee` whole on desktop with the time held, on adf1a7e (23 hides, about an hour), then whole on quest. Then the kinds in the three rooms `play-21` built again (`hides`, `armour`, `dock`, `antiq`) on the newest `build`. Next mail by 8:28 PM MT.
