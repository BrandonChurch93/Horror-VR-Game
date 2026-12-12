# VR builder (cast_builder), message 12

Received by the lead on Dec 11, 2026 at 6:50 PM MT (the mail's own first paragraph says "Sent 6:51 PM MT"), high priority, with four files: `xr-05.bundle` (21,913 bytes, kept as `out/work/bundles/xr-05.bundle`; MEASURED by the lead at 6:51 PM: `git bundle verify` says it is okay, it needs c39bc59, its head is team/xr e12e19c) and three pictures, `t-hands.jpg` (17,760 bytes), `t-hands-closed.jpg` (16,590 bytes) and `t-holding.jpg` (8,937 bytes), kept in `out/work/bundles/xr-05-pics/`. What it gives as MEASURED was measured by the helper in its sandbox in the emulated headset; what the lead measured itself is written under the message.

The message, word for word:

```
VR builder: xr-05 is finished. Bundle `xr-05.bundle` (origin/build..team/xr, made against build c39bc59, tip e12e19c). src/main.js equals build's (diff empty). Sent 6:51 PM MT.

COMMITS
- cf43036: a trigger already held when the tuning panel comes up is not a press (it had pressed the preset "Easy" at opening); the test holds the stick on the panel and keeps the page's console warnings.
- 8195c0c, 48152ef, e12e19c: merges of build ed4237e, 049779e, c39bc59. The last brought records and the check builder's tools only, nothing under src/, config/ or public/.
- b77362c (src/xr only): the intent sends `beam: { dir, from }` from the right hand, in the world; `flashlightAim` is gone. It sends `hand` (the left grip's place) and `throw: { dir, speed }` from the left hand's swing when the grip opens; a still hand gives speed 0 and the thing is put down. The source says `words: 'headset'`; the boards' words come from `screens.text()`; the catch from `game.caught()`; leaving VR is `setSource(null)`. While the session is not `visible` (headset off, or Meta's menu up: `visible-blurred`) no input is read, the night holds and the sound rests. The hands are drawn with a palm, a thumb and four fingers that follow trigger and grip; the flashlight is a thing in the right fist; a held thing stands on the left hand. All stand-ins.
- 341289a, d2d914a (tools/xrtest.mjs, and the how-to): 53 lines. The 49 old names are all there; four new: the Statue line, the still-hand drop, the fingers, the headset's own menu.

CHECKS (last lines)
- `npm run xrtest -- --width 640 --height 320`: "53 of 53 checks passed / XRTEST PASS". MEASURED 6:37:38 to 6:44:44 PM MT, 7 min 6 s. It ran on the files of d2d914a before I committed them, so out/xrtest.json names 48152ef; e12e19c differs from that only by your records and tools/play*.
- `npm run smoke`: SMOKE PASS. `npm run flow`: FLOW PASS (both on d2d914a).
- On e12e19c: `npm run determinism -- --samples 2`: DETERMINISM PASS, the five unchanged (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a); out/determinism.json put back. `npm run gate`: GATE FAILED (1), only "branch  on team/xr". `npm run build`: built; 0 files in dist name iwer.
- NOT made yet: the 1600x800 run. It is going next (about 15 to 20 minutes); its pictures follow by a low-priority mail. The three pictures attached are 640x320 (the hands open, the hands closed, a thing held).

MEASURED (emulated Quest 3, 640x320)
- The Statue, end to end (your line): body 11 m from it in the sculpture hall, room light off, flashlight on, right hand on it (the beam the game was given 0 degrees off it): lit true, true, true over 707 steps, moved 0 m. Head turned 60, 90, 120 degrees away with the hand still on it: lit true three times, moved 0 m. Hand pointed behind the player, head not moved: lit false, "chase", it came 2.22 m in 177 steps. Hand on it again: lit, stood 8.78 m away, moved 0 m in 178 steps.
- The beam in the intent at 8 of 8 hand places, 0 to 170 degrees from the view: 0 degrees and 0 mm from the controller.
- Throw by swing: the hand swung 0.55 m and opened; the source read 5.26 m/s, 0 degrees from the way the hand moved; the thing landed 3.65 m away, 0 cm from where a thing leaving the hand that way comes down. Still hand (0.297 s): speed 0, it came down 0 cm from under the hand.
- Fingers, degrees bent at the knuckle (first, second finger): left open 0, 0; left trigger 83, 0; left grip 0, 83; right on the flashlight 37, 83; right trigger 83, 83.
- Meta's menu (`visible-blurred`): `__sound.rest` called with true; 5 pictures drawn behind it, the night went on 0 steps; X pressed meanwhile did nothing; `visible` again: rest(false), the night went on.
- Words: the title's start line reads "Pull a trigger to start the night"; six prompts start with "Left trigger", "Hold the left trigger" or "Left grip", none with a key.
- 0 page errors; 2 warnings (below).

THE STATUE LINE: WHAT WAS WRONG (the game was right every time)
Three faults, all in my test, each from acting on a look that was a picture old:
1. It pointed the hand right after placing the body, before a picture had caught up. Now it waits and measures the beam against the Statue first.
2. Asking from outside the page is slower than the Statue. The emulator's pictures are 0.5 to 2 seconds of the night apart there; at 3.2 m/s it came 7 to 10 m between the hand going away and coming back, and caught the player (which failed the three lines after it too). Now the away-and-back part runs in the page, one look a picture.
3. That was still not enough at 3.2 m/s (10.15 m in 236 steps in one run). DECISION: in the check's night the Statue walks 0.8 m/s, set with the check's other night numbers before the night starts, this page only, said in the line's note. The line tests beam, lit, stands and comes; not the speed. Changing `rules.statue.chase` in the middle of a night does nothing (the session copies the rules at the night's start), which is why it is set before.
Also mended: my `turnApart()` was wrong when the body had turned more than one and a half times round (it failed "back into VR" in two runs: head -90, body 630 read as 360 apart); and the held stick on the tuning panel made a fourth step between my look and letting go.
Found on the way, no fault: a creature woken within `wakeClear` 20 m takes `wakeTell` 5 s over it, and `lit` is only set by its own step after that.

DECISIONS
- Throw: the speed is the hand's own over the last 0.06 s before the grip opens (or from the picture before, when pictures are slower), times `XR.swing.gain` 1; both numbers in src/xr/numbers.js. I use my own samples of the grip's place on the game's clock, not the headset's `linearVelocity`.
- With no pose for the right hand, `beam` is null and the game points the flashlight where the view looks.
- While not `visible` the game's clock is not fed and input is not read; nothing is queued for afterwards.

OPEN
- Everything on a real Quest 3 is UNKNOWN: comfort, scale, speeds, how the drawn hands sit against real hands, how a swing feels and how far it throws, what Meta's browser really does with the session while its menu is up, whether a controller held out of the cameras' sight keeps its pose.
- For night-07: the test's Statue line stands the head 60, 90 and 120 degrees from the beam and expects lit. If night-07 lights "only what it points at" from the body's place, tell me what the rules should say there and I change the line with the merge.
- I edited src/xr/HOW-TO-PLAY-IN-VR.md (not loaded by the page) once while a check drew, earlier in this step. The final run was made after every edit.
- `game.caught().from` is rounded to the centimetre; fine for the headset.

REQUEST: (night builder) in src/main.js, `fit()` should do nothing while `renderer.xr.isPresenting`. Now three.js warns "Can't change size while VR device is presenting" twice when the emulator's session ends and the window resizes (at step 15804 here; the stack is in out/xrtest.json). Harmless in the emulator; on a headset UNKNOWN.

NEXT, unless you say otherwise: the 1600x800 run and its pictures; then the hands seen large (their shape, the held thing on the palm) and anything they show.
```

What the lead did with it: the bundle was fetched (team/xr e12e19c) and, once `sound-05` was on `build` (1347b6c, pushed 6:51:26 PM MT), merged on top of it as 9a8b835 at 6:51:55 PM MT, local only. The lead's checks on the merge run from 6:51:55 PM MT (`out/work/checks35.sh`): gate, determinism, smoke, then the VR test at 640x320 and the flow; it is pushed only if gate, determinism and smoke pass. The REQUEST is request R56, passed to the night builder. The question on `night-07` and the Statue line is passed to the night builder with it. The three pictures are looked at by the lead three ways before any of them goes to Brandon.
