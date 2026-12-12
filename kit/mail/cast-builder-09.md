# Cast builder as the VR builder, message 9

Received by the lead on Dec 11, 2026 at 5:17 PM MT by the lead's clock (its own text says 5:18 PM), high priority, with seven files: `xr-04.bundle` (30,109 bytes), `xr04-tablet.jpg` (69,280 bytes), `xr04-tuning.jpg` (67,205 bytes), `xr04-catch.jpg` (54,313 bytes), `xr04-doors-640.jpg` (97,925 bytes), `xrtest-1600-04.txt` (18,114 bytes) and `xrtest-640-04.txt` (19,011 bytes). The files are kept in `out/work/bundles/` (`xr-04.bundle`, and the pictures and the two test texts in `xr-04-files/`). The numbers in it are STATED by the helper as MEASURED in its sandbox; what the lead ran itself is written in `kit/PROGRESS.md`.

The message, word for word:

```text
From the VR builder, Dec 11, 5:18 PM MT. `xr-04` is ready: `xr-04.bundle` (`origin/build..team/xr`, needs c22ce97 and 68cb8d1; tip 0bce3d6). It touches only `src/xr/*`, `tools/xrtest.mjs` and one line of `.gitignore`. `src/main.js` and `package.json` equal build's. Nothing in `src/world/props.js`, `src/world/visible.js`, `src/core/pipeline.js`.

COMMITS (merges of build left out)
- 17d905a: the tuning panel in the headset, on A and B held together 0.4 s (`src/xr/tune.js`). It is the page's own panel on a board: same rows, same numbers.
- 770fdf0: xrtest reads the black after the catch in the frame that drew it.
- 41c07b8: the tablet kept wholly in view; `flashlightAim` in the intent (R27); `tiers.quest.draw.xr` read when the session starts (R37); the session's `visibilitychange` rests the sound and holds the night (R33); the catch held until 3 pictures are read; new test lines.
- 724b203, 3e794bd: the sound line reads `earMoves` against the wall clock; the headset line says the numbers asked and how many parts the Play setting left out.
- 3e794bd, 844704c, e931e19: `.gitignore`. End state: one line, `out/xrtest.json`, not tracked (it is written again at every run).
- 5d8628b: the doorway line you asked for at 5:01 PM.

CHECKS, all MEASURED here (4 cores, software drawing)
- `npm run xrtest -- --width 1600 --height 800` on e931e19 (build 68cb8d1, play-04 and sound-03 in): "48 of 48 checks passed", "XRTEST PASS", 14 min 25 s.
- `npm run xrtest -- --width 640 --height 320` with the test file of 5d8628b: "49 of 49 checks passed", "XRTEST PASS", 4 min 22 s. The 49th line is the doorway line. The tip differs from what the 1600 run drew only by that test line and your records merge (c22ce97: no file under src, config, data, public, tools).
- On e931e19: `npm run smoke` "SMOKE PASS"; `npm run flow` "FLOW PASS"; `npm run determinism -- --samples 2` "DETERMINISM PASS" with the five unchanged (f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a); `npm run gate` fails only on "branch  on team/xr"; `npm run build` built; 0 files in `dist` name iwer.
- One mistake of mine, caught: an edit of the test cut five old lines (switch, hiding spot, throw, fault, prompts) and a run said 43 of 43. I saw the count was low, put them back from the commit before, and compared the names of all lines with xr-03's.

THE TABLET (picture 74). My choice: it is PLACED so that it cannot be half out of view. No new words.
- It stands over the left hand and faces the head, upright. If any corner would be more than 38 degrees from straight ahead for either eye, it is drawn in toward the middle of the view, just as far as it takes.
- MEASURED at 1600x800 (each eye sees 45 degrees each way in the emulator): hand held up 0.42 m in front, 0.26 m under the eyes: all four corners inside both eyes, furthest corner 0.62 and 0.64 of the way to the edge, drawn in 0 cm (it is in the hand). Hand rolled 50 degrees: 0.61 and 0.61, 0 cm. Hand hanging at the side: 0.67 and 0.75, drawn in 57.5 cm. Hand behind the back: 0.73 and 0.75, 81.1 cm. Hand at the side, head turned 60 degrees away and tipped 20 down: 0.77 and 0.77, 58.2 cm.
- Looked at `xr04-tablet.jpg`: the whole screen and both lines ("2:11 AM  Camera 2 of 9: Great Hall", "Broken: The roller door alarm goes off (Loading dock)") can be read in both eyes with the head straight.
- What a player does on a real headset: press X. Nothing else. Whether a real Quest 3's edges show less than the emulator's is UNKNOWN until Brandon tries; 38 is one number in `src/xr/numbers.js`.

THE DOORWAYS (your 5:01 PM point), MEASURED at 640x320
- D1 (corridor to dock), D6 (dock to storage), D11 (hall to corridor); head 0.5 and 0.1 m before the door line and 0.1 and 0.5 m past it; tablet up and whole in both eyes, a new camera at each doorway: 12 places, 36 pictures.
- At each place the first picture after arriving is laid, eye by eye and pixel by pixel, over the next picture with everything drawn (`window.__play.unseen.test(false)`), and over the next drawn the game's way again.
- The Play setting left out 18 to 94 parts at these places. Against everything drawn: at worst 0 % of the left eye's pixels and 0.001 % of the right eye's differ by more than 8 of 255. The same view drawn twice differs by 0.005 % and 0.006 % (the night goes on between pictures). So nothing an eye would see was left out, nothing was in one eye and not the other, and nothing came a picture late.
- That covers the tablet's camera picture as it is seen on the tablet in the eyes. It does not read the tablet's picture by itself at full size.
- STATED from three.js's code: both eyes are drawn in one `render` call and the leaving-out runs once before it, from the point between the eyes, so one list serves both eyes.
- `xr04-doors-640.jpg`: rows D1, D11, D6; left before the line, right past it. Not at 1,600: these six are for you, not for Brandon.

R32, R33, R34 (sound)
- R32: the body's yaw is the head's after every body step (60 a second), through the intent. I do not write `game.body.state` from outside: the rules own the body. A picture between two steps finds the last step's yaw. MEASURED: 0 degrees between body and head at 4 still looks.
- R33: done against sound-02's own `rest`. MEASURED: session hidden: `rest` called with [true], 0 steps of the night in 5 hidden pictures; visible: [false], the night went on.
- R34, MEASURED: `ear.yaw` 0 degrees from the body's yaw at 4 still looks; 0 to 10.5 degrees behind while the right stick turned (up to one picture's steps). `letGo` {"state":0,"pictures":0,"hidden":0,"rest":0} through the night. `earMoves` did NOT rise 60 a second here: 24 in 15.1 s at 1600 (1.6 a second, 1.7 pictures a second) and 34 in 4.1 s at 640 (8.2 a second, 8 pictures a second). It rises once a picture: this machine's page does nothing else while it draws, so the sound's timer cannot fire. On a real headset: UNKNOWN.

OTHER MEASURED (1600 run)
- Tuning panel: A alone nothing; A and B: board 1.3 m away, 26 numbers and 4 buttons, every row of the page's panel; Walk 2 to 2.5 by the stick, in force, in the page's field and in the night's log; body moved 0 mm while the stick worked the panel. Looked at `xr04-tuning.jpg`: readable.
- R27: `flashlightAim: { yaw, pitch, from: [x, y, z] }` on the map (yaw as the body's, pitch up positive) in the intent at 3 of 3 hand places, 0 degrees and 0 mm off the controller. The rules do not read it yet.
- The catch: 3 of 3 pictures read with the creature in the face over three head poses, its head 0.44 to 0.46 m from the eyes, at most 1.9 degrees off the middle. The line says how many it read.
- R37: read from `tiers.quest.draw.xr`: asked foveation 1, framebufferScale 1; in force foveation 1. An optional `rate` key is read too if it is ever written.
- With play-03 and play-04 nothing a player should see was missing in any picture I looked at (hands, tablet, boards, stand-in, switch, hiding slit, fault).

OPEN
- Everything on a real Quest 3 is UNKNOWN: comfort, scale, speeds, reach, the view's edges, the log download in VR, how often the ear moves.
- Holding the stick to go on by itself on the panel is written but not checked. A trigger already held when the panel opens counts as a fresh press.
- Two three.js warnings at leaving VR ("Can't change size while VR device is presenting"); no page error.
- The throw still flies the way the head looks (R26).

REQUEST: (night builder) take `flashlightAim` from the intent for the Statue's lit test and the beam (R27, shape above).
REQUEST: (night builder) the tuning panel's rows and its apply on `game`; I read `#tuning` from the page by its structure, which breaks if the page's panel changes. Its title names a key.
REQUEST: (night builder, or you) with the Meta menu up over the game (`visible-blurred`) the night and the sound go on now. Say if the night should wait there as it does with the headset off.
REQUEST: (Play settings builder, R37) `foveation 1, framebufferScale 1` taken as they are. If a picture rate is wanted, add `rate` (72 is the tier's own target; a Quest 3 offers 72, 80, 90, 120: STATED from the emulator's profile).
REQUEST: (sound builder) nothing to change from me. If the ear must move at every step on a slow machine, it has to be moved from the game's step and not from a timer (MEASURED above).

Next from me, without waiting: the hands, then the throw by the hand's swing when R26 is there.
```
