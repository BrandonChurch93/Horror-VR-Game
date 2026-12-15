# VR builder to the lead: xr-39 (R320 the room's lever and buttons in the hand, R354 the room's place for the hand at a hiding spot), 7:05 AM MT, Dec 15

## The mail

VR builder, 7:05 AM MT, Dec 15. HIGH. xr-39: R320, R354.

xr-39.bundle: team/xr 74a9a87 over build 6ef84d7. Long checks ran on 04f7a54 (no game file differs); the short ones again on the tip. Built script +4,346 B, no other built file.

R320 done (MEASURED, emulated Quest 3): the hand takes the room's own lever (J1) and buttons (J5, J10, J11, J6); mine is only a thin amber ring round the button in turn. Fits night-43's `back`.

R354 done with my files alone; in play since the fold: at 9 of 23 spots the edge stands at the room's place.

NEW, OPEN: since the fold the night poses J7's case door and key and J12's tap handle; my plain parts stand beside them (J12 pictured).

Title: the settings line shows once (stopgap).

Next: xr-40, the words (R332 to R334, closing R326), about 9:45 AM MT; xr-41, J7 and J12, about 12:00 PM MT. Both estimates.

PASS: smoke, determinism (five hashes unchanged), gate ("branch" only), xrglove 10/10, xrfix 12/12, xrhands 11/11, xrset 15/15. The whole headset test starts now.

UNKNOWN: a real finger on J6's keys.

Waits: night, two REQUEST lines in the copy; Play settings R303, R306, R307; rooms R300.

## What the bundle holds

xr-39.bundle is `origin/build..team/xr`: team/xr 74a9a87 over build 6ef84d7, these commits (the merges of build carry no trailer; the two commits of mine carry it once each)

```
74a9a87 Merge remote-tracking branch 'origin/build' into team/xr
8a38bab Merge remote-tracking branch 'origin/build' into team/xr
04f7a54 Merge remote-tracking branch 'origin/build' into team/xr
809e086 VR: the room's buttons with night-43 (a button goes back by itself), and the settings line once on the title
df424fd Merge remote-tracking branch 'origin/build' into team/xr
7fbb903 Merge remote-tracking branch 'origin/build' into team/xr
b5fa7c1 VR: the hand takes the room's own lever and buttons (R320), and a hiding spot's edge stands at the room's place for the hand (R354)
```

Built bytes: the built script is 1,320,376 B on 04f7a54; on build 6e175f3 it is 1,316,030 B (build 6ef84d7 differs from 6e175f3 in the records (kit/, out/play.json) and in two tools of the hand-play checker (tools/play-buttons.mjs, tools/play-eye.py): `git diff --stat 6e175f3 6ef84d7` names no file under src, config, data or public): the bundle adds 4,346 B to the script and no other built file (both built with vite; the file lists of the two dist folders compared: the 122 other files of the base are the same byte for byte, and index.html differs by the script's name alone; the work tree of the tip also holds the 24 git-ignored 2k textures (public/tex/*/*_2k.jpg, not in git and not in the bundle), which the work tree of the base does not hold).

Files changed, all mine: `src/xr/fix.js`, `src/xr/way.js`, `src/xr/numbers.js`, `src/xr/HOW-TO-PLAY-IN-VR.md`, `tools/xrfix.mjs`, `tools/xrfixdo.mjs`, `tools/xrhands.mjs`. Nothing of `src/game/`, `src/sim/`, `config/rules.json`, a room's files, `data/` or `src/main.js` is changed. Keyboard and mouse are as they were.

## R320: the hand takes the room's own lever, and the room's own buttons

What was wrong on build 0dc5b6d (MEASURED, picture `out/work/r320/before-J1.jpg`, looked at): since night-41 the night poses the room's parts as a fix goes on, so at J1 my plain red lever stood in front of the room's lever and both moved. The request R320 was due; I had mailed at 2:56 AM that it waited on the night, which was wrong (corrected in my mail of 4:14 AM).

What it does now (`src/xr/fix.js`):

- In each picture it reads `game.things.grips()`. A fault is "real" when the night's parts for it match my row for it in number and kind (the room's lever, a turn, for my lever; the room's buttons, slides, for my buttons). That holds for J1, J5, J10, J11 and J6 on this build.
- At a real fault nothing of mine is drawn but one thin ring (below). The handle of the lever and the face of each button are the night's own place for the hand, as posed in that picture. How far a part has come is what the night says.
- The lever: the hand must close its grip within `fix.grip` (0.12 m) of the room's handle and go on along the handle's way; the way is the line through the places the handle has been seen at. The count runs as before: the game sees its one held `use` while the hand is there and going up.
- A button: the first finger's end must come to the room's button from in front (its way out is measured from where the button has been seen out and furthest in; MEASURED equal to the map's wall normal at all four faults) and stay. The game sees its held `use` while it is there.
- With night-43 (on build since 5:12 AM) a button or a key goes back by itself (`back`): it is out while nothing presses it, in only while the hand is at the work and the count is in its share, and out again when its share is over and when the fault is fixed. So the button in turn is not read from how far the parts are. It is the one whose share of the fault's seconds the count is in; the shares are read from the room's record (`move`, a part's `share`, left out: all alike), made as `src/game/own.js` makes them, since `grips()` does not say them. My first version of 4:24 AM read the turn from the parts and would have stuck at the first button with night-43; found on reading your mail 403, cured before any bundle.
- The ring: a thin amber ring of mine round the room's button that the count is in, while the fault is broken and the player is within 8 m. It is the only thing that says which of the Lobby's two buttons or the Armour hall's four keys is next. STATED choice. Its numbers: `fix.ring` 0.0015 m thick; radius J5 0.024, J10 0.016, J11 0.011, J6 0.012 m.
- The plain lever and the plain caps stay only for a page that holds no such body (`?props=0`, `?rooms=0`). The plain lever's numbers are now the room's, as R320 asks: arm 0.36 m (the record's grip is 0.2758 m under and 0.2314 m out from the hinge), hinge 0.11 m from the wall and 1.25 m up, from 50 degrees under level to 50 over: the handle goes 0.55 m up.
- The other seven faults (J2, J3, J4, J7, J8, J9, J12) keep their plain parts. Two of them are now wrong in the same way J1 was: see "New and open: J7 and J12" below.

MEASURED with `tools/xrfix.mjs` on an emulated Quest 3, on 04f7a54 (the lines are below, word for word). The two ends of the lever's way and the places of the second to fourth key of J6 are from the run at 1,600 by 800 at 4:53 AM on build 0dc5b6d with my edits; this run prints the first place of each and the 0.552 m, and they are the same:

| fault | the room's part | where the hand takes it (map x, m up, map y) | seconds, beside the rules' | other |
|---|---|---|---|---|
| J1 Plant | breaker_lever | handle 59.509, 0.974, 2.6 going to 59.509, 1.526, 2.6 | 3, 3 | 0.552 m up; the hand's place 0 mm from the night's |
| J5 Loading dock | hoist_button | 0.268, 1.25, 7.7 | 6, 6 | seen 4.79 mm in at most under the finger, out again when fixed; ring 4.8 cm across |
| J10 Lobby | fire_silence, fire_reset | the first 26.218, 1.25, 39.035 (rooms-b-42 moved the two; before it they were at 39.1 and 38.9) | 5, 5 | 2.7 mm in each at most, out again; ring 3.2 cm; a push on the one without the ring: 0 s |
| J11 Security office | recorder_restart | 25.4, 1.25, 36.193 | 8, 8 | 1.94 mm in at most, out again when fixed; ring 2.2 cm |
| J6 Armour hall | reset_key_1, _5, _9, _enter | 0.219, 1.283, 23.322; 0.219, 1.261, 23.3; 0.219, 1.239, 23.278; 0.219, 1.217, 23.278 | 4, 4 | 1.5 mm in each at most, out again when fixed; ring 2.4 cm; a push on a key without the ring: 0 s |

What that does not show:

- A room's button goes in as the night counts (2 to 5 mm over its share of the fault's seconds), not under the finger, and comes out when the finger leaves it. The finger's end is drawn at least 6 mm inside the button while it counts (`fix.in`). How that looks in a headset is UNKNOWN.
- The keys of J6 are 22 to 31 mm apart (MEASURED from the four places above). The finger counts within 5 cm of a button's middle line (`fix.press`), so at J6 the finger's end is within reach of more than one key at once; the key pressed is the one whose middle the finger's end is nearest to, and only the key with the ring counts. Between two keys that leaves 11 to 15 mm to either side (half of 22 to 31 mm). Whether a real finger holds that is UNKNOWN.
- The lever's handle starts 0.974 m over the floor. The emulated hand was 0.887 m from the head in a straight line at the grip, with the body at the map's standing place (59.05, 2.75) and the head at 1.7 m. Whether a real arm reaches it from there without a bend of the body is UNKNOWN.
- The lever's way is learnt from where the handle is seen. If a page poses the lever only once (never seen to move), the hand's way is the chord to the top the night names; with no top named it counts any lift. Not met in the test.

REQUEST: night builder or room builders (the lead says whose): light the room's own part that a fix is at (the button or key in turn), so that my ring can go. Until then the ring stays.

REQUEST: night builder: say in `things.grips()` each part's share of the fault's count (`lo`, `hi`, as `movesOf` has them), or which part the count is in, so that `src/xr/fix.js` need not make the shares again from the record. Until then it reads `data/rooms.json` itself.

## New and open: J7 and J12 (not cured in this bundle)

Since the fold came onto build (6e175f3, about 5:50 AM MT) the folded record gives `move` for two more faults (MEASURED in `data/rooms.json` on build):

- J7, the display case: `case_door`, a turn about the upright from -100 to 0 degrees, and `case_key`, a turn about its own line from 0 to 90 degrees.
- J12, the tap: `tap_handle`, a turn about the upright from -90 to 0 degrees.

So the night now poses the room's own case door, key and tap handle as the fix goes on, and my plain parts for J7 and J12 are still drawn and still what the hand takes: my rows for them are of other kinds (a leaf and a knob), so they are not "real" in the sense above. That both are drawn at once is MEASURED for J12 in a picture (the fourth picture: my yellow knob in the glove beside the room's tap) and STATED for J7 from the code and the record: its picture (`out/work/r354/tip/dbl-J7.jpg`, looked at) shows my yellow part in the glove, but the case is too dark in it to tell the room's door. It is the same fault as my red bar in front of the room's lever at J1. The fix itself still works by the rules (MEASURED: the lines J7 and J12 of xrfix below pass).

Not in this bundle because it came with the fold, an hour before the bundle was due, and each needs a new kind in the hand (a door taken at its edge and swung, a key turned, a tap handle turned) with its own test line. It is xr-41, after the words: about 12:00 PM MT, an estimate. xr-40 (the words) is about 9:45 AM MT, an estimate: the whole headset test runs until about 8:50 AM and leaves one browser for the checks of xr-40.

## The title's settings line (note a of mail 403)

With night-43 the night's help for a headset has a third line, the way to the settings board (R334), and my own line of the title said the same: twice on the title, and with the flashlight in the left hand once with the wrong letter (the night's table `headset` says Y; mine says B). In this bundle the source's words leave the night's third line out, so the title says it once, with the right letter, as before night-43. That is a stopgap of one line in `src/xr/fix.js`.

The whole of it is the next bundle, xr-40: the source says the bare word `headset`, `light` and `atEdge(code)`; my `over()` and its copy of the lines go (note b); my own settings line of the title goes; the words at a hiding spot are the night's (R333). That closes R326 on my side. Note c (the bodies of J6 and J11 shown by the night) needs nothing of me: MEASURED above, the hand takes them.

## R354: the edge of a hiding spot stands at the room's own place for the hand

It can be done with my files, and it is done. It shows in play now: the fold of the Play settings builder (play-64, R358) is on build since about 5:50 AM MT, and `data/rooms.json` holds the nine lines with `grip` (MEASURED in the file).

What it does (`src/xr/way.js`): a line `{"code": "Hnn", "grip": [x, up, z]}` in a room's `own_things` gives the place of the edge a hand takes to get into that spot. It is read from `data/rooms.json` itself (the file the page holds already); the night's `ownThings()` need not keep it for me. My plain leaf or cloth still hangs from the edge: the room's own door does not move yet. Getting out, inside the spot, is as it was.

MEASURED offline on the six records of rooms-b-41 against `data/map.json`, before the fold; the nine lines in the folded `data/rooms.json` give the same places in the run in play below (`out/work/r354/offline.txt`):

| spot | room | kind | grip (x, up, z) | m from the spot | m from the way in | m off the middle line |
|---|---|---|---|---|---|---|
| H1 | dock | shut | 10.9, 1.05, 1.8 | 0.70 | 0.55 | 0 |
| H2 | dock | under | 3.8, 0.5, 6.0 | 1.05 | 0.45 | 0 |
| H11 | armour | shut | 0.9, 1.05, 14.5 | 0.60 | 0.55 | 0 |
| H12 | armour | soft | 13.0, 1.05, 28.0 | 1.60 | 0.50 | 0 |
| H17 | antiq | shut | 46.8, 1.05, 28.8 | 0.50 | 0.50 | 0 |
| H18 | antiq | shut | 57.6, 1.05, 17.6 | 0.60 | 0.50 | 0 |
| H21 | lobby | soft | 32.9, 1.05, 35.85 | 0.50 | 0.50 | 0 |
| H22 | office | shut | 21.38, 1.02, 39.15 | 0.39 | 0.48 | 0.18 to the left |
| H23 | rest | shut | 36.705, 1.015, 38.407 | 0.72 | 0.50 | 0.205 to the left |

Two things I decided, STATED:

- A grip is taken when it is within 1.0 m (`way.far`) of the line between the spot and its way in, on the map. Measuring from the spot alone would have refused H12 (1.6 m from its spot, and right). A grip outside that is left out, the stand-in place is kept, and `state().way.grips.refused` names it.
- Where the grip is off the middle line (H22, H23) my plain leaf reaches from it toward the line, over the opening. On the line it lies to the side away from the hand that uses, as before.

MEASURED in play, emulated Quest 3 (`tools/xrhands.mjs` on 04f7a54, where the fold is the Play settings builder's own and nothing is folded by hand; the lines are below): XRHANDS PASS, 11 of 11 checks (3,072 s beside other runs). All 23 spots were got into and out of by the left hand on the edge over three nights; at 9 of the 23 the edge stood at the room's own place for the hand (H1, H2, H11, H12, H17, H18, H21, H22, H23), and the grip closed on the edge at most 0 cm from it. The trigger with the hand at a spot took nobody in at 23 of 23.

The same was MEASURED earlier on 7fbb903 with the six records folded by hand for the test only (11 of 11, the same nine spots), before the fold was on build.

Not run: `tools/xrhides.mjs`. The edge inside a spot is unchanged.

For your eye, as you wrote: at H11, H12, H17 and H18 the place is a point on a plain face; my plain leaf or cloth hangs there as before.

## What is open

- The hand's ring round a room's button (the REQUEST above).
- J6: one key out of four with a real finger: UNKNOWN.
- J7 and J12: the section above; xr-41.
- At a hiding spot the room's own door or cloth does not move; my plain leaf or cloth is still drawn at all 23 spots, at 9 of them from the room's place for the hand.
- xr-40, with me: the words (R332, R333, R334 on my side; closes R326).
- From before, unchanged: a held thing in the glove; the tablet and screens (R306, R307); the slant, cause UNKNOWN; the thumb 5.4 mm into the torch's head.

## What waits on whom

- Night builder: R359 (`grip` kept in `ownThings()`; I do not wait on it: I read the record myself); the two REQUEST lines above when the lead has numbered them.
- Play settings builder: R303, R306, R307.
- Room builders: R300; the lit part in turn, if the lead gives it to them.
- Brandon's eye in a headset: the faint outline of the glove in the dark; a part found without the reach glow; the small keys of J6; the lever's reach.
- With me: the whole headset test, xrfix for the second night and the balance on this tip, started with this mail, the result comes LOW; then xr-40 (the words), then xr-41 (J7 and J12).

## The checks, word for word

Run on 04f7a54. The tip of the bundle, 74a9a87, is 04f7a54 with the merge of build 6ef84d7 on top, which brings records and two tools of the hand-play checker (tools/play-buttons.mjs, tools/play-eye.py; none of my checks runs them): no file under src, config, data or public differs between 04f7a54 and 74a9a87 (`git diff --stat`). Because build moved at about 6:57 AM MT, smoke, determinism, gate and the build were run again on 74a9a87 itself (first block below); the built script of 74a9a87 has the length of that of 04f7a54 (1,320,376 B) and differs from it in 5 bytes, MEASURED with `cmp`: the short name of the commit, which the page holds. Two browsers at most at any time.

### smoke, determinism (2 samples), gate, build (`out/work/checks.sh`) on 74a9a87, the tip of the bundle

```
START 6:59:03 AM 74a9a87
checks EXIT 0 WALL 320 s ENDED 7:04:23 AM
built script: 1320376 B dist/assets/index-C8SCOiIY.js sha256 24e21de9c112f24ddec87ece6e90ffbcda3fa2f0517aa7548cde390846c4576f
F ENDED 7:04:23 AM

{"check":"creatures=0","ok":true,"standIns":"","picture":"707971c556655e0a","errors":[]}
{"check":"stand","ok":true,"standIns":"statue@12,36.5","picture":"34628bc6f3e4118e","errors":[]}
{"check":"creatures=0 and two stand","ok":true,"standIns":"listener@12,36.5 listener@11,34","picture":"3c9ab953a9efd05a","errors":[]}
{"check":"the four pictures differ","ok":true}
{"check":"twelve faults asked two seconds apart, seeds 1 to 10","ok":true,"ended":10,"threw":[]}
SMOKE PASS
=== DET
> node tools/determinism.mjs --samples 2

┌─────────┬───────┬──────┬────────────────────┬────────────────────┬────────────────────┐
│ (index) │ frame │ same │ sha256             │ reversed           │ freshPage          │
├─────────┼───────┼──────┼────────────────────┼────────────────────┼────────────────────┤
│ 0       │ 0     │ true │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │
│ 1       │ 45    │ true │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │
│ 2       │ 123   │ true │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │
│ 3       │ 240   │ true │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │
│ 4       │ 359   │ true │ '4ca2247e431a0520' │ '4ca2247e431a0520' │ '4ca2247e431a0520' │
└─────────┴───────┴──────┴────────────────────┴────────────────────┴────────────────────┘
DETERMINISM PASS
=== GATE
> node tools/gate.cjs

PASS  approved pictures  23 of 23 hashes match
PASS  file sizes  2982 tracked files, none over 50 MB
PASS  no keys or handles in the repo
PASS  free disk  5.9 GB free
PASS  configs  showcase.json and rules.json read
FAIL  branch  on 
GATE FAILED (1)
=== BUILD
dist/assets/sight-CJL0E-EX.u8          240.00 kB
dist/assets/nav-CZoCSs2C.json        1,415.53 kB │ gzip: 219.69 kB
dist/assets/index-C8SCOiIY.js        1,320.37 kB │ gzip: 385.10 kB

✓ built in 758ms
iwer files: 0
=== DONE
Tue Dec 15 14:04:23 UTC 2026
?? tools/_j4.mjs
?? tools/_j4b.mjs
?? tools/_j4c.mjs
?? tools/_xh.mjs
?? tools/_xrfixdo2.mjs
```

### smoke, determinism (2 samples), gate, build (`out/work/checks.sh`) on 04f7a54

```
START 5:51:20 AM 04f7a54
checks EXIT 0 WALL 279 s ENDED 5:55:59 AM
built script: 1320376 B dist/assets/index-BW5ITD3z.js
dist: 118962601 B
xrglove EXIT 0 WALL 168 s ENDED 5:58:47 AM
xrcalls EXIT 0 WALL 103 s ENDED 6:00:30 AM
xrfix1 EXIT 0 WALL 1687 s ENDED 6:28:37 AM
SHORT ENDED 6:28:37 AM
xrset EXIT 0 WALL 435 s ENDED 6:35:52 AM
picfix EXIT 0 WALL 973 s ENDED 6:52:05 AM
pichide EXIT 0 WALL 395 s ENDED 6:58:40 AM
D ENDED 6:58:40 AM

{"check":"creatures=0","ok":true,"standIns":"","picture":"707971c556655e0a","errors":[]}
{"check":"stand","ok":true,"standIns":"statue@12,36.5","picture":"34628bc6f3e4118e","errors":[]}
{"check":"creatures=0 and two stand","ok":true,"standIns":"listener@12,36.5 listener@11,34","picture":"3c9ab953a9efd05a","errors":[]}
{"check":"the four pictures differ","ok":true}
{"check":"twelve faults asked two seconds apart, seeds 1 to 10","ok":true,"ended":10,"threw":[]}
SMOKE PASS
=== DET
> node tools/determinism.mjs --samples 2

┌─────────┬───────┬──────┬────────────────────┬────────────────────┬────────────────────┐
│ (index) │ frame │ same │ sha256             │ reversed           │ freshPage          │
├─────────┼───────┼──────┼────────────────────┼────────────────────┼────────────────────┤
│ 0       │ 0     │ true │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │
│ 1       │ 45    │ true │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │
│ 2       │ 123   │ true │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │
│ 3       │ 240   │ true │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │
│ 4       │ 359   │ true │ '4ca2247e431a0520' │ '4ca2247e431a0520' │ '4ca2247e431a0520' │
└─────────┴───────┴──────┴────────────────────┴────────────────────┴────────────────────┘
DETERMINISM PASS
=== GATE
> node tools/gate.cjs

PASS  approved pictures  23 of 23 hashes match
PASS  file sizes  2941 tracked files, none over 50 MB
PASS  no keys or handles in the repo
PASS  free disk  5.9 GB free
PASS  configs  showcase.json and rules.json read
FAIL  branch  on 
GATE FAILED (1)
=== BUILD
dist/assets/sight-CJL0E-EX.u8          240.00 kB
dist/assets/nav-CZoCSs2C.json        1,415.53 kB │ gzip: 219.69 kB
dist/assets/index-BW5ITD3z.js        1,320.37 kB │ gzip: 385.11 kB

✓ built in 1.16s
iwer files: 0
=== DONE
Tue Dec 15 12:55:59 UTC 2026
?? tools/_j4.mjs
?? tools/_j4b.mjs
?? tools/_j4c.mjs
?? tools/_xh.mjs
?? tools/_xrfixdo2.mjs
```

The gate fails on the one line "branch" (a helper branch, here a detached tip in a work tree). The five hashes are the five of the first determinism run.

### tools/xrfix.mjs, the first night (lines 1), all twelve faults, on the built game of 04f7a54 (640 by 320)

```
MEASURE  J1: the hand's way in the player's own room (standing), head 1.7 m over the real floor: the controller 0.99 m over the floor at the grip and 1.525 m when fixed (0.535 m up); level with the floor it is 0.531 m from the head at the grip and 0.496 m when fixed; in a straight line 0.887 and 0.525 m; the handle in the game 0.974 to 1.526 m over its floor
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the left hand grips the lever and lifts it, and the rules have it fixed: 3 s of the night from the grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second); the hand's grip 0 cm from the handle when it closed, never more than 2 cm from it while it lifted; before the grip, the left trigger held 1 s with the hand at the handle: 0 s worked; a grip closed 0.3 m away and brought to the handle closed: 0 s worked; the body moved 0 mm; the lever was posed by the night at 0 % of its way up when broken and at 100 % after the fix; the game's prompt, shown on the board: "Open the panel and throw the big lever back up (3.0 s)"; the hand takes the night's own breaker_lever@J1 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken  (the lever's handle went 0.552 m up under the hand; emulated hand, 3 steps of the game a picture)
PASS  J5 (dock, "Hold the hoist button until the door is down"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 6 s of the night from the first push to fixed, beside the rules' 6 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the night has the button 0 mm in (out again: the night's button goes back by itself; under the finger it was seen 4.79 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Hold the hoist button until the door is down (6.0 s)"; the hand takes the night's own hoist_button@J5 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 4.8 cm across; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J10 (lobby, "Hold silence, then reset"): the left hand's first finger pushes the 2 buttons in, each in its turn, and holds them, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 2, not the one with the ring: the night has it 0 mm in, 0 s worked; the body moved 0 mm; after the fix the night has the buttons 0, 0 mm in (out again: the night's button goes back by itself; under the finger they were seen 2.7, 2.7 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Hold silence, then reset (5.0 s)"; the hand takes the night's own fire_silence@J10, fire_reset@J10 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 3.2 cm across; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J11 (office, "Restart the recorder and wait for it to boot"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 8 s of the night from the first push to fixed, beside the rules' 8 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the night has the button 0 mm in (out again: the night's button goes back by itself; under the finger it was seen 1.94 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Restart the recorder and wait for it to boot (8.0 s)"; the hand takes the night's own recorder_restart@J11 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; my lit ring is round the button in turn and no other; the button looks out along 0, 0, 1 (the wall on the map: 0, 0, 1)  (the night's button goes in as the night counts, not under the finger; my ring is 2.2 cm across; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J6 (armour, "Key in the reset on the wall panel"): the left hand's first finger pushes the 4 buttons in, each in its turn, and holds them, and the rules have it fixed: 4 s of the night from the first push to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2, 3, 4; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 4, not the one with the ring: the night has it 0 mm in, 0 s worked; the body moved 0 mm; after the fix the night has the buttons 0, 0, 0, 0 mm in (out again: the night's button goes back by itself; under the finger they were seen 1.5, 1.5, 1.5, 1.5 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Key in the reset on the wall panel (4.0 s)"; the hand takes the night's own reset_key_1@J6, reset_key_5@J6, reset_key_9@J6, reset_key_enter@J6 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 2.4 cm across; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J12 (rest, "Turn the tap off"): the left hand grips the tap and the wrist turns it, and the rules have it fixed: 2 s of the night from the grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second); the hand turned 84.75 degrees with the clock, the tap 90; the grip 3 cm from the tap when it closed, never more than 3 cm from it while it turned; before the grip, the left trigger held 1 s with the hand at the tap: 0 s worked; a grip closed 0.3 m away and brought to the tap closed: 0 s worked; the body moved 0 mm; the tap's pointer was drawn at 0 degrees when broken and at 90 after the fix; the game's prompt, shown on the board: "Turn the tap off (2.0 s)"  (the tap is 7 cm across; the hand may be 8 degrees behind it; emulated hand, turned about the middle of its grip, 3 steps of the game a picture)
PASS  J3 (workshop, "Hold the reset, then turn the dial back"): the left hand's first finger holds the button in, then its grip turns the dial, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second; the hand's way from the button to the dial is in it); the parts lit and worked in this order: 1, 2; the hand took the dial when 3 s were worked, and turned 83.62 degrees against the clock, the dial 90; before the push, the left trigger held 1 s with the finger in front of the button: 0 s worked; the grip closed on the dial while the button was lit: no hold, 0 s worked; the body moved 0 mm; the dial's pointer was drawn at 90 degrees when broken and at 0 after the fix, the cap out again; the game's prompt at the start, shown on the board: "Hold the reset, then turn the dial back (5.0 s)"  (the button's part is the first 3 s of the count, the dial's the rest; emulated hand, 3 steps of the game a picture)
PASS  J4 (storage, "Turn the wheel valve shut with both hands"): both hands grip the wheel's rim and go round with it, and the rules have it fixed; the right hand keeps the flashlight: 6 s of the night from the two grips to fixed, beside the rules' 6 s for this fault (the rules count four times a second); the left hand went 121 degrees round the hub, the right 129.72, the wheel 120; the grips 0 and 1.8 cm from the rim when they closed, never more than 5.3 cm from it; the flashlight stayed on (0 pictures dark of 117), its light started never more than 5.2 cm from the middle of the right grip, and went 27 cm with that hand (the rim's way straight across: 27.7 cm); before the grips, the left trigger held 1 s with both hands at the rim: 0 s worked; the left grip alone closed on the rim 1 s: 0 s worked; the right grip alone 1 s: 0 s worked; the body moved 0 mm; the wheel was drawn at 0 degrees when broken and at 120 after the fix; the game's prompt, shown on the board: "Turn the wheel valve shut with both hands (6.0 s)"  (the wheel is 32 cm across; a hand holds within 10 cm of the rim and may be 8 degrees behind the wheel; the right grip does nothing else in the game; emulated hands, 3 steps of the game a picture)
PASS  J2 (staff, "Lift the handset, listen, hang up"): the left grip takes the handset to the ear, holds it there and hangs it up, and the rules have it fixed: 4 s of the night from the grip to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the stages in which the hand's doing counted, in their order: lift, listen, back; the hand came within 12.4 cm of the middle of the head (the ear: within 25 cm), and the handset was drawn with it up to 72.5 cm from its hook; the grip 0 cm from the handset when it closed; before the grip, the left trigger held 1 s with the hand at the handset: 0 s worked; a grip closed 0.3 m away and brought to the handset closed: 0 s worked; the body moved 0 mm; after the fix the handset is on its hook; the game's prompt at the start, shown on the board: "Lift the handset, listen, hang up (4.0 s)"  (lifting is the first 1 s of the count, listening to 3 s, hanging up the rest; emulated hand, held 12 cm beside the middle of the head, 3 steps of the game a picture)
PASS  J7 (antiq, "Swing the case door shut and turn the key"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the case door swung 30 degrees, its handle 26.9 cm straight across, then the key turned 90 degrees (the hand 71.25); the grip 0 cm from the first handle when it closed, never more than 14.5 cm from a handle while it held; the hand took the key when 2 s were worked; before the grip, the left trigger held 1 s with the hand at the case door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the key while the case door was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Swing the case door shut and turn the key (3.0 s)"  (the case door's part ends at 2 s of the count, the key's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
PASS  J8 (paintings, "Reach up, pull it shut, drop the latch"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the window went 26 cm, then the latch went 8 cm; the grip 0 cm from the first handle when it closed, never more than 14.2 cm from a handle while it held; the hand took the latch when 2 s were worked; before the grip, the left trigger held 1 s with the hand at the window: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the latch while the window was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Reach up, pull it shut, drop the latch (3.0 s)"  (the window's part ends at 2 s of the count, the latch's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
PASS  J9 (sculpture, "Open the amp cupboard and pull the plug"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 2 s of the night from the first grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the cupboard door swung 90 degrees, its handle 35.4 cm straight across, then the plug went 12 cm; the grip 0 cm from the first handle when it closed, never more than 28.9 cm from a handle while it held; the hand took the plug when 1 s were worked; before the grip, the left trigger held 1 s with the hand at the cupboard door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the plug while the cupboard door was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Open the amp cupboard and pull the plug (2.0 s)"  (the cupboard door's part ends at 1 s of the count, the plug's part ends at 2 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
MEASURE  J1: the lever's handle when the fault is broken is at 59.509, 0.974, 2.6 (map x, m over the floor, map y), 0.97 m up; the body stood at 59.05, 2.75; the head at 1.7 m
MEASURE  J5: the middle of the face of the button is at 0.268, 1.25, 7.7 (map x, m over the floor, map y), 1.25 m up; the body stood at 0.95, 7.75; the head at 1.7 m
MEASURE  J10: the middle of the face of the first button is at 26.218, 1.25, 39.035 (map x, m over the floor, map y), 1.25 m up; the body stood at 26.95, 39.05; the head at 1.7 m
MEASURE  J11: the middle of the face of the button is at 25.4, 1.25, 36.193 (map x, m over the floor, map y), 1.25 m up; the body stood at 25.15, 36.95; the head at 1.7 m
MEASURE  J6: the middle of the face of the first button is at 0.219, 1.283, 23.322 (map x, m over the floor, map y), 1.28 m up; the body stood at 0.95, 23.25; the head at 1.7 m
MEASURE  J12: the middle of the tap is at 37.9, 1.22, 35.91 (map x, m over the floor, map y), 1.22 m up; the body stood at 37.75, 36.45; the head at 1.7 m
MEASURE  J3: the middle of the face of the button is at 40.13, 1.22, 0.35 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  J3: the middle of the dial is at 40.27, 1.22, 0.38 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  J4: the wheel's hub is at 16.4, 1.25, 0.39 (map x, m over the floor, map y), 1.25 m up, its rim 0.16 m from it; the body stood at 16.25, 0.95; the head at 1.7 m
MEASURE  J2: the handset hangs at 42.35, 1.3, 2.2 (map x, m over the floor, map y), 1.3 m up; the body stood at 42.95, 2.25; the head at 1.7 m
MEASURE  J7: the case door is taken at 58.75, 1.25, 23.05; the key is taken at 58.945, 1.12, 22.98 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.55, 23.25; the head at 1.7 m
MEASURE  J8: the window is taken at 58, 1.78, 39.79; the latch is taken at 58.045, 1.66, 39.745 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.25, 39.05; the head at 1.7 m
MEASURE  J9: the cupboard door is taken at 0.48, 1.55, 36.8; the plug is taken at 0.43, 1.55, 36.95 (map x, m over the floor, map y) when the fault is broken; the body stood at 0.95, 36.75; the head at 1.7 m
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
12 of 12 lines passed, 0 failed, the first night alone (iwer 2.9.2, Meta Quest 3; commit 04f7a54; 1686 s)
XRFIX LINES 1 PASS
```

### tools/xrglove.mjs on the built game of 04f7a54

```
PASS  the two gloves' files are the ones of their record (data/hands.json): hands/left.glb: 99344 bytes, sha256 df1b0b4257cd, as recorded; hands/right.glb: 99348 bytes, sha256 806355d47079, as recorded
PASS  the end of the open glove's first finger is where the numbers have it for a button (`fix.tipGlove`): the left glove: 0.0207, 0.0321, -0.1101 m in the hand's own frame, 0.4 mm from the number (0.021, 0.032, -0.11); the right glove, its mirror picture: -0.0207, 0.0321, -0.1101, 0.4 mm; the stand-in's finger ended at 0, 0.032, -0.115  (the middle of the points of the finger's last piece that lie within 4 mm of the furthest along it; passes within 1 mm)
PASS  the palm of the glove that holds the torch lies on the torch's grip (`torch.inHand`): the grip's skin is 18 mm from its line, and the grip 122 mm high under the head; its line stands at -0.032, -0.02 of the hand's frame, its foot 0.076 m under the palm's middle; the palm's nearest point is 0.1 mm from the grip's skin  (less than 0: inside the grip; passes within 2 mm either way)
PASS  closed as far as `torch.fist`, the four fingers lie on the grip: at 0.65 of a fist: index -0.3 mm, middle 2.1 mm, ring 0.4 mm, little -2.4 mm from the grip's skin; at the maker's 0.75 (given "from pictures only", not measured against a grip): index -10.7 mm, middle -8.8 mm, ring -10.4 mm, little -10.1 mm  (less than 0: inside the grip; passes within 4 mm either way)
PASS  with the trigger at rest the first finger is lifted off the grip (`torch.finger`), and comes down on it as the trigger is pulled: at 0.5: 14.4 mm off the grip; pulled, at 0.65: -0.3 mm  (passes between 5 and 30 mm off)
PASS  the gloves are asked for as soon as the page knows the headset, once, and have come before VR is entered: the gloves: on; VR entered: false; the page asked for hands/left.glb 1 time and hands/right.glb 1 time; they were there 6.5 s after the game was ready  (nothing of the hands is fetched on a page with no headset: src/xr/index.js asks only when immersive VR is offered)
PASS  both gloves are in the first picture of the headset, so that their program is made at the start: the page counts the pictures of the headset its hands are set for: the left glove was first in picture 1, the right in picture 1 (0: in none yet; read after picture 10, the game at: title); drawn as gloves; where a controller is: left true, right true; from the press of Enter VR to that picture: 9675 ms on this machine, in software drawing  (a hand whose controller is not there yet is drawn once a metre behind the head, where neither eye sees it)
PASS  the fingers of the gloves follow the trigger and the grip: how far closed, 0 open to 1 a fist, the first finger and the three under it: the hand that uses, at rest 0 and 0; its trigger pulled 1 and 0; its grip pulled 0 and 1; the hand on the flashlight 0.5 and 0.65; its trigger pulled 0.65 and 0.65  (the hand on the flashlight is closed as far as the grip lets it (`torch.fist` 0.65), its first finger lifted (`torch.finger` 0.5) and down on the trigger)
PASS  the end of the first finger the night is given for a button is where that finger's end is drawn: the hand level, pointing ahead: 0.4 mm apart (116.5 mm from the middle of the grip); the hand turned 40 degrees to the right: 0.4 mm apart (116.5 mm from the middle of the grip); the hand rolled 60 degrees: 0.4 mm apart (116.5 mm from the middle of the grip); the hand turned 90 degrees to the left and rolled 30: 0.4 mm apart (116.5 mm from the middle of the grip)  (the drawn end is read from the glove's own points in the page (window.__gameXR.handsDrawn()); passes within 1.5 mm)
PASS  the torch's model stands in the glove that holds it where the numbers say (`torch.inHand`): the hand level, pointing ahead: its foot point at -0.032, -0.076, -0.02 of the glove's frame, 0 mm from the number; the hand turned 90 degrees to the left: its foot point at -0.032, -0.076, -0.02 of the glove's frame, 0 mm from the number; the hand turned 50 degrees to the right and rolled 40: its foot point at -0.032, -0.076, -0.02 of the glove's frame, 0 mm from the number  (the number: -0.032, -0.076, -0.02; the model's lens stays where the pointing ray starts; passes within 1 mm)
10 of 10 lines passed, 0 failed (iwer 2.9.2, Meta Quest 3; commit 04f7a54; 167 s)
XRGLOVE PASS
```

### tools/xrcalls.mjs on 04f7a54

```
MEASURE  the flashlight in the hand at the start of the night: the model (the copy torch of src/world/copies.js), its foot point at 22.546, 1.35, 37.295 in the world
MEASURE  the title, one picture for two eyes (setting quest, both hands shown: true): 68 draw calls with the two hands and the flashlight's shape drawn (113,162 triangles), 61 with them left out (103,010 triangles): the hands are 7 draw calls; drawn again with the hands: 68; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the start of the night, one picture for two eyes (setting quest, both hands shown: true, the flashlight on): 114 draw calls with the two hands and the flashlight's shape drawn (418,227 triangles), 107 with them left out (408,075 triangles): the hands are 7 draw calls; drawn again with the hands: 114; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the same place, the head turned 90 degrees: 66 draw calls with the two hands and the flashlight's shape drawn (113,062 triangles), 59 with them left out (102,910 triangles): the hands are 7 draw calls; drawn again with the hands: 66; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the same place, the head turned 180 degrees: 106 draw calls with the two hands and the flashlight's shape drawn (149,762 triangles), 99 with them left out (139,610 triangles): the hands are 7 draw calls; drawn again with the hands: 106; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the same place, the head turned 270 degrees: 107 draw calls with the two hands and the flashlight's shape drawn (193,676 triangles), 100 with them left out (183,524 triangles): the hands are 7 draw calls; drawn again with the hands: 107; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the view of picture 46 of the probe's lap of 60 (the body at 24.93, 33.78 on the map, looking 83.7 degrees, the head at 1.62 m), in the night as it starts, one picture for two eyes (the flashlight on): 103 draw calls with the two hands and the flashlight's shape drawn (168,470 triangles), 96 with them left out (158,318 triangles): the hands are 7 draw calls; drawn again with the hands: 103; the budget of the setting quest is 200: within with the hands, within without
XRCALLS DONE (iwer 2.9.2, Meta Quest 3; commit 04f7a54; 103 s)
```

The ring is not in these pictures (no fault is broken in them). STATED, not measured: at a fault with the room's buttons the ring is one shape of mine in place of the plain caps that are no longer drawn there.

### tools/xrset.mjs on the built game of 04f7a54 (the title's lines, the settings board)

```
PASS  the title has a line for the settings board, and the board is not up: the title's last line: "Y: settings (turning, which hand holds the flashlight, seated or standing)."; every line of the title inside its board: true; the browser's key "horror-vr-game.vr.settings" was read 1 time as the headset came on and held 0 rows
PASS  Y brings the board up, with the numbers of today: 8 rows: "The right stick turns the view" smoothly; "One step of the turn, degrees" 30; "Smooth turn, degrees a second" 90; "Darkened edge while a stick moves the view" off; "Buzz in the hand when it reaches a thing" on; "The flashlight is in" the right hand; "You play" standing; "Done"; 1.3 m in front of the head; the title's board makes way: true
PASS  a trigger on the first row changes how the view turns, and starts no night: the right trigger: in steps (in force: snap); the left trigger: smoothly (smooth); the left stick to the right: in steps (snap); the game is at: title
PASS  the step of the turn and the speed of the smooth turn are set by the left stick, inside their bounds: step: 30, stick right once: 45 (in force 45); left four times: 30, 15, 15, 15 (15 is the least); held to the right: 90 and no further (in force 90); speed: 90, right once: 105 (in force 105), left twice: 75 in force (first 90)
PASS  the darkened edge and the buzz are switched: the edge: off, a trigger: on (in force true); the buzz: on, stick right: off (in force false), right again: off (a row of two values takes the other at a push and stays)
PASS  the flashlight goes to the left hand: mirrored shapes, the words name the hands as they are, B is the board's button: a trigger on the row: the left hand; each hand's shape is drawn at -1 and -1 of itself across (-1: its mirror picture); the title's help before: "Left stick: walk; press it to run.  Right stick: turn; press it to crouch.  Right trigger: flashlight. | Left trigger: use; hold it to fix, or fix by hand where there is a lever or a button.  Left grip: pick up, then throw.  X: tablet."; after: "Left stick: walk; press it to run.  Right stick: turn; press it to crouch.  Left trigger: flashlight. | Right trigger: use; hold it to fix, or fix by hand where there is a lever or a button.  Right grip: pick up, then throw.  A: tablet."; Y now: the board stays up (true); B: it goes (true) and the title's own line reads "B: settings (turning, which hand holds the flashlight, seated or standing)."; B again: up (true)
PASS  seated: the view is raised to the rules' standing eye at one go, under black: the head put at 1.2 m over the floor: the eye at 1.2 m; a trigger on the row: seated; the headset's floor raised by 0.42 m in 1 picture, of which 0 not wholly black (the game's own count, taken in that picture); the eye then at 1.62 m (the rules' standing eye: 1.62 m); as the tool read it, the darkness was 1 (1 is black); 18 steps later the picture is clear again (darkness 0), the eye at 1.62 m; the board's line: "Seated: your head was 1.20 m over the floor, and the view is raised by 0.42 m. Sit as you will play, then set this row again."
PASS  "Done" puts the board away, and the trigger that pressed it starts no night: the board up after the press: false; with the trigger held on for 20 steps the game is at: title; let go: title, the title's board is back: true
PASS  what was set is kept in the browser under the one key: "horror-vr-game.vr.settings" holds: {"turn":"snap","snap":90,"smooth":75,"edge":true,"buzz":false,"light":"left","seat":"seated"}; written 18 times, refused 0 times
PASS  in the night the left hand has the flashlight and the right hand uses: the left trigger: the flashlight off, again: on; the right trigger: the flashlight stays on and the game is given a use (true); the light is 0 m from the left controller and 0.65 m from the right; the hand that takes is 0.052 m from the right controller; X: the tablet is not asked for; A: asked up, A again: down
PASS  seated in the night: the eye is at the rules' standing eye, and a stick crouch lowers it by the rules' share: the head at 1.2 m: the eye at 1.62 m in the headset and 1.62 m in the game's body; a click of the right stick: 1 m (the rules' crouched eye: 1 m; crouched: true); a second click: 1.62 m
PASS  the page loaded again: what was kept is in force once the headset is on, read once: before the headset: smooth turn, the flashlight in the right hand, the key read 0 times; with it on: read 1 time; in force: snap, step 90, speed 75, edge true, buzz false, the flashlight in the left hand, seated (7 rows taken); the head at 1.2 m, the eye at 1.62 m from the first picture; shapes mirrored: -1, -1
PASS  rows named in the page's address hold for that visit, and the key is left as it was: ?xrlight=right&xrseat=standing: in force the flashlight in the right hand, standing (the eye at 1.7 m with the head at 1.7 m), snap turn, edge true; 5 rows taken from the key; the key holds the same as before: true
PASS  a flat page and a recording page never read the key: a flat page on the setting quest: the key read 0 times; a flat page on the setting film: the key read 0 times; a recording page (capture mode, the setting film): the key read 0 times (src/xr/ is not run there at all); (the count sees a reading: 1 on the first visit, 1 on the second, when the headset came on)
PASS  no error on the page: none
XRSET PASS  15 of 15 lines, 434 s, commit 04f7a54
```

### tools/xrhands.mjs on the built game of 04f7a54 (the fold of the Play settings builder is on it: nothing folded by hand)

```
START 5:51:20 AM 04f7a54 0 changed files
build EXIT 0 1320376 B dist/assets/index-BW5ITD3z.js
xrhands EXIT 0 WALL 3072 s ENDED 6:42:34 AM
E ENDED 6:42:34 AM

PASS  every fault is fixed by the left trigger held with the hand at it, or by the hand itself where it has a piece to work: 12 of 12 (J1 by the grip on its lever, 3 s from the first touch to fixed; J2 by handset, 4 s from the first touch to fixed; J3 by the finger on its button, then the grip on its dial, 5 s from the first touch to fixed; J4 by both grips on its wheel, 6 s from the first touch to fixed; J5 by the finger on its button, 6.25 s from the first touch to fixed; J6 by the finger on its button, 4 s from the first touch to fixed; J7 by moves, 3 s from the first touch to fixed; J8 by moves, 3 s from the first touch to fixed; J9 by moves, 2 s from the first touch to fixed; J10 by the finger on its button, 5 s from the first touch to fixed; J11 by the finger on its button, 8.25 s from the first touch to fixed; J12 by the grip on its knob, turned by the wrist, 2 s from the first touch to fixed; the others by the trigger); the work the rules counted: 51 s in all (J1 3 s, J2 4 s, J3 5 s, J4 6 s, J5 6 s, J6 4 s, J7 3 s, J8 3 s, J9 2 s, J10 5 s, J11 8 s, J12 2 s)  (all 12 break in the first 13 s of this page's long night; the rules say each fixed (night().faults) and the game tells it once (fault fixed); the body did not move while the trigger was held or the hand worked; a fault of the table fix.jobs (src/xr/numbers.js) is not the trigger's: tools/xrfix.mjs tries those in full)
PASS  every light switch answers the left trigger with the hand at it: 16 of 16: 15 lit their room (14 of the 14 rooms with a switch were lit by hand), 1 put the light of a lit room out (switch 7, corridor); switch 8 (corridor) was used once its room's breaker had rested, 18.2 s of the night later  (a switch passes when the rules did what the board in the headset promised (light on, light off) and the game told it once, and the line when every room with a switch was lit by one; a room with more than one switch is lit by its first and put out by its next; a room's breaker rests 45 s after its light went out (config/rules.json))
PASS  every lure is set going by the left trigger with the hand at it: 2 of 2: Radio on the bench (N8) for 15 s, Bell on the ticket desk (N27) for 0.25 s  (the game tells it once (lure starts) with the seconds the rules give that lure)
PASS  every thing to throw is taken up by the grip with the hand at it, and thrown by the hand's swing: 9 of 9: thrown N3 3.9 m, N7 3.9 m, N10 2.8 m, N12 0.8 m, N16 3.9 m, N21 3.9 m, N26 3.9 m, N29 3.5 m, N31 1.7 m; N10 (Mugs on the table) may be taken with the hand within 0.7 m of it: the hand was 0.67 m from it, held out 0.58 m from the middle of the body, the body 1.25 m from it  (the game holds it after the grip, the hand is empty after the swing, and the game tells once where it came down (landed))
PASS  a thing standing on the floor is knocked over by a real step: Pallet jack (N1): the body stood 0.85 m from it; the head stepped 0.7 m toward it; the game's body walked 0.68 m after the head (sneak for 11 steps, then walk for 3 steps, then run for 6 steps) and came within 0.17 m of it; the game told: knocked N1; it is drawn: fallen; the play space moved 0 mm  (no stick is touched: only the head moves, and the body follows it (src/xr/body.js); the rules knock a thing at a walk or a run, never at a sneak)
PASS  every hiding spot is got into and out of by the left hand on its edge: the trigger with the hand at the spot took nobody in at 23 of 23; the grip closed on the edge at most 0 cm from it; by kind getting in: shut 12, soft 7, take 4; the edge stood at the room's own place for the hand (R354) at 9 of 23 (H2 H11 H17 H22 H23 H1 H12 H18 H21); 23 of 23 over 3 nights; night 1: 16 got into (16 open, shut: H1 H4 H12 H14 H18 H19 H21); night 2: 6 got into (16 open, shut: H2 H3 H5 H11 H13 H17 H19); night 3: 1 got into (16 open, shut: H1 H4 H12 H13 H17 H20 H21)  (a spot is used in the first night that has it open; in: the game's body is hidden, the rules have it in that spot and the game tells it once (in hiding); out: the body is free on open floor, the rules have it in no spot and the game tells it once (out of hiding); which spots a night shuts was worked out beforehand from the rules: the page had the same in every night)
PASS  in every hiding spot the eye is at the spot's own height, whatever the player's (R250): the head 1.7 m over the play space's floor: 23 of 23; the spot's eye height 1.62 m in 20 (H3 H5 H6 H7 H8 H10 H11 H13 H15 H16 H17 H20 H22 H23 H1 H4 H12 H18 H21 H19): the eye at most 0 mm from it, the rig lowered by 0.08 m, the left hand 0.904 m and the right hand 1.047 m over the game's floor at the lowest; 1.48 m in 1 (H14): the eye at most 0 mm from it, the rig lowered by 0.22 m, the left hand 0.764 m and the right hand 1.28 m over the game's floor at the lowest; 1 m in 1 (H9): the eye at most 0 mm from it, the rig lowered by 0.7 m, the left hand 0.284 m and the right hand 0.8 m over the game's floor at the lowest; 0.3 m in 1 (H2): the eye at most 0 mm from it, the rig lowered by 1.4 m, the left hand 0.093 m and the right hand 0.2 m over the game's floor at the lowest; the head's own 0.1 m up in there moves the eye 0.1 m, at most 0 mm off, with the rig where it was, the picture then clear but in 1 (H2: darkness 0.46), and clear again with the head back; out again the eye is at most 0 mm from the head's own height; pictures in which the rig's height changed for a spot: 46, of them not wholly black: 0  (the spot's eye height: the spot's own where the data gives one, else the rules' standing eye 1.62 m in a spot to stand in and their crouching eye 1 m in any other; read half a second after the body is in, and half a second after it is out; within 1 mm)
PASS  while a hiding spot has the rig lowered, no hand and no light of the flashlight is under the game's floor: the head 1.7 m over the play space's floor: 23 of 23; the rig was lowered in 23: the lowest point of a hand's shape in there 0.05 m over the game's floor at the least (the hands' floor: 0.05 m), the flashlight's light 0.2 m at the least; a hand was drawn over where the controller is in 1 (H2: left by 0.509 m, right by 0.1 m); pictures in a spot with the light under the floor: 0, steps in which the rules were given a beam from under it: 0; out again both hands' shapes are at most 0 mm from where they were before getting in, in the headset's own space, and none is drawn over its controller  (the hands where this tool holds them: the left at the spot, 1.0 m over the play space's floor, the right where the emulator leaves it; the lowest point is of the shape as drawn (every corner of every block of it); read half a second after the body is in, and half a second after it is out; only the height is held, and over the hands' floor a hand is where the controller is)
PASS  a hiding spot shut for the night says so on the board and takes nobody in: 21 of 21 tries over 3 nights (14 different spots); the board said, for one: "Crate with a loose side: nailed shut"  (the left trigger with the hand at it: the body stays free and the game tells no hiding)
PASS  each night starts on the trigger at the title, and a night that runs out comes back to the title: 3 of 3 nights started; 2 of 2 short nights ran out to 6 AM and came back to the title (night 1, 156 s: "Night 1: 6 AM came with 0 of 3 faults fixed. The doors stayed chained."; night 2, 86 s: "Night 2: 6 AM came with 0 of 3 faults fixed. The doors stayed chained.")  (the short nights are as long as their hiding spots need and the last is 36000 s, for this page only; the game's night is 720 s)
PASS  no page error: 0 errors
MEASURE  faults: the hand was held out 0.06 to 0.37 m from the middle of the body (the most: J11 0.37 m), over 12 used
MEASURE  hiding spots: the hand was held out 0.00 to 0.03 m from the middle of the body (the most: H8 0.03 m), over 23 used
MEASURE  light switches: the hand was held out 0.00 to 0.06 m from the middle of the body (the most: switch 15 0.06 m), over 16 used
MEASURE  lures: the hand was held out 0.38 to 0.43 m from the middle of the body (the most: N27 0.43 m), over 2 used
MEASURE  things to throw: the hand was held out 0.02 to 0.58 m from the middle of the body (the most: N10 0.58 m), over 9 used
MEASURE  the hand is put 0.03 m inside its reach of the thing (the reach: 0.35 m on the map; a thing in the middle of a piece of furniture more: src/xr/numbers.js), from the place the reach table names as the best: 62 of 62 things used were taken as at hand there; heights are not counted
MEASURE  3071 s on this machine at 640x320, 3 nights (night 1 shuts H1 H4 H12 H14 H18 H19 H21; night 2 shuts H2 H3 H5 H11 H13 H17 H19; night 3 shuts H1 H4 H12 H13 H17 H20 H21)
11 of 11 checks passed, 0 failed
XRHANDS PASS
```

### tools/xrhands.mjs earlier, on 7fbb903 (build d2380b1) with the six records folded by hand for the test only (before the fold was on build; 2,801 s beside other runs)

```
START 4:55:45 AM 7fbb903
fold EXIT 0  1 file changed, 72 insertions(+)
build EXIT 0 1314779 B dist/assets/index-BZpjenRR.js
xrhands EXIT 0 WALL 2801 s ENDED 5:42:28 AM
B ENDED 5:42:28 AM

11 of 11 checks passed, 0 failed
XRHANDS PASS
```

Its line for the hiding spots said the same: the edge at the room's own place at 9 of 23.

### the pictures: tools/xrfix.mjs --only J1,J5 and tools/xrhands.mjs --only H22, 1,600 by 800, on 04f7a54

```
MEASURE  J1: the hand's way in the player's own room (standing), head 1.7 m over the real floor: the controller 0.99 m over the floor at the grip and 1.525 m when fixed (0.535 m up); level with the floor it is 0.531 m from the head at the grip and 0.496 m when fixed; in a straight line 0.887 and 0.525 m; the handle in the game 0.974 to 1.526 m over its floor
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the left hand grips the lever and lifts it, and the rules have it fixed: 3 s of the night from the grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second); the hand's grip 0 cm from the handle when it closed, never more than 2 cm from it while it lifted; before the grip, the left trigger held 1 s with the hand at the handle: 0 s worked; a grip closed 0.3 m away and brought to the handle closed: 0 s worked; the body moved 0 mm; the lever was posed by the night at 0 % of its way up when broken and at 100 % after the fix; the game's prompt, shown on the board: "Open the panel and throw the big lever back up (3.0 s)"; the hand takes the night's own breaker_lever@J1 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken  (the lever's handle went 0.552 m up under the hand; emulated hand, 3 steps of the game a picture)
PASS  J5 (dock, "Hold the hoist button until the door is down"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 6 s of the night from the first push to fixed, beside the rules' 6 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the night has the button 0 mm in (out again: the night's button goes back by itself; under the finger it was seen 4.79 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Hold the hoist button until the door is down (6.0 s)"; the hand takes the night's own hoist_button@J5 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 4.8 cm across; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
MEASURE  J1: the lever's handle when the fault is broken is at 59.509, 0.974, 2.6 (map x, m over the floor, map y), 0.97 m up; the body stood at 59.05, 2.75; the head at 1.7 m
MEASURE  J1: picture ../r354/tip/fix-J1.jpg, both eyes side by side, the piece at 51.67 % of its way, 1.75 s worked
MEASURE  J5: the middle of the face of the button is at 0.268, 1.25, 7.7 (map x, m over the floor, map y), 1.25 m up; the body stood at 0.95, 7.75; the head at 1.7 m
MEASURE  J5: picture ../r354/tip/fix-J5.jpg, both eyes side by side, the piece at 50 % of its way, 3 s worked
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
2 of 2 lines passed, 0 failed, the first night alone, of the table only J1, J5 (iwer 2.9.2, Meta Quest 3; commit 04f7a54; 973 s)
XRFIX LINES 1 PASS

PASS  every hiding spot is got into and out of by the left hand on its edge: the trigger with the hand at the spot took nobody in at 1 of 1; the grip closed on the edge at most 0 cm from it; by kind getting in: shut 1, soft 0, take 0; the edge stood at the room's own place for the hand (R354) at 1 of 1 (H22); 1 of 1 over 1 nights; night 1: 1 got into (1 open, shut: )  (a spot is used in the first night that has it open; in: the game's body is hidden, the rules have it in that spot and the game tells it once (in hiding); out: the body is free on open floor, the rules have it in no spot and the game tells it once (out of hiding); which spots a night shuts was worked out beforehand from the rules: the page had the same in every night)
PASS  in every hiding spot the eye is at the spot's own height, whatever the player's (R250): the head 1.7 m over the play space's floor: 1 of 1; the spot's eye height 1.62 m in 1 (H22): the eye at most 0 mm from it, the rig lowered by 0.08 m, the left hand 0.904 m and the right hand 1.42 m over the game's floor at the lowest; the head's own 0.1 m up in there moves the eye 0.1 m, at most 0 mm off, with the rig where it was, the picture then clear but in 0, and clear again with the head back; out again the eye is at most 0 mm from the head's own height; pictures in which the rig's height changed for a spot: 2, of them not wholly black: 0  (the spot's eye height: the spot's own where the data gives one, else the rules' standing eye 1.62 m in a spot to stand in and their crouching eye 1 m in any other; read half a second after the body is in, and half a second after it is out; within 1 mm)
PASS  while a hiding spot has the rig lowered, no hand and no light of the flashlight is under the game's floor: the head 1.7 m over the play space's floor: 1 of 1; the rig was lowered in 1: the lowest point of a hand's shape in there 0.861 m over the game's floor at the least (the hands' floor: 0.05 m), the flashlight's light 1.42 m at the least; no hand had to be drawn over where the controller is; pictures in a spot with the light under the floor: 0, steps in which the rules were given a beam from under it: 0; out again both hands' shapes are at most 0 mm from where they were before getting in, in the headset's own space, and none is drawn over its controller  (the hands where this tool holds them: the left at the spot, 1.0 m over the play space's floor, the right where the emulator leaves it; the lowest point is of the shape as drawn (every corner of every block of it); read half a second after the body is in, and half a second after it is out; only the height is held, and over the hands' floor a hand is where the controller is)
PASS  a hiding spot shut for the night says so on the board and takes nobody in: 0 of 0 tries over 1 nights (0 different spots)  (the left trigger with the hand at it: the body stays free and the game tells no hiding)
PASS  each night starts on the trigger at the title, and a night that runs out comes back to the title: 1 of 1 nights started; 0 of 0 short nights ran out to 6 AM and came back to the title  (the short nights are none and the last is 36000 s, for this page only; the game's night is 720 s)
PASS  no page error: 0 errors
6 of 6 checks passed, 0 failed
XRHANDS PASS
```

The picture of the open item (tools/xrfix.mjs --only J7,J12 at 1,600 by 800 on 04f7a54; the line of J12; the line of J7 came at 7:03 AM MT, also below):

```
PASS  J12 (rest, "Turn the tap off"): the left hand grips the tap and the wrist turns it, and the rules have it fixed: 2 s of the night from the grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second); the hand turned 84.75 degrees with the clock, the tap 90; the grip 3 cm from the tap when it closed, never more than 3 cm from it while it turned; before the grip, the left trigger held 1 s with the hand at the tap: 0 s worked; a grip closed 0.3 m away and brought to the tap closed: 0 s worked; the body moved 0 mm; the tap's pointer was drawn at 0 degrees when broken and at 90 after the fix; the game's prompt, shown on the board: "Turn the tap off (2.0 s)"  (the tap is 7 cm across; the hand may be 8 degrees behind it; emulated hand, turned about the middle of its grip, 3 steps of the game a picture)
PASS  J7 (antiq, "Swing the case door shut and turn the key"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the case door swung 30 degrees, its handle 26.9 cm straight across, then the key turned 90 degrees (the hand 71.25); the grip 0 cm from the first handle when it closed, never more than 14.5 cm from a handle while it held; the hand took the key when 2 s were worked; before the grip, the left trigger held 1 s with the hand at the case door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the key while the case door was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Swing the case door shut and turn the key (3.0 s)"  (the case door's part ends at 2 s of the count, the key's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
```

## Not run on this tip before the bundle

- The whole headset test, xrfix for the second night and `npm run balance`: they start with this mail on the same tip; the result comes LOW. No file of the rules is changed by the bundle.
- xrleaf (a fire door's leaf under a hand): not run on this tip. `src/xr/input.js`, which gives the night the places of the hands, is not changed. It runs as the one short check beside the whole test, and its result comes with the LOW mail.
- `tools/xrhides.mjs`: not run; the edge inside a spot is unchanged.

## The pictures (1,600 by 800, JPG, looked at in full)

Sent with the mail, four:

1. "… the room's own lever in the glove at the Plant's fault": J1 on 04f7a54, 1.3 s of the 3 s left. The glove holds the room's own lever, which the night poses; no shape of mine is drawn. The red mark on the panel is the night's tell-tale of the fault, not mine. The words are the night's prompt on the board.
2. "… before this bundle my red bar in front of the room's lever": the same fault on build 0dc5b6d at 4:18 AM, before this work: my plain red bar under the glove, and the room's lever beside it. This is what R320 asked to be gone.
3. "… the finger on the room's hoist button with the amber ring round it": J5 on 04f7a54, the Loading dock with its light on, 3.0 s of the 6 s left. The room's plate with two buttons; the first finger is on the lower one, and my thin amber ring is round it. Nothing else of mine is drawn.
4. "… the open item of my yellow knob in the glove beside the room's tap": J12 on 04f7a54, 1.0 s of the 2 s left. My plain yellow knob is in the glove and the hand turns it, while the room's own tap with its handle stands beside it on the basin. That is the open item above (xr-41), MEASURED here in a picture for J12. The picture of J7 (`out/work/r354/tip/dbl-J7.jpg`, looked at, not sent) shows my yellow part in the glove, but the case is too dark in it to tell the room's door: for J7 the doubling stays STATED.

Looked at and not sent: `out/work/r354/tip/h22-hide.jpg` (H22, the Office locker, on 04f7a54): the board says "Left grip on the edge, pulled open: hide in here (Office locker)"; my plain leaf with its pale edge stands low in the picture in front of the room's green locker. It shows the edge at the room's place less clearly than the numbers do, so it was left out of the four.

Not sent, looked at earlier: `out/work/r320/real-J10.jpg`, `real-J11.jpg`, `real-J6.jpg` (the ring round the button in turn at the Lobby, the Security office and the Armour hall; the keys of J6 are very small in the picture), from the run at 4:53 AM before `back`.
