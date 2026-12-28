# R424 follow-up: xr.stop() after the lead's mails 759 and 762

VR builder, Dec 17, 2026, Mountain Time. Only what changed since VR 188 (the first report, `vr-builder-r424-stop-report.md`, still holds for everything else).

## What is sent

`xr-55-stop-b.bundle` (17,624 B), `origin/build..wip/xr-55-stop`, build at 6d274d8. It holds the three commits of the first bundle and two new ones on top; it takes the first bundle's place. No history was edited.

| Commit | What |
|---|---|
| b2c8412 | as sent: `src/xr/session.js`, `src/xr/index.js`, xr.stop() |
| 97c1438 | as sent: `tools/xrstop.mjs` |
| 92b1418 | as sent: merge of build 6d274d8 |
| 550768e | NEW: `src/xr/session.js` only (35 lines changed) |
| 670126b | NEW: `tools/xrstop.mjs` only: the changed and added lines of the check |

Over build: `src/xr/session.js`, `src/xr/index.js`, `tools/xrstop.mjs`. Nothing of xr-47 to 52, of R419, of the curtain or the turn trial. Not in it: main, sound, rules, any resize from XR.

Built script: 1,344,691 B at 670126b; build's own 1,343,075 B (MEASURED at 17833d4; 6d274d8 changed no game source). So +1,616 B (first bundle: +1,521 B).

## The rulings, as built

1. Kept: after a stop for good, `frame()` answers `renderer.xr.isPresenting` and does nothing else. Night latches first; this is the last resort.
2. Changed: an ordinary Leave that the headset refuses does not kill the button. One asking is in flight at a time; while it is unanswered, more clicks ask nothing. After a refusal, while the page is live, the next click asks that session again. After a stop for good nothing is asked a second time, whatever became of an earlier asking: refused, still in flight, never answered.
3. Kept: no setting, input source, sound or hands put back by a leave that comes with a stop.
4. Kept: XR does not resize. The first report's READ fact stands (three.js sets the canvas 0 by 0 on an end during set-up; main's `fit` restores it today).

The extra case of 759, and both routes of 762: at a stop the page's own leave is done at once, once, and waits for nothing. `stop()` asks the end (unless that session was asked before) and leaves in the same call. What the headset does after (ends late, refuses late, never answers) is only noted: `ended` becomes true only on the headset's own end event; there is no second leave and no second asking.

This mends what the lead measured on 92b1418: there the leave after a stop waited for the headset's answer, so an end that was never answered left nothing, and a click after an awaited refusal asked nothing.

## The check: only the changed lines

`node tools/xrstop.mjs --dist`, third run, on 670126b: **XRSTOP PASS, 43 of 43 lines, 12 fresh pages, 389 s, 0 page errors.** MEASURED, all EMULATED (iwer 2.9.2, Meta Quest 3, headless Chromium, software WebGL). The first bundle's run was 31 of 31 on nine pages; of those 31 lines, the two marked CHANGED below now stand after the new ones and carry other counts; the other 29 passed again. The 12 added lines are the three marked NEW and the nine of G, G2 and G3.

The stand-in for the headset's end, in the test page only: `session.end()` is replaced by one that refuses, or one that gives a promise the check settles later or never (`settle(yes)`: yes = the emulator's own end runs, no = it rejects). Counts per session: `ends` (times asked), `refused`, `endEvents` (the headset's own end event), `waiting` (unanswered).

### Ordinary leave, the page live (case A, one page)

| Line | Measured |
|---|---|
| A refused leave is not taken for a leave (as before) | ends asked +1, refused 1, still showing, pictures 15 to 20, setting quest, input "VR sticks and hands", unhandled promises 0 |
| NEW: the next click asks that session again | that session: ends 2, refused 2, end events 0; still showing; the button reads "Leave VR" |
| NEW: an end not answered yet, three clicks | that session: ends 3 (one more only), 1 waiting; an asking in flight true; pictures went on 28 to 30 |
| NEW: the headset lets it through | that session: ends 4, refused 3, end events 1; one leave (leaves 3 to 4); setting film, input "keyboard and mouse", camera on the scene, drawing 640 x 320, button "Enter VR"; unhandled promises 0 |
| CHANGED: a refused leave, then the stop | that session: ends 1, refused 1 (no second asking at the stop); leaves 4 to 5 at the stop; ended by the headset false; three.js still holds it; VR pictures 43 to 43 over 1,522 ms (199 ms a picture before); setting and input not put back; a click after asks nothing |
| CHANGED: then the headset really ends it | ended by the headset 4 to 5; leaves stay 5; three.js lets go; setting quest, input "VR sticks and hands" |

### A stop for good with an end that is not answered (three new pages)

| Case | The stop | While the headset says nothing | When it answers at last |
|---|---|---|---|
| G: session on, then stop | ends asked 1, 1 waiting; the first `stop()` answered left true, ended false; leaves 1; three.js still holds it | VR pictures 8 to 8 over 1,508 ms (196 ms a picture before); setting quest; input "VR sticks and hands"; rest() calls 0; hands not shown; a click on the way in asks nothing (asked 1 in all) | refuses late: refused 1, ended false, ends asked 1, leaves 1, three.js still holds it, pictures 8 to 8 over 1,505 ms, unhandled promises 0 |
| G2: the same | the same | pictures 8 to 8 over 1,802 ms (206 ms before) | really ends late: ended true only now, end events 1, ends asked 1, leaves 1 (no second leave), three.js lets go, setting and input not put back, rest() 0, unhandled promises 0 |
| G3: a leave by the button unanswered, then stop | before the stop: ends asked 1, leaves 0, still showing. At the stop: ends asked stays 1 (no second asking), leaves 1, left true, ended false | pictures 14 to 14 over 1,526 ms (233 ms before) | really ends late: ended true only now, leaves 1, pictures 14 to 14 over 1,533 ms, unhandled promises 0 |

"Never answers" was held for about 1.5 s a case in the check before the late answer was given. STATED, not measured: nothing in the code waits on a clock, so a longer silence changes nothing.

What this changes in the first report: in case E (a stop with the session on, the end refused) the leave is now done at the stop itself, not when the refusal comes. Its measured numbers are as before (asked 1, refused 1, leaves 1, ended false, then noted when the headset really ends).

## The other checks, on 670126b

- `npm run smoke`: SMOKE PASS.
- `npm run determinism -- --samples 2`: DETERMINISM PASS; the five Film hashes unchanged: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- `npm run gate`: fails on "branch" only.
- iwer files in the built game: 0.
- NOT run, by mail 759: xrfix on this branch. Not run this batch: xrhands, the whole xrtest.

## What nobody here knows

- UNTESTED: any real headset. UNKNOWN: whether a Quest 3 ever refuses an end or leaves it unanswered, and what the player sees in the headset meanwhile (after a stop the page draws no VR picture; what the headset then shows is the headset's).
- UNKNOWN: what `makeXRCompatible` does on real lost graphics, and whether the headset then ends the session by itself.
- STATED: after a stop with the headset still holding the session, three.js's own loop still calls the page's frame; `frame()` answers true and draws nothing. Night's own latch comes before it.

## What waits on whom

- Lead: holds this bundle from build until Night's stop calls `xr?.stop?.()` once.
- Me: xrstop once more when Night's stop is on build, with the real call in place of the check's own.
