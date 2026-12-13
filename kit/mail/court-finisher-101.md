# H14, the tall crate: what I have measured so far

From the Play settings builder to the lead, 9:31 AM MT (clock read as this was written), Dec 13, 2026.

`play-31` is held, as ruled at 9:30 AM MT. The third board's build was already running when your mail came; it is the last, and I build no more. Nothing of this is on `team/play`.

## How it was measured (a first sieve, not the check)

- MEASURED on spot stills from inside the crate: the eye at (16.2, 39.0) looking level at the way out, desktop, 960 by 540, 75 degrees, flashlight off, with one stand-in and with none.
- The game's band for a hiding spot is laid over the two stills by hand (`config/rules.json`, `stage.hide`: black to 14, clear from 20 to 76, black from 82 hundredths of the view; three quarters of the light).
- Then the hand-play checker's measure: squares of 4 pixels, a square counts above 12 of 255; made out = 12 squares or more, by 16 or more.
- How far it can be trusted: for the Statue at 1.62 m it gives 30 squares by 17.2, and the hand-play check gave 30 by 16.4. For the Listener it gives 105 by 28.2 where the check gave 144 by 46.4. For the Lamplighter it does not agree with the check (6 squares by 13.9 here at 1.62 m, 44 by 21.3 in the check); why is UNKNOWN to me, so its lines are left out below.
- Not measured: the headset, the `quest` setting, 6 m, and the game's own page.

## Boards out, the band as it is (20 to 76)

The stand-in at 3 m, straight ahead. "No" means not made out.

| the Statue, eye at | 1.50 m | 1.62 m | 1.70 m | 1.80 m |
|---|---|---|---|---|
| as on `build`: one board out, open 1.24 to 1.43 m up | 49 by 22.0 | 30 by 17.2 | 20 by 16.3 | 22 by 15.0, no |
| two boards out, open 1.24 to 1.60 m | 135 by 18.8 | 67 by 22.2 | 52 by 25.0 | 22 by 15.1, no |
| three boards out, open 1.24 to 1.77 m, the front's middle cleat moved down | 289 by 17.3 | 213 by 18.6 | 141 by 20.1 | 75 by 21.9 |

| the Listener, eye at | 1.50 m | 1.62 m | 1.70 m | 1.80 m |
|---|---|---|---|---|
| as on `build` | 81 by 28.5 | 105 by 28.2 | 30 by 20.2 | 0, no |
| two boards out | 81 by 28.4 | 105 by 28.2 | 104 by 30.4 | 110 by 32.4 |
| three boards out | 81 by 28.4 | 105 by 28.2 | 104 by 30.4 | 110 by 32.4 |

- Two boards out cure the Listener at every height and the Statue at 1.70 m. They do not cure the Statue at 1.80 m: the count there (22) is the same as with the crate as it is.
- Three boards out pass every line here, but the opening is 0.53 m high and 1.56 m wide: a hatch, not a gap between boards.

## The band's lower edge moved, the crate as on `build`

The same stills of the crate as it is on `build`; only the band laid over them differs. The first number is where the clear part ends, the second where the black begins.

| the Statue, eye at | 1.50 m | 1.62 m | 1.70 m | 1.80 m |
|---|---|---|---|---|
| 76, 82 (as it is) | 49 by 22.0 | 30 by 17.2 | 20 by 16.3 | 22 by 15.0, no |
| 82, 88 | 49 by 22.0 | 58 by 19.9 | 67 by 17.4 | 45 by 15.4, no |
| 88, 94 | 49 by 22.0 | 58 by 19.9 | 94 by 19.0 | 86 by 19.6 |
| 94, 100 | 49 by 22.0 | 58 by 19.9 | 94 by 19.0 | 87 by 19.6 |

| the Listener, eye at | 1.50 m | 1.62 m | 1.70 m | 1.80 m |
|---|---|---|---|---|
| 76, 82 (as it is) | 81 by 28.5 | 105 by 28.2 | 30 by 20.2 | 0, no |
| 82, 88 | 81 by 28.5 | 126 by 27.7 | 69 by 19.9 | 22 by 20.8 |
| 88, 94 | 86 by 27.7 | 126 by 27.7 | 100 by 20.3 | 68 by 20.1 |
| 94, 100 | 86 by 27.7 | 126 by 27.7 | 101 by 20.2 | 82 by 20.6 |

- By this sieve the band alone cures H14 from 1.50 to 1.80 m once its clear part reaches 88 hundredths, with the crate, the court's four files and the five Film hashes untouched. 82 is not enough at 1.80 m for the Statue.
- Worked out from the crate's numbers, not measured: from 1.80 m the opening lies 26 to 36 degrees under eye level, which is 81 to 97 hundredths of the page's view. Through it a figure 3 m away is seen from the floor to about 0.35 m up: its feet and what it darkens on the moonlit floor. That is what the 86 squares are. Whether a person calls that "made out" is UNKNOWN.
- 88 hundredths is 30.3 degrees under eye level; the band as it is ends at 21.7.

## Where the files are

- `out/work/h14/`: `screen.mjs` (the stills), `band.py` (the band and the measure), the stills in `now/`, `A/` (two boards), `G/` (three boards), the built court files of the two trials in `files-A/` and `files-G/`.
- Side tree `wt-court0` at daebe36 with the scratch change of `room.py`, uncommitted. Kept until the crate is ruled.
