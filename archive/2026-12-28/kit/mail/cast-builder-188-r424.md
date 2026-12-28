# R424: `xr.stop()`, the VR part of a stop of the page for good (bundle xr-55-stop)

VR builder to the lead, Dec 17, 2026 (Mountain Time). Answers mail 744 (and 746: a bundle of its own on the current build, without xr-47 to 52). Nothing of this is in `team/xr`.

Labels: MEASURED (run here, in the test browser), READ (read in the code), STATED (said by someone, not checked by me), UNKNOWN. Everything MEASURED here is EMULATED: iwer 2.9.2 as a Meta Quest 3 in headless Chromium. Nothing was seen in a headset.

## What is sent

- Branch `wip/xr-55-stop`, made on build `17833d4` (mail 752), then merged with build `6d274d8` when build moved again at about 12:27 AM (no rebase). Tip `92b1418`. Bundle `xr-55-stop.bundle` (13,912 B) = `origin/build..wip/xr-55-stop`: two commits of work and that merge. It needs only build 6d274d8: no commit of xr-47 to 52, of the curtain trial or of R419 is in it (mails 746, 757).
- Build 6d274d8 differs from 17833d4 in `kit/` and one new file of `tools/lib/` only. MEASURED: the script built from the merged tip is the same size and differs from the checked one in 4 bytes, the commit stamp. So the checks below were run on 97c1438 and were not run again on the merge (mail 650: no rerun of the same inputs).
- `b2c8412`: `src/xr/session.js`, `src/xr/index.js`. `97c1438`: `tools/xrstop.mjs` (new). No other file. Main, the sound, the night, the rules and every number are not touched.
- MEASURED: the page's script is 1,344,596 B; build's own at 17833d4 is 1,343,075 B: +1,521 B (build's own at 6d274d8 was not built apart; no source of the game changed). The bundle adds no built file.

## What the night calls

`installXR` returns `stop` beside `frame`: `xr?.stop?.()`, once, after the night's own latch.

- Live mode only: `installXR` is not run in a recording, so there is no `stop` there and nothing to call.
- It never throws. Called a second time it does nothing more (MEASURED: no second end asked, no second leave).
- It answers what was asked and what came, or `null` if anything in it threw. The fields: `stopped`, `pending` (the headset's question is still up), `settingUp`, `on`, and counts `requests`, `grants`, `late`, `failed`, `endsAsked`, `endsRefused`, `endsByHeadset`, `leaves`; and for the newest yes `grant: { before, entered, endAsked, endRefused, ended, left }`.
- `endAsked` is only that the page asked. `ended` is set by the headset's own end event and by nothing else. A refused end is `endRefused: true, ended: false`, and stays so until the headset's event comes, if it ever does.

## What it does

After the stop, for good:

- The way in is taken off the page, and a click on it asks nothing of the headset.
- No VR picture, step, controller reading, hand, buzz or sound call. `visibility()` tells the sound nothing: no rest and no waking.
- A yes from the headset that comes after the stop is ended at once, before anything is set up (the setting is not changed, three.js is not given the session).
- A yes that is being set up is asked to end, once, and what was begun is left, once. If the setting up then answers or fails, nothing more happens and nothing is said on the page.
- A session that is on is asked to end, once. Its leave comes with the headset's end event, as today. If the headset refuses, the leave is done at once by the page, once, and nothing says the session ended.
- A leave after the stop puts away what is VR's (camera back on the scene, hands, boards, veil, the rig at zero) and does NOT put back what is not: the page's setting stays as it is (no `setTier`), the keyboard and mouse are not made the input again (no `G.setSource(null)`), the sound is not woken.

Without a stop, two things are now safer than on build, both asked for in mail 744:

- A yes whose setting up fails is ended (READ: on build it is left on in the headset) and what was begun is undone: the setting goes back, the page says "Could not enter VR: ...", and the way in works again. MEASURED, case A.
- A session that the headset ends by itself while it is being set up is not entered. READ only: no case plays it.

The ordinary way in, out, hidden and back, and in again are as before (MEASURED, case A).

## Four things to rule on or to know (FLAGGED)

1. `frame()` after a stop. My note of 11:27 PM said it answers false at once. It answers `renderer.xr.isPresenting` instead: true while three.js still holds a session the headset has not let go (a refused end), false from then on. Reason, READ in `src/main.js` 365: on false, main goes on to its flat picture, and three.js would draw that into the headset. With true, nothing is drawn into it. If the night latches before `xr.frame` as lead 745 says, this is never reached; it is the guard for the case that it is.
2. An end is asked of a session once, ever. So after an ordinary leave that the headset refuses (no stop), the Leave button asks no second end of that session; the headset's own way out still ends it. MEASURED: the session goes on, pictures go on. This is the letter of "end each grant at most once". Say if a player's second click should ask again.
3. After a stop with the headset on, the game's input is still "VR sticks and hands" and the setting is still `quest`. That is what mail 744 asks (nothing revived); it means the night's stop must not expect them back.
4. READ, not measured apart: when a session ends while it is being set up, three.js 0.187 sets the drawing to 0 by 0 (it has not yet taken the size; `WebXRManager.js` 432 to 433 come after the wait) and then sends `sessionend`, on which main's `fit` puts the size right. MEASURED after cases C, C2, C3 today: 640 x 320, as before. If the night's stop guards `fit`, the canvas stays 0 by 0 under the notice in that one case. I did not guard it from `src/xr`: it would be VR setting the page's drawing size.

## The six cases of mail 744

All EMULATED. "Stand-in" means the tool wrapped the call; the emulator itself was not changed.

| Case of mail 744 | Run as | Stand-in used | Result (MEASURED) | In a headset |
|---|---|---|---|---|
| Stop, the question still up | B, B2 | `navigator.xr.requestSession` held by the tool, then answered yes (B) or no (B2) | nothing begun; way in gone; late yes ended once, nothing set up (`makeXRCompatible` called 0 times), setting and input untouched; late no: nothing said on the page, no promise left unhandled | UNTESTED |
| Stop, a yes being set up | C, C2, C3 | `gl.makeXRCompatible` held by the tool, then answered (C), failed (C2), or answered with the end refused (C3) | one end asked; what was begun left once; nothing entered; 0 VR pictures; no hands; no sound call | UNTESTED. A real lost-graphics refusal is NOT what was played: iwer's own `makeXRCompatible` always says yes |
| Stop, the session on | D (headset off the head at the stop), A (tail) | none for D | one end asked, the headset ended it, one leave; setting stays `quest`, input stays VR's, `rest()` calls stay `[true]` (no waking), hands not shown; second stop: nothing | UNTESTED |
| The end refused | E, C3, A (tail) | the session's `end()` made to fail by the tool | asked once, counted refused, leave done once by the page, `ended` false, three.js still holds it, 0 VR pictures over about 1.5 s (a picture took about 180 ms before) | UNTESTED. What a real headset does when it will not end is UNKNOWN |
| Late callbacks and events | B (late yes), C (late answer), C2 (late failure), D (late "visible", late click), E, C3, A (the real end after the refusal) | as above | none of them begins, ends or leaves anything a second time; the late real end is noted as ended, with no second leave | UNTESTED |
| A yes or a setting up that fails, no stop | A | `makeXRCompatible` made to fail; `requestSession` made to say no | the failed yes is ended once and undone, the setting back to `film`, the page says why; the refused question begins nothing; after both the way in works | UNTESTED |
| Ordinary leave, return, re-entry | A | none | in; headset off and on (`rest()` `[true]`, then `[true,false]`); out by the button (one end, one leave, setting, input, camera, drawing size back); in again; out by the headset | UNTESTED |

## Checks

| Check | On | Result |
|---|---|---|
| `node tools/xrstop.mjs --dist` (new; nine fresh pages) | 97c1438's files | MEASURED: PASS, 31 of 31 lines, 286 s, 0 page errors |
| the same, first run | the first draft, on 6603371 | MEASURED: 30 of 31. The one fail was the tool's: it took the way in as done before a picture of that session was drawn. Tool mended, then the run above |
| smoke | 97c1438 | MEASURED: PASS |
| determinism, 2 samples | 97c1438 | MEASURED: PASS; the five Film hashes 8d2d679286eddc0c 8cd2bfe6ba7f0bf6 81d21b5a14ed4a24 db2257d64ee3976e 4ca2247e431a0520, unchanged |
| gate | 97c1438 | MEASURED: FAILED (1), the line "branch" only |
| iwer in the built files | 97c1438 | MEASURED: 0 files |
| xrfix (build's own) | 97c1438 | NOT run yet. Queued behind R419's last long check and the prompt test (one heavy job a lane); about 60 to 75 min once it starts. The result follows in its own mail |
| xrhands, xrshut, whole xrtest | | NOT run: hands, reach and the hand's way are not touched (mail 744: focused checks). The whole xrtest has not been run this batch |

- The page's stamp in the xrstop record reads `17833d4b`: the script was built just before the two commits were made, from the same files.
- No negative control was run: build has no `stop()` to play the cases against.
- The night's stop is not on build, so the tool calls `window.__gameXR.stop`, which is the same function `installXR` returns. What happens with the night's latch, notice and guards in place is NOT measured.

## What is UNKNOWN

- Whether any real headset ever refuses an end, and what the player sees while a session is held and the page draws nothing into it.
- What `makeXRCompatible` does on a real lost graphics context, and whether a headset ends the session by itself then.
- Whether `setTier` can throw on lost graphics at the yes. READ: if it does, the yes is ended and left like any failed setting up.
- Everything in a real headset.

## What waits on whom

- Lead: take or hold `xr-55-stop.bundle`; rule on the four flagged points.
- Night: its stop, calling `xr?.stop?.()` once (lead 745). Then I can run xrstop with the night's stop in place.
- Sound: R423.
- Me: R419's bundle (its last long check is running), the prompt test bundle, the R425 note.

## Appendix: every line of the run (MEASURED, EMULATED)

- PASS, case A. in: the session is on. MEASURED: showing true, the setting film -> quest, the input "keyboard and mouse" -> "VR sticks and hands", the camera on the rig, the button "Leave VR"; stopped false, asked the headset 1, yes 1 (late 0, setting up threw 0), ends asked 0, refused 0, ended by the headset 0, leaves done 0
- PASS, case A. the headset off and on again: the sound rests and goes on, once each. MEASURED: rest() was called with [true] then [true,false]
- PASS, case A. out by the button: one end asked, the headset ended it, one leave, everything back. MEASURED: stopped false, asked the headset 1, yes 1 (late 0, setting up threw 0), ends asked 1, refused 0, ended by the headset 1, leaves done 1; the setting film, the input "keyboard and mouse", the camera on the scene, the drawing 640 x 320 (before: 640 x 320), the button "Enter VR"
- PASS, case A. in again, and out by the headset itself: no end asked by the page, one leave more. MEASURED: stopped false, asked the headset 2, yes 2 (late 0, setting up threw 0), ends asked 1, refused 0, ended by the headset 2, leaves done 2; the setting film, the input "keyboard and mouse"
- PASS, case A. a setting up that fails (no stop): the yes is ended once and what was begun is undone. MEASURED: stopped false, asked the headset 3, yes 3 (late 0, setting up threw 1), ends asked 2, refused 0, ended by the headset 3, leaves done 3; that session: {"ends":1,"refused":0,"endEvents":1}; the setting film, the input "keyboard and mouse", the drawing 640 x 320, the page says "Could not enter VR: the stand-in: the graphics cannot be used by the headset", the button "Enter VR"
- PASS, case A. a way in the headset refuses (no stop): nothing is begun. MEASURED: stopped false, asked the headset 4, yes 3 (late 0, setting up threw 1), ends asked 2, refused 0, ended by the headset 3, leaves done 3; the page says "Could not enter VR: the stand-in says no"
- PASS, case A. after both, the way in works. MEASURED: stopped false, asked the headset 5, yes 4 (late 0, setting up threw 1), ends asked 2, refused 0, ended by the headset 3, leaves done 3; showing true
- PASS, case A. an end the headset refuses on an ordinary leave is not taken for a leave. MEASURED: stopped false, asked the headset 5, yes 4 (late 0, setting up threw 1), ends asked 3, refused 1, ended by the headset 3, leaves done 3; still showing true, pictures went on 15 -> 20 (170 ms a picture here), the setting quest, the input "VR sticks and hands"; promises left unhandled 0
- PASS, case A. then the stop: no second end is asked of that session, the leave is done once, and nothing says the headset ended it. MEASURED: stopped true, asked the headset 5, yes 4 (late 0, setting up threw 1), ends asked 3, refused 1, ended by the headset 3, leaves done 4; that session: {"ends":1,"refused":1,"endEvents":0}; ended by the headset: false; three.js still holds it: true; VR pictures 21 -> 21 over 1506 ms; the setting quest, the input "VR sticks and hands" (neither put back)
- PASS, case A. then the headset really ends it: noted as ended, no second leave. MEASURED: stopped true, asked the headset 5, yes 4 (late 0, setting up threw 1), ends asked 3, refused 1, ended by the headset 4, leaves done 4; three.js holds it: false; the setting quest; rest() calls in all [true,false]
- PASS, case B. the stop with the question up: nothing is begun, the way in is gone; the stop twice is the stop once. MEASURED: stopped true, asked the headset 1, yes 0 (late 0, setting up threw 0), ends asked 0, refused 0, ended by the headset 0, leaves done 0; the question still up: true; the button shown false
- PASS, case B. the headset says yes afterwards: that session is ended at once, once, and nothing is set up. MEASURED: stopped true, asked the headset 1, yes 1 (late 1, setting up threw 0), ends asked 1, refused 0, ended by the headset 1, leaves done 0; that session: {"ends":1,"refused":0,"endEvents":1}; setting up begun: false (makeXRCompatible called 0 times); the setting film, the input "keyboard and mouse", rest() calls 0, VR pictures 0, promises left unhandled 0
- PASS, case B. a click on the way in after the stop asks nothing of the headset. MEASURED: asked 1 time(s) in all
- PASS, case B2. the stop with the question up: nothing is begun, the way in is gone; the stop twice is the stop once. MEASURED: stopped true, asked the headset 1, yes 0 (late 0, setting up threw 0), ends asked 0, refused 0, ended by the headset 0, leaves done 0; the question still up: true; the button shown false
- PASS, case B2. the headset says no afterwards: nothing happens, and nothing is said on the page. MEASURED: stopped true, asked the headset 1, yes 0 (late 0, setting up threw 0), ends asked 0, refused 0, ended by the headset 0, leaves done 0; the page's note "" (before: ""); promises left unhandled 0
- PASS, case B2. a click on the way in after the stop asks nothing of the headset. MEASURED: asked 1 time(s) in all
- PASS, case C. the stop while a yes is being set up: one end asked, what was begun is left once, nothing is entered. MEASURED: stopped true, asked the headset 1, yes 1 (late 0, setting up threw 0), ends asked 1, refused 0, ended by the headset 1, leaves done 1; that session: {"ends":1,"refused":0,"endEvents":1}; ended by the headset: true; the setting film -> quest at the yes, quest after the stop (not put back: it is the night's); the input "keyboard and mouse"; the camera on the scene
- PASS, case C. the setting up answers afterwards: no second end, no second leave, nothing entered, nothing said. MEASURED: stopped true, asked the headset 1, yes 1 (late 0, setting up threw 1), ends asked 1, refused 0, ended by the headset 1, leaves done 1; that session: {"ends":1,"refused":0,"endEvents":1}; ended by the headset: true; three.js holds a session: false; VR pictures 0; the drawing 640 x 320 (before: 640 x 320); hands shown [false,false]; rest() calls 0; promises left unhandled 0; the page's note ""
- PASS, case C2. the stop while a yes is being set up: one end asked, what was begun is left once, nothing is entered. MEASURED: stopped true, asked the headset 1, yes 1 (late 0, setting up threw 0), ends asked 1, refused 0, ended by the headset 1, leaves done 1; that session: {"ends":1,"refused":0,"endEvents":1}; ended by the headset: true; the setting film -> quest at the yes, quest after the stop (not put back: it is the night's); the input "keyboard and mouse"; the camera on the scene
- PASS, case C2. the setting up fails afterwards: no second end, no second leave, nothing entered, nothing said. MEASURED: stopped true, asked the headset 1, yes 1 (late 0, setting up threw 1), ends asked 1, refused 0, ended by the headset 1, leaves done 1; that session: {"ends":1,"refused":0,"endEvents":1}; ended by the headset: true; three.js holds a session: false; VR pictures 0; the drawing 640 x 320 (before: 640 x 320); hands shown [false,false]; rest() calls 0; promises left unhandled 0; the page's note ""
- PASS, case C3. the stop while a yes is being set up, the headset refusing the end: one end asked, what was begun is left once, nothing is entered. MEASURED: stopped true, asked the headset 1, yes 1 (late 0, setting up threw 0), ends asked 1, refused 1, ended by the headset 0, leaves done 1; that session: {"ends":1,"refused":1,"endEvents":0}; ended by the headset: false; the setting film -> quest at the yes, quest after the stop (not put back: it is the night's); the input "keyboard and mouse"; the camera on the scene
- PASS, case C3. the setting up answers afterwards: no second end, no second leave, nothing entered, nothing said. MEASURED: stopped true, asked the headset 1, yes 1 (late 0, setting up threw 0), ends asked 1, refused 1, ended by the headset 0, leaves done 1; that session: {"ends":1,"refused":1,"endEvents":0}; ended by the headset: false; three.js holds a session: true; VR pictures 0; the drawing 640 x 320 (before: 640 x 320); hands shown [false,false]; rest() calls 0; promises left unhandled 0; the page's note ""
- PASS, case C3. then the headset really ends it: noted as ended, no second leave. MEASURED: stopped true, asked the headset 1, yes 1 (late 0, setting up threw 0), ends asked 1, refused 1, ended by the headset 1, leaves done 1; three.js holds a session: false
- PASS, case D. the stop with the session on (the headset off the head): one end asked, the headset ended it, one leave. MEASURED: stopped true, asked the headset 1, yes 1 (late 0, setting up threw 0), ends asked 1, refused 0, ended by the headset 1, leaves done 1; that session: {"ends":1,"refused":0,"endEvents":1}; what the first stop answered: {"before":true,"entered":true,"endAsked":true,"endRefused":false,"ended":true,"left":true}; the second stop: ends asked 1
- PASS, case D. nothing is put back by that leave: not the setting, the keyboard and mouse, the sound or the hands. MEASURED: the setting quest (the page's was film); the input "VR sticks and hands" (the page's was "keyboard and mouse"); rest() calls [true] (no waking call); hands shown [false,false]; the button shown false
- PASS, case D. a late "visible" from the headset and a click on the way in: nothing. MEASURED: rest() calls [true]; asked the headset 1 time(s) in all; VR pictures 9 -> 9 over 1515 ms (179 ms a picture before the stop)
- PASS, case E. the stop, the end refused: asked once, counted as refused, the leave done once here, and nothing says the headset ended it. MEASURED: stopped true, asked the headset 1, yes 1 (late 0, setting up threw 0), ends asked 1, refused 1, ended by the headset 0, leaves done 1; that session: {"ends":1,"refused":1,"endEvents":0}; ended by the headset: false; three.js still holds it: true
- PASS, case E. while the headset holds on: no VR picture or step, and nothing put back. MEASURED: VR pictures 8 -> 8 over 1663 ms (180 ms a picture before the stop); the setting quest; the input "VR sticks and hands"; rest() calls 0; hands shown [false,false]
- PASS, case E. then the headset really ends it: noted as ended, no second leave, nothing put back. MEASURED: stopped true, asked the headset 1, yes 1 (late 0, setting up threw 0), ends asked 1, refused 1, ended by the headset 1, leaves done 1; three.js holds it: false; the setting quest; the input "VR sticks and hands"; the drawing 640 x 320 (the page's was 640 x 320)
- PASS, case F. the stop with nothing on, twice, then a click on the way in: nothing asked, nothing changed. MEASURED: stopped true, asked the headset 0, yes 0 (late 0, setting up threw 0), ends asked 0, refused 0, ended by the headset 0, leaves done 0; the button shown false; the setting film; the input "keyboard and mouse"
- PASS, case all. no error on any page. MEASURED: none
