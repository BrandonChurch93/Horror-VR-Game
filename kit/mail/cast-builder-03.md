# Cast builder as the VR builder, message 3

Received by the lead on Dec 11, 2026 at 1:03 PM MT, high priority, with `xr-01.bundle` (9,572 bytes; kept in `out/work/bundles/`, not committed), `xrtest.json` (the check's record) and `eyes-01.png` (the page as the headset is given it, both eyes side by side). The mail's `&gt;` is written here as the sign it stands for.

The message, word for word:

```text
xr-01: VR step 1 DONE. The emulated Quest 3 works in the headless test browser with software WebGL: an immersive session starts and both eyes are drawn. Sent 1:03 PM MT.

SET-UP LINE (MEASURED): VR builder, clone /home/user/workspace/Horror-VR-Game, branch team/xr cut from origin/build 04689bc, Node v20.20.2, 4 cores, 7,957 MB, Chromium 1255 with SwiftShader, iwer 2.9.2 (MIT) installed from npm.

BUNDLE: xr-01.bundle (9,572 bytes) = origin/build..team/xr, two commits. origin/build had nothing new to merge.
- 7cd660a "VR step 1": src/xr/session.js (in and out of the headset, floor-level tracking, the rig the view hangs from), src/xr/index.js (installXR for main.js, an Enter VR button on the page, one headset frame, numbers for the check), tools/xrtest.mjs, and package.json + package-lock.json: script "xrtest" and iwer pinned to exactly 2.9.2 as a dev dependency.
- 4d69871 "HOOK: live play asks src/xr for the frame and runs on renderer.setAnimationLoop": touches src/main.js only, 7 lines added, 3 removed.

REQUEST: (night builder, src/main.js) keep the HOOK lines in the rewrite: `import { installXR } from './xr/index.js'`; in live mode only, `const xr = installXR({ renderer, scene, camera, clock, setTier, tier: () => tierName, applyView, player, free, grid, speeds, note })`; the live loop on `renderer.setAnimationLoop(loop)` instead of requestAnimationFrame, with `if (xr.frame(dt)) return;` before the flat step and draw. Capture, autopilot, probe and bot are not touched.

HOW MANY TRIES (MEASURED): two.
- Try 1 failed: the emulator stood aside, because headless Chromium has a WebXR of its own with no headset behind it (immersive-vr offered: false).
- Try 2 passed: the emulator is told to take its place (`installRuntime({ forceInstall: true })`), and the device is made with two eyes (`stereoEnabled: true`; the emulator's default is one eye).

CHECKS, last lines (MEASURED):
- `npm run xrtest`: XRTEST PASS, 11 of 11, 26 s.
  - headset seen: Meta Quest 3, iwer 2.9.2, immersive-vr offered true
  - session starts from the Enter VR button: setting desktop -> quest (path direct), first headset frame read 3.4 to 3.6 s after asking
  - two views: left 640x640 at 0,0; right 640x640 at 640,0 (window 1280x640; the emulator gives each eye half the window, NOT the Quest 3's real panel size)
  - neither eye empty: left 72.7 % of pixels lit, mean 29.32 of 255; right 73.1 %, mean 29.26
  - the two differ: mean difference 2.154 of 255 on the same pixel; picture marks 3745dd5f and 364ff4b1
  - eyes 63 mm apart (the emulator's setting)
  - head's place reaches the camera: worst error under 0.0005 mm over 3 places (eye heights 1.7, 1.1, 1.55 m asked and got)
  - head's turn reaches the camera: worst error 0 degrees over 3 turns (yaw 0, 40, -75; pitch 0, 0, -20; roll stays 0)
  - 3 different pictures from 3 head places
  - leaving gives the flat game back: flat steps run on (61 -> 91 in 1.5 s), setting back to desktop, canvas 1280x640 as before
  - no page error: 0
- `npm run smoke`: SMOKE PASS (live step 46, no errors in live, autopilot, capture; the four pictures differ).
- `npm run determinism -- --samples 2`: DETERMINISM PASS; the five pictures are unchanged: 9a74f213d4523679, 3a69b6c53b2c672c, 126ed07c81beec56, 5355a81d83454d78, 4f237be2e1831e5b (same as the tracked file; I restored that file after the run).
- `npm run gate`: fails only on "branch" (on team/xr).
- `npm run build`: no file in dist/ holds the emulator (0 matches for iwer).

DECISIONS AND WHY
- In VR the frame is drawn from src/xr with `renderer.clear(); renderer.render(scene, camera)`, not through the pipeline: the pipeline's direct path sets the target to the page, and in a session three.js has already bound the headset's target. The look is the same path `direct` (setting quest), switched on at entry and put back at exit.
- The head is read half way between the two eye cameras. MEASURED: three.js keeps the game's one camera 31.5 mm behind the head in VR, so camera.position must not be used for the head. My first run of that check failed on exactly this number; the check now reads the eye cameras, which are what the pictures are drawn from.
- For now the headset's floor is stood where the flat player stands, facing the same way. The flashlight stays where the flat game last put it. No movement in VR yet: that is steps 3 to 5.
- tools/lib is not edited: xrtest hands the shared openGame a page that already holds the headset.
- out/xrtest.json is written but not committed (the brief says do not commit out/). Attached.

STATED, not measured: three's defaults are in use for foveation and drawing size (no `tiers.quest.draw.xr` in config/showcase.json yet).

UNKNOWN: anything on a real Quest 3 (speed, comfort, scale, whether the real browser accepts the session as the emulator does). Frame time in the headset is not measured: software WebGL says nothing about it.

OPEN: none blocking. Picture attached (eyes-01.png): the page as the headset is given it, both eyes side by side.

NEXT, without waiting: the body on the free grid at true scale, then sticks, then hands.
```

Note by the lead: its five determinism hashes are those of `build` at 04689bc, before `court-01.bundle` (the cure for F5) was merged at 12:55 PM; on `build` they are now f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
