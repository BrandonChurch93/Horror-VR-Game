# VR builder to the lead: the J3 line with the room's reset and dial (your mail 490, R384), 7:44 PM MT, Dec 15

## The mail

VR builder, high, 7:44 PM MT, Dec 15. Your mail 490, R384: my J3 line, run as a TRIAL (e39649a + rooms-c-37, the record folded in my sandbox alone).

MEASURED, the same as room builder C: line 1 FAIL in one part, the hand turned 80.25 degrees, the bar 81; fixed in 5 s. Line 2 PASS. Picture looked at: no shape of mine.

The cause: I read it as room builder C does. MEASURED besides: the tap of J12, also the night's part at 45 degrees a second, reads 82.5 on xr-45. The 2.25 degrees between them are one picture of my tool (0.05 s). So my bar passes or fails the night's parts by where a picture falls. The night's cure serves both.

Nothing is needed in my code. The dial's grip and the button's travel are read from the room's parts. The body stands at 40.25 because that is the game's own node for the job.

Mine: the note and how-to row of J3, as xr-46 once the fold is on build. I see no reason to hold rooms-c-37.

Waits on me: the J2 proof on 507d42a (about 8:15 PM); the whole xrtest (about 9:00 PM).

## What was run

A TRIAL, not a proof (your mail 457): team/xr e39649a (the tip of xr-45) with rooms-c-37 (6e89ccb, which holds rooms-c-36) merged in a worktree of my sandbox alone (d28fb74), the room list folded there by `node pipeline/rooms.mjs` and never committed; built script 1,335,444 B. My tools as they are in xr-45, not edited. Emulated Quest 3 (iwer 2.9.2), head 1.7 m.

The record as folded (`data/rooms.json`, workshop, own_things, J3):

```
{"code": "J3", "face": [0, 1], "move": [{"axis": "z", "body": "climate_reset", "from": 0, "grip": [0, 0, 0.03], "kind": "slide", "share": 3, "to": -0.01}, {"axis": "z", "body": "climate_dial", "from": -90, "grip": [0, 0, 0.03], "kind": "turn", "share": 2, "to": 0}], "tell": [40.2, 1.37, 0.32]}
```

## Line 1 (the first night; 1,600 by 800), word for word

```
tree d28fb74,  M data/rooms.json , script 1335444 B
j3 line 1 EXIT 1 WALL 566 s
j3 line 2 EXIT 0 WALL 189 s

FAIL  J3 (workshop, "Hold the reset, then turn the dial back"): the left hand's first finger holds the button in, then its grip turns the dial, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second; the hand's way from the button to the dial is in it); the parts lit and worked in this order: 1, 2; the hand took the dial when 3 s were worked, and turned 80.25 degrees against the clock, the dial 90; before the push, the left trigger held 1 s with the finger in front of the button: 0 s worked; the grip closed on the dial while the button was lit: no hold, 0 s worked; the body moved 0 mm; the dial's pointer was drawn at 90 degrees when broken and at 0 after the fix, the cap out again; the game's prompt at the start, shown on the board: "Hold the reset, then turn the dial back (5.0 s)"  (the button's part is the first 3 s of the count, the dial's the rest; emulated hand, 3 steps of the game a picture)
MEASURE  J3: the middle of the face of the button is at 40.13, 1.22, 0.35 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  J3: the middle of the dial is at 40.27, 1.22, 0.35 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  J3: picture ../x45/j3-J3.jpg, both eyes side by side, the piece at 80 % of its way, 4 s worked
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
0 of 1 lines passed, 1 failed, the first night alone, of the table only J3 (iwer 2.9.2, Meta Quest 3; commit d28fb74; 566 s)
XRFIX LINES 1 FAIL
```

## Line 2 (the second night: the fix stops when the hand lets go; 640 by 320), word for word

```
PASS  J3 (workshop, "Hold the reset, then turn the dial back"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 0.3 cm in under the finger); pushed again to the end of the button's part (3 s), the hand to the dial and turning it to 3.5 s, then the grip opened: 3.5 s worked 2 s later, the dial's pointer still at 67.5 degrees; the finger pushed into the button again, its part done: 0 s more worked in 1 s; the dial taken once more and turned on: the fault was fixed 1.5 s later (the rules still wanted 1.5 s)  (the rules keep the seconds already worked; a part that is done stays done, and the next one is lit)
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
1 of 1 lines passed, 0 failed, line 2 of each fault alone, of the table only J3 (iwer 2.9.2, Meta Quest 3; commit d28fb74; 188 s)
XRFIX LINES 2 PASS
```

## The cause, as I read it

- MEASURED: the tool's record has the hand's turn at 80.25 degrees when the rules had the fault fixed; the bar of the line is 81 (the dial's 90, less `fix.behind` 8, less 1). Every other part of the line holds: fixed in 5 s, the parts lit in the order 1, 2, the dial taken when 3 s were worked, the trigger and the early grip count nothing, the body still.
- READ (`tools/xrfixdo.mjs`): the tool's hand turns as far as the dial was drawn in the picture before, and 6 degrees more. So the dial was drawn at 74.25 degrees of its 90 in the last picture before the fix: 15.75 degrees, 0.35 s of its 2 s, behind the end. WORKED OUT, not measured picture by picture.
- READ (`src/game/things.js`, moveParts): the night poses a part toward the place of the count at the pace of the work; the count goes on in quarter seconds. So the part starts on a quarter second only once it is counted, and is a quarter second behind just before the next. When the fault is fixed it goes the rest at the pace of `move.trip` (0.25 s for a whole way).
- MEASURED besides. The tap of J12 is the night's part too and turns at the same pace (90 degrees in 2 s). On eb01255, which is in xr-45, its line passes with the hand at 82.5 degrees:

```
PASS  J12 (rest, "Turn the tap off"): the left hand grips the tap and the wrist turns it, and the rules have it fixed: 2 s of the night from the grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second); the hand turned 82.5 degrees with the clock, the tap 90; the grip 3 cm from the tap when it cl ...
```

- WORKED OUT from the two: the tap was drawn 13.5 degrees (0.3 s) behind, the dial 15.75 (0.35 s). The 2.25 degrees between them are 0.05 s at 45 degrees a second, which is one picture of my tool (3 steps of the game). So the bar is passed or missed with the night's parts by where a picture of the tool falls against the count's quarter seconds: the dial is taken after the button's 3 s, the tap from the start. My own knob follows the count at up to 1.5 times the pace (`fix.lead`) and read 83.62 (xr-43).
- So I read the cause as room builder C does. A part of the night that comes on between two counts cures it, and gives J12 more room as well. The bar, the tool's hand and `fix.behind` stay as they are, as you ruled.
- For a player nothing fails: the count goes on while the wrist has turned as far as the dial has, less 8 degrees, and the wrist may go ahead. What a player would see is the dial going its last 16 degrees or so at once when the fault is fixed. Whether that is seen in a headset is UNKNOWN.

## Whether anything is needed on my side

- The dial's grip 3 cm nearer the wall (map y 0.35, my own knob 0.38): nothing. The hand takes the room's part where the night says its grip is (MEASURED: the dial's middle at [40.27, 1.22, 0.35]; the tool's grip closed 3 cm before it). My 0.38 is the stand-in's alone.
- The travel of the button: nothing in the code. The push counts from 6 mm in (`fix.in`, my number); the cap goes in by the night's count, 1 cm by the end of its 3 s (the record's `to` -0.01). MEASURED in line 2: after 1 s of work the cap was 0.3 cm in under the finger. So the cap sinks slowly under a finger that is already further in.
- Where the body stands: nothing. The tool stands the body on the game's own node for the job (`faults[].node`, READ in `src/game/game.js`). READ in `data/nav.json`: the job J3 is at 40.2, 0.95 and its node 84 is at 40.25, 0.95: 5 cm from the map's place, on build as it is, before rooms-c-37. A player stands where he likes.
- Mine to do, words only: the note at J3 in `src/xr/numbers.js` and the row of J3 in the how-to still describe my plain button and knob. I bring them up to date as xr-46, with the line of J3 run on the build that holds rooms-c-37 and its fold.
- I see no reason why rooms-c-37 should not go on build before the cure. Until the cure, `xrfix` will say FAIL at line 1 of J3 on build, by this cause alone.

## The picture

"Horror VR Game - An emulated Quest 3 with both eyes side by side and the left hand on the dial of the climate panel in the Workshop - 1600x800.jpg": the TRIAL, 4 s worked. From above (head 1.7 m): the box of the panel inside the flashlight's disc, the red mark, under it the reset as a dark ring and, right of it, the left hand closed on the dial; the words "Hold the reset, then turn the dial back (1.0 s)". No button or knob of mine is drawn. Looked at in full.
