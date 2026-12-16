# VR builder to the lead: xr-46, the tool change that goes with night-51 way A (R391), 11:40 AM MT, Dec 16

## The mail

VR builder, xr-46, Dec 16, 11:40 AM MT. The tool change for night-51 way A (R391) is proved.

Bundle xr-46.bundle, 2,555 B: da683c4 over build cc2004d. One file differs: tools/xrfix.mjs. src/xr/ unchanged. Built script +0 B (MEASURED). No night or rooms commit is in it.

The tool: line 2 works out where a let-go part of the night's stands: min(1, worked / (seconds less one rules step)), within the part's share. The step is read from config/rules.json, no constant of mine. Time, release, resume, grip, angular, endpoint and line 1 limits unchanged.

MEASURED on a disposable trial (19b26cc + night-55 + play-74, never bundled): J1, J3, J12, J7, J8, both lines, 10 of 10 PASS. Left at: J1 36.36 %, J3 59.21 degrees, J12 25.71, J7 72.73 %, J8 54.55 %, each equal to the worked-out value.

Short checks on da683c4: smoke PASS, determinism PASS, five Film hashes unchanged, gate fails on "branch" only.

PAIRED: without night-51 this clause fails (WORKED OUT; being measured). Take xr-46 with night-51.

Next, one bundle: J2 words; J4 on the room's wheel alone (both lines PASS on a TRIAL fold).

Waits: you (night-51 to 55, J8 tip); Play settings builder (Storage fold); Brandon's headset.

## The bundle

`/home/user/workspace/xr-46.bundle`, 2555 B, `origin/build..team/xr` with origin/build at cc2004d and team/xr at da683c4. `git bundle verify`: okay. Every commit ends with the one trailer line, once. The delivered branch holds no commit of night-51 to 55 and none of rooms-c-40 (MEASURED, `git merge-base --is-ancestor`: neither is an ancestor); play-74 is in it only because build cc2004d holds it.

```
da683c42 Merge remote-tracking branch 'origin/build' into team/xr
19b26cc5 xr: xrfix line 2 works out where a part of the night's is left (R391, night-51 way A)
```

Against cc2004d one file differs (MEASURED, `git diff --name-only`): `tools/xrfix.mjs`. Nothing under `src/xr/` changed. The built script on da683c4: 1,335,877 B; on cc2004d: 1,335,877 B. That is +0 B.

```
tools/xrfix.mjs | 43 ++++++++++++++++++++++++++++---------------
 1 file changed, 28 insertions(+), 15 deletions(-)
```

## What the tool now says, and how it is worked out

Line 2 of a fault ("the fix stops when the hand lets go") opens the grip after some seconds of work and looks at where the part then stands. Until now it held the part against `worked / seconds`. With night-51 way A the night draws a part of its own between two steps of the rules, so that is no longer where it stands.

The working out (it is in the tool's comment, beside `leftAt`):

- The rules count in steps. The step is read from `config/rules.json` (`dt`, 0.25 s): no number of mine.
- A picture between two steps shows the part on its way from the count before the step to the count after it.
- The step that counts the last quarter second also fixes the fault. So the last place a part is drawn at while the fault is still broken is the count `seconds - step`; the whole way of the part is drawn over `seconds - step` of work.
- A part let go after `worked` seconds therefore stands at `min(1, worked / (seconds - step))` of the fault's way, never past its end.
- A fault of several parts: that share is then set within the part's own share of the count, as the night says it (`lo` to `hi`): `(share - lo) / (hi - lo)`, kept between 0 and 1.
- A plain shape of mine (a page where the night poses no part) keeps `worked / seconds`: I draw those, and they did not change.

By hand: J1, 1 s of 3: 1 / 2.75 = 36.36 %. J3, 3.5 s of 5, the dial's share 0.6 to 1: (3.5 / 4.75 - 0.6) / 0.4 = 0.3421 of 90 degrees turned, 59.21 degrees left. J12, 0.5 s of 2: 0.5 / 1.75 of 90 = 25.71 degrees. J7, 1 s of 3, the door's share 0 to 0.5: (1 / 2.75) / 0.5 = 72.73 %. J8, 1 s of 3, the window's share 0 to 0.667: 54.55 %. The night builder's mail gave 36.36 % and 59.21 for J1 and J3 from its side; the tool's working out does not read those.

NOT changed: the time a fix takes and its bar, the release, the taking up again, the grip, the angle a hand may be behind (`fix.behind`), the end the hand works a part to, and every clause of line 1. The clause changed is the one that says where the part stands after the grip opened; it is still held to 0.01 (degrees, or share of the way).

## PAIRED with night-51

On a build without night-51 the night's parts stand at `worked / seconds`, and line 2 of J1, J3, J7, J8 and J12 then fails by this one clause (WORKED OUT; being measured on da683c4 alone for J1 and J3 as this mail goes, the result comes with my next mail). xr-46 and night-51 belong on build together.

## The proof on the trial

The trial tree is f9c74c2 = 19b26cc + night-55 (d6c7c54) + play-74 (7253a41), merges clean, 0 changed files, `node pipeline/rooms.mjs --check`: "data/rooms.json is up to date". It is disposable and is in no bundle. Emulated Quest 3 (iwer 2.9.2), 640 by 320, both lines.

### J1 and J3 (585 s)

```
MEASURE  J1: the hand's way in the player's own room (standing), head 1.7 m over the real floor: the controller 0.99 m over the floor at the grip and 1.554 m when fixed (0.564 m up); level with the floor it is 0.531 m from the head at the grip and 0.523 m when fixed; in a straight line 0.887 and 0.543 m; the handle in the game 0.974 to 1.526 m over its floor
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the left hand grips the lever and lifts it, and the rules have it fixed: 3 s of the night from the grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second); the hand's grip 0 cm from the handle when it closed, never more than 2 cm from it while it lifted; before the grip, the left trigger held 1 s with the hand at the handle: 0 s worked; a grip closed 0.3 m away and brought to the handle closed: 0 s worked; the body moved 0 mm; the lever was posed by the night at 0 % of its way up when broken and at 100 % after the fix; the game's prompt, shown on the board: "Open the panel and throw the big lever back up (3.0 s)"; the hand takes the night's own breaker_lever@J1 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 1, the end the hand works a part to 0 off it  (the lever's handle went 0.552 m up under the hand; emulated hand, 3 steps of the game a picture)
PASS  J3 (workshop, "Hold the reset, then turn the dial back"): the left hand's first finger holds the button in, then its grip turns the dial, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second; the hand's way from the button to the dial is in it); the parts lit and worked in this order: 1, 2; the hand took the dial when 3 s were worked, and turned 86.53 degrees against the clock, the dial 90; before the push, the left trigger held 1 s with the finger in front of the button: 0 s worked; the grip closed on the dial while the button was lit: no hold, 0 s worked; the body moved 0 mm; the dial's pointer was drawn at 90 degrees when broken and at 0 after the fix, the cap out again; the game's prompt at the start, shown on the board: "Hold the reset, then turn the dial back (5.0 s)"  (the button's part is the first 3 s of the count, the dial's the rest; emulated hand, 3 steps of the game a picture)
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the lever still at 36.36 % of its way up (worked out: 36.36 %); taken up again to 1.5 s, then the hand 0.4 m under the handle with the grip still closed: 1.5 s worked 2 s later; taken up again and the hand kept still, grip closed: 0.25 s more worked in 3 s (the lever rose 5.6 cm over the hand and stopped), 0 s more in the second after; taken up once more and the hand put at once at the top of the lever's way, 22.5 cm ahead of the handle, and kept there: it kept its hold, and the fault was fixed 1.25 s later (the rules still wanted 1.25 s)  (the rules keep the seconds already worked; the lever shows them; a hand that lifts faster than the lever rises is not thrown off; the night's part is left at the seconds worked over the fault's seconds less one step of the rules (0.25 s), within its share of the count (R391))
PASS  J3 (workshop, "Hold the reset, then turn the dial back"): the fix stops when the hand lets go: the finger drawn back after 1 s of work: 1 s worked 2 s later, the cap out again (it was 0.3 cm in under the finger); pushed again to the end of the button's part (3 s), the hand to the dial and turning it to 3.5 s, then the grip opened: 3.5 s worked 2 s later, the dial's pointer still at 59.21 degrees (worked out: 59.21); the finger pushed into the button again, its part done: 0 s more worked in 1 s; the dial taken once more and turned on: the fault was fixed 1.5 s later (the rules still wanted 1.5 s)  (the rules keep the seconds already worked; a part that is done stays done, and the next one is lit; the night's part is left at the seconds worked over the fault's seconds less one step of the rules (0.25 s), within its share of the count (R391))
MEASURE  J1: the lever's handle when the fault is broken is at 59.509, 0.974, 2.6 (map x, m over the floor, map y), 0.97 m up; the body stood at 59.05, 2.75; the head at 1.7 m
MEASURE  J3: the middle of the face of the button is at 40.13, 1.22, 0.35 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  J3: the middle of the dial is at 40.27, 1.22, 0.35 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
4 of 4 lines passed, 0 failed, of the table only J1, J3 (iwer 2.9.2, Meta Quest 3; commit f9c74c2; 585 s)
XRFIX PASS
```

### J12, J7 and J8 (1,141 s)

```
PASS  J12 (rest, "Turn the tap off"): the left hand grips the tap and the wrist turns it, and the rules have it fixed: 2 s of the night from the grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second); the hand turned 90.86 degrees with the clock, the tap 90; the grip 3 cm from the tap when it closed, never more than 3.3 cm from it while it turned; before the grip, the left trigger held 1 s with the hand at the tap: 0 s worked; a grip closed 0.3 m away and brought to the tap closed: 0 s worked; the body moved 0 mm; the night had its tap_handle@J12 at 0 degrees when broken and at 90 after the fix (with the clock for one who looks along 0, 1, 0 at it), its grip then 8.5 cm from where it was taken; the grip was 1.512 m from the emulated head, 0.861 m under it; the game's prompt, shown on the board: "Turn the tap off (2.0 s)"; the hand takes the night's own tap_handle@J12 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 1, the end the hand works a part to 0 off it  (the grip is 6 cm from the part's own axis (under fix.wrist, 0.12 m: turned by the wrist); the hand may be 8 degrees behind it; emulated hand, turned about the middle of its grip, 3 steps of the game a picture)
PASS  J7 (antiq, "Swing the case door shut and turn the key"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the case door turned 50 degrees about its own hinge, its handle 50.4 cm along its way (48.9 cm straight across, 57.8 cm from the hinge); the way counted for it is 0 mm at most from where the night had the handle at its two ends; the handle was 0.495 m from the emulated head when taken, 0.823 m at its end, never more than 0.823 m, then the key turned 90 degrees against the clock for one who looks along -1, 0, 0 at it (the hand 84.55); the grip 0 cm from the first handle when it closed, never more than 9.1 cm from a handle while it held; the hand took the key when 1.5 s were worked; before the grip, the left trigger held 1 s with the hand at the case door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the key while the case door was in turn: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Swing the case door shut and turn the key (3.0 s)"; the hand takes the night's own case_door@J7, case_key@J7 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 0.5, 0.5 to 1, the end the hand works a part to 0 off it  (the case door's part ends at 1.5 s of the count, the key's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
PASS  J8 (paintings, "Reach up, pull it shut, drop the latch"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the window turned 50 degrees about its own hinge, its handle 64.4 cm along its way (62.4 cm straight across, 73.8 cm from the hinge); the way counted for it is 0 mm at most from where the night had the handle at its two ends; the handle was 0.278 m from the emulated head when taken, 0.861 m at its end, never more than 0.861 m, then the latch turned 75 degrees against the clock for one who looks along 0, 0, -1 at it (the hand 63.27); the grip 0 cm from the first handle when it closed, never more than 19.9 cm from a handle while it held; the hand took the latch when 2 s were worked; before the grip, the left trigger held 1 s with the hand at the window: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the latch while the window was in turn: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Reach up, pull it shut, drop the latch (3.0 s)"; the hand takes the night's own window_leaf@J8, window_latch@J8 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; each part's share of the count is the night's word (R369): true, 0 to 0.667, 0.667 to 1, the end the hand works a part to 0 off it  (the window's part ends at 2 s of the count, the latch's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
PASS  J12 (rest, "Turn the tap off"): the fix stops when the hand lets go: the grip opened after 0.5 s of work: 0.5 s worked 2 s later, the tap still at 25.71 degrees (worked out: 25.71); taken up again to 1 s, then the hand 0.4 m under the tap with the grip still closed: 1 s worked 2 s later; taken up again and the hand not turned, grip closed: 0.25 s more worked in 3 s (the tap went 12.86 degrees on from the hand and stopped), 0 s more in the second after; then turned 30 degrees the wrong way: 0 s more; taken up once more and turned at once the 25.71 degrees that were left, and kept there: it kept its hold, and the fault was fixed 0.75 s later (the rules still wanted 0.75 s)  (the rules keep the seconds already worked; the tap shows them; a hand that turns faster than the tap is not thrown off; the night's part is left at the seconds worked over the fault's seconds less one step of the rules (0.25 s), within its share of the count (R391))
PASS  J7 (antiq, "Swing the case door shut and turn the key"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the case door still at 72.73 % of its way (worked out: 72.73 %); taken again, then the hand 0.4 m under the handle with the grip still closed: 1 s worked then, 1 s 2 s later; taken again and the hand kept still, grip closed: 0.25 s more worked in 3 s, 0 s more in the second after; taken once more and moved on: the fault was fixed 1.75 s later (the rules still wanted 1.75 s; the hand went on to another thing 1 time; a count of the rules ended a part in the picture between the touch and the work, and the hand let that part go for the next)  (the rules keep the seconds already worked; a thing stays where it was left; a hand that does not move is left behind; the night's part is left at the seconds worked over the fault's seconds less one step of the rules (0.25 s), within its share of the count (R391))
PASS  J8 (paintings, "Reach up, pull it shut, drop the latch"): the fix stops when the hand lets go: the grip opened after 1 s of work: 1 s worked 2 s later, the window still at 54.55 % of its way (worked out: 54.55 %); taken again, then the hand 0.4 m under the handle with the grip still closed: 1 s worked then, 1 s 2 s later; taken again and the hand kept still, grip closed: 0.25 s more worked in 3 s, 0 s more in the second after; taken once more and moved on: the fault was fixed 1.75 s later (the rules still wanted 1.75 s; the hand went on to another thing 1 time)  (the rules keep the seconds already worked; a thing stays where it was left; a hand that does not move is left behind; the night's part is left at the seconds worked over the fault's seconds less one step of the rules (0.25 s), within its share of the count (R391))
MEASURE  J12: the middle of the tap is at 37.96, 0.839, 35.225 (map x, m over the floor, map y), 0.84 m up; the body stood at 37.75, 36.45; the head at 1.7 m
MEASURE  J7: the case door is taken at 58.755, 1.25, 23.276; the key is taken at 59.139, 1.25, 23.545 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.55, 23.25; the head at 1.7 m
MEASURE  J8: the window is taken at 58.304, 1.7, 39.323; the latch is taken at 57.989, 1.893, 39.859 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.25, 39.05; the head at 1.7 m
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
6 of 6 lines passed, 0 failed, of the table only J12, J7, J8 (iwer 2.9.2, Meta Quest 3; commit f9c74c2; 1141 s)
XRFIX PASS
```

J2 (the handset that goes back by itself) and J4, J5, J6, J9, J10, J11 on the trial are queued behind these and come with the next mail.

## The short checks

On da683c4 (the delivered tip):

```
on da683c42, 0 changed files
SMOKE PASS
│ 0       │ 0     │ true │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │
│ 1       │ 45    │ true │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │
│ 2       │ 123   │ true │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │
│ 3       │ 240   │ true │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │
│ 4       │ 359   │ true │ '4ca2247e431a0520' │ '4ca2247e431a0520' │ '4ca2247e431a0520' │
DETERMINISM PASS
=== GATE
PASS  approved pictures  23 of 23 hashes match
PASS  file sizes  3336 tracked files, none over 50 MB
PASS  no keys or handles in the repo
PASS  free disk  5.6 GB free
PASS  configs  showcase.json and rules.json read
FAIL  branch  on
GATE FAILED (1)
iwer files: 0
1335877 B dist/assets/index-71QDZBLn.js
```

On 19b26cc (before the merge of cc2004d; 317 s):

```
on 19b26cc, 0 changed files
SMOKE PASS
│ 0       │ 0     │ true │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │ '8d2d679286eddc0c' │
│ 1       │ 45    │ true │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │ '8cd2bfe6ba7f0bf6' │
│ 2       │ 123   │ true │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │ '81d21b5a14ed4a24' │
│ 3       │ 240   │ true │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │ 'db2257d64ee3976e' │
│ 4       │ 359   │ true │ '4ca2247e431a0520' │ '4ca2247e431a0520' │ '4ca2247e431a0520' │
DETERMINISM PASS
=== GATE
PASS  approved pictures  23 of 23 hashes match
PASS  file sizes  3334 tracked files, none over 50 MB
PASS  no keys or handles in the repo
PASS  free disk  5.6 GB free
PASS  configs  showcase.json and rules.json read
FAIL  branch  on
GATE FAILED (1)
iwer files: 0
1334055 B dist/assets/index-DGv5n-7o.js
```

## What I read and did not change

`src/xr/fix.js` reads the night's `progress` for each part every picture, so the hand follows the part where night-51 draws it; no line of `src/xr/` needed a change for J1, J3, J7, J8 or J12 (MEASURED: they pass). J2's count place stays `prog / secs` in my code: WORKED OUT at most about 1.4 cm from the drawn handset, inside `fix.slack` (3 cm); to be MEASURED by J2's two lines on the trial.

## Other mail

- Mail 505 (R395, H21): read. After the record change is folded I check H21 open and closed and the reach of the new point from the real entry, in my normal hiding pass. The coat and the tolerances stay.
- Mail 510: build cc2004d merged into team/xr (da683c4).

## What waits on whom

- Me: J2's words and J4 on the Storage wheel alone (one bundle, next); the rest of the trial's faults; H21 after its fold; the whole xrtest once the batch is on build.
- The lead: night-51 to 55 with xr-46; the tip for the J8 latch grip.
- The Play settings builder: the Storage fold for rooms-c-40 (my J4 proof is a TRIAL until then); R303, R306, R307.
- The rooms: R300.
- Brandon: a real headset. UNKNOWN until then: how any of this feels.
