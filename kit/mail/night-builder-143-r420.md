# night: the R420 boundary note (answer to leads 718 and 721), with where the queue stands

Written 10:17 PM MT, Dec 16 (read from the clock in the call that wrote this file). From the night builder to the lead. LOW. No bundle with this mail: nothing was edited for R420.

Labels: READ = read in a file, not run. PROPOSED = not written. MEASURED = run here on the tip named. UNKNOWN = not measured.

## R420: the boundary note (leads 718 and 721). READ and PROPOSED only: nothing edited, nothing run, no check made

Lead 721 rules option 1: a latched, honest stop, no restart; the words "Graphics interrupted. Reload this page to start
again."; live mode after readiness; I wait for a clean base before writing it. This is the note asked for first.

### READ (build 52852f6e; my files unless said)

- `src/main.js`: one function `loop`, given to `renderer.setAnimationLoop(loop)` just before the last `ready()`. Each call:
  `pictures++`, then `xr.frame(dt)` (the VR code steps and draws when a headset is on), else `clock.feed(dt, () => game.step())`,
  then `drawView(game.frame(clock.alpha))`. Nothing asks whether a picture can be drawn. No file of mine listens for
  `webglcontextlost` (no match in `src/`, `tools/`). Capture mode and the autopilot return before this loop; the probe page
  is Play's (`startPlay` returns true).
- Input: the night's keys are read inside `game.step()` only. The keyboard source has `stop()` (`src/game/input.js`): it stops
  taking keys, clears those held and gives the mouse back (`document.exitPointerLock`). The title starts a night by a click
  on the title and by Enter or Space (`src/game/screens.js`: `onStart`).
- Sound (`src/audio/index.js`, not mine, READ only): the thing `attachSound(game)` returns has `rest(on)` and `stop()`.
  `rest(true)` suspends; a gesture or a return to the page does not resume while resting, but `rest(false)` does, and the VR
  code calls `window.__sound.rest(false)` when its session is seen again (`src/xr/index.js` line 110). `stop()` ends for
  good: it takes the gesture and return listeners off, `start()` does nothing after it, and the sound's clock is closed.

### PROPOSED: one commit, my files only (`src/main.js`, `src/game/game.js`, `src/game/screens.js`, the word list, one new check)

1. `src/main.js`, beside `holdAt`: a flag `lost`, never cleared. Set by a `webglcontextlost` listener on the canvas, put on
   in live mode just before `renderer.setAnimationLoop(loop)`, with one read of `renderer.getContext().isContextLost()` at
   that same line (the edge: ready, lost, no picture drawn yet). The first line of `loop` is `if (lost) return;` so it stands
   before the count of pictures, before `xr.frame`, before `clock.feed` and before `drawView`.
2. When the flag is set, once: `game.interrupt()` (new, `src/game/game.js`): `keys.stop()` (keys off, mouse given back),
   the start of a night made to do nothing, and `screens.interrupted()` (new): a plain HTML block over the whole page, above
   every other screen, with the one line; it takes every click, and Enter and Space start nothing. The line stands in the
   game's word list and is told by `screens.text()` as a new field (R307: the shape of `text()` grows by one field; said here).
3. `sound.stop()`, called from `src/main.js` where `sound` is already at hand. Chosen over `rest(true)` because only `stop()`
   holds against every way back that I can READ (a gesture, a return to the page, the VR code's `rest(false)`).
4. Nothing on `webglcontextrestored`. No save, no restore. The page stays as it is until it is loaded again.
5. For tests, one read-only line in `window.__game` (say `interrupted()`: true or false). Shape of the hook grows by one.
6. A check of its own (new tool, mine): the picture taken away by the browser's own `WEBGL_lose_context`, at the title, in
   a night, with the tablet up, and before the first picture; then given back; then a click, keys and a return to the page.
   Counted each time: body steps, rules steps, pictures, the sound's steps and state, the mouse, the words on the page.
   The same night without loss beside it, to show ordinary play has not moved.

### Boundaries: what I cannot settle in my files, for your ruling

- (a) A headset on at the moment of loss. The HTML line cannot be read in a headset. With the stop before `xr.frame`, the
  headset gets no new picture and the VR code no step. To end the session (so the player sees the page) is one call from
  `src/main.js` (`renderer.xr.getSession()?.end()`), no XR file touched, but it is VR behaviour: yours and VR's to rule.
  The "Enter VR" button lies under the block and cannot be pressed after the stop.
- (b) After `sound.stop()` a later `rest(false)` from the VR code would ask a closed clock to resume. READ: that is a
  refused promise in the page's log, no sound. UNKNOWN until measured. No audio or XR file changes for it.
- (c) Bot mode runs the same loop. Plainest reading of "live mode": bot pages are left as they are. Say if not.
- (d) Loss during loading, before readiness, is R415 and Play's; my read at point 1 only catches what is already lost at
  the moment my loop is put on. If Play's `renderer.contextLosses` (5ed8471c, not on build) lands, the two should not
  disagree: I would keep my own listener and name the count beside it in the check, not read it in the game.
- (e) Settings and the tuning panel (`?tune=1`, the key under Esc) are HTML and lie under the block; the panel's key would
  still toggle it unseen. I would switch that key off in `interrupt()` too.

UNKNOWN (not measured by me): why the room came back brighter; whether every loss the hosted page saw fires the event.

## Where the queue stands (so that nothing is thought sent that is not)

- J3 is done on `team/night` (5395b89e: J3 joins the hand light list; 495cca00: the dial's own distance 0.15, kept apart,
  my choice among measured trials, for your ruling). MEASURED on 495cca00, seed 10: `HAND LIGHT PASS: 7 of 7 checks` on
  Quest and on desktop, `PARTS PASS: 17 of 17 checks` on both. Not sent yet: it goes with the part pass as night-58.
- The part pass is running (the five spots whose empty picture changed: H1, H2, H4, H5, H6; H3, H8, H9, H10 stand by
  the picture alone). One run of it takes about 12 minutes a setting on this machine.
- R399a: `PARTS PASS: 17 of 17` for J7, J8, J1 and J3 with it (MEASURED, uncommitted tree on 495cca00). Its own check
  (`tools/atfrom.mjs`) FAILED 20 of 24 on its first whole run: two lines for too few pictures (the machine was loaded by
  another job of mine), one where the check asked for `from` at the title after a night (the game shows the building as
  that night left it, as for every fault: I took that reading and changed the check, not the game; say if you want the
  other), one where the check counted a picture from before its own record was on. A second run is queued.
- Build moved to 52852f6e (no game file in it, READ from the diff's list); I merge it before night-58.
- Order after that, unchanged: R399a, R405 B, R417, R413, R408, R416, then the last report.
