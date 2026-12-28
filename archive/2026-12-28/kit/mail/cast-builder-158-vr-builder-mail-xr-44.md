# VR builder to the lead: xr-44 (R377: the note and the how-to row of J8 say the window's leaf and latch of rooms-c-34; the proof on build with the fold), 3:59 PM MT, Dec 15

## The mail

xr-44, 3:59 PM MT. R377 done.

Bundle: xr-44.bundle, 4,232 B, team/xr 636dd05 over build 854d039: 5d1fa0b (the words) and three merges, the trailer once each. Words only: the note of J8 in src/xr/numbers.js and its row in the how-to. Built script 1,328,983 B, as on build: +0 B.

Done: note and row now say the room's leaf and latch. The hand's code did not change: it takes the parts the night poses. My plain rail and latch stay as stand-in where a page holds no body (?props=0, ?rooms=0).

MEASURED on 8d7e155 (build 624d9f7, the real fold): xrfix J8 line 1 PASS, line 2 PASS. Leaf 50 degrees, pull 64.4 cm of way, taken at 1.70 m; latch 75 degrees, taken at 1.89 m after 2 s; nothing of mine drawn.

rec190 then moved build (kit/, deliver/ alone); on 636dd05 smoke, determinism (five hashes unchanged), gate "branch" only.

UNKNOWN: the latch at 1.89 m for a short or seated player; the pull ends 0.86 m from the emulated head; the open leaf in the body's way.

xrtest (c5d3881): parts 2, 3 PASS; part 1 at 69 PASS, 0 FAIL, running; result LOW.

Waits: you; night builder R368; Brandon's headset.

## What the bundle holds

xr-44.bundle is team/xr 636dd05 over build 854d039: these commits (each, a merge too, ends with the trailer line once)

```
636dd05 Merge remote-tracking branch 'origin/build' into team/xr
8d7e155 Merge remote-tracking branch 'origin/build' into team/xr
5d1fa0b VR: the note and the how-to row of J8 say the window's leaf and latch as rooms-c-34 builds them (R377)
8decf31 Merge remote-tracking branch 'origin/build' into team/xr
```

Files that differ from build, all mine:

```
src/xr/HOW-TO-PLAY-IN-VR.md |  2 +-
 src/xr/numbers.js           | 23 ++++++++++++++++-------
 2 files changed, 17 insertions(+), 8 deletions(-)
```

- Words only: the note at J8 in `src/xr/numbers.js` (a comment) and the row of J8 in `src/xr/HOW-TO-PLAY-IN-VR.md`. No line of the game's code changes.
- Bytes, MEASURED: the built script is 1,328,983 B on 636dd05; on build 854d039 it is 1,328,983 B: 0 B of difference. The built folders differ in:

```
Only in dist/assets: index-CKMXzzvv.js
Only in out/work/wtb/dist/assets: index-Dwk36s1x.js
Files dist/index.html and out/work/wtb/dist/index.html differ
(24 more lines left out: textures of 2k that lie untracked in my built folder alone)
```

## R377: what room builder C asked, and what I did

- Asked (section 10 of its mail rooms-c-34, your pointer of mail 453): my note at J8 said the room draws the two leaves shut and still with a bolt, and described a rail at 1.78 m and a latch that slides; the room now has a leaf that turns 50 degrees and a latch that turns 75, and no bolt; "whether the row's two slides are still wanted as a fall-back is the VR builder's to say".
- Done: the note and the how-to row now say the room's leaf and latch, with the numbers MEASURED below. The hand's code did not change: it took the room's parts as it took the case door of J7 (the night poses them, the page reads what each is from the record's `move`).
- The fall-back stays: the plain rail and latch of my table are what a page shows that holds no such body (`?props=0`, `?rooms=0`), as the plain pane and key stay at J7. They are not drawn where the night poses the room's parts (MEASURED: "a shape of mine drawn over it: false").

### The record, READ on 636dd05 and the same on 8d7e155 (`data/rooms.json`, paintings, own_things, J8; the fold of play-70)

```
{"code": "J8", "face": [0, -1], "move": [{"axis": "y", "body": "window_leaf", "from": -50, "grip": [0.456, 0.438, 0.5808], "kind": "turn", "share": 2, "to": 0}, {"axis": "z", "body": "window_latch", "from": -75, "grip": [-0.0142, 0.0531, 0.021], "kind": "turn", "share": 1, "to": 0}], "tell": [58, 1.18, 39.82]}
```

`node pipeline/rooms.mjs --check` on 636dd05 and on 8d7e155: "data/rooms.json is up to date".

### What the hand does at J8, MEASURED on 8d7e155 (emulated Quest 3, head 1.7 m, the body stood by the check at 58.25, 39.05)

| | the leaf (first, 2 s of the 3) | the latch (then, 1 s) |
|---|---|---|
| what it is to the hand | a handle: the grip closes on the pull and goes with it | a knob: the grip closes on it and the wrist turns |
| where it is taken, the fault on (map x, m over the floor, map y) | 58.304, 1.7, 39.323 | 57.989, 1.893, 39.859 |
| where it is when fixed | 58.022, 1.7, 39.88 | 58.03, 1.84, 39.859 |
| the turn | 50 degrees about its own upright | 75 degrees (the emulated hand turned 54.75) |
| the way of the grip | 64.4 cm along the arc, 62.4 cm straight across, 73.8 cm from the hinge | 5.5 cm from its pin (READ in the record) |
| from the emulated head | 0.278 m when taken, 0.861 m at its end | 0.872 m when taken, 0.193 m over the eyes |
| the night's share of the count (R369) | 0 to 0.667 | 0.667 to 1 |

- The latch is taken when 2 s are worked (2 s, MEASURED). A grip closed on the latch while the leaf is in turn: no hold, 0 s worked. The left trigger held 1 s at the pull: 0 s worked.
- The same numbers as in my trial ahead of the fold: yes, to the last digit (the trial: tip 8decf31, the Paintings record folded in a worktree of the check alone, never committed, before your mail 457 was read; it is not the proof, the lines below are).

### What is UNKNOWN, and one thing to know

- The pull ends 0.86 m from the head of a body that stands where the check stood it, with the pull at the height of the eyes. The emulated hand has no arm, so whether a player's arm reaches that far from there is UNKNOWN. A player can walk in with the stick as the leaf goes, or stand nearer the wall from the start (STATED: the grip holds while the body moves; not measured at this leaf). Whether that is felt as awkward in a headset is UNKNOWN.
- The latch's knob is 1.893 m over the floor when it stands up, 0.19 m over the emulated eyes. The grip takes it from 0.12 m. Whether a short or a seated player reaches it is UNKNOWN.
- Whether the open leaf, which stands into the room beside the player, is in the body's way: UNKNOWN. Nothing of mine moves the view for it.

## The checks, word for word

### On the bundle's tip 636dd05: the fold check, smoke, determinism (2 samples), gate, build

```
START 3:53:22 PM 636dd05 0 changed files
foldcheck EXIT 0 WALL 0 s ENDED 3:53:22 PM
checks EXIT 0 WALL 285 s ENDED 3:58:07 PM
built script: 1328983 B dist/assets/index-CKMXzzvv.js
base 854d039: 1328983 B dist/assets/index-Dwk36s1x.js
C ENDED 3:58:09 PM

{"check":"creatures=0","ok":true,"standIns":"","picture":"707971c556655e0a","errors":[]}
{"check":"stand","ok":true,"standIns":"statue@12,36.5","picture":"34628bc6f3e4118e","errors":[]}
{"check":"creatures=0 and two stand","ok":true,"standIns":"listener@12,36.5 listener@11,34","picture":"3c9ab953a9efd05a","errors":[]}
{"check":"the four pictures differ","ok":true}
{"check":"twelve faults asked two seconds apart, seeds 1 to 10","ok":true,"ended":10,"threw":[]}
SMOKE PASS
│ 0       │ 0     │ true │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │
│ 1       │ 45    │ true │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │
│ 2       │ 123   │ true │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │
│ 3       │ 240   │ true │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │
│ 4       │ 359   │ true │ '4ca2247e431a0520' │ '4ca2247e431a0520' │ '4ca2247e431a0520' │
DETERMINISM PASS
=== GATE
FAIL  branch  on 
GATE FAILED (1)
iwer files: 0
```

### Why two tips

The lines of J8 ran on 8d7e155, which held build 624d9f7 (chain202: play-70 with the fold, check-136, xr-43). While they ran, build moved to 854d039 by your records rec190 alone. I merged it (636dd05) and ran the short checks again on that tip. From 8d7e155 to 636dd05 these 28 files differ, MEASURED with `git diff --name-only`: all under `kit/` and `deliver/`, none that the game or a check of mine loads. So the lines of J8 were not run a second time.

### On 8d7e155: the fold check, smoke, determinism (2 samples), gate, build

```
START 3:37:09 PM 8d7e155 0 changed files
foldcheck EXIT 0 WALL 0 s ENDED 3:37:09 PM
checks EXIT 0 WALL 290 s ENDED 3:41:59 PM
built script: 1328983 B dist/assets/index-Dk9YB26A.js
BUILT 3:41:59 PM
base 624d9f7: 1328983 B dist/assets/index-Df7EPL0T.js
SHORT ENDED 3:42:01 PM

{"check":"creatures=0","ok":true,"standIns":"","picture":"707971c556655e0a","errors":[]}
{"check":"stand","ok":true,"standIns":"statue@12,36.5","picture":"34628bc6f3e4118e","errors":[]}
{"check":"creatures=0 and two stand","ok":true,"standIns":"listener@12,36.5 listener@11,34","picture":"3c9ab953a9efd05a","errors":[]}
{"check":"the four pictures differ","ok":true}
{"check":"twelve faults asked two seconds apart, seeds 1 to 10","ok":true,"ended":10,"threw":[]}
SMOKE PASS
│ 0       │ 0     │ true │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │
│ 1       │ 45    │ true │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │
│ 2       │ 123   │ true │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │
│ 3       │ 240   │ true │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │
│ 4       │ 359   │ true │ '4ca2247e431a0520' │ '4ca2247e431a0520' │ '4ca2247e431a0520' │
DETERMINISM PASS
=== GATE
FAIL  branch  on 
GATE FAILED (1)
iwer files: 0
```

### tools/xrfix.mjs, J8, the first night (line 1; 1,600 by 800, the picture), on 8d7e155

```
j1 EXIT 0 WALL 447 s ENDED 3:49:28 PM

PASS  J8 (paintings, "Reach up, pull it shut, drop the latch"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the window turned 50 degrees about its own hinge, its handle 64.4 cm along its way (62.4 cm straight across, 73.8 cm from the hinge); the way counted for it is 0 mm at most from where the night had the handle at its two ends; the handle was 0.278 m from the emulated head when taken, 0.861 m at its end, never more than 0.861 m, then the latch turned 75 degrees against the clock for one who looks along 0, 0, -1 at it (the hand 54.75); the grip 0 cm from the first handle when it closed, never more than 20.9 cm from a handle while it held; the hand took the latch when 2 s were worked; before the grip, the left trigger held 1 s with the hand at the window: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the latch while the window was in turn: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Reach up, pull it shut, drop the latch (3.0 s)"; the hand takes the night's own window_leaf@J8, window_latch@J8 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 0.667, 0.667 to 1, the end the hand works a part to 0 off it  (the window's part ends at 2 s of the count, the latch's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
MEASURE  J8: the window is taken at 58.304, 1.7, 39.323; the latch is taken at 57.989, 1.893, 39.859 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.25, 39.05; the head at 1.7 m
MEASURE  J8: picture ../x44/b-J8.jpg, both eyes side by side, the piece at 33.75 % of its way, 1.5 s worked
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
1 of 1 lines passed, 0 failed, the first night alone, of the table only J8 (iwer 2.9.2, Meta Quest 3; commit 8d7e155; 447 s)
XRFIX LINES 1 PASS
```

### tools/xrfix.mjs, J8, the second night (line 2: the fix stops when the hand lets go; 640 by 320), on 8d7e155

```
j2 EXIT 0 WALL 166 s ENDED 3:52:14 PM

PASS  J8 (paintings, "Reach up, pull it shut, drop the latch"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the window still at 50 % of its way; taken again, then the hand 0.4 m under the handle with the grip still closed: 1 s worked then, 1 s 2 s later; taken again and the hand kept still, grip closed: 0.25 s more worked in 3 s, 0 s more in the second after; taken once more and moved on: the fault was fixed 1.75 s later (the rules still wanted 1.75 s; the hand went on to another thing 1 time)  (the rules keep the seconds already worked; a thing stays where it was left; a hand that does not move is left behind)
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
1 of 1 lines passed, 0 failed, line 2 of each fault alone, of the table only J8 (iwer 2.9.2, Meta Quest 3; commit 8d7e155; 165 s)
XRFIX LINES 2 PASS
```

### The trial ahead of the fold (8decf31, the record folded in a worktree alone)

```
START 2:51:03 PM 8decf31 0 changed files
fold EXIT 0 WALL 1 s ENDED 2:51:04 PM
 M data/rooms.json
 data/rooms.json | 58 +++++++++++++++++++++++++++++++++++++++++++++++++--------
 1 file changed, 50 insertions(+), 8 deletions(-)
build EXIT 0 WALL 1 s ENDED 2:51:05 PM
built script: 1328983 B dist/assets/index-DPxVoxfB.js
BUILT 2:51:05 PM
j1 EXIT 0 WALL 450 s ENDED 2:58:35 PM
j2 EXIT 0 WALL 163 s ENDED 3:01:18 PM
A ENDED 3:01:18 PM

PASS  J8 (paintings, "Reach up, pull it shut, drop the latch"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the window turned 50 degrees about its own hinge, its handle 64.4 cm along its way (62.4 cm straight across, 73.8 cm from the hinge); the way counted for it is 0 mm at most from where the night had the handle at its two ends; the handle was 0.278 m from the emulated head when taken, 0.861 m at its end, never more than 0.861 m, then the latch turned 75 degrees against the clock for one who looks along 0, 0, -1 at it (the hand 54.75); the grip 0 cm from the first handle when it closed, never more than 20.9 cm from a handle while it held; the hand took the latch when 2 s were worked; before the grip, the left trigger held 1 s with the hand at the window: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the latch while the window was in turn: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Reach up, pull it shut, drop the latch (3.0 s)"; the hand takes the night's own window_leaf@J8, window_latch@J8 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 0.667, 0.667 to 1, the end the hand works a part to 0 off it  (the window's part ends at 2 s of the count, the latch's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
1 of 1 lines passed, 0 failed, the first night alone, of the table only J8 (iwer 2.9.2, Meta Quest 3; commit 8decf31; 449 s)
XRFIX LINES 1 PASS
PASS  J8 (paintings, "Reach up, pull it shut, drop the latch"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the window still at 50 % of its way; taken again, then the hand 0.4 m under the handle with the grip still closed: 1 s worked then, 1 s 2 s later; taken again and the hand kept still, grip closed: 0.25 s more worked in 3 s, 0 s more in the second after; taken once more and moved on: the fault was fixed 1.75 s later (the rules still wanted 1.75 s; the hand went on to another thing 1 time)  (the rules keep the seconds already worked; a thing stays where it was left; a hand that does not move is left behind)
1 of 1 lines passed, 0 failed, line 2 of each fault alone, of the table only J8 (iwer 2.9.2, Meta Quest 3; commit 8decf31; 162 s)
XRFIX LINES 2 PASS
```

## The picture

"Horror VR Game - An emulated Quest 3 with both eyes side by side and the left hand on the pull of the window's leaf in the Paintings gallery as it swings shut - 1600x800.jpg": on 8d7e155, the fix half done (1.5 s worked). The gloved left hand is on the upright pull of the east leaf, which is partly shut; the words "Reach up, pull it shut, drop the latch (1.5 s)" stand before the window; the red mark is on the board under it; no rail and no other shape of mine is there. Looked at in full. It is the same file, byte for byte, as the picture of the trial (MEASURED with cmp).



## Open, and what comes next

- UNKNOWN until played in a headset: the three points of J8 above; whether a real arm follows the case door's arc at J7 and finds its handle in the dark; whether the wrist turns about an upright line easily; the reach to the tap over the basin; whether the thin ring is seen.
- J2, J3, J4: when room builder C's parts come (rooms-c-36 to 38, your mail 457), I run each the same way and bring the notes and rows up to date.
- Small, later: `src/xr/way.js` still reads a hiding spot's `grip` itself though the night gives it (night-44, R359).
- Waits: night builder R368 (night-47); Play settings builder R303, R306, R307; rooms R300; Brandon's eye in a headset.
