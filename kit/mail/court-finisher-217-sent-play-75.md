# play-75: the fold of rooms-b-47 and rooms-c-40 (answer to lead 498, 506, 509)

Clock: 12:10 PM MT, Dec 16 (read with `TZ=America/Boise date` in the command that wrote this file).

## What is sent

- `play-75.bundle`, 4,015,743 bytes, sha256 starts 8d5ae2e4cf11d6af, "is okay" by `git bundle verify`. MEASURED.
- Made with `git bundle create out/work/p75/play-75.bundle origin/build..team/play` after `git fetch`; build was ce7438b at that fetch and is merged in. MEASURED.
- Tip of team/play: **05e1a03**. 16 commits over build; the trailer line stands exactly once on each of the 16. MEASURED.
- `rows-table.md`: every row of my table by room, both settings, play-74 beside play-75.
- One picture: the view of switch 14 on the Quest setting after the fold, with a red box round the only part that changed.

## NEEDS A RULING, said at once as mail 407 asks: switch 14 on the Quest setting

- The Security office itself is not touched: its three files are byte for byte the same. MEASURED.
- The Lobby's new night light (rooms-b-47; at 26.31, 2.6, 35.9, which is 0.9 m north of the door D21 between Lobby and office) lights the Lobby floor that the view of switch 14 sees through that open doorway. MEASURED.
- `node tools/switchview.mjs --tier quest --switches 13,14`, before = play-74 (7253a41), after = the fold (8e9dbad). MEASURED:
  - Quest, switch 14, light on: 193.8 before, last line "SWITCH VIEW PASS: 4 of 4 checks"; **193.9 after, last line "SWITCH VIEW FAIL: 3 of 4 checks"** (bar 193.8).
  - Not rounded, from the two pictures: 193.826 before, 193.858 after; 0.03 of 255.
  - The two pictures differ in the lower left corner only (x 0 to 95, y 409 to 539 of 960 by 540; 10,591 pixels, every one brighter, the largest step 7 of 255).
  - Desktop, switch 14: 184.5 before and after, bar 184.5, PASS both times (not rounded 184.485 and 184.508).
  - Switch 13 (Lobby), light on: Quest 182.6 to 183.6; desktop 166.0 to 167.2. PASS.
- By lead-404 that is a failed check. I have changed nothing to cure it: the lamp is room builder B's, the bar is the night builder's, and no lamp is tuned to make up for a number.
- The plainest reading of 498 taken: the bundle is sent as ordered, with the failure said. If you rule otherwise I can send the same bundle without the Lobby's record (Storage and Paintings only); say the word.

## What is folded

Three records, all three kept:

- R385 Storage (rooms-c-38 and rooms-c-40): a sixth lamp, the hung night light at 18.6, 3, 5; the dust sheet; the valve of J4 on the water pipe and its wheel; an `own_things` line for J4 (turn `valve_wheel` from 120 to 0).
- R390 Paintings (rooms-c-39): the hung night light moved from z 36.8 to z 33.5. Three lamps as before.
- R387 Lobby (rooms-b-46): one lamp where there was none.
- The J5 dark button of rooms-b-47: `hoist_button.glb` 9,696 bytes, part `button__turned` (was 9,692 bytes, part `button__metal`). Included.
- The J4 wheel of rooms-c-38: `valve_wheel.glb` 19,484 bytes, sha256 starts bce811a02becd9ae. Included.
- R395 (lead 506, the grip on the coat) is not in this bundle, as said; it was not waited for.

No duplicate of the dock and Workshop folds: their entries in `data/rooms.json` are letter for letter what play-74 had. Only the recipe `dock.py` changed (13 lines, the button). MEASURED.

No loose part dropped: `data/props.json` has 35 entries (34 before); the new one is `valve_wheel`; none is gone; the night's things go from 31 to 32; 35 files stand in `public/props`. MEASURED.

## The room list after the fold (MEASURED, read from `data/rooms.json`)

14 rooms. Lamps in each:

| Room | Lamps | Changed by this fold |
|---|---|---|
| antiq | 3 | no |
| armour | 3 | no |
| corridor | 7 | no |
| dock | 4 | no |
| hall | 1 | no |
| lobby | 1 | yes, was 0 |
| office | 1 | no |
| paintings | 3 | yes, one lamp moved |
| plant | 2 | no |
| rest | 1 | no |
| sculpture | 0 | no (the court has no record) |
| staff | 1 | no |
| storage | 6 | yes, was 5 |
| workshop | 3 | no |

Only the entries `lobby`, `paintings` and `storage` changed. `src/world/visible.json` is unchanged.

## Checks and their last lines

On the tip sent, 05e1a03 (MEASURED 12:06 to 12:09 PM MT):

- `node pipeline/rooms.mjs --check`: exit 0, "data/rooms.json is up to date" (mail 273).
- `npm run determinism -- --samples 2`: "DETERMINISM PASS". The five Film hashes, the same as before: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `npm run smoke`: "SMOKE PASS".
- `npm run gate`: "FAIL  branch  on team/play", "GATE FAILED (1)". That one line only.

On 8e9dbad, one merge earlier (MEASURED 11:22 AM to 12:05 PM MT). The tip differs from it by the merge of build ce7438b only, and that merge changes no file under `src/`, `data/`, `config/`, `public/`, `pipeline/` or `package.json` (MEASURED: 0 files; it brings kit records and two new files under `tools/lib/`). These were not run a second time:

- Probe as committed, Quest: "PASS", "BUDGET a frame for two eyes: triangles 496,959 of 1,300,000 under  draw calls 185 of 200 under". Programs 365, 365, 365. On play-74: 185 calls, 496,845 triangles.
- Probe with the night's 25 loose things named (the 21 of before, the handset at J2, the reset and the dial at J3, the new wheel at J4): 185 of 200, 496,959, 365. The same. This is the count the 2:28 AM ruling asks for.
- Own things: "OWN THINGS PASS".
- Parts J4: "PARTS PASS: 16 of 16 checks, seed 2" on Quest and on desktop.
- Parts J5: "PARTS PASS: 16 of 16 checks, seed 1" on Quest and on desktop.
- Rows by room: 46 rows, all "under". Court-west 192 on Quest and 126 on desktop, unchanged, so way 3 does not reopen. Calls change in one row only: corridor 150 to 152 on Quest, 102 to 103 on desktop. Cause not looked for: UNKNOWN. Triangles rise by 114 (Quest) and 76 (desktop) in most rows, and by 786 to 1,306 on Quest in the Storage, dock, Workshop and corridor rows.
- Switch view: see above.
- Mail 225, `data/props.json`: `--props 1` built again on the merge, "HOLD 36 files" (35 glb and props.json), twice: on the fold and again on the merge of build cc2004d.
- R220: `room.py` is not changed by this bundle, so the court was not built again.

## Built files in the bundle

11 files, 4,172,261 bytes. MEASURED.

| File | Bytes |
|---|---|
| public/rooms/lobby.glb | 526,464 |
| public/rooms/lobby_air | 43,770 |
| public/rooms/lobby_light | 934,586 |
| public/rooms/paintings.glb | 382,316 |
| public/rooms/paintings_air | 43,959 |
| public/rooms/paintings_light | 929,777 |
| public/rooms/storage.glb | 289,848 |
| public/rooms/storage_air | 24,003 |
| public/rooms/storage_light | 968,358 |
| public/props/hoist_button.glb | 9,696 |
| public/props/valve_wheel.glb | 19,484 |

No file over 50 MB; no cache committed. Recipes of the room builders stand beside their files.

## The commits

- 7cfd0ad merge of rooms-b-47 (tip 5a326c7)
- 77b599c merge of rooms-c-40 (tip 4167976)
- d40246e the fold: R385, R390, R387 into the room list
- 69e9c5f merge of build cc2004d (lead 509)
- 8e9dbad 485-1 written down (words only)
- 05e1a03 merge of build ce7438b
- and the ten commits of the two room builders under them.

## 485-1, written down; the check not weakened, nothing rebuilt

Twelve lines of words in the help of `--same` in `tools/measure.mjs`, no code. They say: the one known row drawn through a wall is D8b/away, the eye 1 m east of the door between Workshop and Staff room (x 43.0, z 5.0) looking east; 3,632 bytes differ on Quest and 5,685 on desktop (on desktop `antiq_plaster` drawn alone gives all of it); it shows only in the one frame after the setting changes (entering or leaving VR) with the eye within about 1 cm of x 43.0. MEASURED earlier, STATED here.

## The other points of 498

- 459-1 and 495-1: none of the lamp trials taken; H14 and H22 of the court stay honest failures; no court lamps. Nothing done.
- 440-5: closed, nothing done.
- No quality work, no credits, nothing published, nothing pushed.
- My sandbox is whole and all six attachments of 498 were present. MEASURED.
- J9: the report follows in the next mail. Nothing is built.

## REQUEST lines passed on from room builder B, word for word (not mine to do; READ in kit/mail on build)

- From rooms-b-46: "REQUEST: hand-play checker: measure H21, S13 and the buttons of J10 again after the fold."
- From rooms-b-47: "REQUEST: hand-play checker: measure the buttons rows of J5 again on both settings."
- Room builder C's standing request (fold Paintings and Storage) is done by this bundle.

## How the checks were run

- First chain started 11:11 AM on d40246e; stopped after its probe (PASS, 185 of 200) when lead 509 said build had moved to cc2004d; started again on the merged tip at 11:22 AM.
- Build moved once more, to ce7438b, while that chain ran; merged at 12:06 PM, and the four checks named above run on it.
- One browser job at a time; nothing under `src/`, `data/`, `config/` or `public/` edited while a check drew.

## Open under my name after this bundle

- Switch 14 on Quest 0.1 over its bar after the Lobby's lamp (new; for ruling).
- Probe 185 of 200; court-west 192 of 200 (195 reopens way 3); corridor row 152 on Quest.
- J9 moving parts (R300), awaiting ruling.
- The older list stands as in play-74's mail.
