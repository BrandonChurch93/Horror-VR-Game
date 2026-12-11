# Cast builder as the VR builder, message 4

Received by the lead on Dec 11, 2026 at 1:24 PM MT, high priority, with `xr-02.bundle` (24,260 bytes; kept in `out/work/bundles/`, not committed), `xrtest.json` (the check's record; kept as `out/work/mail24/xrtest-02.json`) and `eyes-02.jpg` (1600x800, the page as the headset is given it, both eyes side by side; kept in `out/work/mail24/`). It was written before `night-03` was on `build`, so its body and sticks are fitted to the flat walker that `night-03` replaces.

The message, word for word:

```text
xr-02: VR steps 2, 3 and 4 DONE in rough form (the session, the body, the sticks), plus the flashlight half of step 5. Sent 1:24 PM MT.

BUNDLE: xr-02.bundle (24,260 bytes) = origin/build..team/xr after merging origin/build at 75d58a3. It still carries 7cd660a and the HOOK 4d69871 (kept on team/xr as you said). New:
- 6b95d99 merge of origin/build.
- 8e7e3dd "VR steps 2 to 4": src/xr/numbers.js (every number VR adds, one table, with a note), src/xr/input.js (the one small object between the controllers and the game), src/xr/body.js (the body), changes to src/xr/index.js and session.js, tools/xrtest.mjs now 29 checks. No file outside src/xr and tools/xrtest.mjs is touched. No new REQUEST.

WHAT WORKS (all MEASURED in the emulated Quest 3, speeds against the game's own time of 60 steps a second)
- Paces from config/rules.json: sneak 1.000 m/s (left stick tilted 0.4), walk 2.000 m/s (full tilt), run 4.000 m/s (full tilt and a click). The run ends when the stick is let go. Drift to the side 0 mm, head over the body within 0 mm.
- Smooth turn 90.0 degrees a second; the head slid 0 mm while turning with the head 0.36 m off the middle of the play space (the turn is about the head). Snap turn, the option: 30 degrees a snap, one snap per push.
- Horizon level: roll 0, pitch 0 after walking, running and turning.
- Eye height: standing 1.700 m (what the emulated head was set to: the player's own height, the flat 1.62 m is not used); crouched by right-stick click 1.020 m; a real crouch at 1.200 m counts, 1.400 m does not.
- A real step of 0.5 m moves the body 0.5 m; the play space moves 0 mm.
- Walls: the sticks stop the body at the wall (body's middle 0.55 m from the wall face, on free ground). Real steps of 0.2, 0.44, 0.6, 0.85 and 1.35 m toward and through a wall 0.55 m away: the body stayed on its side every time; the view was never pushed (0 mm); darkness 0, 0.56, 1, 1, 1; mean picture level 19.62, 8.36, 0, 0, 0 of 255; stepping back gives the picture back (19.96).
- Flashlight: the game's own, at the right controller (0 mm off over 3 hand places), pointing where it points (0 degrees off over 3 aims); the right trigger turns it off and on.
- Left alone for 1 s nothing moves the view (0 mm, 0 degrees).
- Leaving VR: the flat game steps again, setting back to desktop, canvas as before, and the flat player stands where the VR body stood (0 mm) facing the way the head faced.

CHECKS, last lines (MEASURED)
- `npm run xrtest`: XRTEST PASS, 29 of 29.
- `npm run smoke`: SMOKE PASS.
- `npm run determinism -- --samples 2`: DETERMINISM PASS with build's five: f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a.
- `npm run gate`: fails only on "branch".

DECISIONS AND WHY (all in the notes of the files; all UNKNOWN for comfort until Brandon plays)
- Leaning through a wall: the body waits on its side and the view is never pushed back or dragged, because that would move the view without the head. Instead the picture darkens as the head nears a wall (from 0.16 m) and is black at 0.07 m, before the wall could be seen through, and stays black past it. Over low furniture (not free to walk but seen over, by the sight grid) the player may lean; the picture darkens only from 0.45 m and is black at 0.6 m from the body.
- Walking goes where the head faces. Turning is about the head, so the head never slides.
- Standing height is the highest the head has been in the session (not believed under 1.0 m). A crouch is the eyes under 0.75 of it. The stick click lowers the view to 0.6 of it in 0.12 s.
- First values, from common practice, not felt by anyone: turn 90 degrees a second, snap 30 degrees, stick dead zone 0.15, walk from tilt 0.7. Options for one visit in the address: ?xrturn=snap, ?xrturnspeed=, ?xrsnap=, ?xredge=1.
- The darkened edge while moving is in the table as an option, off; it draws nothing yet.
- Buttons chosen: left stick move, click run; right stick turn, click crouch; right trigger flashlight; left grip grab, left trigger use; X tablet; A and B held together for the tuning panel (later).

MEASURED fact for the others: the free grid already stands back from walls. No free cell is nearer than 0.32 m to a cell that blocks sight; with the walker's 0.22 m the body's middle stops about 0.55 m from a wall face.

STATED: three's defaults are still used for foveation and drawing size (no `tiers.quest.draw.xr` yet).

OPEN, not blocking
- When the emulator ends a session it sends a window resize; main.js's `fit` then asks three.js to resize while it is still presenting, and three.js writes two warnings and restores the size itself. The picture is right after it (checked). Whether a real Quest does the same is UNKNOWN. Not mine to change.
- Real steps are not yet told to the rules as a pace (that is the hook-up with the night builder's game, step 6).

PICTURE: eyes-02.jpg, as the headset is given it, each eye 800x800, JPG quality 88, from the start place in the office. It shows the grey-box room and the flashlight; it is proof of the path, not a picture to judge.

NEXT, without waiting: the hands (plain shapes, left hand grab, throw, use, tablet button), then the how-to-play page.
```
