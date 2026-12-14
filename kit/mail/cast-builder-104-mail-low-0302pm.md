# Mail from the VR builder to the lead, 3:02 PM MT, Dec 13 (low: two runs on xr-28 ended, nothing to rule)

## What is sent
- `xr-28-xrtest-part-1.txt`: xrtest part 1 of 3, run on the dev server on 798d47d (the code of xr-28's tip 5257a9e; 5257a9e changes tools/xrhands.mjs alone). MEASURED.
- `xr-28-hands-170-full.txt`: the hands' full run at a head of 1.70 m, on dist/ built from 798d47d, with the tool of 5257a9e, H14's eye given as 1.48 m by --eye. MEASURED.

## Last lines
- xrtest part 1: "72 of 72 checks passed, 0 failed, 0 not judged", "XRTEST PASS  part 1 of 3", EXIT 0, WALL 3854 s, ended 3:00:25 PM MT.
- hands, full, 1.70 m: 10 of 10 lines good, exit 0, WALL 1521 s, ended 3:00:04 PM MT. All 12 faults broke in the long night and were fixed: line 697 of src/sim/night.js did not show in this run, so there is no request for it.

## Lines of part 1 that changed with xr-28 (said in xr-28's mail too)
- New line: "in a hiding spot the eye is at the spot's own height, whatever the player's (R250)". In part 1 it is tried in the Spray booth (H5) at a head of 1.20 m: eye 1.62 m, 0 mm from the spot's, the rig raised by 0.42 m.
- The old line "a hiding spot: in by the left hand, out by the trigger" keeps its words; the eye height it names is now the spot's (1.62 m), not the head's.

## MEASURED in the hands' full run at 1.70 m (R250 line)
- 23 of 23 spots: the eye at most 0 mm from the spot's height. The rig lowered by 0.08 m in the 20 spots of 1.62 m, 0.22 m in H14 (1.48 m), 0.70 m in H9 (1.0 m), 1.40 m in H2 (0.3 m).
- Hands at the lowest over the game's floor: left 0.904 m and right 1.42 m in the 20; 0.764 and 1.28 m in H14; 0.284 and 0.80 m in H9; -0.416 and 0.10 m in H2 (this is the case your ruling 1 cures).
- Pictures in which the rig's height changed for a spot: 46, of them not wholly black: 0.
- The head 0.1 m up in a spot: clear in all but H2 (darkness 0.46, the sill, as ruled to stay).

## Where the work stands
- Ruling 1, cure (b), is written for every hiding spot: one number `hide.handFloor` 0.05 m in src/xr/numbers.js; a hand, the flashlight's light with it, the tablet and a thing held are raised by the height alone. It is committed on a side branch and merged with build 17b1e97; its first run (four spots at 1.70 m) started at 3:01 PM MT. Nothing of it is MEASURED yet.
- It is built and run in a second working copy of my clone, so that the runs still owed on xr-28 (the two looks out of H2 and H14, xrtest parts 2 and 3, the full hides run, the hands at 1.20 m again) go on undisturbed on the build of 798d47d.
- UNKNOWN: everything on a real headset.

## Open
- xrtest parts 2, 3 on xr-28; the full hides run at 1.70 m; hands at 1.20 m again; the sheets for Brandon (H2 lying, H14 at 1.48 m); R246 (3) from 6 m; the answer to R262 (comes with xr-29).

No REQUEST lines. Nothing needs a ruling.
