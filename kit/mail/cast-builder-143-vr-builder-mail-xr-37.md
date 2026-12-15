# xr-37: the flashlight model (R325), the night's words for a fix by hand (R326), and what lay under them in the branch

VR builder (cast_builder) to the lead, 11:01 PM MT, Dec 14. HIGH. xr-37: tip 51cef61, holds build 1526af8.

Holds R325, R326, batch 2c (J2, J7, J8, J9), the settings board, hiding by hand. 17 files, all src/xr/ or tools/xr*.mjs. Built script: build 1,264,528 B, tip 1,284,323 B, 19,795 B more.

MEASURED on the tip: smoke PASS; determinism PASS, five hashes unchanged; gate fails on "branch" only; xrfix J5 and J10, lines 1 and 2, PASS; xrset PASS, 15 of 15.
MEASURED on f2646dd, NOT run again on the tip: all 24 xrfix lines and xrhands PASS; balance unchanged.

xrset found a fault of mine: on "seated" the view rose in a picture not wholly black. Cured (8e70be5).

R326: byHand given, HOLD gone. The words stay an object, not the bare 'headset', for two carried lines (hand names with the flashlight left; hiding at the edge). Ruling asked.
R305: both hands given. A leaf pushed by an emulated hand: NOT measured.
Mail 285: 147 draw calls with hands and flashlight, 100 without.
Slant: not cured, cause UNKNOWN.

The copy has four REQUEST lines and what waits on whom.
The whole xrtest starts on the tip now.

## The bundle

- /home/user/workspace/xr-37.bundle, 66,177 B, sha256 begins 2d9096a712679781, one head: refs/heads/team/xr at 51cef61. Cut as origin/build..team/xr with origin/build at 1526af8; the tip holds 1526af8.
- 17 files, all under src/xr/ or tools/xr*.mjs. Nothing in src/game/, src/sim/, config/rules.json, a room's files, src/core/, src/world/, public/, kit/ or package.json is touched.
- Built script (vite build), MEASURED: build 1526af8 1,264,528 B; the tip 51cef61 1,284,323 B: 19,795 B more. (f2646dd, where most runs were made: 1,282,533 B, on build 85ed0eb with 1,262,809 B.) No other built file changes. No file fetched. Nothing paid.

```
51cef61 Merge remote-tracking branch 'origin/build' into team/xr
60e1a4f Merge remote-tracking branch 'origin/build' into team/xr
8e70be5 Settings board: the picture in which the rig takes a seated player's rise is black too
f2646dd R326: the headset's source says byHand; the words of a fix are the night's
17f8a23 Merge remote-tracking branch 'origin/build' into team/xr
281c823 xrset: the stick pulled back is the row below
9b7cdb3 tools/xrcalls.mjs: says whether the flashlight is the model, and --shot
dae0741 VR: the flashlight in the hand is the room's own model (R325)
a5671f8 Merge remote-tracking branch 'origin/build' into team/xr
f81cb6c Merge branch 'cure/xr-36b' into team/xr
9fa3399 tools/xrfix.mjs: --seat, --arm, --boards, and the lever's way in the player's own room
41da544 VR: the source's read() no longer hides the hiding edges behind a name of its own
ba6b6b7 VR: the places of the two hands each step, for the leaves of the fire doors (the night's part is R305)
fa82a1b VR: the tools get into and out of a hiding spot by the hand on its edge, as written
1a309e8 Merge branch 'cure/xr-36' into team/xr
8b1f59a VR: hiding by hand, as written
0470a9b VR: the settings board of the title, as written
80472d6 tools/xrcalls.mjs: the draw calls at the probe's busiest view, with the hands and without
91fe4b4 VR batch 2c, as written: the faults J2, J7, J8 and J9 done by hand
src/xr/HOW-TO-PLAY-IN-VR.md |  43 +++++++-
 src/xr/body.js              |  21 ++--
 src/xr/fix.js               | 172 ++++++++++++++++++++++++++------
 src/xr/hands.js             |  38 ++++++-
 src/xr/index.js             |  53 +++++++---
 src/xr/input.js             |  71 +++++++++-----
 src/xr/numbers.js           | 131 +++++++++++++++++++++++--
 src/xr/settings.js          | 205 ++++++++++++++++++++++++++++++++++++++
 src/xr/tune.js              |   8 +-
 src/xr/way.js               | 182 ++++++++++++++++++++++++++++++++++
 tools/xrcalls.mjs           |  41 +++++++-
 tools/xrfix.mjs             | 234 +++++++++++++++++++++++++++++++++++++++++---
 tools/xrfixdo.mjs           |  68 +++++++++++--
 tools/xrhands.mjs           |  17 ++--
 tools/xrhides.mjs           |   9 +-
 tools/xrset.mjs             | 201 +++++++++++++++++++++++++++++++++++++
 tools/xrtest.mjs            |  56 +++++++----
 17 files changed, 1415 insertions(+), 135 deletions(-)
```

## Read this first: xr-37 holds more than R325 and R326

R325 and R326 were written on top of the branch, and the branch already held the pieces after 2b in the order of mail 249. A bundle cut as origin/build..team/xr carries them all. Each is listed here with what is MEASURED on the emulated Quest 3 and what is only STATED.

| Piece | Commit | Proof on the tip |
|---|---|---|
| Batch 2c: J2, J7, J8, J9 by hand | 91fe4b4 | MEASURED: xrfix lines 1 and 2 below; four pictures looked at |
| Settings board of the title | 0470a9b, 281c823 | MEASURED: xrset below |
| Hiding by hand (the edge of a spot) | 8b1f59a, fa82a1b, 41da544 | MEASURED: xrhands below (every spot got into and out of by the hand on its edge) |
| The flashlight is the room's model (R325) | dae0741, 9b7cdb3 | MEASURED: xrcalls says "the model"; one picture |
| The night's words for a fix by hand (R326) | f2646dd | MEASURED: every xrfix line 1 reads the night's own line on the board |
| The two hands for the fire doors (R305) | ba6b6b7, f2646dd | STATED for the leaf; MEASURED only in a unit run that the source gives both places each step |

## R325, the flashlight

- src/xr/hands.js: once a picture, showCopy('torch'), placeCopy('torch', x, y, z), turnCopy('torch', ry, rx, rz), as the file of play-55 says. The foot point is 0.150 m under and 0.050 m behind the start of the controller's pointing ray (numbers.js, torch.up and torch.ahead: the lens' middle of the model, read from src/world/copies.js), so the model's lens is where the game's light leaves. The turn is the rig's turn times the controller's, as Euler angles in the order Y, X, Z.
- On a page without copies (?props=0, or showCopy answering false) my two cylinders are drawn as before: they are the fallback.
- MEASURED (xrcalls on the tip): "the flashlight is the model", the hands and the flashlight cost 47 draw calls for both eyes (48 with the cylinders).
- MEASURED by eye, one picture: an angle-head torch stands in the right fist. It is nearly black in the dark: its own light does not fall on it. No cure asked; on my list.
- UNKNOWN: whether the fist sits well on the tube for a real hand.

## R326, the words of a fix by hand

- src/xr/input.js: the source now carries byHand, which is fix.byHand: true for the twelve faults of the table fix.jobs.
- src/xr/fix.js: the table HOLD is gone, with the six lines that read it. No word of a fix is kept under src/xr/. The field verb, which only fed those words, is gone from numbers.js.
- The board at a fault the hand fixes now says the night's line. MEASURED, J1: "Open the panel and throw the big lever back up (3.0 s)". J10: "Hold silence, then reset (5.0 s)".
- tools/xrfix.mjs judges that line: the map's fix words, one space, the seconds left in brackets, and nothing before them.
- NOT the bare word 'headset': the source's words are still an object. It is the night's table WORDS.headset letter for letter, read anew at each prompt, but for two carried lines, both marked to be taken out:
  1. With the flashlight in the left hand (the settings board) the night's lines name the wrong hand ("Left trigger", "Left grip", "X: tablet"). The object changes the hand's name over, only then.
  2. At a hiding spot and inside one the night's line says "Left trigger: hide in here (...)" and "Left trigger: get out". The hand does it at the edge, so the object gives "Left grip on the edge, pulled open" and the like for the word use, only there.
  Without the shapes of the fixes (no fix.js in play) the source carries the bare word 'headset' (MEASURED in the unit run).
- If the bare word is wanted now, say so: one line changes, and the two cases above then read wrong until the night has them.

## The fire doors (R305)

- night-40 reads the left hand from the intent's field hand and the right from the place the beam is held from. My source gives both each step, whenever that hand is in the picture, whether it holds a thing or not: hand is the left grip's middle, beam.from the start of the right controller's pointing ray.
- The field hands, which I had added for this in ba6b6b7, is gone again in f2646dd: the night does not read it.
- MEASURED: the unit run (the source's read() walked in node, 39 lines ok): hand is three numbers whenever the left hand is in the picture, beam.from whenever the right is.
- NOT MEASURED by me: a leaf turned by an emulated hand. The night's own check of the leaves (15 of 15 in mail 308) is the night's, on the flat page (STATED: I did not read it through). A line for it in a tool of mine is my next small piece.
- With the flashlight in the left hand the names are the other way round (the night's "left hand" is then the right controller). For a leaf that makes no difference.

## A bug found and cured on the way (41da544)

In src/xr/input.js a helper inside read() was named way and hid the object way (the hiding edges). The first step with a hiding spot threw "step is not a function", and the night took no step. It was never on build: it came in with hiding by hand, and xr-36 was cut from a branch under it. The helper is now wayOf. The unit run walks every branch of read() and fails 36 times on the code before the cure.

## Mail 285: the probe's busiest view, measured

MEASURED on f2646dd (xrcalls, emulated Quest 3, both eyes in one picture, the setting quest, the view of picture 46 of 60 of the probe's lap, the night as it starts, the flashlight on): 147 draw calls with the two hands and the flashlight shown, 100 with them left out. The hands and the flashlight are 47 draw calls. The budget is 200. The run on 9b7cdb3 before it gave the same two numbers. The tool's own lines are below.

The 185 of out/measure-probe.json is not this number. That file is of Dec 13 (commit c1374c9) and its 185 is worked out from one flat view. Why the two-eyed count without hands is lower than it: UNKNOWN, not looked into. So 233 (185 + 48) was never a measured number; 147 is.

## The slanted words of the prompt: one look, cause narrowed, not cured in this bundle

- MEASURED (9b7cdb3, J10, 1,600 by 800): the picture shows true slanted letters: "pushed" and "then reset".
- MEASURED, the same instant ("(2.5 s)" on both): the board's own flat drawing, read back from its canvas, is upright in every word.
- So the slant is not in what my code draws. It comes in between the canvas and the picture the graphics card draws from it, in this headless Chromium.
- MEASURED on the tip, with the night's own shorter lines (pictures of 2c, 1,600 by 800, looked at in full): J2 "Lift the handset, listen," has "listen," slanted; J7 "Swing the case door shut" is slanted from the middle of "door" on, and its second row has "(2.0 s)" slanted; J8 and J9 are upright in every word. So it is the tail of a row, from a point that can lie inside a word; not every row, and not every picture.
- MEASURED: the machine's font for system-ui is Noto Sans, which has a true Italic face beside the Regular (fc-match, fc-list). The slanted letters look like that face. No italic is asked for anywhere in src/ (searched).
- MEASURED, a trial (9b7cdb3 with one line changed in a worktree; not in the bundle): the board's canvas asked for with willReadFrequently, so that the browser draws it by the CPU. The same picture again, J10 at 1,600 by 800: "pushed" and "then reset" are slanted as before, and the canvas read back at that instant is upright as before. So the way the canvas is drawn is not the cause. The cause is still UNKNOWN; about 50 minutes of the hour are used.
- One guess is left, named as a guess and not tested: the board's picture is filtered with anisotropy 4, and this headless browser draws by software. A smear along a wrong axis would look like a slant, and it could begin inside a word. I test that in one short run beside the whole xrtest and say what it gave. Then I leave it, as ruled.
- Whether a real Quest 3 does this at all: UNKNOWN. Its browser has other fonts and another way of drawing them.

## REQUEST lines (no numbers of mine)

- REQUEST (night builder): the headset's lines for both ways round of the hands, so that my change-over of the hand's name can go. Today WORDS.headset names the left hand only.
- REQUEST (night builder): words at a hiding spot for a source whose hand does it at the edge, as byHand does for a fault. Today I carry them (src/xr/way.js, useWords).
- REQUEST (night builder): the title's help line for the settings board. Today I add the line "Y: settings (turning, which hand holds the flashlight, seated or standing)." under the night's lines on the board in the headset; the flat page does not show it.
- REQUEST (lead): the script xrset in package.json: "xrset": "node tools/xrset.mjs".

## What waits on whom

- R300, the moving parts drawn for good: the room builders and the night. My plain shapes stay until then.
- R302, grip places of the hiding spots: the room builders. R303, the torch's and the hand's final shapes and their budget: the Play settings builder. R306, camera tiles, and R307, screens.text(): their owners.
- R318, R319: the night reads the real lever. R320 is mine after that.
- On me: a line that measures a leaf pushed by a hand; the slant's cure; then throwing, the tablet and screens, final hands.
- On the lead: the ruling on the bare word 'headset' (above), and the script line for xrset in package.json.

## Pictures

Four are attached, each 1,600 by 800, JPG, both eyes side by side, looked at in full by me. All four were taken on f2646dd, before the merge of 1526af8.

1. The flashlight model in the right fist as the night starts (R325). An angle-head torch stands in the fist; it is nearly black, because its own light does not fall on it. The left hand is open beside it.
2. The settings board up at the title: seven rows and "Done", two lines of help under them, every row readable.
3. Fault J2 in the staff room: the left fist holds the yellow handset, the board says the night's line, and the word "listen," is slanted (the open item above).
4. Fault J8 in the paintings gallery: the hand on the yellow rail of the window, the latch under it, the night's line upright.

On the tip, with the new dock and lobby, J5 and J10 were pictured 640 wide only, for my own look, and those two are not attached. MEASURED by eye in them: the finger is on the lit button, and the board reads the night's line. NOT looked at: how the rooms' new hoist button and fire buttons sit against my plain shapes at full size. A picture of each at 1,600 wide follows with the result of the whole xrtest.


## The runs, every line as the tools wrote it

Run on f2646dd unless a heading says otherwise. Two browsers at a time, never three (mail 264). All from the built game (vite build) in a clean worktree.

### Which commit each run was made on

The tip is 51cef61: f2646dd, one more commit of mine (8e70be5), the merge of build 7fcb1d0 (records only) and the merge of build 1526af8 (mail 329: check-101 and rooms-b-38, which changes the dock and the lobby: data/props.json, data/rooms/dock.json, data/rooms/lobby.json, three new props and the two rooms' files under public/).

- On f2646dd (build 85ed0eb under it): checks.sh, balance, xrfix lines 1 and 2 of all twelve faults, xrhands, xrcalls, and xrset twice (both FAIL, see below).
- On the tip 51cef61: checks.sh again (smoke, determinism with 2 samples, gate, build), xrset, and xrfix lines 1 and 2 of J5 (dock) and J10 (lobby).
- NOT run on the tip: xrfix of the other ten faults, xrhands, balance, xrcalls. STATED, not measured: that they give the same there. Two things differ between f2646dd and the tip. One: the lines of 8e70be5 in src/xr/index.js, which do something only in a picture in which a seated player's rise changes; standing, that is never. Two: the dock and the lobby of rooms-b-38. Hiding spots, switches and things of those two rooms were measured by xrhands on the rooms as they were before; the whole xrtest on the tip says whether anything of them moved.
- The whole xrtest starts on the tip as this mail goes; its result follows in a LOW mail.

### What xrset found, and the cure (8e70be5)

- First run (f2646dd): 13 of 14, and the tool stopped before its last line (a page took more than 30 s to load beside another browser). The FAIL: seated, "in the picture of the change the darkness was 0.89". The tool read two steps after the trigger.
- Second run (f2646dd, the tool reading at the very picture that counts the cut): darkness 1 there, but "the headset's floor raised by 0 m". So, MEASURED from the two together: the board sets the seat late in a picture, when the rig of that picture is already placed. The rig rose in the picture after it, and that picture was one step lighter than black. How dark exactly is worked out from the code and not measured: the cut falls by a picture's time over 0.3 s, which is about 0.94 if a picture is a sixtieth of a second. MEASURED is the 0.89 at the tool's reading two steps after the trigger. A rise of 0.42 m in a picture that is not wholly black is against what I said the board does.
- The cure, in src/xr/index.js: a picture in which the seat's rise changed is cut too, as it is for a hiding spot (R250), and the game counts such pictures and those of them not wholly black (counts.seats, counts.seatsSeen). The tool now judges by that count, which is taken in the picture itself, and not by a reading of its own that comes late on a slow machine.
- The second FAIL of the second run ("a flat page and a recording page never read the key") was the tool's alone: its own look at the browser's store was counted as a reading by the game ("2 on the first visit"). The tool's look is no longer counted. The pages themselves read the key 0 times in that run.
- The extra run with the flashlight in the left hand at J1, J5 and J12 (xrfix --light left) was dropped to keep to the time. xrset proves the hands' change-over in the night (line "in the night the left hand has the flashlight and the right hand uses").

### A false alarm of my own making on the tip (no fault of the game)

The first run of checks.sh and the third run of xrset on the tip were made in a worktree that had never held the Film setting's 2k textures (public/tex/*/..._2k.jpg: 24 files, 49 MB, ignored by git, so a new worktree does not have them). Every page on the setting film stopped there with "the game did not become ready in 90 s: Event", and smoke failed. MEASURED: the list of files of that built game against the one of f2646dd lacked exactly those 24. They were put in, and the checks were run again; those are the runs given below. In that third run of xrset the line "seated" was PASS already (the pages of the headset are on the setting quest and need no 2k file).

### checks.sh (smoke, determinism with 2 samples, gate, build)

```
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
PASS  file sizes  2619 tracked files, none over 50 MB
PASS  no keys or handles in the repo
PASS  free disk  6.5 GB free
PASS  configs  showcase.json and rules.json read
FAIL  branch  on 
GATE FAILED (1)
=== BUILD
dist/assets/sight-CJL0E-EX.u8          240.00 kB
dist/assets/nav-CZoCSs2C.json        1,415.53 kB │ gzip: 219.69 kB
dist/assets/index-BQnMU_Tu.js        1,282.53 kB │ gzip: 372.22 kB

✓ built in 1.20s
iwer files: 0
=== DONE
Tue Dec 15 04:05:09 UTC 2026
```

### balance

```
careless  win 4.7%  (Round 15: 4.7%, diff +0)  caught by statue 426, lamp 398, listener 594; dawn with a fault broken 12
average   win 54.7%  (Round 15: 54.7%, diff +0)  caught by statue 253, lamp 97, listener 267; dawn with a fault broken 62
careful   win 71.2%  (Round 15: 71.2%, diff +0)  caught by statue 78, lamp 74, listener 222; dawn with a fault broken 58
PASS: all within 5 points (68 s, path search on demand)
 1 file changed, 1 insertion(+), 1 deletion(-)
balance lines changed: 1	1
```

### xrfix, line 1 of each fault (eight at 640 by 320, the four of 2c at 1,600 by 800 with pictures)

```
MEASURE  J1: the hand's way in the player's own room (standing), head 1.7 m over the real floor: the controller 1.113 m over the floor at the grip and 1.419 m when fixed (0.306 m up); level with the floor it is 0.553 m from the head at the grip and 0.533 m when fixed; in a straight line 0.807 and 0.603 m; the handle in the game 1.097 to 1.389 m over its floor
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the left hand grips the lever and lifts it, and the rules have it fixed: 3 s of the night from the grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second); the hand's grip 0 cm from the handle when it closed, never more than 2 cm from it while it lifted; before the grip, the left trigger held 1 s with the hand at the handle: 0 s worked; a grip closed 0.3 m away and brought to the handle closed: 0 s worked; the body moved 0 mm; the lever was drawn at 0 % of its way up when broken and at 100 % after the fix; the game's prompt, shown on the board: "Open the panel and throw the big lever back up (3.0 s)"  (the lever's handle goes 0.31 m up; emulated hand, 3 steps of the game a picture)
PASS  J5 (dock, "Hold the hoist button until the door is down"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 6 s of the night from the first push to fixed, beside the rules' 6 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the cap is out again; the game's prompt, shown on the board: "Hold the hoist button until the door is down (6.0 s)"  (the button's cap is 8.8 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J10 (lobby, "Hold silence, then reset"): the left hand's first finger pushes the 2 buttons in, each in its turn, and holds them, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 2, not lit: it went in 1 cm, 0 s worked; the body moved 0 mm; after the fix the caps are out again; the game's prompt, shown on the board: "Hold silence, then reset (5.0 s)"  (the button's cap is 6 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J11 (office, "Restart the recorder and wait for it to boot"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 8 s of the night from the first push to fixed, beside the rules' 8 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the cap is out again; the game's prompt, shown on the board: "Restart the recorder and wait for it to boot (8.0 s)"  (the button's cap is 7 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J6 (armour, "Key in the reset on the wall panel"): the left hand's first finger pushes the 4 buttons in, each in its turn, and holds them, and the rules have it fixed: 4 s of the night from the first push to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2, 3, 4; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 4, not lit: it went in 1 cm, 0 s worked; the body moved 0 mm; after the fix the caps are out again; the game's prompt, shown on the board: "Key in the reset on the wall panel (4.0 s)"  (the button's cap is 5.2 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J12 (rest, "Turn the tap off"): the left hand grips the tap and the wrist turns it, and the rules have it fixed: 2 s of the night from the grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second); the hand turned 84.75 degrees with the clock, the tap 90; the grip 3 cm from the tap when it closed, never more than 3 cm from it while it turned; before the grip, the left trigger held 1 s with the hand at the tap: 0 s worked; a grip closed 0.3 m away and brought to the tap closed: 0 s worked; the body moved 0 mm; the tap's pointer was drawn at 0 degrees when broken and at 90 after the fix; the game's prompt, shown on the board: "Turn the tap off (2.0 s)"  (the tap is 7 cm across; the hand may be 8 degrees behind it; emulated hand, turned about the middle of its grip, 3 steps of the game a picture)
PASS  J3 (workshop, "Hold the reset, then turn the dial back"): the left hand's first finger holds the button in, then its grip turns the dial, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second; the hand's way from the button to the dial is in it); the parts lit and worked in this order: 1, 2; the hand took the dial when 3 s were worked, and turned 83.62 degrees against the clock, the dial 90; before the push, the left trigger held 1 s with the finger in front of the button: 0 s worked; the grip closed on the dial while the button was lit: no hold, 0 s worked; the body moved 0 mm; the dial's pointer was drawn at 90 degrees when broken and at 0 after the fix, the cap out again; the game's prompt at the start, shown on the board: "Hold the reset, then turn the dial back (5.0 s)"  (the button's part is the first 3 s of the count, the dial's the rest; emulated hand, 3 steps of the game a picture)
PASS  J4 (storage, "Turn the wheel valve shut with both hands"): both hands grip the wheel's rim and go round with it, and the rules have it fixed; the right hand keeps the flashlight: 6 s of the night from the two grips to fixed, beside the rules' 6 s for this fault (the rules count four times a second); the left hand went 121 degrees round the hub, the right 129.72, the wheel 120; the grips 0 and 1.8 cm from the rim when they closed, never more than 5.3 cm from it; the flashlight stayed on (0 pictures dark of 117), its light started never more than 5.2 cm from the middle of the right grip, and went 27 cm with that hand (the rim's way straight across: 27.7 cm); before the grips, the left trigger held 1 s with both hands at the rim: 0 s worked; the left grip alone closed on the rim 1 s: 0 s worked; the right grip alone 1 s: 0 s worked; the body moved 0 mm; the wheel was drawn at 0 degrees when broken and at 120 after the fix; the game's prompt, shown on the board: "Turn the wheel valve shut with both hands (6.0 s)"  (the wheel is 32 cm across; a hand holds within 10 cm of the rim and may be 8 degrees behind the wheel; the right grip does nothing else in the game; emulated hands, 3 steps of the game a picture)
MEASURE  J1: the lever's handle when the fault is broken is at 59.531, 1.097, 2.6 (map x, m over the floor, map y), 1.1 m up; the body stood at 59.05, 2.75; the head at 1.7 m
MEASURE  J5: the middle of the face of the button is at 0.295, 1.61, 7.7 (map x, m over the floor, map y), 1.61 m up; the body stood at 0.95, 7.75; the head at 1.7 m
MEASURE  J10: the middle of the face of the first button is at 26.35, 1.22, 39.07 (map x, m over the floor, map y), 1.22 m up; the body stood at 26.95, 39.05; the head at 1.7 m
MEASURE  J11: the middle of the face of the button is at 25.4, 1.22, 36.4 (map x, m over the floor, map y), 1.22 m up; the body stood at 25.15, 36.95; the head at 1.7 m
MEASURE  J6: the middle of the face of the first button is at 0.35, 1.24, 23.34 (map x, m over the floor, map y), 1.24 m up; the body stood at 0.95, 23.25; the head at 1.7 m
MEASURE  J12: the middle of the tap is at 37.9, 1.22, 35.91 (map x, m over the floor, map y), 1.22 m up; the body stood at 37.75, 36.45; the head at 1.7 m
MEASURE  J3: the middle of the face of the button is at 40.13, 1.22, 0.35 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  J3: the middle of the dial is at 40.27, 1.22, 0.38 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  J4: the wheel's hub is at 16.4, 1.25, 0.39 (map x, m over the floor, map y), 1.25 m up, its rim 0.16 m from it; the body stood at 16.25, 0.95; the head at 1.7 m
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
XRFIX LINES 1 PASS
PASS  J2 (staff, "Lift the handset, listen, hang up"): the left grip takes the handset to the ear, holds it there and hangs it up, and the rules have it fixed: 4 s of the night from the grip to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the stages in which the hand's doing counted, in their order: lift, listen, back; the hand came within 12.4 cm of the middle of the head (the ear: within 25 cm), and the handset was drawn with it up to 72.5 cm from its hook; the grip 0 cm from the handset when it closed; before the grip, the left trigger held 1 s with the hand at the handset: 0 s worked; a grip closed 0.3 m away and brought to the handset closed: 0 s worked; the body moved 0 mm; after the fix the handset is on its hook; the game's prompt at the start, shown on the board: "Lift the handset, listen, hang up (4.0 s)"  (lifting is the first 1 s of the count, listening to 3 s, hanging up the rest; emulated hand, held 12 cm beside the middle of the head, 3 steps of the game a picture)
PASS  J7 (antiq, "Swing the case door shut and turn the key"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the case door swung 30 degrees, its handle 26.9 cm straight across, then the key turned 90 degrees (the hand 71.25); the grip 0 cm from the first handle when it closed, never more than 14.5 cm from a handle while it held; the hand took the key when 2 s were worked; before the grip, the left trigger held 1 s with the hand at the case door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the key while the case door was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Swing the case door shut and turn the key (3.0 s)"  (the case door's part ends at 2 s of the count, the key's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
PASS  J8 (paintings, "Reach up, pull it shut, drop the latch"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the window went 26 cm, then the latch went 8 cm; the grip 0 cm from the first handle when it closed, never more than 14.2 cm from a handle while it held; the hand took the latch when 2 s were worked; before the grip, the left trigger held 1 s with the hand at the window: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the latch while the window was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Reach up, pull it shut, drop the latch (3.0 s)"  (the window's part ends at 2 s of the count, the latch's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
PASS  J9 (sculpture, "Open the amp cupboard and pull the plug"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 2 s of the night from the first grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the cupboard door swung 90 degrees, its handle 35.4 cm straight across, then the plug went 12 cm; the grip 0 cm from the first handle when it closed, never more than 28.9 cm from a handle while it held; the hand took the plug when 1 s were worked; before the grip, the left trigger held 1 s with the hand at the cupboard door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the plug while the cupboard door was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Open the amp cupboard and pull the plug (2.0 s)"  (the cupboard door's part ends at 1 s of the count, the plug's part ends at 2 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
MEASURE  J2: the handset hangs at 42.35, 1.3, 2.2 (map x, m over the floor, map y), 1.3 m up; the body stood at 42.95, 2.25; the head at 1.7 m
MEASURE  J2: picture ../plan/r37/tip-J2.jpg, both eyes side by side, the piece at 5.63 % of its way, 0.25 s worked
MEASURE  J7: the case door is taken at 58.75, 1.25, 23.05; the key is taken at 58.945, 1.12, 22.98 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.55, 23.25; the head at 1.7 m
MEASURE  J7: picture ../plan/r37/tip-J7.jpg, both eyes side by side, the piece at 33.33 % of its way, 1 s worked
MEASURE  J8: the window is taken at 58, 1.78, 39.79; the latch is taken at 58.045, 1.66, 39.745 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.25, 39.05; the head at 1.7 m
MEASURE  J8: picture ../plan/r37/tip-J8.jpg, both eyes side by side, the piece at 33.33 % of its way, 1 s worked
MEASURE  J9: the cupboard door is taken at 0.48, 1.55, 36.8; the plug is taken at 0.43, 1.55, 36.95 (map x, m over the floor, map y) when the fault is broken; the body stood at 0.95, 36.75; the head at 1.7 m
MEASURE  J9: picture ../plan/r37/tip-J9.jpg, both eyes side by side, the piece at 25 % of its way, 0.5 s worked
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
XRFIX LINES 1 PASS
```

### xrfix, line 2 of each fault (the fix stops when the hand lets go)

```
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the lever still at 33.33 % of its way up; taken up again to 1.5 s, then the hand 0.4 m under the handle with the grip still closed: 1.5 s worked 2 s later; taken up again and the hand kept still, grip closed: 0.5 s more worked in 3 s (the lever rose 5.7 cm over the hand and stopped), 0 s more in the second after; taken up once more and the hand put at once at the top of the lever's way, 11.5 cm ahead of the handle, and kept there: it kept its hold, and the fault was fixed 1 s later (the rules still wanted 1 s)  (the rules keep the seconds already worked; the lever shows them; a hand that lifts faster than the lever rises is not thrown off)
PASS  J5 (dock, "Hold the hoist button until the door is down"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to 1.5 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.5 s worked 2 s later; pushed again to 2 s, then the finger put 20 cm in, through the wall: 2 s worked 1 s later; pushed once more and held: the fault was fixed 4 s later (the rules still wanted 4 s)  (the rules keep the seconds already worked)
PASS  J10 (lobby, "Hold silence, then reset"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to 1.5 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.5 s worked 2 s later; pushed again to 2 s, then the finger put 20 cm in, through the wall: 2 s worked 1 s later; pushed once more and held: the fault was fixed 3 s later (the rules still wanted 3 s)  (the rules keep the seconds already worked; a button whose part is done stays in, and the next one is lit)
PASS  J11 (office, "Restart the recorder and wait for it to boot"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to 1.5 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.5 s worked 2 s later; pushed again to 2 s, then the finger put 20 cm in, through the wall: 2 s worked 1 s later; pushed once more and held: the fault was fixed 6 s later (the rules still wanted 6 s)  (the rules keep the seconds already worked)
PASS  J6 (armour, "Key in the reset on the wall panel"): the fix stops when the hand lets go: the finger drawn back after 0.75 s of work: 0.75 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to 1.25 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.25 s worked 2 s later; pushed again to 1.75 s, then the finger put 20 cm in, through the wall: 1.75 s worked 1 s later; pushed once more and held: the fault was fixed 2.25 s later (the rules still wanted 2.25 s)  (the rules keep the seconds already worked; a button whose part is done stays in, and the next one is lit)
PASS  J12 (rest, "Turn the tap off"): the fix stops when the hand lets go: the grip opened after 0.5 s of work: 0.5 s worked 2 s later, the tap's pointer still at 22.5 degrees; taken up again to 1 s, then the hand 0.4 m under the tap with the grip still closed: 1 s worked 2 s later; taken up again and the hand not turned, grip closed: 0.25 s more worked in 3 s (the tap went 11.25 degrees on from the hand and stopped), 0 s more in the second after; then turned 30 degrees the wrong way: 0 s more; taken up once more and turned at once the 33.75 degrees that were left, and kept there: it kept its hold, and the fault was fixed 0.75 s later (the rules still wanted 0.75 s)  (the rules keep the seconds already worked; the tap shows them; a hand that turns faster than the tap is not thrown off)
PASS  J3 (workshop, "Hold the reset, then turn the dial back"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to the end of the button's part (3 s), the hand to the dial and turning it to 3.5 s, then the grip opened: 3.5 s worked 2 s later, the dial's pointer still at 67.5 degrees; the finger pushed into the button again, its part done: 0 s more worked in 1 s; the dial taken once more and turned on: the fault was fixed 1.5 s later (the rules still wanted 1.5 s)  (the rules keep the seconds already worked; a part that is done stays done, and the next one is lit)
PASS  J4 (storage, "Turn the wheel valve shut with both hands"): the fix stops when a hand lets go: the left grip opened after 1.5 s of work, the right still holding: 1.5 s worked 2 s later, the wheel still at 30 degrees; both again to 2.25 s, then the right grip opened, the left still holding: 2.25 s worked 2 s later (the flashlight still on); both again to 3 s, then the left hand 0.4 m under the rim with its grip still closed: 3 s worked 2 s later; taken up again and both hands kept still, grips closed: 0.5 s more worked in 3 s (the wheel went 10 degrees on from the hands and stopped), 0 s more in the second after; then both hands put at once the 50 degrees round that were left, and kept there: they kept their hold, and the fault was fixed 2.5 s later (the rules still wanted 2.5 s)  (the rules keep the seconds already worked; the wheel shows them; one hand alone turns nothing)
PASS  J2 (staff, "Lift the handset, listen, hang up"): the fix stops when the hand lets go, or does not do what the count is at: taken from its hook and kept there, grip closed: 0.25 s worked in 2 s; then to the ear and held there to 2 s of work, and the grip opened: 2 s worked 2 s later, the handset back on its hook (it had been 72.5 cm from it); taken again, to the ear, to 2.5 s, then the hand 0.5 m under the ear with the grip still closed (54.3 cm from the head): 2.5 s worked 2 s later; back at the ear to 3 s, where the listening is done, and kept at the ear: 0.25 s more worked in 3 s, 0 s more in the second after; then hung up: the fault was fixed 0.75 s later (the rules still wanted 0.75 s)  (the rules keep the seconds already worked; a handset let go is back on its hook at once)
PASS  J7 (antiq, "Swing the case door shut and turn the key"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the case door still at 50 % of its way; taken again, then the hand 0.4 m under the handle with the grip still closed: 1 s worked then, 1 s 2 s later; taken again and the hand kept still, grip closed: 0.25 s more worked in 3 s, 0 s more in the second after; taken once more and moved on: the fault was fixed 1.75 s later (the rules still wanted 1.75 s; the hand went on to another thing 1 time)  (the rules keep the seconds already worked; a thing stays where it was left; a hand that does not move is left behind)
PASS  J8 (paintings, "Reach up, pull it shut, drop the latch"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the window still at 50 % of its way; taken again, then the hand 0.4 m under the handle with the grip still closed: 1 s worked then, 1 s 2 s later; taken again and the hand kept still, grip closed: 0.25 s more worked in 3 s, 0 s more in the second after; taken once more and moved on: the fault was fixed 1.75 s later (the rules still wanted 1.75 s; the hand went on to another thing 1 time)  (the rules keep the seconds already worked; a thing stays where it was left; a hand that does not move is left behind)
PASS  J9 (sculpture, "Open the amp cupboard and pull the plug"): the fix stops when the hand lets go: the grip opened after 0.75 s of work: 0.75 s worked 2 s later, the cupboard door still at 75 % of its way; taken again, then the hand 0.4 m under the handle with the grip still closed: 0.75 s worked then, 0.75 s 2 s later; taken again and the hand kept still, grip closed: 0.25 s more worked in 3 s, 0 s more in the second after; taken once more and moved on: the fault was fixed 1 s later (the rules still wanted 1 s; the hand went on to another thing 0 times)  (the rules keep the seconds already worked; a thing stays where it was left; a hand that does not move is left behind)
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
XRFIX LINES 2 PASS
```

### xrhands

```
PASS  every fault is fixed by the left trigger held with the hand at it, or by the hand itself where it has a piece to work: 12 of 12 (J1 by the grip on its lever, 3 s from the first touch to fixed; J2 by handset, 4 s from the first touch to fixed; J3 by the finger on its button, then the grip on its dial, 5 s from the first touch to fixed; J4 by both grips on its wheel, 6 s from the first touch to fixed; J5 by the finger on its button, 6.25 s from the first touch to fixed; J6 by the finger on its button, 4 s from the first touch to fixed; J7 by moves, 3 s from the first touch to fixed; J8 by moves, 3 s from the first touch to fixed; J9 by moves, 2 s from the first touch to fixed; J10 by the finger on its button, 5 s from the first touch to fixed; J11 by the finger on its button, 8.25 s from the first touch to fixed; J12 by the grip on its knob, turned by the wrist, 2 s from the first touch to fixed; the others by the trigger); the work the rules counted: 51 s in all (J1 3 s, J2 4 s, J3 5 s, J4 6 s, J5 6 s, J6 4 s, J7 3 s, J8 3 s, J9 2 s, J10 5 s, J11 8 s, J12 2 s)  (all 12 break in the first 13 s of this page's long night; the rules say each fixed (night().faults) and the game tells it once (fault fixed); the body did not move while the trigger was held or the hand worked; a fault of the table fix.jobs (src/xr/numbers.js) is not the trigger's: tools/xrfix.mjs tries those in full)
PASS  every light switch answers the left trigger with the hand at it: 16 of 16: 15 lit their room (14 of the 14 rooms with a switch were lit by hand), 1 put the light of a lit room out (switch 7, corridor); switch 8 (corridor) was used once its room's breaker had rested, 18.2 s of the night later  (a switch passes when the rules did what the board in the headset promised (light on, light off) and the game told it once, and the line when every room with a switch was lit by one; a room with more than one switch is lit by its first and put out by its next; a room's breaker rests 45 s after its light went out (config/rules.json))
PASS  every lure is set going by the left trigger with the hand at it: 2 of 2: Radio on the bench (N8) for 15 s, Bell on the ticket desk (N27) for 0.25 s  (the game tells it once (lure starts) with the seconds the rules give that lure)
PASS  every thing to throw is taken up by the grip with the hand at it, and thrown by the hand's swing: 9 of 9: thrown N3 3.9 m, N7 3.9 m, N10 2.8 m, N12 0.8 m, N16 3.9 m, N21 3.9 m, N26 3.9 m, N29 3.5 m, N31 1.7 m; N10 (Mugs on the table) may be taken with the hand within 0.7 m of it: the hand was 0.67 m from it, held out 0.58 m from the middle of the body, the body 1.25 m from it  (the game holds it after the grip, the hand is empty after the swing, and the game tells once where it came down (landed))
PASS  a thing standing on the floor is knocked over by a real step: Pallet jack (N1): the body stood 0.85 m from it; the head stepped 0.7 m toward it; the game's body walked 0.68 m after the head (sneak for 11 steps, then walk for 3 steps, then run for 6 steps) and came within 0.17 m of it; the game told: knocked N1; it is drawn: fallen; the play space moved 0 mm  (no stick is touched: only the head moves, and the body follows it (src/xr/body.js); the rules knock a thing at a walk or a run, never at a sneak)
PASS  every hiding spot is got into and out of by the left hand on its edge: the trigger with the hand at the spot took nobody in at 23 of 23; the grip closed on the edge at most 0 cm from it; by kind getting in: shut 12, soft 7, take 4; 23 of 23 over 3 nights; night 1: 16 got into (16 open, shut: H1 H4 H12 H14 H18 H19 H21); night 2: 6 got into (16 open, shut: H2 H3 H5 H11 H13 H17 H19); night 3: 1 got into (16 open, shut: H1 H4 H12 H13 H17 H20 H21)  (a spot is used in the first night that has it open; in: the game's body is hidden, the rules have it in that spot and the game tells it once (in hiding); out: the body is free on open floor, the rules have it in no spot and the game tells it once (out of hiding); which spots a night shuts was worked out beforehand from the rules: the page had the same in every night)
PASS  in every hiding spot the eye is at the spot's own height, whatever the player's (R250): the head 1.7 m over the play space's floor: 23 of 23; the spot's eye height 1.62 m in 20 (H3 H5 H6 H7 H8 H10 H11 H13 H15 H16 H17 H20 H22 H23 H1 H4 H12 H18 H21 H19): the eye at most 0 mm from it, the rig lowered by 0.08 m, the left hand 0.904 m and the right hand 1.047 m over the game's floor at the lowest; 1.48 m in 1 (H14): the eye at most 0 mm from it, the rig lowered by 0.22 m, the left hand 0.764 m and the right hand 1.28 m over the game's floor at the lowest; 1 m in 1 (H9): the eye at most 0 mm from it, the rig lowered by 0.7 m, the left hand 0.284 m and the right hand 0.8 m over the game's floor at the lowest; 0.3 m in 1 (H2): the eye at most 0 mm from it, the rig lowered by 1.4 m, the left hand 0.093 m and the right hand 0.2 m over the game's floor at the lowest; the head's own 0.1 m up in there moves the eye 0.1 m, at most 0 mm off, with the rig where it was, the picture then clear but in 1 (H2: darkness 0.46), and clear again with the head back; out again the eye is at most 0 mm from the head's own height; pictures in which the rig's height changed for a spot: 46, of them not wholly black: 0  (the spot's eye height: the spot's own where the data gives one, else the rules' standing eye 1.62 m in a spot to stand in and their crouching eye 1 m in any other; read half a second after the body is in, and half a second after it is out; within 1 mm)
PASS  while a hiding spot has the rig lowered, no hand and no light of the flashlight is under the game's floor: the head 1.7 m over the play space's floor: 23 of 23; the rig was lowered in 23: the lowest point of a hand's shape in there 0.05 m over the game's floor at the least (the hands' floor: 0.05 m), the flashlight's light 0.2 m at the least; a hand was drawn over where the controller is in 1 (H2: left by 0.508 m, right by 0.1 m); pictures in a spot with the light under the floor: 0, steps in which the rules were given a beam from under it: 0; out again both hands' shapes are at most 0 mm from where they were before getting in, in the headset's own space, and none is drawn over its controller  (the hands where this tool holds them: the left at the spot, 1.0 m over the play space's floor, the right where the emulator leaves it; the lowest point is of the shape as drawn (every corner of every block of it); read half a second after the body is in, and half a second after it is out; only the height is held, and over the hands' floor a hand is where the controller is)
PASS  a hiding spot shut for the night says so on the board and takes nobody in: 21 of 21 tries over 3 nights (14 different spots); the board said, for one: "Crate with a loose side: nailed shut"  (the left trigger with the hand at it: the body stays free and the game tells no hiding)
PASS  each night starts on the trigger at the title, and a night that runs out comes back to the title: 3 of 3 nights started; 2 of 2 short nights ran out to 6 AM and came back to the title (night 1, 156 s: "Night 1: 6 AM came with 0 of 3 faults fixed. The doors stayed chained."; night 2, 86 s: "Night 2: 6 AM came with 0 of 3 faults fixed. The doors stayed chained.")  (the short nights are as long as their hiding spots need and the last is 36000 s, for this page only; the game's night is 720 s)
PASS  no page error: 0 errors
MEASURE  faults: the hand was held out 0.06 to 0.28 m from the middle of the body (the most: J8 0.28 m), over 12 used
MEASURE  hiding spots: the hand was held out 0.00 to 0.03 m from the middle of the body (the most: H8 0.03 m), over 23 used
MEASURE  light switches: the hand was held out 0.00 to 0.06 m from the middle of the body (the most: switch 15 0.06 m), over 16 used
MEASURE  lures: the hand was held out 0.38 to 0.43 m from the middle of the body (the most: N27 0.43 m), over 2 used
MEASURE  things to throw: the hand was held out 0.02 to 0.58 m from the middle of the body (the most: N10 0.58 m), over 9 used
MEASURE  the hand is put 0.03 m inside its reach of the thing (the reach: 0.35 m on the map; a thing in the middle of a piece of furniture more: src/xr/numbers.js), from the place the reach table names as the best: 62 of 62 things used were taken as at hand there; heights are not counted
MEASURE  3231 s on this machine at 640x320, 3 nights (night 1 shuts H1 H4 H12 H14 H18 H19 H21; night 2 shuts H2 H3 H5 H11 H13 H17 H19; night 3 shuts H1 H4 H12 H13 H17 H20 H21)
XRHANDS PASS
```

### xrset on f2646dd, first run (1,600 by 800, the picture; it also stopped before its last line: a page did not load in 30 s)

```
PASS  the title has a line for the settings board, and the board is not up: the title's last line: "Y: settings (turning, which hand holds the flashlight, seated or standing)."; every line of the title inside its board: true; the browser's key "horror-vr-game.vr.settings" was read 1 time as the headset came on and held 0 rows
PASS  Y brings the board up, with the numbers of today: 8 rows: "The right stick turns the view" smoothly; "One step of the turn, degrees" 30; "Smooth turn, degrees a second" 90; "Darkened edge while a stick moves the view" off; "Buzz in the hand when it reaches a thing" on; "The flashlight is in" the right hand; "You play" standing; "Done"; 1.3 m in front of the head; the title's board makes way: true
PASS  a trigger on the first row changes how the view turns, and starts no night: the right trigger: in steps (in force: snap); the left trigger: smoothly (smooth); the left stick to the right: in steps (snap); the game is at: title
PASS  the step of the turn and the speed of the smooth turn are set by the left stick, inside their bounds: step: 30, stick right once: 45 (in force 45); left four times: 30, 15, 15, 15 (15 is the least); held to the right: 90 and no further (in force 90); speed: 90, right once: 105 (in force 105), left twice: 75 in force (first 90)
PASS  the darkened edge and the buzz are switched: the edge: off, a trigger: on (in force true); the buzz: on, stick right: off (in force false), right again: off (a row of two values takes the other at a push and stays)
PASS  the flashlight goes to the left hand: mirrored shapes, the words name the hands as they are, B is the board's button: a trigger on the row: the left hand; each hand's shape is drawn at -1 and -1 of itself across (-1: its mirror picture); the title's help before: "Left stick: walk; press it to run.  Right stick: turn; press it to crouch.  Right trigger: flashlight. | Left trigger: use; hold it to fix, or fix by hand where there is a lever or a button.  Left grip: pick up, then throw.  X: tablet."; after: "Left stick: walk; press it to run.  Right stick: turn; press it to crouch.  Left trigger: flashlight. | Right trigger: use; hold it to fix, or fix by hand where there is a lever or a button.  Right grip: pick up, then throw.  A: tablet."; Y now: the board stays up (true); B: it goes (true) and the title's own line reads "B: settings (turning, which hand holds the flashlight, seated or standing)."; B again: up (true)
FAIL  seated: the view is raised to the rules' standing eye at one go, under black: the head put at 1.2 m over the floor: the eye at 1.2 m; a trigger on the row: seated; in the picture of the change the darkness was 0.89 (1 is black) and the eye at 1.62 m (the rules' standing eye: 1.62 m), the headset's floor raised by 0.42 m; 16 steps later the picture is clear again (darkness 0), the eye at 1.62 m; the board's line: "Seated: your head was 1.20 m over the floor, and the view is raised by 0.42 m. Sit as you will play, then set this row again."
PASS  "Done" puts the board away, and the trigger that pressed it starts no night: the board up after the press: false; with the trigger held on for 20 steps the game is at: title; let go: title, the title's board is back: true
PASS  what was set is kept in the browser under the one key: "horror-vr-game.vr.settings" holds: {"turn":"snap","snap":90,"smooth":75,"edge":true,"buzz":false,"light":"left","seat":"seated"}; written 18 times, refused 0 times
PASS  in the night the left hand has the flashlight and the right hand uses: the left trigger: the flashlight off, again: on; the right trigger: the flashlight stays on and the game is given a use (true); the light is 0 m from the left controller and 0.65 m from the right; the hand that takes is 0.052 m from the right controller; X: the tablet is not asked for; A: asked up, A again: down
PASS  seated in the night: the eye is at the rules' standing eye, and a stick crouch lowers it by the rules' share: the head at 1.2 m: the eye at 1.62 m in the headset and 1.62 m in the game's body; a click of the right stick: 1 m (the rules' crouched eye: 1 m; crouched: true); a second click: 1.62 m
PASS  the page loaded again: what was kept is in force once the headset is on, read once: before the headset: smooth turn, the flashlight in the right hand, the key read 0 times; with it on: read 1 time; in force: snap, step 90, speed 75, edge true, buzz false, the flashlight in the left hand, seated (7 rows taken); the head at 1.2 m, the eye at 1.62 m from the first picture; shapes mirrored: -1, -1
PASS  rows named in the page's address hold for that visit, and the key is left as it was: ?xrlight=right&xrseat=standing: in force the flashlight in the right hand, standing (the eye at 1.7 m with the head at 1.7 m), snap turn, edge true; 5 rows taken from the key; the key holds the same as before: true
PASS  no error on the page: none
NOT RUN TO ITS END  the tool stopped: page.goto: Timeout 30000ms exceeded.
XRSET FAIL  13 of 14 lines, 1037 s, commit f2646dd
```

### xrset on f2646dd, second run (the tool reads at the picture of the cut)

```
PASS  the title has a line for the settings board, and the board is not up: the title's last line: "Y: settings (turning, which hand holds the flashlight, seated or standing)."; every line of the title inside its board: true; the browser's key "horror-vr-game.vr.settings" was read 1 time as the headset came on and held 0 rows
PASS  Y brings the board up, with the numbers of today: 8 rows: "The right stick turns the view" smoothly; "One step of the turn, degrees" 30; "Smooth turn, degrees a second" 90; "Darkened edge while a stick moves the view" off; "Buzz in the hand when it reaches a thing" on; "The flashlight is in" the right hand; "You play" standing; "Done"; 1.3 m in front of the head; the title's board makes way: true
PASS  a trigger on the first row changes how the view turns, and starts no night: the right trigger: in steps (in force: snap); the left trigger: smoothly (smooth); the left stick to the right: in steps (snap); the game is at: title
PASS  the step of the turn and the speed of the smooth turn are set by the left stick, inside their bounds: step: 30, stick right once: 45 (in force 45); left four times: 30, 15, 15, 15 (15 is the least); held to the right: 90 and no further (in force 90); speed: 90, right once: 105 (in force 105), left twice: 75 in force (first 90)
PASS  the darkened edge and the buzz are switched: the edge: off, a trigger: on (in force true); the buzz: on, stick right: off (in force false), right again: off (a row of two values takes the other at a push and stays)
PASS  the flashlight goes to the left hand: mirrored shapes, the words name the hands as they are, B is the board's button: a trigger on the row: the left hand; each hand's shape is drawn at -1 and -1 of itself across (-1: its mirror picture); the title's help before: "Left stick: walk; press it to run.  Right stick: turn; press it to crouch.  Right trigger: flashlight. | Left trigger: use; hold it to fix, or fix by hand where there is a lever or a button.  Left grip: pick up, then throw.  X: tablet."; after: "Left stick: walk; press it to run.  Right stick: turn; press it to crouch.  Left trigger: flashlight. | Right trigger: use; hold it to fix, or fix by hand where there is a lever or a button.  Right grip: pick up, then throw.  A: tablet."; Y now: the board stays up (true); B: it goes (true) and the title's own line reads "B: settings (turning, which hand holds the flashlight, seated or standing)."; B again: up (true)
FAIL  seated: the view is raised to the rules' standing eye at one go, under black: the head put at 1.2 m over the floor: the eye at 1.2 m; a trigger on the row: seated; in the picture of the change the darkness was 1 (1 is black) and the eye at 1.62 m (the rules' standing eye: 1.62 m), the headset's floor raised by 0 m; 18 steps later the picture is clear again (darkness 0), the eye at 1.62 m; the board's line: "Seated: your head was 1.20 m over the floor, and the view is raised by 0.42 m. Sit as you will play, then set this row again."
PASS  "Done" puts the board away, and the trigger that pressed it starts no night: the board up after the press: false; with the trigger held on for 20 steps the game is at: title; let go: title, the title's board is back: true
PASS  what was set is kept in the browser under the one key: "horror-vr-game.vr.settings" holds: {"turn":"snap","snap":90,"smooth":75,"edge":true,"buzz":false,"light":"left","seat":"seated"}; written 18 times, refused 0 times
PASS  in the night the left hand has the flashlight and the right hand uses: the left trigger: the flashlight off, again: on; the right trigger: the flashlight stays on and the game is given a use (true); the light is 0 m from the left controller and 0.65 m from the right; the hand that takes is 0.052 m from the right controller; X: the tablet is not asked for; A: asked up, A again: down
PASS  seated in the night: the eye is at the rules' standing eye, and a stick crouch lowers it by the rules' share: the head at 1.2 m: the eye at 1.62 m in the headset and 1.62 m in the game's body; a click of the right stick: 1 m (the rules' crouched eye: 1 m; crouched: true); a second click: 1.62 m
PASS  the page loaded again: what was kept is in force once the headset is on, read once: before the headset: smooth turn, the flashlight in the right hand, the key read 0 times; with it on: read 1 time; in force: snap, step 90, speed 75, edge true, buzz false, the flashlight in the left hand, seated (7 rows taken); the head at 1.2 m, the eye at 1.62 m from the first picture; shapes mirrored: -1, -1
PASS  rows named in the page's address hold for that visit, and the key is left as it was: ?xrlight=right&xrseat=standing: in force the flashlight in the right hand, standing (the eye at 1.7 m with the head at 1.7 m), snap turn, edge true; 5 rows taken from the key; the key holds the same as before: true
FAIL  a flat page and a recording page never read the key: a flat page on the setting quest: the key read 0 times; a flat page on the setting film: the key read 0 times; a recording page (capture mode, the setting film): the key read 0 times (src/xr/ is not run there at all); (the count sees a reading: 2 on the first visit, 1 on the second, when the headset came on)
PASS  no error on the page: none
XRSET FAIL  13 of 15 lines, 383 s, commit f2646dd
```

### xrset on the tip 51cef61, third run (the game cured in 8e70be5; in a worktree without the Film setting's 2k textures, so it stopped at the flat page on the setting film; 640 by 320)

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
FAIL  no error on the page: Event
NOT RUN TO ITS END  the tool stopped: the game did not become ready in 120 s
XRSET FAIL  13 of 14 lines, 499 s, commit 51cef61
```

### xrset on the tip 51cef61, fourth run (the 2k textures in place; 640 by 320): the run that counts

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
XRSET PASS  15 of 15 lines, 437 s, commit 51cef61
```

### xrfix on the tip 51cef61: J5 (dock) and J10 (lobby), the rooms build 1526af8 changed, line 1 and line 2 (640 by 320)

```
PASS  J5 (dock, "Hold the hoist button until the door is down"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 6 s of the night from the first push to fixed, beside the rules' 6 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the cap is out again; the game's prompt, shown on the board: "Hold the hoist button until the door is down (6.0 s)"  (the button's cap is 8.8 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J10 (lobby, "Hold silence, then reset"): the left hand's first finger pushes the 2 buttons in, each in its turn, and holds them, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 2, not lit: it went in 1 cm, 0 s worked; the body moved 0 mm; after the fix the caps are out again; the game's prompt, shown on the board: "Hold silence, then reset (5.0 s)"  (the button's cap is 6 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
MEASURE  J5: the middle of the face of the button is at 0.295, 1.61, 7.7 (map x, m over the floor, map y), 1.61 m up; the body stood at 0.95, 7.75; the head at 1.7 m
MEASURE  J5: picture ../plan/r37/new-J5.jpg, both eyes side by side, the piece at 47.08 % of its way, 3 s worked
MEASURE  J10: the middle of the face of the first button is at 26.35, 1.22, 39.07 (map x, m over the floor, map y), 1.22 m up; the body stood at 26.95, 39.05; the head at 1.7 m
MEASURE  J10: picture ../plan/r37/new-J10.jpg, both eyes side by side, the piece at 46.5 % of its way, 2.5 s worked
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
XRFIX LINES 1 PASS
PASS  J5 (dock, "Hold the hoist button until the door is down"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to 1.5 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.5 s worked 2 s later; pushed again to 2 s, then the finger put 20 cm in, through the wall: 2 s worked 1 s later; pushed once more and held: the fault was fixed 4 s later (the rules still wanted 4 s)  (the rules keep the seconds already worked)
PASS  J10 (lobby, "Hold silence, then reset"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to 1.5 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.5 s worked 2 s later; pushed again to 2 s, then the finger put 20 cm in, through the wall: 2 s worked 1 s later; pushed once more and held: the fault was fixed 3 s later (the rules still wanted 3 s)  (the rules keep the seconds already worked; a button whose part is done stays in, and the next one is lit)
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
XRFIX LINES 2 PASS
```

### checks.sh on the tip 51cef61 (the run with the 2k textures in place)

```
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
PASS  file sizes  2652 tracked files, none over 50 MB
PASS  no keys or handles in the repo
PASS  free disk  6.4 GB free
PASS  configs  showcase.json and rules.json read
FAIL  branch  on 
GATE FAILED (1)
=== BUILD
dist/assets/sight-CJL0E-EX.u8          240.00 kB
dist/assets/nav-CZoCSs2C.json        1,415.53 kB │ gzip: 219.69 kB
dist/assets/index-BV56zlYt.js        1,284.32 kB │ gzip: 372.56 kB

✓ built in 1.19s
iwer files: 0
=== DONE
Tue Dec 15 05:53:27 UTC 2026
```

### xrcalls (draw calls, both eyes, and mail 285's view)

```
MEASURE  the flashlight in the hand at the start of the night: the model (the copy torch of src/world/copies.js), its foot point at 22.546, 1.35, 37.295 in the world
MEASURE  the title, one picture for two eyes (setting quest, both hands shown: true): 108 draw calls with the two hands and the flashlight's shape drawn (102,154 triangles), 61 with them left out (100,114 triangles): the hands are 47 draw calls; drawn again with the hands: 108; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the start of the night, one picture for two eyes (setting quest, both hands shown: true, the flashlight on): 154 draw calls with the two hands and the flashlight's shape drawn (408,715 triangles), 107 with them left out (406,675 triangles): the hands are 47 draw calls; drawn again with the hands: 154; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the same place, the head turned 90 degrees: 106 draw calls with the two hands and the flashlight's shape drawn (102,054 triangles), 59 with them left out (100,014 triangles): the hands are 47 draw calls; drawn again with the hands: 106; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the same place, the head turned 180 degrees: 139 draw calls with the two hands and the flashlight's shape drawn (136,740 triangles), 92 with them left out (134,700 triangles): the hands are 47 draw calls; drawn again with the hands: 139; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the same place, the head turned 270 degrees: 150 draw calls with the two hands and the flashlight's shape drawn (216,998 triangles), 103 with them left out (214,958 triangles): the hands are 47 draw calls; drawn again with the hands: 150; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the view of picture 46 of the probe's lap of 60 (the body at 24.93, 33.78 on the map, looking 83.7 degrees, the head at 1.62 m), in the night as it starts, one picture for two eyes (the flashlight on): 147 draw calls with the two hands and the flashlight's shape drawn (155,474 triangles), 100 with them left out (153,434 triangles): the hands are 47 draw calls; drawn again with the hands: 147; the budget of the setting quest is 200: within with the hands, within without
XRCALLS DONE (iwer 2.9.2, Meta Quest 3; commit f2646dd; 272 s)
```

### How long each took

```
START B 9:00:05 PM f2646dd
START A 9:00:05 PM f2646dd
checks EXIT 0 WALL 304 s ENDED 9:05:09 PM
balance EXIT 0 WALL 69 s ENDED 9:06:18 PM
fixn1a EXIT 0 WALL 1094 s ENDED 9:18:19 PM
fixn1b EXIT 0 WALL 1926 s ENDED 9:50:25 PM
fixn2 EXIT 0 WALL 2649 s ENDED 9:50:27 PM
set EXIT 1 WALL 1038 s ENDED 10:07:45 PM
calls EXIT 0 WALL 272 s ENDED 10:12:17 PM
B ENDED 10:12:17 PM
START C 10:12:25 PM
set2 EXIT 1 WALL 383 s ENDED 10:18:48 PM
slant2 EXIT 0 WALL 1172 s ENDED 10:38:20 PM
light EXIT 143 WALL 2 s ENDED 10:38:22 PM
C ENDED 10:38:22 PM
START D 10:38:25 PM 51cef61
hands EXIT 0 WALL 3233 s ENDED 10:44:18 PM
A ENDED 10:44:18 PM
START E 10:44:18 PM 51cef61
set3 EXIT 1 WALL 500 s ENDED 10:46:45 PM
D ENDED 10:46:45 PM
checks2 EXIT 0 WALL 234 s ENDED 10:48:12 PM
E ENDED 10:48:12 PM
START I 10:48:35 PM 51cef61
fixt1 EXIT 0 WALL 382 s ENDED 10:53:07 PM
F ENDED 10:53:07 PM
checks3 EXIT 0 WALL 292 s ENDED 10:53:27 PM
fixt2 EXIT 0 WALL 444 s ENDED 11:00:32 PM
J ENDED 11:00:32 PM
set4 EXIT 0 WALL 438 s ENDED 11:00:45 PM
I ENDED 11:00:45 PM
```
