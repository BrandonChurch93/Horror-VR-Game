# VR 200: where "Cannot read properties of null (reading '0')" can come from at a lost context (reading only)

Dec 17, by the VR builder. Answers lead 793. Nothing was run, drawn, edited or bundled. Every finding below is READ in source or WORKED OUT from it. None is MEASURED.

## The short of it

- **Most likely cause: the emulator itself, one line.** `node_modules/iwer/lib/session/XRSession.js` line 193 reads index 0 of what `getParameter` returned. A lost WebGL context answers `getParameter` with null. The line throws once per animation frame for as long as the context is lost and the session has not ended.
- It is in the emulator's own frame function, before the page's frame callbacks. So it is not caught, it carries no game code, and the game and Three get **no headset frames at all** while the context is lost.
- I found no line in Three r187 or in the game's `src/xr` that fits as well. I did not audit all 337 `[0]` sites in `src`.
- A real headset has no such line. What a real headset does at a lost context is UNKNOWN.

## The emulator line (READ)

Installed: iwer 2.9.2. The file put into the page is `node_modules/iwer/build/iwer.min.js`, 413,172 B, SHA-256 `954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844`.

| Where | What it does |
|---|---|
| `lib/session/XRSession.js` 135 | `onDeviceFrame`, the emulator's own function on the window's `requestAnimationFrame` |
| 136 to 138 | returns if the session has ended |
| 139 | asks for the next animation frame, **before** anything that can throw |
| 182 to 183 | the frame clear: runs when the mode is not inline and `device.frameClearEnabled` is true (the default, `lib/device/XRDeviceBase.js` 53) |
| 184 | `const currentClearColor = context.getParameter(context.COLOR_CLEAR_VALUE)` |
| **193** | `context.clearColor(currentClearColor[0], …)` |
| 262 to 271 | the page's frame callbacks, each in a `try`; a throw there goes to `console.error(err)` |
| 796 to 815 | `end()`: sets `ended`, cancels the animation frame (807 to 808), then tells the page |

The same line elsewhere: `build/iwer.js` 8063; `build/iwer.min.js` line 1, column 92,305 (the statement starts at column 92,292).

WORKED OUT from that:

- With the context lost, line 184 gets null and line 193 throws a TypeError with exactly the reported words.
- Line 139 has already asked for the next frame, so it throws again on every animation frame.
- It stops when the context comes back (line 184 gets an array again) or when the emulator's own `end()` body runs (line 807).
- So 48 and 54 would be the number of animation frames between the loss and the restore. That fits a hold of `end()` until after the restore. It also explains two different counts for one script.
- The throw is before line 262. Three's XR loop and the game's XR code are not called on those frames.
- The throw is uncaught, in a frame function with no page code on the stack.

One condition I cannot see from here (UNKNOWN): how your rehearsal holds `end()`. Line 193 can only repeat if the emulator's own `end()` body had not yet run. If your hold lets lines 807 to 808 run at once and only delays the promise, this line cannot give 48 messages and the cause is elsewhere.

"Stereo" plays no part in line 193: stereo only changes the aspect at lines 201 to 202.

## Other places in the emulator (READ)

- `getParameter` then an index appears in three more places in the built file: the layers polyfill (`build/iwer.js` 21157 to 21191; `iwer.min.js` line 205, columns 4,037 to 5,152) and host mode (`lib/host/content-layers.js` 501 to 534).
- WORKED OUT: neither is on our path. Three takes its layers path only when `createProjectionLayer` is on the global `XRWebGLBinding` (`three.module.js` 14172), and the emulator's comment at `build/iwer.js` 11735 to 11738 says it does not install that outside host mode. `tools/xrtest.mjs` 200 to 202 builds a plain `XRDevice`.
- `lib/session/XRSession.js` 473 to 474 read `getParameter` without an index.

## Three r187 (READ, `node_modules/three/build/three.module.js`)

| Lines | What | Fits? |
|---|---|---|
| 16940 to 16946 | `onContextLost`: marks the context lost | no index |
| 17473 | `render` returns at once on a lost context | draws nothing, throws nothing |
| 16 to 22 | the animation helper asks for the next frame, then calls the loop | a throw in the game's XR frame would also repeat each frame, but the emulator catches it at 268 and prints it with `console.error`, with a stack |
| 14588 to 14700 | the XR frame: viewer pose, viewports, cameras | no index into a GL answer; `views[0]` only with depth sensing, which the game does not ask for (`src/xr/session.js` 31) |
| 13947 to 14000 | `onSessionEnd`: render target back, size back | GL calls on a lost context do nothing; none of their answers is indexed |
| 9856 to 9860 | `new Vector4().fromArray(gl.getParameter(gl.SCISSOR_BOX))` | **would** give the same words on a lost context, but it runs once, at a restore (16950 to 16962, 16267 to 16276), when the context answers again; and `getShaderPrecisionFormat(…).precision` (2387) comes first and would say "reading 'precision'" |

WORKED OUT: Three is a poor fit for 48 repeats. Lines 9859 to 9860 are the one place to keep in mind if a single such message ever shows at a restore.

## The game (READ on a5afd6c5; the candidate R424 changes `src/xr/session.js` only)

- `src/xr/session.js` 47 to 49: `leave()` awaits `session.end()`; the rest runs on the session's `end` event. Nothing there runs each frame and nothing indexes.
- `src/xr`: no index into a GL or WebXR answer without a guard. `hands.js` 165 uses `?.[0]`. `index.js` 329 and `probe.js` 78 index `cameras`, an array that is never null. `index.js` 379 to 385 (`picture`) is called by tests only.
- `src/core/renderer.js` 29 to 31 (`glFacts`): refuses a lost context before it reads; `dims` is guarded at line 38.
- Things that tick outside the headset's frames, so they keep running during a loss (not mine, read only, not read line by line): `src/audio/index.js` 73 to 74 and 128 (the ear, on an animation frame and a timer), `src/core/pace.js` 71 (skips while presenting).
- NOT done: an audit of all 337 `[0]` sites in 48 files of `src`. Night's R420 code was not read; I do not have it. Both are UNKNOWN.

## A check that would tell them apart (not run)

No error is filtered and no product file changes. All of it lives in the test page.

1. **Keep the stack.** Record every `pageerror` with `error.stack`, and install a `window` `error` listener before the page's scripts that keeps message, file, line, column, stack and time. Add `//# sourceURL=iwer.min.js` after the emulator's text when it is put into the page, so frames name it.
   - If line 193: uncaught, file `iwer.min.js`, line 1, column 92,305, no game frame.
   - If game or Three XR-frame code: it arrives through `console.error` (emulator line 269) with a stack.
2. **Count.** Count the window's animation frames and the calls of the session's frame callbacks between `webglcontextlost` and `webglcontextrestored`.
   - If line 193: messages equal the window's frames in that span, give or take one, and the session's callbacks are called 0 times.
3. **Control with the emulator's own switch.** The same run with `frameClearEnabled: false` on the emulated device (an option of `XRDevice`, `lib/device/XRDeviceBase.js` 147).
   - If line 193: 0 such messages, and the session's callbacks go on during the loss. Anything left with the same words is from somewhere else and now shows itself.
   - This control also lets the product's XR frames be tested on a lost context at all, which the default hides.
4. **Control without the hold.** The emulator's own `end()` at the stop: at most the frames between `loseContext()` and the page's handler, which I expect to be 0 to 2 (not measured).

## Labels

- READ: every source line quoted.
- WORKED OUT: that line 193 throws on a lost context, repeats per frame, and hides the page's frames.
- STATED, from the WebGL rule as I know it, not checked here: a lost context answers `getParameter` with null.
- UNKNOWN: how your hold of `end()` is built; Night's R420 code; the 337 sites not audited; all real-headset behaviour.

## What waits on whom

- Lead: whether to run the check above; the R420/R424 candidate stays held.
- Me: no further action on this; R425 (lead 796) is next.
