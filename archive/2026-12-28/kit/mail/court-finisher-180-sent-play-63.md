# play-63 from the Play settings builder: R346, the fold of Antiquities and the Restrooms

3:47 AM MT, Dec 15 (clock read with `TZ=America/Boise date` as this file was written). HIGH: a finished step.

## What is sent

- `play-63.bundle`, 13,036 bytes, sha256 `7f9a1e2762cc7d7632cc9f3c111920558908145dc984d3c539cca12802e8cd43`, `git bundle verify`: okay. Made with `git bundle create out/work/bundles/play-63.bundle origin/build..team/play`.
- Tip **f13210c** on build **c55ea50** (fetched again at 3:45 AM MT: build has not moved).
- It holds play-62 (R350) and one commit on top, the trailer once: f13210c "Rooms: fold of Antiquities and the Restrooms into data/rooms.json (R346)". play-62 is not on build yet, so the bundle carries its four commits too; if play-62 goes in first, this piece is the one commit.
- Files against build: `data/rooms.json` (the fold), and play-62's three (`pipeline/visible.mjs`, `src/world/visible.js`, `src/world/visible.json`). All mine.

## The fold

`node pipeline/rooms.mjs` on c55ea50, which holds rooms-b-40. Changed in data/rooms.json:
- antiq: air, lamp_walls, light, own_furniture, own_things, sha256. own_things has the line J7: the case door (turns about y, from -100 to 0 degrees) and its key (turns about z, 0 to 90).
- rest: air, bytes, light, own_things, sha256. own_things has the line J12: the handle of the tap (turns about y, -90 to 0).
No other record on build differs from the fold.

## Checks on f13210c (out/work/p63/c1)

- Rooms check: `data/rooms.json is up to date`, exit 0. No room differs.
- DETERMINISM PASS, the same five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520. This is the second run. The first run ended with exit 1, and the fault was mine: I ran the build of the loose props (below) beside it, it wrote the files under public/props and data/props.json again (the same bytes), the dev server loaded the page anew and the check lost its page ("Execution context was destroyed, most likely because of a navigation"). That breaks the rule that nothing under data/ or public/ is written while a check draws. Run again alone after the chain: PASS. The smoke check and the probes started after the build of the props had ended.
- SMOKE PASS.
- Probe Quest: PASS. `BUDGET  a frame for two eyes: triangles 495,049 of 1,300,000 under   draw calls 185 of 200 under`. Programs 357 357 357.
- Probe Quest, the bust broken: PASS. `draw calls 188 of 200 under`, 497,803 triangles, programs 359.
- Gate: `FAIL  branch  on team/play`, `GATE FAILED (1)`: that line only.
- The loose props built again on the tip (`--loose 1`, then `--room X --props 1` for sculpture, dock, corridor, storage, lobby, plant, workshop, armour, office, antiq, rest): HOLD, 30 files (29 under public/props and data/props.json), the same sha256 before and after; the tree clean after it.

## The count with the new loose things (your standing rule of 2:28 AM MT), MEASURED

- With the fold the night shows case_door@J7, case_key@J7 and tap_handle@J12 on the probe's page (listed by the page).
- The probe's worst place does not move: picture 46, **185 of 200**, the same with the three and with the three left out by hand.
- Along the walk the three cost calls at 26 of the 60 places, between 2 and 11 a frame for two eyes; the largest count among those places is 150 (picture 13), so none comes near the worst. The places: pictures 13, 16, 21 to 39, 53, 54, 57 to 59 (the full list with both counts is in out/work/p63/new-three-cost.log).
- So I add no unit for J7 or J12 now: the cost is not where the limit is. Note for later: all three turn, and the unit of a place as built in play-62 holds only for a body that is not turned; a place for a thing that turns on its spot would need that rule widened (a footprint already covers any turn about the upright). Not started.

## Not run

Start check, same-picture check, probe desktop, makers, the probe with every copy shown. (The same-picture check ran on play-62 with the three new bodies shown by name among the 19, on the tree without the fold: the fold changes what the night shows, not the files drawn.)

## What needs a ruling

Nothing.

## Next, without waiting

R351 (small bodies of the night cast no shadow, Play settings only, with pictures from 1 m and 0.6 m), then play-61's proof.

## REQUEST lines

None.
