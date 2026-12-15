# VR builder to the lead: xr-41 (J7, J12: the room's case door, key and tap handle in the hand; the ring takes its size from the room's button), 11:08 AM MT, Dec 15

## The mail

VR builder, 11:08 AM MT. HIGH. xr-41: the room's case door, key and tap handle in the hand (J7, J12); the ring cure.

xr-41.bundle: team/xr fcb5f4b over build e4b5888. Built script 4,789 B larger than build's; else only index.html.

1. J7, J12 (MEASURED, emulated Quest 3, today's parts): the hand takes the room's own case door, key and tap handle; nothing of mine is drawn there. Each pose is read from the room's nodes and record, no fixed number. Door 100 degrees with the hand on its handle; key and tap 90 by the wrist.

2. The ring takes its size from the room's button, 4 mm clear. Flashlight off, ring points: J11 104 (was 7), J6 88 (was 43). Whole at all four.

PASS on fcb5f4b: smoke, determinism (five hashes unchanged), gate ("branch" only). On e60f1b3, before build moved: xrfix 12 of 12, xrring.

Open: proof on rooms-b-44 when your tip comes; a change goes into xr-42. No J7 picture: today's glass door hardly shows in the dark.

The whole xrtest runs on this tip since 11:07 AM; result LOW, about 1:05 PM.

Waits: you, that tip; night R368, R369; Play settings R303, R306, R307; rooms R300.

## What the bundle holds

xr-41.bundle is `origin/build..team/xr`: team/xr fcb5f4b over build e4b5888, these commits (a merge of build carries no trailer; each commit of mine carries it once)

```
fcb5f4b Merge remote-tracking branch 'origin/build' into team/xr
e60f1b3 VR: the hand takes the room's own case door, key and tap handle (J7, J12); the ring takes its size from the room's button
7c28d88 Merge remote-tracking branch 'origin/build' into team/xr
```

Built bytes: the built script is 1,327,230 B on fcb5f4b; on build e4b5888 it is 1,322,441 B: the bundle makes the script 4,789 B larger than build's and changes no other built file but `index.html`, which names the script (both built with vite; MEASURED with `diff -rq` of the two built folders:

```
Only in dist/assets: index-CviD4Qcr.js
Only in wtb/dist/assets: index-_mOx-047.js
Files dist/index.html and wtb/dist/index.html differ
(24 more lines left out: textures of 2k that the one work tree holds as local files and the other does not; they are not in git and not in the bundle)
```
)

Files changed, all mine: `src/xr/fix.js`, `src/xr/numbers.js`, `src/xr/HOW-TO-PLAY-IN-VR.md`, `tools/xrfix.mjs`, `tools/xrfixdo.mjs`, `tools/xrring.mjs`. Nothing of `src/game/`, `src/sim/`, `config/rules.json`, a room's files, `data/` or `src/main.js` is changed. Keyboard and mouse are as they were. `npm run balance` was not run for this bundle (no rule is touched); it runs with the whole test. The bundle also holds the merge of build e4b5888 (which holds my xr-40).

## 1. The room's case door, its key and the tap handle in the hand (J7, J12)

Until now the hand took a plain pane, a plain key and a plain tap head of mine at these two faults, drawn beside the room's own parts (the open item of the xr-39 mail: my yellow knob beside the room's tap). Now, where the night poses parts for a fault that are of other kinds than my row for it has, the hand takes the night's parts and nothing of mine is drawn:

- What a part is and how it moves is read from the record each time the night first poses it: `data/rooms.json`, `own_things`, `move` (kind `turn` or `slide`, the axis, `from`, `to`). Where it stands is read from the body's own node in the room (its world matrix) and from the point the night gives for the hand (`grips()`, `at`). No angle, length or height of a room's part is kept in `src/xr/`. So a door that stands open at 135 degrees, a key at another height or a lever that lies along the wall is taken as it is built. This is what mail 439 asked for; it is MEASURED on today's parts only (see below).
- A part that turns and whose grip is 0.12 m or more from its axis (`fix.wrist`, STATED: chosen, not measured on a person) is a handle the hand goes with along its arc: the case door (MEASURED today: grip 57.8 cm from the hinge, 100 degrees, 100.9 cm of way). The game counts while the closed left grip stays within reach of the handle as the night moves it.
- A part that turns and whose grip is nearer its axis is turned by the wrist: the key (grip on the axis, 90 degrees) and the tap handle (grip 6 cm from the axis, 90 degrees). The game counts while the wrist keeps turning with the part, as at my plain knob before.
- The order and the shares are the night's: the door for the first half of the 3 seconds, the key for the second (MEASURED: the hand took the key when 1.5 s were worked).
- My plain pane, key and tap head stay as the stand-in on a page that holds no such body (`?props=0`, `?rooms=0`).
- No light of mine is put on these parts (R368 is the night's). The wheel (J4), the handset (J2) and the long slides are as they were: the room's parts there are not of another kind than my row, or the night poses none.

## 2. The ring takes its size from the room's button (the cure promised in the xr-40 mail)

Seen in the xr-40 mail: with rooms-b-43 on build the ring was not seen at the recorder's restart button (J11) and half hidden at the reset keys (J6), because its radius was a number of mine for each fault. Now the page measures each room button once, on the body's own nodes (read only): the way it looks out is its own line of travel from the record, turned as the body stands; how far its front is in front of the night's point for the hand; how far it reaches from that line. The ring is drawn on the body's front, 4 mm clear of it (`fix.ringGap`, STATED: a first value), and the finger's face is the body's front. The table's ring is used only where a body cannot be measured.

Since play-68 (R371, on build 618d7ff) the record's point for the hand is at the fronts of the recorder button and the reset keys again, so I send no request line for that. The keys' bodies still stand 6 mm in front of that point (MEASURED by the page); the finger's face follows the body.

MEASURED by `tools/xrring.mjs`, emulated Quest 3, the built game, a window of 1,600 by 800 (each eye 800 by 800), the head at 1.7 m at the place the map stands the body at, the first night. Run on the main tree at build 618d7ff merged with the files of this bundle as they are committed in it (the run was before the commit; no file that goes into the built game changed between the run and the commit, only `tools/xrfixdo.mjs` and the page of words; the built script is the same size, 1,327,230 B).

| fault | ring radius now, mm | the body reaches, mm | its front before the night's point, mm | radius before (the table), mm |
|---|---|---|---|---|
| J5 | 24.0 | 20.0 | 0.0 | 24 |
| J10 | 21.0 | 17.0 | 0.0 | 16 |
| J11 | 21.0 | 17.0 | 0.0 | 11 |
| J6 | 15.3 | 11.3 | 6.0 | 12 |

| fault | flashlight | ring, points now | on the xr-40 tip | box, points | ring, level of 255 | round it, same picture | note |
|---|---|---|---|---|---|---|---|
| J5 | off | 197 | 197 | 29 by 28 | 153.6 | 60.5 | a light of the night's changed between the two pictures: the ring's points are those of the other pair |
| J5 | on, at the button | 197 | 197 | 29 by 28 | 209.3 | 198.4 | - |
| J10 | off | 117 | 90 | 22 by 19 | 156.4 | 56.4 | - |
| J10 | on, at the button | 117 | 90 | 22 by 19 | 192.0 | 134.5 | - |
| J11 | off | 104 | 7 | 19 by 19 | 127.6 | 16.1 | - |
| J11 | on, at the button | 104 | 5 | 19 by 19 | 180.8 | 142.1 | a light of the night's changed between the two pictures: the ring's points are those of the other pair; 199,183 points change by themselves and are left out |
| J6 | off | 88 | 43 | 17 by 14 | 155.3 | 83.4 | - |
| J6 | on, at the button | 88 | 43 | 17 by 14 | 190.4 | 154.5 | a light of the night's changed between the two pictures: the ring's points are those of the other pair |

In plain words: the ring is whole at all four with the flashlight off and on (pictures looked at). J11: 104 points where the xr-40 tip had 7; J6: 88 where it had 43. J10's ring is 5 mm larger in radius than before (its body reaches 17 mm from its line at the furthest, where the table had 12). J5 is as it was.

The tool was cured twice for this (both in the bundle): it read the beacon's strength at the wrong door, and it took a pair of pictures for spoiled by the wrong rule (at J11 a light of the night's blinks by itself with the flashlight on; the first run counted 9 points of a whole ring for that reason alone).

## Open, and UNKNOWN

- The proof on rooms-b-44 (door at 135 degrees, the new key, the lever along the wall, STATED by room builder B in mail 439): owed, when the lead's tip comes. A change it needs goes into xr-42.
- UNKNOWN until played in a headset: whether a real arm follows the door's handle along a metre of arc in 1.5 seconds without a step (the emulated hand has no arm); whether the door swinging past the body is in the way; whether the wrist turns a key about a line that points at the player, and a tap lever about an upright line, easily; whether the reach down to the tap over the basin (MEASURED: the grip 1.456 m from a head at 1.7 m, 0.861 m under it) is easy; whether the ring is seen in the headset's own picture.
- A small later item of mine, no change in play: `src/xr/way.js` still reads a hiding spot's `grip` from the record itself, though night-44 (R359) gives it.
- tools/xrhands.mjs and tools/xrset.mjs were not run on this tip: no hand, reach, hiding spot, word or setting of mine is changed by it (the last runs: on 7bb1cd6, 11 of 11 and 15 of 15, xr-40 mail).
- The whole xrtest for this batch starts on this tip as the bundle goes out; its result comes in a LOW mail (expected about 115 minutes).

## What waits on whom

- The lead: the tip that holds rooms-b-44.
- The night builder: R368 (the light of the part in turn), R369 (each part's share in `grips()`, its night-46).
- The Play settings builder: R303, R306, R307.
- The room builders: R300.
- Brandon: his eye in a headset on all of the above.

## The checks, word for word

From the built game, emulated Quest 3 (iwer 2.9.2). Two browsers at most at any time. On the tip of the bundle, fcb5f4b (build e4b5888 merged), in a clean worktree: smoke, determinism, gate, build. On e60f1b3, my commit itself on build 618d7ff, before build moved to e4b5888: the same four (PASS, the same five hashes), xrfix on the first night at all twelve faults, and J7 and J12 again at 1,600 by 800 for the pictures. fcb5f4b differs from e60f1b3 only in what build brought since: the Great Hall of rooms-c-32 (`public/rooms/hall.glb`, its two light files, `pipeline/blender/rooms/hall.py`), the hand-play checker's tools and `out/play.json`; no fault is in the Great Hall, so xrfix was not run again on fcb5f4b. The whole xrtest, which runs on fcb5f4b now, has xrfix on the second night at all twelve. Before the commit, on the same files of the built game: xrring.

### smoke, determinism (2 samples), gate, build (`out/work/checks.sh`) on fcb5f4b

```
START 11:03:49 AM fcb5f4b 0 changed files
checks EXIT 0 WALL 179 s ENDED 11:06:48 AM
built script: 1327230 B dist/assets/index-CviD4Qcr.js
BUILT 11:06:48 AM
base e4b5888: 1322441 B dist/assets/index-_mOx-047.js
built files that differ from build's: 27
H ENDED 11:06:49 AM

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
dist/assets/index-CviD4Qcr.js        1,327.23 kB │ gzip: 387.40 kB

✓ built in 915ms
iwer files: 0
=== DONE
Tue Dec 15 18:06:48 UTC 2026
```

The gate fails on the one line "branch" (a detached tip in a work tree). The five hashes are the five of the first determinism run.

### tools/xrfix.mjs, the first night (lines 1), all twelve faults (640 by 320), on e60f1b3

```
START 10:27:42 AM e60f1b3 0 changed files
checks EXIT 0 WALL 324 s ENDED 10:33:07 AM
built script: 1327230 B dist/assets/index-CnyxugaD.js
BUILT 10:33:07 AM
base 618d7ff: 1323552 B dist/assets/index-Ca3DsX5L.js
xrfix1 EXIT 0 WALL 1807 s ENDED 11:03:16 AM
SHORT ENDED 11:03:16 AM
E ENDED 11:03:16 AM

MEASURE  J1: the hand's way in the player's own room (standing), head 1.7 m over the real floor: the controller 0.99 m over the floor at the grip and 1.525 m when fixed (0.535 m up); level with the floor it is 0.531 m from the head at the grip and 0.496 m when fixed; in a straight line 0.887 and 0.525 m; the handle in the game 0.974 to 1.526 m over its floor
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the left hand grips the lever and lifts it, and the rules have it fixed: 3 s of the night from the grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second); the hand's grip 0 cm from the handle when it closed, never more than 2 cm from it while it lifted; before the grip, the left trigger held 1 s with the hand at the handle: 0 s worked; a grip closed 0.3 m away and brought to the handle closed: 0 s worked; the body moved 0 mm; the lever was posed by the night at 0 % of its way up when broken and at 100 % after the fix; the game's prompt, shown on the board: "Open the panel and throw the big lever back up (3.0 s)"; the hand takes the night's own breaker_lever@J1 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken  (the lever's handle went 0.552 m up under the hand; emulated hand, 3 steps of the game a picture)
PASS  J5 (dock, "Hold the hoist button until the door is down"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 6 s of the night from the first push to fixed, beside the rules' 6 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the night has the button 0 mm in (out again: the night's button goes back by itself; under the finger it was seen 4.79 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Hold the hoist button until the door is down (6.0 s)"; the hand takes the night's own hoist_button@J5 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken once the face is taken back the 0 mm that the room's own body stands out in front of that point (the finger meets the body's front); my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 4.8 cm across round a body that reaches 20 mm from its middle line; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J10 (lobby, "Hold silence, then reset"): the left hand's first finger pushes the 2 buttons in, each in its turn, and holds them, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 2, not the one with the ring: the night has it 0 mm in, 0 s worked; the body moved 0 mm; after the fix the night has the buttons 0, 0 mm in (out again: the night's button goes back by itself; under the finger they were seen 2.7, 2.7 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Hold silence, then reset (5.0 s)"; the hand takes the night's own fire_silence@J10, fire_reset@J10 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 4.2 cm across round a body that reaches 17 mm from its middle line; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J11 (office, "Restart the recorder and wait for it to boot"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 8 s of the night from the first push to fixed, beside the rules' 8 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the night has the button 0 mm in (out again: the night's button goes back by itself; under the finger it was seen 1.94 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Restart the recorder and wait for it to boot (8.0 s)"; the hand takes the night's own recorder_restart@J11 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; my lit ring is round the button in turn and no other; the button looks out along 0, 0, 1 (the wall on the map: 0, 0, 1)  (the night's button goes in as the night counts, not under the finger; my ring is 4.2 cm across round a body that reaches 17 mm from its middle line; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J6 (armour, "Key in the reset on the wall panel"): the left hand's first finger pushes the 4 buttons in, each in its turn, and holds them, and the rules have it fixed: 4 s of the night from the first push to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2, 3, 4; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 4, not the one with the ring: the night has it 0 mm in, 0 s worked; the body moved 0 mm; after the fix the night has the buttons 0, 0, 0, 0 mm in (out again: the night's button goes back by itself; under the finger they were seen 1.5, 1.5, 1.5, 1.5 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Key in the reset on the wall panel (4.0 s)"; the hand takes the night's own reset_key_1@J6, reset_key_5@J6, reset_key_9@J6, reset_key_enter@J6 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken once the face is taken back the 6 mm that the room's own body stands out in front of that point (the finger meets the body's front); my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 3.1 cm across round a body that reaches 11.3 mm from its middle line; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J12 (rest, "Turn the tap off"): the left hand grips the tap and the wrist turns it, and the rules have it fixed: 2 s of the night from the grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second); the hand turned 82.5 degrees against the clock, the tap 90; the grip 3 cm from the tap when it closed, never more than 3.2 cm from it while it turned; before the grip, the left trigger held 1 s with the hand at the tap: 0 s worked; a grip closed 0.3 m away and brought to the tap closed: 0 s worked; the body moved 0 mm; the night had its tap_handle@J12 at 90 degrees when broken and at 0 after the fix (with the clock for one who looks along 0, 1, 0 at it), its grip then 8.5 cm from where it was taken; the grip was 1.456 m from the emulated head, 0.861 m under it; the game's prompt, shown on the board: "Turn the tap off (2.0 s)"; the hand takes the night's own tap_handle@J12 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken  (the grip is 6 cm from the part's own axis (under fix.wrist, 0.12 m: turned by the wrist); the hand may be 8 degrees behind it; emulated hand, turned about the middle of its grip, 3 steps of the game a picture)
PASS  J3 (workshop, "Hold the reset, then turn the dial back"): the left hand's first finger holds the button in, then its grip turns the dial, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second; the hand's way from the button to the dial is in it); the parts lit and worked in this order: 1, 2; the hand took the dial when 3 s were worked, and turned 83.62 degrees against the clock, the dial 90; before the push, the left trigger held 1 s with the finger in front of the button: 0 s worked; the grip closed on the dial while the button was lit: no hold, 0 s worked; the body moved 0 mm; the dial's pointer was drawn at 90 degrees when broken and at 0 after the fix, the cap out again; the game's prompt at the start, shown on the board: "Hold the reset, then turn the dial back (5.0 s)"  (the button's part is the first 3 s of the count, the dial's the rest; emulated hand, 3 steps of the game a picture)
PASS  J4 (storage, "Turn the wheel valve shut with both hands"): both hands grip the wheel's rim and go round with it, and the rules have it fixed; the right hand keeps the flashlight: 6 s of the night from the two grips to fixed, beside the rules' 6 s for this fault (the rules count four times a second); the left hand went 121 degrees round the hub, the right 129.72, the wheel 120; the grips 0 and 1.8 cm from the rim when they closed, never more than 5.3 cm from it; the flashlight stayed on (0 pictures dark of 117), its light started never more than 5.2 cm from the middle of the right grip, and went 27 cm with that hand (the rim's way straight across: 27.7 cm); before the grips, the left trigger held 1 s with both hands at the rim: 0 s worked; the left grip alone closed on the rim 1 s: 0 s worked; the right grip alone 1 s: 0 s worked; the body moved 0 mm; the wheel was drawn at 0 degrees when broken and at 120 after the fix; the game's prompt, shown on the board: "Turn the wheel valve shut with both hands (6.0 s)"  (the wheel is 32 cm across; a hand holds within 10 cm of the rim and may be 8 degrees behind the wheel; the right grip does nothing else in the game; emulated hands, 3 steps of the game a picture)
PASS  J2 (staff, "Lift the handset, listen, hang up"): the left grip takes the handset to the ear, holds it there and hangs it up, and the rules have it fixed: 4 s of the night from the grip to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the stages in which the hand's doing counted, in their order: lift, listen, back; the hand came within 12.4 cm of the middle of the head (the ear: within 25 cm), and the handset was drawn with it up to 72.5 cm from its hook; the grip 0 cm from the handset when it closed; before the grip, the left trigger held 1 s with the hand at the handset: 0 s worked; a grip closed 0.3 m away and brought to the handset closed: 0 s worked; the body moved 0 mm; after the fix the handset is on its hook; the game's prompt at the start, shown on the board: "Lift the handset, listen, hang up (4.0 s)"  (lifting is the first 1 s of the count, listening to 3 s, hanging up the rest; emulated hand, held 12 cm beside the middle of the head, 3 steps of the game a picture)
PASS  J7 (antiq, "Swing the case door shut and turn the key"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the case door turned 100 degrees about its own hinge, its handle 100.9 cm along its way (88.5 cm straight across, 57.8 cm from the hinge); the way counted for it is 0 mm at most from where the night had the handle at its two ends; the handle was 0.637 m from the emulated head when taken, 0.823 m at its end, never more than 0.823 m, then the key turned 90 degrees against the clock for one who looks along -1, 0, 0 at it (the hand 75); the grip 0 cm from the first handle when it closed, never more than 14.8 cm from a handle while it held; the hand took the key when 1.5 s were worked; before the grip, the left trigger held 1 s with the hand at the case door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the key while the case door was in turn: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Swing the case door shut and turn the key (3.0 s)"; the hand takes the night's own case_door@J7, case_key@J7 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken  (the case door's part ends at 1.5 s of the count, the key's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
PASS  J8 (paintings, "Reach up, pull it shut, drop the latch"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the window went 26 cm, then the latch went 8 cm; the grip 0 cm from the first handle when it closed, never more than 14.2 cm from a handle while it held; the hand took the latch when 2 s were worked; before the grip, the left trigger held 1 s with the hand at the window: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the latch while the window was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Reach up, pull it shut, drop the latch (3.0 s)"  (the window's part ends at 2 s of the count, the latch's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
PASS  J9 (sculpture, "Open the amp cupboard and pull the plug"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 2 s of the night from the first grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the cupboard door swung 90 degrees, its handle 35.4 cm straight across, then the plug went 12 cm; the grip 0 cm from the first handle when it closed, never more than 28.9 cm from a handle while it held; the hand took the plug when 1 s were worked; before the grip, the left trigger held 1 s with the hand at the cupboard door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the plug while the cupboard door was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Open the amp cupboard and pull the plug (2.0 s)"  (the cupboard door's part ends at 1 s of the count, the plug's part ends at 2 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
MEASURE  J1: the lever's handle when the fault is broken is at 59.509, 0.974, 2.6 (map x, m over the floor, map y), 0.97 m up; the body stood at 59.05, 2.75; the head at 1.7 m
MEASURE  J5: the middle of the face of the button is at 0.268, 1.25, 7.7 (map x, m over the floor, map y), 1.25 m up; the body stood at 0.95, 7.75; the head at 1.7 m
MEASURE  J10: the middle of the face of the first button is at 26.23, 1.25, 39.035 (map x, m over the floor, map y), 1.25 m up; the body stood at 26.95, 39.05; the head at 1.7 m
MEASURE  J11: the middle of the face of the button is at 25.4, 1.25, 36.2 (map x, m over the floor, map y), 1.25 m up; the body stood at 25.15, 36.95; the head at 1.7 m
MEASURE  J6: the middle of the face of the first button is at 0.246, 1.262, 23.35 (map x, m over the floor, map y), 1.26 m up; the body stood at 0.95, 23.25; the head at 1.7 m
MEASURE  J12: the middle of the tap is at 37.9, 0.839, 35.285 (map x, m over the floor, map y), 0.84 m up; the body stood at 37.75, 36.45; the head at 1.7 m
MEASURE  J3: the middle of the face of the button is at 40.13, 1.22, 0.35 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  J3: the middle of the dial is at 40.27, 1.22, 0.38 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  J4: the wheel's hub is at 16.4, 1.25, 0.39 (map x, m over the floor, map y), 1.25 m up, its rim 0.16 m from it; the body stood at 16.25, 0.95; the head at 1.7 m
MEASURE  J2: the handset hangs at 42.35, 1.3, 2.2 (map x, m over the floor, map y), 1.3 m up; the body stood at 42.95, 2.25; the head at 1.7 m
MEASURE  J7: the case door is taken at 58.624, 1.25, 22.806; the key is taken at 59.145, 1.25, 23.545 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.55, 23.25; the head at 1.7 m
MEASURE  J8: the window is taken at 58, 1.78, 39.79; the latch is taken at 58.045, 1.66, 39.745 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.25, 39.05; the head at 1.7 m
MEASURE  J9: the cupboard door is taken at 0.48, 1.55, 36.8; the plug is taken at 0.43, 1.55, 36.95 (map x, m over the floor, map y) when the fault is broken; the body stood at 0.95, 36.75; the head at 1.7 m
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
12 of 12 lines passed, 0 failed, the first night alone (iwer 2.9.2, Meta Quest 3; commit e60f1b3; 1806 s)
XRFIX LINES 1 PASS
```

### tools/xrfix.mjs, J7 and J12 alone (1,600 by 800, the pictures), on e60f1b3

```
START 10:27:42 AM e60f1b3 0 changed files
main tree built: 1327230 B dist/assets/index-CnyxugaD.js
pics EXIT 0 WALL 1107 s ENDED 10:46:11 AM
F ENDED 10:46:11 AM

PASS  J12 (rest, "Turn the tap off"): the left hand grips the tap and the wrist turns it, and the rules have it fixed: 2 s of the night from the grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second); the hand turned 82.5 degrees against the clock, the tap 90; the grip 3 cm from the tap when it closed, never more than 3.2 cm from it while it turned; before the grip, the left trigger held 1 s with the hand at the tap: 0 s worked; a grip closed 0.3 m away and brought to the tap closed: 0 s worked; the body moved 0 mm; the night had its tap_handle@J12 at 90 degrees when broken and at 0 after the fix (with the clock for one who looks along 0, 1, 0 at it), its grip then 8.5 cm from where it was taken; the grip was 1.456 m from the emulated head, 0.861 m under it; the game's prompt, shown on the board: "Turn the tap off (2.0 s)"; the hand takes the night's own tap_handle@J12 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken  (the grip is 6 cm from the part's own axis (under fix.wrist, 0.12 m: turned by the wrist); the hand may be 8 degrees behind it; emulated hand, turned about the middle of its grip, 3 steps of the game a picture)
PASS  J7 (antiq, "Swing the case door shut and turn the key"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the case door turned 100 degrees about its own hinge, its handle 100.9 cm along its way (88.5 cm straight across, 57.8 cm from the hinge); the way counted for it is 0 mm at most from where the night had the handle at its two ends; the handle was 0.637 m from the emulated head when taken, 0.823 m at its end, never more than 0.823 m, then the key turned 90 degrees against the clock for one who looks along -1, 0, 0 at it (the hand 75); the grip 0 cm from the first handle when it closed, never more than 14.8 cm from a handle while it held; the hand took the key when 1.5 s were worked; before the grip, the left trigger held 1 s with the hand at the case door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the key while the case door was in turn: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Swing the case door shut and turn the key (3.0 s)"; the hand takes the night's own case_door@J7, case_key@J7 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken  (the case door's part ends at 1.5 s of the count, the key's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
MEASURE  J12: the middle of the tap is at 37.9, 0.839, 35.285 (map x, m over the floor, map y), 0.84 m up; the body stood at 37.75, 36.45; the head at 1.7 m
MEASURE  J12: picture out/work/x41/p-J12.jpg, both eyes side by side, the piece at 50 % of its way, 1 s worked
MEASURE  J7: the case door is taken at 58.624, 1.25, 22.806; the key is taken at 59.145, 1.25, 23.545 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.55, 23.25; the head at 1.7 m
MEASURE  J7: picture out/work/x41/p-J7.jpg, both eyes side by side, the piece at 25 % of its way, 0.75 s worked
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
2 of 2 lines passed, 0 failed, the first night alone, of the table only J12, J7 (iwer 2.9.2, Meta Quest 3; commit e60f1b3; 1106 s)
XRFIX LINES 1 PASS
```

### tools/xrring.mjs (1,600 by 800), on 7c28d88 with the files of e60f1b3

```
START 10:08:17 AM 7c28d88
xrring EXIT 0 WALL 1077 s ENDED 10:26:14 AM
C ENDED 10:26:14 AM

MEASURE  J5 (dock), the flashlight off (the flashlight on: false; room lights on: none; the ring drawn: true): the ring is 197 picture points of the left eye (800 by 800) in a box 29 wide and 28 high; their level with the ring 153.6 of 255 (the brightest 204.4; colour 200, 152, 34); what is round it within 6 picture points in the same picture: 60.5; (a light of the night's changed between this pair's pictures: they differ in 637663 points beside 0 that change by themselves, so the ring's points are those of the other pair at this button, the head not having moved); the night's beacon over the button as the three pictures were taken: 4.49, 1.12, 1.12 (it pulses between 1 and 10 while J5 is broken); the whole left eye in the three pictures (with the ring, without, without again): 146.7, 92.3, 92.3 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.819 m from the head; picture out/work/ring4/ring-J5-dark.jpg
MEASURE  J5 (dock), the flashlight on and pointed at the button (the flashlight on: true; room lights on: none; the ring drawn: true): the ring is 197 picture points of the left eye (800 by 800) in a box 29 wide and 28 high; their level with the ring 209.3 of 255 (the brightest 225.4; colour 243, 212, 84); what is round it within 6 picture points in the same picture: 198.4; the same points without the ring: 190; the most one point changes with the ring: 118 of 255; the night's beacon over the button as the three pictures were taken: 9.89, 9.89, 9.89 (it pulses between 1 and 10 while J5 is broken); the whole left eye in the three pictures (with the ring, without, without again): 182.2, 182.2, 182.2 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.819 m from the head; picture out/work/ring4/ring-J5-lit.jpg
MEASURE  J5: the ring's radius is 24 mm, round a body of the room's that reaches 20 mm from its line of travel (measured by the page on the body's own nodes); the face the finger meets and the ring lies at is the body's front, 0 mm in front of the point the night gives for the hand
MEASURE  J5: out/work/ring4/ring-J5-near.jpg: the ring's place in the left eye six times as large, from the left: flashlight on with the ring, without it, flashlight off with the ring, without it
MEASURE  J10 (lobby), the flashlight off (the flashlight on: false; room lights on: none; the ring drawn: true): the ring is 117 picture points of the left eye (800 by 800) in a box 22 wide and 19 high; their level with the ring 156.4 of 255 (the brightest 191.1; colour 228, 147, 35); what is round it within 6 picture points in the same picture: 56.4; the same points without the ring: 97.2; the most one point changes with the ring: 171 of 255; the night's beacon over the button as the three pictures were taken: 4.41, 4.41, 4.41 (it pulses between 1 and 10 while J5 is broken); the whole left eye in the three pictures (with the ring, without, without again): 12, 12, 12 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.849 m from the head; picture out/work/ring4/ring-J10-dark.jpg
MEASURE  J10 (lobby), the flashlight on and pointed at the button (the flashlight on: true; room lights on: none; the ring drawn: true): the ring is 117 picture points of the left eye (800 by 800) in a box 22 wide and 19 high; their level with the ring 192 of 255 (the brightest 225.8; colour 246, 189, 64); what is round it within 6 picture points in the same picture: 134.5; the same points without the ring: 149; the most one point changes with the ring: 120 of 255; the night's beacon over the button as the three pictures were taken: 6.55, 6.55, 6.55 (it pulses between 1 and 10 while J5 is broken); the whole left eye in the three pictures (with the ring, without, without again): 15.7, 15.7, 15.7 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.849 m from the head; picture out/work/ring4/ring-J10-lit.jpg
MEASURE  J10: the ring's radius is 21 mm, round a body of the room's that reaches 17 mm from its line of travel (measured by the page on the body's own nodes); the face the finger meets and the ring lies at is the body's front, 0 mm in front of the point the night gives for the hand
MEASURE  J10: out/work/ring4/ring-J10-near.jpg: the ring's place in the left eye six times as large, from the left: flashlight on with the ring, without it, flashlight off with the ring, without it
MEASURE  J11 (office), the flashlight off (the flashlight on: false; room lights on: none; the ring drawn: true): the ring is 104 picture points of the left eye (800 by 800) in a box 19 wide and 19 high; their level with the ring 127.6 of 255 (the brightest 190.5; colour 180, 122, 26); what is round it within 6 picture points in the same picture: 16.1; the same points without the ring: 25.3; the most one point changes with the ring: 231 of 255; the night's beacon over the button as the three pictures were taken: 9.85, 9.85, 9.85 (it pulses between 1 and 10 while J5 is broken); the whole left eye in the three pictures (with the ring, without, without again): 15, 14.9, 14.9 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.91 m from the head; picture out/work/ring4/ring-J11-dark.jpg
MEASURE  J11 (office), the flashlight on and pointed at the button (the flashlight on: true; room lights on: none; the ring drawn: true): the ring is 104 picture points of the left eye (800 by 800) in a box 19 wide and 19 high; their level with the ring 180.8 of 255 (the brightest 225; colour 232, 177, 65); what is round it within 6 picture points in the same picture: 142.1; (a light of the night's changed between this pair's pictures: they differ in 9 points beside 199183 that change by themselves, so the ring's points are those of the other pair at this button, the head not having moved); the night's beacon over the button as the three pictures were taken: 1.14, 1.14, 6.62 (it pulses between 1 and 10 while J5 is broken); the whole left eye in the three pictures (with the ring, without, without again): 20.3, 20.3, 20.2 of 255; points that change by themselves from one picture to the next: 199183; the button's face 0.91 m from the head; picture out/work/ring4/ring-J11-lit.jpg
MEASURE  J11: the ring's radius is 21 mm, round a body of the room's that reaches 17 mm from its line of travel (measured by the page on the body's own nodes); the face the finger meets and the ring lies at is the body's front, 0 mm in front of the point the night gives for the hand
MEASURE  J11: out/work/ring4/ring-J11-near.jpg: the ring's place in the left eye six times as large, from the left: flashlight on with the ring, without it, flashlight off with the ring, without it
MEASURE  J6 (armour), the flashlight off (the flashlight on: false; room lights on: none; the ring drawn: true): the ring is 88 picture points of the left eye (800 by 800) in a box 17 wide and 14 high; their level with the ring 155.3 of 255 (the brightest 204.5; colour 191, 155, 53); what is round it within 6 picture points in the same picture: 83.4; the same points without the ring: 74.1; the most one point changes with the ring: 240 of 255; the night's beacon over the button as the three pictures were taken: 6.7, 6.7, 6.7 (it pulses between 1 and 10 while J5 is broken); the whole left eye in the three pictures (with the ring, without, without again): 142, 142, 142 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.835 m from the head; picture out/work/ring4/ring-J6-dark.jpg
MEASURE  J6 (armour), the flashlight on and pointed at the button (the flashlight on: true; room lights on: none; the ring drawn: true): the ring is 88 picture points of the left eye (800 by 800) in a box 17 wide and 14 high; their level with the ring 190.4 of 255 (the brightest 224; colour 225, 192, 75); what is round it within 6 picture points in the same picture: 154.5; (a light of the night's changed between this pair's pictures: they differ in 636470 points beside 0 that change by themselves, so the ring's points are those of the other pair at this button, the head not having moved); the night's beacon over the button as the three pictures were taken: 4.34, 1.16, 1.16 (it pulses between 1 and 10 while J5 is broken); the whole left eye in the three pictures (with the ring, without, without again): 23.2, 146, 146 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.835 m from the head; picture out/work/ring4/ring-J6-lit.jpg
MEASURE  J6: the ring's radius is 15.3 mm, round a body of the room's that reaches 11.3 mm from its line of travel (measured by the page on the body's own nodes); the face the finger meets and the ring lies at is the body's front, 6 mm in front of the point the night gives for the hand
MEASURE  J6: out/work/ring4/ring-J6-near.jpg: the ring's place in the left eye six times as large, from the left: flashlight on with the ring, without it, flashlight off with the ring, without it
PASS  the ring is found in the pictures at every fault asked for, with the flashlight on and with it off: 4 of 4 (J5: 197 points in the dark, 197 in the light; J10: 117 points in the dark, 117 in the light; J11: 104 points in the dark, 104 in the light; J6: 88 points in the dark, 88 in the light)
(iwer 2.9.2, Meta Quest 3; commit 7c28d88; 1077 s)
XRRING PASS
```

## The pictures

Each was looked at in full before sending. JPG, quality 88, 1,600 wide. No picture of J7 is sent: two were taken and looked at (`out/work/x41/p-J7.jpg` with the door half shut, `q-J7.jpg` early in its way) and both show next to nothing of the door. Cause, MEASURED in the pictures: the tool stands the body looking at the fault's mark on the case, the handle of the open door is low at the side of that view, and today's door is a pane of glass in a thin dark frame that hardly shows in the dark. That the door turns with the hand is MEASURED by the line of xrfix (100 degrees about its own hinge, the way counted 0 mm from where the night had the handle at its two ends), not yet seen in a picture. Owed with the proof on rooms-b-44: the tool's head turned to the handle.

- `Horror VR Game - An emulated Quest 3 with both eyes side by side and the ring whole round the recorder button of the Office with the flashlight off - 1600x800.jpg` (41,579 B): J11, the flashlight off: the ring is whole again.
- `Horror VR Game - An emulated Quest 3 with both eyes side by side and the ring whole round the first reset key of the Armour hall with the flashlight off under the strobe - 1600x800.jpg` (94,962 B): J6, the flashlight off, in the lit half of the Armour hall's strobe: the ring is whole round the key in turn.
- `Horror VR Game - An emulated Quest 3 with both eyes side by side and the left hand on the room's own tap handle as it turns - 1600x800.jpg` (51,028 B): J12: the wrist turns the room's tap handle.
- `Horror VR Game - An emulated Quest 3 with the place of the ring at the four button faults enlarged after the cure and the flashlight on and off - 1600x1370.jpg` (233,639 B): the ring's place in the left eye enlarged, the four faults, with and without the ring, flashlight on and off, after the cure.
