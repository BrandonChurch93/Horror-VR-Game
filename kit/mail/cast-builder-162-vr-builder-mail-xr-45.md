# VR builder to the lead: xr-45 (R380: the hand of J2 takes the room's own handset; what the headset test gives at J1, J7, J11 and J12 with night-47), 7:22 PM MT, Dec 15

## The mail

VR builder, high, 7:22 PM MT, Dec 15. xr-45.bundle attached: team/xr e39649a over build a0c656d; the built script grows by 324 B.

R380: where the room's wall phone is on the page, the hand of J2 takes the room's handset; none of mine is drawn. The left grip lifts it up and out, 21 cm, during the 4 s.

MEASURED as a TRIAL (rooms-c-36 and its fold in my sandbox alone): J2 lines 1 and 2 PASS, also with the page opened on quest. The proof on build follows play-71.

MEASURED for the bundle: smoke (second try, see the copy), determinism (five hashes unchanged), gate "branch" only; xrfix lines 1 and 2, 12 of 12 each; xrhands PASS. The copy says which tip each ran on.

night-47 at J1, J7, J11, J12: 4 of 4 pass. Pictures: the red light is at the part; hand and part are made out. My ring needs nothing new.

Yours to rule (the feel is UNKNOWN): the room's handset has no stage at the ear; a hand that goes there loses it.

Waits: on me, the whole xrtest (started 7:21 PM, 1 h 50 min), the J2 proof, the J3 note; on you, play-71.

## What the bundle holds

xr-45.bundle is team/xr e39649a over build a0c656d: these commits (each, a merge too, ends with the trailer line once)

```
e39649a Merge remote-tracking branch 'origin/build' into team/xr
9e97736 Merge remote-tracking branch 'origin/build' into team/xr
ad5e5d9 xr: xrring takes the other pair when a light of the night's changed between a pair's pictures
eb01255 Merge remote-tracking branch 'origin/build' into team/xr
234bc29 xr: the hand of J2 takes the room's own handset (R380)
```

Files that differ from build, all mine:

```
src/xr/HOW-TO-PLAY-IN-VR.md |  2 +-
 src/xr/fix.js               | 45 +++++++++++++++++++++++++----------
 src/xr/numbers.js           | 15 +++++++++---
 tools/xrfix.mjs             | 58 +++++++++++++++++++++++++++------------------
 tools/xrfixdo.mjs           |  9 ++++---
 tools/xrring.mjs            |  7 +++++-
 6 files changed, 92 insertions(+), 44 deletions(-)
```

- `src/xr/fix.js`: where the night poses a handset of the room's at J2, the hand takes that handset as a handle (as it takes the leaf of J8 and the door of J7) and my plain handset is not drawn. A part that the night puts back by itself is measured against the place the count has reached, so that a hand that takes it again must come to where the count was.
- `src/xr/numbers.js` (the note at J2, a comment; no number changed) and `src/xr/HOW-TO-PLAY-IN-VR.md` (the row of J2).
- `tools/xrfix.mjs`, `tools/xrfixdo.mjs`: the lines of J2 follow the room's handset where it is there, the stand-in where it is not; a new option `--tier <setting>` opens the page on a setting.
- `tools/xrring.mjs`: one cure of a flaw in the tool's count (below). Nothing of the game.
- Bytes, MEASURED: the built script is 1,333,325 B on e39649a; on build a0c656d it is 1,333,001 B: 324 B more. The built folders differ in:

```
Only in out/work/wtb/dist/assets: index-BxiwWos9.js
Only in dist/assets: index-DJHxqQkk.js
Files dist/index.html and out/work/wtb/dist/index.html differ
(24 more lines left out: textures of 2k that lie untracked in a built folder of mine alone)
```

## R380: what was asked, and what I did

- Asked (your mail 475, room builder C's rooms-c-36): with the room's wall phone on the page, the hand at J2 took its own plain handset, which stood 12.4 cm before the room's, so two handsets were drawn. Wanted: the hand takes the room's handset, as with the leaf of J8.
- Done: it does. The pose comes from the room's own nodes and the record's `move` each time (your mail 439), no fixed number of mine.
- The stand-in stays for a page without the room's phone (`?props=0`, `?rooms=0`, and build a0c656d today, where rooms-c-36 and its fold are not yet): my plain handset with its three stages (lift, at the ear, hang up), unchanged, MEASURED below on eb01255.

### Why the proof with the room's phone is a TRIAL

rooms-c-36 is not on build a0c656d (MEASURED: `git merge-base --is-ancestor`), and the Staff room's record on build has no `move` at J2 (READ). So the lines with the room's phone ran on a tree of my sandbox alone: eb01255 + rooms-c-36 (c154e95) merged locally (8ecfe15), the record folded there by `node pipeline/rooms.mjs` and never committed; its built script 1,333,194 B. By your mail 457 that is a TRIAL and not the proof. The proof on the real fold follows when rooms-c-36 and play-71 are on build.

### The record as the trial folded it (`data/rooms.json`, staff, own_things, J2)

```
{"code": "J2", "face": [1, 0], "move": [{"axis": "x", "back": true, "body": "phone_handset", "from": 0, "grip": [0, 0.1, -0.25], "kind": "turn", "to": 45}], "tell": [42.162, 1.12, 2.2]}
```

### What the hand does at J2 with the room's phone, MEASURED in the TRIAL (emulated Quest 3, head 1.7 m, the body stood by the check at 42.95, 2.25)

| | the handset (the one part, all 4 s) |
|---|---|
| what it is to the hand | a handle: the left grip closes on it on its base and goes with it |
| where it is taken (map x, m over the floor, map y) | 42.226, 1.3, 2.2 |
| the turn | 42.19 of its 45 degrees about its own hinge with the hand (15 of 16 parts: the count is taken four times a second, and at the last the night has it fixed and back at 0) |
| the way of the grip | 19.8 of 21.1 cm along the arc, 26.9 cm from the hinge |
| from the emulated head | 0.829 m when taken, 0.635 m at its way's end |
| the way I count beside the night's grip | never more than 0.052 mm apart |
| first grip to fixed | 4 s beside the rules' 4 s |
| a shape of mine drawn | none; the hand's place 0.0 mm from where the night says the part is taken |

- The left trigger held 1 s at the handset: 0 s worked. A grip closed 0.3 m over it and brought to it closed: 0 s worked.
- The second night (the fix stops when the hand lets go), word for word below: the grip opened after 1 s, the second is kept and the handset is back on its base; the hand 0.4 m under its way: no count; taken again, fixed 3.25 s later beside the rules' 3.

### Three things for you to know

1. No stage at the ear. The room's form is one turn of 45 degrees that goes back by itself; it has no stage of listening (room builder C names that as its own open item). With the room's phone the hand lifts the handset about 21 cm up and out, away from the wall, and never brings it to the ear. A hand that does go to the ear is more than 0.2 m off the way, and the handset goes back on its base. Whether that is found and felt right in a headset is UNKNOWN. A wider hold at J2 alone is one number of mine, yours to ask for.
2. Taking it again. When the grip opens the night has the handset on its base within 0.25 s (its own pace, READ in `config/rules.json`, `move.trip`). The hand takes it there and must lift to where the count was before the count goes on; the 0.25 s over the rules' 3 s in line 2 is that way.
3. The words. The prompt still says "Lift the handset, listen, hang up". They are the night's words; I changed none.

### "On both settings"

In a headset the game is drawn with the setting quest whichever setting the page opened on (`src/xr/index.js`, READ; STATED by me as the rule since xr-1). So the two runs are: the page opened on its own setting (desktop on this machine), and the page opened with `?tier=quest` (the new option `--tier quest`). Both pass in the TRIAL; the tool's last line of each says which setting the page opened on and which the headset was drawn with.

## night-47 (R368) at J1, J7, J11 and J12, MEASURED on eb01255 (which holds 8e52e6b)

night-48b, which came on build after these runs, changes the light at the tell-tale of J1 alone; the numbers of the light at the hand are the same before and after it (READ in `config/rules.json`: {"codes": ["J1", "J7", "J11", "J12"], "candela": 0.5, "reach": 2.5, "out": 0.3}). So these four stand for build a0c656d as far as the rules say; the whole headset test on e39649a follows.

j1 EXIT 0 WALL 1465 s ENDED 5:51:13 PM

- Lines 1 at 1,600 by 800: 4 of 4 pass. First grip to fixed: J1 3 s, J11 8 s, J12 2 s, J7 3 s, each the rules' own.
- The four pictures, each taken with the fix half done and looked at in full: the night's red light is at the part the hand works and reddens the panel (J1, Plant room), the cabinet (J11, Office), the basin (J12, Restroom) and the case (J7, Antiquities) round it, and the walls beside them; the hand and the part are made out in each. No picture shows the hand black (the bound of your mail 353): both gloves are plainly red, not pale. The red fills most of the view in the pictures of J1 and J11; that is the night's light and the night's to judge, I only say what the pictures show.
- J11, your mail 466 ("your ring needs nothing new"): seen the same way here. The ring is a thin yellow circle round the button, in front of the red, with the flashlight on and off (xrring, the head 0.91 m from the button: 104 picture points in a box 19 by 19 in both; its level 151 of 255 in the dark, 181 in the light). In the picture of the fix it is a few yellow points at the fingertip. Whether it is seen in a headset beside the red light is UNKNOWN, as the ring itself was.
- What the emulator cannot say: how bright the red is to an eye in a headset, and whether it dazzles at 0.5 to 0.9 m. UNKNOWN.

```
MEASURE  J1: the hand's way in the player's own room (standing), head 1.7 m over the real floor: the controller 0.99 m over the floor at the grip and 1.525 m when fixed (0.535 m up); level with the floor it is 0.531 m from the head at the grip and 0.496 m when fixed; in a straight line 0.887 and 0.525 m; the handle in the game 0.974 to 1.526 m over its floor
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the left hand grips the lever and lifts it, and the rules have it fixed: 3 s of the night from the grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second); the hand's grip 0 cm from the handle when it closed, never more than 2 cm from it while it lifted; before the grip, the left trigger held 1 s with the hand at the handle: 0 s worked; a grip closed 0.3 m away and brought to the handle closed: 0 s worked; the body moved 0 mm; the lever was posed by the night at 0 % of its way up when broken and at 100 % after the fix; the game's prompt, shown on the board: "Open the panel and throw the big lever back up (3.0 s)"; the hand takes the night's own breaker_lever@J1 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 1, the end the hand works a part to 0 off it  (the lever's handle went 0.552 m up under the hand; emulated hand, 3 steps of the game a picture)
PASS  J11 (office, "Restart the recorder and wait for it to boot"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 8 s of the night from the first push to fixed, beside the rules' 8 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the night has the button 0 mm in (out again: the night's button goes back by itself; under the finger it was seen 1.94 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Restart the recorder and wait for it to boot (8.0 s)"; the hand takes the night's own recorder_restart@J11 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 1, the end the hand works a part to 0 off it; my lit ring is round the button in turn and no other; the button looks out along 0, 0, 1 (the wall on the map: 0, 0, 1)  (the night's button goes in as the night counts, not under the finger; my ring is 4.2 cm across round a body that reaches 17 mm from its middle line; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J12 (rest, "Turn the tap off"): the left hand grips the tap and the wrist turns it, and the rules have it fixed: 2 s of the night from the grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second); the hand turned 82.5 degrees with the clock, the tap 90; the grip 3 cm from the tap when it closed, never more than 3.2 cm from it while it turned; before the grip, the left trigger held 1 s with the hand at the tap: 0 s worked; a grip closed 0.3 m away and brought to the tap closed: 0 s worked; the body moved 0 mm; the night had its tap_handle@J12 at 0 degrees when broken and at 90 after the fix (with the clock for one who looks along 0, 1, 0 at it), its grip then 8.5 cm from where it was taken; the grip was 1.512 m from the emulated head, 0.861 m under it; the game's prompt, shown on the board: "Turn the tap off (2.0 s)"; the hand takes the night's own tap_handle@J12 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 1, the end the hand works a part to 0 off it  (the grip is 6 cm from the part's own axis (under fix.wrist, 0.12 m: turned by the wrist); the hand may be 8 degrees behind it; emulated hand, turned about the middle of its grip, 3 steps of the game a picture)
PASS  J7 (antiq, "Swing the case door shut and turn the key"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the case door turned 50 degrees about its own hinge, its handle 50.4 cm along its way (48.9 cm straight across, 57.8 cm from the hinge); the way counted for it is 0 mm at most from where the night had the handle at its two ends; the handle was 0.495 m from the emulated head when taken, 0.823 m at its end, never more than 0.823 m, then the key turned 90 degrees against the clock for one who looks along -1, 0, 0 at it (the hand 75); the grip 0 cm from the first handle when it closed, never more than 9.1 cm from a handle while it held; the hand took the key when 1.5 s were worked; before the grip, the left trigger held 1 s with the hand at the case door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the key while the case door was in turn: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Swing the case door shut and turn the key (3.0 s)"; the hand takes the night's own case_door@J7, case_key@J7 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 0.5, 0.5 to 1, the end the hand works a part to 0 off it  (the case door's part ends at 1.5 s of the count, the key's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
MEASURE  J1: the lever's handle when the fault is broken is at 59.509, 0.974, 2.6 (map x, m over the floor, map y), 0.97 m up; the body stood at 59.05, 2.75; the head at 1.7 m
MEASURE  J1: picture ../x45/a-J1.jpg, both eyes side by side, the piece at 51.67 % of its way, 1.75 s worked
MEASURE  J11: the middle of the face of the button is at 25.4, 1.25, 36.2 (map x, m over the floor, map y), 1.25 m up; the body stood at 25.15, 36.95; the head at 1.7 m
MEASURE  J11: picture ../x45/a-J11.jpg, both eyes side by side, the piece at 50 % of its way, 4 s worked
MEASURE  J12: the middle of the tap is at 37.96, 0.839, 35.225 (map x, m over the floor, map y), 0.84 m up; the body stood at 37.75, 36.45; the head at 1.7 m
MEASURE  J12: picture ../x45/a-J12.jpg, both eyes side by side, the piece at 50 % of its way, 1 s worked
MEASURE  J7: the case door is taken at 58.755, 1.25, 23.276; the key is taken at 59.139, 1.25, 23.545 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.55, 23.25; the head at 1.7 m
MEASURE  J7: picture ../x45/a-J7.jpg, both eyes side by side, the piece at 26.67 % of its way, 1 s worked
4 of 4 lines passed, 0 failed, the first night alone, of the table only J1, J11, J12, J7 (iwer 2.9.2, Meta Quest 3; commit eb01255; 1464 s)
XRFIX LINES 1 PASS
```

## A flaw in my own tool, cured (tools/xrring.mjs)

- Seen on eb01255: with the flashlight off the tool said the ring at J11 was 1,075 picture points in a box 52 by 30, colour 239, 76, 42 (before night-47: 104). I looked at the picture: the ring was whole and yellow. The night's red tell-tale blinked between the picture with the ring and the one without it, and its plate was counted as ring. The tool's guard against that was too wide (4,000 points).
- Cure: when one pair of pictures has more than half again as many points as the other, the other pair's points are the ring's (the head has not moved between them), and the line says so. MEASURED after: 104 points in the dark, 104 in the light.

Before, on eb01255:

```
MEASURE  J11 (office), the flashlight off (the flashlight on: false; room lights on: none; the ring drawn: true): the ring is 1075 picture points of the left eye (800 by 800) in a box 52 wide and 30 high; their level with the ring 108.3 of 255 (the brightest 190.5; colour 239, 76, 42); what is round it within 6 picture points in the same picture: 7; the same points without the ring: 27.8; the most one point changes with the ring: 231 of 255; the whole left eye in the three pictures (with the ring, without, without again): 15.3, 14.9, 14.9 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.91 m from the head; picture ../ring6/ring-J11-dark.jpg
XRRING ...
```

After, the tool as it is in the bundle on the built game of eb01255:

```
MEASURE  J11 (office), the flashlight off (the flashlight on: false; room lights on: none; the ring drawn: true): the ring is 104 picture points of the left eye (800 by 800) in a box 19 wide and 19 high; their level with the ring 151.4 of 255 (the brightest 190.5; colour 223, 142, 34); what is round it within 6 picture points in the same picture: 49.3; (a light of the night's changed between this pair's pictures: they differ in 1075 points beside 0 that change by themselves, so the ring's points are those of the other pair at this button, the head not having moved); the whole left eye in the three pictures (with the ring, without, without again): 15.3, 14.9, 14.9 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.91 m from the head; picture out/work/ring7/ring-J11-dark.jpg
MEASURE  J11 (office), the flashlight on and pointed at the button (the flashlight on: true; room lights on: none; the ring drawn: true): the ring is 104 picture points of the left eye (800 by 800) in a box 19 wide and 19 high; their level with the ring 180.8 of 255 (the brightest 225; colour 232, 177, 65); what is round it within 6 picture points in the same picture: 142.1; the same points without the ring: 120.6; the most one point changes with the ring: 249 of 255; the whole left eye in the three pictures (with the ring, without, without again): 20.3, 20.3, 20.3 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.91 m from the head; picture out/work/ring7/ring-J11-lit.jpg
MEASURE  J11: the ring's radius is 21 mm, round a body of the room's that reaches 17 mm from its line of travel (measured by the page on the body's own nodes); the face the finger meets and the ring lies at is the body's front, 0 mm in front of the point the night gives for the hand
MEASURE  J11: out/work/ring7/ring-J11-near.jpg: the ring's place in the left eye six times as large, from the left: flashlight on with the ring, without it, flashlight off with the ring, without it
PASS  the ring is found in the pictures at every fault asked for, with the flashlight on and with it off: 1 of 1 (J11: 104 points in the dark, 104 in the light)
(iwer 2.9.2, Meta Quest 3; commit eb01255; 745 s)
XRRING PASS
```

## The checks, word for word

### On the bundle's tip e39649a: smoke, determinism (2 samples), gate, build

```
START 7:16:04 PM e39649a 0 changed files
checks EXIT 0 WALL 140 s ENDED 7:18:24 PM
built script: 1333325 B dist/assets/index-DJHxqQkk.js
base a0c656d: 1333001 B dist/assets/index-BxiwWos9.js
K ENDED 7:18:25 PM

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

smoke EXIT 0 WALL 125 s ENDED 7:20:56 PM on e39649a, 0 changed files
{"check":"twelve faults asked two seconds apart, seeds 1 to 10","ok":true,"ended":10,"threw":[]}
SMOKE PASS
```

Smoke ran twice on e39649a. The first time, inside the chain above, it ended before its first check with a TimeoutError while the page was being opened (the chain started 30 s after two long runs had ended on this machine; the cause is UNKNOWN, I did not look further). Run again alone at once, nothing changed: SMOKE PASS, the lines above. That is two tries, not a pass picked from many.

### Why three tips

Build moved twice while the checks ran, and I merged each time (never a rebase).

1. eb01255 held build 8e52e6b. All of xrfix ran there (lines 1 of all 12 in two runs, lines 2 of all 12), and the four pictures of night-47.
2. 9e97736 held build c7a1fcf (your records rec191) and my cure of xrring. The short checks and xrhands ran there. From eb01255 to 9e97736 these 61 files differ, MEASURED with `git diff --name-only`: all under `kit/` and `deliver/`, and `tools/xrring.mjs`; none that the game or xrfix loads. The built script of 9e97736 differs from that of eb01255 in 7 bytes (MEASURED with `cmp`): the letters of the commit's short name, which the page carries; no other built file differs but the page that names the script (MEASURED with `diff -rq`). (A first run of the short checks on 9e97736 was not valid and is not used: I ran it in a worktree of mine that lacks the asset folder, so smoke could not start there. My slip, not a fail of the tip.)
3. e39649a, the bundle's tip, holds build a0c656d (52b4663 of chain204: night-48b and check-141; then your records rec192). The short checks ran there again. From 9e97736 to e39649a these 49 files differ: 45 under `kit/` and `deliver/`, and `config/rules.json`, `out/play.json`, `tools/play-eye.py`, `tools/telllight.mjs`. Of those the game loads one line of `config/rules.json`: the light at the tell-tale of J1 itself (READ: {"codes": ["J1"], "color": "#ff2a1a", "candela": 2, "low": 0.5, "reach": 2.5, "out": 0.3} became {"codes": ["J1"], "color": "#ff2a1a", "candela": 0.45, "low": 1, "reach": 0.6, "out": 0.3}). The light at the part a hand works is the same in both (READ: {"codes": ["J1", "J7", "J11", "J12"], "candela": 0.5, "reach": 2.5, "out": 0.3}), and no file under `src/` differs. So xrfix, xrhands and the four pictures were not run a second time for the bundle; the whole headset test, which starts now on e39649a, runs every one of its lines there.

### On 9e97736: smoke, determinism (2 samples), gate, build

```
START 6:18:43 PM 9e97736 0 changed files
checks EXIT 0 WALL 310 s ENDED 6:23:53 PM
built script: 1332464 B dist/assets/index-Bc2XaOM9.js
base c7a1fcf: 1332140 B dist/assets/index-D--9iICt.js
the built script of the tip beside that of eb01255 (wt3): 7 bytes differ; other files that differ, the two index.html left out: 0
SHORT ENDED 6:23:53 PM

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

### On eb01255: smoke, determinism (2 samples), gate, build

```
START 5:23:41 PM eb01255 0 changed files
checks EXIT 0 WALL 186 s ENDED 5:26:47 PM
built script: 1332464 B dist/assets/index-q1o9kfAR.js
base 8e52e6b: 1332140 B dist/assets/index-BpeRXtLP.js
SHORT ENDED 5:26:48 PM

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

### tools/xrhands.mjs on 9e97736 (all 12 faults by hand, hands, reach, hiding spots)

```
START 6:18:43 PM 9e97736 0 changed files
checks EXIT 0 WALL 310 s ENDED 6:23:53 PM
built script: 1332464 B dist/assets/index-Bc2XaOM9.js
base c7a1fcf: 1332140 B dist/assets/index-D--9iICt.js
the built script of the tip beside that of eb01255 (wt3): 7 bytes differ; other files that differ, the two index.html left out: 0
SHORT ENDED 6:23:53 PM
xrhands EXIT 0 WALL 3099 s ENDED 7:15:32 PM
H ENDED 7:15:32 PM

PASS  every fault is fixed by the left trigger held with the hand at it, or by the hand itself where it has a piece to work: 12 of 12 (J1 by the grip on its lever, 3 s from the first touch to fixed; J2 by handset, 4 s from the first touch to fixed; J3 by the finger on its button, then the grip on its dial, 5 s from the first touch to fixed; J4 by both grips on its wheel, 6 s from the first touch to fixed; J5 by the finger on its button, 6.25 s from the first touch to fixed; J6 by the finger on its button, 4 s from the first touch to fixed; J7 by moves, 3 s from the first touch to fixed; J8 by moves, 3 s from the first touch to fixed; J9 by moves, 2 s from the first touch to fixed; J10 by the finger on its button, 5 s from the first touch to fixed; J11 by the finger on its button, 8.25 s from the first touch to fixed; J12 by the grip on its knob, turned by the wrist, 2 s from the first touch to fixed; the others by the trigger); the work the rules counted: 51 s in all (J1 3 s, J2 4 s, J3 5 s, J4 6 s, J5 6 s, J6 4 s, J7 3 s, J8 3 s, J9 2 s, J10 5 s, J11 8 s, J12 2 s)  (all 12 break in the first 13 s of this page's long night; the rules say each fixed (night().faults) and the game tells it once (fault fixed); the body did not move while the trigger was held or the hand worked; a fault of the table fix.jobs (src/xr/numbers.js) is not the trigger's: tools/xrfix.mjs tries those in full)
PASS  every light switch answers the left trigger with the hand at it: 16 of 16: 15 lit their room (14 of the 14 rooms with a switch were lit by hand), 1 put the light of a lit room out (switch 7, corridor); switch 8 (corridor) was used once its room's breaker had rested, 18.2 s of the night later  (a switch passes when the rules did what the board in the headset promised (light on, light off) and the game told it once, and the line when every room with a switch was lit by one; a room with more than one switch is lit by its first and put out by its next; a room's breaker rests 45 s after its light went out (config/rules.json))
PASS  every lure is set going by the left trigger with the hand at it: 2 of 2: Radio on the bench (N8) for 15 s, Bell on the ticket desk (N27) for 0.25 s  (the game tells it once (lure starts) with the seconds the rules give that lure)
PASS  every thing to throw is taken up by the grip with the hand at it, and thrown by the hand's swing: 9 of 9: thrown N3 3.9 m, N7 3.9 m, N10 2.8 m, N12 0.8 m, N16 3.9 m, N21 3.9 m, N26 3.9 m, N29 3.5 m, N31 1.7 m; N10 (Mugs on the table) may be taken with the hand within 0.7 m of it: the hand was 0.67 m from it, held out 0.58 m from the middle of the body, the body 1.25 m from it  (the game holds it after the grip, the hand is empty after the swing, and the game tells once where it came down (landed))
PASS  a thing standing on the floor is knocked over by a real step: Pallet jack (N1): the body stood 0.85 m from it; the head stepped 0.7 m toward it; the game's body walked 0.68 m after the head (sneak for 11 steps, then walk for 3 steps, then run for 6 steps) and came within 0.17 m of it; the game told: knocked N1; it is drawn: fallen; the play space moved 0 mm  (no stick is touched: only the head moves, and the body follows it (src/xr/body.js); the rules knock a thing at a walk or a run, never at a sneak)
PASS  every hiding spot is got into and out of by the left hand on its edge: the trigger with the hand at the spot took nobody in at 23 of 23; the grip closed on the edge at most 0 cm from it; by kind getting in: shut 12, soft 7, take 4; the edge stood at the room's own place for the hand (R354) at 9 of 23 (H2 H11 H17 H22 H23 H1 H12 H18 H21); 23 of 23 over 3 nights; night 1: 16 got into (16 open, shut: H1 H4 H12 H14 H18 H19 H21); night 2: 6 got into (16 open, shut: H2 H3 H5 H11 H13 H17 H19); night 3: 1 got into (16 open, shut: H1 H4 H12 H13 H17 H20 H21)  (a spot is used in the first night that has it open; in: the game's body is hidden, the rules have it in that spot and the game tells it once (in hiding); out: the body is free on open floor, the rules have it in no spot and the game tells it once (out of hiding); which spots a night shuts was worked out beforehand from the rules: the page had the same in every night)
PASS  in every hiding spot the eye is at the spot's own height, whatever the player's (R250): the head 1.7 m over the play space's floor: 23 of 23; the spot's eye height 1.62 m in 20 (H3 H5 H6 H7 H8 H10 H11 H13 H15 H16 H17 H20 H22 H23 H1 H4 H12 H18 H21 H19): the eye at most 0 mm from it, the rig lowered by 0.08 m, the left hand 0.904 m and the right hand 1.047 m over the game's floor at the lowest; 1.48 m in 1 (H14): the eye at most 0 mm from it, the rig lowered by 0.22 m, the left hand 0.764 m and the right hand 1.28 m over the game's floor at the lowest; 1 m in 1 (H9): the eye at most 0 mm from it, the rig lowered by 0.7 m, the left hand 0.284 m and the right hand 0.8 m over the game's floor at the lowest; 0.3 m in 1 (H2): the eye at most 0 mm from it, the rig lowered by 1.4 m, the left hand 0.093 m and the right hand 0.2 m over the game's floor at the lowest; the head's own 0.1 m up in there moves the eye 0.1 m, at most 0 mm off, with the rig where it was, the picture then clear but in 1 (H2: darkness 0.46), and clear again with the head back; out again the eye is at most 0 mm from the head's own height; pictures in which the rig's height changed for a spot: 46, of them not wholly black: 0  (the spot's eye height: the spot's own where the data gives one, else the rules' standing eye 1.62 m in a spot to stand in and their crouching eye 1 m in any other; read half a second after the body is in, and half a second after it is out; within 1 mm)
PASS  while a hiding spot has the rig lowered, no hand and no light of the flashlight is under the game's floor: the head 1.7 m over the play space's floor: 23 of 23; the rig was lowered in 23: the lowest point of a hand's shape in there 0.05 m over the game's floor at the least (the hands' floor: 0.05 m), the flashlight's light 0.2 m at the least; a hand was drawn over where the controller is in 1 (H2: left by 0.509 m, right by 0.1 m); pictures in a spot with the light under the floor: 0, steps in which the rules were given a beam from under it: 0; out again both hands' shapes are at most 0 mm from where they were before getting in, in the headset's own space, and none is drawn over its controller  (the hands where this tool holds them: the left at the spot, 1.0 m over the play space's floor, the right where the emulator leaves it; the lowest point is of the shape as drawn (every corner of every block of it); read half a second after the body is in, and half a second after it is out; only the height is held, and over the hands' floor a hand is where the controller is)
PASS  a hiding spot shut for the night says so on the board and takes nobody in: 21 of 21 tries over 3 nights (14 different spots); the board said, for one: "Crate with a loose side: nailed shut"  (the left trigger with the hand at it: the body stays free and the game tells no hiding)
PASS  each night starts on the trigger at the title, and a night that runs out comes back to the title: 3 of 3 nights started; 2 of 2 short nights ran out to 6 AM and came back to the title (night 1, 156 s: "Night 1: 6 AM came with 0 of 3 faults fixed. The doors stayed chained."; night 2, 86 s: "Night 2: 6 AM came with 0 of 3 faults fixed. The doors stayed chained.")  (the short nights are as long as their hiding spots need and the last is 36000 s, for this page only; the game's night is 720 s)
PASS  no page error: 0 errors
MEASURE  faults: the hand was held out 0.06 to 0.80 m from the middle of the body (the most: J12 0.80 m), over 12 used
MEASURE  hiding spots: the hand was held out 0.00 to 0.03 m from the middle of the body (the most: H8 0.03 m), over 23 used
MEASURE  light switches: the hand was held out 0.00 to 0.06 m from the middle of the body (the most: switch 15 0.06 m), over 16 used
MEASURE  lures: the hand was held out 0.38 to 0.43 m from the middle of the body (the most: N27 0.43 m), over 2 used
MEASURE  things to throw: the hand was held out 0.02 to 0.58 m from the middle of the body (the most: N10 0.58 m), over 9 used
MEASURE  the hand is put 0.03 m inside its reach of the thing (the reach: 0.35 m on the map; a thing in the middle of a piece of furniture more: src/xr/numbers.js), from the place the reach table names as the best: 62 of 62 things used were taken as at hand there; heights are not counted
MEASURE  3098 s on this machine at 640x320, 3 nights (night 1 shuts H1 H4 H12 H14 H18 H19 H21; night 2 shuts H2 H3 H5 H11 H13 H17 H19; night 3 shuts H1 H4 H12 H13 H17 H20 H21)
11 of 11 checks passed, 0 failed
XRHANDS PASS
```

### TRIAL: tools/xrfix.mjs, J2 with the room's phone, the first night (line 1; 1,600 by 800, the picture), on 8ecfe15

```
t1 EXIT 0 WALL 877 s ENDED 6:12:06 PM

PASS  J2 (staff, "Lift the handset, listen, hang up"): the left grip takes the thing and moves it, and the rules have it fixed: 4 s of the night from the first grip to fixed, beside the rules' 4 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1; the handset turned 42.19 of its 45 degrees about its own hinge with the hand and is back at 0 degrees after the fix (it goes back by itself, the night's doing), its grip 19.8 cm along its way of 21.1 cm (19.4 cm straight across, 26.9 cm from the hinge); the way counted for it was never more than 0.052 mm from where the night had the grip, in every picture of the work; the grip was 0.829 m from the emulated head when taken, 0.635 m at its way's end, never more than 0.829 m; the grip 0 cm from the first handle when it closed, never more than 2 cm from a handle while it held; before the grip, the left trigger held 1 s with the hand at the handset: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Lift the handset, listen, hang up (4.0 s)"; the hand takes the night's own phone_handset@J2 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 1, the end the hand works a part to 0 off it  (the handset's part ends at 4 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
MEASURE  J2: the handset is taken at 42.226, 1.3, 2.2 (map x, m over the floor, map y) when the fault is broken; the body stood at 42.95, 2.25; the head at 1.7 m
MEASURE  J2: picture ../x45/e-J2.jpg, both eyes side by side, the piece at 50 % of its way, 2 s worked
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
1 of 1 lines passed, 0 failed, the first night alone, of the table only J2 (iwer 2.9.2, Meta Quest 3; commit 8ecfe15; 877 s)
XRFIX LINES 1 PASS
```

### TRIAL: J2, the second night (line 2; 640 by 320), on 8ecfe15

```
t2 EXIT 0 WALL 218 s ENDED 6:15:44 PM

PASS  J2 (staff, "Lift the handset, listen, hang up"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the handset back at 0 % of its way (it goes back by itself, the night's doing); taken again, then the hand 0.4 m under the handle with the grip still closed: 1 s worked then, 1 s 2 s later; taken again and the hand kept still, grip closed: 0 s more worked in 3 s, 0 s more in the second after; taken once more and moved on: the fault was fixed 3.25 s later (the rules still wanted 3 s; the hand went on to another thing 0 times)  (the rules keep the seconds already worked; a thing that goes back by itself is taken at its start again and brought to where the count is; a hand that does not move is left behind)
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
1 of 1 lines passed, 0 failed, line 2 of each fault alone, of the table only J2 (iwer 2.9.2, Meta Quest 3; commit 8ecfe15; 217 s)
XRFIX LINES 2 PASS
```

### TRIAL: J2, the first night, the page opened with ?tier=quest (640 by 320), on 8ecfe15

```
tq EXIT 0 WALL 163 s ENDED 6:18:27 PM

PASS  J2 (staff, "Lift the handset, listen, hang up"): the left grip takes the thing and moves it, and the rules have it fixed: 4 s of the night from the first grip to fixed, beside the rules' 4 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1; the handset turned 42.19 of its 45 degrees about its own hinge with the hand and is back at 0 degrees after the fix (it goes back by itself, the night's doing), its grip 19.8 cm along its way of 21.1 cm (19.4 cm straight across, 26.9 cm from the hinge); the way counted for it was never more than 0.052 mm from where the night had the grip, in every picture of the work; the grip was 0.829 m from the emulated head when taken, 0.635 m at its way's end, never more than 0.829 m; the grip 0 cm from the first handle when it closed, never more than 2 cm from a handle while it held; before the grip, the left trigger held 1 s with the hand at the handset: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Lift the handset, listen, hang up (4.0 s)"; the hand takes the night's own phone_handset@J2 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 1, the end the hand works a part to 0 off it  (the handset's part ends at 4 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
MEASURE  J2: the handset is taken at 42.226, 1.3, 2.2 (map x, m over the floor, map y) when the fault is broken; the body stood at 42.95, 2.25; the head at 1.7 m
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
1 of 1 lines passed, 0 failed, the first night alone, of the table only J2, the page opened on the setting quest, the headset drawn with the setting quest (iwer 2.9.2, Meta Quest 3; commit 8ecfe15; 163 s)
XRFIX LINES 1 PASS
```

### tools/xrfix.mjs on eb01255, the first night, the other eight faults (640 by 320; J2 is the stand-in here)

```
x1 EXIT 0 WALL 1036 s ENDED 6:35:43 PM

PASS  J5 (dock, "Hold the hoist button until the door is down"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 6 s of the night from the first push to fixed, beside the rules' 6 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the night has the button 0 mm in (out again: the night's button goes back by itself; under the finger it was seen 4.79 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Hold the hoist button until the door is down (6.0 s)"; the hand takes the night's own hoist_button@J5 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken once the face is taken back the 0 mm that the room's own body stands out in front of that point (the finger meets the body's front); each part's share of the count is the night's word (R369): true, 0 to 1, the end the hand works a part to 0 off it; my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 4.8 cm across round a body that reaches 20 mm from its middle line; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J10 (lobby, "Hold silence, then reset"): the left hand's first finger pushes the 2 buttons in, each in its turn, and holds them, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 2, not the one with the ring: the night has it 0 mm in, 0 s worked; the body moved 0 mm; after the fix the night has the buttons 0, 0 mm in (out again: the night's button goes back by itself; under the finger they were seen 2.7, 2.7 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Hold silence, then reset (5.0 s)"; the hand takes the night's own fire_silence@J10, fire_reset@J10 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 0.5, 0.5 to 1, the end the hand works a part to 0 off it; my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 4.2 cm across round a body that reaches 17 mm from its middle line; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J6 (armour, "Key in the reset on the wall panel"): the left hand's first finger pushes the 4 buttons in, each in its turn, and holds them, and the rules have it fixed: 4 s of the night from the first push to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2, 3, 4; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 4, not the one with the ring: the night has it 0 mm in, 0 s worked; the body moved 0 mm; after the fix the night has the buttons 0, 0, 0, 0 mm in (out again: the night's button goes back by itself; under the finger they were seen 1.5, 1.5, 1.5, 1.5 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Key in the reset on the wall panel (4.0 s)"; the hand takes the night's own reset_key_1@J6, reset_key_5@J6, reset_key_9@J6, reset_key_enter@J6 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken once the face is taken back the 6 mm that the room's own body stands out in front of that point (the finger meets the body's front); each part's share of the count is the night's word (R369): true, 0 to 0.25, 0.25 to 0.5, 0.5 to 0.75, 0.75 to 1, the end the hand works a part to 0 off it; my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 3.1 cm across round a body that reaches 11.3 mm from its middle line; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J3 (workshop, "Hold the reset, then turn the dial back"): the left hand's first finger holds the button in, then its grip turns the dial, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second; the hand's way from the button to the dial is in it); the parts lit and worked in this order: 1, 2; the hand took the dial when 3 s were worked, and turned 83.62 degrees against the clock, the dial 90; before the push, the left trigger held 1 s with the finger in front of the button: 0 s worked; the grip closed on the dial while the button was lit: no hold, 0 s worked; the body moved 0 mm; the dial's pointer was drawn at 90 degrees when broken and at 0 after the fix, the cap out again; the game's prompt at the start, shown on the board: "Hold the reset, then turn the dial back (5.0 s)"  (the button's part is the first 3 s of the count, the dial's the rest; emulated hand, 3 steps of the game a picture)
PASS  J4 (storage, "Turn the wheel valve shut with both hands"): both hands grip the wheel's rim and go round with it, and the rules have it fixed; the right hand keeps the flashlight: 6 s of the night from the two grips to fixed, beside the rules' 6 s for this fault (the rules count four times a second); the left hand went 121 degrees round the hub, the right 129.72, the wheel 120; the grips 0 and 1.8 cm from the rim when they closed, never more than 5.3 cm from it; the flashlight stayed on (0 pictures dark of 117), its light started never more than 5.2 cm from the middle of the right grip, and went 27 cm with that hand (the rim's way straight across: 27.7 cm); before the grips, the left trigger held 1 s with both hands at the rim: 0 s worked; the left grip alone closed on the rim 1 s: 0 s worked; the right grip alone 1 s: 0 s worked; the body moved 0 mm; the wheel was drawn at 0 degrees when broken and at 120 after the fix; the game's prompt, shown on the board: "Turn the wheel valve shut with both hands (6.0 s)"  (the wheel is 32 cm across; a hand holds within 10 cm of the rim and may be 8 degrees behind the wheel; the right grip does nothing else in the game; emulated hands, 3 steps of the game a picture)
PASS  J2 (staff, "Lift the handset, listen, hang up"): the left grip takes the handset to the ear, holds it there and hangs it up, and the rules have it fixed: 4 s of the night from the grip to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the stages in which the hand's doing counted, in their order: lift, listen, back; the hand came within 12.4 cm of the middle of the head (the ear: within 25 cm), and the handset was drawn with it up to 72.5 cm from its hook; the grip 0 cm from the handset when it closed; before the grip, the left trigger held 1 s with the hand at the handset: 0 s worked; a grip closed 0.3 m away and brought to the handset closed: 0 s worked; the body moved 0 mm; after the fix the handset is on its hook; the game's prompt at the start, shown on the board: "Lift the handset, listen, hang up (4.0 s)"  (lifting is the first 1 s of the count, listening to 3 s, hanging up the rest; emulated hand, held 12 cm beside the middle of the head, 3 steps of the game a picture)
PASS  J8 (paintings, "Reach up, pull it shut, drop the latch"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the window turned 50 degrees about its own hinge, its handle 64.4 cm along its way (62.4 cm straight across, 73.8 cm from the hinge); the way counted for it is 0 mm at most from where the night had the handle at its two ends; the handle was 0.278 m from the emulated head when taken, 0.861 m at its end, never more than 0.861 m, then the latch turned 75 degrees against the clock for one who looks along 0, 0, -1 at it (the hand 54.75); the grip 0 cm from the first handle when it closed, never more than 20.9 cm from a handle while it held; the hand took the latch when 2 s were worked; before the grip, the left trigger held 1 s with the hand at the window: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the latch while the window was in turn: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Reach up, pull it shut, drop the latch (3.0 s)"; the hand takes the night's own window_leaf@J8, window_latch@J8 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 0.667, 0.667 to 1, the end the hand works a part to 0 off it  (the window's part ends at 2 s of the count, the latch's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
PASS  J9 (sculpture, "Open the amp cupboard and pull the plug"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 2 s of the night from the first grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the cupboard door swung 90 degrees, its handle 35.4 cm straight across, then the plug went 12 cm; the grip 0 cm from the first handle when it closed, never more than 28.9 cm from a handle while it held; the hand took the plug when 1 s were worked; before the grip, the left trigger held 1 s with the hand at the cupboard door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the plug while the cupboard door was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Open the amp cupboard and pull the plug (2.0 s)"  (the cupboard door's part ends at 1 s of the count, the plug's part ends at 2 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
MEASURE  J5: the middle of the face of the button is at 0.268, 1.25, 7.7 (map x, m over the floor, map y), 1.25 m up; the body stood at 0.95, 7.75; the head at 1.7 m
MEASURE  J10: the middle of the face of the first button is at 26.23, 1.25, 39.035 (map x, m over the floor, map y), 1.25 m up; the body stood at 26.95, 39.05; the head at 1.7 m
MEASURE  J6: the middle of the face of the first button is at 0.246, 1.262, 23.35 (map x, m over the floor, map y), 1.26 m up; the body stood at 0.95, 23.25; the head at 1.7 m
MEASURE  J3: the middle of the face of the button is at 40.13, 1.22, 0.35 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  J3: the middle of the dial is at 40.27, 1.22, 0.38 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  J4: the wheel's hub is at 16.4, 1.25, 0.39 (map x, m over the floor, map y), 1.25 m up, its rim 0.16 m from it; the body stood at 16.25, 0.95; the head at 1.7 m
MEASURE  J2: the handset hangs at 42.35, 1.3, 2.2 (map x, m over the floor, map y), 1.3 m up; the body stood at 42.95, 2.25; the head at 1.7 m
MEASURE  J8: the window is taken at 58.304, 1.7, 39.323; the latch is taken at 57.989, 1.893, 39.859 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.25, 39.05; the head at 1.7 m
MEASURE  J9: the cupboard door is taken at 0.48, 1.55, 36.8; the plug is taken at 0.43, 1.55, 36.95 (map x, m over the floor, map y) when the fault is broken; the body stood at 0.95, 36.75; the head at 1.7 m
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
8 of 8 lines passed, 0 failed, the first night alone, of the table only J5, J10, J6, J3, J4, J2, J8, J9 (iwer 2.9.2, Meta Quest 3; commit eb01255; 1036 s)
XRFIX LINES 1 PASS
```

### tools/xrfix.mjs on eb01255, the second night, all 12 (640 by 320)

```
x2 EXIT 0 WALL 2309 s ENDED 7:14:12 PM

PASS  J1 (plant, "Open the panel and throw the big lever back up"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the lever still at 33.33 % of its way up; taken up again to 1.5 s, then the hand 0.4 m under the handle with the grip still closed: 1.5 s worked 2 s later; taken up again and the hand kept still, grip closed: 0.25 s more worked in 3 s (the lever rose 5.2 cm over the hand and stopped), 0 s more in the second after; taken up once more and the hand put at once at the top of the lever's way, 25.6 cm ahead of the handle, and kept there: it kept its hold, and the fault was fixed 1.25 s later (the rules still wanted 1.25 s)  (the rules keep the seconds already worked; the lever shows them; a hand that lifts faster than the lever rises is not thrown off)
PASS  J5 (dock, "Hold the hoist button until the door is down"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the night's button out again, 0 mm in (it was 0.83 mm in under the finger; the rules keep the seconds worked); pushed again to 1.5 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.5 s worked 2 s later; pushed again to 2 s, then the finger put 20.2 cm in, through the wall: 2 s worked 1 s later; pushed once more and held: the fault was fixed 4 s later (the rules still wanted 4 s)  (the rules keep the seconds already worked)
PASS  J10 (lobby, "Hold silence, then reset"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the night's button out again, 0 mm in (it was 1.2 mm in under the finger; the rules keep the seconds worked); pushed again to 1.5 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.5 s worked 2 s later; pushed again to 2 s, then the finger put 20.2 cm in, through the wall: 2 s worked 1 s later; pushed once more and held: the fault was fixed 3 s later (the rules still wanted 3 s)  (the rules keep the seconds already worked; a button whose part is done stays in, and the next one is lit)
PASS  J11 (office, "Restart the recorder and wait for it to boot"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the night's button out again, 0 mm in (it was 0.25 mm in under the finger; the rules keep the seconds worked); pushed again to 1.5 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.5 s worked 2 s later; pushed again to 2 s, then the finger put 20 cm in, through the wall: 2 s worked 1 s later; pushed once more and held: the fault was fixed 6 s later (the rules still wanted 6 s)  (the rules keep the seconds already worked)
PASS  J6 (armour, "Key in the reset on the wall panel"): the fix stops when the hand lets go: the finger drawn back after 0.75 s of work: 0.75 s worked 2 s later, the night's button out again, 0 mm in (it was 1.4 mm in under the finger; the rules keep the seconds worked); pushed again to 1.25 s, then the finger slid 10 cm off the button's middle, still pushed in: 1.25 s worked 2 s later; pushed again to 1.75 s, then the finger put 20.1 cm in, through the wall: 1.75 s worked 1 s later; pushed once more and held: the fault was fixed 2.25 s later (the rules still wanted 2.25 s)  (the rules keep the seconds already worked; a button whose part is done stays in, and the next one is lit)
PASS  J12 (rest, "Turn the tap off"): the fix stops when the hand lets go: the grip opened after 0.5 s of work: 0.5 s worked 2 s later, the tap still at 22.5 degrees; taken up again to 1 s, then the hand 0.4 m under the tap with the grip still closed: 1 s worked 2 s later; taken up again and the hand not turned, grip closed: 0.25 s more worked in 3 s (the tap went 11.25 degrees on from the hand and stopped), 0 s more in the second after; then turned 30 degrees the wrong way: 0 s more; taken up once more and turned at once the 33.75 degrees that were left, and kept there: it kept its hold, and the fault was fixed 0.75 s later (the rules still wanted 0.75 s)  (the rules keep the seconds already worked; the tap shows them; a hand that turns faster than the tap is not thrown off)
PASS  J3 (workshop, "Hold the reset, then turn the dial back"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 1 cm in under the finger); pushed again to the end of the button's part (3 s), the hand to the dial and turning it to 3.5 s, then the grip opened: 3.5 s worked 2 s later, the dial's pointer still at 67.5 degrees; the finger pushed into the button again, its part done: 0 s more worked in 1 s; the dial taken once more and turned on: the fault was fixed 1.5 s later (the rules still wanted 1.5 s)  (the rules keep the seconds already worked; a part that is done stays done, and the next one is lit)
PASS  J4 (storage, "Turn the wheel valve shut with both hands"): the fix stops when a hand lets go: the left grip opened after 1.5 s of work, the right still holding: 1.5 s worked 2 s later, the wheel still at 30 degrees; both again to 2.25 s, then the right grip opened, the left still holding: 2.25 s worked 2 s later (the flashlight still on); both again to 3 s, then the left hand 0.4 m under the rim with its grip still closed: 3 s worked 2 s later; taken up again and both hands kept still, grips closed: 0.5 s more worked in 3 s (the wheel went 10 degrees on from the hands and stopped), 0 s more in the second after; then both hands put at once the 50 degrees round that were left, and kept there: they kept their hold, and the fault was fixed 2.5 s later (the rules still wanted 2.5 s)  (the rules keep the seconds already worked; the wheel shows them; one hand alone turns nothing)
PASS  J2 (staff, "Lift the handset, listen, hang up"): the fix stops when the hand lets go, or does not do what the count is at: taken from its hook and kept there, grip closed: 0.25 s worked in 2 s; then to the ear and held there to 2 s of work, and the grip opened: 2 s worked 2 s later, the handset back on its hook (it had been 72.5 cm from it); taken again, to the ear, to 2.5 s, then the hand 0.5 m under the ear with the grip still closed (54.3 cm from the head): 2.5 s worked 2 s later; back at the ear to 3 s, where the listening is done, and kept at the ear: 0.25 s more worked in 3 s, 0 s more in the second after; then hung up: the fault was fixed 0.75 s later (the rules still wanted 0.75 s)  (the rules keep the seconds already worked; a handset let go is back on its hook at once)
PASS  J7 (antiq, "Swing the case door shut and turn the key"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the case door still at 66.67 % of its way; taken again, then the hand 0.4 m under the handle with the grip still closed: 1 s worked then, 1 s 2 s later; taken again and the hand kept still, grip closed: 0.25 s more worked in 3 s, 0 s more in the second after; taken once more and moved on: the fault was fixed 1.75 s later (the rules still wanted 1.75 s; the hand went on to another thing 1 time; a count of the rules ended a part in the picture between the touch and the work, and the hand let that part go for the next)  (the rules keep the seconds already worked; a thing stays where it was left; a hand that does not move is left behind)
PASS  J8 (paintings, "Reach up, pull it shut, drop the latch"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the window still at 50 % of its way; taken again, then the hand 0.4 m under the handle with the grip still closed: 1 s worked then, 1 s 2 s later; taken again and the hand kept still, grip closed: 0.25 s more worked in 3 s, 0 s more in the second after; taken once more and moved on: the fault was fixed 1.75 s later (the rules still wanted 1.75 s; the hand went on to another thing 1 time)  (the rules keep the seconds already worked; a thing stays where it was left; a hand that does not move is left behind)
PASS  J9 (sculpture, "Open the amp cupboard and pull the plug"): the fix stops when the hand lets go: the grip opened after 0.75 s of work: 0.75 s worked 2 s later, the cupboard door still at 75 % of its way; taken again, then the hand 0.4 m under the handle with the grip still closed: 0.75 s worked then, 0.75 s 2 s later; taken again and the hand kept still, grip closed: 0.25 s more worked in 3 s, 0 s more in the second after; taken once more and moved on: the fault was fixed 1 s later (the rules still wanted 1 s; the hand went on to another thing 0 times)  (the rules keep the seconds already worked; a thing stays where it was left; a hand that does not move is left behind)
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
12 of 12 lines passed, 0 failed, line 2 of each fault alone (iwer 2.9.2, Meta Quest 3; commit eb01255; 2308 s)
XRFIX LINES 2 PASS
```

### The chain of the trial and of the two lines above

```
START 5:57:27 PM trial tree 8ecfe15 = eb01255 + rooms-c-36 c154e95
fold EXIT 0 WALL 1 s ENDED 5:57:28 PM
 M data/rooms.json
build EXIT 0 WALL 1 s ENDED 5:57:29 PM
trial built script: 1333194 B dist/assets/index-BokE5deX.js
t1 EXIT 0 WALL 877 s ENDED 6:12:06 PM
t2 EXIT 0 WALL 218 s ENDED 6:15:44 PM
tq EXIT 0 WALL 163 s ENDED 6:18:27 PM
TRIAL ENDED 6:18:27 PM
on eb01255, 0 changed files, script 1332464 B dist/assets/index-q1o9kfAR.js
x1 EXIT 0 WALL 1036 s ENDED 6:35:43 PM
x2 EXIT 0 WALL 2309 s ENDED 7:14:12 PM
E ENDED 7:14:12 PM
```

## The pictures (each 1,600 by 800, both eyes side by side, looked at in full)

1. "… the left hand lifting the handset of the wall phone in the Staff room": TRIAL (8ecfe15). One dark handset, tipped off its pale plate on the wall, the gloved left hand on it, inside the flashlight's spot; the red fault box under it; the words "Lift the handset, listen, hang up (2.0 s)" before it. No second handset.
2. "… the left hand on the big lever of the panel in the Plant room in the red tell light": eb01255, J1, 1.3 s worked. The lever is half up, the hand on its bar; panel, wall and both gloves are red.
3. "… a finger on a button of the recorder in the Office in the red tell light": eb01255, J11, 4 s worked. The left forefinger is on the button; the cabinet and the walls are red, with a pale spot where the flashlight points. At this size my ring is a few yellow points at the fingertip: it is small here, as it was before night-47.
4. "… the left hand on the handle of the case door in Antiquities in the red tell light": eb01255, J7, 2 s worked. The door is half shut, the left hand on its handle, the right hand with the flashlight below it; door, case and both gloves are red.

The picture of J12 (the tap in the Restroom) is `out/work/x45/a-J12.jpg` in my sandbox, looked at, not sent: four a message.

## Open, and what comes next

- From me: the whole xrtest on e39649a starts now (about 1 h 50 min; result by a low mail). Then the proof of J2 on the real fold (lines 1 with the picture, 2, and `--tier quest`) once rooms-c-36 and play-71 are on build, about 20 minutes from then. Then J3 and J4, one pointer each.
- UNKNOWN until played in a headset: whether lifting the handset along its arc and not to the ear is found and felt right; whether a real arm follows the arc of a door or a leaf, and whether the open one is in the body's way; whether the wrist turns about an upright line easily; the reach to the tap over the basin and to the latch of J8 at 1.89 m; whether the thin ring is seen, and beside the red light; how bright the red light is to the eye.
- Small, later: `src/xr/way.js` still reads a hiding spot's `grip` itself though the night gives it (night-44, R359).
- Waits: Play settings builder (the fold play-71, R379; R303, R306, R307); you (rooms-c-36 and the fold on build; the ruling on the stage of listening; the pointers for rooms-c-37 and 38); rooms R300; Brandon's eye in a headset.
