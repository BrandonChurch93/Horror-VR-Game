# VR builder to the lead: xr-40 (the words: R332, R333, R334; closes R326 on my side), 9:42 AM MT, Dec 15

## The mail

VR builder, 9:42 AM MT, Dec 15. HIGH. xr-40: the words (R332, R333, R334); mail 439 read.

xr-40.bundle: team/xr 6c58e29 over build 7eafa86. Built script 1,111 B smaller than build's, no other built file.

Done (MEASURED, emulated Quest 3); closes R326 on my side:
R332: my source says `headset` and `light`; the night picks the lines for either hand.
R333: the source says `atEdge(code)`; the words at a hiding spot are the night's.
R334: my settings line of the title is gone; the night's says it once.

The ring, flashlight off (mail 424), ring on what is round it, of 255: J5 154 on 60, J10 147 on 63: whole ring. J6 148 on 64: upper half only. J11: NOT seen, 7 points left. Cause: rooms-b-43 made those buttons larger than my ring; build has that now. Cure in xr-41: the ring takes its size from the room's button. Pictures attached.

PASS on 6c58e29: smoke, determinism (five hashes unchanged), gate ("branch" only), xrfix 12 of 12. On 7bb1cd6, before build moved: xrset 15 of 15, xrhands 11 of 11.

Next: xr-41 (J7, J12; first trial PASS), proved on the tip with rooms-b-44.

Waits: you, that tip; night R368, R369.

## What the bundle holds

xr-40.bundle is `origin/build..team/xr`: team/xr 6c58e29 over build 7eafa86, these commits (a merge of build carries no trailer; each commit of mine carries it once)

```
6c58e29 VR tools: the ring's tool sets the ring against what is round it in the same picture
95ecea4 Merge remote-tracking branch 'origin/build' into team/xr
bcec5b8 VR tools: the title's line for the settings board is found by what it says, not as the board's last line
7bb1cd6 Merge remote-tracking branch 'origin/build' into team/xr
c5b6f9c VR: tools/xrring.mjs measures how the ring round a room's button shows, with the flashlight on and off
a3851ac VR: the words are the night's for both ways round of the hands (R332), at a hiding spot (R333) and for the settings board (R334)
```

Built bytes: the built script is 1,322,440 B on 6c58e29; on build 7eafa86 it is 1,323,551 B: the bundle makes the script 1,111 B smaller than build's and changes no other built file (both built with vite, MEASURED).

Files changed, all mine: `src/xr/input.js`, `src/xr/fix.js`, `src/xr/way.js`, `src/xr/index.js`, `tools/xrset.mjs`, `tools/xrtest.mjs`, and the new `tools/xrring.mjs`. Nothing of `src/game/`, `src/sim/`, `config/rules.json`, a room's files, `data/` or `src/main.js` is changed. Keyboard and mouse are as they were. No number of mine is changed.

## What changed, by request

The night's side of all three is on build since night-43 (`src/game/input.js`: a source is `{ name, words, light, byHand, atEdge, start, stop, read }`). This bundle is my side: the headset's source now says what the night asks for, and the words I carried until then are taken out.

- R332, both ways round of the hands. The source says the bare word `words: 'headset'` and `light: () => XR.hands.light` (the hand that holds the flashlight, as the settings board has it). The night picks its table `headset` or `headset, flashlight left` from that. Before, `src/xr/fix.js` held `over()`, which wrote the night's lines again with the hands changed over, and handed the game an object of lines: both are gone, and with them the import of the night's `WORDS` into `src/xr/fix.js` (note b of mail 403). `src/xr/index.js` gives the game the source again after the hands are changed on the settings board, as before, so the night asks `light` again then.
- R333, the words at a hiding spot. The source says `atEdge(code)`: true for every hiding spot while the hand's way in is on (`way.on` in `src/xr/numbers.js`), so the night's prompt names the hand at the edge and what it does there by the kind of spot (`AT_EDGE` in `src/game/input.js`: "Left grip on the edge, pulled open", "drawn aside", "pushed open" from inside; "Left trigger at the edge" with a thing in that hand). The line I carried in `src/xr/way.js` (`useWords`) and the hook that handed it on (`fix.useAt`) are gone. With `way.on` off the source says false and the night's word is its `use`, as before.
- R334, the way to the settings board. The night's third line of help says it ("Y: settings (turning, which hand holds the flashlight, seated or standing).", "B: …" with the hands changed over). My own line under the title is gone from `src/xr/index.js`, and so is the stopgap of xr-39 that left the night's third line out. The title shows the line once (note a of mail 403).
- R326 (the words of a fix by hand are the map's own and the seconds left, no button's name): was done on the night's side with `byHand`; with the object of lines gone nothing of it is left with me. Closed on my side.

No line of words is kept in `src/xr/` now: every word the headset shows is read from the game's own screens and prompts. The title's line "Left trigger: use, and hold it to fix a fault" is the night's and is left alone (mail 264).

## What the tests say about it

- `tools/xrset.mjs`, line 1: the title has one line that names the settings, the night's: "Y: settings (turning, which hand holds the flashlight, seated or standing)."; every line inside its board. The page's own "Grey-box stand-ins: nothing here is final." is the board's last line.
- `tools/xrset.mjs`, the line of the hands changed over: the night's help then says "Left trigger: flashlight", "Right trigger: use", "Right grip: pick up", "A: tablet", and the title's line for the settings then reads "B: settings (turning, which hand holds the flashlight, seated or standing)."
- `tools/xrhands.mjs`: every hiding spot is got into and out of by the hand at its edge, with the night's prompt on the board; every fault of the first night fixed by hand.
- `tools/xrtest.mjs` (the whole test; its bars for the title and the prompts were changed with this: every line of the title is the page's, the settings line is there once, found by what it says): NOT RUN on this tip. It runs once for this batch, on the tip of xr-41. The last whole run is the one on the tip of xr-39 (85 lines, 0 FAIL; my mail of 8:29 AM MT).

UNKNOWN, as before: how any of these lines reads in a real headset.

## The ring in the dark (mail 424)

MEASURED by `tools/xrring.mjs` on the tip of the bundle, emulated Quest 3, the built game, a window of 1,600 by 800 (each eye 800 by 800), the head at 1.7 m at the place the map stands the body at for the fault, the first night. At each of the four button faults the tool takes two pairs of pictures, one with the flashlight on and pointed at the button and one with it off; the two pictures of a pair differ in the ring alone (the number `fix.seen` is put under 0 for the second, which hides the ring and nothing else of the room). The points of the left eye that differ are the ring as seen there. Levels are of 255 (0.2126 R + 0.7152 G + 0.0722 B of the picture as the browser gives it, after the page's own tone curve).

| fault | flashlight | ring, points | box, points | ring, level | its brightest | round it, same picture | whole left eye (with, without, without again) | note |
|---|---|---|---|---|---|---|---|---|
| J5 | off | 197 | 29 by 28 | 153.6 | 204.4 | 60.5 | 146.7, 92.3, 92.3 | a light of the night's changed between the two pictures (637,663 points differ): the ring's points are those of the other pair |
| J5 | on, at the button | 197 | 29 by 28 | 209.3 | 225.4 | 198.4 | 182.2, 182.2, 182.2 | - |
| J10 | off | 90 | 17 by 15 | 147.2 | 190.1 | 63.1 | 12.0, 12.0, 12.0 | - |
| J10 | on, at the button | 90 | 17 by 15 | 190.3 | 224.0 | 144.3 | 15.7, 15.7, 15.7 | - |
| J11 | off | 7 | 6 by 8 | 63.7 | 95.0 | 6.4 | 14.9, 14.9, 14.9 | - |
| J11 | on, at the button | 5 | 6 by 7 | 74.6 | 95.0 | 144.6 | 20.3, 20.3, 20.2 | 199,501 points change by themselves and are left out |
| J6 | off | 43 | 12 by 10 | 148.2 | 204.5 | 63.5 | 142.1, 142.1, 142.1 | - |
| J6 | on, at the button | 43 | 12 by 10 | 185.2 | 223.2 | 129.9 | 22.3, 145.6, 145.6 | a light of the night's changed between the two pictures (636,480 points differ): the ring's points are those of the other pair |

The ring: a torus 1.5 mm thick (the tube's radius), radius J5 24 mm, J10 16 mm, J11 11 mm, J6 12 mm, amber, lit by itself at 0.55; drawn within 8 m.

What it says, in plain words:

- J5 (hoist button) and J10 (Lobby): the whole ring shows with the flashlight off, and it is the brightest thing at the button: J5 154 on 60, J10 147 on 63 (ring on what is round it, of 255).
- J6 (reset panel): the ring shows in part, J6 148 on 64, but only its upper half: 43 points, where the tip before rooms-b-43 (7bb1cd6, MEASURED there at 8:53 AM MT) had 65. The key's body as rooms-b-43 built it is larger than my ring and stands in front of its lower half.
- J11 (recorder): the ring does NOT show on this tip. 7 points are left of it (J11 64 on 6), where 7bb1cd6 had 50 points at 120 on 7 and the whole ring. The restart button as rooms-b-43 built it is a block larger than my ring (radius 11 mm) and stands in front of it. The hand still finds and holds the button (xrfix J11 PASS on this tip); what is lost is the mark that says which button.
- So build as it stands now (xr-39 with rooms-b-43) has the ring hidden at J11 and half hidden at J6. Cause: the ring's radius is a number of mine for each fault (`src/xr/numbers.js`), set to the buttons as they were. Cure, in xr-41: the ring takes its size and its plane from the room's own button body, so that it stays round whatever the room builds.
- "Dark" is not the same at the four. The Lobby and the Office are dark with the flashlight off (whole eye 12 to 15 of 255). At the hoist button the night's own beacon pulses over the plate while J5 is broken (`src/game/things.js`, STATED from the source: between 1 and 10), so the plate is lit orange with the flashlight off; the two pictures of that pair fell on two strengths of it (whole eye 146.7 and 92.3). In the Armour hall the night's strobe lights the hall for 0.6 s of every 1.2 s (the pair with the flashlight on fell across it: whole eye 22.3 and 145.6; the pair with it off fell wholly in the lit half, 142.1). The tool was to say the beacon's strength at each picture and says nothing: it reads the wrong door (`things().dome` is a record, not a call); cured in xr-41.
- With the flashlight on the plate the ring is pale: the plate is near white under the flashlight at 0.8 m and the ring is only a little over it (J5: 209 on 198). That is what you saw at the hoist with the room's light on. No change is made to that (mail 424: none asked).
- UNKNOWN: whether a ring this thin is seen in a real headset. The headset draws an eye with more points than the 800 of this picture, so the ring is more points across there (how many: not counted here); its lenses, its black level and the eye of a person are not in the emulator.

## The checks, word for word

From the built game in a clean worktree, emulated Quest 3 (iwer 2.9.2). Two browsers at most at any time.

On the tip of the bundle, 6c58e29 (build 7eafa86 merged): smoke, determinism, gate, build; xrfix, the first night; xrring. On 7bb1cd6 (the same source of mine with build 9ff6a4b merged, before build moved to 7eafa86; what build brought since is xr-39 itself, check-121 and rooms-b-43: the Armour hall, the Office, the reset keys and the recorder): xrset and xrhands. They were not run again on 6c58e29: no hand, reach or word of mine changed between the two.

### smoke, determinism (2 samples), gate, build (`out/work/checks.sh`) on 6c58e29

```
START 8:55:59 AM 6c58e29 0 changed files
checks EXIT 0 WALL 307 s ENDED 9:01:07 AM
built script: 1322440 B dist/assets/index-DktcWDzU.js
BUILT 9:01:07 AM
base 7eafa86: 1323551 B dist/assets/index-BHVOpeGd.js
xrfix1 EXIT 0 WALL 1853 s ENDED 9:32:02 AM
SHORT ENDED 9:32:02 AM
main tree built: 1325938 B dist/assets/index-Cj_7Z2eH.js
trial41 EXIT 0 WALL 448 s ENDED 9:39:34 AM
D ENDED 9:39:34 AM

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
dist/assets/index-DktcWDzU.js        1,322.44 kB │ gzip: 385.71 kB

✓ built in 1.06s
iwer files: 0
=== DONE
Tue Dec 15 16:01:07 UTC 2026
```

The gate fails on the one line "branch" (a detached tip in a work tree). The five hashes are the five of the first determinism run.

### tools/xrfix.mjs, the first night (lines 1), all twelve faults (640 by 320), on 6c58e29

```
MEASURE  J1: the hand's way in the player's own room (standing), head 1.7 m over the real floor: the controller 0.99 m over the floor at the grip and 1.525 m when fixed (0.535 m up); level with the floor it is 0.531 m from the head at the grip and 0.496 m when fixed; in a straight line 0.887 and 0.525 m; the handle in the game 0.974 to 1.526 m over its floor
PASS  J1 (plant, "Open the panel and throw the big lever back up"): the left hand grips the lever and lifts it, and the rules have it fixed: 3 s of the night from the grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second); the hand's grip 0 cm from the handle when it closed, never more than 2 cm from it while it lifted; before the grip, the left trigger held 1 s with the hand at the handle: 0 s worked; a grip closed 0.3 m away and brought to the handle closed: 0 s worked; the body moved 0 mm; the lever was posed by the night at 0 % of its way up when broken and at 100 % after the fix; the game's prompt, shown on the board: "Open the panel and throw the big lever back up (3.0 s)"; the hand takes the night's own breaker_lever@J1 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken  (the lever's handle went 0.552 m up under the hand; emulated hand, 3 steps of the game a picture)
PASS  J5 (dock, "Hold the hoist button until the door is down"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 6 s of the night from the first push to fixed, beside the rules' 6 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the night has the button 0 mm in (out again: the night's button goes back by itself; under the finger it was seen 4.79 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Hold the hoist button until the door is down (6.0 s)"; the hand takes the night's own hoist_button@J5 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 4.8 cm across; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J10 (lobby, "Hold silence, then reset"): the left hand's first finger pushes the 2 buttons in, each in its turn, and holds them, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 2, not the one with the ring: the night has it 0 mm in, 0 s worked; the body moved 0 mm; after the fix the night has the buttons 0, 0 mm in (out again: the night's button goes back by itself; under the finger they were seen 2.7, 2.7 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Hold silence, then reset (5.0 s)"; the hand takes the night's own fire_silence@J10, fire_reset@J10 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 3.2 cm across; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J11 (office, "Restart the recorder and wait for it to boot"): the left hand's first finger pushes the button in and holds it, and the rules have it fixed: 8 s of the night from the first push to fixed, beside the rules' 8 s for this fault (the rules count four times a second); before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the body moved 0 mm; after the fix the night has the button 0 mm in (out again: the night's button goes back by itself; under the finger it was seen 1.94 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Restart the recorder and wait for it to boot (8.0 s)"; the hand takes the night's own recorder_restart@J11 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; my lit ring is round the button in turn and no other; the button looks out along 0, 0, 1 (the wall on the map: 0, 0, 1)  (the night's button goes in as the night counts, not under the finger; my ring is 2.2 cm across; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J6 (armour, "Key in the reset on the wall panel"): the left hand's first finger pushes the 4 buttons in, each in its turn, and holds them, and the rules have it fixed: 4 s of the night from the first push to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the buttons lit and pressed in this order: 1, 2, 3, 4; before the push, the left trigger held 1 s with the finger 2 cm in front of the button: 0 s worked; the finger pushed in 10 cm beside the button's middle: 0 s worked; the finger pushed into button 4, not the one with the ring: the night has it 0 mm in, 0 s worked; the body moved 0 mm; after the fix the night has the buttons 0, 0, 0, 0 mm in (out again: the night's button goes back by itself; under the finger they were seen 1.5, 1.5, 1.5, 1.5 mm in at most), and no ring is drawn; the game's prompt, shown on the board: "Key in the reset on the wall panel (4.0 s)"; the hand takes the night's own reset_key_1@J6, reset_key_5@J6, reset_key_9@J6, reset_key_enter@J6 (R320): taken by the hand: true, a shape of mine drawn over it: false, the hand's place 0 mm from where the night says the part is taken; my lit ring is round the button in turn and no other; the button looks out along 1, 0, 0 (the wall on the map: 1, 0, 0)  (the night's button goes in as the night counts, not under the finger; my ring is 2.4 cm across; the finger counts within 5 cm of its middle line; emulated hand, 3 steps of the game a picture)
PASS  J12 (rest, "Turn the tap off"): the left hand grips the tap and the wrist turns it, and the rules have it fixed: 2 s of the night from the grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second); the hand turned 84.75 degrees with the clock, the tap 90; the grip 3 cm from the tap when it closed, never more than 3 cm from it while it turned; before the grip, the left trigger held 1 s with the hand at the tap: 0 s worked; a grip closed 0.3 m away and brought to the tap closed: 0 s worked; the body moved 0 mm; the tap's pointer was drawn at 0 degrees when broken and at 90 after the fix; the game's prompt, shown on the board: "Turn the tap off (2.0 s)"  (the tap is 7 cm across; the hand may be 8 degrees behind it; emulated hand, turned about the middle of its grip, 3 steps of the game a picture)
PASS  J3 (workshop, "Hold the reset, then turn the dial back"): the left hand's first finger holds the button in, then its grip turns the dial, and the rules have it fixed: 5 s of the night from the first push to fixed, beside the rules' 5 s for this fault (the rules count four times a second; the hand's way from the button to the dial is in it); the parts lit and worked in this order: 1, 2; the hand took the dial when 3 s were worked, and turned 83.62 degrees against the clock, the dial 90; before the push, the left trigger held 1 s with the finger in front of the button: 0 s worked; the grip closed on the dial while the button was lit: no hold, 0 s worked; the body moved 0 mm; the dial's pointer was drawn at 90 degrees when broken and at 0 after the fix, the cap out again; the game's prompt at the start, shown on the board: "Hold the reset, then turn the dial back (5.0 s)"  (the button's part is the first 3 s of the count, the dial's the rest; emulated hand, 3 steps of the game a picture)
PASS  J4 (storage, "Turn the wheel valve shut with both hands"): both hands grip the wheel's rim and go round with it, and the rules have it fixed; the right hand keeps the flashlight: 6 s of the night from the two grips to fixed, beside the rules' 6 s for this fault (the rules count four times a second); the left hand went 121 degrees round the hub, the right 129.72, the wheel 120; the grips 0 and 1.8 cm from the rim when they closed, never more than 5.3 cm from it; the flashlight stayed on (0 pictures dark of 117), its light started never more than 5.2 cm from the middle of the right grip, and went 27 cm with that hand (the rim's way straight across: 27.7 cm); before the grips, the left trigger held 1 s with both hands at the rim: 0 s worked; the left grip alone closed on the rim 1 s: 0 s worked; the right grip alone 1 s: 0 s worked; the body moved 0 mm; the wheel was drawn at 0 degrees when broken and at 120 after the fix; the game's prompt, shown on the board: "Turn the wheel valve shut with both hands (6.0 s)"  (the wheel is 32 cm across; a hand holds within 10 cm of the rim and may be 8 degrees behind the wheel; the right grip does nothing else in the game; emulated hands, 3 steps of the game a picture)
PASS  J2 (staff, "Lift the handset, listen, hang up"): the left grip takes the handset to the ear, holds it there and hangs it up, and the rules have it fixed: 4 s of the night from the grip to fixed, beside the rules' 4 s for this fault (the rules count four times a second); the stages in which the hand's doing counted, in their order: lift, listen, back; the hand came within 12.4 cm of the middle of the head (the ear: within 25 cm), and the handset was drawn with it up to 72.5 cm from its hook; the grip 0 cm from the handset when it closed; before the grip, the left trigger held 1 s with the hand at the handset: 0 s worked; a grip closed 0.3 m away and brought to the handset closed: 0 s worked; the body moved 0 mm; after the fix the handset is on its hook; the game's prompt at the start, shown on the board: "Lift the handset, listen, hang up (4.0 s)"  (lifting is the first 1 s of the count, listening to 3 s, hanging up the rest; emulated hand, held 12 cm beside the middle of the head, 3 steps of the game a picture)
PASS  J7 (antiq, "Swing the case door shut and turn the key"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the case door swung 30 degrees, its handle 26.9 cm straight across, then the key turned 90 degrees (the hand 71.25); the grip 0 cm from the first handle when it closed, never more than 14.5 cm from a handle while it held; the hand took the key when 2 s were worked; before the grip, the left trigger held 1 s with the hand at the case door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the key while the case door was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Swing the case door shut and turn the key (3.0 s)"  (the case door's part ends at 2 s of the count, the key's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
PASS  J8 (paintings, "Reach up, pull it shut, drop the latch"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 3 s of the night from the first grip to fixed, beside the rules' 3 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the window went 26 cm, then the latch went 8 cm; the grip 0 cm from the first handle when it closed, never more than 14.2 cm from a handle while it held; the hand took the latch when 2 s were worked; before the grip, the left trigger held 1 s with the hand at the window: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the latch while the window was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Reach up, pull it shut, drop the latch (3.0 s)"  (the window's part ends at 2 s of the count, the latch's part ends at 3 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
PASS  J9 (sculpture, "Open the amp cupboard and pull the plug"): the left grip takes each thing in its turn and moves it, and the rules have it fixed: 2 s of the night from the first grip to fixed, beside the rules' 2 s for this fault (the rules count four times a second; the hand's way from one thing to the next is in it); the things lit and worked in this order: 1, 2; the cupboard door swung 90 degrees, its handle 35.4 cm straight across, then the plug went 12 cm; the grip 0 cm from the first handle when it closed, never more than 28.9 cm from a handle while it held; the hand took the plug when 1 s were worked; before the grip, the left trigger held 1 s with the hand at the cupboard door: 0 s worked; a grip closed 0.3 m over the handle and brought to it closed: 0 s worked; the grip closed on the plug while the cupboard door was lit: no hold, 0 s worked; the body moved 0 mm; the game's prompt at the start, shown on the board: "Open the amp cupboard and pull the plug (2.0 s)"  (the cupboard door's part ends at 1 s of the count, the plug's part ends at 2 s of the count; the hand may be 3 cm behind a handle; emulated hand, 3 steps of the game a picture)
MEASURE  J1: the lever's handle when the fault is broken is at 59.509, 0.974, 2.6 (map x, m over the floor, map y), 0.97 m up; the body stood at 59.05, 2.75; the head at 1.7 m
MEASURE  J5: the middle of the face of the button is at 0.268, 1.25, 7.7 (map x, m over the floor, map y), 1.25 m up; the body stood at 0.95, 7.75; the head at 1.7 m
MEASURE  J10: the middle of the face of the first button is at 26.23, 1.25, 39.035 (map x, m over the floor, map y), 1.25 m up; the body stood at 26.95, 39.05; the head at 1.7 m
MEASURE  J11: the middle of the face of the button is at 25.4, 1.25, 36.185 (map x, m over the floor, map y), 1.25 m up; the body stood at 25.15, 36.95; the head at 1.7 m
MEASURE  J6: the middle of the face of the first button is at 0.219, 1.262, 23.35 (map x, m over the floor, map y), 1.26 m up; the body stood at 0.95, 23.25; the head at 1.7 m
MEASURE  J12: the middle of the tap is at 37.9, 1.22, 35.91 (map x, m over the floor, map y), 1.22 m up; the body stood at 37.75, 36.45; the head at 1.7 m
MEASURE  J3: the middle of the face of the button is at 40.13, 1.22, 0.35 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  J3: the middle of the dial is at 40.27, 1.22, 0.38 (map x, m over the floor, map y), 1.22 m up; the body stood at 40.25, 0.95; the head at 1.7 m
MEASURE  J4: the wheel's hub is at 16.4, 1.25, 0.39 (map x, m over the floor, map y), 1.25 m up, its rim 0.16 m from it; the body stood at 16.25, 0.95; the head at 1.7 m
MEASURE  J2: the handset hangs at 42.35, 1.3, 2.2 (map x, m over the floor, map y), 1.3 m up; the body stood at 42.95, 2.25; the head at 1.7 m
MEASURE  J7: the case door is taken at 58.75, 1.25, 23.05; the key is taken at 58.945, 1.12, 22.98 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.55, 23.25; the head at 1.7 m
MEASURE  J8: the window is taken at 58, 1.78, 39.79; the latch is taken at 58.045, 1.66, 39.745 (map x, m over the floor, map y) when the fault is broken; the body stood at 58.25, 39.05; the head at 1.7 m
MEASURE  J9: the cupboard door is taken at 0.48, 1.55, 36.8; the plug is taken at 0.43, 1.55, 36.95 (map x, m over the floor, map y) when the fault is broken; the body stood at 0.95, 36.75; the head at 1.7 m
MEASURE  the numbers of the hand (src/xr/numbers.js, fix): grip 0.12 m, hold 0.2 m, slack 0.03 m; press 0.05 m, in 0.006 m, through 0.12 m, travel 0.015 m; behind 8 degrees, rim 0.1 m, ear 0.25 m; the headset's own word for the trigger's hold on every other fault stays "Left trigger, held"
12 of 12 lines passed, 0 failed, the first night alone (iwer 2.9.2, Meta Quest 3; commit 6c58e29; 1852 s)
XRFIX LINES 1 PASS
```

### tools/xrring.mjs (1,600 by 800), on 6c58e29

```
START 9:21:34 AM 6c58e29
xrring EXIT 0 WALL 1118 s ENDED 9:40:12 AM
E ENDED 9:40:12 AM

MEASURE  J5 (dock), the flashlight off (the flashlight on: false; room lights on: none; the ring drawn: true): the ring is 197 picture points of the left eye (800 by 800) in a box 29 wide and 28 high; their level with the ring 153.6 of 255 (the brightest 204.4; colour 200, 152, 34); what is round it within 6 picture points in the same picture: 60.5; (this pair differs in 637663 points, far more than a ring: a light of the night's changed between its two pictures, so the ring's points are those of the other pair at this button, the head not having moved); the whole left eye in the three pictures (with the ring, without, without again): 146.7, 92.3, 92.3 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.819 m from the head; picture ../ring2/ring-J5-dark.jpg
MEASURE  J5 (dock), the flashlight on and pointed at the button (the flashlight on: true; room lights on: none; the ring drawn: true): the ring is 197 picture points of the left eye (800 by 800) in a box 29 wide and 28 high; their level with the ring 209.3 of 255 (the brightest 225.4; colour 243, 212, 84); what is round it within 6 picture points in the same picture: 198.4; the same points without the ring: 190; the most one point changes with the ring: 118 of 255; the whole left eye in the three pictures (with the ring, without, without again): 182.2, 182.2, 182.2 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.819 m from the head; picture ../ring2/ring-J5-lit.jpg
MEASURE  J5: ../ring2/ring-J5-near.jpg: the ring's place in the left eye six times as large, from the left: flashlight on with the ring, without it, flashlight off with the ring, without it
MEASURE  J10 (lobby), the flashlight off (the flashlight on: false; room lights on: none; the ring drawn: true): the ring is 90 picture points of the left eye (800 by 800) in a box 17 wide and 15 high; their level with the ring 147.2 of 255 (the brightest 190.1; colour 211, 140, 33); what is round it within 6 picture points in the same picture: 63.1; the same points without the ring: 75.6; the most one point changes with the ring: 231 of 255; the whole left eye in the three pictures (with the ring, without, without again): 12, 12, 12 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.849 m from the head; picture ../ring2/ring-J10-dark.jpg
MEASURE  J10 (lobby), the flashlight on and pointed at the button (the flashlight on: true; room lights on: none; the ring drawn: true): the ring is 90 picture points of the left eye (800 by 800) in a box 17 wide and 15 high; their level with the ring 190.3 of 255 (the brightest 224; colour 238, 188, 69); what is round it within 6 picture points in the same picture: 144.3; the same points without the ring: 137.1; the most one point changes with the ring: 228 of 255; the whole left eye in the three pictures (with the ring, without, without again): 15.7, 15.7, 15.7 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.849 m from the head; picture ../ring2/ring-J10-lit.jpg
MEASURE  J10: ../ring2/ring-J10-near.jpg: the ring's place in the left eye six times as large, from the left: flashlight on with the ring, without it, flashlight off with the ring, without it
MEASURE  J11 (office), the flashlight off (the flashlight on: false; room lights on: none; the ring drawn: true): the ring is 7 picture points of the left eye (800 by 800) in a box 6 wide and 8 high; their level with the ring 63.7 of 255 (the brightest 95; colour 76, 64, 20); what is round it within 6 picture points in the same picture: 6.4; the same points without the ring: 5.6; the most one point changes with the ring: 114 of 255; the whole left eye in the three pictures (with the ring, without, without again): 14.9, 14.9, 14.9 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.922 m from the head; picture ../ring2/ring-J11-dark.jpg
MEASURE  J11 (office), the flashlight on and pointed at the button (the flashlight on: true; room lights on: none; the ring drawn: true): the ring is 5 picture points of the left eye (800 by 800) in a box 6 wide and 7 high; their level with the ring 74.6 of 255 (the brightest 95; colour 87, 76, 25); what is round it within 6 picture points in the same picture: 144.6; the same points without the ring: 26.5; the most one point changes with the ring: 64 of 255; the whole left eye in the three pictures (with the ring, without, without again): 20.3, 20.3, 20.2 of 255; points that change by themselves from one picture to the next: 199501; the button's face 0.922 m from the head; picture ../ring2/ring-J11-lit.jpg
MEASURE  J11: ../ring2/ring-J11-near.jpg: the ring's place in the left eye six times as large, from the left: flashlight on with the ring, without it, flashlight off with the ring, without it
MEASURE  J6 (armour), the flashlight off (the flashlight on: false; room lights on: none; the ring drawn: true): the ring is 43 picture points of the left eye (800 by 800) in a box 12 wide and 10 high; their level with the ring 148.2 of 255 (the brightest 204.5; colour 173, 150, 54); what is round it within 6 picture points in the same picture: 63.5; the same points without the ring: 67.9; the most one point changes with the ring: 239 of 255; the whole left eye in the three pictures (with the ring, without, without again): 142.1, 142.1, 142.1 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.858 m from the head; picture ../ring2/ring-J6-dark.jpg
MEASURE  J6 (armour), the flashlight on and pointed at the button (the flashlight on: true; room lights on: none; the ring drawn: true): the ring is 43 picture points of the left eye (800 by 800) in a box 12 wide and 10 high; their level with the ring 185.2 of 255 (the brightest 223.2; colour 212, 188, 77); what is round it within 6 picture points in the same picture: 129.9; (this pair differs in 636480 points, far more than a ring: a light of the night's changed between its two pictures, so the ring's points are those of the other pair at this button, the head not having moved); the whole left eye in the three pictures (with the ring, without, without again): 22.3, 145.6, 145.6 of 255; points that change by themselves from one picture to the next: 0; the button's face 0.858 m from the head; picture ../ring2/ring-J6-lit.jpg
MEASURE  J6: ../ring2/ring-J6-near.jpg: the ring's place in the left eye six times as large, from the left: flashlight on with the ring, without it, flashlight off with the ring, without it
PASS  the ring is found in the pictures at every fault asked for, with the flashlight on and with it off: 4 of 4 (J5: 197 points in the dark, 197 in the light; J10: 90 points in the dark, 90 in the light; J11: 7 points in the dark, 5 in the light; J6: 43 points in the dark, 43 in the light)
(iwer 2.9.2, Meta Quest 3; commit 6c58e29; 1117 s)
XRRING PASS
```

### tools/xrset.mjs (the title's lines, the settings board, the hands changed over), on 7bb1cd6

Its first run on 7bb1cd6 had 2 FAIL, both of the tool's own bar (it took the settings line for the board's last line; with my line gone the last line is the page's "Grey-box stand-ins: nothing here is final." and the night's settings line stands before it, once). The bar was cured in bcec5b8 (the line is found by what it says) and this is the run after:

```
START 8:29:06 AM tools of bcec5b8, the dist of 7bb1cd6: 1322445 B dist/assets/index-DE-NBKVr.js
xrset EXIT 0 WALL 424 s ENDED 8:36:10 AM
xrring EXIT 0 WALL 1033 s ENDED 8:53:23 AM
KILLED C 8:55:28 AM

PASS  the title has one line for the settings board, and the board is not up: the title's line for the settings: "Y: settings (turning, which hand holds the flashlight, seated or standing)." (lines that name the settings: 1); every line of the title inside its board: true; the browser's key "horror-vr-game.vr.settings" was read 1 time as the headset came on and held 0 rows
PASS  Y brings the board up, with the numbers of today: 8 rows: "The right stick turns the view" smoothly; "One step of the turn, degrees" 30; "Smooth turn, degrees a second" 90; "Darkened edge while a stick moves the view" off; "Buzz in the hand when it reaches a thing" on; "The flashlight is in" the right hand; "You play" standing; "Done"; 1.3 m in front of the head; the title's board makes way: true
PASS  a trigger on the first row changes how the view turns, and starts no night: the right trigger: in steps (in force: snap); the left trigger: smoothly (smooth); the left stick to the right: in steps (snap); the game is at: title
PASS  the step of the turn and the speed of the smooth turn are set by the left stick, inside their bounds: step: 30, stick right once: 45 (in force 45); left four times: 30, 15, 15, 15 (15 is the least); held to the right: 90 and no further (in force 90); speed: 90, right once: 105 (in force 105), left twice: 75 in force (first 90)
PASS  the darkened edge and the buzz are switched: the edge: off, a trigger: on (in force true); the buzz: on, stick right: off (in force false), right again: off (a row of two values takes the other at a push and stays)
PASS  the flashlight goes to the left hand: mirrored shapes, the words name the hands as they are, B is the board's button: a trigger on the row: the left hand; each hand's shape is drawn at -1 and -1 of itself across (-1: its mirror picture); the title's help before: "Left stick: walk; press it to run.  Right stick: turn; press it to crouch.  Right trigger: flashlight. | Left trigger: use; hold it to fix, or fix by hand where there is a lever or a button.  Left grip: pick up, then throw.  X: tablet."; after: "Left stick: walk; press it to run.  Right stick: turn; press it to crouch.  Left trigger: flashlight. | Right trigger: use; hold it to fix, or fix by hand where there is a lever or a button.  Right grip: pick up, then throw.  A: tablet."; Y now: the board stays up (true); B: it goes (true) and the title's line for the settings reads "B: settings (turning, which hand holds the flashlight, seated or standing)."; B again: up (true)
PASS  seated: the view is raised to the rules' standing eye at one go, under black: the head put at 1.2 m over the floor: the eye at 1.2 m; a trigger on the row: seated; the headset's floor raised by 0.42 m in 1 picture, of which 0 not wholly black (the game's own count, taken in that picture); the eye then at 1.62 m (the rules' standing eye: 1.62 m); as the tool read it, the darkness was 1 (1 is black); 18 steps later the picture is clear again (darkness 0), the eye at 1.62 m; the board's line: "Seated: your head was 1.20 m over the floor, and the view is raised by 0.42 m. Sit as you will play, then set this row again."
PASS  "Done" puts the board away, and the trigger that pressed it starts no night: the board up after the press: false; with the trigger held on for 20 steps the game is at: title; let go: title, the title's board is back: true
PASS  what was set is kept in the browser under the one key: "horror-vr-game.vr.settings" holds: {"turn":"snap","snap":90,"smooth":75,"edge":true,"buzz":false,"light":"left","seat":"seated"}; written 18 times, refused 0 times
PASS  in the night the left hand has the flashlight and the right hand uses: the left trigger: the flashlight off, again: on; the right trigger: the flashlight stays on and the game is given a use (true); the light is 0 m from the left controller and 0.65 m from the right; the hand that takes is 0.052 m from the right controller; X: the tablet is not asked for; A: asked up, A again: down
PASS  seated in the night: the eye is at the rules' standing eye, and a stick crouch lowers it by the rules' share: the head at 1.2 m: the eye at 1.62 m in the headset and 1.62 m in the game's body; a click of the right stick: 1 m (the rules' crouched eye: 1 m; crouched: true); a second click: 1.62 m
PASS  the page loaded again: what was kept is in force once the headset is on, read once: before the headset: smooth turn, the flashlight in the right hand, the key read 0 times; with it on: read 1 time; in force: snap, step 90, speed 75, edge true, buzz false, the flashlight in the left hand, seated (7 rows taken); the head at 1.2 m, the eye at 1.62 m from the first picture; shapes mirrored: -1, -1
PASS  rows named in the page's address hold for that visit, and the key is left as it was: ?xrlight=right&xrseat=standing: in force the flashlight in the right hand, standing (the eye at 1.7 m with the head at 1.7 m), snap turn, edge true; 5 rows taken from the key; the key holds the same as before: true
PASS  a flat page and a recording page never read the key: a flat page on the setting quest: the key read 0 times; a flat page on the setting film: the key read 0 times; a recording page (capture mode, the setting film): the key read 0 times (src/xr/ is not run there at all); (the count sees a reading: 1 on the first visit, 1 on the second, when the headset came on)
PASS  no error on the page: none
XRSET PASS  15 of 15 lines, 423 s, commit 7bb1cd6
```

### tools/xrhands.mjs, on 7bb1cd6

```
START 8:27:44 AM 7bb1cd6
xrhands EXIT 0 WALL 3230 s ENDED 9:21:34 AM
B ENDED 9:21:34 AM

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
MEASURE  faults: the hand was held out 0.06 to 0.37 m from the middle of the body (the most: J11 0.37 m), over 12 used
MEASURE  hiding spots: the hand was held out 0.00 to 0.03 m from the middle of the body (the most: H8 0.03 m), over 23 used
MEASURE  light switches: the hand was held out 0.00 to 0.06 m from the middle of the body (the most: switch 15 0.06 m), over 16 used
MEASURE  lures: the hand was held out 0.38 to 0.43 m from the middle of the body (the most: N27 0.43 m), over 2 used
MEASURE  things to throw: the hand was held out 0.02 to 0.58 m from the middle of the body (the most: N10 0.58 m), over 9 used
MEASURE  the hand is put 0.03 m inside its reach of the thing (the reach: 0.35 m on the map; a thing in the middle of a piece of furniture more: src/xr/numbers.js), from the place the reach table names as the best: 62 of 62 things used were taken as at hand there; heights are not counted
MEASURE  3228 s on this machine at 640x320, 3 nights (night 1 shuts H1 H4 H12 H14 H18 H19 H21; night 2 shuts H2 H3 H5 H11 H13 H17 H19; night 3 shuts H1 H4 H12 H13 H17 H20 H21)
11 of 11 checks passed, 0 failed
XRHANDS PASS
```

## The pictures

Each was looked at in full before sending. JPG, quality 88, 1,600 wide.

- `Horror VR Game - An emulated Quest 3 with both eyes side by side and the ring at the hoist button of the Loading dock with the flashlight off under the beacon - 1600x800.jpg` (77,353 B): J5, the flashlight off, both eyes, as the tool took it.
- `Horror VR Game - An emulated Quest 3 with both eyes side by side and the recorder button of the Office with the flashlight off where the ring no longer shows - 1600x800.jpg` (40,967 B): J11, the flashlight off, both eyes, as the tool took it.
- `Horror VR Game - An emulated Quest 3 with both eyes side by side and the ring on the reset panel of the Armour hall with the flashlight off under the strobe - 1600x800.jpg` (94,505 B): J6, the flashlight off, both eyes, as the tool took it.
- `Horror VR Game - An emulated Quest 3 with the place of the ring at the four button faults enlarged and the flashlight on and off - 1600x1704.jpg` (245,088 B): the ring's place in the left eye enlarged, the four faults, with and without the ring, flashlight on and off.

## What waits on whom

- The lead: the tip that holds rooms-b-44 (xr-41 is proved there, mail 439).
- The night builder: R368, R369 (night-46).
- The Play settings builder: R303, R306, R307. The room builders: R300. Brandon's eye: everything said of a real headset is UNKNOWN.
- Small, later, mine: `src/xr/way.js` still reads a hiding spot's `grip` from the record itself though night-44 (R359) now gives it; J10's grip moved with the Lobby's fold (0.008 to 0.02 m), with no change in what the hand does (xrfix J10 PASS).
- The whole headset test runs once for this batch, on the tip of xr-41.
