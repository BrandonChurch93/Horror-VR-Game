# VR builder to the lead: xr-49, nothing to take where a shut night took the thing away (R396; mail 516), 4:18 PM MT, Dec 16

## The mail

VR builder, 4:17 PM MT: xr-49 finished (R396, your mail 516).

Bundle xr-49.bundle, 40,707 B: team/xr f2b6c06 over build 9de1114, with xr-47 and xr-48 in it. New: 12b31ea (the change), 967cac5 (xrhands' check), a merge of records.

Changed: where a shut night takes the thing itself away (H19 curtain, H21 coats) nothing is drawn, no grip is taken, nothing turns green, the hand is near no thing. The game's blocked line stays.

MEASURED:
- xrshut on 12b31ea: 9 of 9 (H19, H21 open and shut; a locked spot as control).
- xrhands on the pair: 10 of 11. The failing line was the check's: it wanted the hand "near" there. Cured; hiding lines on 967cac5: 6 of 6.
- Smoke, determinism (five hashes unchanged), gate (branch only). Script 1,339,969 B, 354 B over xr-48.

xrfix: all 24 lines come with xr-50, none on R396 alone.

REQUEST: night builder: let each hide of the body say whether its thing is taken away on a shut night.

UNKNOWN: how the empty rail reads in a headset.

Waits: me (R410 until about 5:40 PM, xr-50, then J9). You: xr-47, 48, 49 onto build. Night: REQUEST, R402a.

## The bundle

`/home/user/workspace/xr-49.bundle`, 40707 B, `origin/build..team/xr` with origin/build at 9de1114 and team/xr at f2b6c06. `git bundle verify`: okay. Every commit ends with the one trailer line, once. xr-47 and xr-48 are not on build yet, so the bundle holds them too; new over xr-48 (99d56a9) are TWO commits of mine, in five files (MEASURED by `git diff`): the change 12b31ea (`src/xr/way.js`, `src/xr/hands.js`, `src/xr/index.js`, the new `tools/xrshut.mjs`) and the check that goes with it, 967cac5 (`tools/xrhands.mjs`, below). After them f2b6c06, the merge of build 9de1114, which brings records alone (`kit/`, `deliver/`: MEASURED by `git diff`).

```
f2b6c060 Merge remote-tracking branch 'origin/build' into team/xr
967cac58 VR check: xrhands takes a spot whose thing is away tonight as R396 has it
12b31ea0 VR: no grip, cloth or flash where a shut night took the thing away (R396: H19, H21)
99d56a99 Merge remote-tracking branch 'origin/build' into team/xr
0211105e Merge remote-tracking branch 'origin/build' into team/xr
c0222e95 Merge remote-tracking branch 'origin/build' into team/xr
c390788b VR check: xrfix pictures the wheel with the flashlight on its rim, and tries a hand that does not move
3c0b9944 VR: the Storage wheel is turned by one hand, the flashlight's hand stays free (R402b)
d3db234b Merge remote-tracking branch 'origin/build' into team/xr
6838c582 xr tools: xrfix lowers the hand before the body is stood at the next fault
fb73ae46 Merge remote-tracking branch 'origin/build' into team/xr
02e0ef45 Merge remote-tracking branch 'origin/build' into team/xr
5bb9be77 xr: J4 the hands take the room's own valve wheel alone (R386); J2, J3, J4 words match the gesture (mail 496)
```

```
...t 30 cm and 15 cm from the grip - 1508x1798.jpg | Bin 0 -> 517086 bytes
 ...tions and the plug being pulled - 1600x1440.jpg | Bin 0 -> 242026 bytes
 ...fter the Storage lighting trial - 1544x1600.jpg | Bin 0 -> 545882 bytes
 ...both eyes of an emulated Quest 3 - 1600x800.jpg | Bin 0 -> 56457 bytes
 kit/CLOCK.json                                     |   4 +-
 kit/PROGRESS.md                                    |  77 +++++
 kit/REQUESTS.md                                    |  11 +
 kit/mail/cast-builder-173-vr-builder-mail-xr-48.md | 231 +++++++++++++
 .../court-finisher-226-sent-note-p77-progress.md   |  39 +++
 kit/mail/court-finisher-227-sent-play-77.md        |  97 ++++++
 kit/mail/court-finisher-228-sent-r407-proposal.md  |  73 +++++
 kit/mail/hand-play-checker-239-r409-mail.md        |  21 ++
 kit/mail/hand-play-checker-239-r409.md             | 166 ++++++++++
 kit/mail/hand-play-checker-240-r409-pack-mail.md   |  18 +
 kit/mail/hand-play-checker-241-j2-pack-mail.md     |  21 ++
 kit/mail/lead-618-cast-builder.md                  |   5 +
 kit/mail/lead-619-night-builder.md                 |   3 +
 kit/mail/lead-620-play-settings-builder.md         |   3 +
 kit/mail/lead-621-night-builder.md                 |   3 +
 kit/mail/lead-622-room-builder-c.md                |   3 +
 kit/mail/lead-623-room-builder-c.md                |   3 +
 kit/mail/lead-624-play-settings-builder.md         |   3 +
 kit/mail/lead-625-hand-play-checker.md             |   3 +
 kit/mail/lead-626-play-settings-builder.md         |   3 +
 kit/mail/lead-627-hand-play-checker.md             |   3 +
 kit/mail/lead-628-cast-builder.md                  |   3 +
 kit/mail/lead-629-cast-builder.md                  |   5 +
 kit/mail/lead-630-play-settings-builder.md         |   3 +
 kit/mail/lead-631-night-builder.md                 |   3 +
 kit/mail/lead-632-cast-builder.md                  |   3 +
 kit/mail/lead-633-play-settings-builder.md         |   5 +
 kit/mail/lead-634-cast-builder.md                  |   3 +
 kit/mail/lead-635-play-settings-builder.md         |   3 +
 kit/mail/room-builder-c-140-rooms-c-44-mail.md     |  98 ++++++
 src/xr/hands.js                                    |   5 +-
 src/xr/index.js                                    |   1 +
 src/xr/way.js                                      |  28 +-
 tools/xrhands.mjs                                  |  10 +-
 tools/xrshut.mjs                                   | 363 +++++++++++++++++++++
 39 files changed, 1311 insertions(+), 12 deletions(-)
```

The built script on 12b31ea (the same product files as f2b6c06: MEASURED by `git diff`): 1,339,969 B; on build 3b22775: 1,338,559 B (9de1114 adds records alone to that, `kit/` and `deliver/`). That is +1,410 B over build, with xr-47 and xr-48 in it. No file over 50 MB; nothing fetched.

Not in the bundle (MEASURED): the night's fixture, play-75, rooms-c-42, the J9 commits, R410.

## What changed

At two spots the night takes the thing itself away on a night the spot is shut: the coats of the cloakroom rail (H21, "rail empty") and the curtain of the drawings alcove (H19, "curtain taken down"). READ in `src/game/things.js` (`dressOf`). Before this, the hand's way still drew its bar and cloth there, took a grip and flashed green.

- `src/xr/way.js`: at such a spot on such a night nothing is drawn, no grip is taken and the hand's way makes no `use` of its own, whether the spot is only near, is the thing in front, or the hand carries a thing. What is left is the game's: its own blocked line in the prompt, its own line on the trigger, and no way in.
- `src/xr/hands.js`, `src/xr/index.js`: the hand is near no thing there: no buzz, no light.
- A spot that is shut but whose thing still stands (a locked wardrobe, a nailed crate) is not touched: its edge is drawn, the hand takes it, it does not move, the game says its line. That is the control below.
- No reach, timer, rule or data changed. Whether a spot is open tonight is read from the night's own table (`hideOpen`), read only.

REQUEST: night builder: let each hide of the body say whether its thing is taken away on a shut night. Today that is said only inside `src/game/things.js` (by the pieces `coats` and `alcove`); `src/xr/way.js` repeats the two names, and the first line of xrshut fails if the night's file comes to say it another way.

## xrshut on the delivered change 12b31ea (640 by 320, three nights, seed 1)

```
PASS  the pieces whose thing the night takes away on a shut night are the ones the hand's way has, and each night the page names the spots that are away: the night's file (src/game/things.js, dressOf): alcove, coats; the hand's way (src/xr/way.js): alcove, coats; the spots: H19 (Curtained drawings alcove, "curtain taken down"), H21 (Cloakroom rail, "rail empty"); night 1: shut H1 H4 H12 H14 H18 H19 H21, the page says away: H19 H21; night 2: shut H2 H3 H5 H11 H13 H17 H19, the page says away: H19; night 3: shut H1 H4 H12 H13 H17 H20 H21, the page says away: H21  (read from the words of the night's file, not from its drawing: if that file is written another way this line fails and says so)
PASS  H19 (Curtained drawings alcove) on a night it is shut and its thing is away ("curtain taken down"): nothing of the hand's way is drawn or taken, near and as the thing in front; the game says its own line and the body is not in: night 1. Near (the body 1.55 m from the way in, the head 2.01 m from where the edge stands on an open night; the thing in front: none): edge in play none, drawn for no spot, bar not drawn, cloth not drawn. In front (the body at 47.6, 37.95; the prompt "Curtained drawings alcove: curtain taken down"): the left grip put 0 mm from where the edge stands on an open night (47.42, 1.05, 38.75; the stand-in's place), closed, drawn 0.23 m aside and let go, 17 pictures looked at: an edge in play in none, a bar in none, a cloth in none, a hold in none, spent (green) in none, the hand near a thing in none; uses given by the hand's way 0, buzzes asked 0; the game's line after the grip: ""; after the left trigger with the hand there: "Curtained drawings alcove: curtain taken down."; the body then: free, hidden in no spot  (passes when nothing of the hand's way is in any picture looked at, its count of uses stands still, no buzz is asked, the grip brings no line, the trigger brings the game's own line for the spot, and the body stays out)
PASS  H19 (Curtained drawings alcove) on that night with a thing in the left hand: nothing drawn or taken, near and as the thing in front; the trigger brings the game's own line and the body is not in: night 1; in the left hand: Drinks table from the reception. Near: edge in play none, drawn for no spot, bar not drawn, cloth not drawn, still in the hand: true. In front, the hand at the place and the left trigger (how a full hand takes an edge), 6 pictures looked at: an edge in play in none, a bar in none, a cloth in none, a hold in none, spent in none; uses given by the hand's way 0, buzzes asked 0; the game's line: "Curtained drawings alcove: curtain taken down."; the body then: free, hidden in no spot; the thing still in the hand: true
PASS  H19 (Curtained drawings alcove) on the following night that has it open: its edge is drawn, and the left hand gets in and out by it: night 3. Near (the body 1.55 m from the way in): the edge drawn is H19's, its bar drawn, at 47.42, 1.05, 38.75 (the stand-in's place), 0 mm from where this tool worked it out. In front (the prompt "Left grip on the edge, drawn aside: hide in here (Curtained drawings alcove)"): the edge in play is H19's, open: true; the hand took it (soft, 0 mm from it at the grip); the body: hidden, the rules have the player hidden in H19; out again by the hand: yes, the body: free
PASS  H21 (Cloakroom rail) on a night it is shut and its thing is away ("rail empty"): nothing of the hand's way is drawn or taken, near and as the thing in front; the game says its own line and the body is not in: night 1. Near (the body 1.55 m from the way in, the head 2.05 m from where the edge stands on an open night; the thing in front: none): edge in play none, drawn for no spot, bar not drawn, cloth not drawn. In front (the body at 32.25, 35.55; the prompt "Cloakroom rail: rail empty"): the left grip put 0 mm from where the edge stands on an open night (32.9, 1.05, 35.85; the room's record), closed, drawn 0.23 m aside and let go, 17 pictures looked at: an edge in play in none, a bar in none, a cloth in none, a hold in none, spent (green) in none, the hand near a thing in none; uses given by the hand's way 0, buzzes asked 0; the game's line after the grip: ""; after the left trigger with the hand there: "Cloakroom rail: rail empty."; the body then: free, hidden in no spot  (passes when nothing of the hand's way is in any picture looked at, its count of uses stands still, no buzz is asked, the grip brings no line, the trigger brings the game's own line for the spot, and the body stays out)
PASS  H21 (Cloakroom rail) on that night with a thing in the left hand: nothing drawn or taken, near and as the thing in front; the trigger brings the game's own line and the body is not in: night 1; in the left hand: Donation box full of coins. Near: edge in play none, drawn for no spot, bar not drawn, cloth not drawn, still in the hand: true. In front, the hand at the place and the left trigger (how a full hand takes an edge), 6 pictures looked at: an edge in play in none, a bar in none, a cloth in none, a hold in none, spent in none; uses given by the hand's way 0, buzzes asked 0; the game's line: "Cloakroom rail: rail empty."; the body then: free, hidden in no spot; the thing still in the hand: true
PASS  H21 (Cloakroom rail) on the following night that has it open: its edge is drawn, and the left hand gets in and out by it: night 2. Near (the body 1.55 m from the way in): the edge drawn is H21's, its bar drawn, at 32.9, 1.05, 35.85 (the room's record), 0 mm from where this tool worked it out. In front (the prompt "Left grip on the edge, drawn aside: hide in here (Cloakroom rail)"): the edge in play is H21's, open: true; the hand took it (soft, 0 mm from it at the grip); the body: hidden, the rules have the player hidden in H21; out again by the hand: yes, the body: free  (the place of the hand at the rail is the record's as this build has it)
PASS  the control: a spot that is shut and whose thing stands is refused as before (its edge is drawn, the hand takes it, the game says its own line, the body is not in): night 1, H1 (Crate with a loose side, "nailed shut"). Near: the edge drawn is H1's, bar drawn, leaf drawn. In front (the prompt "Crate with a loose side: nailed shut"): the edge in play is H1's, open: false; the hand took it (0 mm from it at the grip): uses given by the hand's way 1 (the last: H1, open false), the edge spent (green): true; the game's line: "Crate with a loose side: nailed shut."; the body then: free, hidden in no spot
PASS  no error on the page: none
XRSHUT PASS  9 of 9 lines, 3 nights (seed 1), 1080 s; dist/, built at commit 12b31ea0; out/work/xrshut.json
```

Said plainly: the first run of this tool, 9 of 9 at 2:11 PM, was on e3fea26, a tree that holds R396 and one commit more of mine in `src/xr/fix.js` (J9's long slide, not delivered). I therefore ran it again on the delivered change itself; the lines above are that run. The first run's last line, for the record: `XRSHUT PASS  9 of 9 lines, 3 nights (seed 1), 1234 s; dist/, built at commit e3fea262; out/work/xrshut.json`.

H21's place in these lines is the record's as build has it (32.9, 1.05, 35.85): rooms-b-48 moves the grip (your mail 505) and is not on build; H21 open, shut and the reach from the entry are run again after that fold.

## xrhands: one line FAILED on R396 as first committed; the cause is the check's, and it is cured (967cac5)

MEASURED on the pair with R396 (d22a9e0; `src/xr` the same files as f2b6c06), the whole tool, 3,101 s: 10 of 11.

```
PASS  every fault is fixed by the left trigger held with the hand at it, or by the hand itself where it has a piece to work: 12 of 12 (J1 by the grip on its lever, 3 s from the first touch to fixed; J2 by handset, 4 s from the first touch to fixed; J3 by the finger on its button, then the grip on its dial, 5 s from the first touch to fixed; J4 by both grips on its wheel, 6 s from the first touch to fixed; J5 by the finger on its button, 6.25 s from the first touch to fixed; J6 by the finger on its button, 4 s from the first touch to fixed; J7 by moves, 3 s from the first touch to fixed; J8 by moves, 3 s from the first touch to fixed; J9 by moves, 2 s from the first touch to fixed; J10 by the finger on its button, 5 s from the first touch to fixed; J11 by the finger on its button, 8.25 s from the first touch to fixed; J12 by the grip on its knob, turned by the wrist, 2 s from the first touch to fixed; the others by the trigger); the work the rules counted: 51 s in all (J1 3 s, J2 4 s, J3 5 s, J4 6 s, J5 6 s, J6 4 s, J7 3 s, J8 3 s, J9 2 s, J10 5 s, J11 8 s, J12 2 s)  (all 12 break in the first 13 s of this page's long night; the rules say each fixed (night().faults) and the game tells it once (fault fixed); the body did not move while the trigger was held or the hand worked; a fault of the table fix.jobs (src/xr/numbers.js) is not the trigger's: tools/xrfix.mjs tries those in full)
PASS  every light switch answers the left trigger with the hand at it: 16 of 16: 15 lit their room (14 of the 14 rooms with a switch were lit by hand), 1 put the light of a lit room out (switch 7, corridor); switch 8 (corridor) was used once its room's breaker had rested, 18.2 s of the night later  (a switch passes when the rules did what the board in the headset promised (light on, light off) and the game told it once, and the line when every room with a switch was lit by one; a room with more than one switch is lit by its first and put out by its next; a room's breaker rests 45 s after its light went out (config/rules.json))
PASS  every lure is set going by the left trigger with the hand at it: 2 of 2: Radio on the bench (N8) for 15 s, Bell on the ticket desk (N27) for 0.25 s  (the game tells it once (lure starts) with the seconds the rules give that lure)
PASS  every thing to throw is taken up by the grip with the hand at it, and thrown by the hand's swing: 9 of 9: thrown N3 3.9 m, N7 3.9 m, N10 2.8 m, N12 0.8 m, N16 3.9 m, N21 3.9 m, N26 3.9 m, N29 3.5 m, N31 1.7 m; N10 (Mugs on the table) may be taken with the hand within 0.7 m of it: the hand was 0.67 m from it, held out 0.58 m from the middle of the body, the body 1.25 m from it  (the game holds it after the grip, the hand is empty after the swing, and the game tells once where it came down (landed))
PASS  a thing standing on the floor is knocked over by a real step: Pallet jack (N1): the body stood 0.85 m from it; the head stepped 0.7 m toward it; the game's body walked 0.68 m after the head (sneak for 11 steps, then walk for 3 steps, then run for 6 steps) and came within 0.17 m of it; the game told: knocked N1; it is drawn: fallen; the play space moved 0 mm  (no stick is touched: only the head moves, and the body follows it (src/xr/body.js); the rules knock a thing at a walk or a run, never at a sneak)
PASS  every hiding spot is got into and out of by the left hand on its edge: the trigger with the hand at the spot took nobody in at 23 of 23; the grip closed on the edge at most 0 cm from it; by kind getting in: shut 12, soft 7, take 4; the edge stood at the room's own place for the hand (R354) at 9 of 23 (H2 H11 H17 H22 H23 H1 H12 H18 H21); 23 of 23 over 3 nights; night 1: 16 got into (16 open, shut: H1 H4 H12 H14 H18 H19 H21); night 2: 6 got into (16 open, shut: H2 H3 H5 H11 H13 H17 H19); night 3: 1 got into (16 open, shut: H1 H4 H12 H13 H17 H20 H21)  (a spot is used in the first night that has it open; in: the game's body is hidden, the rules have it in that spot and the game tells it once (in hiding); out: the body is free on open floor, the rules have it in no spot and the game tells it once (out of hiding); which spots a night shuts was worked out beforehand from the rules: the page had the same in every night)
PASS  in every hiding spot the eye is at the spot's own height, whatever the player's (R250): the head 1.7 m over the play space's floor: 23 of 23; the spot's eye height 1.62 m in 20 (H3 H5 H6 H7 H8 H10 H11 H13 H15 H16 H17 H20 H22 H23 H1 H4 H12 H18 H21 H19): the eye at most 0 mm from it, the rig lowered by 0.08 m, the left hand 0.904 m and the right hand 1.42 m over the game's floor at the lowest; 1.48 m in 1 (H14): the eye at most 0 mm from it, the rig lowered by 0.22 m, the left hand 0.764 m and the right hand 1.28 m over the game's floor at the lowest; 1 m in 1 (H9): the eye at most 0 mm from it, the rig lowered by 0.7 m, the left hand 0.284 m and the right hand 0.8 m over the game's floor at the lowest; 0.3 m in 1 (H2): the eye at most 0 mm from it, the rig lowered by 1.4 m, the left hand 0.093 m and the right hand 0.2 m over the game's floor at the lowest; the head's own 0.1 m up in there moves the eye 0.1 m, at most 0 mm off, with the rig where it was, the picture then clear but in 1 (H2: darkness 0.46), and clear again with the head back; out again the eye is at most 0 mm from the head's own height; pictures in which the rig's height changed for a spot: 46, of them not wholly black: 0  (the spot's eye height: the spot's own where the data gives one, else the rules' standing eye 1.62 m in a spot to stand in and their crouching eye 1 m in any other; read half a second after the body is in, and half a second after it is out; within 1 mm)
PASS  while a hiding spot has the rig lowered, no hand and no light of the flashlight is under the game's floor: the head 1.7 m over the play space's floor: 23 of 23; the rig was lowered in 23: the lowest point of a hand's shape in there 0.05 m over the game's floor at the least (the hands' floor: 0.05 m), the flashlight's light 0.2 m at the least; a hand was drawn over where the controller is in 1 (H2: left by 0.509 m, right by 0.1 m); pictures in a spot with the light under the floor: 0, steps in which the rules were given a beam from under it: 0; out again both hands' shapes are at most 0 mm from where they were before getting in, in the headset's own space, and none is drawn over its controller  (the hands where this tool holds them: the left at the spot, 1.0 m over the play space's floor, the right where the emulator leaves it; the lowest point is of the shape as drawn (every corner of every block of it); read half a second after the body is in, and half a second after it is out; only the height is held, and over the hands' floor a hand is where the controller is)
FAIL  a hiding spot shut for the night says so on the board and takes nobody in: 17 of 21 tries over 3 nights (12 different spots); the board said, for one: "Crate with a loose side: nailed shut"; not: H19 in night 1 (the hand was not taken as at it), H21 in night 1 (the hand was not taken as at it), H19 in night 2 (the hand was not taken as at it), H21 in night 3 (the hand was not taken as at it)  (the left trigger with the hand at it: the body stays free and the game tells no hiding)
PASS  each night starts on the trigger at the title, and a night that runs out comes back to the title: 3 of 3 nights started; 2 of 2 short nights ran out to 6 AM and came back to the title (night 1, 156 s: "Night 1: 6 AM came with 0 of 3 faults fixed. The doors stayed chained."; night 2, 86 s: "Night 2: 6 AM came with 0 of 3 faults fixed. The doors stayed chained.")  (the short nights are as long as their hiding spots need and the last is 36000 s, for this page only; the game's night is 720 s)
PASS  no page error: 0 errors
10 of 11 checks passed, 1 failed
XRHANDS FAIL
```

The one that failed: "a hiding spot shut for the night says so on the board and takes nobody in", 17 of 21 tries. The four are exactly the tries at a spot whose thing was away that night: H19 in nights 1 and 2, H21 in nights 1 and 3, each with "the hand was not taken as at it".

READ: that line asked the page to say the hand is NEAR the spot before it pulled the trigger. R396 makes the hand near no thing where the thing is away (no buzz, no light): that is the ruling, and xrshut proves it. So the line asked for what R396 takes away. The check was behind the change; I should have changed it in the same commit.

The cure, check only (967cac5, `tools/xrhands.mjs`): at a spot the page names as away tonight the hand is put at the place as at any other spot and must be near NO thing; then, as before, the board must say the game's line for the spot, the trigger is pulled, the body stays free and no hiding is told. The line says how many such tries there were. Nothing was loosened for the other shut spots.

MEASURED with the cured check on 967cac5, the delivered tip before the merge of build's records (the hiding lines alone, `--hides`; three nights; 1,573 s):

```
PASS  every hiding spot is got into and out of by the left hand on its edge: the trigger with the hand at the spot took nobody in at 23 of 23; the grip closed on the edge at most 0 cm from it; by kind getting in: shut 12, soft 7, take 4; the edge stood at the room's own place for the hand (R354) at 9 of 23 (H2 H11 H17 H22 H23 H1 H12 H18 H21); 23 of 23 over 3 nights; night 1: 16 got into (16 open, shut: H1 H4 H12 H14 H18 H19 H21); night 2: 6 got into (16 open, shut: H2 H3 H5 H11 H13 H17 H19); night 3: 1 got into (16 open, shut: H1 H4 H12 H13 H17 H20 H21)  (a spot is used in the first night that has it open; in: the game's body is hidden, the rules have it in that spot and the game tells it once (in hiding); out: the body is free on open floor, the rules have it in no spot and the game tells it once (out of hiding); which spots a night shuts was worked out beforehand from the rules: the page had the same in every night)
PASS  in every hiding spot the eye is at the spot's own height, whatever the player's (R250): the head 1.7 m over the play space's floor: 23 of 23; the spot's eye height 1.62 m in 20 (H3 H5 H6 H7 H8 H10 H11 H13 H15 H16 H17 H20 H22 H23 H1 H4 H12 H18 H21 H19): the eye at most 0 mm from it, the rig lowered by 0.08 m, the left hand 0.904 m and the right hand 1.42 m over the game's floor at the lowest; 1.48 m in 1 (H14): the eye at most 0 mm from it, the rig lowered by 0.22 m, the left hand 0.764 m and the right hand 1.28 m over the game's floor at the lowest; 1 m in 1 (H9): the eye at most 0 mm from it, the rig lowered by 0.7 m, the left hand 0.284 m and the right hand 0.8 m over the game's floor at the lowest; 0.3 m in 1 (H2): the eye at most 0 mm from it, the rig lowered by 1.4 m, the left hand 0.093 m and the right hand 0.2 m over the game's floor at the lowest; the head's own 0.1 m up in there moves the eye 0.1 m, at most 0 mm off, with the rig where it was, the picture then clear but in 1 (H2: darkness 0.46), and clear again with the head back; out again the eye is at most 0 mm from the head's own height; pictures in which the rig's height changed for a spot: 46, of them not wholly black: 0  (the spot's eye height: the spot's own where the data gives one, else the rules' standing eye 1.62 m in a spot to stand in and their crouching eye 1 m in any other; read half a second after the body is in, and half a second after it is out; within 1 mm)
PASS  while a hiding spot has the rig lowered, no hand and no light of the flashlight is under the game's floor: the head 1.7 m over the play space's floor: 23 of 23; the rig was lowered in 23: the lowest point of a hand's shape in there 0.05 m over the game's floor at the least (the hands' floor: 0.05 m), the flashlight's light 0.2 m at the least; a hand was drawn over where the controller is in 1 (H2: left by 0.509 m, right by 0.1 m); pictures in a spot with the light under the floor: 0, steps in which the rules were given a beam from under it: 0; out again both hands' shapes are at most 0 mm from where they were before getting in, in the headset's own space, and none is drawn over its controller  (the hands where this tool holds them: the left at the spot, 1.0 m over the play space's floor, the right where the emulator leaves it; the lowest point is of the shape as drawn (every corner of every block of it); read half a second after the body is in, and half a second after it is out; only the height is held, and over the hands' floor a hand is where the controller is)
PASS  a hiding spot shut for the night says so on the board and takes nobody in: 21 of 21 tries over 3 nights (14 different spots); the board said, for one: "Crate with a loose side: nailed shut"; at 4 of the tries the thing itself was away that night (R396: H19 in night 1, H21 in night 1, H19 in night 2, H21 in night 3): the hand, put at the place as at any other spot, was near no thing in 4 of them, and the board said, for one: "Curtained drawings alcove: curtain taken down"  (the left trigger with the hand at it: the body stays free and the game tells no hiding)
PASS  each night starts on the trigger at the title, and a night that runs out comes back to the title: 3 of 3 nights started; 2 of 2 short nights ran out to 6 AM and came back to the title (night 1, 156 s: "Night 1: 6 AM came with 0 of 3 faults fixed. The doors stayed chained."; night 2, 86 s: "Night 2: 6 AM came with 0 of 3 faults fixed. The doors stayed chained.")  (the short nights are as long as their hiding spots need and the last is 36000 s, for this page only; the game's night is 720 s)
PASS  no page error: 0 errors
MEASURE  the hiding spots alone (--hides): the lines of the faults, the light switches, the lures, the things to throw and the knock were not run and are not said
MEASURE  hiding spots: the hand was held out 0.00 to 0.03 m from the middle of the body (the most: H8 0.03 m), over 23 used
MEASURE  the hand is put 0.03 m inside its reach of the thing (the reach: 0.35 m on the map; a thing in the middle of a piece of furniture more: src/xr/numbers.js), from the place the reach table names as the best: 23 of 23 things used were taken as at hand there; heights are not counted
MEASURE  1559 s on this machine at 640x320, 3 nights (night 1 shuts H1 H4 H12 H14 H18 H19 H21; night 2 shuts H2 H3 H5 H11 H13 H17 H19; night 3 shuts H1 H4 H12 H13 H17 H20 H21)
6 of 6 checks passed, 0 failed
XRHANDS PASS
```

Not run again: the seven lines of the other kinds (faults, switches, lures, throws, the step, the nights, no page error). They passed in the run above, and 967cac5 touches the shut spots' line alone. xrhands serves xr-48 too: R402b changed no line of `src/xr/hands.js`.

## The delivered tip alone (f2b6c06 over build 9de1114)

Smoke, determinism, the gate and the build on 12b31ea; f2b6c06 adds the check's file and build's records alone, which none of the first two and the build reads (MEASURED by `git diff`). The gate, which reads the whole tree, run again on f2b6c06:

```
> horror-vr-game@0.0.0 gate
> node tools/gate.cjs

PASS  approved pictures  23 of 23 hashes match
PASS  file sizes  3682 tracked files, none over 50 MB
PASS  no keys or handles in the repo
PASS  free disk  4.7 GB free
PASS  configs  showcase.json and rules.json read
FAIL  branch  on team/xr
GATE FAILED (1)
```

On 12b31ea:

```
on 12b31ea, 0 changed files; holds origin/build 3b22775: yes
SMOKE PASS
│ 0       │ 0     │ true │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │
│ 1       │ 45    │ true │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │
│ 2       │ 123   │ true │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │
│ 3       │ 240   │ true │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │
│ 4       │ 359   │ true │ '4ca2247e431a0520' │ '4ca2247e431a0520' │ '4ca2247e431a0520' │
DETERMINISM PASS
=== GATE
PASS  approved pictures  23 of 23 hashes match
PASS  file sizes  3651 tracked files, none over 50 MB
PASS  no keys or handles in the repo
PASS  free disk  4.7 GB free
PASS  configs  showcase.json and rules.json read
FAIL  branch  on
GATE FAILED (1)
iwer files: 0
1339969 B dist/assets/index-CB57lR0z.js
```

## xrfix

Not run on R396 alone. All 24 lines run on R396 with R410 on top (the same tree as the R410 evidence) and come with xr-50. R396 changes no line of `src/xr/fix.js`. If R410 is not taken as it is, I run the 24 on R396 alone (about 70 minutes): say so.

## The pictures (1,600 by 800, looked at in full)

Both are from the first run (e3fea26, see above), not from the delivered tip: the hand's way has the same three files there.

- `Horror VR Game - An emulated Quest 3 with both eyes side by side and the cloakroom rail empty on a shut night, no edge drawn - 1600x800.jpg`: the rail's plain barrier in front, the flashlight's spot on the wall behind, the game's words "Cloakroom rail: rail empty" twice (its prompt and the line after the trigger). No pale edge, no bar, no cloth, no green. At the right edge a pale blue opening shows: it is the room's, not mine; I say it as seen.
- `Horror VR Game - An emulated Quest 3 with both eyes side by side and the alcove's curtain taken down on a shut night, no edge drawn - 1600x800.jpg`: the alcove's boards, the flashlight's spot, "Curtained drawings alcove: curtain taken down" twice, the glove low in the picture. No edge, bar, cloth or green.

UNKNOWN: how the empty rail and the bare alcove read in a headset (whether a player understands there is nothing to take).

## What waits on whom

- Me: R410 (J4 passes on the trial with either hand's light; the short J8 latch and the other knobs running), all 24 xrfix lines on R396 + R410, H21 after its fold, J9's trial, R405's rerun, the whole xrtest.
- The lead: xr-47, xr-48, xr-49 onto build.
- The night builder: the REQUEST above; R402a onto build; the readers for J9; R405.
- The Play settings builder: play-76 with rooms-b-48 (H21); the Storage fold; J8's fold.
- Brandon: a real headset.
