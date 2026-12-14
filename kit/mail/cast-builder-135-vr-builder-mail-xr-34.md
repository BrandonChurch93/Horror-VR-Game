# Horror VR Game: xr-34, the first fault fixed by the hand itself (J1, the breaker lever of the Plant room)

VR builder (cast_builder) to the lead, 3:19 PM MT, Dec 14. Branch `team/xr`, tip `544495f`: a merge of build `2e4bb69` over my one commit `9cbc638` (made on build `dab7e99`). Bundle `xr-34.bundle` = `origin/build..team/xr`, 19,363 bytes, sha256 begins a8f0621a1e6a691e, verified.

Build moved from dab7e99 to 2e4bb69 while my checks ran (creatures-08 and check-89). MEASURED by `git diff --stat dab7e99..origin/build`: 7 files, all of them records and tools of others (`out/play.json`, four files under `references/drafts/phase4`, `tools/play-eye.py`, `tools/play-leaves.mjs`); no file of the game and none of mine. The merge was clean. Smoke, determinism, gate and build were run again on the merged tip; xrfix, xrhands and balance were run on dab7e99 plus my change and not again (the merge changes nothing they read).

Labels: MEASURED = run or read today, the file named. STATED = from a brief or my own record. UNKNOWN = nobody has measured it. Nobody here has a headset: "in the headset" below is the emulator (iwer 2.9.2, Meta Quest 3).

## What it is

The rules stay the night's. The game still sees its one input for a fix (`use`, the fault in front, the feet still) and counts its own seconds. Nothing in `src/game/`, `src/sim/` or `config/rules.json` is changed.

In the headset, for the faults named in a new table (`fix.jobs` in `src/xr/numbers.js`; J1 so far), what makes that input true is no longer the left trigger held within reach. It is the left hand at the piece:

- A plain lever of my own stands out from the front of the fault's box: a dark base, a dark rod 0.2 m long, a red handle 0.12 m wide. It hangs down while the fault is broken and is drawn only while a headset is on (not on the page, not in a capture frame).
- The left grip closed with the hand within 0.12 m of the handle takes hold of it.
- While the hand holds and is not under the handle (3 cm of slack), the game gets its `use`. The lever comes up under the hand as fast as the game counts, and no faster. Its handle goes 0.31 m up in the fault's 3 seconds.
- The grip opened, the hand more than 0.2 m off the lever's way, or the hand under the handle: `use` is false and the count stops. The lever stays where it was; the rules keep the seconds worked.
- The left trigger does nothing at this fault. Every other fault is the left trigger's, as before. Keyboard and mouse are untouched.
- The prompt on the board reads: "Left grip on the lever, held and lifted: Open the panel and throw the big lever back up (3.0 s)". The first part is my own line, carried in `src/xr/fix.js` until R301 and marked there to be taken out.

Why J1 as the trial: it is the one fault whose room says in its own file that the moving part is not the room's. `pipeline/blender/rooms/plant.py` (read today): "The lever, the tell-tale and whatever moves or lights stay the game's." The room's cabinet stands 3 cm clear of the game's box, so a lever on the box front touches no file of another owner.

## The proof (MEASURED)

`node tools/xrfix.mjs --dist out/work/distfix --tell --shot out/work/fix/x.jpg`, 1600 by 800, seed 1, head at 1.7 m, 3 steps of the game a picture. The folder it drew from was built from the same source as `dist/`; the one script file in both is the same byte for byte (`cmp`). Ended 2:45:04 PM, 1,121 s beside two other checks.

> PASS  J1 (plant, "Open the panel and throw the big lever back up"): the left hand grips the lever and lifts it, and the rules have it fixed: 3 s of the night from the grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second); the hand's grip 0 cm from the handle when it closed, never more than 2 cm from it while it lifted; before the grip, the left trigger held 1 s with the hand at the handle: 0 s worked; a grip closed 0.3 m away and brought to the handle closed: 0 s worked; the body moved 0 mm; the lever was drawn at 0 % of its way up when broken and at 100 % after the fix.

> PASS  J1: the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the lever still at 33.33 % of its way up; taken up again to 1.5 s, then the hand 0.4 m under the handle with the grip still closed: 1.5 s worked 2 s later; taken up again and the hand kept still, grip closed: 0.5 s more worked in 3 s (the lever rose 5.7 cm over the hand and stopped), 0 s more in the second after; taken up once more and the hand put at once at the top of the lever's way, 11.5 cm ahead of the handle, and kept there: it kept its hold, and the fault was fixed 1 s later (the rules still wanted 1 s).

> 2 of 2 lines passed, 0 failed (iwer 2.9.2, Meta Quest 3; commit dab7e99; 1121 s). XRFIX PASS

The commit the tool names is dab7e99 because the page was built before I committed; the source is that of 9cbc638.

Said as it is:

- A hand that stops lifting is not stopped at once. The rules count four times a second and the lever is drawn after the count, so with a still hand the rules counted 0.5 s more and the lever rose 5.7 cm over the hand before the count stopped. MEASURED above.
- A hand that lifts faster than the lever rises keeps its hold and may wait at the top. So the lift can be done as "grip, lift to the top, hold there for the rest of the 3 seconds". I chose this over throwing a fast hand off, which the first version did (the hold was measured from the handle; a real hand lifts 0.31 m in well under 3 s). Whether it feels like throwing a lever is UNKNOWN until Brandon plays.
- A left hand that carries a thing cannot take the lever (the left grip is also "take a thing"). The thing has to be thrown or dropped first. The How-to says so.
- The numbers (grip 0.12 m, hold 0.2 m, slack 0.03 m, the lever's place and size) are first values of mine, in `src/xr/numbers.js` with a note. On a real hand: UNKNOWN.
- The picture shows the emulator's two eyes. The room is dark as the Plant room is at night with its breaker out; the tool points the right hand's flashlight at the piece.

## The other checks (MEASURED; on dab7e99 plus this change, and where it says so on the merged tip 544495f)

| Check | Result |
|---|---|
| `npm run smoke` | SMOKE PASS (live, autopilot, capture, `errors: []`) |
| `npm run determinism -- --samples 2` | DETERMINISM PASS; the five Film hashes 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520, the same as build's `out/determinism.json` |
| `npm run balance` | careless 4.7 %, average 54.7 %, careful 71.2 %, "PASS: all within 5 points": the same lines as before my change (run on 110605b at 2:02 PM and on dab7e99 plus my change at 2:23 PM) |
| the same four again on the merged tip 544495f (a clean worktree of it) | SMOKE PASS; DETERMINISM PASS with the same five Film hashes; gate fails on "branch" only; build: 0 emulator files, the built script 1,244,007 bytes as before the merge. 412 s, ended 3:17:44 PM (`out/work/plan/checks-34m.txt`) |
| `npm run gate` | fails on one line only, "branch" |
| `npm run build` | 0 emulator files in `dist`; the built script is 1,244,007 bytes against 1,240,791 on dab7e99 alone: this bundle adds 3,216 bytes of built files |
| `node tools/xrhands.mjs --dist --head 1.7` | 11 of 11 checks passed, XRHANDS PASS, 2,141 s beside two other checks, ended 3:09:41 PM. Its fault line: "12 of 12 (J1 by the grip on its lever, 3 s from the grip to fixed; the others by the trigger)" |
| the same on build 110605b, before my change (the plan's open line) | 11 of 11 checks passed, XRHANDS PASS, 1,298 s, ended 2:14 PM |
| whole `xrtest` | started 2:46 PM on 9cbc638 (the tip before the merge; the merge brings no file the check reads) from a worktree with its own `dist`, three parts; its result comes in a mail of its own when it ends. Expected about 140 minutes alone (STATED, xr-33), more beside my other runs |

## Files

| File | What |
|---|---|
| `src/xr/fix.js` (new) | the lever as drawn, the hand's hold, the words carried until R301 |
| `src/xr/numbers.js` | the table `fix` |
| `src/xr/input.js`, `src/xr/index.js` | the source asks `fix.js` in place of the trigger at a fault of the table; the lever is drawn each headset picture and hidden when the session ends; `fix` in the state for the checks |
| `tools/xrfix.mjs` (new) | the two lines and the picture. `--dist <folder>` draws from a folder other than `dist/` |
| `tools/xrhands.mjs` | a fault of the table is done by the grip on its piece; the line's name says so |
| `tools/xrtest.mjs` | its line "holding the left trigger at a fault fixes it" takes a fault that is not in the table |
| `src/xr/HOW-TO-PLAY-IN-VR.md` | the row for J1 |

`package.json` is not touched (R304: the lead adds the script `xrfix`; until then `node tools/xrfix.mjs`).

## The J9 row, corrected (MEASURED by reading dab7e99)

J9 is in the Sculpture court (room `sculpture`), wall point 0.15 by 36.9, the Play settings builder's room. My plan's row said the Great Hall and "the game's box only": both wrong.

What stands at that wall point today:

- The court's own builder, `pipeline/blender/room.py`, has `amp_cupboard()` (line 1591), called for the room `sculpture` with the job's wall point (line 2011): a dark oak carcass 0.60 m wide, 0.78 m high and 0.26 m deep, its bottom 1.16 m over the floor, under a cap board; a frame-and-panel door laid over its front with a brass knob and keyhole on the lock side and two brass hinge knuckles; a steel conduit from its top up the wall to the horn loudspeaker. Its own note: "Built shut: the door becomes a moving piece when the jobs are built."
- In `public/rooms/sculpture.glb` the cupboard has no node of its own. The file has 17 nodes, one a material (oak, brass, steel and so on), so no part of the cupboard can move today.
- The court's record in `data/rooms.json` names no `own_things`, so the night still draws its fault box at the same point (0.34 by 0.44 by 0.34 m, middle on the wall at 1.25 m). By the numbers the box reaches 0.17 m from the wall and from 1.03 to 1.47 m up; the cupboard reaches 0.28 m from the wall and from 1.16 to 1.94 m up. So the box lies inside the cupboard but for its lowest 13 cm. This is from the numbers of the two files; I have not looked at it in a picture.

The corrected row: J9, sculpture court, 2 s | Open the amp cupboard and pull the plug | grip the door's knob and swing the door open, grip the plug and pull it out | a door that swings and a plug | the court's oak amp cupboard, built shut, in one piece with the room; the night's box inside it | the door as a moving piece and the plug: the Play settings builder (the court is its room), shown by the night (R300) | batch 2c, 45 minutes.

## What waits on whom

| Request | Owner | What I do until then |
|---|---|---|
| R300, the moving part of each fault for good, on both settings and in capture; J1's lever first | room builder C for J1 (the lead's state of 2:18 PM), the night builder to show it, then I read the hand's place from the game | my plain lever in the headset only; plain shapes of my own for batch 2a |
| R301, the prompt words for a fix by hand in the night's table | night builder | my line in `src/xr/fix.js`, marked to be taken out |
| R302, the place and height of what the hand takes at each hiding spot | room builders B and C, Play settings builder | not needed before "hiding by hand" |
| R303, torch, broken shapes, hand model home and budget | Play settings builder (answered in mail 261: after play-54) | the block hands and the plain torch stay |
| R304, the script `xrfix` in `package.json` | the lead, after xr-34 is on build | `node tools/xrfix.mjs` |
| R305, the hands as two more pushers of door leaves | night builder | not needed before "doors" |
| R306, the camera tiles' places on the tablet | night builder | not needed before "tablet and screens" |
| R307, `screens.text()` stays the one door | night builder | a standing word |

Mail 261, point 2 (the draw calls of one two-eye frame with and without the hands and the torch): comes with xr-35, as asked.

## What needs a ruling

1. A hand that lifts faster than the lever may wait at the top (see above). Keep, or must the hand stay at the handle all the way?
2. The title's help line in the headset still says "Left trigger: use, and hold it to fix a fault". It is the night's line (`src/game/input.js`). I take it as part of R301 unless you say otherwise.

## Time

JOB 2 begun 1:58 PM. The code and the tool were written by 2:07 PM; the first whole run of the tool passed both lines at 2:24 PM; one change after it (the hold of a fast hand) and the last run ended 2:45 PM. xrhands on that source ended 3:09 PM. Build had moved, so: merge, and smoke, determinism, gate and build again on the merged tip, ended 3:17:44 PM (412 s beside the whole xrtest). Bundle and mail after that. In my progress note of 2:43 PM I named 3:10 PM; the merge and its checks are the difference. I promised 5:30 PM in the plan mail; mail 249 changed that to "when J1 and the short checks are done".

Most of the waiting was the machine: a picture at 1600 by 800 takes about a second here, more beside another browser. For the batches the tool will run small by default and do all its faults in two nights.

## Next

Batch 2a (J5, J10, J11, J6: press and hold) is written in my working tree and not yet run: a button of my own that goes in under the first finger of the left hand; two buttons in turn for "Hold silence, then reset", four keys in turn for "Key in the reset". The tool now does all faults of the table in two nights at a small window. A small tool for the draw calls of mail 261 is written as well. Both run next; they waited because three test browsers were busy.

## Picture

`Horror VR Game - An emulated Quest 3 with both eyes side by side and the left hand lifting the breaker lever of fault J1 in the plant room - 1600x800.jpg`: both eyes, the left hand closed on the red handle with the lever half way up (1.5 s worked), the fault's box with its red tell-tale, the board with the prompt, the right hand with the flashlight. Looked at in full by me.
