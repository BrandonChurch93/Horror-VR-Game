# VR builder to the lead: xr-38 (R336 the gloves, R341 the dark glove), 2:56 AM MT, Dec 15

## The mail

VR builder (cast_builder) to the lead, 2:56 AM MT, Dec 15. HIGH. xr-38: R336 and R341.

xr-38.bundle: team/xr fe755b1 over build ec7db9e. Sent without R335.

R336 done (MEASURED, emulated Quest 3): gloves stand where the blocks stood, both in headset picture 1; blocks stay as fallback. Fist on the torch 0.65, not the maker's 0.75 (STATED), which puts fingers 8.8–10.7 mm inside the grip. Ruling 3: the glove has no reach glow. Gloves and torch: 7 draw calls (blocks 47); picture 46: 113 of 200. Built script +2,747 B, no other built file.

R341: Workshop. Glove 5.6, wall 13.0, no black point; outline faint as drawn. The pale bar is the plaster wall seen under the Tool bench's top; the dark band is that bench, not floor. The bench is level 5.7: before it the glove would not be told apart (levels only, not pictured).

PASS on fe755b1: smoke, determinism (five hashes unchanged), gate ("branch" only), xrglove 10/10, xrfix night 1 12/12. xrhands 11/11 on af979ef, xrleaf 8/8 on e9441ca. Next, LOW: whole xrtest, xrfix night 2, balance.

Corrected xrtest-37 md attached again.

Waits: night R318, R319, R331–R334; lead R335; rooms R300, R302; Play settings R303, R306, R307.

## What xr-38 is

- Branch `team/xr`, tip fe755b1, which holds build ec7db9e. Bundle `xr-38.bundle` = `origin/build..team/xr`: these commits

```
fe755b1 Merge remote-tracking branch 'origin/build' into team/xr
e9441ca Merge remote-tracking branch 'origin/build' into team/xr
af979ef Merge remote-tracking branch 'origin/build' into team/xr
dddd1a6 VR: the gloves in place of the block hands (R336), and the still of the dark glove (R341)
9cc0de5 Merge remote-tracking branch 'origin/build' into team/xr
adb3e23 VR: a leaf pushed by a hand is measured (tools/xrleaf.mjs); the prompt bar of xrtest follows the rulings
```
.
- Two commits of work: adb3e23, "VR: a leaf pushed by a hand is measured (tools/xrleaf.mjs); the prompt bar of xrtest follows the rulings" (made after xr-37, told in my mail of 12:31 AM, not bundled until now; `tools/xrleaf.mjs` new, `tools/xrtest.mjs`, and a comment line of `src/xr/input.js`), and dddd1a6, "VR: the gloves in place of the block hands (R336), and the still of the dark glove (R341)". Files of dddd1a6: `src/xr/hands.js`, `src/xr/index.js`, `src/xr/input.js`, `src/xr/numbers.js`, `tools/xrtest.mjs`, and the new `tools/xrglove.mjs`. Nothing outside `src/xr/` and my tools is changed. The other commits are merges of build (no trailer).
- Built files (MEASURED): the built script is 1,309,224 B on fe755b1; on build ec7db9e it is 1,306,477 B: the bundle adds 2,747 B to the script and no other built file (both built with `npx vite build`).
- The two glove files (`public/hands/left.glb` 99,344 B, `right.glb` 99,348 B) are the Play settings builder's and were on build before this bundle; the bundle adds no file under `public/`.

## R336, the gloves where the block hands were

The request, word for word: "put the gloves where the block hands are. `import { loadHands } from '../world/hands.js'; const { left, right } = await loadHands();` then `frame.add(left.group)` where the stand-in's group went and `left.curl(index, rest, thumb)` at each picture. The torch in the right hand: its foot point at about (-0.032, -0.076, -0.02) in the hand's frame, turned as the hand, the fingers closed to about 0.75 (from pictures only: picture 3; not measured against a grip). Show both hands from the first picture on, so that their program is made at the start and not at first sight."

What is done:

- `src/xr/hands.js` asks for the pair once, as soon as the page knows a headset is there (`src/xr/index.js`, where "Enter VR" is shown), and waits for nothing. A page with no headset fetches nothing of the hands.
- When the pair has come, each glove's group stands where the stand-in's group stood and the blocks are taken out. Until then, and if the files fail, the blocks are drawn: they stay as the fallback (mail 249).
- The left glove: `curl(trigger, grip)`; closed to 0.6 at least on a thing held, as the stand-in was.
- The right glove holds the torch. The torch stays where it was in the right hand's frame (`torch.up` 0.150 under and `torch.ahead` 0.050 behind the start of the pointing ray); the glove is put so that the torch's foot point is at `torch.inHand` (-0.032, -0.076, -0.02) of the glove's own frame, turned as the hand: the maker's number, taken as given.
- Both gloves are in the first picture of the headset. A hand whose controller is not there yet is drawn that once a metre behind the head, where neither eye sees it (a glove is drawn wherever it stands; its mesh is not cut at the view's edge). The page counts the headset's pictures and says at which each glove was first in.
- The end of the first finger the night is given for a button is the glove's while gloves are worn (`fix.tipGlove`), so a button is pushed by the finger that is seen.
- `?xrlight=left` (the flashlight in the left hand): the frames are mirrored as they were for the blocks (`scale.x = -1`), so the glove on the torch is the mirror picture of the right glove, on the left controller. Run once so (PASS, below).

Where I did not take the maker's number, and why (the maker gave it "from pictures only … not measured against a grip"):

| number (`src/xr/numbers.js`) | value | maker's (STATED) | MEASURED from the files |
|---|---|---|---|
| `torch.fist`, the three fingers on the grip | 0.65 | 0.75 | at 0.65 the four fingers lie -0.3, 2.1, 0.4 and -2.4 mm from the grip's skin (the grip 18 mm from its line); at 0.75 they are 8.8 to 10.7 mm INSIDE the grip |
| `torch.finger`, the first finger at rest | 0.5 | none given | 14.4 mm off the grip; pulled, it comes down to 0.65 (-0.3 mm) |
| `torch.thumb` | 1 | none given (thumb as the rest: 0.75) | at 1: 14 of its 168 points inside the torch, 5.4 mm at the deepest; at 0.75: 31 points, 11.2 mm |
| `torch.inHand`, the torch's foot in the glove's frame | -0.032, -0.076, -0.02 | the same | the palm's nearest point is 0.1 mm from the grip's skin; drawn 0 mm from the number in three poses |
| `fix.tipGlove`, the end of the open first finger | 0.021, 0.032, -0.110 | none given | the file's finger ends at 0.0207, 0.0321, -0.1101 (0.4 mm off); drawn 0.4 mm from what the night is given, in four poses. The stand-in's was 0, 0.032, -0.115 |

The thumb goes a little into the torch's head (5.4 mm at the deepest, MEASURED): seen in no picture I looked at; an open item of small weight.

Draw calls (MEASURED, setting quest, a two-eye picture with both gloves and the torch in view): 114 with, 107 without: 7 calls and 10,152 triangles for the two gloves and the torch together. The maker STATED 4 calls for the two gloves alone. With the block hands the same count was 147 with and 100 without at picture 46 of the probe (xr-37): the blocks were 47 calls, the gloves and the torch are 7. `tools/xrcalls.mjs` on fe755b1: 113 with, 106 without at picture 46; the budget of the setting quest is 200.

## Ruling 3 of mail 353: no light of its own

The reach glow of the hand that uses (it lit a little when a thing was in reach) is taken out for the glove. The stand-in keeps it, as the fallback. The short buzz of the left controller and the prompt in words remain. Whether a part is found without the glow: UNKNOWN until played in a headset (the lead's open item).

## R341, the dark glove

One still, made by `node tools/xrglove.mjs --shot <file>` (the place: `--dark 36,2.2,0`).

- Room: the **Workshop**. The body stood at map 36, 2.2, looking at the outer wall (north). Room light off (no room lit), flashlight off, the other hand low behind the body.
- The left glove open, upright, its back to the eyes; the middle of its grip 0.60 m from the eyes (MEASURED).
- Emulated Quest 3, 1,600 by 800, both eyes; the numbers are the left eye's, levels 0 to 255 (0.2126 R + 0.7152 G + 0.0722 B of the picture as drawn).
- How the glove's points were found: the same stand with the flashlight on the glove, once with and once without the hands; what differs is the glove (it throws no shadow). 8,124 points.

| | level, mean | red, green, blue |
|---|---|---|
| the glove | 5.6 (least 4.9, most 15.5) | 2.4, 5.7, 14.0 |
| the wall behind those same points (hands left out) | 13.0 | 6.6, 13.4, 28.4 |
| the wall within 12 points around the glove | 13.3 | |
| the glove under the flashlight (for scale) | 121.4 | |

- Fully black points in the glove: 0 of 8,124.
- 99 of 100 of the glove's points are 2 levels or more from the wall behind them; 96 of 100 are 4 or more. Along its outline, 91 of 100 of 634 points are 2 levels or more from the wall point next to them.
- Four times brighter (each of red, green, blue times 4, no higher than 255): the glove 22.3, the wall around it 53.2.

My word (LOOKED AT, both pictures in full): as drawn, the glove is a flat shape DARKER than the wall, blue as the wall is, at about 0.43 of the wall's level. Its outline is made out, faintly: four fingers, the thumb, the cuff. Nothing is made out inside the outline. Four times brighter it is a plain cut-out. So before an unlit wall the glove reads because it is darker than the wall, not lighter. The Tool bench low in the same picture is at level 5.7 (red, green, blue 2.5, 5.7, 14.3; MEASURED over its band), the glove at 5.6 (2.4, 5.7, 14.0): before that bench the glove would be 0.1 of a level from what lies behind it, which is not told apart. That is from the levels, not pictured (the still asked for was before the wall). In a real headset: UNKNOWN.

**The pale blue bar low in both pictures** (the lead's question): MEASURED with rays from the eye into the Workshop's own model (`public/rooms/workshop.glb`, in node, no browser). The dark band low in the picture is not the floor: it is the **Tool bench** (`work_bench`, oak, 0.9 m high, along the outer wall; rays beside the bar hit `workshop_wood` 0.74 m up). The bar is the **same plaster wall, seen through the open space under the bench's top**: rays through the bar hit `workshop_plaster` 0.27 to 0.34 m up, 2.45 m from the eye. Its level is 16.2, the wall above the bench 13.5 (MEASURED): it is the wall. The picture's scale for the rays was read off the bench's back edge in the picture.

## Labels

- MEASURED: every PASS line and number below; the table of numbers above (from the files, in node, and again in the emulated headset); the draw calls; the R341 levels; the bar; the built bytes; the five Film hashes.
- STATED: the maker's 0.75 and 4 draw calls. Not pictured, from MEASURED levels only: that the glove before the Tool bench would not be told from it.
- UNKNOWN: how a glove sits against a real hand on a real controller; whether the hold of the torch looks right to a player; whether the faint outline is enough in a real headset; whether a part is found without the reach glow. All until Brandon plays on the Quest 3.

## A correction to my mail of 12:31 AM (xrtest-37)

The `.md` I attached then carried a wrong block under "A leaf pushed by a hand": lines of other files (my script filled the block from a search that matched too much). The mail's own text was right. The file is corrected and attached again; the block now holds the eight lines of `out/work/leaf/run2.txt` (XRLEAF PASS 8 of 8).

## What waits on whom

- On the night: R318 and R319 (then R320 is mine), R331 (my plain buttons for J5 and J10, and now J6's four keys and J11's button of rooms-b-39, and the case door, its key (J7) and the tap's handle (J12) of rooms-b-40, follow the rooms' move lines when the night reads them; I take that when R331 is on build), R332 to R334.
- On the lead: R335 (rec178).
- On the rooms: R300, R302. On the Play settings builder: R303, R306, R307.
- With me: the whole xrtest on this tip (started after this mail; result LOW), xrfix lines 2 and balance on this tip with it; then throwing.
- Open, cause UNKNOWN: the slant of some words on a board (mail 306).

## The checks, word for word

All on the tip fe755b1 unless a line says another commit. One job at a time.

### smoke, determinism (2 samples), gate, build (`out/work/checks.sh`) on fe755b1

```
START 2:35:19 AM fe755b1
checks EXIT 0 WALL 180 s ENDED 2:38:19 AM
built script: 1309224 B dist/assets/index-DAoMpq9s.js
dist: 118875660 B
xrglove EXIT 0 WALL 89 s ENDED 2:39:48 AM
xrcalls EXIT 0 WALL 57 s ENDED 2:40:45 AM
xrfix1 EXIT 0 WALL 869 s ENDED 2:55:14 AM
SHORT ENDED 2:55:14 AM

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
PASS  file sizes  2743 tracked files, none over 50 MB
PASS  no keys or handles in the repo
PASS  free disk  5.9 GB free
PASS  configs  showcase.json and rules.json read
FAIL  branch  on 
GATE FAILED (1)
=== BUILD
dist/assets/sight-CJL0E-EX.u8          240.00 kB
dist/assets/nav-CZoCSs2C.json        1,415.53 kB │ gzip: 219.69 kB
dist/assets/index-DAoMpq9s.js        1,309.22 kB │ gzip: 380.72 kB

✓ built in 732ms
iwer files: 0
=== DONE
Tue Dec 15 09:38:19 UTC 2026
?? tools/_j4.mjs
?? tools/_j4b.mjs
?? tools/_j4c.mjs
?? tools/_xh.mjs
?? tools/_xrfixdo2.mjs
```

### tools/xrglove.mjs on the built game of fe755b1 (640 by 320)

```
PASS  the two gloves' files are the ones of their record (data/hands.json): hands/left.glb: 99344 bytes, sha256 df1b0b4257cd, as recorded; hands/right.glb: 99348 bytes, sha256 806355d47079, as recorded
PASS  the end of the open glove's first finger is where the numbers have it for a button (`fix.tipGlove`): the left glove: 0.0207, 0.0321, -0.1101 m in the hand's own frame, 0.4 mm from the number (0.021, 0.032, -0.11); the right glove, its mirror picture: -0.0207, 0.0321, -0.1101, 0.4 mm; the stand-in's finger ended at 0, 0.032, -0.115  (the middle of the points of the finger's last piece that lie within 4 mm of the furthest along it; passes within 1 mm)
PASS  the palm of the glove that holds the torch lies on the torch's grip (`torch.inHand`): the grip's skin is 18 mm from its line, and the grip 122 mm high under the head; its line stands at -0.032, -0.02 of the hand's frame, its foot 0.076 m under the palm's middle; the palm's nearest point is 0.1 mm from the grip's skin  (less than 0: inside the grip; passes within 2 mm either way)
PASS  closed as far as `torch.fist`, the four fingers lie on the grip: at 0.65 of a fist: index -0.3 mm, middle 2.1 mm, ring 0.4 mm, little -2.4 mm from the grip's skin; at the maker's 0.75 (given "from pictures only", not measured against a grip): index -10.7 mm, middle -8.8 mm, ring -10.4 mm, little -10.1 mm  (less than 0: inside the grip; passes within 4 mm either way)
PASS  with the trigger at rest the first finger is lifted off the grip (`torch.finger`), and comes down on it as the trigger is pulled: at 0.5: 14.4 mm off the grip; pulled, at 0.65: -0.3 mm  (passes between 5 and 30 mm off)
MEASURE  the thumb of the glove that holds the torch crosses the top of the grip: at `torch.thumb` 1, 14 of its 168 points are inside the torch, 5.4 mm at the deepest; at 0.75, 31 points, 11.2 mm (the head over the grip taken as 6 mm thicker than the grip)
PASS  the gloves are asked for as soon as the page knows the headset, once, and have come before VR is entered: the gloves: on; VR entered: false; the page asked for hands/left.glb 1 time and hands/right.glb 1 time; they were there 4.6 s after the game was ready  (nothing of the hands is fetched on a page with no headset: src/xr/index.js asks only when immersive VR is offered)
PASS  both gloves are in the first picture of the headset, so that their program is made at the start: the page counts the pictures of the headset its hands are set for: the left glove was first in picture 1, the right in picture 1 (0: in none yet; read after picture 9, the game at: title); drawn as gloves; where a controller is: left true, right true; from the press of Enter VR to that picture: 6584 ms on this machine, in software drawing  (a hand whose controller is not there yet is drawn once a metre behind the head, where neither eye sees it)
PASS  the fingers of the gloves follow the trigger and the grip: how far closed, 0 open to 1 a fist, the first finger and the three under it: the hand that uses, at rest 0 and 0; its trigger pulled 1 and 0; its grip pulled 0 and 1; the hand on the flashlight 0.5 and 0.65; its trigger pulled 0.65 and 0.65  (the hand on the flashlight is closed as far as the grip lets it (`torch.fist` 0.65), its first finger lifted (`torch.finger` 0.5) and down on the trigger)
PASS  the end of the first finger the night is given for a button is where that finger's end is drawn: the hand level, pointing ahead: 0.4 mm apart (116.5 mm from the middle of the grip); the hand turned 40 degrees to the right: 0.4 mm apart (116.5 mm from the middle of the grip); the hand rolled 60 degrees: 0.4 mm apart (116.5 mm from the middle of the grip); the hand turned 90 degrees to the left and rolled 30: 0.4 mm apart (116.5 mm from the middle of the grip)  (the drawn end is read from the glove's own points in the page (window.__gameXR.handsDrawn()); passes within 1.5 mm)
PASS  the torch's model stands in the glove that holds it where the numbers say (`torch.inHand`): the hand level, pointing ahead: its foot point at -0.032, -0.076, -0.02 of the glove's frame, 0 mm from the number; the hand turned 90 degrees to the left: its foot point at -0.032, -0.076, -0.02 of the glove's frame, 0 mm from the number; the hand turned 50 degrees to the right and rolled 40: its foot point at -0.032, -0.076, -0.02 of the glove's frame, 0 mm from the number  (the number: -0.032, -0.076, -0.02; the model's lens stays where the pointing ray starts; passes within 1 mm)
MEASURE  a two-eye picture with both gloves and the torch in view: 114 draw calls, 407923 triangles; the same picture with the hands left out: 107 and 397771; the hands and the torch: 7 calls, 10152 triangles (setting quest)
10 of 10 lines passed, 0 failed (iwer 2.9.2, Meta Quest 3; commit fe755b1; 88 s)
XRGLOVE PASS
```

### tools/xrglove.mjs from the source at 1,600 by 800, with the pictures and the R341 still (commit as the line says: the work tree of dddd1a6 before it was committed)

```
PASS  the two gloves' files are the ones of their record (data/hands.json): hands/left.glb: 99344 bytes, sha256 df1b0b4257cd, as recorded; hands/right.glb: 99348 bytes, sha256 806355d47079, as recorded
PASS  the end of the open glove's first finger is where the numbers have it for a button (`fix.tipGlove`): the left glove: 0.0207, 0.0321, -0.1101 m in the hand's own frame, 0.4 mm from the number (0.021, 0.032, -0.11); the right glove, its mirror picture: -0.0207, 0.0321, -0.1101, 0.4 mm; the stand-in's finger ended at 0, 0.032, -0.115  (the middle of the points of the finger's last piece that lie within 4 mm of the furthest along it; passes within 1 mm)
PASS  the palm of the glove that holds the torch lies on the torch's grip (`torch.inHand`): the grip's skin is 18 mm from its line, and the grip 122 mm high under the head; its line stands at -0.032, -0.02 of the hand's frame, its foot 0.076 m under the palm's middle; the palm's nearest point is 0.1 mm from the grip's skin  (less than 0: inside the grip; passes within 2 mm either way)
PASS  closed as far as `torch.fist`, the four fingers lie on the grip: at 0.65 of a fist: index -0.3 mm, middle 2.1 mm, ring 0.4 mm, little -2.4 mm from the grip's skin; at the maker's 0.75 (given "from pictures only", not measured against a grip): index -10.7 mm, middle -8.8 mm, ring -10.4 mm, little -10.1 mm  (less than 0: inside the grip; passes within 4 mm either way)
PASS  with the trigger at rest the first finger is lifted off the grip (`torch.finger`), and comes down on it as the trigger is pulled: at 0.5: 14.4 mm off the grip; pulled, at 0.65: -0.3 mm  (passes between 5 and 30 mm off)
MEASURE  the thumb of the glove that holds the torch crosses the top of the grip: at `torch.thumb` 1, 14 of its 168 points are inside the torch, 5.4 mm at the deepest; at 0.75, 31 points, 11.2 mm (the head over the grip taken as 6 mm thicker than the grip)
PASS  the gloves are asked for as soon as the page knows the headset, once, and have come before VR is entered: the gloves: on; VR entered: false; the page asked for hands/left.glb 1 time and hands/right.glb 1 time; they were there 6 s after the game was ready  (nothing of the hands is fetched on a page with no headset: src/xr/index.js asks only when immersive VR is offered)
PASS  both gloves are in the first picture of the headset, so that their program is made at the start: the page counts the pictures of the headset its hands are set for: the left glove was first in picture 1, the right in picture 1 (0: in none yet; read after picture 2, the game at: title); drawn as gloves; where a controller is: left true, right true; from the press of Enter VR to that picture: 8672 ms on this machine, in software drawing  (a hand whose controller is not there yet is drawn once a metre behind the head, where neither eye sees it)
PASS  the fingers of the gloves follow the trigger and the grip: how far closed, 0 open to 1 a fist, the first finger and the three under it: the hand that uses, at rest 0 and 0; its trigger pulled 1 and 0; its grip pulled 0 and 1; the hand on the flashlight 0.5 and 0.65; its trigger pulled 0.65 and 0.65  (the hand on the flashlight is closed as far as the grip lets it (`torch.fist` 0.65), its first finger lifted (`torch.finger` 0.5) and down on the trigger)
PASS  the end of the first finger the night is given for a button is where that finger's end is drawn: the hand level, pointing ahead: 0.4 mm apart (116.5 mm from the middle of the grip); the hand turned 40 degrees to the right: 0.4 mm apart (116.5 mm from the middle of the grip); the hand rolled 60 degrees: 0.4 mm apart (116.5 mm from the middle of the grip); the hand turned 90 degrees to the left and rolled 30: 0.4 mm apart (116.5 mm from the middle of the grip)  (the drawn end is read from the glove's own points in the page (window.__gameXR.handsDrawn()); passes within 1.5 mm)
PASS  the torch's model stands in the glove that holds it where the numbers say (`torch.inHand`): the hand level, pointing ahead: its foot point at -0.032, -0.076, -0.02 of the glove's frame, 0 mm from the number; the hand turned 90 degrees to the left: its foot point at -0.032, -0.076, -0.02 of the glove's frame, 0 mm from the number; the hand turned 50 degrees to the right and rolled 40: its foot point at -0.032, -0.076, -0.02 of the glove's frame, 0 mm from the number  (the number: -0.032, -0.076, -0.02; the model's lens stays where the pointing ray starts; passes within 1 mm)
MEASURE  a two-eye picture with both gloves and the torch in view: 114 draw calls, 407773 triangles; the same picture with the hands left out: 107 and 397621; the hands and the torch: 7 calls, 10152 triangles (setting quest)
MEASURE  (R341) the dark glove, the stand: the Workshop (workshop), at 36, 2.2 looking 0 degrees, its room light off (lit rooms: none); the flashlight off; the middle of the glove's grip 0.6 m from the eyes; drawn as gloves; window 1600 by 800
MEASURE  (R341) the dark glove, as drawn (levels 0 to 255; the left eye): the glove covers 8124 picture points; over them its level is 5.6 on average (least 4.9, most 15.5; red, green, blue 2.4, 5.7, 14), 0 of them fully black; the wall behind those same points, the hands left out: 13 (red, green, blue 6.6, 13.4, 28.4); the wall within 12 points around the glove: 13.3; 99 of 100 of the glove's points are 2 levels or more from the wall behind them, 96 of 100 4 or more; along its outline 91 of 100 of 634 points are 2 levels or more from the wall point next to them; under the flashlight the same points average 121.4
MEASURE  (R341) made four times brighter (each of red, green and blue times 4, no higher than 255): the glove 22.3, the wall around it 53.2 on average (the averages times 4)
MEASURE  (R341) pictures: out/work/glove/d-dark.jpg (as drawn), out/work/glove/d-dark-times4.jpg (four times brighter); for the count: out/work/glove/d-dark.png, out/work/glove/d-dark-nohands.png, out/work/glove/d-dark-lit.png, out/work/glove/d-dark-lit-nohands.png
MEASURE  picture out/work/glove/d-view.jpg, both eyes side by side: both gloves as the player sees them: the hand that uses open, the other on the torch; drawn as gloves; the room light on (dock)
MEASURE  picture out/work/glove/d-closed.jpg, both eyes side by side: the hand that uses closed (trigger and grip pulled), the trigger of the hand on the torch pulled; drawn as gloves; the room light on (dock)
MEASURE  picture out/work/glove/d-palm.jpg, both eyes side by side: the glove on the torch from the palm's side, the open glove beside it palm up; drawn as gloves; the room light on (dock)
MEASURE  picture out/work/glove/d-front.jpg, both eyes side by side: the glove on the torch from the front and from behind the fingers; the open glove from its back; drawn as gloves; the room light on (dock)
MEASURE  picture out/work/glove/d-back.jpg, both eyes side by side: the glove on the torch from the back of the hand; drawn as gloves; the room light on (dock)
10 of 10 lines passed, 0 failed (iwer 2.9.2, Meta Quest 3; commit 9cc0de5; 535 s)
XRGLOVE PASS
EXIT 0 WALL 536 s ENDED 1:00:56 AM
```

In that run the tool still wrote "the room light on (dock)" for all five pictures. LOOKED AT: the dock is lit in the first two (view, closed) and dark in the last three (palm, front, back): the trigger pulled for the picture "closed" is pulled at the switch and puts the light out. The tool now reads the lit rooms at each picture.

### tools/xrglove.mjs --light left, from the source (640 by 320)

```
PASS  the two gloves' files are the ones of their record (data/hands.json): hands/left.glb: 99344 bytes, sha256 df1b0b4257cd, as recorded; hands/right.glb: 99348 bytes, sha256 806355d47079, as recorded
PASS  the end of the open glove's first finger is where the numbers have it for a button (`fix.tipGlove`): the left glove: 0.0207, 0.0321, -0.1101 m in the hand's own frame, 0.4 mm from the number (0.021, 0.032, -0.11); the right glove, its mirror picture: -0.0207, 0.0321, -0.1101, 0.4 mm; the stand-in's finger ended at 0, 0.032, -0.115  (the middle of the points of the finger's last piece that lie within 4 mm of the furthest along it; passes within 1 mm)
PASS  the palm of the glove that holds the torch lies on the torch's grip (`torch.inHand`): the grip's skin is 18 mm from its line, and the grip 122 mm high under the head; its line stands at -0.032, -0.02 of the hand's frame, its foot 0.076 m under the palm's middle; the palm's nearest point is 0.1 mm from the grip's skin  (less than 0: inside the grip; passes within 2 mm either way)
PASS  closed as far as `torch.fist`, the four fingers lie on the grip: at 0.65 of a fist: index -0.3 mm, middle 2.1 mm, ring 0.4 mm, little -2.4 mm from the grip's skin; at the maker's 0.75 (given "from pictures only", not measured against a grip): index -10.7 mm, middle -8.8 mm, ring -10.4 mm, little -10.1 mm  (less than 0: inside the grip; passes within 4 mm either way)
PASS  with the trigger at rest the first finger is lifted off the grip (`torch.finger`), and comes down on it as the trigger is pulled: at 0.5: 14.4 mm off the grip; pulled, at 0.65: -0.3 mm  (passes between 5 and 30 mm off)
MEASURE  the thumb of the glove that holds the torch crosses the top of the grip: at `torch.thumb` 1, 14 of its 168 points are inside the torch, 5.4 mm at the deepest; at 0.75, 31 points, 11.2 mm (the head over the grip taken as 6 mm thicker than the grip)
PASS  the gloves are asked for as soon as the page knows the headset, once, and have come before VR is entered: the gloves: on; VR entered: false; the page asked for hands/left.glb 1 time and hands/right.glb 1 time; they were there 3.8 s after the game was ready  (nothing of the hands is fetched on a page with no headset: src/xr/index.js asks only when immersive VR is offered)
PASS  both gloves are in the first picture of the headset, so that their program is made at the start: the page counts the pictures of the headset its hands are set for: the left glove was first in picture 1, the right in picture 1 (0: in none yet; read after picture 7, the game at: title); drawn as gloves; where a controller is: left true, right true; from the press of Enter VR to that picture: 4573 ms on this machine, in software drawing  (a hand whose controller is not there yet is drawn once a metre behind the head, where neither eye sees it)
PASS  the fingers of the gloves follow the trigger and the grip: how far closed, 0 open to 1 a fist, the first finger and the three under it: the hand that uses, at rest 0 and 0; its trigger pulled 1 and 0; its grip pulled 0 and 1; the hand on the flashlight 0.5 and 0.65; its trigger pulled 0.65 and 0.65  (the hand on the flashlight is closed as far as the grip lets it (`torch.fist` 0.65), its first finger lifted (`torch.finger` 0.5) and down on the trigger)
PASS  the end of the first finger the night is given for a button is where that finger's end is drawn: the hand level, pointing ahead: 0.4 mm apart (116.5 mm from the middle of the grip); the hand turned 40 degrees to the right: 0.4 mm apart (116.5 mm from the middle of the grip); the hand rolled 60 degrees: 0.4 mm apart (116.5 mm from the middle of the grip); the hand turned 90 degrees to the left and rolled 30: 0.4 mm apart (116.5 mm from the middle of the grip)  (the drawn end is read from the glove's own points in the page (window.__gameXR.handsDrawn()); passes within 1.5 mm)
PASS  the torch's model stands in the glove that holds it where the numbers say (`torch.inHand`): the hand level, pointing ahead: its foot point at -0.032, -0.076, -0.02 of the glove's frame, 0 mm from the number; the hand turned 90 degrees to the left: its foot point at -0.032, -0.076, -0.02 of the glove's frame, 0 mm from the number; the hand turned 50 degrees to the right and rolled 40: its foot point at -0.032, -0.076, -0.02 of the glove's frame, 0 mm from the number  (the number: -0.032, -0.076, -0.02; the model's lens stays where the pointing ray starts; passes within 1 mm)
MEASURE  a two-eye picture with both gloves and the torch in view: 114 draw calls, 407773 triangles; the same picture with the hands left out: 107 and 397621; the hands and the torch: 7 calls, 10152 triangles (setting quest)
MEASURE  (R341) the dark glove, the stand: the Workshop (workshop), at 36, 2.2 looking 0 degrees, its room light off (lit rooms: none); the flashlight off; the middle of the glove's grip 0.6 m from the eyes; drawn as gloves; window 640 by 320
MEASURE  (R341) the dark glove, as drawn (levels 0 to 255; the left eye): the glove covers 1347 picture points; over them its level is 5.9 on average (least 5, most 15.7; red, green, blue 2.6, 6, 14.6), 0 of them fully black; the wall behind those same points, the hands left out: 13.1 (red, green, blue 6.7, 13.4, 28.5); the wall within 5 points around the glove: 13.1; 97 of 100 of the glove's points are 2 levels or more from the wall behind them, 93 of 100 4 or more; along its outline 86 of 100 of 230 points are 2 levels or more from the wall point next to them; under the flashlight the same points average 121.9
MEASURE  (R341) made four times brighter (each of red, green and blue times 4, no higher than 255): the glove 23.4, the wall around it 52.6 on average (the averages times 4)
MEASURE  (R341) pictures: out/work/glove/e-dark.jpg (as drawn), out/work/glove/e-dark-times4.jpg (four times brighter); for the count: out/work/glove/e-dark.png, out/work/glove/e-dark-nohands.png, out/work/glove/e-dark-lit.png, out/work/glove/e-dark-lit-nohands.png
MEASURE  picture out/work/glove/e-view.jpg, both eyes side by side: both gloves as the player sees them: the hand that uses open, the other on the torch; drawn as gloves; at this picture the room lights on: dock; the flashlight on
MEASURE  picture out/work/glove/e-closed.jpg, both eyes side by side: the hand that uses closed (trigger and grip pulled), the trigger of the hand on the torch pulled; drawn as gloves; at this picture the room lights on: dock; the flashlight off
MEASURE  picture out/work/glove/e-palm.jpg, both eyes side by side: the glove on the torch from the palm's side, the open glove beside it palm up; drawn as gloves; at this picture the room lights on: none (the light of the dock, put on at its switch, had gone out again); the flashlight on
MEASURE  picture out/work/glove/e-front.jpg, both eyes side by side: the glove on the torch from the front and from behind the fingers; the open glove from its back; drawn as gloves; at this picture the room lights on: none (the light of the dock, put on at its switch, had gone out again); the flashlight on
MEASURE  picture out/work/glove/e-back.jpg, both eyes side by side: the glove on the torch from the back of the hand; drawn as gloves; at this picture the room lights on: none (the light of the dock, put on at its switch, had gone out again); the flashlight on
10 of 10 lines passed, 0 failed (iwer 2.9.2, Meta Quest 3; commit 9cc0de5; 189 s)
HANDS    the flashlight was in the LEFT hand (?xrlight=left): "the hand that uses" was the RIGHT controller and "the hand on the torch" the LEFT controller
XRGLOVE PASS
EXIT 0 WALL 189 s ENDED 1:04:29 AM
```

### tools/xrfix.mjs, the first night (lines 1), on fe755b1

```
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the left hand grips the lever and lifts it, and the rules have it fixed: 3 s of the night from the grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second); the hand's grip 0 cm from the handle when it closed, never more than 2 cm from it while it lifted; before the grip, the left trigger held 1 s with the hand at the handle: 0 s worked; a grip closed 0.3 m away and brought to the handle closed: 0 s worked; the body moved 0 mm; the lever was drawn at 0 % of its way up when broken and at 100 % after the fix; the game's prompt, shown on the board: "Open the panel and throw the big lever back up (3.0 s)"  (the lever's handle goes 0.31 m up; emulated hand, 3 steps of the game a picture)
PASS  J5 (dock, "Hold the hoist button until the door is down"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 6 s of the night from the first push to fixed, beside the rules' 6 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the cap is out again; the game's prompt, shown on the board: "Hold the hoist button until the door is down (6.0 s)"  (the button's cap is 8.8 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J10 (lobby, "Hold silence, then reset"): the left hand's first finger pushes the 2 buttons in, each in its turn, and holds them, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 2, not lit: it went in 1 cm, 0 s worked; the body moved 0 mm; after the fix the caps are out again; the game's prompt, shown on the board: "Hold silence, then reset (5.0 s)"  (the button's cap is 6 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J11 (office, "Restart the recorder and wait for it to boot"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 8 s of the night from the first push to fixed, beside the rules' 8 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the cap is out again; the game's prompt, shown on the board: "Restart the recorder and wait for it to boot (8.0 s)"  (the button's cap is 7 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J6 (armour, "Key in the reset on the wall panel"): the left hand's first finger pushes the 4 buttons in, each in its turn, and holds them, and the rules have it fixed: 4 s of the night from the first push to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2, 3, 4; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 4, not lit: it went in 1 cm, 0 s worked; the body moved 0 mm; after the fix the caps are out again; the game's prompt, shown on the board: "Key in the reset on the wall panel (4.0 s)"  (the button's cap is 5.2 cm across and goes in 1.5 cm; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J12 (rest, "Turn the tap off"): the left hand grips the tap and the wrist turns it, and the rules have it fixed: 2 s of the night from the grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second); the hand turned 84.75 degrees with the clock, the tap 90; the grip 3 cm from the tap when it closed, never more than 3 cm from it while it turned; before the grip, the left trigger held 1 s with the hand at the tap: 0 s worked; a grip closed 0.3 m away and brought to the tap closed: 0 s worked; the body moved 0 mm; the tap's pointer was drawn at 0 degrees when broken and at 90 after the fix; the game's prompt, shown on the board: "Turn the tap off (2.0 s)"  (the tap is 7 cm across; the hand may be 8 degrees behind it; emulated hand, turned about the middle of its grip, 3 steps of the game a picture)
PASS  J3 (workshop, "Hold the reset, then turn the dial back"): the left hand's first finger holds the button in, then its grip turns the dial, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second; the hand's way from the button to the dial is in it); the parts lit and worked in this order: 1, 2; the hand took the dial when 3 s were worked, and turned 83.62 degrees against the clock, the dial 90; before the push, the left trigger held 1 s with the finger in front of the button: 0 s worked; the grip closed on the dial while the button was lit: no hold, 0 s worked; the body moved 0 mm; the dial's pointer was drawn at 90 degrees when broken and at 0 after the fix, the cap out again; the game's prompt at the start, shown on the board: "Hold the reset, then turn the dial back (5.0 s)"  (the button's part is the first 3 s of the count, the dial's the rest; emulated hand, 3 steps of the game a picture)
PASS  J4 (storage, "Turn the wheel valve shut with both hands"): both hands grip the wheel's rim and go round with it, and the rules have it fixed; the right hand keeps the flashlight: 6 s of the night from the two grips to fixed, beside the rules' 6 s for this fault (the rules count four times a second); the left hand went 121 degrees round the hub, the right 129.72, the wheel 120; the grips 0 and 1.8 cm from the rim when they closed, never more than 5.3 cm from it; the flashlight stayed on (0 pictures dark of 117), its light started never more than 5.2 cm from the middle of the right grip, and went 27 cm with that hand (the rim's way straight across: 27.7 cm); before the grips, the left trigger held 1 s with both hands at the rim: 0 s worked; the left grip alone closed on the rim 1 s: 0 s worked; the right grip alone 1 s: 0 s worked; the body moved 0 mm; the wheel was drawn at 0 degrees when broken and at 120 after the fix; the game's prompt, shown on the board: "Turn the wheel valve shut with both hands (6.0 s)"  (the wheel is 32 cm across; a hand holds within 10 cm of the rim and may be 8 degrees behind the wheel; the right grip does nothing else in the game; emulated hands, 3 steps of the game a picture)
PASS  J2 (staff, "Lift the handset, listen, hang up"): the left grip takes the handset to the ear, holds it there and hangs it up, and the rules have it fixed: 4 s of the night from the grip to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the stages in which the hand's doing counted, in their order: lift, listen, back; the hand came within 12.4 cm of the middle of the head (the ear: within 25 cm), and the handset was drawn with it up to 72.5 cm from its hook; the grip 0 cm from the handset when it closed; before the grip, the left trigger held 1 s with the hand at the handset: 0 s worked; a grip closed 0.3 m away and brought to the handset closed: 0 s worked; the body moved 0 mm; after the fix the handset is on its hook; the game's prompt at the start, shown on the board: "Lift the handset, listen, hang up (4.0 s)"  (lifting is the first 1 s of the count, listening to 3 s, hanging up the rest; emulated hand, held 12 cm beside the middle of the head, 3 steps of the game a picture)
PASS  J7 (antiq, "Swing the case door shut and turn the key"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the case door swung 30 degrees, its handle 26.9 cm straight across, then the key turned 90 degrees (the hand 71.25); the grip 0 cm from the first handle when it closed, never more than 14.5 cm from a handle while it held; the hand took the key when 2 s were worked; before the grip, the left trigger held 1 s with the hand at the case door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the key while the case door was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Swing the case door shut and turn the key (3.0 s)"  (the case door's part ends at 2 s of the count, the key's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
PASS  J8 (paintings, "Reach up, pull it shut, drop the latch"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the window went 26 cm, then the latch went 8 cm; the grip 0 cm from the first handle when it closed, never more than 14.2 cm from a handle while it held; the hand took the latch when 2 s were worked; before the grip, the left trigger held 1 s with the hand at the window: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the latch while the window was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Reach up, pull it shut, drop the latch (3.0 s)"  (the window's part ends at 2 s of the count, the latch's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
PASS  J9 (sculpture, "Open the amp cupboard and pull the plug"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 2 s of the night from the first grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the cupboard door swung 90 degrees, its handle 35.4 cm straight across, then the plug went 12 cm; the grip 0 cm from the first handle when it closed, never more than 28.9 cm from a handle while it held; the hand took the plug when 1 s were worked; before the grip, the left trigger held 1 s with the hand at the cupboard door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the plug while the cupboard door was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Open the amp cupboard and pull the plug (2.0 s)"  (the cupboard door's part ends at 1 s of the count, the plug's part ends at 2 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
12 of 12 lines passed, 0 failed, the first night alone (iwer 2.9.2, Meta Quest 3; commit fe755b1; 868 s)
XRFIX LINES 1 PASS
```

### tools/xrhands.mjs on af979ef (the same work on build e589302; the merges since changed no file of src/xr; 1,593 s)

```
PASS  every fault is fixed by the left trigger held with the hand at it, or by the hand itself where it has a piece to work: 12 of 12 (J1 by the grip on its lever, 3 s from the first touch to fixed; J2 by handset, 4 s from the first touch to fixed; J3 by the finger on its button, then the grip on its dial, 5 s from the first touch to fixed; J4 by both grips on its wheel, 6 s from the first touch to fixed; J5 by the finger on its button, 6.25 s from the first touch to fixed; J6 by the finger on its button, 4 s from the first touch to fixed; J7 by moves, 3 s from the first touch to fixed; J8 by moves, 3 s from the first touch to fixed; J9 by moves, 2 s from the first touch to fixed; J10 by the finger on its button, 5 s from the first touch to fixed; J11 by the finger on its button, 8.25 s from the first touch to fixed; J12 by the grip on its knob, turned by the wrist, 2 s from the first touch to fixed; the others by the trigger); the work the rules counted: 51 s in all (J1 3 s, J2 4 s, J3 5 s, J4 6 s, J5 6 s, J6 4 s, J7 3 s, J8 3 s, J9 2 s, J10 5 s, J11 8 s, J12 2 s)  (all 12 break in the first 13 s of this page's long night; the rules say each fixed (night().faults) and the game tells it once (fault fixed); the body did not move while the trigger was held or the hand worked; a fault of the table fix.jobs (src/xr/numbers.js) is not the trigger's: tools/xrfix.mjs tries those in full)
PASS  every light switch answers the left trigger with the hand at it: 16 of 16: 15 lit their room (14 of the 14 rooms with a switch were lit by hand), 1 put the light of a lit room out (switch 7, corridor); switch 8 (corridor) was used once its room's breaker had rested, 18.2 s of the night later  (a switch passes when the rules did what the board in the headset promised (light on, light off) and the game told it once, and the line when every room with a switch was lit by one; a room with more than one switch is lit by its first and put out by its next; a room's breaker rests 45 s after its light went out (config/rules.json))
PASS  every lure is set going by the left trigger with the hand at it: 2 of 2: Radio on the bench (N8) for 15 s, Bell on the ticket desk (N27) for 0.25 s  (the game tells it once (lure starts) with the seconds the rules give that lure)
PASS  every thing to throw is taken up by the grip with the hand at it, and thrown by the hand's swing: 9 of 9: thrown N3 3.9 m, N7 3.9 m, N10 2.8 m, N12 0.8 m, N16 3.9 m, N21 3.9 m, N26 3.9 m, N29 3.5 m, N31 1.7 m; N10 (Mugs on the table) may be taken with the hand within 0.7 m of it: the hand was 0.67 m from it, held out 0.58 m from the middle of the body, the body 1.25 m from it  (the game holds it after the grip, the hand is empty after the swing, and the game tells once where it came down (landed))
PASS  a thing standing on the floor is knocked over by a real step: Pallet jack (N1): the body stood 0.85 m from it; the head stepped 0.7 m toward it; the game's body walked 0.68 m after the head (sneak for 11 steps, then walk for 3 steps, then run for 6 steps) and came within 0.17 m of it; the game told: knocked N1; it is drawn: fallen; the play space moved 0 mm  (no stick is touched: only the head moves, and the body follows it (src/xr/body.js); the rules knock a thing at a walk or a run, never at a sneak)
PASS  every hiding spot is got into and out of by the left hand on its edge: the trigger with the hand at the spot took nobody in at 23 of 23; the grip closed on the edge at most 0 cm from it; by kind getting in: shut 12, soft 7, take 4; 23 of 23 over 3 nights; night 1: 16 got into (16 open, shut: H1 H4 H12 H14 H18 H19 H21); night 2: 6 got into (16 open, shut: H2 H3 H5 H11 H13 H17 H19); night 3: 1 got into (16 open, shut: H1 H4 H12 H13 H17 H20 H21)  (a spot is used in the first night that has it open; in: the game's body is hidden, the rules have it in that spot and the game tells it once (in hiding); out: the body is free on open floor, the rules have it in no spot and the game tells it once (out of hiding); which spots a night shuts was worked out beforehand from the rules: the page had the same in every night)
PASS  in every hiding spot the eye is at the spot's own height, whatever the player's (R250): the head 1.7 m over the play space's floor: 23 of 23; the spot's eye height 1.62 m in 20 (H3 H5 H6 H7 H8 H10 H11 H13 H15 H16 H17 H20 H22 H23 H1 H4 H12 H18 H21 H19): the eye at most 0 mm from it, the rig lowered by 0.08 m, the left hand 0.904 m and the right hand 1.047 m over the game's floor at the lowest; 1.48 m in 1 (H14): the eye at most 0 mm from it, the rig lowered by 0.22 m, the left hand 0.764 m and the right hand 1.28 m over the game's floor at the lowest; 1 m in 1 (H9): the eye at most 0 mm from it, the rig lowered by 0.7 m, the left hand 0.284 m and the right hand 0.8 m over the game's floor at the lowest; 0.3 m in 1 (H2): the eye at most 0 mm from it, the rig lowered by 1.4 m, the left hand 0.093 m and the right hand 0.2 m over the game's floor at the lowest; the head's own 0.1 m up in there moves the eye 0.1 m, at most 0 mm off, with the rig where it was, the picture then clear but in 1 (H2: darkness 0.46), and clear again with the head back; out again the eye is at most 0 mm from the head's own height; pictures in which the rig's height changed for a spot: 46, of them not wholly black: 0  (the spot's eye height: the spot's own where the data gives one, else the rules' standing eye 1.62 m in a spot to stand in and their crouching eye 1 m in any other; read half a second after the body is in, and half a second after it is out; within 1 mm)
PASS  while a hiding spot has the rig lowered, no hand and no light of the flashlight is under the game's floor: the head 1.7 m over the play space's floor: 23 of 23; the rig was lowered in 23: the lowest point of a hand's shape in there 0.05 m over the game's floor at the least (the hands' floor: 0.05 m), the flashlight's light 0.2 m at the least; a hand was drawn over where the controller is in 1 (H2: left by 0.509 m, right by 0.1 m); pictures in a spot with the light under the floor: 0, steps in which the rules were given a beam from under it: 0; out again both hands' shapes are at most 0 mm from where they were before getting in, in the headset's own space, and none is drawn over its controller  (the hands where this tool holds them: the left at the spot, 1.0 m over the play space's floor, the right where the emulator leaves it; the lowest point is of the shape as drawn (every corner of every block of it); read half a second after the body is in, and half a second after it is out; only the height is held, and over the hands' floor a hand is where the controller is)
PASS  a hiding spot shut for the night says so on the board and takes nobody in: 21 of 21 tries over 3 nights (14 different spots); the board said, for one: "Crate with a loose side: nailed shut"  (the left trigger with the hand at it: the body stays free and the game tells no hiding)
PASS  each night starts on the trigger at the title, and a night that runs out comes back to the title: 3 of 3 nights started; 2 of 2 short nights ran out to 6 AM and came back to the title (night 1, 156 s: "Night 1: 6 AM came with 0 of 3 faults fixed. The doors stayed chained."; night 2, 86 s: "Night 2: 6 AM came with 0 of 3 faults fixed. The doors stayed chained.")  (the short nights are as long as their hiding spots need and the last is 36000 s, for this page only; the game's night is 720 s)
PASS  no page error: 0 errors
11 of 11 checks passed, 0 failed
XRHANDS PASS
```

### tools/xrcalls.mjs on fe755b1

```
MEASURE  the flashlight in the hand at the start of the night: the model (the copy torch of src/world/copies.js), its foot point at 22.546, 1.35, 37.295 in the world
MEASURE  the title, one picture for two eyes (setting quest, both hands shown: true): 68 draw calls with the two hands and the flashlight's shape drawn (112,282 triangles), 61 with them left out (102,130 triangles): the hands are 7 draw calls; drawn again with the hands: 68; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the start of the night, one picture for two eyes (setting quest, both hands shown: true, the flashlight on): 114 draw calls with the two hands and the flashlight's shape drawn (418,227 triangles), 107 with them left out (408,075 triangles): the hands are 7 draw calls; drawn again with the hands: 114; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the same place, the head turned 90 degrees: 66 draw calls with the two hands and the flashlight's shape drawn (112,182 triangles), 59 with them left out (102,030 triangles): the hands are 7 draw calls; drawn again with the hands: 66; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the same place, the head turned 180 degrees: 104 draw calls with the two hands and the flashlight's shape drawn (147,086 triangles), 97 with them left out (136,934 triangles): the hands are 7 draw calls; drawn again with the hands: 104; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the same place, the head turned 270 degrees: 110 draw calls with the two hands and the flashlight's shape drawn (227,036 triangles), 103 with them left out (216,884 triangles): the hands are 7 draw calls; drawn again with the hands: 110; the budget of the setting quest is 200: within with the hands, within without
MEASURE  the view of picture 46 of the probe's lap of 60 (the body at 24.93, 33.78 on the map, looking 83.7 degrees, the head at 1.62 m), in the night as it starts, one picture for two eyes (the flashlight on): 113 draw calls with the two hands and the flashlight's shape drawn (166,118 triangles), 106 with them left out (155,966 triangles): the hands are 7 draw calls; drawn again with the hands: 113; the budget of the setting quest is 200: within with the hands, within without
XRCALLS DONE (iwer 2.9.2, Meta Quest 3; commit fe755b1; 57 s)
```

### tools/xrleaf.mjs on e9441ca (the same work on build 60e947a; the merge of build ec7db9e since changed no file under src/)

```
PASS  D5, the fire panel fault on, the body 1.4 m from the plane and both hands held back: the pair stays shut: leaves 0 and 0 degrees through 45 steps; the eye 1.4 m from the plane, the hand that uses 1.3 m, the hand of the flashlight 1.3 m (the rule's near: 1 m)
PASS  the hand that uses (the left) alone held out to the shut pair swings both leaves 90 degrees away from the player, in the rule's time: the night was given the hand 0.85 m from the plane and 0.2 m beside the middle of the opening (the other hand 1.3 m, the eye 1.4 m; near 1 m); the leaves first moved 1 step after the hand was put there and stood at -90 and -90 degrees 0.25 s after it (the rule's open: 0.25 s; the bar: 0.25 s and 0.05 s); push -1; the hand 0.74 m from the head
PASS  the hand that uses (the left) drawn back: the pair shuts again, in the rule's time: the night was given the hand 1.3 m from the plane; the leaves began to shut 1 step after the hand was drawn back and were shut 0.6 s after it (the rule's shut: 0.6 s; the bar: 0.6 s and 0.05 s)
PASS  the hand of the flashlight (the right) alone held out to the shut pair swings both leaves 90 degrees away from the player, in the rule's time: the night was given the hand 0.85 m from the plane and 0.2 m beside the middle of the opening (the other hand 1.3 m, the eye 1.4 m; near 1 m); the leaves first moved 1 step after the hand was put there and stood at -90 and -90 degrees 0.25 s after it (the rule's open: 0.25 s; the bar: 0.25 s and 0.05 s); push -1; the hand 0.74 m from the head
PASS  the hand of the flashlight (the right) drawn back: the pair shuts again, in the rule's time: the night was given the hand 1.3 m from the plane; the leaves began to shut 1 step after the hand was drawn back and were shut 0.6 s after it (the rule's shut: 0.6 s; the bar: 0.6 s and 0.05 s)
PASS  a hand held as near the plane but beside the opening pushes nothing: the night was given the hand 0.85 m from the plane and 0.95 m beside the middle of the opening (half the opening 0.7 m and the rule's beside 0.1 m: 0.8 m); leaves 0 and 0 degrees through 45 steps
PASS  a hand held in the opening's width but just further from the plane than the rule's near pushes nothing: the night was given the hand 1.1 m from the plane and 0.2 m beside the middle (near 1 m); leaves 0 and 0 degrees through 45 steps
PASS  through all of it the body stood where it was stood, and no sound of a door was made for a hand: the body 0 cm from where it was stood (55, 11.67); sounds of a door: none
8 of 8 lines passed, 0 failed (iwer 2.9.2, Meta Quest 3; commit e9441ca; 219 s)
XRLEAF PASS
```

## Not run on this tip before the bundle

- xrfix lines 2 (the second night) and `npm run balance`: they run with the whole xrtest after this mail; no file of the rules is changed by the bundle. Their result comes LOW.
- xrhands was not run again after the merges of build e589302 to the tip (it takes 27 minutes); the whole xrtest holds its lines.
- xrleaf was not run again after the merge of build ec7db9e (rooms-b-40, check-108: no file under src/).

## The pictures (1,600 by 800, JPG, looked at in full)

1. "… the two gloves in a lit room, the right one on the flashlight": the dock, its light on; the hand that uses open at the left, the glove on the torch at the right; the light switch's stand-in box between them.
2. "… the glove holding the flashlight seen from the palm, in the dark": the dock dark again, the flashlight on, turned to the left so that it lights the open glove; the fingers round the grip, the torch's foot under the fist.
3. "… the left glove outside the beam before an unlit wall, as drawn": R341.
4. "… four times brighter": R341, each of red, green and blue times 4.

Other pictures made and looked at, not attached: closed (the left glove a fist), front, back (the back of the hand on the torch, the thumb over the grip), and the same set with the flashlight in the left hand at 640 by 320.
