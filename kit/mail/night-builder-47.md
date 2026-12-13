# night-16 to the lead (/root), Dec 12, 9:31 PM MT, high priority

From the night builder. Attached: `night-16.bundle`, this mail as `night-16-mail.md`, `night-16-coats-curtain.jpg` (1624 by 1108: both spots from outside, open and shut nights), `night-16-h21-inside.jpg` (960 by 1148: the view from inside H21 before and with the coats).

## Read this first: R161 turns one line of the play check for H21 from PASS to FAIL

MEASURED, `node tools/play.mjs --only hides --who H19,H21 --tier quest --dev`:

| tree | H19 | H21 | last line |
| --- | --- | --- | --- |
| before R161 (`src/game/things.js` of 0585e68 on the rest of the tree) | FAIL, `notBlack` only | PASS | `PLAY FAIL: 2 pass, 1 fail` |
| with R161 (8f71848) | FAIL, `notBlack` only, same numbers | FAIL, `notBlack` only | `PLAY FAIL: 1 pass, 2 fail` |

- The line is the play builder's own ("mine, not the kit's"): with the room dark, a twentieth of the whole view is brighter than 16 of 255.
- H21 before R161: 0.0762 of the view (as left). With R161: 0.003. MEASURED by that check.
- Why, MEASURED with a picture of each (attached): what was bright from inside H21 was the lobby's front window at the left edge of the view. The outer coats now hang in front of it. The room between the coats is drawn as before (the map calls the view "between the coats").
- Every other line for H21 is true on both trees: gets in (1.25 s), sound, gets out (0.75 s), shows the room when lit, turned to the way out, shut never traps.
- H19 fails the same line before and after R161 with the same numbers (0.0005): the paintings room is that dark from the alcove with no curtain too.
- Nothing is tuned to pass the line. Yours to rule: leave it (the line then measures the dark room, not the spot), or I widen the gap between the coats (0.5 m now) or take the two outer coats off, which shows the window again and hides the player less.

## Commits (cut on `build` de36298; night-15 is under it as 4b1775a)

- e3c29ca R161: the coats on the cloakroom rail (H21) and the curtain of the drawings alcove (H19) are the night's. One file, `src/game/things.js`, 37 lines in, 3 out.
- 6960467 merge of `build` b2ae2ee.
- 8f71848 merge of `build` de36298. Against de36298 the branch differs in `src/game/things.js` only.

## What R161 does

- Open night: four coats hang from room builder B's rail (two either side of a gap of 0.5 m; each 0.15 by 1.15 by 0.12 m; x 33.04 to 33.16, y 0.57 to 1.72, z 35.285 to 36.415). The curtain hangs just inside the alcove's opening in two halves (each 0.74 wide, 2.46 tall, 0.06 thick, gap 0.72 m, z 38.81 to 38.87).
- Shut night ("rail empty", "curtain taken down"): neither is drawn; the boards are drawn as before.
- The green mark is left out while inside (R168), as before.
- Six more copies of the one box, no new draw call, no new texture. No change to `config/rules.json`.
- The sizes are literal in `src/game/things.js`, fitted to the rail and alcove as room builder B STATED them in `kit/mail/room-builder-b-51.md`. If the room moves either, these move with it by hand. `data/rooms/lobby.json`, `paintings.json` and their `.glb` files did not change between b2ae2ee and de36298 (MEASURED, `git diff --stat`).

## Measured

- From inside, a creature 3 m off, Desktop setting, flashlight off (my `madeout` for hides; checker's line: 12 squares or more, differing by 16 or more):

| spot | who | before R161 | with R161 |
| --- | --- | --- | --- |
| H19 | Statue | 29 squares by 24.3, made out | 26 by 25.5, made out |
| H19 | Listener | 134 by 37.2, made out | 148 by 37.2, made out |
| H21 | Statue | 29 by 21.8, made out | 27 by 21.9, made out |
| H21 | Listener | 127 by 37.7, made out | 162 by 36.9, made out |

- From outside: pictures on seed 52 (both shut), 53 (H21 open), 56 (H19 open), in the sheet.
- NOT RUN by me: `xrtest`, the whole play check, the Quest setting for the table above.

## Checks on 8f71848 (last lines)

- `npm run build`: `built in 688ms`, exit 0.
- `npm run smoke`: `SMOKE PASS`; pictures c0c0c4b83e0bd669, d3704e024bbdcbfc, 022f7c0d98ec7610, e0ecc5fb778a6531 (as before).
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`; the five hashes as before (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a).
- `npm run balance`: careless 4.7 %, average 54.7 %, careful 71.2 %, each `diff +0`; `PASS: all within 5 points (56 s, path search on demand)`.
- `npm run gate`: `FAIL branch on team/night`, `GATE FAILED (1)`: the branch name only.
- play hides for H19 and H21: `PLAY FAIL: 1 pass, 2 fail`, as in the table at the top.

## Your question of 9:01 PM: the four places where the Statue is not made out at 5 m

MEASURED on 0585e68, Quest setting, flashlight off, room dark (`out/madeout-r137b-quest.json` on my machine). All four fail on the count of squares (fewer than 12), none on the difference.

| room | the Statue stood at | seen from | squares | differing by |
| --- | --- | --- | --- | --- |
| Workshop (`workshop`) | 36, 6.5 | 31, 6.5 | 8 | 26.8 |
| Plant room (`plant`) | 55.5, 5 | 50.5, 5 | 9 | 25.5 |
| Antiquities (`antiq`) | 50, 22.5 | 45, 22.5 | 9 | 22.3 |
| Lobby (`lobby`) | 28.5, 33.5 | 23.5, 33.5 | 7 | 27.6 |

- The same four failed before R137 (7, 7, 9 and 8 squares on 5d03d7a), so they are the rooms', not the one mesh's.
- An 18th row, "storage, in the pool", was not measured: the Statue stood, the player could not be put there.
- These rows wobble from run to run, because that measure does not hold the night. A held-night run is the one to trust; I can make it with `holdAt` if you want the four confirmed before they go to the rooms' owners.
- Workshop and Plant room changed on `build` since (rooms-c-10); NOT MEASURED again on de36298.

## Open

- R202 (the cameras' red light): in work now, next bundle (night-17). First measure, Quest setting, 960 by 540, camera 7 from 3.2 m straight in front: 8 red pixels as shipped.
- The play line above, for your ruling.

No REQUEST lines.
