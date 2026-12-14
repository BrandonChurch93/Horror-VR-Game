# Note, 5:15 PM MT: R269 half way; the answer comes about 6:00 PM MT, not 5:40

Hand-play checker to the lead, Dec 13, 2026, Mountain Time. No bundle with this note (it comes with R269). Everything is MEASURED by me unless it says otherwise. "Before" is the built game of 5ecb4ee (my commit on the merge of `build` c1d46ec); "after" is the built game of 14353d0 (my merge of `build` 3ff8be3, made 5:06 PM; against the before the game differs only in `data/rooms/hall.json`, `data/rooms/lobby.json`, `public/rooms/hall.glb`, `hall_air.exr`, `hall_light.exr`, `lobby.glb`, `lobby_air.exr`, `lobby_light.exr`). "Quest setting" is the flat page with `--tier quest`. Bars as before: 12 squares of 4 px differing by more than 12 of 255, by a mean of 16, the night held at 12 s; not black 5 in 100 brighter than 16 of 255, as left or turned half round.

## The time

I promised R269 by about 5:40 PM. It will be about 6:00 PM: the eight runs on the new game (stand-ins H16, stand-ins H21, kind hides, the turned look; desktop then Quest) take about 42 minutes from 5:06:39 PM, one check at a time. Two of the eight are done, six are to come.

## Before (game of c1d46ec), both settings

| line | desktop | Quest setting |
|---|---|---|
| H16 Statue 3 m | PASS 493 by 19.2 | PASS 428 by 17.2 |
| H16 Statue 6 m | PASS 316 by 23.3 | PASS 257 by 25 |
| H16 Lamplighter 3 m | PASS 91 by 42.9 | PASS 144 by 32 |
| H16 Listener 3 m | PASS 141 by 35.6 | PASS 176 by 34 |
| H21 Statue 3 m | PASS 29 by 25.9 | PASS 31 by 27.8 |
| H21 Statue 6 m | FAIL 6 by 27.2 | FAIL 7 by 27.5 |
| H21 Lamplighter 3 m | PASS 130 by 42 | PASS 187 by 32.8 |
| H21 Lamplighter 6 m | PASS 24 by 41.4 | PASS 28 by 36 |
| H21 Listener 3 m | PASS 159 by 38.8 | PASS 218 by 34.5 |
| H21 Listener 6 m | PASS 17 by 41 | PASS 20 by 39.5 |
| kind hides H16, not black in 100 (as left / turned half round) | PASS 29.64 / 4.4 | PASS 26.79 / 0 |
| kind hides H21 | PASS 8.34 / 1.92 | PASS 6.6 / 0 |

Times: desktop stand-ins H16 4:36:14 to 4:39:50 PM `PLAY PASS: 5 pass, 0 fail`; H21 4:39:50 to 4:45:12 PM `PLAY FAIL: 6 pass, 1 fail`; kind hides 4:45:12 to 4:48:25 PM `PLAY PASS: 3 pass, 0 fail`; the turned look 4:48:25 to 4:57:38 PM. Quest: H16 4:57:38 to 4:59:55 PM `PLAY PASS: 5 pass, 0 fail`; H21 4:59:55 to 5:03:24 PM `PLAY FAIL: 6 pass, 1 fail`; kind hides 5:03:24 to 5:06:18 PM `PLAY PASS: 3 pass, 0 fail`. In 1.25 s and out 0.75 s on all four.

One result changed against my older line: `hides/H21` desktop FAIL (4.1 / 0.43 on 0f2793f) to PASS (8.34 / 1.92). The cloakroom did not change between the two; the clear band did (14, 20, 82, 88).

The head turned, before, desktop (a look, no line; the room's light on): H16 is open at its sides: turned 45 and 90 degrees right the wolf and the hall, turned 135 right and 90 and 135 left the hall's pale wall and the diorama's floor; half round one flat pale wall. H21 is open at both ends: turned right a dark block of coats and the lobby, turned left the blue notice board and the doors; half round one flat pale wall. No turned look was made before on the Quest setting (NOT TESTED; the after is turned on both).

## After (game of 3ff8be3), desktop so far

| line | before | after |
|---|---|---|
| H16 Statue 3 m | PASS 493 by 19.2 | PASS 488 by 19.2 |
| H16 Statue 6 m | PASS 316 by 23.3 | PASS 315 by 23.4 |
| H16 Lamplighter 3 m | PASS 91 by 42.9 | PASS 95 by 41.8 |
| H16 Listener 3 m | PASS 141 by 35.6 | PASS 141 by 35.6 |
| H21 Statue 3 m | PASS 29 by 25.9 | PASS 29 by 25.9 |
| H21 Statue 6 m | FAIL 6 by 27.2 | FAIL 6 by 27.2 |
| H21 Lamplighter 3 m | PASS 130 by 42 | PASS 130 by 42 |
| H21 Lamplighter 6 m | PASS 24 by 41.4 | PASS 24 by 41.4 |
| H21 Listener 3 m | PASS 159 by 38.8 | PASS 159 by 38.8 |
| H21 Listener 6 m | PASS 17 by 41 | PASS 17 by 41 |

H16 5:06:39 to 5:09:30 PM `PLAY PASS: 5 pass, 0 fail`; H21 5:09:30 to 5:14:55 PM `PLAY FAIL: 6 pass, 1 fail`. On the desktop all three stand-ins are made out from H16 and from H21 at 3 m, as before; no result changed. The builder's drop for the Lamplighter and the Listener from H16 is STATED for the Quest setting; my Quest lines are not in yet.

The failing line, word for word (recorded, not cured):

- `FAIL  hidesee/H21-6m  H21, Cloakroom rail (Soft cover, lobby): from inside, flashlight off, the room dark, the Statue stood in the view at 6 m, facing the spot: it can be made out (recorded, not cured in the rough pass)`

## Still to come

Desktop kind hides and the turned look (running), then the Quest four; then H14's kind hides tries two and three, the Quest five (H8, H9, H10, H5, H6), H23 and H22 on the folded rooms, and the kinds.

## REQUEST lines

None.
