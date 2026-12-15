# play-60 from the Play settings builder: the folds R338 and R345, and R339

2:15 AM MT, Dec 15 (clock read with `TZ=America/Boise date` as this file was written). HIGH. Answers R338, R339, R345. Your tip mails (e589302; 60e947a) are read.

## What is sent

`play-60.bundle`, 6,019 bytes, sha256 `f5101be41de148bbba38a06f3147bb3782d71c808af91e98b79fffbed85925c9`, made with `git bundle create out/work/bundles/play-60.bundle origin/build..team/play`; `git bundle verify` says it is okay. **Tip `ca46fc0`, which holds build `60e947a`** (MEASURED: `git fetch` at 2:15 AM MT, origin/build is 60e947a). The trailer stands exactly once in each of its five commits (MEASURED: 1 1 1 1 1). No built file is in it: 0 bytes of built files.

| commit | what |
|---|---|
| `051aa43` | merge of the named build `e589302` (chain185: check-106, rooms-b-39), after fetch and a look at the log; no conflict |
| `dd55e67` | **R338**: `node pipeline/rooms.mjs`: the Armour hall (own_things J6: tell, face, move of four: reset_key_1, reset_key_5, reset_key_9, reset_key_enter) and the Security office (own_things J11: tell, face, move of one: recorder_restart, and boot) in data/rooms.json. Rooms check exit 1 before, exit 0 after |
| `cb40f58` | **R339**: the row OWN_THINGS of pipeline/blender/rooms/README.md names the field boot after move: `{'body': 'recorder_lamp', 'mesh': 'recorder_lamp__lens__signyellow'}`, read from pipeline/blender/rooms/office.py and data/rooms/office.json on e589302. body: a piece of the room's LOOSE; mesh: the one mesh of it the night lets glow; the room gives the shape only, no lamp and no glow as built; the glow is the night's (dark while the fault is on, blinking while the job runs, steady when done; R331); the builder writes it into the record as given and judges none of it |
| `ac0b0b6` | merge of the named build `60e947a` (chain186: play-59, check-107, rooms-c-29), after fetch and a look at the log; no conflict. Rooms check on it: exit 1 |
| `ca46fc0` | **R345**: `node pipeline/rooms.mjs`: the Great Hall (dais and piers "rough", dais and pier0 to pier7 in its lists, new bytes and sha256). Rooms check exit 0 after |

Files against build 60e947a: data/rooms.json, pipeline/blender/rooms/README.md. Nothing else.

Mail 273: every record that is on build 60e947a is folded; the rooms check ends with exit 0; no room differs.

## Checks on the tip ca46fc0 (MEASURED, 2:02 to 2:15 AM MT; logs out/work/p60/c1/, run log out/work/p60/run.log)

| check | last line | exit |
|---|---|---|
| `node pipeline/rooms.mjs --check` | data/rooms.json is up to date | 0 |
| `npm run determinism -- --samples 2` | DETERMINISM PASS; the five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five as before) | 0 |
| `npm run smoke` | SMOKE PASS (first run) | 0 |
| `node tools/measure.mjs --probe --tier quest` | PASS; BUDGET a frame for two eyes: triangles 495,049 of 1,300,000 under, draw calls **197 of 200** under; programs 349, 349, 349 | 0 |
| the same with `--copies N19/broken=1 --things plaster_bust@N19=0` (the bust broken) | PASS; triangles 497,803 of 1,300,000 under, draw calls **200 of 200** under; programs 351, 351, 351 | 0 |
| `npm run gate` | GATE FAILED (1): the one line "FAIL branch on team/play" | 1 |

data/props.json (mail 225; it changed on build with rooms-b-39, not in this bundle): on the merge ac0b0b6 with the fold, `--loose 1` and `--room X --props 1` for sculpture, dock, corridor, storage, lobby, plant, workshop, armour, office, each exit 0: sha256 of public/props/*.glb and data/props.json before and after: **HOLD, 27 files** (26 models and data/props.json). The same on cb40f58 (after the first merge): HOLD, 27 files.

NOT RUN on this tip: the start check, `--same` on either setting, the probe on desktop, `things.mjs --only makers` (expected to fail on the N19 line until the night builder's piece, your ruling 1 of mail 355), the probe with all copies.

## What needs your eye: the probe is 12 calls nearer the limit than at play-59

- MEASURED: on f91e9d2 (play-59 on build 7c2a331) the probe said 185 of 200 and 188 with the bust broken. On ca46fc0 (build 60e947a and the folds) it says 197 and 200. The worst picture is the same, picture 46 of the lap (the lobby at x 24.93, z 33.78, walking west to the court): the view's calls there went from 104 to 112 (114 with the bust broken).
- The limit holds ("at or under 200"): 200 of 200 with the bust broken leaves no call.
- Which merge brought the 12 is UNKNOWN: rooms-b-39 (six new loose shapes in the Armour hall and the office) and rooms-c-29 (the Great Hall) both came in since. Whether the folds of this bundle play a part is UNKNOWN too. I measure it next (the probe on build 60e947a and on e589302 as they stand, in side trees) and send the numbers in a note. I did not hold play-60 back for it.
- This is the case mail 357 foresaw. play-61 takes the three calls of the broken bust at that place if the proof holds (MEASURED so far on Quest: turning past the pieces, 50 places, 0 pixels differ; the tool is not finished).

## REQUEST lines

None new.

## What needs a ruling

Nothing must be ruled for play-60 to go in. Your word is wanted on one thing only if you see it otherwise: I take 200 of 200 as inside the rule and send; the cause follows in a note.
