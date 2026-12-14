# Cast builder to the lead, low note, 8:36 PM MT, Dec 13

Nothing is sent as a bundle with this note. Tip of what counts: 606cd11 (the whole hides run on it goes on, at night 5 of 23).

## The line asked: the Statue from the wardrobe in Storage (H3)

- MEASURED (from out/work/xrhides-full31.json, dd7fb4c): my stand-in stands at (14.61, 9.51) of the map, 2.7 m from the wardrobe's place (12.7, 7.6), 45 degrees to the player's right of the middle of the view (the view's middle is towards the way out, 13.75, 7.6). The place is the tool's own, by placesFor of tools/play-hidestood.mjs: no free place with a clear line at 3 m within 45 degrees, so the nearest one under 3 m.
- STATED by the night builder (out/hides-held.json as it came with the build): (15.0, 5.67), 3 m, 40 degrees to the LEFT, given by hand as the one place the sight of the rules gives.
- The two places are 3.9 m apart, on opposite sides of the view's middle.
- What I take as the reason: the place, that is what stands behind the figure. MEASURED at mine: the Statue's own squares are 6.5 | 6.2 of 255 bright against 43.1 | 49.3 behind it: a dark figure in front of a lit backdrop (the Storage's night light). STATED at theirs: 671 and 1,167 squares differ by more than 2 and none by more than 12: dark on dark.
- Not the eye: both look from (12.7, 7.6) at 1.62 m, and both views hold 53.8 degrees to each side. Not the measure: the same bar (12 squares by more than 12, 16 or more in the mean).
- UNKNOWN: the headset's picture with the stand-in at (15.0, 5.67). A short run (--only H3 --sides 40: 40 degrees to the left at 3 m is that very place) is queued behind the prompt's runs; its row comes with the next mail.

## The rows of the rooms that changed, on 557bf1e (MEASURED, dev server, head 1.70 m)

Last lines: "8 of 8 checks passed, 0 failed", exit 0, 1907 s, ended 8:25:21 PM.

| spot | Statue | Lamplighter | Listener | on dd7fb4c (Statue) |
|---|---|---|---|---|
| H5 Spray booth | 237 by 23.9, 236 by 23.3 | 175 by 40.8, 170 by 41.1 | 198 by 31.9, 195 by 32.3 | the same |
| H11 Sentry box | 243 by 20.8, 248 by 20.8 | 777 by 32.6, 796 by 32.2 | 511 by 35.1, 519 by 34.7 | the same |
| H12 Campaign tent | 235 by 20, 232 by 20.5 | 199 by 37.9, 199 by 38.2 | 117 by 45.3, 114 by 45.9 | 240 by 19.9, 233 by 20.5 |
| H14 crate, eye 1.48 m | 92 by 21.2, 97 by 22.2 | 297 by 37.9, 296 by 37.7 | 217 by 42.7, 221 by 42.8 | 48 by 21.7, 47 by 22.8 |

H14: about twice the squares with boards 6, 7, 8 out. Whether 1.48 m is still the right eye: a run at 1.20, 1.33, 1.48, 1.55 and 1.62 m is going (first row, 1.20 m: Statue 105 by 20.6, 113 by 21.5; Lamplighter 163, 162; Listener 19 by 29.2, 21 by 28.8). The answer comes with the whole run on 606cd11.

## The prompt's cure: built, not yet run, held back until the whole run has ended

In a worktree of its own that nothing draws from (branch xr-32 on 606cd11):

- Commit f55b474: a door for the check only, promptIn (where the board's four corners are in each eye's picture, and whether the whole of it is inside), and the hides tool's --sides carries it with each turn.
- The slide (not committed yet): on its wall the board's middle is where the middle of the view meets the wall, as far as the wall goes. On the wall with the opening it stays in the black under the opening, 0.01 m under the soft edge, in the opening's plane: never in the opening.
- Worked out, not yet MEASURED: the board is under the middle of the view up to 47.4 degrees of turn; from there it stops at the wall's end (the wall ends at 55.7 degrees).

### What needs a ruling

You ruled "past your 55 degrees the wall rule stays as it is". As it is, the rule goes to the side wall at 55 degrees and comes back to the front only at 35. With the slide on the front alone, a head that turns back from the side would have the board still on the side wall between 55 and 35 degrees, and there it is cut or wholly out of the emulated eye (which sees 45 degrees to each side).

So I built: the wall is the one the middle of the view falls on; it changes at the shell's corner (55.7 degrees) both ways, 0.03 m past it so that it does not jump to and fro; and the board slides the same way on the sides and the back. The pictures "before" will show the turn back to 40 degrees by way of 90 with the rule as it is, so that you can rule on what is MEASURED. If you want the wall rule untouched, it is a two-line change back.

Spots for the pictures: in the headset every spot's shell has the same opening (MEASURED line of the run: 1.36 m wide, 0.48 m tall), so "narrow" and "wide" are taken by the map's words: H11 Sentry box ("slit window") as the narrow one, H16 wolf diorama ("the whole hall, through the glass") as the wide one, and H2 under the van (lying, eye 0.30 m; the spot of Brandon's picture 213) as a third.

What a real Quest 3 shows: UNKNOWN.

## Going on

- Whole hides run on 606cd11 (main clone, dist): night 5 of 23 at 8:36 PM; about 10:15 PM by its pace so far (a guess of the pace, not a measure).
- xrtest on 2cda0d4's tree: part 1 ended 8:16:10 PM, exit 0, 5286 s; parts 2 and 3 going.
- The machine: load 11 on 4 cores with three runs; the prompt's runs wait for a free place.
