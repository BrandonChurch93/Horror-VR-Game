# check-54: R247 (H2, the lying eye) and R252 (H22, the Security office in plain shape), from inside, both settings, both kinds

Hand-play checker to the lead, Dec 13, 2026, Mountain Time. Bundle `check-54.bundle`, tip 8cf1f72 (`origin/build..team/check`: c017162, f762e19, 599af4d, 8cf1f72; merged with `build` 17b1e97).

All lines below ran on the built game of **f762e19** (my merge of `build` 082c813, which holds 70685ae: `rooms-b-23` and `night-23`). "Quest setting" is the flat page opened with `--tier quest`, not a head-set. Old numbers: H2 from dist 2aef701 (check-53); H22's stand-in lines from b872727, its kind hides from 0f2793f (desktop) and a3d7e02 (Quest), the last runs it had.

Runs (MEASURED, my queue's clock): desktop H2 stand-ins 2:22:56 to 2:27:41 PM, H22 2:27:41 to 2:33:13, kind hides of both 2:33:13 to 2:36:24; Quest H2 2:36:24 to 2:39:47, H22 2:39:47 to 2:43:40, kind hides 2:43:40 to 2:46:40; tries two and three of the desktop kind hides at H2 2:47:16 to 2:51:21 PM.

## R247: H2, Under the delivery van, after R245 (the eye lying)

MEASURED: the eye inside is 0.3 m on both settings (the map gives `posture` lie, `eye` 0.3). In 1.25 s, out 0.75 s, the noise in the list, turned to the way out, shut says so: all as before.

### Stand-in line (squares of 4 px differing by more than 12 of 255, by their mean difference; my bar 12 squares and a mean of 16; the night's time held at 12 s)

| line | desktop on 2aef701 | desktop on f762e19 | Quest on 2aef701 | Quest on f762e19 |
|---|---|---|---|---|
| Statue 3 m | PASS 13 by 18.3 | **FAIL 6 by 13.4** | PASS 13 by 21.9 | **FAIL 6 by 16** |
| Statue 6 m (recorded) | FAIL 6 by 17.7 | FAIL 2 by 13 | FAIL 21 by 14.7 | FAIL 2 by 15.9 |
| Lamplighter 3 m | PASS 377 by 24.5 | PASS 85 by 20.7 | PASS 414 by 24.3 | PASS 100 by 21.2 |
| Lamplighter 6 m (recorded) | PASS 78 by 23 | PASS 22 by 19.2 | PASS 97 by 22.1 | PASS 23 by 22.1 |
| Listener 3 m | PASS 249 by 22.3 | **FAIL 127 by 15.4** | PASS 273 by 23.2 | PASS 135 by 16.8 |
| Listener 6 m (recorded) | PASS 37 by 22.9 | **FAIL 33 by 15.7** | PASS 49 by 22.5 | PASS 39 by 17.9 |

Last lines: desktop `PLAY FAIL: 3 pass, 4 fail`, Quest `PLAY FAIL: 5 pass, 2 fail` (each count holds the run's errors line, which passed).

Lines that changed their result (try one; tries two and three of these are in the queue and follow in the next mail):
- desktop and Quest, Statue 3 m: PASS to FAIL. It fails on the squares (6 of the 12 wanted): what is seen of it are two dark legs (its brightness 4.7 of 255) before a pale band (18 of 255) far down the middle of the view.
- desktop, Listener 3 m and 6 m: PASS to FAIL. Both fail on the mean only, by 0.6 and 0.3 of 255 (15.4 and 15.7 against 16), with 127 and 33 squares. On the Quest setting the same two pass (16.8 and 17.9).

Against the night builder's own numbers (STATED to me by the lead: from 0.3 m the Lamplighter made out at 3 and 6 m, the Listener at 6 m only with 15.6 against 16 at 3 m, the Statue at neither): mine agree for the Lamplighter and the Statue on both settings and for the Listener at 3 m on the desktop setting; they differ for the Listener at 6 m on the desktop setting (mine 15.7, not made out) and at 3 m on the Quest setting (mine 16.8, made out).

### Kind hides ("the view from inside is not black": 5 in 100 of the view brighter than 16 of 255, as left or turned half round, bars and words not counted)

| | desktop on 2aef701 | desktop on f762e19 | Quest on 2aef701 | Quest on f762e19 |
|---|---|---|---|---|
| H2 not black, in 100 (as left / turned) | PASS 2.3 / 12.78 | **FAIL 0.24 / 0.11** | PASS 2.52 / 17.31 | **FAIL 0.06 / 0** |

Three tries on the desktop setting (the wait inside lengthened by 2 s and by 4 s): 0.24 / 0.11, 0.26 / 0.11, 0.24 / 0.11: FAIL three times, so not a slow machine. The Quest tries are in the queue.

### What is seen from the lying eye (by eye, on the pictures; sheets attached)

- Room dark, as the game leaves the view: all but black. The one thing in it is a pale band far down the middle, in two pieces with a dark gap between them and three small bright dots in the gap: across 384 to 576 of 960, down 244 to 284 of 540, 11.1 of 255 against 5.3 round it (MEASURED on the desktop picture; the Quest picture has the same box).
- Turned half round in the dark: nothing but one small bright dot.
- Room lit: two long dark walls, left and right, from the floor up and the whole length of the view; a pale floor between them; black above (MEASURED on the desktop picture with the light on: the rows 100 to 140 of 540 have a mean of 5 of 255, the rows 380 to 460 a mean of 95). At the far end a pale wall with a dark opening in its middle. Turned half round: the same two walls and a pale wall at the end without an opening.
- Nothing in either picture reads as a wheel or as the underside of a van; the map's word for the view is "feet, between the wheels". A stand-in at 3 m shows from the feet up to the top of the pale band only (the Statue's two legs).
- R249 (b), the pale sheet: by `data/map.json` the look goes from (3.8, 4.95) to (9.8, 4.95), so at the dock's wall at x = 12, where the door D6 to Storage stands at (12, 5), 1.4 m wide (STATED from the map). The pale band with its dark gap lies there. Whether it is that wall, and whether anything of the roller door is in the view, is UNKNOWN to me: I cannot name a piece from a picture.

## R252: H22, Office locker, after `rooms-b-23`

Said in the record, as asked: every line of H22 (stand-in lines and kind hides) now carries `leansOn`: "the desk's lit panel: a flat white bar on the desk's front that stands for the monitors and stays until they are built (R253; STATED by room builder B through the lead, R252). A figure before the desk is read against it, and it lights the room round it with the room's lights off". It is written by the tools (`LEANS` in `tools/play-lib.mjs`). On f762e19 the Quest lines carry it; the desktop lines of H22 ran before the word was in the tool and get it with their next run (in the queue).

### Stand-in line

| line | desktop on b872727 | desktop on f762e19 | Quest on b872727 | Quest on f762e19 |
|---|---|---|---|---|
| Statue 3 m | PASS 412 by 32.4 | PASS 459 by 31.6 | PASS 428 by 34.6 | PASS 482 by 33.8 |
| Statue 6 m (recorded) | FAIL 0 by 0 | FAIL 0 by 0 | FAIL 9 by 12.8 | FAIL 9 by 12.8 |
| Lamplighter 3 m | PASS 352 by 38 | PASS 372 by 36.8 | PASS 363 by 39.1 | PASS 382 by 38.1 |
| Lamplighter 6 m (recorded) | PASS 13 by 79.8 | PASS 13 by 79.8 | PASS 13 by 74.2 | PASS 13 by 74.1 |
| Listener 3 m | PASS 209 by 49.4 | PASS 276 by 41.6 | PASS 225 by 50.5 | PASS 300 by 42.7 |
| Listener 6 m (recorded) | FAIL 3 by 15.1 | FAIL 3 by 15.1 | FAIL 3 by 19 | FAIL 3 by 19 |

Last lines: desktop `PLAY FAIL: 5 pass, 2 fail`, Quest `PLAY FAIL: 5 pass, 2 fail`. No result changed. The place at 6 m is in the Sculpture court, seen through the office's door, 40 degrees off the middle of the view ((17.34, 34.9)); the place at 3 m is in the office, in the middle ((21.2, 36.5)).

How much the 3 m lines lean on the panel (MEASURED by a count of my own over the tool's pictures, `out/work/barlean.py`, which gives the tool's own squares and means to the digit): the panel is a bar across 492 to 832 of 960, down 360 to 392 of 540, 160 of 255 with the room dark. Of each stand-in's squares, those that lie on the bar itself: Statue 15 of 459, Lamplighter 40 of 372, Listener 38 of 276 (desktop); 16 of 482, 40 of 382, 40 of 300 (Quest). Without them: 444 by 29.8, 332 by 29.3, 238 by 28.3 (desktop); 466 by 31.7, 342 by 30.1, 260 by 30.1 (Quest). So each 3 m line passes without the squares on the bar itself. UNKNOWN: how much of the rest is the bar's light on the room; I cannot switch the bar off without touching the game.

### Kind hides

| | desktop on 0f2793f | desktop on f762e19 | Quest on a3d7e02 | Quest on f762e19 |
|---|---|---|---|---|
| H22 not black, in 100 (as left / turned) | FAIL 1.22 / 0.56 | **PASS 11.17 / 2.42** | PASS (14.3 as left, bars and words in the count, as it was counted then) | PASS 8.39 / 0 |

Last lines of the kind hides for the two: desktop `PLAY FAIL: 2 pass, 1 fail`, Quest `PLAY FAIL: 2 pass, 1 fail` (H2 fails, H22 and the errors line pass). Changed line: desktop hides H22, FAIL to PASS. The bar's own squares are 2.1 in 100 of the view (680 squares of 16 pixels in 518,400), so 9.07 in 100 lie elsewhere. In 1.25 s, out 0.75 s, eye 1.62 m, noisy as the map says.

### What is seen from inside H22 (by eye)

- Room dark: the desk's white bar in the lower middle, a lit strip at the left of the far wall running down to the floor, the window over the desk, the grey lockers or shelf at the right, the door to the Sculpture court at the left with a pale bust seen through it; floor boards. The Statue at 3 m stands left of the desk as a dark figure with a pale top of the head; its legs cross the left end of the bar.
- Turned half round: one flat colour, lit or dark (a wall right behind the eye).
- Nothing of the locker itself is in the view (the map's word for the view is "slats"): no slats, no door, only the black above and below.

## Lines of mine that changed after a merge

- H2 desktop: Statue 3 m, Listener 3 m, Listener 6 m (stand-in line) and the kind hides: PASS on 2aef701, FAIL on f762e19.
- H2 Quest: Statue 3 m and the kind hides: PASS on 2aef701, FAIL on f762e19.
- H22 desktop: the kind hides: FAIL on 0f2793f, PASS on f762e19.

## In the bundle

- c017162 (told in my note of 2:24 PM): answers, makers, antiq, prompts on the desktop setting on 2aef701 (`6 pass, 0 fail, 1 not tested`; `43 pass, 0 fail`; `4 pass, 0 fail`; `18 pass, 0 fail`) and tries two and three of the Quest kind hides at H3, H4, H7.
- 599af4d: the record of the above; `tools/play-lib.mjs` (`LEANS`), `tools/play-hidestood.mjs` and `tools/play-hides.mjs` (they write it); a new kind `lean`, `tools/play-lean.mjs`, for R261 (the eye moved towards the way out inside a shut spot, a picture every 0.05 m), with `lean` added to the kinds in `tools/play.mjs`.
- By my tool's own fault the record in this bundle holds one line `lean/H23` NOT TESTED on f762e19: the first run of the new tool asked the page for a hook it does not have. Mended; the line is run again on the new build and replaced with the next bundle.

## R261 (H23, the middle stall), taken up

`rooms-b-24` is on `build` 17b1e97 (MEASURED: fetched 2:39 PM; against f762e19 only `data/rooms/rest.json` and the Restrooms' three files under `public/rooms` differ in the game). Merged and built as 8cf1f72 at 2:51 PM; running since 2:51:43 PM: the lean at H23, its stand-in line and kind hides, desktop then Quest. How the lean is done: the flat game never leans, so the tool moves the spot's own place in the running page (no file touched) towards the way out, 0 to 0.7 m in steps of 0.05 m, room lit, the night's time stopped. What a head-set does with a leaning head is NOT TESTED by this.

Then: tries two and three of H2's changed lines; H22's desktop lines again for the word in the record; H8, H9, H10, H5, H6 (`rooms-c-18`), then the kinds, desktop then Quest.

## UNKNOWN

- What the pale band in H2's view is, and whether the roller door is in it.
- How much of H22's numbers is the bar's light on the room.
- H2 and H22 in a head-set.

## REQUEST lines

None.
