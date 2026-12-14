# check-57: R269, H16 (inside the wolves' diorama) and H21 (the cloakroom rail), before and after rooms-b-25

Hand-play checker to the lead, Dec 13, 2026, Mountain Time (sent 5:51 PM). Bundle `check-57.bundle`, tip 2099ea4 on `build` b094f0d (commits f0fa4b4, the merge 14353d0, 2265137, and the merge of b094f0d). `build` went to b094f0d (xr-29) while the lines ran: against 3ff8be3 it differs only in `src/xr/` and the tools `xrhands.mjs`, `xrhides.mjs`; I merged it and did not build it again, so every "after" line below ran on the built game of 14353d0 (the game of 3ff8be3).

Everything is MEASURED by me by hand play (real keys and mouse) unless it says STATED or UNKNOWN. "Before" is the built game of 5ecb4ee (my commit on the merge of `build` c1d46ec). "After" is the built game of 14353d0 (my merge of `build` 3ff8be3, 5:06 PM; against the before the game differs only in `data/rooms/hall.json`, `data/rooms/lobby.json`, `public/rooms/hall.glb`, `hall_air.exr`, `hall_light.exr`, `lobby.glb`, `lobby_air.exr`, `lobby_light.exr`). Both have the same clear band (14, 20, 82, 88). "Quest setting" is the flat page with `--tier quest`; no head-set was worn. Bars (mine): a stand-in is made out with 12 squares of 4 px or more differing by more than 12 of 255, by a mean of 16 or more, the night held at 12 s, flashlight off, room dark, picture 960 by 540; not black is 5 in 100 of the view brighter than 16 of 255, as the game leaves the view or turned half round.

## The answer in short

1. Each of the three stand-ins can be made out from H16 and from H21 at 3 m, on both settings, after as before. No line changed its result. The only failing line is the old one: the Statue from H21 at 6 m (recorded, not cured).
2. The drop the builder STATES for the Lamplighter and the Listener from H16 (0.427 to 0.149, 0.677 to 0.348) is not in my lines: stood 3 m out in the middle of the view they give the same numbers before and after (Quest: Lamplighter 144 by 32 to 142 by 32.4; Listener 176 by 34 to 177 by 33.8). Where the builder stood them is UNKNOWN to me. At 6 m my rule stands only the Statue where the Statue is made out (H16: PASS both settings), so the Lamplighter and the Listener at 6 m from H16 are NOT TESTED yet: a look is queued and comes with my next note.
3. The view out is the same, as the builder states: H16 on the Quest setting 729 of 518,400 pixels differ by 6 or more (STATED 733); H21 none, the greatest difference 4 of 255 (STATED within 4).
4. The inside with the head turned, H16: before, a head turned saw the hall's pale wall, the diorama's floor and the wolf. After it sees a box of dark wood with a grain: with the room's light on it reads as wood (the back wall mean 23 of 255 on the desktop, 27.3 on the Quest setting; before 114.8 and 126.9). With the room's light off, turned half round it is black: 0.02 in 100 of the view brighter than 16 of 255 on the desktop (before 4.4), 0 on the Quest setting (before 0), mean 4.8 and 3.9 of 255. Turned 90 degrees to the left in the dark 4.4 in 100; to the right 11.8 in 100 (a part of the hall and the wolf's dark shape stay in the view through the front).
5. The inside with the head turned, H21: a board of dark wood with a grain at each end. Turned 90 degrees either way it fills the middle of the view from the bottom to about three quarters of the height; the lobby's wall, the rail and, to the left, the blue notice board are seen over and beside it. Turned half round it is the flat pale wall as before (not a digit moved). In the dark turned 90 right 1.2 in 100 brighter than 16 of 255, left 6.9 (the notice board), half round 1.93.
6. For Brandon's words ("I do not like the idea of your eyes, not being able to see an enemy"): looking the way the game leaves the view, nothing is lost. What the boxes take away is the view to the sides and behind. In H16 before, that was the diorama's own inside and the hall's wall behind it (no place where a creature can stand was in it, as far as these pictures show; I did not stand a creature to the side: NOT TESTED). In H21 before, a head turned 90 degrees saw along the lobby's wall to a doorway and the notice board on one side and to the coats on the other; after, the lower three quarters of that is board.

## Stand-ins (kind `hidesee`), squares by mean difference

| line | desktop before | desktop after | Quest before | Quest after |
|---|---|---|---|---|
| H16 Statue 3 m | PASS 493 by 19.2 | PASS 488 by 19.2 | PASS 428 by 17.2 | PASS 426 by 17.2 |
| H16 Statue 6 m (25 degrees off the middle) | PASS 316 by 23.3 | PASS 315 by 23.4 | PASS 257 by 25 | PASS 260 by 24.9 |
| H16 Lamplighter 3 m | PASS 91 by 42.9 | PASS 95 by 41.8 | PASS 144 by 32 | PASS 142 by 32.4 |
| H16 Listener 3 m | PASS 141 by 35.6 | PASS 141 by 35.6 | PASS 176 by 34 | PASS 177 by 33.8 |
| H21 Statue 3 m | PASS 29 by 25.9 | PASS 29 by 25.9 | PASS 31 by 27.8 | PASS 31 by 27.8 |
| H21 Statue 6 m | FAIL 6 by 27.2 | FAIL 6 by 27.2 | FAIL 7 by 27.5 | FAIL 7 by 27.5 |
| H21 Lamplighter 3 m | PASS 130 by 42 | PASS 130 by 42 | PASS 187 by 32.8 | PASS 187 by 32.8 |
| H21 Lamplighter 6 m | PASS 24 by 41.4 | PASS 24 by 41.4 | PASS 28 by 36 | PASS 28 by 36 |
| H21 Listener 3 m | PASS 159 by 38.8 | PASS 159 by 38.8 | PASS 218 by 34.5 | PASS 218 by 34.5 |
| H21 Listener 6 m | PASS 17 by 41 | PASS 17 by 41 | PASS 20 by 39.5 | PASS 20 by 39.5 |

Brightness of the figure against what is behind it (of 255), after: H16 desktop Statue 6.8 against 25.5 (a dark figure on a lighter hall), Lamplighter 56.5 against 15.7, Listener 43.3 against 7.7; Quest 5.8 against 21.5, 43.2 against 12.2, 40.8 against 7. H21 desktop 30.3 against 14.1, 51.6 against 9.6, 45.7 against 6.9; Quest 31.8 against 13.9, 41.7 against 8.9, 41.3 against 6.8.

Last lines and times:

| run | before | after |
|---|---|---|
| H16 desktop | 4:36:14 to 4:39:50 PM `PLAY PASS: 5 pass, 0 fail` | 5:06:39 to 5:09:30 PM `PLAY PASS: 5 pass, 0 fail` |
| H21 desktop | 4:39:50 to 4:45:12 PM `PLAY FAIL: 6 pass, 1 fail` | 5:09:30 to 5:14:55 PM `PLAY FAIL: 6 pass, 1 fail` |
| H16 Quest | 4:57:38 to 4:59:55 PM `PLAY PASS: 5 pass, 0 fail` | 5:28:06 to 5:30:15 PM `PLAY PASS: 5 pass, 0 fail` |
| H21 Quest | 4:59:55 to 5:03:24 PM `PLAY FAIL: 6 pass, 1 fail` | 5:30:15 to 5:33:17 PM `PLAY FAIL: 6 pass, 1 fail` |

The failing line, word for word, the same on both settings and before and after (recorded, not cured in the rough pass; owner room builder B):

- `FAIL  hidesee/H21-6m  H21, Cloakroom rail (Soft cover, lobby): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)`

Tries: the kind has no wait to lengthen; a try is a run again. On each setting the line gave the same digits three times (on 1e219f6, on 5ecb4ee and on 14353d0; the view out of H21 did not change), so it is not a slow machine.

## The view out, before against after (my side count on the stand-ins' own pictures without the creature; dark, flashlight off, the night held at 12 s)

| | pixels of 518,400 differing by 6 or more of 255 | by 12 or more | greatest |
|---|---|---|---|
| H16 Quest | 729 (STATED 733) | 74 | 19 |
| H16 desktop | 281 to 293 over the four pictures | 44 to 49 | 18 to 20 |
| H21 Quest | 0 | 0 | 4 |
| H21 desktop | 0 | 0 | 4 (5 in the two pictures of the 6 m place) |

## Kind `hides` (E in, not black, E out), H16 and H21

| | desktop before | desktop after | Quest before | Quest after |
|---|---|---|---|---|
| H16 not black, in 100 (as left / turned half round) | PASS 29.64 / 4.4 | PASS 29.47 / 0.02 | PASS 26.79 / 0 | PASS 26.45 / 0 |
| H16, light on, turned half round: mean of 255 | 114.8 | 23 | 126.9 | 27.3 |
| H16, light off, turned half round: mean of 255 | 9.4 | 4.8 | 11.3 | 3.9 |
| H21 not black | PASS 8.34 / 1.92 | PASS 8.33 / 1.93 | PASS 6.6 / 0 | PASS 6.59 / 0 |
| H21, light on, turned half round: mean | 132.8 | 132.8 | 143.5 | 143.5 |
| H21, light off, turned half round: mean | 8.2 | 8.3 | 9.7 | 9.7 |

In 1.25 s and out 0.75 s in all eight. Last line of all four runs `PLAY PASS: 3 pass, 0 fail` (before desktop 4:45:12 to 4:48:25 PM, Quest 5:03:24 to 5:06:18 PM; after desktop 5:14:55 to 5:18:18 PM, Quest 5:33:17 to 5:36:18 PM). The line passes on the view as the game leaves it; the half turn alone is under my bar of 5 in 100 in both spots, before and after.

One result changed against my older line, not through rooms-b-25: `hides/H21` desktop FAIL (4.1 / 0.43 on 0f2793f) to PASS (8.34 / 1.92 on 5ecb4ee): the clear band (14, 20, 82, 88) came between the two.

## The head turned (a look, no line: pictures with the real mouse, the lean tool at a lean of 0)

The mouse moved the game's yaw by exactly 45, 90 and 135 degrees each way (0.0022 rad a pixel) and back to 0. The share of the view (without the bars and the words) brighter than 16 of 255, in 100:

| | straight | right 45 | right 90 | right 135 | left 45 | left 90 | left 135 |
|---|---|---|---|---|---|---|---|
| H16 desktop, light on, before | 57.68 | 66.1 | 62.4 | 69.1 | 63.9 | 60.2 | 69.2 |
| H16 desktop, light on, after | 57.6 | 58.1 | 52.9 | 57 | 59.7 | 43.7 | 50.4 |
| H16 desktop, light OFF, after | 29.46 | | 11.76 | | | 4.43 | |
| H21 desktop, light on, before | 68.07 | 71.5 | 71 | 72.5 | 71.9 | 72 | 72.2 |
| H21 desktop, light on, after | 68.07 | 64 | 65.8 | 63.9 | 69.7 | 70.1 | 69.7 |
| H21 desktop, light OFF, after | 8.32 | | 1.25 | | | 6.85 | |
| H16 Quest, light on, after | 51.45 | 55.9 | 53.8 | 64.5 | 59.7 | 53.1 | 62 |
| H21 Quest, light on, after | 64.81 | 65.8 | 64.3 | 66.5 | 69.5 | 69.1 | 70.4 |

Share of the clear band that changed by 6 or more of 255 from before to after (desktop, light on; my side count on the pictures): H16 right 45, 90, 135: 42.4, 74.6, 97.4; left: 32.1, 62.5, 97.7. H21 right: 28.6, 30.7, 34.5; left: 33.5, 36.4, 34.3; H21 straight on 0.4. H16 straight on with the light on 21.3 in 100, none by more than 30 of 255 and spread over the lit hall: the hall's light looks re-made with the boxes; with the light off it is the 281 to 293 pixels above.

Times: before desktop 4:48:25 to 4:57:38 PM; after desktop 5:18:18 to 5:28:06 PM; after desktop with the light off (90 degrees only) 5:36:18 to 5:41:40 PM; after Quest 5:41:40 to 5:48:10 PM. Before, no turned look was made on the Quest setting and none with the light off: NOT TESTED.

By eye, sheet by sheet (each looked at reduced to 480 wide, at full size, and brightened four times):

- H16 before, light on: turned right 45 and 90 the wolf (a dark blocky figure) and the hall beyond it; right 135 and left 135 the hall's pale wall meeting the diorama's dark floor; left 90 the pale wall and the hall's doorway at the right edge; half round one flat pale wall.
- H16 after, light on: turned right 45 and 90 the right half of the view is a dark brown wall with a wood grain, a black wedge comes down from above (the lid), the wolf stands in its shade and is all but black, the hall is still seen at the left through the front; right 135 all wood but a slit of the hall at the left edge; left 45 a strip of wood at the left; left 90 the left half wood, the pale wall of the hall and the doorway through the front at the right; left 135 nothing but dark wood and a hair of the hall's pale wall at the right edge; half round nothing but dark wood with a glint of the room's light on it. It reads as the inside of a wooden box. No edge of the box is drawn wrong, nothing shows through a wall, no gap of light at a corner in these 14 pictures.
- H16 after, light off: straight on the hall as before; right 90 the left third shows the hall and the wolf's dark shape, the rest is black; left 90 a faint grey slab and a lit doorway at the right, the rest black; half round black. A player who turns round in the dark has no sign of what the black is.
- H21 before, light on: open at both ends: turned right a dark block of coats, the rail above, the lobby; turned left the blue notice board and the doors; half round a flat pale wall.
- H21 after, light on: turned right 45 a dark wood board fills the right third; right 90 the board fills the middle from the bottom to about three quarters of the height, the coats' dark block and the rail are seen over its top at the left, the pale wall at the right; right 135 the board at the left, the wall at the right; left 45 the board at the left with the notice board and the lobby beyond; left 90 the board in the middle, the notice board beside it at the right; left 135 the board at the right; half round the flat pale wall. It reads as a plain wooden screen at each end of the rail, as the builder states (STATED 0.63 m away; I did not measure the distance).
- Quest setting, after, light on (two sheets, not attached): the same things in the same places as on the desktop in all 14 pictures of each spot.
- H21 after, light off: straight on the notice board's pale glow at the left and little else; right 90 all but black (1.25 in 100); left 90 the notice board bright beside a black board; half round black.

## What is NOT TESTED

- A creature stood to the side of either spot, or behind H16 (only straight out, at 3 m and 6 m).
- The head turned on the Quest setting before; the head turned in the dark before; the dark at 45 and 135 degrees.
- A worn head-set, the head leant, the head turned up or down.
- The builder's own measure (the share of the figure differing by 6 or more from what is behind it): mine is another count, so 0.149 and 0.348 are neither confirmed nor refuted as numbers.

## Tools (mine), in this bundle

- `tools/play-lean.mjs`: `--dark` leaves the room's light off (pictures end in `-dark`); `tools/play.mjs` hands it on.
- `tools/play-sheets.py`: new kind `turned` / `turned-quest` (`--codes=H16 --from=look.json --pics=folder --called=name`, `--dark`, `--before=look.json,folder` puts the earlier look first on the same sheet).
- `out/play.json`: the lines of H16 and H21 (kinds `hidesee` and `hides`, both settings) now on 14353d0; the looks are kept out of the record.

## Sheets attached

1. `sheet-turned-p38-H16-both.jpg` (1,600 by 1,394): H16, desktop, light on, the head turned: before over after.
2. `sheet-turned-p38-H16-after-dark.jpg` (1,600 by 689): H16, desktop, light off, after: straight, 90 right, 90 left, half round, each with the same brightened four times under it.
3. `sheet-turned-p38-H21-both.jpg` (1,600 by 1,394): H21, desktop, light on: before over after.
4. `sheet-turned-p38-H21-after-dark.jpg` (1,600 by 689): H21, desktop, light off, after.

Not attached (the same by eye, or nothing wrong in them): the Quest turned sheets, the stand-ins' sheets of H16 (all three made out, before and after).

## Still owed, and the order from here

H14's kind `hides` tries two and three (both settings; running next), the Quest five (H8, H9, H10, H5, H6), H23 and H22 on the folded rooms (with the turned lean), every kind on the newest game (desktop, then Quest), then step 5. H1 and H2 again only on your word after rooms-b-26.

## REQUEST lines

None.
