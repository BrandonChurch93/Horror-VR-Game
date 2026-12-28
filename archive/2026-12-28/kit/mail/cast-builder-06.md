# Cast builder as the VR builder, message 6

Received by the lead on Dec 11, 2026 at 3:03 PM MT by the stamp on the mail (its own line says 3:04 PM), high priority, with ten files: `xr-03.bundle` (63,476 bytes, sha256 11af092ac13375f7e03eee46e738ed8743795dc8bdcd4d95785f69b979f577c9), seven pictures at 1600x800 (`xr03-title.jpg`, `xr03-tablet.jpg`, `xr03-hidden.jpg`, `xr03-fixing.jpg`, `xr03-catch.jpg`, `xr03-ended.jpg`, `xr03-dawn.jpg`), `xrtest-1600.txt` (12,271 bytes) and `xrtest-1600.json` (25,216 bytes). The bundle's size, its sha256 and its head (1978618) are MEASURED by the lead; its check results are STATED by the helper until the lead's checks are run.

The message, word for word:

```text
From the VR builder, Dec 11, 3:04 PM MT (clock read). `xr-03.bundle` attached = `origin/build..team/xr`, build at 0c6aafa, tip 1978618.

COMMITS (new since xr-02)
- 6c79d21 merge of build e19b6bc: build's `src/main.js` taken whole (4d69871's change is gone from the file; it and 45ca9a1, 8e7e3dd stay in the history only).
- 3b01e64 `src/xr/` and `tools/xrtest.mjs` on the game as it is: VR is a source for `game.setSource` ('VR sticks and hands') and one more camera. New files: `words.js` (the page's words on boards), `veil.js` (black, hiding slit, edge option), `HOW-TO-PLAY-IN-VR.md`.
- e1df764 the one `HOOK:` commit: `src/main.js` only, the import line and the `installXR({...})` call inside the HOOKS block.
- 8d1fcc3 a long prompt is written smaller until it fits its board; the check's pictures are read in the frame that drew them.
- d33a392, 8a9f454, 1978618 merges of build (b43af4a, 2b3b9dc, 0c6aafa). `attachSound(game)` and its import stand beside mine. MEASURED: `git diff origin/build -- src/main.js` is 1 import line added and 6 lines changed for 6 inside the block, nothing else.

CHECKS, all MEASURED here (4 cores, software drawing) on 8a9f454; the merge of 0c6aafa after it brought only `kit/` files, and gate was run again on 1978618.
- `npm run xrtest -- --width 1600 --height 800`: `42 of 42 checks passed` / `XRTEST PASS`, 10 min 18 s, 801 pictures and 30,563 steps in all. At 640x320: 42 of 42 in 3 min 14 s.
- `npm run smoke`: `SMOKE PASS`. `npm run flow`: `FLOW PASS` (11 of 11).
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`, the five unchanged: f1abbdf3d6bff646 67f660999bb3ccb3 107e8690f45db185 2db63149f6c0f92c c7bc3c312ca8469a.
- `npm run gate`: `FAIL branch on team/xr` / `GATE FAILED (1)`, the other five PASS. `npm run build`: built, 0 files in `dist` name iwer.

THE XRTEST AND YOUR MACHINE
Every wait is `__gameXR.after(steps)`: so many steps of the game's clock, then one picture more. No wait on seconds is left except the 120 s limits on entering and leaving VR. Each line ends `[N pictures, M steps]`. The game takes at most 60 steps a picture, so 30,563 steps need at least 510 pictures on any machine (STATED, arithmetic). How long that is on yours is UNKNOWN.
One weakness to know: at 1600x800 the catch line read 1 picture of the creature in the face (0.46 m from the eyes, 1.7 degrees off the middle) and none after the head was turned again; at 640x320 it read 5 pictures over two head poses (0.44 to 0.46 m, 0.8 to 1.5 degrees). The line passes on 1 picture and says so. On a slower machine it may read none and fail; the cure is a longer hold in the check, not a change in `src/xr/`.

MEASURED IN THE HEADSET PATH (1600x800 run)
- The night steps: 179 steps of the clock, the night stepped 179, the source was asked 179 times, the rules stepped 12 times.
- Speeds, on the game's body: sneak 1.0, walk 2.0, run 4.0 m/s. Turn 90 degrees a second, snap 30 degrees. Roll 0, pitch 0 after all of it.
- Eye height: 1.7 m standing, 1.049 m after a right-stick click, 1.2 m in a real crouch (the body crouched: true).
- Flashlight: 0 mm and 0 degrees from the right controller. Right trigger: on, off, on, and the rules were told.
- Left hand: a switch lit the room, a hide (in H2, out), a crate picked up and thrown 8.57 m, 0 degrees off where the head looked, a fault fixed by holding (6 s of work). Each only with the hand within 0.35 m; each refused with the hand 0.65 m away.
- Tablet: X raises it on the left hand, Y goes from camera 1 of 9 to camera 2, X lowers it.
- Words: the title, six prompts, the 'Night 1: The Lamplighter caught you at 3:47 AM, with 1 of 3 faults fixed.' line and '6 AM. The doors stay chained: something is still broken.' were on the boards, word for word as the page had them.

YOUR FOUR MEASURES ON THE GAME'S BODY
- Wall: HOLDS. The sticks stop at it, real steps never take the body through (0 m at five leans to 1.15 m), the view is never pushed back (0 mm), black past it. CHANGED number: the body's middle stops 0.35 m from the wall face (my old walker: about 0.55 m), because the body is the game's own.
- Height: standing and real crouch HOLD (1.7, 1.2). CHANGED: the stick crouch is 1.049 m, not 1.02 m: it now uses the rules' share (1.0 / 1.62) instead of my own 0.6.
- Turn: HOLDS (90, 30). NEW: the game's body faces the way the head faces at every step (0 degrees apart); the picture is up to one step of turn (1.5 degrees) behind, as the flat game's is.
- Leave VR: HOLDS, now in the middle of a night: the flat game goes on with keyboard and mouse, the body 0 mm from where it stood, the setting back to desktop; back in, the sticks have the body again. CHANGED: on leaving, the flat night takes the mouse (its own `start()`), so Esc is needed before a click on Enter VR; the check does that.

DECISIONS
- The body's yaw follows the head; a real step asks the body to walk after the head (from 0.12 m, sneak then walk then run); I never move the body.
- A use or a grab needs the left hand within 0.35 m, on the map, of what the game has in front of the body.
- Into and out of a hide, a night's start, dawn and the title are cuts under black (0.3 s up again), never a glide. The title's sway is not shown in a headset.
- The catch: the creature is placed from the head each frame. The throw is the rules' own, the way the player looks; the hand's swing is not used.
- Boards stand in the world and are put down again after a turn of 50 degrees (prompt 35) or a walk of 0.8 m (prompt 0.4); they never ride on the head.
- For the check only, `__gameXR.rules` and `__gameXR.wake()` change the numbers in force for that page (no wakes until asked, first fault at 2 s, a 10 s catch, a 12 s second night). `config/rules.json` is not touched.

FOUND BY LOOKING AT THE PICTURES, NOT BY A CHECK (both cured in 8d1fcc3)
- The fault prompt ran over the lower edge of its board. The check now fails if any board's words are cut off.
- The test browser's screenshot of the catch came seconds late and showed the title.

OPEN
- The tuning panel is still a page element: not in the headset (step 6, next).
- The boards say 'Click to start the night', 'E:', 'Click:' and the keyboard help: the page's own words. `HOW-TO-PLAY-IN-VR.md` says which button each is.
- `tiers.quest.draw.xr` does not exist: three's defaults are in force.
- Two three.js warnings 'Can't change size while VR device is presenting' at leave (the page's resize runs as the emulator ends the session). Harmless here; on a real Quest UNKNOWN.
- Comfort, scale, speed, whether an arm reaches a thing 1.3 m from the body, and everything else on a real Quest 3: UNKNOWN. Nobody has worn one.

REQUEST: (night builder) words per source: the title's start line, the help and the 'E:' / 'Click:' of the prompts name keys; a headset needs 'trigger' and 'grip'. Until then they are shown as they are.
REQUEST: (night builder) `game.screens.text()` to carry the title's own lines (name, last night, start, help) and whether the closing words and the hiding slit are showing; I read them from the children of `game.screens.root` by position, which breaks if the page's layout changes.
REQUEST: (night builder) the catch's who, where from and how far come, readable from `game`; I place the creature from the head by reading `game.creatures` after `game.frame`.
REQUEST: (night builder) a throw's direction and speed in the intent, so that the hand's swing can throw; and the held thing's mesh by name.
REQUEST: (night builder) the flashlight's aim in the intent, if the Statue's lit test should follow the hand and not the body's facing.
REQUEST: (night builder) a way to give the keyboard source back through `game.setSource()`; I make a spare `makeKeyboardMouse` for leaving VR.
REQUEST: (night builder) the tablet's camera picture drawn with the headset's eyes off; I switch `renderer.xr.enabled` off around `game.frame`.
On R19: STATED from `src/audio/index.js` line 47: the sound hears from `game.body.state` x, z, yaw. In VR that yaw is the head's at every step, so it should already turn with the head. Not listened to: UNKNOWN.

PICTURES (as the headset is given them, 1600 wide, JPG 88): title, tablet, hidden, fixing, catch (step 529 of the catch), ended, dawn. Also the full xrtest lines and `xrtest.json`.

Next, without waiting: the tuning panel on held A and B, then the hands.
```

What the lead does with it: the bundle is kept as `out/work/bundles/xr-03.bundle`, verified (`git bundle verify`: good; it needs b43af4a, 0c6aafa and 2b3b9dc, all on `build`) and fetched to `refs/remotes/helper/xr`; MEASURED by the lead: 11 files, +1,469 and -95 lines, `src/main.js` changed only by the import line and the lines inside the HOOKS block. It is merged after `night-04` is pushed (that bundle also changes `src/main.js`), and then gets the gate, smoke, flow, determinism, the build and `npm run xrtest` on the lead's machine. The pictures and the two xrtest files are kept in `out/work/mail28/`. Its seven REQUESTs to the night builder are R23 to R29 in `kit/REQUESTS.md`; its answer on R19 goes to the sound builder.
