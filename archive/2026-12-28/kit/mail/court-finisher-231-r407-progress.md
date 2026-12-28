# Play 231 (low) — R407 trial, progress note

Clock: 5:19 PM MT, Wed Dec 16 2026 (read in the same command as this file).

Nothing is attached but this text. No bundle yet. Nothing is merged into team/play (tip ceefaac2, play-78, unchanged).

## Where the trial stands

- Branch `r407-trial`, made off team/play ceefaac2. Three files changed, not yet committed: `src/core/play.js` (new `lampWalls`), `src/world/rooms.js` (new `lampWallsOf`, applied to the rough Lobby and Security office surfaces only), `config/showcase.json` (`look.lampWalls`, `on` 0 = off by default; address word `?lampwalls=1` turns it on for a test page).
- Only lights that stand within 1 cm of one of the 32 lamp spots of `data/lampspots.json` (READ only, not edited) and are not this room's own are taken. Beacon, strobe, hand and tell lights are not matched and stay as today.
- Walls come from the map (READ): 8 walls of the two rooms, openings D16, D18–D22 always open, the office window 1.02–2.18 m as built (MEASURED in `public/rooms/office.glb`).

## MEASURED so far (first form of the shader, Quest setting, seed 5, 960x540, office fitting 1 at 35, flashlight off)

Player on switch 14's standing place, mean of the picture, trial off -> on:

| lights | off | on |
|---|---|---|
| none | 15.212 | 15.212 (0 pixels differ) |
| Lobby alone | 136.096 | 57.265 |
| office alone | 169.216 | 168.310 (only columns 0–95 differ: Lobby surfaces seen through the door) |
| both | 206.482 | 194.374 |

- Lead's point [780,200]: Lobby alone 180.93 -> 14.25 (the dark value); both 225.84 -> 207.94 (the office-alone value).
- Trial-off values equal room builder B's marks (15.212, 169.216, 206.482).
- Lobby floor inside the arch, Armour hall lit: 325,141 pixels lit today, 324,783 go to exactly the dark picture; mean 56.446 -> 18.535.
- No pixel changed anywhere that today's lamp did not reach (0 in every picture).

## Check of the rule against the built files (no browser; rays against the wall triangles of six room files)

- General run: 58,471 lamp-to-point pairs. 1,581 open by both, 56,042 shut by both, 0 shut by the rule where the built files are open, 848 open by the rule with a built triangle in the line.
- Jamb run (points inside the wall slabs, both depths): 67,231 pairs. 7,438 / 54,835 / 0 / 4,958.
- So no real line is cut in 125,702 pairs. The "open by rule, triangle in line" cases are furniture and trim that cast no shadow today, rim boards, and walls beyond the two rooms' own.

## Exceptions found so far (to be reported in full with the trial)

1. Walls beyond the two rooms' own are not known to the rule: Armour fitting 4 through the court's north wall, Antiquities fitting 2 through the Paintings' north wall, Paintings fitting 1 through the rest room's east wall. Those leaks stay.
2. Props, loose copies, creatures and panes are unchanged by ruling: the jar in the office stays lit through the wall.

## Performance issue (flagged, not worked around)

- MEASURED, software drawing on this machine, median of 20 picture gaps, noisy: switch 14 view both lit 454 ms off -> 1040 ms on; two Lobby places 872 -> 1329 and 908 -> 1341.
- First cure: the walls written as plain numbers in the program instead of a table read in a loop. Built; being measured now. Cost on a real Quest: UNKNOWN.

## Faults of my first test run (mine, being redone)

- Two standing places were not free, so two pictures were of the place before.
- Room lights went out by the 25 s rule during the run. The rerun sets `lights.hold` high on the test page only (a test setting, not a change to the rules file).
- One number from that run is suspect and not to be used: Lobby place 1, both lit, 185.204 -> 49.617.

## Not yet done

T1–T7 on both settings, all 16 switches, the 35 cd control, nearest-order change, the strobe as the non-room light, probe / programs / calls, determinism, smoke, gate, Film hashes on this branch: all UNKNOWN until run.

## Order kept

R407 trial, then R412 (J9 cut on every drawing path), then the R408 contract mail before any R408 geometry.

## Needs a ruling

Nothing now.
