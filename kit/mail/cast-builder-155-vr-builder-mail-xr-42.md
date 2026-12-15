# VR builder to the lead: xr-42 (the proof of J7 and J12 on the door, key and tap handle of rooms-b-44; the cure of the check's own hand), 1:56 PM MT, Dec 15

## The mail

xr-42, 1:56 PM MT.

BUNDLE (5078 B): team/xr 96f67e2 over build e1fe076. Four commits, merges too, each with the trailer once. Tools and words only; built script 1,327,384 B, as on build.

PROOF with rooms-b-44, MEASURED: xr-41's hand takes the new parts unchanged. J12: lever, 90 degrees. J7: door 50 degrees, 0.50 m, then key 90. Lines 1 and 2 PASS.

YOUR QUESTION: both. First the leaf's handle (1.5 s), then the key (1.5 s); a grip on the key earlier counts nothing. Nothing of mine marks the leaf: my ring shows at the four button faults only. The check's hand is put at the handle, so whether a player finds it in the dark is UNKNOWN.

PICTURE 417 shows xr-40. The cure is xr-41, on build since 6ada3e8 (J11 104 points, was 7; J6 88, was 43). xrring runs on this tip; result LOW by 2:20 PM.

TOOL: J7's line-2 FAIL was the tool's own; cured. My "one picture in 15" (12:39 PM) was a wrong guess.

CHECKS PASS: smoke, determinism, gate "branch" only, xrfix lines 1.

NEXT: xr-43 (R369; all of xrfix), about 3:15 PM.

WAITS: night R368; Play settings R303, R306, R307; rooms R300; Brandon's headset.

## What the bundle holds

xr-42.bundle is team/xr 96f67e2 over build e1fe076: these commits (each, the merge too, ends with the trailer line once: mail 448)

```
96f67e2 Merge remote-tracking branch 'origin/build' into team/xr
7786a19 Merge remote-tracking branch 'origin/build' into team/xr
f8dc8ef VR: the how-to rows and the notes of J7 and J12 say the door and the tap handle as rooms-b-44 builds them
a752e33 VR check: the tool's hand lets a finished part go when a count of the rules falls between its touch and its work
```

- a752e33 changes two tools of mine (tools/xrfix.mjs, tools/xrfixdo.mjs). f8dc8ef changes words: two rows of src/xr/HOW-TO-PLAY-IN-VR.md and two notes in src/xr/numbers.js. No line of the game's code changes.
- Bytes, MEASURED: the built script is 1,327,384 B on 96f67e2; on build d736321 it is 1,327,384 B (build e1fe076 differs from d736321 in 87 files of kit/ and deliver/ alone, records and pictures, and was not built again): 0 B of difference. The built folders differ in:

```
Only in dist/assets: index-BXV_etZs.js
Only in out/work/wtb/dist/assets: index-Dzkdevaw.js
Files dist/index.html and out/work/wtb/dist/index.html differ
(24 more lines left out: textures of 2k that lie untracked in my built folder alone)
```

(the script's name and index.html change because the script holds the commit's name)

## The proof on the tip that holds rooms-b-44 (asked in mail 439)

- Three names, one game: the runs below were made on 3ece4d2, my merge of build d736321. After your mail 448 (every commit, merges too, ends with the trailer) I wrote that merge commit again with the trailer line: 7786a19, the same tree (MEASURED: `git rev-parse` of both trees gives one hash). At 1:49 PM build had moved to e1fe076 (your records rec188: 87 files of kit/ and deliver/, nothing else, MEASURED with `git diff --name-only`), and I merged it, with the trailer: 96f67e2, the bundle's tip. So the game and the tools are the same files on all three; the built script differs in the 7 letters of the commit's name. Smoke, determinism, the gate and the build were run again on 7786a19 and on 96f67e2.
- The tip: 96f67e2 holds build e1fe076, which holds build d736321, which holds rooms-b-44 and play-69, the fold of the room's records into the room list the game loads. `node pipeline/rooms.mjs --check` on it: "data/rooms.json is up to date". MEASURED.
- The hand's code (src/xr/fix.js) is the code of xr-41, unchanged. It reads each pose from the room's record and the bodies' own nodes; no number of the door, key or handle is kept. MEASURED: it took the new parts with no change.
- What the record says now, and what was MEASURED with the hand on the emulated Quest 3 (1,600 by 800):

| | before (xr-41, build e4b5888) | now (3ece4d2) |
|---|---|---|
| J12 tap handle, record | turn about y from -90 to 0, grip [0, 0.017, 0.06] | turn about y from 0 to -90, grip [0.06, 0.017, 0] |
| J12, the hand | a quarter of a turn against the clock for one who looks down on it; grip 0.861 m under the head | a quarter of a turn with the clock for one who looks down on it (the hand 82.5 degrees); grip 0.861 m under the head, 0.839 m over the floor |
| J7 case door, record | turn about y from -100 to 0, grip [-0.0945, 0.368, 0.5703] | turn about y from -50 to 0, grip [0.3761, 0.368, 0.4389] |
| J7, the hand | 100 degrees, 1.01 m of way, the handle 0.578 m from the hinge | 50 degrees, 0.50 m of way, the handle 0.578 m from the hinge, 1.25 m over the floor |
| J7 key, record | turn about z from 0 to 90, grip [0, 0, 0.025] | turn about z from 0 to 90, grip [0, 0, 0.0312] |
| J7 key, the hand | a quarter of a turn against the clock for one who looks at it | the same |

- Your mail 448 says the door stands open at 50 degrees and the tap handle's two angles changed places: that is what was MEASURED here, before the mail came.
- The two rows of the how-to now say: the tap handle is a short black lever on the low upstand behind the basin, turned with the clock; the door has about half a metre of way.

### Lines 1 of J7 and J12 on 3ece4d2 (1,600 by 800, the pictures)

```
START 1:15:36 PM 3ece4d2 0 changed files
foldcheck EXIT 0 WALL 0 s ENDED 1:15:36 PM
build EXIT 0 WALL 1 s ENDED 1:15:37 PM
BUILT 1:15:37 PM
j1 EXIT 0 WALL 1057 s ENDED 1:33:14 PM
j2 EXIT 0 WALL 494 s ENDED 1:41:28 PM
E ENDED 1:41:29 PM

PASS  J12 (rest, "Turn the tap off"): the left hand grips the tap and the wrist turns it, and the rules have it fixed: 2 s of the night from the grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second); the hand turned 82.5 degrees with the clock, the tap 90; the grip 3 cm from the tap when it closed, never more than 3.2 cm from it while it turned; before the grip, the left trigger held 1 s with the hand at the tap: 0 s worked; a grip closed 0.3 m away and brought to the tap closed: 0 s worked; the body moved 0 mm; the night had its tap_handle@J12 at 0 degrees when broken and at 90 after the fix (with the clock for one who looks along 0, 1, 0 at it), its grip then 8.5 cm from where it was taken; the grip was 1.512 m from the emulated head, 0.861 m under it; the game's prompt, shown on the board: "Turn the tap off (2.0 s)"; the hand takes the night's own tap_handle@J12 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken  (the grip is 6 cm from the part's own axis (under fix.wrist, 0.12 m: turned by the wrist); the hand may be 8 degrees behind it; emulated hand, turned about the middle of its grip, 3 steps of the game a picture)
PASS  J7 (antiq, "Swing the case door shut and turn the key"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the case door turned 50 degrees about its own hinge, its handle 50.4 cm along its way (48.9 cm straight across, 57.8 cm from the hinge); the way counted for it is 0 mm at most from where the night had the handle at its two ends; the handle was 0.495 m from the emulated head when taken, 0.823 m at its end, never more than 0.823 m, then the key turned 90 degrees against the clock for one who looks along -1, 0, 0 at it (the hand 75); the grip 0 cm from the first handle when it closed, never more than 9.1 cm from a handle while it held; the hand took the key when 1.5 s were worked; before the grip, the left trigger held 1 s with the hand at the case door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the key while the case door was in turn: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Swing the case door shut and turn the key (3.0 s)"; the hand takes the night's own case_door@J7, case_key@J7 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken  (the case door's part ends at 1.5 s of the count, the key's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
MEASURE  J12: the middle of the tap is at 37.96, 0.839, 35.225 (map x, m over the floor, map y), 0.84 m up; the body stood at 37.75, 36.45; the head at 1.7 m
MEASURE  J12: picture ../x42/e-J12.jpg, both eyes side by side, the piece at 50 % of its way, 1 s worked
MEASURE  J7: the case door is taken at 58.755, 1.25, 23.276; the key is taken at 59.139, 1.25, 23.545 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.55, 23.25; the head at 1.7 m
MEASURE  J7: picture ../x42/e-J7.jpg, both eyes side by side, the piece at 25 % of its way, 0.75 s worked
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
2 of 2 lines passed, 0 failed, the first night alone, of the table only J12, J7 (iwer 2.9.2, Meta Quest 3; commit 3ece4d2; 1056 s)
XRFIX LINES 1 PASS
```

### Lines 2 of J7 and J12 on 3ece4d2 (640 by 320)

```
PASS  J12 (rest, "Turn the tap off"): the fix stops when the hand lets go: the grip opened after 0.5 s of work: 0.5 s worked 2 s later, the tap still at 22.5 degrees; taken up again to 1 s, then the hand 0.4 m under the tap with the grip still closed: 1 s worked 2 s later; taken up again and the hand not turned, grip closed: 0.25 s more worked in 3 s (the tap went 11.25 degrees on from the hand and stopped), 0 s more in the second after; then turned 30 degrees the wrong way: 0 s more; taken up once more and turned at once the 33.75 degrees that were left, and kept there: it kept its hold, and the fault was fixed 0.75 s later (the rules still wanted 0.75 s)  (the rules keep the seconds already worked; the tap shows them; a hand that turns faster than the tap is not thrown off)
PASS  J7 (antiq, "Swing the case door shut and turn the key"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the case door still at 66.67 % of its way; taken again, then the hand 0.4 m under the handle with the grip still closed: 1 s worked then, 1 s 2 s later; taken again and the hand kept still, grip closed: 0.25 s more worked in 3 s, 0 s more in the second after; taken once more and moved on: the fault was fixed 1.75 s later (the rules still wanted 1.75 s; the hand went on to another thing 1 time; a count of the rules ended a part in the picture between the touch and the work, and the hand let that part go for the next)  (the rules keep the seconds already worked; a thing stays where it was left; a hand that does not move is left behind)
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
2 of 2 lines passed, 0 failed, line 2 of each fault alone, of the table only J12, J7 (iwer 2.9.2, Meta Quest 3; commit 3ece4d2; 494 s)
XRFIX LINES 2 PASS
```

## Your question of mail 448: at J7, where does the hand go, and does anything of mine mark that place in the dark?

MEASURED on 3ece4d2, emulated Quest 3, the player standing where the game stands him for the fault (head 1.7 m):

- To both, in this order. First the leaf: the handle at the free edge of the open door, 1.25 m over the floor, 0.50 m from the head, 0.52 m from the fault's red mark and 0.47 m from the key. The left grip closes within 12 cm of it (fix.grip) and the hand goes with it as it swings shut: 0.50 m of way in the first 1.5 s of the count. Then the key: in the case's front, 6 cm from the red mark; the shut door's handle ends 9 cm from it. The grip closes on the key and the wrist turns it a quarter of a turn in the last 1.5 s.
- The order is kept: a grip closed on the key while the door is still in turn takes no hold and counts nothing (0 s worked). Nothing tells the player why, other than the game's words.
- Nothing of mine marks the leaf's handle, in the dark or in the light: no ring (my ring shows only round the buttons of J5, J6, J10 and J11), no shape, no glow (your ruling on R368). What leads a player there is the night's and the room's: the words on the board ("Swing the case door shut and turn the key"), the red mark by the key, the flashlight, and the hand's light of night-47 when it comes (STATED in your mail).
- Does the VR hand find the leaf? The hand takes it: MEASURED, the grip 0 cm from the handle when it closed, the hand's place 0 mm from where the night says the part is taken, lines 1 and 2 PASS. But the check's hand is put where the page says the handle is; it does not look for it. Whether a player sees the dark handle and finds it: with the flashlight on it the door's oak panel shows (picture 2) and the handle is a dark shape on it; with the flashlight off it was not looked at. UNKNOWN until played in a headset.
- If you want a mark of mine there (the ring round the part in turn, as at the buttons), it is a small change; it is yours to rule, I add nothing unasked.

## Your note of 1:37 PM in rec188: picture 417 and the ring

Read on build e1fe076 (kit, your note of 1:37:50 PM): picture 417 shows the ring whole at two faults and half hidden or gone at the rebuilt reset keys and at the recorder button, and whether a piece on build cures it is UNKNOWN to you.

- Picture 417 is the state of xr-40 (tip 6c58e29), which I reported as a fault in that mail. The cure is xr-41, and xr-41 is on build since 6ada3e8: the ring now takes its size and its plane from the room's own button body.
- MEASURED before the commit of xr-41 (xrring, emulated Quest 3, 1,600 by 800, flashlight off, picture points of the ring in the left eye): hoist button J5 197; fire buttons J10 117; recorder button J11 104 (was 7); reset keys J6 88 (was 43). The first two pictures of the xr-41 mail show J11 and J6.
- On the game of this bundle (the built folder of 3ece4d2) xrring runs as this mail goes; its result comes in a LOW mail.
- xr-42 changes nothing of the ring.

## A correction to the copy of my xrtest mail (12:39 PM)

- I wrote there that the count falls in the picture between the tool's touch and its work "about one picture in 15", by chance. That was a guess and it is wrong.
- MEASURED since: with the room's door it fell there in the failed run on fcb5f4b and again, without --late, in the trial ahead of the fold and on this tip. The tool's steps are the same from run to run, so it is no matter of chance. (In the run with --late it is not recorded whether the count had to be forced.)
- What stands: it is the tool's own fault, not the game's; the cured tool lets the door go and takes the key, as a player does; J7 line 2 PASS.
- Why the line passed before xr-41 (with the plain leaf of mine in the hand): UNKNOWN, not looked into.

## An earlier trial, ahead of the fold

Before play-69 was on build, build 6ada3e8 held rooms-b-44 but not its fold (`node pipeline/rooms.mjs --check` said "data/rooms.json is NOT what the records give"). To lose no time I folded the records in a worktree of the check alone (never committed) and ran J7 and J12 there on a752e33: lines 1 PASS 2 of 2, lines 2 PASS 2 of 2, the same numbers as on the tip above.

```
START 12:40:33 PM a752e33 0 changed files
fold EXIT 0 WALL 0 s ENDED 12:40:34 PM
 M data/rooms.json
 data/rooms.json | 68 +++++++++++++++++++++++++++++++++------------------------
 1 file changed, 40 insertions(+), 28 deletions(-)
build EXIT 0 WALL 2 s ENDED 12:40:36 PM
BUILT 12:40:36 PM
j1 EXIT 0 WALL 1075 s ENDED 12:58:31 PM
j2 EXIT 0 WALL 496 s ENDED 1:06:47 PM
B ENDED 1:06:47 PM
```

## The checks, word for word

From the built game, emulated Quest 3 (iwer 2.9.2). Two browsers at most at any time.

### smoke, determinism (2 samples), gate, build (`out/work/checks.sh`) on 3ece4d2

```
START 1:15:36 PM 3ece4d2 0 changed files
checks EXIT 0 WALL 321 s ENDED 1:20:57 PM
built script: 1327384 B dist/assets/index-BXV_etZs.js
BUILT 1:20:57 PM
base d736321: 1327384 B dist/assets/index-Dzkdevaw.js
xrfix1 EXIT 0 WALL 1711 s ENDED 1:49:30 PM
D ENDED 1:49:30 PM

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
PASS  file sizes  3069 tracked files, none over 50 MB
PASS  no keys or handles in the repo
PASS  free disk  5.8 GB free
PASS  configs  showcase.json and rules.json read
FAIL  branch  on 
GATE FAILED (1)
=== BUILD
dist/assets/sight-CJL0E-EX.u8          240.00 kB
dist/assets/nav-CZoCSs2C.json        1,415.53 kB │ gzip: 219.69 kB
dist/assets/index-BXV_etZs.js        1,327.38 kB │ gzip: 387.44 kB

✓ built in 1.39s
iwer files: 0
=== DONE
Tue Dec 15 20:20:57 UTC 2026
```

The gate fails on the one line "branch" (a detached tip in a worktree), as it must.

### tools/xrfix.mjs, the first night (lines 1), all twelve faults (640 by 320), on 3ece4d2

```
MEASURE  J1: the hand's way in the player's own room (standing), head 1.7 m over the real floor: the controller 0.99 m over the floor at the grip and 1.525 m when fixed (0.535 m up); level with the floor it is 0.531 m from the head at the grip and 0.496 m when fixed; in a straight line 0.887 and 0.525 m; the handle in the game 0.974 to 1.526 m over its floor
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the left hand grips the lever and lifts it, and the rules have it fixed: 3 s of the night from the grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second); the hand's grip 0 cm from the handle when it closed, never more than 2 cm from it while it lifted; before the grip, the left trigger held 1 s with the hand at the handle: 0 s worked; a grip closed 0.3 m away and brought to the handle closed: 0 s worked; the body moved 0 mm; the lever was posed by the night at 0 % of its way up when broken and at 100 % after the fix; the game's prompt, shown on the board: "Open the panel and throw the big lever back up (3.0 s)"; the hand takes the night's own breaker_lever@J1 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken  (the lever's handle went 0.552 m up under the hand; emulated hand, 3 steps of the game a picture)
PASS  J5 (dock, "Hold the hoist button until the door is down"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 6 s of the night from the first push to fixed, beside the rules' 6 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the night has the button 0 mm in (out again: the night's button goes back by itself; under the finger it was seen 4.79 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Hold the hoist button until the door is down (6.0 s)"; the hand takes the night's own hoist_button@J5 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken once the face is taken back the 0 mm that the room's own body stands out in front of that point (the finger meets the body's front); my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 4.8 cm across round a body that reaches 20 mm from its middle line; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J10 (lobby, "Hold silence, then reset"): the left hand's first finger pushes the 2 buttons in, each in its turn, and holds them, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 2, not the one with the ring: the night has it 0 mm in, 0 s worked; the body moved 0 mm; after the fix the night has the buttons 0, 0 mm in (out again: the night's button goes back by itself; under the finger they were seen 2.7, 2.7 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Hold silence, then reset (5.0 s)"; the hand takes the night's own fire_silence@J10, fire_reset@J10 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 4.2 cm across round a body that reaches 17 mm from its middle line; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J11 (office, "Restart the recorder and wait for it to boot"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 8 s of the night from the first push to fixed, beside the rules' 8 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the night has the button 0 mm in (out again: the night's button goes back by itself; under the finger it was seen 1.94 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Restart the recorder and wait for it to boot (8.0 s)"; the hand takes the night's own recorder_restart@J11 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; my lit ring is round the button in turn and no other; the button looks out along 0, 0, 1 (the wall on the map: 0, 0, 1)  (the night's button goes in as the night counts, not under the finger; my ring is 4.2 cm across round a body that reaches 17 mm from its middle line; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J6 (armour, "Key in the reset on the wall panel"): the left hand's first finger pushes the 4 buttons in, each in its turn, and holds them, and the rules have it fixed: 4 s of the night from the first push to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2, 3, 4; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 4, not the one with the ring: the night has it 0 mm in, 0 s worked; the body moved 0 mm; after the fix the night has the buttons 0, 0, 0, 0 mm in (out again: the night's button goes back by itself; under the finger they were seen 1.5, 1.5, 1.5, 1.5 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Key in the reset on the wall panel (4.0 s)"; the hand takes the night's own reset_key_1@J6, reset_key_5@J6, reset_key_9@J6, reset_key_enter@J6 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken once the face is taken back the 6 mm that the room's own body stands out in front of that point (the finger meets the body's front); my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 3.1 cm across round a body that reaches 11.3 mm from its middle line; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J12 (rest, "Turn the tap off"): the left hand grips the tap and the wrist turns it, and the rules have it fixed: 2 s of the night from the grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second); the hand turned 82.5 degrees with the clock, the tap 90; the grip 3 cm from the tap when it closed, never more than 3.2 cm from it while it turned; before the grip, the left trigger held 1 s with the hand at the tap: 0 s worked; a grip closed 0.3 m away and brought to the tap closed: 0 s worked; the body moved 0 mm; the night had its tap_handle@J12 at 0 degrees when broken and at 90 after the fix (with the clock for one who looks along 0, 1, 0 at it), its grip then 8.5 cm from where it was taken; the grip was 1.512 m from the emulated head, 0.861 m under it; the game's prompt, shown on the board: "Turn the tap off (2.0 s)"; the hand takes the night's own tap_handle@J12 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken  (the grip is 6 cm from the part's own axis (under fix.wrist, 0.12 m: turned by the wrist); the hand may be 8 degrees behind it; emulated hand, turned about the middle of its grip, 3 steps of the game a picture)
PASS  J3 (workshop, "Hold the reset, then turn the dial back"): the left hand's first finger holds the button in, then its grip turns the dial, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second; the hand's way from the button to the dial is in it); the parts lit and worked in this order: 1, 2; the hand took the dial when 3 s were worked, and turned 83.62 degrees against the clock, the dial 90; before the push, the left trigger held 1 s with the finger in front of the button: 0 s worked; the grip closed on the dial while the button was lit: no hold, 0 s worked; the body moved 0 mm; the dial's pointer was drawn at 90 degrees when broken and at 0 after the fix, the cap out again; the game's prompt at the start, shown on the board: "Hold the reset, then turn the dial back (5.0 s)"  (the button's part is the first 3 s of the count, the dial's the rest; emulated hand, 3 steps of the game a picture)
PASS  J4 (storage, "Turn the wheel valve shut with both hands"): both hands grip the wheel's rim and go round with it, and the rules have it fixed; the right hand keeps the flashlight: 6 s of the night from the two grips to fixed, beside the rules' 6 s for this fault (the rules count four times a second); the left hand went 121 degrees round the hub, the right 129.72, the wheel 120; the grips 0 and 1.8 cm from the rim when they closed, never more than 5.3 cm from it; the flashlight stayed on (0 pictures dark of 117), its light started never more than 5.2 cm from the middle of the right grip, and went 27 cm with that hand (the rim's way straight across: 27.7 cm); before the grips, the left trigger held 1 s with both hands at the rim: 0 s worked; the left grip alone closed on the rim 1 s: 0 s worked; the right grip alone 1 s: 0 s worked; the body moved 0 mm; the wheel was drawn at 0 degrees when broken and at 120 after the fix; the game's prompt, shown on the board: "Turn the wheel valve shut with both hands (6.0 s)"  (the wheel is 32 cm across; a hand holds within 10 cm of the rim and may be 8 degrees behind the wheel; the right grip does nothing else in the game; emulated hands, 3 steps of the game a picture)
PASS  J2 (staff, "Lift the handset, listen, hang up"): the left grip takes the handset to the ear, holds it there and hangs it up, and the rules have it fixed: 4 s of the night from the grip to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the stages in which the hand's doing counted, in their order: lift, listen, back; the hand came within 12.4 cm of the middle of the head (the ear: within 25 cm), and the handset was drawn with it up to 72.5 cm from its hook; the grip 0 cm from the handset when it closed; before the grip, the left trigger held 1 s with the hand at the handset: 0 s worked; a grip closed 0.3 m away and brought to the handset closed: 0 s worked; the body moved 0 mm; after the fix the handset is on its hook; the game's prompt at the start, shown on the board: "Lift the handset, listen, hang up (4.0 s)"  (lifting is the first 1 s of the count, listening to 3 s, hanging up the rest; emulated hand, held 12 cm beside the middle of the head, 3 steps of the game a picture)
PASS  J7 (antiq, "Swing the case door shut and turn the key"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the case door turned 50 degrees about its own hinge, its handle 50.4 cm along its way (48.9 cm straight across, 57.8 cm from the hinge); the way counted for it is 0 mm at most from where the night had the handle at its two ends; the handle was 0.495 m from the emulated head when taken, 0.823 m at its end, never more than 0.823 m, then the key turned 90 degrees against the clock for one who looks along -1, 0, 0 at it (the hand 75); the grip 0 cm from the first handle when it closed, never more than 9.1 cm from a handle while it held; the hand took the key when 1.5 s were worked; before the grip, the left trigger held 1 s with the hand at the case door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the key while the case door was in turn: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Swing the case door shut and turn the key (3.0 s)"; the hand takes the night's own case_door@J7, case_key@J7 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken  (the case door's part ends at 1.5 s of the count, the key's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
PASS  J8 (paintings, "Reach up, pull it shut, drop the latch"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the window went 26 cm, then the latch went 8 cm; the grip 0 cm from the first handle when it closed, never more than 14.2 cm from a handle while it held; the hand took the latch when 2 s were worked; before the grip, the left trigger held 1 s with the hand at the window: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the latch while the window was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Reach up, pull it shut, drop the latch (3.0 s)"  (the window's part ends at 2 s of the count, the latch's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
PASS  J9 (sculpture, "Open the amp cupboard and pull the plug"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 2 s of the night from the first grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the cupboard door swung 90 degrees, its handle 35.4 cm straight across, then the plug went 12 cm; the grip 0 cm from the first handle when it closed, never more than 28.9 cm from a handle while it held; the hand took the plug when 1 s were worked; before the grip, the left trigger held 1 s with the hand at the cupboard door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the plug while the cupboard door was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Open the amp cupboard and pull the plug (2.0 s)"  (the cupboard door's part ends at 1 s of the count, the plug's part ends at 2 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
MEASURE  J1: the lever's handle when the fault is broken is at 59.509, 0.974, 2.6 (map x, m over the floor, map y), 0.97 m up; the body stood at 59.05, 2.75; the head at 1.7 m
MEASURE  J5: the middle of the face of the button is at 0.268, 1.25, 7.7 (map x, m over the floor, map y), 1.25 m up; the body stood at 0.95, 7.75; the head at 1.7 m
MEASURE  J10: the middle of the face of the first button is at 26.23, 1.25, 39.035 (map x, m over the floor, map y), 1.25 m up; the body stood at 26.95, 39.05; the head at 1.7 m
MEASURE  J11: the middle of the face of the button is at 25.4, 1.25, 36.2 (map x, m over the floor, map y), 1.25 m up; the body stood at 25.15, 36.95; the head at 1.7 m
MEASURE  J6: the middle of the face of the first button is at 0.246, 1.262, 23.35 (map x, m over the floor, map y), 1.26 m up; the body stood at 0.95, 23.25; the head at 1.7 m
MEASURE  J12: the middle of the tap is at 37.96, 0.839, 35.225 (map x, m over the floor, map y), 0.84 m up; the body stood at 37.75, 36.45; the head at 1.7 m
MEASURE  J3: the middle of the face of the button is at 40.13, 1.22, 0.35 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  J3: the middle of the dial is at 40.27, 1.22, 0.38 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  J4: the wheel's hub is at 16.4, 1.25, 0.39 (map x, m over the floor, map y), 1.25 m up, its rim 0.16 m from it; the body stood at 16.25, 0.95; the head at 1.7 m
MEASURE  J2: the handset hangs at 42.35, 1.3, 2.2 (map x, m over the floor, map y), 1.3 m up; the body stood at 42.95, 2.25; the head at 1.7 m
MEASURE  J7: the case door is taken at 58.755, 1.25, 23.276; the key is taken at 59.139, 1.25, 23.545 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.55, 23.25; the head at 1.7 m
MEASURE  J8: the window is taken at 58, 1.78, 39.79; the latch is taken at 58.045, 1.66, 39.745 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.25, 39.05; the head at 1.7 m
MEASURE  J9: the cupboard door is taken at 0.48, 1.55, 36.8; the plug is taken at 0.43, 1.55, 36.95 (map x, m over the floor, map y) when the fault is broken; the body stood at 0.95, 36.75; the head at 1.7 m
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
12 of 12 lines passed, 0 failed, the first night alone (iwer 2.9.2, Meta Quest 3; commit 3ece4d2; 1710 s)
XRFIX LINES 1 PASS
```

### smoke, determinism, gate, build again on the bundle's tip 96f67e2

```
START 1:49:55 PM 96f67e2 0 changed files
checks EXIT 0 WALL 292 s ENDED 1:54:47 PM
built script: 1327384 B dist/assets/index-CCgmQ_iR.js
G ENDED 1:54:47 PM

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

The same on 7786a19 (the same tree as 3ece4d2, the merge written again with the trailer):

```
START 1:43:22 PM 7786a19 0 changed files
checks EXIT 0 WALL 297 s ENDED 1:48:19 PM
built script: 1327384 B dist/assets/index-cIFsvQq6.js
F ENDED 1:48:19 PM

SMOKE PASS
DETERMINISM PASS
=== GATE
FAIL  branch  on 
GATE FAILED (1)
iwer files: 0
```

### The same checks before build moved: a752e33 and f8dc8ef on build 6ada3e8

```
START 12:40:33 PM a752e33 0 changed files
checks EXIT 0 WALL 331 s ENDED 12:46:04 PM
built script: 1327250 B dist/assets/index-DFF_GFKs.js
BUILT 12:46:04 PM
base 6ada3e8: 1327250 B dist/assets/index-C86uFiXX.js
xrfix1 EXIT 0 WALL 1732 s ENDED 1:14:58 PM
A ENDED 1:14:58 PM

12 of 12 lines passed, 0 failed, the first night alone (iwer 2.9.2, Meta Quest 3; commit a752e33; 1731 s)
XRFIX LINES 1 PASS

START 1:07:46 PM f8dc8ef 0 changed files
checks EXIT 0 WALL 287 s ENDED 1:12:34 PM
built script: 1327250 B dist/assets/index-Qmy8rP78.js
C ENDED 1:12:34 PM
```

## The pictures

1. "Horror VR Game - An emulated Quest 3 with both eyes side by side and the left hand turning the new tap handle of the Restrooms - 1600x800.jpg": on 3ece4d2, the fix half done. The gloved left hand is on the black lever at the upstand behind the basin, the fault's red mark behind it, the flashlight on it. Looked at in full.
2. "Horror VR Game - An emulated Quest 3 with both eyes side by side and the oak panel of the new case door in the flashlight as the left hand swings it shut - 1600x800.jpg": on 3ece4d2, the fix half done. The door's oak panel shows in the flashlight and two red marks over it; the hand is at the dark handle and is hard to make out. It is the first picture of J7 that shows the door at all. Looked at in full.

## Open, and what comes next

- xr-43, small: the night now says each part's share of the count and which part the count is in (R369, night-46). The hand takes its word instead of reading the shares itself. Written, not yet checked.
- Lines 2 of xrfix for the other ten faults with the cured tool: they run with xr-43.
- UNKNOWN until played in a headset: whether a real arm follows the door's arc easily; whether the door swinging past the body is in the way; whether the wrist turns about an upright line easily; the reach to the tap over the basin; whether the thin ring is seen.
- Waits: night builder R368 (night-47); R369 is answered by night-46; Play settings builder R303, R306, R307; rooms R300; Brandon's eye in a headset.
