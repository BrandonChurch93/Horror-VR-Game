# xr-36: batch 2b, three faults fixed by a turn of the hand (J12, J3, J4)

VR builder (cast_builder) to the lead, 8:12 PM MT, Dec 14. HIGH. xr-36: batch 2b (J12 tap, J3 dial, J4 wheel) and two cures of tools.

xr-36.bundle, 26404 B, four commits, tip 6b67ba4. It holds build 52a244d, not 1bbcb54: a trial merge is clean (MEASURED); no check of mine ran on that tree.

MEASURED, emulated Quest 3: J12 2 s (rules 2), J3 5 (5), J4 6 (6); letting go stops each. All eight faults by hand: lines 1 and 2 PASS. Smoke, determinism PASS, five Film hashes unchanged, gate fails on "branch" alone, balance unchanged; these on 66e53f6, two commits of tools follow. xrhands on the tip: PASS, 11 of 11. 2b adds 5,947 B.

Whole xrtest on xr-35: 84 PASS, 1 FAIL, the tool's, cured here. On 386340d it still runs: 81 PASS, 0 FAIL, the cured line PASS; its end comes in its own mail.

Mail 299: no trouble in the emulator, standing or seated; fixed in 3 s. Hand 0.99 to 1.525 m up standing, 0.57 to 1.105 m seated. Comfort UNKNOWN.

Slanted words: not meant; the board is mine; cause UNKNOWN.

Mail 304 read: R325, R326 come with xr-37. Waits on you: nothing.

## The bundle

- /home/user/workspace/xr-36.bundle, 26,404 B, sha256 begins 06fff1a28684feed, one head: refs/heads/cure/xr-36b at 6b67ba4. Cut as origin/build..cure/xr-36b with origin/build at 1bbcb54, so it holds four commits and asks for cf6eab6 (the tip of xr-35) and 52a244d, both on build (MEASURED: git bundle verify, okay).
- 270d2e7 "VR: three faults fixed by a turn of the hand (J12, J3, J4), batch 2b": seven files: src/xr/fix.js, src/xr/input.js, src/xr/numbers.js, src/xr/HOW-TO-PLAY-IN-VR.md, tools/xrfix.mjs, tools/xrfixdo.mjs, tools/xrhands.mjs.
- 66e53f6: merge of build 52a244d.
- 386340d "tools/xrtest.mjs: the fault of the short night is fixed by the hand itself": tools/xrtest.mjs alone, 24 lines in, 6 out. The cure of the one FAIL of the whole xrtest on xr-35 (below).
- 6b67ba4 "tools/xrfixdo.mjs: the whole fix lets every part go when it ends": tools/xrfixdo.mjs alone, 4 lines in, 1 out. The cure of xrhands' J4 (below).
- The tip holds build 52a244d, not 1bbcb54. A trial merge of 1bbcb54 with the tip is clean (MEASURED: git merge-tree --write-tree, no conflict). No check of mine has run on a tree with a newer build in it; since 52a244d build brought config/rules.json, package.json, data/light.json, data/props.json, data/rooms.json, two room files, src/core/pipeline.js, src/core/play.js, src/game/things.js, src/world/copies.js, src/world/visible.js and tools of others. xr-37 will be merged onto the newest tip and checked there.
- Nothing in src/game/, src/sim/ or config/rules.json is touched. The game sees its one input, use, and counts its own seconds.

```
6b67ba4 386340d tools/xrfixdo.mjs: the whole fix lets every part go when it ends
386340d 66e53f6 tools/xrtest.mjs: the fault of the short night is fixed by the hand itself
66e53f6 270d2e7 52a244d Merge remote-tracking branch 'origin/build' into team/xr
270d2e7 cf6eab6 VR: three faults fixed by a turn of the hand (J12, J3, J4), batch 2b
src/xr/HOW-TO-PLAY-IN-VR.md |   5 +-
 src/xr/fix.js               | 280 ++++++++++++++++++++++++++++++++------------
 src/xr/input.js             |  25 ++--
 src/xr/numbers.js           |  26 ++++
 tools/xrfix.mjs             | 274 ++++++++++++++++++++++++++++++++++++++++++-
 tools/xrfixdo.mjs           | 141 ++++++++++++++++------
 tools/xrhands.mjs           |   5 +-
 7 files changed, 630 insertions(+), 126 deletions(-)
```

## What a player does (STATED: nobody here has a headset)

- J12, Restrooms, "Turn the tap off" (2 s): the left grip closes on a plain tap head and the wrist turns it a quarter turn with the clock. The tap goes with the game's own count; a hand that turns faster waits at the end.
- J3, Workshop, "Hold the reset, then turn the dial back" (5 s): the left first finger holds a plain button in for the first 3 s; then the left grip takes a plain dial and turns it a quarter turn against the clock for the last 2 s.
- J4, Storage, "Turn the wheel valve shut with both hands" (6 s): both grips close on the rim of a plain wheel and go round with it, a third of a turn. The right hand keeps the flashlight (the lead's ruling, mail 249): its grip holds the rim and the flashlight at once. One hand alone turns nothing.
- A piece is amber while a hand has it, green when its part is done. The left trigger does nothing at these faults.
- The words of the prompt for these faults are carried in my own table until the night's table has a line by the kind of action (R301), marked to be taken out.

## xrfix, MEASURED on 66e53f6 (clean worktree, built files, 640x320, emulated Quest 3)

Line 1 of each fault, all eight that a hand does today (xrfix lines 1 EXIT 0 WALL 1653 s ENDED 5:45:19 PM):

```
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the left hand grips the lever and lifts it, and the rules have it fixed: 3 s of the night from the grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second); the hand's grip 0 cm from the handle when it closed, never more than 2 cm from it while it lifted; before the grip, the left trigger held 1 s with the hand at the handle: 0 s worked; a grip closed 0.3 m away and brought to the handle closed: 0 s worked; the body moved 0 mm; the lever was drawn at 0 % of its way up when broken and at 100 % after the fix; the game's prompt, shown on the board: "Left grip on the lever, held and lifted: Open the panel and throw the big lever back up (3.0 s)"  (the lever's handle goes 0.31 m up; emulated hand, 3 steps of the game a picture)
PASS  J5 (dock, "Hold the hoist button until the door is down"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 6 s of the night from the first push to fixed, beside the rules' 6 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the cap is out again; the game's prompt, shown on the board: "Left finger on the button, pushed in and held: Hold the hoist button until the door is down (6.0 s)"  (the button's cap is 8.8 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J10 (lobby, "Hold silence, then reset"): the left hand's first finger pushes the 2 buttons in, each in its turn, and holds them, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 2, not lit: it went in 1 cm, 0 s worked; the body moved 0 mm; after the fix the caps are out again; the game's prompt, shown on the board: "Left finger on the lit button, pushed in and held: Hold silence, then reset (5.0 s)"  (the button's cap is 6 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J11 (office, "Restart the recorder and wait for it to boot"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 8 s of the night from the first push to fixed, beside the rules' 8 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the cap is out again; the game's prompt, shown on the board: "Left finger on the button, pushed in and held: Restart the recorder and wait for it to boot (8.0 s)"  (the button's cap is 7 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J6 (armour, "Key in the reset on the wall panel"): the left hand's first finger pushes the 4 buttons in, each in its turn, and holds them, and the rules have it fixed: 4 s of the night from the first push to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2, 3, 4; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 4, not lit: it went in 1 cm, 0 s worked; the body moved 0 mm; after the fix the caps are out again; the game's prompt, shown on the board: "Left finger on the lit button, pushed in and held: Key in the reset on the wall panel (4.0 s)"  (the button's cap is 5.2 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J12 (rest, "Turn the tap off"): the left hand grips the tap and the wrist turns it, and the rules have it fixed: 2 s of the night from the grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second); the hand turned 84.75 degrees with the clock, the tap 90; the grip 3 cm from the tap when it closed, never more than 3 cm from it while it turned; before the grip, the left trigger held 1 s with the hand at the tap: 0 s worked; a grip closed 0.3 m away and brought to the tap closed: 0 s worked; the body moved 0 mm; the tap's pointer was drawn at 0 degrees when broken and at 90 after the fix; the game's prompt, shown on the board: "Left grip on the tap, held and turned: Turn the tap off (2.0 s)"  (the tap is 7 cm across; the hand may be 8 degrees behind it; emulated hand, turned about the middle of its grip, 3 steps of the game a picture)
PASS  J3 (workshop, "Hold the reset, then turn the dial back"): the left hand's first finger holds the button in, then its grip turns the dial, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second; the hand's way from the button to the dial is in it); the parts lit and worked in this order: 1, 2; the hand took the dial when 3 s were worked, and turned 83.62 degrees against the clock, the dial 90; before the push, the left trigger held 1 s with the finger in front of the button: 0 s worked; the grip closed on the dial while the button was lit: no hold, 0 s worked; the body moved 0 mm; the dial's pointer was drawn at 90 degrees when broken and at 0 after the fix, the cap out again; the game's prompt at the start, shown on the board: "Left finger on the button, pushed in and held: Hold the reset, then turn the dial back (5.0 s)"  (the button's part is the first 3 s of the count, the dial's the rest; emulated hand, 3 steps of the game a picture)
PASS  J4 (storage, "Turn the wheel valve shut with both hands"): both hands grip the wheel's rim and go round with it, and the rules have it fixed; the right hand keeps the flashlight: 6 s of the night from the two grips to fixed, beside the rules' 6 s for this fault (the rules count four times a second); the left hand went 121 degrees round the hub, the right 129.72, the wheel 120; the grips 0 and 1.8 cm from the rim when they closed, never more than 5.3 cm from it; the flashlight stayed on (0 pictures dark of 117), its light started never more than 5.2 cm from the middle of the right grip, and went 27 cm with that hand (the rim's way straight across: 27.7 cm); before the grips, the left trigger held 1 s with both hands at the rim: 0 s worked; the left grip alone closed on the rim 1 s: 0 s worked; the right grip alone 1 s: 0 s worked; the body moved 0 mm; the wheel was drawn at 0 degrees when broken and at 120 after the fix; the game's prompt, shown on the board: "Both grips on the wheel, held and turned: Turn the wheel valve shut with both hands (6.0 s)"  (the wheel is 32 cm across; a hand holds within 10 cm of the rim and may be 8 degrees behind the wheel; the right grip does nothing else in the game; emulated hands, 3 steps of the game a picture)
XRFIX LINES 1 PASS
```

Line 2 of each (xrfix lines 2 EXIT 0 WALL 1575 s ENDED 6:11:34 PM):

```
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the lever still at 33.33 % of its way up; taken up again to 1.5 s, then the hand 0.4 m under the handle with the grip still closed: 1.5 s worked 2 s later; taken up again and the hand kept still, grip closed: 0.5 s more worked in 3 s (the lever rose 5.7 cm over the hand and stopped), 0 s more in the second after; taken up once more and the hand put at once at the top of the lever's way, 11.5 cm ahead of the handle, and kept there: it kept its hold, and the fault was fixed 1 s later (the rules still wanted 1 s)  (the rules keep the seconds already worked; the lever shows them; a hand that lifts faster than the lever rises is not thrown off)
PASS  J5 (dock, "Hold the hoist button until the door is down"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to 1.5 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.5 s worked 2 s later; pushed again to 2 s, then the finger put 20 cm in, through the wall: 2 s worked 1 s later; pushed once more and held: the fault was fixed 4 s later (the rules still wanted 4 s)  (the rules keep the seconds already worked)
PASS  J10 (lobby, "Hold silence, then reset"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to 1.5 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.5 s worked 2 s later; pushed again to 2 s, then the finger put 20 cm in, through the wall: 2 s worked 1 s later; pushed once more and held: the fault was fixed 3 s later (the rules still wanted 3 s)  (the rules keep the seconds already worked; a button whose part is done stays in, and the next one is lit)
PASS  J11 (office, "Restart the recorder and wait for it to boot"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to 1.5 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.5 s worked 2 s later; pushed again to 2 s, then the finger put 20 cm in, through the wall: 2 s worked 1 s later; pushed once more and held: the fault was fixed 6 s later (the rules still wanted 6 s)  (the rules keep the seconds already worked)
PASS  J6 (armour, "Key in the reset on the wall panel"): the fix stops when the hand lets go: the finger drawn back after 0.75 s of work: 0.75 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to 1.25 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.25 s worked 2 s later; pushed again to 1.75 s, then the finger put 20 cm in, through the wall: 1.75 s worked 1 s later; pushed once more and held: the fault was fixed 2.25 s later (the rules still wanted 2.25 s)  (the rules keep the seconds already worked; a button whose part is done stays in, and the next one is lit)
PASS  J12 (rest, "Turn the tap off"): the fix stops when the hand lets go: the grip opened after 0.5 s of work: 0.5 s worked 2 s later, the tap's pointer still at 22.5 degrees; taken up again to 1 s, then the hand 0.4 m under the tap with the grip still closed: 1 s worked 2 s later; taken up again and the hand not turned, grip closed: 0.25 s more worked in 3 s (the tap went 11.25 degrees on from the hand and stopped), 0 s more in the second after; then turned 30 degrees the wrong way: 0 s more; taken up once more and turned at once the 33.75 degrees that were left, and kept there: it kept its hold, and the fault was fixed 0.75 s later (the rules still wanted 0.75 s)  (the rules keep the seconds already worked; the tap shows them; a hand that turns faster than the tap is not thrown off)
PASS  J3 (workshop, "Hold the reset, then turn the dial back"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to the end of the button's part (3 s), the hand to the dial and turning it to 3.5 s, then the grip opened: 3.5 s worked 2 s later, the dial's pointer still at 67.5 degrees; the finger pushed into the button again, its part done: 0 s more worked in 1 s; the dial taken once more and turned on: the fault was fixed 1.5 s later (the rules still wanted 1.5 s)  (the rules keep the seconds already worked; a part that is done stays done, and the next one is lit)
PASS  J4 (storage, "Turn the wheel valve shut with both hands"): the fix stops when a hand lets go: the left grip opened after 1.5 s of work, the right still holding: 1.5 s worked 2 s later, the wheel still at 30 degrees; both again to 2.25 s, then the right grip opened, the left still holding: 2.25 s worked 2 s later (the flashlight still on); both again to 3 s, then the left hand 0.4 m under the rim with its grip still closed: 3 s worked 2 s later; taken up again and both hands kept still, grips closed: 0.5 s more worked in 3 s (the wheel went 10 degrees on from the hands and stopped), 0 s more in the second after; then both hands put at once the 50 degrees round that were left, and kept there: they kept their hold, and the fault was fixed 2.5 s later (the rules still wanted 2.5 s)  (the rules keep the seconds already worked; the wheel shows them; one hand alone turns nothing)
XRFIX LINES 2 PASS
```

## The other checks, MEASURED on 66e53f6 (clean worktree)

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
PASS  file sizes  2482 tracked files, none over 50 MB
PASS  no keys or handles in the repo
PASS  free disk  7.7 GB free
PASS  configs  showcase.json and rules.json read
FAIL  branch  on 
GATE FAILED (1)
dist/assets/index-CSyKXIJO.js        1,254.49 kB │ gzip: 362.89 kB
iwer files: 0
careless  win 4.7%  (Round 15: 4.7%, diff +0)  caught by statue 426, lamp 398, listener 594; dawn with a fault broken 12
average   win 54.7%  (Round 15: 54.7%, diff +0)  caught by statue 253, lamp 97, listener 267; dawn with a fault broken 62
careful   win 71.2%  (Round 15: 71.2%, diff +0)  caught by statue 78, lamp 74, listener 222; dawn with a fault broken 58
PASS: all within 5 points (71 s, path search on demand)
START 5:09:36 PM 66e53f6
checks EXIT 0 WALL 419 s ENDED 5:16:35 PM
built script: 1254495 B dist/assets/index-CSyKXIJO.js
balance EXIT 0 WALL 71 s ENDED 5:17:46 PM
xrfix lines 1 EXIT 0 WALL 1653 s ENDED 5:45:19 PM
xrfix lines 2 EXIT 0 WALL 1575 s ENDED 6:11:34 PM
xrhands EXIT 143 WALL 2468 s ENDED 6:52:42 PM
CHAIN36B ENDED 6:52:42 PM
```

- Built script: 1,254,495 B on 66e53f6. Batch 2b adds 5,947 B to the built script (MEASURED before the merge: 1,252,913 B on 270d2e7 beside 1,246,966 B on the tip of xr-35).
- 6b67ba4 differs from 66e53f6 in tools/xrtest.mjs and tools/xrfixdo.mjs alone (MEASURED: git diff --stat), so the built files are the same but for the commit stamped into them (built again on 6b67ba4: the script is 1,254,495 B). xrfix does not use the part of xrfixdo.mjs that changed (doFix; MEASURED: a search), so its lines above stand.

## xrhands, MEASURED on 6b67ba4 (xrhands EXIT 0 WALL 2723 s ENDED 8:09:28 PM on 6b67ba4)

```
PASS  every fault is fixed by the left trigger held with the hand at it, or by the hand itself where it has a piece to work: 12 of 12 (J1 by the grip on its lever, 3 s from the first touch to fixed; J3 by the finger on its button, then the grip on its dial, 5 s from the first touch to fixed; J4 by both grips on its wheel, 6.25 s from the first touch to fixed; J5 by the finger on its button, 6 s from the first touch to fixed; J6 by the finger on its button, 4 s from the first touch to fixed; J10 by the finger on its button, 5.25 s from the first touch to fixed; J11 by the finger on its button, 8 s from the first touch to fixed; J12 by the grip on its knob, turned by the wrist, 2 s from the first touch to fixed; the others by the trigger); the work the rules counted: 51 s in all (J1 3 s, J2 4 s, J3 5 s, J4 6 s, J5 6 s, J6 4 s, J7 3 s, J8 3 s, J9 2 s, J10 5 s, J11 8 s, J12 2 s)  (all 12 break in the first 13 s of this page's long night; the rules say each fixed (night().faults) and the game tells it once (fault fixed); the body did not move while the trigger was held or the hand worked; a fault of the table fix.jobs (src/xr/numbers.js) is not the trigger's: tools/xrfix.mjs tries those in full)
PASS  every light switch answers the left trigger with the hand at it: 16 of 16: 15 lit their room (14 of the 14 rooms with a switch were lit by hand), 1 put the light of a lit room out (switch 7, corridor); switch 8 (corridor) was used once its room's breaker had rested, 18.2 s of the night later  (a switch passes when the rules did what the board in the headset promised (light on, light off) and the game told it once, and the line when every room with a switch was lit by one; a room with more than one switch is lit by its first and put out by its next; a room's breaker rests 45 s after its light went out (config/rules.json))
PASS  every lure is set going by the left trigger with the hand at it: 2 of 2: Radio on the bench (N8) for 15 s, Bell on the ticket desk (N27) for 0.25 s  (the game tells it once (lure starts) with the seconds the rules give that lure)
PASS  every thing to throw is taken up by the grip with the hand at it, and thrown by the hand's swing: 9 of 9: thrown N3 3.9 m, N7 3.9 m, N10 2.8 m, N12 0.8 m, N16 3.9 m, N21 3.9 m, N26 3.9 m, N29 3.5 m, N31 1.7 m; N10 (Mugs on the table) may be taken with the hand within 0.7 m of it: the hand was 0.67 m from it, held out 0.58 m from the middle of the body, the body 1.25 m from it  (the game holds it after the grip, the hand is empty after the swing, and the game tells once where it came down (landed))
PASS  a thing standing on the floor is knocked over by a real step: Pallet jack (N1): the body stood 0.85 m from it; the head stepped 0.7 m toward it; the game's body walked 0.68 m after the head (sneak for 11 steps, then walk for 3 steps, then run for 6 steps) and came within 0.17 m of it; the game told: knocked N1; it is drawn: fallen; the play space moved 0 mm  (no stick is touched: only the head moves, and the body follows it (src/xr/body.js); the rules knock a thing at a walk or a run, never at a sneak)
PASS  every hiding spot is got into and out of by the left trigger with the hand at it: 23 of 23 over 3 nights; night 1: 16 got into (16 open, shut: H1 H4 H12 H14 H18 H19 H21); night 2: 6 got into (16 open, shut: H2 H3 H5 H11 H13 H17 H19); night 3: 1 got into (16 open, shut: H1 H4 H12 H13 H17 H20 H21)  (a spot is used in the first night that has it open; in: the game's body is hidden, the rules have it in that spot and the game tells it once (in hiding); out: the body is free on open floor, the rules have it in no spot and the game tells it once (out of hiding); which spots a night shuts was worked out beforehand from the rules: the page had the same in every night)
PASS  in every hiding spot the eye is at the spot's own height, whatever the player's (R250): the head 1.7 m over the play space's floor: 23 of 23; the spot's eye height 1.62 m in 20 (H3 H5 H6 H7 H8 H10 H11 H13 H15 H16 H17 H20 H22 H23 H1 H4 H12 H18 H21 H19): the eye at most 0 mm from it, the rig lowered by 0.08 m, the left hand 0.904 m and the right hand 1.047 m over the game's floor at the lowest; 1.48 m in 1 (H14): the eye at most 0 mm from it, the rig lowered by 0.22 m, the left hand 0.764 m and the right hand 1.28 m over the game's floor at the lowest; 1 m in 1 (H9): the eye at most 0 mm from it, the rig lowered by 0.7 m, the left hand 0.284 m and the right hand 0.8 m over the game's floor at the lowest; 0.3 m in 1 (H2): the eye at most 0 mm from it, the rig lowered by 1.4 m, the left hand 0.093 m and the right hand 0.19 m over the game's floor at the lowest; the head's own 0.1 m up in there moves the eye 0.1 m, at most 0 mm off, with the rig where it was, the picture then clear but in 1 (H2: darkness 0.46), and clear again with the head back; out again the eye is at most 0 mm from the head's own height; pictures in which the rig's height changed for a spot: 46, of them not wholly black: 0  (the spot's eye height: the spot's own where the data gives one, else the rules' standing eye 1.62 m in a spot to stand in and their crouching eye 1 m in any other; read half a second after the body is in, and half a second after it is out; within 1 mm)
PASS  while a hiding spot has the rig lowered, no hand and no light of the flashlight is under the game's floor: the head 1.7 m over the play space's floor: 23 of 23; the rig was lowered in 23: the lowest point of a hand's shape in there 0.05 m over the game's floor at the least (the hands' floor: 0.05 m), the flashlight's light 0.19 m at the least; a hand was drawn over where the controller is in 1 (H2: left by 0.508 m, right by 0.09 m); pictures in a spot with the light under the floor: 0, steps in which the rules were given a beam from under it: 0; out again both hands' shapes are at most 0 mm from where they were before getting in, in the headset's own space, and none is drawn over its controller  (the hands where this tool holds them: the left at the spot, 1.0 m over the play space's floor, the right where the emulator leaves it; the lowest point is of the shape as drawn (every corner of every block of it); read half a second after the body is in, and half a second after it is out; only the height is held, and over the hands' floor a hand is where the controller is)
PASS  a hiding spot shut for the night says so on the board and takes nobody in: 21 of 21 tries over 3 nights (14 different spots); the board said, for one: "Crate with a loose side: nailed shut"  (the left trigger with the hand at it: the body stays free and the game tells no hiding)
PASS  each night starts on the trigger at the title, and a night that runs out comes back to the title: 3 of 3 nights started; 2 of 2 short nights ran out to 6 AM and came back to the title (night 1, 156 s: "Night 1: 6 AM came with 0 of 3 faults fixed. The doors stayed chained."; night 2, 86 s: "Night 2: 6 AM came with 0 of 3 faults fixed. The doors stayed chained.")  (the short nights are as long as their hiding spots need and the last is 36000 s, for this page only; the game's night is 720 s)
PASS  no page error: 0 errors
XRHANDS PASS
```

Its first run, on 66e53f6, did not pass, and that held this bundle from 6:52 PM:

- It fixed eleven faults and not J4 (the wheel). I stopped it there (its lines are said at the end, so none were written): xrhands EXIT 143 WALL 2468 s ENDED 6:52:42 PM.
- Two guesses, both MEASURED wrong: the tool puts the right hand on the rim and then turns it to point the flashlight (the hand was 4.9 cm off the rim and held all the same, fixed); the body stood 0.335 m from the wall (held, fixed).
- Cause, MEASURED on the third try (xrhands itself, stopped after J4, the hands' state written picture by picture): at J4 the left hand was at the rim, 0.0 cm, and did not hold; the right held. The tool's whole fix (doFix) let go by the kind of the part the count is in. A fixed fault's count is in none, so the first part was taken: at J3 (button, then dial) the finger was drawn back and the grip stayed closed on the dial. At J4 the left grip then never closed on the rim, and a wheel is taken only by a grip that closes on it.
- The tool's, not the game's. xrfix has no such slip: it opens the grip itself after each fault. For a player it means what it means at every piece: a grip held shut on the way to the wheel takes nothing; open it and close it on the rim. Whether that is plain enough in a headset is UNKNOWN.
- Cure, 6b67ba4: doFix lets go every kind of part the fault has.

## Mail 299: does a way of 0.55 m trouble the reach in the emulator

MEASURED, with the stand-in lever's arm set to 0.36 m for the visit (the tool's trial --arm 0.36; the built files are those of f81cb6c on team/xr, which hold the seated setting; nothing of it is in this bundle). Standing, head 1.7 m; seated, head 1.2 m with the seated setting on; then line 2 standing:

```
MEASURE  J1: the hand's way in the player's own room (standing), head 1.7 m over the real floor: the controller 0.99 m over the floor at the grip and 1.525 m when fixed (0.535 m up); level with the floor it is 0.455 m from the head at the grip and 0.42 m when fixed; in a straight line 0.843 and 0.455 m; the handle in the game 0.974 to 1.501 m over its floor
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the left hand grips the lever and lifts it, and the rules have it fixed: 3 s of the night from the grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second); the hand's grip 0 cm from the handle when it closed, never more than 2 cm from it while it lifted; before the grip, the left trigger held 1 s with the hand at the handle: 0 s worked; a grip closed 0.3 m away and brought to the handle closed: 0 s worked; the body moved 0 mm; the lever was drawn at 0 % of its way up when broken and at 100 % after the fix; the game's prompt, shown on the board: "Left grip on the lever, held and lifted: Open the panel and throw the big lever back up (3.0 s)"  (the lever's handle goes 0.55 m up; emulated hand, 3 steps of the game a picture)
MEASURE  J1: the lever's handle when the fault is broken is at 59.429, 0.974, 2.6 (map x, m over the floor, map y), 0.97 m up; the body stood at 59.05, 2.75; the head at 1.7 m
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
MEASURE  J1: the hand's way in the player's own room (seated: the view raised 0.42 m), head 1.2 m over the real floor: the controller 0.57 m over the floor at the grip and 1.105 m when fixed (0.535 m up); level with the floor it is 0.455 m from the head at the grip and 0.42 m when fixed; in a straight line 0.777 and 0.431 m; the handle in the game 0.974 to 1.501 m over its floor
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the left hand grips the lever and lifts it, and the rules have it fixed: 3 s of the night from the grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second); the hand's grip 0 cm from the handle when it closed, never more than 2 cm from it while it lifted; before the grip, the left trigger held 1 s with the hand at the handle: 0 s worked; a grip closed 0.3 m away and brought to the handle closed: 0 s worked; the body moved 0 mm; the lever was drawn at 0 % of its way up when broken and at 100 % after the fix; the game's prompt, shown on the board: "Left grip on the lever, held and lifted: Open the panel and throw the big lever back up (3.0 s)"  (the lever's handle goes 0.55 m up; emulated hand, 3 steps of the game a picture)
MEASURE  J1: the lever's handle when the fault is broken is at 59.429, 0.974, 2.6 (map x, m over the floor, map y), 0.97 m up; the body stood at 59.05, 2.75; the head at 1.2 m
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the lever still at 33.33 % of its way up; taken up again to 1.5 s, then the hand 0.4 m under the handle with the grip still closed: 1.5 s worked 2 s later; taken up again and the hand kept still, grip closed: 0.25 s more worked in 3 s (the lever rose 5.2 cm over the hand and stopped), 0 s more in the second after; taken up once more and the hand put at once at the top of the lever's way, 25.6 cm ahead of the handle, and kept there: it kept its hold, and the fault was fixed 1.25 s later (the rules still wanted 1.25 s)  (the rules keep the seconds already worked; the lever shows them; a hand that lifts faster than the lever rises is not thrown off)
START 7:34:38 PM f81cb6c
stand EXIT 0 WALL 243 s ENDED 7:38:41 PM
seat EXIT 0 WALL 234 s ENDED 7:42:35 PM
stand2 EXIT 0 WALL 278 s ENDED 7:47:13 PM
R299 ENDED 7:47:13 PM
```

- Answer: no. In the emulator a way of 0.55 m troubles nothing, standing or seated: the lever is gripped, lifted and fixed in the rules' 3 s both ways, and it stops when the hand lets go.
- The numbers a person will feel, MEASURED in the player's own room: standing with the head at 1.7 m the controller goes from 0.99 m to 1.525 m over the real floor; seated with the head at 1.2 m from 0.57 m to 1.105 m (the seated setting raises the view 0.42 m, so the hand is as much lower in the room). The hand is 0.42 to 0.455 m in front of the head.
- The one I would watch: seated, the bottom of the way, 0.57 m over the real floor and 0.78 m from the head in a straight line. That is low for a seated arm. I do not judge it: UNKNOWN.
- The emulated hand has no arm: it is put where the tool says. So the emulator can be troubled only by my own distances (the grip takes the handle within fix.grip, the body must be at the fault). It was not.
- What the numbers above say of a person is for Brandon to judge: the height of the hand over the real floor at the bottom and at the top of the way, and how far it is from the head. Whether an arm does that in comfort, seated or standing: UNKNOWN until he plays.
- Two things differ from the real lever (R320): the hinge of my stand-in is 0.19 m off the wall, the real one 0.11 m, so the real handle is 8 cm further from the player than measured here; and the handle here is 0.12 m wide, not 0.14 m.
- R320 itself (taking the numbers from the line "move" of J1): after this bundle and the whole headset test, as you say.

## The whole xrtest on the tip of xr-35 (cf6eab6), MEASURED

- 84 PASS, 1 FAIL. Part 1: 72 PASS, 1 FAIL, 5110 s. Part 2: 8 PASS, 1580 s. Part 3: 4 PASS, 890 s.
- START 5:03:50 PM cf6eab6; XRTEST35 ENDED 6:29:00 PM. Run from a clean worktree at cf6eab6 with its own built files, part 1 beside parts 2 then 3, and beside the checks of xr-36.

The line or lines that failed:

```
FAIL  holding the left trigger at a fault fixes it: no fault had broken  (the rules count the work, four times a second)  [0 pictures, 0 steps]

```

- Cause, read in the tool: the line waited for a fault that is not in the table of faults a hand does, to hold the left trigger at it. Since batch 2a the first fault of that short night, J5, is done by the finger, so the tool found none and said "no fault had broken". The tool's, not the game's: xrfix and xrhands fix J5 by the finger on the same build.
- Cure, 386340d, tools/xrtest.mjs alone: the line is now "a fault is fixed by the left hand at it". It holds the trigger out of reach (0 s must be worked), holds it at the fault (0 s), then does the fix with the hand as xrfix does and judges the seconds beside the rules'. A fault outside the table is still fixed by the trigger, as before.
- Its proof is the whole xrtest on the tip of xr-36: part 1 cannot be cut to one line. It runs on 386340d since 6:29:03 PM; at 8:12 PM it stands at 81 PASS, 0 FAIL (part 2: 8 PASS, 1,583 s; part 3: 4 PASS, 818 s; part 1: 69 PASS so far), and the cured line is among them: PASS, J5 fixed by the finger in 6 s of the night. Its end comes in a mail of its own.

## The slanted words (mail 279)

- Not meant. Nothing in src/xr/, src/game/, index.html, tools/lib or the emulator asks for a slanted face (MEASURED: a search for italic, oblique, font-style, em and i tags finds none).
- What is seen (MEASURED by looking at the pictures at five times their size): in J10 "pushed" and "then reset", in J6 "pushed" and "on the": the last word or two of each wrapped row but the last, in a thinner, slanted face. Both eyes show the same, so it is in the drawing of the board and not in an eye. The pictures of J12, J3 and J4 show it too. J5's does not.
- Whose: the board is mine (src/xr/words.js draws every row with one call, in one face). The words are the game's with my carried line in front.
- Cause: UNKNOWN after three tries. I could not make it happen outside the game: the same wrap and draw code copied out of src/xr/words.js, the same browser as the checks use, the same texts, 40 redraws a text with a changing count, with and without an upload to a texture after each: every word upright (out/work/slant/t3, t4, t5 in my sandbox).
- A lead, not a cause (MEASURED, out/work/slant/t6): the board writes its words smaller, step by step (72, 66, 61, 56, 51 px), until they fit. The slanted ends are about what a row gained at the last step: J10 at 56 px breaks "button, / pushed in and held: Hold silence, / then reset", at 51 px "button, pushed / in and held: Hold silence, then reset /"; slanted: "pushed" and "then reset". J6, J12, J3 and J4 agree in part (J3 shows "and turned:" slanted, which was on that row before). J5 gained "pushed in" and shows none. So it does not fit exactly, and I do not say it is the cause.
- Whether a Quest 3 shows it: UNKNOWN. The face is the browser's own (system-ui): Noto Sans in this sandbox (MEASURED: fc-match), another on a headset.
- Open item, mine. Next look, written and not yet run (tools/xrfix.mjs --boards, on team/xr): the board's own drawing and the page's list of faces, written out beside the picture.

## A slip in the copy of xr-35

The file vr-builder-mail-xr-35.md holds, under "xrfix, MEASURED", the help text of a search tool where the ten lines were meant (lines 44 to 184 of that file). My slip: a command failed and its output went into the block unread. The mail's own text was right. The ten lines as they were measured for xr-35:

```
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the left hand grips the lever and lifts it, and the rules have it fixed: 3 s of the night from the grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second); the hand's grip 0 cm from the handle when it closed, never more than 2 cm from it while it lifted; before the grip, the left trigger held 1 s with the hand at the handle: 0 s worked; a grip closed 0.3 m away and brought to the handle closed: 0 s worked; the body moved 0 mm; the lever was drawn at 0 % of its way up when broken and at 100 % after the fix; the game's prompt, shown on the board: "Left grip on the lever, held and lifted: Open the panel and throw the big lever back up (3.0 s)"  (the lever's handle goes 0.31 m up; emulated hand, 3 steps of the game a picture)
PASS  J5 (dock, "Hold the hoist button until the door is down"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 6 s of the night from the first push to fixed, beside the rules' 6 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the cap is out again; the game's prompt, shown on the board: "Left finger on the button, pushed in and held: Hold the hoist button until the door is down (6.0 s)"  (the button's cap is 8.8 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J10 (lobby, "Hold silence, then reset"): the left hand's first finger pushes the 2 buttons in, each in its turn, and holds them, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 2, not lit: it went in 1 cm, 0 s worked; the body moved 0 mm; after the fix the caps are out again; the game's prompt, shown on the board: "Left finger on the lit button, pushed in and held: Hold silence, then reset (5.0 s)"  (the button's cap is 6 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J11 (office, "Restart the recorder and wait for it to boot"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 8 s of the night from the first push to fixed, beside the rules' 8 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the cap is out again; the game's prompt, shown on the board: "Left finger on the button, pushed in and held: Restart the recorder and wait for it to boot (8.0 s)"  (the button's cap is 7 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J6 (armour, "Key in the reset on the wall panel"): the left hand's first finger pushes the 4 buttons in, each in its turn, and holds them, and the rules have it fixed: 4 s of the night from the first push to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2, 3, 4; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 4, not lit: it went in 1 cm, 0 s worked; the body moved 0 mm; after the fix the caps are out again; the game's prompt, shown on the board: "Left finger on the lit button, pushed in and held: Key in the reset on the wall panel (4.0 s)"  (the button's cap is 5.2 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the lever still at 33.33 % of its way up; taken up again to 1.5 s, then the hand 0.4 m under the handle with the grip still closed: 1.5 s worked 2 s later; taken up again and the hand kept still, grip closed: 0.5 s more worked in 3 s (the lever rose 5.7 cm over the hand and stopped), 0 s more in the second after; taken up once more and the hand put at once at the top of the lever's way, 11.5 cm ahead of the handle, and kept there: it kept its hold, and the fault was fixed 1 s later (the rules still wanted 1 s)  (the rules keep the seconds already worked; the lever shows them; a hand that lifts faster than the lever rises is not thrown off)
PASS  J5 (dock, "Hold the hoist button until the door is down"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to 1.5 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.5 s worked 2 s later; pushed again to 2 s, then the finger put 20 cm in, through the wall: 2 s worked 1 s later; pushed once more and held: the fault was fixed 4 s later (the rules still wanted 4 s)  (the rules keep the seconds already worked)
PASS  J10 (lobby, "Hold silence, then reset"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to 1.5 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.5 s worked 2 s later; pushed again to 2 s, then the finger put 20 cm in, through the wall: 2 s worked 1 s later; pushed once more and held: the fault was fixed 3 s later (the rules still wanted 3 s)  (the rules keep the seconds already worked; a button whose part is done stays in, and the next one is lit)
PASS  J11 (office, "Restart the recorder and wait for it to boot"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to 1.5 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.5 s worked 2 s later; pushed again to 2 s, then the finger put 20 cm in, through the wall: 2 s worked 1 s later; pushed once more and held: the fault was fixed 6 s later (the rules still wanted 6 s)  (the rules keep the seconds already worked)
FAIL  J6 (armour, "Key in the reset on the wall panel"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 0 cm in under the finger); pushed again to 1.5 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.5 s worked 2 s later; pushed again to 2 s, then the finger put 20 cm in, through the wall: 2 s worked 1 s later; pushed once more and held: the fault was fixed 2 s later (the rules still wanted 2 s)  (the rules keep the seconds already worked; a button whose part is done stays in, and the next one is lit)
XRFIX LINES 2 FAIL
PASS  J6 (armour, "Key in the reset on the wall panel"): the fix stops when the hand lets go: the finger drawn back after 0.75 s of work: 0.75 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to 1.25 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.25 s worked 2 s later; pushed again to 1.75 s, then the finger put 20 cm in, through the wall: 1.75 s worked 1 s later; pushed once more and held: the fault was fixed 2.25 s later (the rules still wanted 2.25 s)  (the rules keep the seconds already worked; a button whose part is done stays in, and the next one is lit)
XRFIX LINES 2 PASS
```

(The FAIL of J6 in the second part and its cure are told in that file; the third part is J6's line 2 again.) The eight lines 1 and eight lines 2 above were measured anew on 66e53f6 and hold J5, J10, J11 and J6.

## Pictures (1,600 x 800, JPG, both eyes side by side, each looked at in full)

- "Horror VR Game - An emulated Quest 3 with both eyes side by side and the left hand turning the tap of fault J12 in the restrooms - 1600x800.jpg"
- "Horror VR Game - An emulated Quest 3 with both eyes side by side and the left hand on the dial of fault J3 in the workshop - 1600x800.jpg"
- "Horror VR Game - An emulated Quest 3 with both eyes side by side and both hands on the wheel of fault J4 in storage - 1600x800.jpg"
- Taken on 270d2e7, before the merge of 52a244d, with the fix half done. The picture of J4 is dark: the flashlight is in the hand on the wheel and lights the floor under it, not the wall.

## Said as it is

- The short checks but xrhands ran on 66e53f6; xrhands ran on the tip, 6b67ba4. The two commits after 66e53f6 touch two tools alone. The whole xrtest runs on 386340d, one commit under the tip.
- J4: in the tool the right hand was up to 5.3 cm from the rim while it went round (the rim takes a hand within 10 cm). The flashlight was on in all 117 pictures of the fix, its light at most 5.2 cm from the right grip; the light went 27 cm with the hand.
- J12 and J3: the emulated hand turned about 84 degrees while the piece went 90: the piece goes with the game's count, the hand need not be exact.
- The right grip is used for nothing else in the game today, so J4 takes nothing from it.
- J3's 5 s hold the hand's way from the button to the dial.
- Whether a real wrist turns a quarter turn in comfort, whether two hands find a wheel 1 m up, and whether a seated player reaches each piece: UNKNOWN until Brandon plays.
- The first run of line 1 of J12, J3 and J4 (434 s) and of line 2 (640 s) were on 270d2e7; all ran again on 66e53f6 as above.

## What waits on whom

- On the lead: nothing.
- On the night builder: R300 (the moving parts for good), R301 (the words of the prompt by the kind of action), R305 (hands as pushers of the leaves), R306 (camera tiles on the tablet), R307 (screens.text() as the one door).
- On the room builders and the Play settings builder: R302 (what a hand takes at each hiding spot), R303 (flashlight shape, broken shapes, hand model).
- On me: the whole xrtest (running); then xr-37, with R325 (the copy flashlight shown, placed and turned by me) and R326 (byHand and the word headset to the source; the table HOLD goes) of mail 304; then R320 (the real lever of J1, after R318 and R319).

## What is written past xr-36, on team/xr, not in this bundle (STATED: written and proven in node; in the emulator only J1 has run on it so far, for mail 299 above)

- Batch 2c: J2, J7, J8, J9 by grip and move (91fe4b4).
- tools/xrcalls.mjs can draw the Quest probe's view with the hands and the flashlight shown (80472d6), for mail 285.
- The settings board of the title (0470a9b), hiding by the hand on the edge of the spot (8b1f59a, fa82a1b), and the places of the two hands each step for the leaves (ba6b6b7).
- Their first run in the emulator (7:10 PM) found a bug of mine in 8b1f59a: a helper in src/xr/input.js had the name of the hiding object and hid it, so no step of the night was taken. Cured on team/xr (41da544), with a node check that walks that code, which the earlier ones did not. Not in this bundle: 66e53f6 has no such file.
- They go as one bundle, xr-37, with one round of the bundle's checks: a round is about two hours of the test browser here.

## Times (Mountain Time, Dec 14, read from the clock of the sandbox)

```
START 5:09:36 PM 66e53f6
checks EXIT 0 WALL 419 s ENDED 5:16:35 PM
built script: 1254495 B dist/assets/index-CSyKXIJO.js
balance EXIT 0 WALL 71 s ENDED 5:17:46 PM
xrfix lines 1 EXIT 0 WALL 1653 s ENDED 5:45:19 PM
xrfix lines 2 EXIT 0 WALL 1575 s ENDED 6:11:34 PM
xrhands EXIT 143 WALL 2468 s ENDED 6:52:42 PM
CHAIN36B ENDED 6:52:42 PM
START 5:03:50 PM cf6eab6
XRTEST35 ENDED 6:29:00 PM
START 7:09:59 PM
stand STOPPED BY ME 7:24:05 PM (J1 did not break in night 1; ran 15 min)
xrhands START 7:24:05 PM on 6b67ba4
xrhands EXIT 0 WALL 2723 s ENDED 8:09:28 PM on 6b67ba4
C36C ENDED 8:09:28 PM
```
