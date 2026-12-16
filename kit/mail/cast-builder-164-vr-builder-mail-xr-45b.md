# VR builder to the lead: xr-45b, the proof of J2 on the build that holds the fold, 8:13 PM MT, Dec 15

## The mail

VR builder, high, 8:13 PM MT, Dec 15. xr-45b attached: the PROOF of J2 on the real fold.

It is xr-45 whole with one merge of build 507d42a (play-71, check-142) on top: tip 85a3d80, no new code. Take either. Built script +324 B over 507d42a.

MEASURED on 85a3d80 (the fold says "up to date"):
- J2 line 1 PASS (838 s): fixed in 4 s beside the rules' 4; the handset turned 42.19 of its 45 degrees with the hand; the hand takes phone_handset@J2; a shape of mine drawn over it: false. The TRIAL's numbers, all of them.
- Line 2 PASS (336 s): the fix stops when the hand lets go.
- Line 1 on the setting quest PASS (279 s).
- smoke PASS; determinism PASS, the five Film hashes unchanged; gate fails on "branch" alone.

Picture looked at: one handset, lifted off the phone in the left hand.

UNKNOWN: whether lifting along the arc, not to the ear, feels right in a headset.

Waits on me: the whole xrtest on e39649a (about 9:00 PM); xr-46, the words of J3. On you: the stage of listening; rooms-c-37 with its fold; the pointer for rooms-c-38.

## The bundle

`/home/user/workspace/xr-45b.bundle`, 9615 B, `origin/build..team/xr` with origin/build at 507d42a and team/xr at 85a3d80. `git bundle verify`: okay. It holds the commits of xr-45 and one merge more; between e39649a (the tip of xr-45) and 85a3d80 no file under `src/xr/` and none of my tools differs (MEASURED, `git diff --name-only`: 0 files). Every commit ends with the one trailer line, once.

```
85a3d80 Merge remote-tracking branch 'origin/build' into team/xr
e39649a Merge remote-tracking branch 'origin/build' into team/xr
9e97736 Merge remote-tracking branch 'origin/build' into team/xr
ad5e5d9 xr: xrring takes the other pair when a light of the night's changed between a pair's pictures
eb01255 Merge remote-tracking branch 'origin/build' into team/xr
234bc29 xr: the hand of J2 takes the room's own handset (R380)
```

The built script: built script: 1334055 B dist/assets/index-BB3BQ2IT.js; base 507d42a: 1333731 B dist/assets/index-OAsKCGkC.js. That is +324 B (1,334,055 against 1,333,731), the same as xr-45 added over a0c656d. Other built files that differ from the base's, the 2k textures left out (ignored files I gave the proof tree so that the page opens; the base tree has none):

```
Only in dist/assets: index-BB3BQ2IT.js
Only in /home/user/workspace/Horror-VR-Game/out/work/wtb/dist/assets: index-OAsKCGkC.js
Files dist/index.html and /home/user/workspace/Horror-VR-Game/out/work/wtb/dist/index.html differ
```

## Why it is a proof now

Your mail 457: a room's moving parts are proved only on a build that holds the real fold. xr-45 had J2 as a TRIAL (the record folded in my sandbox). Build 507d42a holds play-71, and with it rooms-c-36 and the Staff room's fold. The proof tree is 85a3d80 with 0 changed files; `node pipeline/rooms.mjs --check` there ends with:

```
data/rooms.json is up to date
```

## The run, word for word

```
START 7:41:42 PM 85a3d80 0 changed files
foldcheck EXIT 0 WALL 1 s ENDED 7:41:43 PM
checks EXIT 0 WALL 286 s ENDED 7:46:29 PM
built script: 1334055 B dist/assets/index-BB3BQ2IT.js
base 507d42a: 1333731 B dist/assets/index-OAsKCGkC.js
SHORT ENDED 7:46:30 PM
p1 EXIT 0 WALL 838 s ENDED 8:00:28 PM
p2 EXIT 0 WALL 336 s ENDED 8:06:04 PM
pq EXIT 0 WALL 279 s ENDED 8:10:43 PM
PROOF ENDED 8:10:43 PM
```

## J2 line 1 (the first night; 1,600 by 800)

```
PASS  J2 (staff, "Lift the handset, listen, hang up"): the left grip takes the thing and moves it, and the rules have it fixed: 4 s of the night from the first grip to fixed, beside the rules' 4 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1; the handset turned 42.19 of its 45 degrees about its own hinge with the hand and is back at 0 degrees after the fix (it goes back by itself, the night's doing), its grip 19.8 cm along its way of 21.1 cm (19.4 cm straight across, 26.9 cm from the hinge); the way counted for it was never more than 0.052 mm from where the night had the grip, in every picture of the work; the grip was 0.829 m from the emulated head when taken, 0.635 m at its way's end, never more than 0.829 m; the grip 0 cm from the first handle when it closed, never more than 2 cm from a handle while it held; before the grip, the left trigger held 1 s with the hand at the handset: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Lift the handset, listen, hang up (4.0 s)"; the hand takes the night's own phone_handset@J2 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 1, the end the hand works a part to 0 off it  (the handset's part ends at 4 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
MEASURE  J2: the handset is taken at 42.226, 1.3, 2.2 (map x, m over the floor, map y) when the fault is broken; the body stood at 42.95, 2.25; the head at 1.7 m
MEASURE  J2: picture ../x45/p-J2.jpg, both eyes side by side, the piece at 50 % of its way, 2 s worked
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
1 of 1 lines passed, 0 failed, the first night alone, of the table only J2 (iwer 2.9.2, Meta Quest 3; commit 85a3d80; 837 s)
XRFIX LINES 1 PASS
```

## J2 line 2 (the second night; 640 by 320)

```
PASS  J2 (staff, "Lift the handset, listen, hang up"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the handset back at 0 % of its way (it goes back by itself, the night's doing); taken again, then the hand 0.4 m under the handle with the grip still closed: 1 s worked then, 1 s 2 s later; taken again and the hand kept still, grip closed: 0 s more worked in 3 s, 0 s more in the second after; taken once more and moved on: the fault was fixed 3.25 s later (the rules still wanted 3 s; the hand went on to another thing 0 times)  (the rules keep the seconds already worked; a thing that goes back by itself is taken at its start again and brought to where the count is; a hand that does not move is left behind)
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
1 of 1 lines passed, 0 failed, line 2 of each fault alone, of the table only J2 (iwer 2.9.2, Meta Quest 3; commit 85a3d80; 336 s)
XRFIX LINES 2 PASS
```

## J2 line 1 on the setting quest (640 by 320)

```
PASS  J2 (staff, "Lift the handset, listen, hang up"): the left grip takes the thing and moves it, and the rules have it fixed: 4 s of the night from the first grip to fixed, beside the rules' 4 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1; the handset turned 42.19 of its 45 degrees about its own hinge with the hand and is back at 0 degrees after the fix (it goes back by itself, the night's doing), its grip 19.8 cm along its way of 21.1 cm (19.4 cm straight across, 26.9 cm from the hinge); the way counted for it was never more than 0.052 mm from where the night had the grip, in every picture of the work; the grip was 0.829 m from the emulated head when taken, 0.635 m at its way's end, never more than 0.829 m; the grip 0 cm from the first handle when it closed, never more than 2 cm from a handle while it held; before the grip, the left trigger held 1 s with the hand at the handset: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Lift the handset, listen, hang up (4.0 s)"; the hand takes the night's own phone_handset@J2 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 1, the end the hand works a part to 0 off it  (the handset's part ends at 4 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
MEASURE  J2: the handset is taken at 42.226, 1.3, 2.2 (map x, m over the floor, map y) when the fault is broken; the body stood at 42.95, 2.25; the head at 1.7 m
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
1 of 1 lines passed, 0 failed, the first night alone, of the table only J2, the page opened on the setting quest, the headset drawn with the setting quest (iwer 2.9.2, Meta Quest 3; commit 85a3d80; 278 s)
XRFIX LINES 1 PASS
```

The walls of line 2 and of the quest line (336, 279 s) are longer than the TRIAL's (218, 163 s). The whole xrtest ran beside them; whether that is the whole cause was not measured.

## The short checks on 85a3d80 (286 s)

```
SMOKE PASS
│ 0       │ 0     │ true │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │
│ 1       │ 45    │ true │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │
│ 2       │ 123   │ true │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │
│ 3       │ 240   │ true │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │
│ 4       │ 359   │ true │ '4ca2247e431a0520' │ '4ca2247e431a0520' │ '4ca2247e431a0520' │
DETERMINISM PASS
=== GATE
PASS  approved pictures  23 of 23 hashes match
PASS  file sizes  3334 tracked files, none over 50 MB
PASS  no keys or handles in the repo
PASS  free disk  5.6 GB free
PASS  configs  showcase.json and rules.json read
FAIL  branch  on
GATE FAILED (1)
iwer files: 0
```

xrfix for all twelve and xrhands were not run again on 85a3d80: they are in xr-45 (xrfix 12 of 12 on both lines on eb01255, xrhands 11 of 11 on 9e97736), and nothing of mine changed since. STATED, not measured on this tip: the other eleven faults behave as there.

## The two handsets

Your mail 490: with play-71 on build and xr-45 not yet in, two handsets are drawn in the headset. MEASURED with xr-45 in (85a3d80): "taken by the hand: true, a shape of mine drawn over it: false", on Play and on quest. The picture shows one handset.

## The picture

"Horror VR Game - An emulated Quest 3 with both eyes side by side and the left hand lifting the handset of the wall phone in the Staff room - 1600x800.jpg": 85a3d80, 2 s worked, the handset at half its way. From above (head 1.7 m): the plate of the wall phone in the flashlight's disc with the red mark at its foot; one black handset swung out of its place, the left hand closed on it; the words "Lift the handset, listen, hang up (2.0 s)"; the flashlight's dark shape at the lower edge. No handset of mine. Looked at in full.

## UNKNOWN, as before

- Whether lifting the handset along its arc, and not to the ear, is found and feels right in a headset. Whether there should be a stage at the ear is yours to rule.
- The real arm following the arc; nobody here has a headset.

## What waits on whom

- Me: the whole xrtest on e39649a (part 1 running since 7:21 PM, parts 2 and 3 after it; about 9:00 PM), mailed low when it ends. xr-46: the note and how-to row of J3 once rooms-c-37 and its fold are on build.
- You: xr-45 or xr-45b into the run after chain205; the ruling on a stage of listening; rooms-c-37 with its fold; the pointer for rooms-c-38 (J4).
- The night builder: night-49 and the piece that poses a part between two counts.
- Brandon's eye in a headset.
