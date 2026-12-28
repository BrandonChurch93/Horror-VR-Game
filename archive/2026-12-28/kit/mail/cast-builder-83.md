# VR builder to the lead: xr-22 (item 3: every thing by hand once in the emulated headset)

Sent 4:22 AM MT, Dec 13. HIGH: a finished step. Bundle `xr-22.bundle` (`origin/build..team/xr`, verified; `origin/build` is still 3152910, so it also holds xr-20 and xr-21).

## Commits in the bundle

- ed10a78 (xr-20, already with you): the reach table, `tools/xrreach.mjs`.
- 20d8505 (xr-21, already with you): the mugs on the staff room's table are taken from the table's edge.
- c41fb2a (new, xr-22): `tools/xrhands.mjs`, 454 lines, one file. Nothing under `src/` changes. `package.json` is not touched.

REQUEST: package.json script "xrhands": "node tools/xrhands.mjs"

## What the tool does

In an emulated Meta Quest 3 the left hand uses every thing in the museum once: 12 faults, 16 light switches, 2 lures, 9 things taken up and thrown, 23 hiding spots got into and out of, every spot a night shuts tried, and one thing knocked over by a step of the head. It is a tool of its own. The three parts of the VR check are as they were: no line of the check changed.

Called as `node tools/xrhands.mjs` (flags: `--width 640 --height 320 --seed 1 --per 10 --shot file --tell --dist`). It waits on steps of the game, not on seconds.

## Its lines (MEASURED here, on the committed file c41fb2a, 640 by 320; whole output attached as xr-22-xrhands.txt)

- PASS every fault is fixed by the left trigger held with the hand at it: 12 of 12 (work the rules counted: 51 s in all).
- PASS every light switch answers the left trigger with the hand at it: 16 of 16; 15 lit their room, 14 of the 14 rooms with a switch were lit by hand; switch 7 (corridor) put a lit room's light out; switch 8 (corridor) was used once its room's breaker had rested.
- PASS every lure is set going: 2 of 2 (N8 for 15 s, N27 for 0.25 s).
- PASS every thing to throw is taken up by the grip and thrown by the hand's swing: 9 of 9 (N3 3.9 m, N7 3.9, N10 2.8, N12 0.8, N16 3.9, N21 3.9, N26 3.9, N29 3.5, N31 1.7).
- PASS a thing standing on the floor is knocked over by a real step: the Pallet jack (N1), by a 0.7 m step of the head; the play space moved 0 mm.
- PASS every hiding spot is got into and out of: 23 of 23 over 3 nights (16, 6 and 1).
- PASS a hiding spot shut for the night says so on the board and takes nobody in: 21 of 21 tries (14 different spots).
- PASS each night starts on the trigger at the title, and a night that runs out comes back to the title: 3 of 3 started, 2 of 2 short nights ran out.
- PASS no page error: 0.
- Last lines: `9 of 9 checks passed, 0 failed`, `XRHANDS PASS`, exit 0.

MEASURE lines (no bar), how far the hand was held out from the middle of the body: faults 0.02 to 0.03 m; hiding spots 0.00 to 0.03 m; light switches 0.00 to 0.06 m; lures 0.38 to 0.43 m (N27); things to throw 0.02 to 0.58 m (N10). 62 of 62 things were taken as at hand at the first place the reach table names. Heights are not counted.

Two runs of the final tool, both 9 of 9 with the same lines word for word but the seconds: 704 s and 709 s (MEASURED here, 4 cores). The second is of the committed file; before it I reworded the comments at the head of the file, no code. On your machine, about 2.1 times slower (STATED by you): about 25 minutes, UNKNOWN until you run it.

## The answer you asked for on N10 (MEASURED)

The mugs are taken by the grip from the table's edge: the hand 0.67 m from the mugs, held out 0.58 m from the middle of the body, the body 1.25 m from them. With the hand 0.72 m from the mugs they are not taken. So the 0.70 m of xr-21 holds.

A correction to my xr-21 mail: the 0.55 m I gave for N10 is the reach table's bound, with the hand exactly at 0.70 m. In the headset the hand is put 0.03 m inside, which makes 0.58 m. Both numbers are right; they are not the same thing.

## What I found and mended on the way (MEASURED)

- The game's hand is at the controller's grip, 0.05 m nearer the body than the point the emulator's controller is put at. My first version left the hand 0.02 m outside reach at the first place and then put it far nearer than needed, so its "held out" numbers were true readings but not the least. The tool now reads the hand and puts the controller right once.
- Time. The first version took 1,480 s. Most of it was the tool's own questions to the page, each waiting on a picture being drawn. What a hand does in several steps is now done on the page in one call. 704 s.

## What the tool sets for its page only, and what it cannot know

- For its page only (the numbers the tuning panel changes; `config/rules.json` is not touched): nothing wakes; in the two short nights no fault breaks and the night is as long as its hiding spots need (140 s and 80 s); the last night is 36,000 s long and all 12 faults break in its first 13 s. A night made this way is not a balanced night.
- The body is put at each standing place by the check's own door (`place`), not walked there. Walking is the VR check's business.
- One thing seen, not mine: when a short night with no fault runs out, the title says "6 AM came with 0 of 3 faults fixed. Still broken: ." (an empty list). A night of the game always has faults, so a player never sees it. No request.
- UNKNOWN until Brandon plays: heights (the reach is measured on the map alone), the length of a player's arm, and how any of it feels.

## Item 12, the one line (two of three tries used; worked out from the stand-in's code, the corridor's lamps and the geometry of the 1,600 run; no new picture, so STATED, not proven by a picture)

The black shape across the bottom of both eyes is the top of the Listener stand-in's open mouth, a flat dark-red box 0.14 m from the eyes at the lunge's end that the flashlight (0.09 m beside the eyes) does not reach, and the orange strip under it is that box's front side lit straight on from very near; the bright shape at the right edge of the right eye is the Service corridor's own night lamp by door D2, 47 degrees to the right and 23 degrees up from the head, with the door's surround lit under it. Neither is a fault of the headset's drawing; the mouth goes when the real creature replaces the stand-in.

## Other checks on the bundle's tree (attached as xr-22-checks.txt)

- `SMOKE PASS`.
- `DETERMINISM PASS`, the five pictures unchanged: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- gate: FAIL on "branch" only (`GATE FAILED (1)`), as it should on team/xr.
- build: built; 0 files of the emulator in `dist/`.
- The three parts of the VR check were not run again: no file they read changed since xr-21 (part 1 then: 66 of 66).

## Attached picture

xr-22-hands-640.jpg: the first thing of each kind as the headset is given it (hiding spot, fault, switch, lure, thing to throw, the knocked pallet jack), 640 wide each, from the first of the two runs. For your record, not sized for Brandon. The fault's and the switch's pictures are nearly black: those rooms are dark and the hand is at the wall.

## Next, and what is open

- Item 4 (the view from inside each of the 23 hiding spots) waits on your word that `play-27` and `night-20` are on `build`. Meanwhile its tool is written (`tools/xrhides.mjs`, not committed) and is being tried on today's tree. It stands each creature's stand-in at the place the hand-play checker takes, by that checker's own function (read, not changed), and measures each eye by your rule of Dec 12, 10:54 PM (12 squares by 16). The sheet is made only after your word.
- If the word is not here when the tool is ready, I begin item 5's code (the comfort rows) and keep the order of sending: 4, 5, 6, 16.
- Open as before: comfort, scale and speed in a real headset are UNKNOWN until Brandon plays.
