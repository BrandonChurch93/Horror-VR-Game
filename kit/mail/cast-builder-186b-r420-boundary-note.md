# R420: a lost-graphics stop and the headset (mails 722, 725, 741)

VR builder, Dec 16, 2026 (Mountain Time). Reading only: no edit, no branch, no test, no job touched.
Read on build 52852f6; the line numbers are build's. three.js is 0.187.0 as installed.
Labels: READ (in the source), STATED (a WebXR, WebGL or Web Audio rule, not run here), WORKED OUT, UNKNOWN. Nothing here is proof about a real headset.

## The short answer

- READ: with the page loop stopped before `xr.frame` (`src/main.js` 365), VR steps nothing, reads no controller, draws no hand or board, and starts no sound. Everything VR does in a headset is inside `frame(dt)` (`src/xr/index.js` 235).
- READ: nothing then ends the session. The HTML notice is on the page; a headset in a session does not show the page (STATED). What it shows instead: UNKNOWN.
- WORKED OUT: Night can own most of a safe exit with guards in its own files. Three things need VR, about 25 lines. Both lists are below.

## The six cases

| Case | Today (READ unless said) | Risk after a stop |
|---|---|---|
| Entry asked, headset's question still up | `session.js` 26 to 31: `wanted` is true, `session` is null. `leave()` (47 to 50) does nothing while `session` is null. | The stop is not seen. The answer comes later, `before` sets the Quest tier (`index.js` 115), the session starts with no picture. |
| Entry granted, `setSession` not done | `session.js` 35 waits on three.js. The renderer is made without `xrCompatible` (`src/core/renderer.js` 4 to 8), so three.js waits on `gl.makeXRCompatible()` (`WebXRManager.js` 426 to 428). STATED: on lost graphics that is refused. The catch (41 to 44) clears `wanted` and throws; it does NOT end the granted session. | A session that is on, with no layer, that none of our code holds: `session` is null, so `leave()` and the button cannot end it. Only `renderer.xr.getSession()` still has it. This holds with or without Night's stop. |
| Session on | The session goes on asking three.js for pictures; the loop gives none. Its `visibilitychange` still reaches `visibility()` (`index.js` 105 to 111, 122). | Player in a blank or frozen headset (which of the two: UNKNOWN). Headset off or menu up after the stop calls `__sound.rest()` on a closed clock. |
| `end()` refused | `leave()` awaits `session.end()` with no catch. The button's caller (`index.js` 146) has none either. STATED: `end()` is refused on a session already ended. | An uncaught refusal on the page. If no `end` event comes, `ended()` never runs: camera left in the rig, `session` left set, the button left saying "Leave VR". |
| Resize on leave | Order on the session's `end`: three.js first (`WebXRManager.js` 213 to 277): render target, pixel ratio and size put back, then `sessionend`. That runs `fit` → `setFormat` (`main.js` 301 to 302, 166 to 176) and starts the page's loop again (`WebGLRenderer.js` 1595 to 1597). Then VR's leave: `setTier(tierBefore)` first (`index.js` 128; `main.js` 145 to 164), which lets shadow maps go, sets the pipeline up, builds new dust, calls `setFormat` again. | Two resizes and a tier change on lost graphics. Whether any of it throws: UNKNOWN. If `setTier` throws, the rest of the leave is skipped (boards, hands, `setSource`). The page loop is called again, so Night's stop must be a flag the loop reads, not only a loop taken away. |
| Sound and input woken on leave | `visibility(null)` (`index.js` 132): if the session was hidden or blurred, `rest(false)` → `ctx.resume()` (`src/audio/index.js` 120 to 124); `stop()` closed the clock and left `ctx` set (125 to 130). `G.setSource(null)` (`index.js` 135; `game.js` 36 to 40): in phase `night` it starts the keyboard and mouse, which asks for the mouse (`game/input.js` 202). | STATED: `resume()` on a closed clock is a refused promise nobody catches. No sound comes back. The keyboard source is on again after Night stopped it. |

## The least risky exit Night can own (no VR file touched)

All in Night's files; WORKED OUT, not run.

1. Set the stop flag first. The loop reads it before `xr.frame`.
2. Once stopped, make `setTier`, `fit`/`setFormat` and `G.setSource` do nothing. That takes the tier change, both resizes and the keyboard's return out of the leave.
3. Then end the session, with the refusal caught: `xr?.session.leave().catch(() => {})`. `xr.session` is given back by `installXR` today (`index.js` 766). VR's own leave then puts the boards, veil and hands away and gives the camera back.
4. Let the notice cover the whole page above the "Enter VR" button (z-index 5) and take the clicks, so no new entry is asked.
5. REQUEST (sound's owner; for the lead to number): `rest()` to do nothing once stopped, `if (stopped || !ctx) return;`. Without it, step 3 after a hidden or blurred session ends in the uncaught refusal.

What that leaves open: the two pending cases in the table, and a refused `end()`.

## What needs VR (proposal, nothing written)

One function, `xr.stop()`, given back by `installXR` beside `frame`. Night calls it once in place of step 3. It never throws and may be called twice.

- Pending entry: when the headset's answer arrives after a stop, that session is ended at once, before the `before` listeners. No tier change, no `setSession`.
- Any failure after the grant (the `setSession` case): the granted session is ended in the catch. This one is worth having even with no stop.
- Session on: `end()` asked once, refusal caught. If it is refused, `ended()` is run once directly.
- After a stop: `frame()` answers false, `visibility()` does not call the sound, the button is taken off, and the leave skips `setTier`, `G.setSource(null)` and the sound. With this, steps 2 and 5 above become belt and braces.
- Cost, WORKED OUT, not built: about 25 lines in `src/xr/session.js` and `src/xr/index.js`. Not in capture mode: `installXR` runs in live mode only (`main.js` 383).
- REQUEST (Night, `src/main.js`; for the lead to number): call `xr?.stop()` once from the live stop.

## UNKNOWN, and not claimed

- What a real headset shows when the page gives it no picture.
- Whether a real headset's browser ends the session by itself when the graphics are lost.
- Whether leaving the session puts the notice in view on a Quest (STATED as usual, not measured).
- Whether `setTier` or `setFormat` throws on lost graphics.
- Whether the emulator refuses `makeXRCompatible` on lost graphics as the rule says.

## What waits on whom

- Lead: say whether the VR guard is wanted; number the REQUESTs.
- Night: its stop, and the call.
- Me: no edit until told. A first check in the emulator would be about 20 minutes of one lane (an expectation, not measured); none is run.
