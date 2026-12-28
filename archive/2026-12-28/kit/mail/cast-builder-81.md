xr-21 (item 2 of the list: the mugs on the staff room's table, N10). Sent 2:57 AM MT, Dec 13.

BUNDLE: xr-21.bundle = origin/build..team/xr, verified. origin/build is still 3152910 here, so it holds two commits:
- ed10a78: xr-20 again, as sent at 2:31 AM (tools/xrreach.mjs and its package.json line). Nothing new in it.
- 20d8505: xr-21. src/xr/numbers.js (new: handReach), src/xr/hands.js (uses it for a thing to throw), tools/xrreach.mjs (reads the same rule), src/xr/HOW-TO-PLAY-IN-VR.md (one sentence in the row "Pick up a thing to throw"). package.json is not touched. No built files.

WHAT IT DOES: the rules let the body take a thing that stands on furniture from further off than their plain 1.3 m (hand.lean: take = the nearest place to stand + 0.4 m; 1.65 m for N10). The left hand now gets the same more: it counts within XR.hand.reach + (take - use) of a thing to throw. For N10 that is 0.35 + 0.35 = 0.70 m. For the other eight things to throw take = use, so nothing changes. No rule and no map number is touched.

HOW FAR THE HAND IS HELD OUT FOR N10 AFTER IT (MEASURED, node tools/xrreach.mjs, the map alone):
- 0.55 m from the middle of the body at the best place, which is the table's edge at (46.0, 3.75), the body 1.25 m from the mugs. Before: 0.90 m.
- 0.77 m from N10's own standing point on the walking grid (45.75, 6.45). Before: 1.12 m.
- Everything else as in xr-20: XRREACH PASS, 5 of 5; 55 of 62 things used with the hand at the body's middle; furthest out at their best places: N10 0.55, N27 0.40, N8 0.35, N12 0.35, N26 0.35 m.

CHECKS (MEASURED here, 4 cores):
- Part 1 of the VR check at 640x320 on this tree: "66 of 66 checks passed, 0 failed, 0 not judged", "XRTEST PASS  part 1 of 3", EXIT 0, 1,231 s. The three throw lines pass as before (bottles, paint tins, cleaning cart).
- npm run smoke: SMOKE PASS. npm run determinism -- --samples 2: DETERMINISM PASS, the five pictures unchanged (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a). npm run gate: fails on "branch" only. Built; 0 files of the emulator in dist. 179 s.

WHAT IS NOT PROVEN YET: N10 itself taken by the grip in the emulated headset. The VR check's throw lines stand 0.7 m from a thing and cannot stand at N10, so they do not reach it. That proof comes with item 3 (tools/xrhands.mjs), which takes all nine. It is written and its first run started at 2:56 AM; how long it runs is UNKNOWN until it ends.

ONE THING TO KNOW: the left hand lights a little when it is near enough to take something. Near N10 it now lights from 0.70 m and not from 0.35 m. The grip still takes only what the game's body offers.

UNKNOWN: whether 0.55 m held out over a table is easy with a real arm, and how it feels. Nobody has a headset.

OPEN: nothing new. No REQUEST lines in this one.
NEXT: item 3, then the short look of item 12, then item 4 when you say play-27 and night-20 are on build.
