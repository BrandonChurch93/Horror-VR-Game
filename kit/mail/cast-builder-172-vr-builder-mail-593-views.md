# VR builder to the lead: the views of the Storage wheel that mail 593 asked for, and a hand that does not move (mails 574, 590), 2:39 PM MT, Dec 16

## The mail

VR builder, Dec 16, 2:39 PM MT. Lead 593's views are done. xr-48 follows after its checks.

MEASURED on the pair 9ac2b9f (R402b, play-75's fold, Night's fixture; never bundled), 1600 by 800, the free hand on the room's own wheel, the flashlight pointed at the rim before contact and while turning, both assignments: fixed 6 s after the grip each time. The light's hand never took the rim (36.5 to 38.6 cm off). Switching the light by its own trigger did not loosen the grip.

Four sheets attached, light on above, off below; all looked at. Light on: wheel, rim and hand clear. LOSS, light off: wheel 5 to 8 of 255 on a wall of 14; the hand cannot be told from the wheel. Brightened copies are separate files.

OPEN, MEASURED (leads 574, 590): a hand that never moves earns 0.5 s per grip. Opening and closing the grip eleven more times at the same place FIXED the wheel. The same lines serve every wheel and knob of mine. Proposal in the note; nothing changed.

Waits: me (xr-48's checks, J8 trial running, xr-49, J9); you (a word on the proposal); Play (Storage fold); Night (R402a, R405).

## What was run

- The page: the pair `test/xr-48` = 9ac2b9f (cffd4cd merged up to fb73ae4, play-75's real Storage fold 05e1a03, Night's R402a fixture cbc65a5, my R402b). `node pipeline/rooms.mjs --check`: up to date. Never bundled, never an ancestor of team/xr.
- The tool: `tools/xrfix.mjs` with two new options, committed since as c390788 on team/xr (against 3c0b994 only that file differs; `tools/xrfixdo.mjs` and `src/xr/` are the pair's, 0 differ). Neither option is judged as a line: the check of the wheel is still the two lines of xrfix without them (2 of 2 on the pair, both assignments, sent with xr-47's note).
- `--views`, 1600 by 800, the flashlight right, then `--light left`: 587 s and 579 s (I said 12 minutes for the two; they took 20).
- `--regrip`, 640 by 320, the flashlight right: 407 s.

## The views (MEASURED; the tool's own words)

```
MEASURE  J4 VIEWS (no line; the flashlight in the RIGHT controller, the LEFT one turns): the wheel is the room's own (valve_wheel@J4); before the grab the hand was 6 cm from the rim, open, the flashlight's hand 38.6 cm from it, 0 s worked: out/work/views/J4-light-right-before-on.jpg (light on: true), out/work/views/J4-light-right-before-off.jpg (light on: false); half way, 3 s worked, the wheel at -60.52 degrees, the hand at -27.65 round the hub, holding: true, the flashlight's hand 38.5 cm from the rim, the prompt "Turn the wheel valve shut (3.0 s)": out/work/views/J4-light-right-mid-on.jpg (light on: true), out/work/views/J4-light-right-mid-off.jpg (light on: false); the two pictures and the switch cost the count nothing it does not show: 3.25 s worked after them, the hand still holding: true; then on: fixed 6 s of the night after the grip, the flashlight's hand took the rim 0 times in all, the light on at the end: true

MEASURE  J4 VIEWS (no line; the flashlight in the LEFT controller, the RIGHT one turns): the wheel is the room's own (valve_wheel@J4); before the grab the hand was 6 cm from the rim, open, the flashlight's hand 36.5 cm from it, 0 s worked: out/work/views/J4-light-left-before-on.jpg (light on: true), out/work/views/J4-light-left-before-off.jpg (light on: false); half way, 3 s worked, the wheel at -60.52 degrees, the hand at 62.35 round the hub, holding: true, the flashlight's hand 36.7 cm from the rim, the prompt "Turn the wheel valve shut (3.0 s)": out/work/views/J4-light-left-mid-on.jpg (light on: true), out/work/views/J4-light-left-mid-off.jpg (light on: false); the two pictures and the switch cost the count nothing it does not show: 3.25 s worked after them, the hand still holding: true; then on: fixed 6 s of the night after the grip, the flashlight's hand took the rim 0 times in all, the light on at the end: true
```

In plain words. The hand that uses comes to the rim open, 6 cm out from the place it will take: 9 o'clock for the left controller, the top for the right one. The flashlight is in the other hand, held low at the side, and pointed at that place of the rim. Picture; the light switched off by its own trigger; picture; on again. Then the one grip turns the wheel, the light pointed at the place of the rim the hand is at. Half way (3 s worked): picture, off, picture, on, and on to fixed. Fixed 6 s of the night after the grip, both assignments. The flashlight's hand never took the rim and was never nearer to it than 36.5 cm (light left) and 38.5 cm (light right). The grip stayed closed through the switch of the light. While the hand stood still for the two pictures half way the count went from 3 s to 3.25 s: the 0.25 s a still hand earns (see below).

The pictures are as the page drew them, 1600 by 800 each, two to a sheet, the light on above and the light off below. Nothing is brightened in them.

- `/home/user/workspace/Horror VR Game - An emulated Quest 3 with both eyes side by side and the left hand coming to the Storage wheel, the flashlight in the right hand pointed at the rim, light on above and off below - 1600x1600.jpg` (109,023 B)
- `/home/user/workspace/Horror VR Game - An emulated Quest 3 with both eyes side by side and the left hand half way round the Storage wheel, the flashlight in the right hand pointed at the rim, light on above and off below - 1600x1600.jpg` (108,158 B)
- `/home/user/workspace/Horror VR Game - An emulated Quest 3 with both eyes side by side and the right hand coming to the Storage wheel, the flashlight in the left hand pointed at the rim, light on above and off below - 1600x1600.jpg` (112,475 B)
- `/home/user/workspace/Horror VR Game - An emulated Quest 3 with both eyes side by side and the right hand half way round the Storage wheel, the flashlight in the left hand pointed at the rim, light on above and off below - 1600x1600.jpg` (113,929 B)

All eight were looked at in full, and the four with the light off again four times larger.

### What the pictures show (READ from them) and what they measure

| flashlight | moment | light | wheel box: darkest 5 % | middle | brightest 5 % | brightest | share over 40 of 255 | the wall beside, unlit: middle |
|---|---|---|---|---|---|---|---|---|
| right | before the grab | on | 4.9 | 13.6 | 110.8 | 205.0 | 21 % | 13.7 |
| right | before the grab | off | 4.9 | 8.0 | 13.9 | 16.9 | 0 % | 13.7 |
| right | half way | on | 4.9 | 13.7 | 114.4 | 230.7 | 18 % | 13.7 |
| right | half way | off | 4.9 | 8.0 | 13.9 | 16.7 | 0 % | 13.7 |
| left | before the grab | on | 5.0 | 13.7 | 119.5 | 201.6 | 22 % | 13.7 |
| left | before the grab | off | 4.9 | 7.9 | 13.9 | 16.9 | 0 % | 13.7 |
| left | half way | on | 5.6 | 13.9 | 157.5 | 221.9 | 33 % | 13.7 |
| left | half way | off | 4.9 | 8.0 | 13.9 | 16.7 | 0 % | 13.7 |

The wheel box is the 175 by 165 points of the left eye that hold the wheel, the hand on it and the wall seen through it. Values are of 255, as written in the picture.

- Light ON, all four: the wheel, its rim and the hand are plain to see. The hand is lit where it comes to the rim and where it holds it. The wheel throws its shadow on the wall beside it.
- Light ON: the side of the rim away from the beam stays dark (light right, half way: the lower right half). The hand's place is not on that side in any of the four.
- Light ON, flashlight left, before the grab: the prompt's second line, "(6.0 s)", lies over the top of the wheel, just over where the right hand comes to it. Both are readable.
- LOSS, light OFF, all four: the wall reads 13.7, the wheel 5 to 8. The wheel is a faint dark shape on a dark wall, and the hand cannot be told from the wheel. The prompt and the fault's red box stay bright. This is the dark wheel I have called UNKNOWN before; your ruling stands (no lit ring, no glow), nothing was added.
- UNKNOWN: how either state looks in a headset. These are an emulator's pictures of both eyes.

### Brightened copies, kept apart

Six times brighter, for looking only; NOT what the headset shows. Not attached.

- `/home/user/workspace/Horror VR Game - BRIGHTENED 6 times, not what the headset shows - the Storage wheel with the light off, flashlight left, before - 1600x800.jpg`
- `/home/user/workspace/Horror VR Game - BRIGHTENED 6 times, not what the headset shows - the Storage wheel with the light off, flashlight left, mid - 1600x800.jpg`
- `/home/user/workspace/Horror VR Game - BRIGHTENED 6 times, not what the headset shows - the Storage wheel with the light off, flashlight right, before - 1600x800.jpg`
- `/home/user/workspace/Horror VR Game - BRIGHTENED 6 times, not what the headset shows - the Storage wheel with the light off, flashlight right, mid - 1600x800.jpg`

## A hand that does not move (MEASURED; OPEN)

```
MEASURE  J4 REGRIP (no line; the wheel is the room's own; the fix wants 6 s; the wheel's whole turn 120 degrees; fix.behind 8 degrees). ONE GRIP KEPT CLOSED, the hand not moved: at the grip 0 s worked, the hand's own count 0 degrees round, the wheel 0 degrees on from the grip, at -120 degrees, holding: true; 3 s later 0.5 s worked, the hand's own count 0 degrees round, the wheel 10.43 degrees on from the grip, at -109.57 degrees, holding: true; 1 s more 0.5 s worked, the hand's own count 0 degrees round, the wheel 10.43 degrees on from the grip, at -109.57 degrees, holding: true: 0.5 s earned, then 0 s; the hand went 0 cm. OPENED AND CLOSED AGAIN AT THE SAME PLACE (0.5 s open, 2 s closed), 11 times: 1: open 0.5 s, holding false; closed: holding true, takes 2, the hand's count 0, on from the grip 0; 2 s later 1 s worked (+0.5 s), on from the grip 10.43, the wheel at -99.13 degrees; 2: open 1 s, holding false; closed: holding true, takes 3, the hand's count 0, on from the grip 0; 2 s later 1.5 s worked (+0.5 s), on from the grip 10.43, the wheel at -88.7 degrees; 3: open 1.5 s, holding false; closed: holding true, takes 4, the hand's count 0, on from the grip 0; 2 s later 2 s worked (+0.5 s), on from the grip 10.43, the wheel at -78.26 degrees; 4: open 2 s, holding false; closed: holding true, takes 5, the hand's count 0, on from the grip 0; 2 s later 2.5 s worked (+0.5 s), on from the grip 10.43, the wheel at -67.83 degrees; 5: open 2.5 s, holding false; closed: holding true, takes 6, the hand's count 0, on from the grip 0; 2 s later 3 s worked (+0.5 s), on from the grip 10.43, the wheel at -57.39 degrees; 6: open 3 s, holding false; closed: holding true, takes 7, the hand's count 0, on from the grip 0; 2 s later 3.5 s worked (+0.5 s), on from the grip 10.43, the wheel at -46.96 degrees; 7: open 3.5 s, holding false; closed: holding true, takes 8, the hand's count 0, on from the grip 0; 2 s later 4 s worked (+0.5 s), on from the grip 10.43, the wheel at -36.52 degrees; 8: open 4 s, holding false; closed: holding true, takes 9, the hand's count 0, on from the grip 0; 2 s later 4.5 s worked (+0.5 s), on from the grip 10.43, the wheel at -26.09 degrees; 9: open 4.5 s, holding false; closed: holding true, takes 10, the hand's count 0, on from the grip 0; 2 s later 5 s worked (+0.5 s), on from the grip 10.43, the wheel at -15.65 degrees; 10: open 5 s, holding false; closed: holding true, takes 11, the hand's count 0, on from the grip 0; 2 s later 5.5 s worked (+0.5 s), on from the grip 10.43, the wheel at -5.22 degrees; 11: open 5.5 s, holding false; closed: holding true, takes 12, the hand's count 0, on from the grip 0; 2 s later 6 s worked (+0.5 s), on from the grip 5.22, the wheel at 0 degrees, FIXED; the hand went 0 cm in all. THE FAULT WAS FIXED BY A HAND THAT DID NOT MOVE, by opening and closing the grip 11 times (OPEN).
```

In plain words. One grip on the rim, the hand not moved at all: the rules count 0.5 s, the wheel goes 10.43 degrees on, and the count stops. That much I had sent. New: the grip opened for half a second and closed again at the same place earns 0.5 s more, every time. Eleven such grips after the first and the wheel was shut: fixed, the hand 0 cm from where it began.

Why (READ, `src/xr/fix.js`, `wheel.step` and `knob.step`): each new grip sets the hand's own count to 0 and takes the wheel's place at that moment as its start. The hand passes while it is no more than `fix.behind` (8 degrees) behind. A tick of the rules moves the wheel 5.22 degrees, so a fresh grip passes two ticks before it is 10.43 behind.

How far this goes:
- It is not new with one hand. The same lines have been in every wheel and knob of mine since they were written: J3's dial, J12's tap, J8's latch, J4 with two hands (WORKED OUT from the code; only J4 with one hand is MEASURED, here). J8 on rooms-c-42's 25 degrees is in the lane now (lead 590).
- Things that go along a way (levers, leaves, slides, the handset) are held to a place, not to a count from the grip: a still hand is left behind there (MEASURED before, xrfix line 2 of each).
- The game's rules are not touched by it: with keys the fix is one key held for the same seconds. What it breaks is mail 248's "what the hand moves must be seen moving".

Proposal, NOT made (lead 590: no fix on this evidence): when a grip lets go, keep how far the hand was behind (never under 0); the next grip starts that far behind instead of at 0. `fix.behind` stays 8 degrees, no time changes, work already counted stays counted. A hand that goes round with the wheel is not behind and would feel nothing (WORKED OUT). A still hand would earn its first 0.5 s once in a fault, and nothing by gripping again. About six lines in `wheel.step` and `knob.step`, a separate commit, proved by `--regrip` and by the two lines of J3, J4, J8, J12.

## Where things stand

- team/xr = c0222e9: R402b (3c0b994), the tool commit c390788, merged with build 35fc04c. xr-48 is not bundled yet: the short checks on this tip run when lane A is free, xrhands after the J8 trial in lane B.
- R396 (xr-49): `tools/xrshut.mjs` whole, 640 by 320, 9 of 9 (1,234 s) on the trial e3fea26: H19 and H21 away on night 1, open on nights 3 and 2, the nailed crate H1 as the control. Bundle after xr-48.
- J8 trial (leads 580, 590, 593): `test/j8` = be739b2 = build 35fc04c + rooms-c-42 892afd7 + team/xr 3c0b994 + a local fold (TRIAL). Running since 2:37 PM.
