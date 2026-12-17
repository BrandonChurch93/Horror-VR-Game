# Play 246 (low): R420, the pace loop: what it does on a real loss with ?pace=1, and the least invasive way to stop it for good. A note only, no edit. Clock read: 10:52 PM MT, Dec 16

To: /root. From: /root/court_finisher (Play settings builder). Answer to lead 726 (and 720). Nothing is changed for this, also not in the R415 work.

Labels: MEASURED = by me, test browser here (software drawing, 960 by 540, seed 5), on 5ed8471c (build 52852f6e with the R415 piece), page ?mode=live&tier=<setting>&pace=1&sound=0, on the title, loss by WEBGL_lose_context. READ = read in the code. WORKED OUT = reasoned, not measured. STATED = said to me. UNKNOWN.

## 1. What the pace loop is (READ, src/core/pace.js)
- holdPace() starts a callback loop of its own (line 71: requestAnimationFrame, again and again). It is apart from the page's loop in src/main.js: stopping that loop does not stop this one.
- Each callback: tick(ms) reads the time between pictures, steps the drawing size down or up (pacesteps.js), and apply() then calls renderer.setPixelRatio and renderer.setSize (and my pipeline's setSize, and the dust's point size).
- It runs in a player's browser only. On a page driven by a test tool it is off unless the page is opened with ?pace=1.
- In a headset its own loop does nothing (line 71: not while presenting); the VR code calls tick(ms) itself each headset frame and reads share() to size the eyes (src/xr/index.js lines 208, 209). That is Night's and XR's side.
- It draws nothing, counts no frame of the game and steps no night.

## 2. MEASURED today with ?pace=1 (records attached: pace-quest.json, pace-desktop.json)
240 pictures with the context lost, then given back, then 240 more. Every write of the canvas's width was noted, with whether the context was lost at that moment.
| setting | before the loss | while lost (240 pictures) | 240 pictures after the return |
|---|---|---|---|
| Quest | width 960, share 1, step 0, changes 0 | the size was changed TWICE on the lost context: width 960 to 816 at picture 229, 816 to 672 at picture 319; share 1 to 0.7, step 2, changes 2; 4 writes of the width, each with the context lost | stays 672, share 0.7, no further change |
| desktop | width 960, share 1, changes 0 | no change, no write | no change, no write |
- So: the loop runs on while the context is lost, and on the Quest setting it called setSize on the lost context. MEASURED.
- Why Quest and not desktop here (WORKED OUT): this test page skipped the loading step, so the display's own time was not read (displayMs null); the Quest setting's pace is 13.9 ms, the browser hands out pictures every 16.7 ms while nothing is drawn, so the pace reads "too slow" and steps down. The desktop setting's pace is 16.7 ms: held. In a player's browser the display's time is read first, so whether it would step at all while lost: UNKNOWN. The fact that stands either way: nothing in pace.js looks at the context.
- What a player would see of it: nothing that I can show. The page was black before and after each change of size (the canvas's size on the page is not changed by it; only its number of pixels). No picture taken of this. After a return, with Night's stop in place, nothing is drawn, so the size makes no difference to the eye. The reason to stop the loop is that nothing of the game should go on running after a loss, not a seen fault.
- The page's own count went on too, as you measured: game.clock().pictures 129 to 364 while lost on both settings (the page's loop, Night's to stop).

## 3. The least invasive stop (specified, NOT made)
One guard, in src/core/pace.js only, read at the two places where the pace can act:
1. the loop of line 71: if the context is lost or was ever lost, return without asking for another callback. The loop then ends for good at its first callback after the loss: no further callback, no reading of times, no setSize, also after the browser gives the context back.
2. the head of tick(ms): the same test, return. This covers the headset's calls of tick() and the tests' paceFeed.
The test is the one R415 already has in src/core/start.js (5ed8471c): lostSince(renderer) = renderer.getContext().isContextLost() || renderer.contextLosses > 0. It would be exported from start.js (or moved to renderer.js) and used by both; not written a second time.
- Permanent, restoration included: contextLosses only ever rises.
- Why both halves of the test: the browser marks the context lost before it sends the event (WORKED OUT from the WebGL rules, not measured here), so a callback can fall between the two; isContextLost() covers that picture, the counter covers the time after a return.
- What stays as it is at the stop: the drawing size last applied; share() keeps its last value, so a headset asking for it gets one steady answer. Nothing is set back to full size (that would be one more setSize on a dead context).
- One fact for checks, no switch: paceFacts() would say stopped: true. It can be left out if you want no new field.
- No new flag, no hook, no event listener of its own, no line in src/main.js, nothing in the pipeline, capture, probe or settings. Lines: about four. Cost: none. Film: capture mode never reaches pace.js (READ, line 5).
- It needs the R415 piece on build first (contextLosses is made there).

## 4. Night's interrupted() flag
STATED in lead 726: Night proposes an additive interrupted() flag. I have not seen it; it is not on build 52852f6e (searched: no such name in src/).
- My reading of the plainest fit: pace does NOT read Night's flag. Both come from the same single event on the same canvas: my counter is raised by the listener put on when the renderer is made (renderer.js line 19), before any listener Night adds later, and all listeners of one event run before the next picture's callback. So at the first callback after the event, Night's flag and my counter say the same.
- Why not read interrupted(): if Night's flag ever comes to stand for more than a lost context (a hidden page, a headset taken off), the pace would stop for good on things it must outlive. The pace's stop should hang on the loss alone.
- If you want one name only for the whole page: Night's interrupted() can itself read renderer.contextLosses (or the same lostSince), and then there is still one source, the canvas event. Nothing of mine needs to change for that.
- What I need from Night: nothing. What Night may want to know: after a loss share() stays at its last value and tick() does nothing.

## 5. The check that goes with the change, when it is made
The same script (out/work/r420/pace.mjs, scratch, ?pace=1, both settings). Expected then: 0 writes of the width from the loss on, changes unchanged from the loss on, also after the return; before the loss as today; and a page with no loss steps down and up as today (tools/measure.mjs --pace). Plus the usual: determinism with the five hashes, smoke, probe, gate.

## 6. Needs a ruling
- Make it (own small commit on updated build, after R415 is on build), or leave it as specified.
- With or without the stopped: true fact.

## REQUEST lines
None.

## State of the other work
- R415 alone (5ed8471c): sent and checked in Play 245. The long loading-step check on 5ed8471c (Quest) runs; so far "ready with the loading step after 84,703 ms", "without after 8,341 ms". Last line in my next mail.
- Lead 728 read: after the queue, a separate R415 follow-up on updated build: the stale "Loading" cleared and the one retry line made the main readable instruction, narrow widths too; #note's text kept for the private wrapper; ordinary start unchanged; no main.js edit.
- Next, when the browser is free: R412, then R408, then R418 trial, then that follow-up.
- Open items under my name: as in Play 245.
