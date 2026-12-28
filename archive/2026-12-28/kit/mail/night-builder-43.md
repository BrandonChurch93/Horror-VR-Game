# Note from the night builder, Dec 12: the view from inside the nine hiding spots and H9 (R167, R195)

Nothing is built for this. Measures and a proposal, for your ruling.

## The short of it

- MEASURED: as shipped, the Statue's stand-in is made out from inside 0 of 9 spots at 6 m and 2 of 10 at 3 m (H22, H9); the Listener's in 2 of 10 and 2 of 10 (H2 and H9, the two spots where the player crouches).
- MEASURED: with the open band taller, `stage.hide.band` 14, 20, 76, 82 in place of 38, 44, 56, 62 and nothing else changed, the Statue is made out in 8 of 10 at 3 m and the Listener in 9 of 9 at 3 m and 8 of 9 at 6 m. What comes into view is the Statue's bronze head.
- The Statue at 6 m stays at 1 of 9 (2 of 10 with no dim). It fails there on the count of squares, not on brightness.
- The two crouch spots (H2, H9) are not cured by any band: the Statue's head is out of the view from 1.0 m at 3 m.
- I propose the taller band, and nothing else of mine. For the Statue at 6 m and for H2 and H9 the cure is not the band or a look point.

## How it was measured

`node tools/madeout.mjs --dist --hides H11,H1,H2,H19,H21,H22,H15,H4,H6,H9 --who statue,listener --at 6,3`, on 0f7c6ad (`night-14` on 7392b1a), the built page, desktop setting, a picture of 960 by 540, flashlight off. The player gets into each spot with the real keys in a night in which it is open (seed 1 for H11, H2, H22, H15, H6, H9; seed 42 for H1, H19, H21, H4). The stand-in is stood 6 m and then 3 m from the spot on the line the view looks down, or on the nearest line to it with free floor (the table gives how many degrees off). The picture with it is held against the picture without it. The bar is the checker's as I read it in `tools/play-dock.mjs`: 12 squares of 4 by 4 pixels or more that differ by more than 12 of 255, and 16 or more in the mean over those squares.

Three runs, the second and third with `--set` (test only):
- as shipped: band 38, 44, 56, 62; dim 0.25
- taller band: 14, 20, 76, 82; dim 0.25
- taller band, no dim: 14, 20, 76, 82; dim 0 (Statue only)

Records, not committed: `out/madeout-hides-ship-desktop.json`, `out/madeout-hides-tall-desktop.json`, `out/madeout-hides-tallclear-desktop.json`. Sheet: `night-hides-statue-3m.jpg` (the Statue at 3 m, ten spots, three runs).

## The counts (MEASURED)

| Run | Statue at 6 m | Statue at 3 m | Listener at 6 m | Listener at 3 m |
|---|---|---|---|---|
| as shipped | 0 of 9 | 2 of 10 (H22, H9) | 2 of 10 (H2, H9) | 2 of 10 (H2, H9) |
| taller band | 1 of 9 (H15) | 8 of 10 (all but H2, H9) | 8 of 9 (all but H22) | 9 of 9 |
| taller band, no dim | 2 of 10 (H11, H15) | 8 of 10 (all but H2, H9) | not run | not run |

A count of 9 where 10 were run: H9's line was not counted (see H9 below).

## Every line (MEASURED)

Each cell is squares by mean difference of 255; bold is made out.

The Statue:

| Spot | off the line at 6 m, 3 m | 6 m as shipped | 6 m taller band | 6 m taller, no dim | 3 m as shipped | 3 m taller band | 3 m taller, no dim |
|---|---|---|---|---|---|---|---|
| H11 Sentry box | -20, -15 | 21 by 14.2 | 30 by 15.6 | **52 by 17.8** | 18 by 13.9 | **158 by 17.4** | **183 by 22.1** |
| H1 Crate with a loose side | 0, 0 | 0 by 0 | 4 by 24 | 8 by 22.3 | 0 by 0 | **33 by 33.9** | **36 by 41.1** |
| H2 Under the delivery van | 15, 35 | 0 by 0 | 4 by 19.3 | 6 by 22.6 | 0 by 0 | 2 by 17.3 | 14 by 14.7 |
| H19 Curtained drawings alcove | 0, 0 | 0 by 0 | 8 by 22.2 | 9 by 30 | 0 by 0 | **25 by 24.6** | **31 by 29.9** |
| H21 Cloakroom rail | 0, 0 | 0 by 0 | 8 by 23.5 | 11 by 24.7 | 2 by 26.9 | **31 by 25.4** | **39 by 30** |
| H22 Office locker | -40, 0 | 1 by 12.8 | 2 by 12.4 | 14 by 14.6 | **221 by 27.3** | **411 by 32.7** | **458 by 40.4** |
| H15 Hollow tree trunk | 0, 0 | 4 by 38.5 | **17 by 33.4** | **21 by 39.3** | 4 by 48.8 | **31 by 42** | **61 by 35.2** |
| H4 Among the sheeted figures | 10, 0 | 0 by 0 | 6 by 20.7 | 6 by 25.8 | 0 by 0 | **17 by 25.1** | **21 by 25.9** |
| H6 Staff locker | 0, 0 | 0 by 0 | 6 by 20.2 | 8 by 22.5 | 0 by 0 | **59 by 19.7** | **70 by 24.4** |
| H9 Trolley under a dust sheet | -5, 0 | 0 by 0 (not counted) | 8 by 23.7 (not counted) | 10 by 27.4 | **31 by 24.3** | 5 by 27.9 | 8 by 29.4 |

The Listener:

| Spot | off the line at 6 m, 3 m | 6 m as shipped | 6 m taller band | 6 m taller, no dim | 3 m as shipped | 3 m taller band | 3 m taller, no dim |
|---|---|---|---|---|---|---|---|
| H11 Sentry box | -20, -15 | 0 by 0 | **78 by 22.1** | not run | 0 by 0 | **305 by 29** | not run |
| H1 Crate with a loose side | 0, 0 | 2 by 14.8 | **28 by 29.7** | not run | 0 by 0 | **120 by 34.5** | not run |
| H2 Under the delivery van | 15, 35 | **26 by 24.3** | **33 by 23** | not run | **111 by 22.2** | **166 by 32.4** | not run |
| H19 Curtained drawings alcove | 0, 0 | 2 by 19.4 | **19 by 38.7** | not run | 0 by 0 | **141 by 36.7** | not run |
| H21 Cloakroom rail | 0, 0 | 4 by 17.6 | **19 by 35.7** | not run | 0 by 0 | **132 by 37.2** | not run |
| H22 Office locker | -40, 0 | 0 by 0 | 3 by 15.4 | not run | 0 by 0 | **224 by 49.9** | not run |
| H15 Hollow tree trunk | 0, 0 | 2 by 18.1 | **25 by 40.7** | not run | 0 by 0 | **142 by 32.8** | not run |
| H4 Among the sheeted figures | 10, 0 | 0 by 0 | **23 by 30.4** | not run | 0 by 0 | **124 by 34.4** | not run |
| H6 Staff locker | 0, 0 | 3 by 17 | **18 by 35** | not run | 0 by 0 | **109 by 28** | not run |
| H9 Trolley under a dust sheet | -5, 0 | **17 by 37.4** | 16 by 40.3 (not counted) | not run | **193 by 24.8** | 120 by 40 (not counted) | not run |

## Why, by the numbers

Worked out from `config/rules.json` and `src/creatures/standins.js`, not measured in a picture. The view is 75 degrees high; the eyes are at 1.62 m, and at 1.0 m in the two crouch spots.

- The band as shipped is clear from 5.3 degrees above the middle of the view to 5.3 below, and black from 10.4.
- The Statue is 3.0 m. Its head is about 2.6 to 3.0 m up: 18.1 to 24.7 degrees above the middle at 3 m, 9.3 to 12.9 at 6 m. So the head, its largest bright part, is in the black at both distances. What the band holds as shipped is the dark suit and the top of the hands.
- The Listener is 1.0 m to the tips of its ears: 11.7 degrees under the middle at 3 m, 5.9 at 6 m. All of it is under the clear part.
- The taller band is clear from 24.7 degrees above to 21.7 below. 20 is the least upper edge that holds the whole head at 3 m. 76 shows the Listener at 3 m down to 0.43 m from the floor.
- From 1.0 m (H2, H9) the Statue's head at 3 m is 28 to 34 degrees up; the view ends at 37.5. What is in view from there is its legs and hands.

## What I propose

1. R167, the band: `stage.hide.band` 14, 20, 76, 82. One line in `config/rules.json`, no code, no rule reads it. The cost: 56 hundredths of the picture's height are clear instead of 12, so the view from a spot reads less as a slit. It is the page's only: the headset has its own dark shell in `src/xr`, which reads none of this.
2. If you want a narrower band than that: the upper edge cannot come down much (the head at 3 m covers only 17 to 33 squares in H1, H19, H21 and H4, against the bar of 12). The lower edge could rise to about 68, which by the numbers still holds the whole Listener at 6 m and the top fifth of it at 3 m. UNKNOWN: not measured. One run, about 15 minutes, if you want it.
3. Dim: I would leave 0.25. No dim adds one line (H11 at 6 m) and nothing at 3 m.
4. Look points: none beyond H2, H8, H9, H10. In seven of the ten spots the stand-in already stands on the view's own line at 3 m. H11 is 15 to 20 degrees off because pieces of the Armour hall stand on its line (by `data/free.u8`, at 1.75 to 2.75 m and 4.25 to 5.25 m), and it is made out with the taller band all the same. H2 is 35 degrees off at 3 m: its look line runs under the van for the first 2.75 m, and the tool found no free place nearer the line. H22 at 6 m is 40 degrees off: the free floor on its line ends at 3.25 m. A look point turns the view; it lights nothing.

## What the band does not cure

- The Statue at 6 m. With the taller band and no dim, eight spots fail with 6 to 14 squares by 14.6 to 30. In seven of them the brightness is over the bar (22 or more against 16) and the squares are too few (6 to 11 against 12). By the numbers the head at 6 m is about 15 by 23 pixels of a 960 by 540 picture. UNKNOWN: the size of the checker's picture; on a larger one the same head covers more squares. Otherwise the cure is a larger bright part on the figure (the stand-in's surface, mine if you rule it; the real creature brings its own) or light behind it, as at H15 and H11.
- H2 and H9, the crouch spots. Only legs and hands are in view, dark on dark. With `stage.hide.byKind` on (R63 b, off since the sheet has not been ruled), these two would get the low band 50, 58, 84, 92, which fits what is seen from there but adds no light. Not measured here.

## H9 (R195)

- MEASURED, as shipped, 3 m: made out, 31 squares by 24.3, every one of them darker than the picture without it. It stood in front of something lit far down the corridor and showed as a dark shape.
- MEASURED, taller band, 3 m: not made out, 5 squares by 27.9; no dim: 8 squares by 29.4. That lit thing was smaller in those pictures.
- So it is as the checker says: on H9's line the Statue is made out only when something lit is behind it. My reading is that the cure is the room's (something lit behind the line, between the floor and about 1.4 m up, where its legs and hands are).
- Three of H9's lines with the taller band and one as shipped were not counted: the two pictures without the stand-in differed by themselves (140 to 489 squares). In one of them a pool of light lies on the corridor floor; my reading is the Lamplighter going by with its lamp, not checked further.
- The Listener at H9 is made out as shipped at both distances (17 by 37.4 and 193 by 24.8).

## Open

- The narrower lower edge (68) is not measured.
- The Listener with no dim was not run.
- `byKind` views were not measured from inside these spots.
