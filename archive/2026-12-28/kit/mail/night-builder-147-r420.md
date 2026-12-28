# night-r420: a live game whose graphics are lost stops for good and says so (R420; lead mails 721, 724, 731, 735, 738, 745, 760, 779)

Written 3:02 AM MT, Dec 17 (read from the clock in the call that wrote this file). From the night builder to the lead. HIGH: a finished step.

Labels: MEASURED = run here on the tip named. READ = read in a file, not run. STATED = said by another. UNKNOWN = not measured.

## What is sent

night-r420.bundle: `origin/build..team/night-r420`, tip b90ea830, which holds build efbcc2db (fetched and ancestry checked in the call that made the bundle; `git bundle verify` ended "is okay"). A clean branch from build: no R421, no R399a, no J3 commit of mine that is not on build, no other repair. Each commit has the trailer once; de2f7747 and 1c6d2d30 are not ancestors.

```
b90ea830 Records of R420 made again on 73362d45 and on build efbcc2db
73362d45 Merge origin/build (efbcc2db) into team/night-r420
89ce670f Records of R420: out/graphicslost.json (the tip) and out/graphicslost-before.json (the control on build 7a88b337)
0aad9857 tools/graphicslost.mjs: an ordinary change of size before the loss (lead 735)
83040142 tools/graphicslost.mjs: the check of R420 in the real game
9a4c987f R420: a live game whose graphics are lost stops for good and says so
```

- 9a4c987f, `src/main.js`, `src/game/game.js`, `src/game/screens.js`, `src/game/input.js`, `src/game/tune.js`, `src/capture/interface.js`: the change. Live mode only.
- 83040142 and 0aad9857, `tools/graphicslost.mjs` only: the check, and one more line of it (an ordinary change of the window's size before the loss, lead 735). A tool, no file of the game.
- 89ce670f, `out/graphicslost.json` and `out/graphicslost-before.json` only: the two records as made on build 7a88b337 (43 of 43; the control 3 of 12).
- 73362d45, the merge of build efbcc2db, trailed. Build moved while the checks ran (R427: `src/xr/way.js`, two tools of the lead's library, kit): no file of mine, none of `src/game`, `src/main.js` or `src/capture`.
- b90ea830, the same two records made again, on 73362d45 and on build efbcc2db. Every figure below is of these.

No rule, no number, no timing is touched. No file of the headset, the sound, Play or the wrapper is touched. Capture, the scripted player (`mode=bot`), the probe and autopilot do not reach the new code: `halts()` answers no in every mode but live (the five film hashes below).

## How to see the stopped state (asked in mail 738)

- `window.__game.interrupted()`: `null` in a game that runs; once stopped `{ why, pictures, steps, losses }`. `why` is `'the browser said so'` (the canvas's `webglcontextlost`) or `'seen by the page'` (the page looked itself, at a picture, a change of size or of setting, before the browser's word). `pictures` and `steps` are the page's counts at that instant; they stand still from then on (`__game.clock()` gives the same two for good). `losses` is the renderer's own count (R415) as it stood.
- `window.__game.screen().notice`: `''` in a game that runs; once stopped the line itself.
- On the page: one element `#interrupted`, `role="alert"`, a child of `body`, `position:fixed; inset:0; z-index:2147483647`, opaque, with the words "Graphics interrupted. Reload this page to start again." Every other child of `body` is `inert`.
- A page that lost its graphics after the loading step answered and before the loop was put on never resolves `__game.ready` and never opens the title; `interrupted()` is the way to tell it from a page still loading.

Shape changes, as R307 asks me to say: `screens.text()` (and so `__game.screen()`) gains `notice`; `__game` gains the read-only `interrupted()`; `game` gains `halt()` and `halted`. After a stop `screen().title` is false (see "The title" below).

## What the change does

In `src/main.js` (live mode only, after HOOKS, before the loop is put on):

1. `interrupt(why)`: sets the latch first (`stopped = { why, pictures, steps, losses }`), then, once each and each in its own `try`: `game.halt()`, `sound.stop()`, `xr?.stop?.()`. It is never taken back. Nothing listens for `webglcontextrestored`.
2. `halts()`: has the page stopped; and if not, it looks itself (`renderer.getContext().isContextLost()`, or the renderer's count of losses above 0) and stops there. It is the first line of `loop` (before the picture is counted, before `xr.frame`, before a step, before a draw), of `setTier` and of `setFormat` (so `fit`, on the window's `resize` and on `renderer.xr`'s `sessionend`, writes no size).
3. The canvas's `webglcontextlost` calls `interrupt`.
4. `if (halts()) return;` just before `renderer.setAnimationLoop(loop)`: lost between the loading step's answer and there, the loop is never put on and `ready()` is not called.

In `src/game/game.js`, `halt()` (once): the hand's filler is stopped, the keyboard and mouse are ended (`input.js`: listeners answer nothing more, the mouse is given back), the tuning panel is put away with its key (`tune.js`), the screens are told. `startNight`, `step` and `setSource` return at once on a halted game. So no night starts by a click, a key, the headset's trigger or a test's `start()`, and no source is put in the hand.

In `src/game/screens.js`, `halt()` (once): the title is taken down and what it would start is forgotten; every child of `body` is made `inert`; whatever had the keyboard is blurred; `#interrupted` is appended to `body`. The line is a piece of the page, not of the picture and not of the game's screens: it is read whatever became of the canvas (0 by 0 included), and it takes every click.

In `src/capture/interface.js`: `interrupted()`; and the test hook `titleFor` answers false on a halted game.

A loss while the page loads stays R415's (the page says it could not start): READ in `src/core/start.js`, not changed, not run by my tool.

## The title, and R421 (lead 779)

Lead 779: after a loss R420 must disable both the click and the key for good, restoration included. R420 is on build alone, so it cannot name R421's gate. It does this instead: at the stop the title is taken down (`display:none`) and its start is forgotten. R421's click and key both ask whether the title is up; so in a tree that has both, neither starts, and `screen().starts` says `{ click: false, key: false }`, without one line of R420 naming R421.

MEASURED on a scratch merge of the two tips (R421's a9e36ebc with this branch at 73362d45; git merged them with no conflict; the merge is not sent and is no ancestor of anything): `node tools/graphicslost.mjs --starts`: **GRAPHICS LOST PASS: 43 of 43** (177 s). `--starts` makes the field `starts` a must. On its title page:

- before the loss: `{"phase": "title", "night": 0, "step": null, "x": null, "z": null, "pictures": 4, "steps": 120, "tablet": false, "titleUp": true, "starts": {"click": true, "key": true}}`
- lost, after a click, Enter, Space, `start()`, `titleFor()`: `{"phase": "title", "night": 0, "step": null, "x": null, "z": null, "pictures": 4, "steps": 120, "tablet": false, "titleUp": false, "starts": {"click": false, "key": false}}`, hooks `{"start": "title", "titleFor": false, "source": false, "setTier": "no throw", "setFormat": "no throw"}`
- the graphics back, after the same and one fresh Enter, one fresh Space and one click, each let go: `{"phase": "title", "night": 0, "step": null, "x": null, "z": null, "pictures": 4, "steps": 120, "tablet": false, "titleUp": false, "starts": {"click": false, "key": false}}`, restored events 1
- on the `first` pages (ready, no picture yet) the title said before the loss `{"click": true, "key": false}`, and after it click false, key false.

R421's own check was not run on the scratch merge (mail 736: no new long tests on a mixed tree). The lead's checks of held and fresh starts on the combined build are the lead's (779).

## MEASURED: `node tools/graphicslost.mjs` on the tip

**GRAPHICS LOST PASS: 43 of 43** (184 s, the dev server, the test browser at 1280 by 720, seed 5). Record `out/graphicslost.json`. The graphics are lost and brought back by the browser's own test piece (`WEBGL_lose_context`).

Some of what the record holds:

- night, before the loss, an ordinary change of size: `{"canvas": [[1280, 720], [900, 600], [1280, 720]], "sizeWrites": [10, 14, 18]}`
- night, lost: `interrupted` = `{"why": "seen by the page", "pictures": 15, "steps": 603, "losses": 0}`; the line `{"words": "Graphics interrupted. Reload this page to start again.", "role": "alert", "box": [0, 0, 1280, 720], "z": "2147483647", "fontPx": 20}`; uppermost at the middle and the four corners `["interrupted", "interrupted", "interrupted", "interrupted", "interrupted"]`; mouse held false.
- night, 40 of the browser's pictures later: then `{"phase": "night", "night": 1, "step": 33, "x": 19.036, "z": 37.532, "pictures": 15, "steps": 603, "tablet": false}`, later `{"phase": "night", "night": 1, "step": 33, "x": 19.036, "z": 37.532, "pictures": 15, "steps": 603, "tablet": false}`.
- night, the sound: before `{"on": true, "context": "running", "steps": 33}`, after `{"on": true, "context": "closed", "steps": 33}`.
- night, the graphics back: restored events 1, lost now false, after `{"phase": "night", "night": 1, "step": 33, "x": 19.036, "z": 37.532, "pictures": 15, "steps": 603, "tablet": false, "titleUp": false, "starts": "not on this tree (R421)"}`, the sound `{"on": true, "context": "closed", "steps": 33}`, writes of the picture's size `[18, 18]`.
- night, lead 760 (the picture put at 0 by 0 by the check, the window sized to 900 by 600 and back): the canvas `[[0, 0, "100vw", "100vh"], [0, 0, "100vw", "100vh"]]`, writes of its size `[20, 20]` (the two written by the check itself), the line at 900 `{"words": "Graphics interrupted. Reload this page to start again.", "role": "alert", "box": [0, 0, 900, 600], "z": "2147483647", "fontPx": 20}`.
- night, the keyboard alone: keys seen by the page, with TAKEN after any the page took from the browser: `KeyW Tab KeyW KeyF KeyE Backquote Enter Space Digit1 KeyW Tab KeyW KeyF KeyE Backquote Enter Space Digit1 KeyW F5 Tab ControlLeft KeyR`. None is taken: F5 and Ctrl+R are the browser's.
- first (a): `{"why": "the browser said so", "pictures": 0, "steps": 0, "losses": 1}`, pictures 0. first (b), lost and back before the first picture: `{"why": "the browser said so", "pictures": 0, "steps": 0, "losses": 1}`, restored events 1, pictures 0. first (c), a change of size and the call for the first picture before the browser's word: `{"why": "seen by the page", "pictures": 0, "steps": 0, "losses": 0}`, pictures 0.
- first: the line stands above a piece of the check's own at z-index 9999 over the whole page (it stands for the host's opening; I do not lean on the wrapper's name), at 1280 by 720 and at 375 by 520.
- nosound (`?sound=0`): `{"before": null, "after": null, "soundClocksMade": [0, 0]}`.

All 43 lines:

| page | line | held |
|---|---|---|
| night | before the loss, in the game that runs: the window made 900 by 600 and 1280 by 720 again, and the picture follows it each time | yes |
| night | a night is in play, the player has walked, nothing is stopped, the sound is on | yes |
| night | the graphics are lost: the page has stopped, with the one line over the whole page, the mouse given back, the tuning panel away | yes |
| night | 40 of the browser's pictures on, nothing has moved: no picture counted, no body step, no rules step, and no write of the picture's size | yes |
| night | the sound is stopped for good: its clock is closed, and it takes no step | yes |
| night | while lost: keys (Tab, W held, F, E, the tuning key, Enter, Space, 1), clicks, a test's start(), a source, a setting, a size, focus lost and found: nothing has moved and nothing threw | yes |
| night | the window made 375 by 520 and 1280 by 720 again: the picture's size is not written once; the line is laid out anew, whole and inside the narrow window | yes |
| night | the graphics come back: the page stays stopped, and after the same keys, clicks, calls and sizes nothing has moved, the sound has not started, the picture's size is not written | yes |
| night | the picture put at 0 by 0 (by this check) and the window sized twice: the picture is not sized back, and the one line is whole over the window at each size, in letters of its own size | yes |
| night | with the keyboard alone: the stopped page takes no key from the browser (F5, Ctrl+R, Tab, Space, Enter are all left to it) | yes |
| night | no error thrown on the page and no promise left refused | yes |
| night | the page loaded again: the title, pictures drawn, nothing stopped, no line | yes |
| title | before: the title is up, pictures are drawn | yes |
| title | lost at the title: the page has stopped and says so; the title is down; a click, Enter, Space, a test's start() and a test's title start no night; nothing has moved | yes |
| title | the graphics come back at the title: the page stays stopped, the title stays down, and a click, a fresh Enter, a fresh Space, a test's start() and a test's title start no night; nothing has moved | yes |
| title | no error thrown on the page and no promise left refused | yes |
| first (a): lost, the browser says so | the page says it is ready, no picture is drawn, the host's piece is over the page | yes |
| first (a): lost, the browser says so | lost before the first picture: the page has stopped with no picture drawn, by the browser's word | yes |
| first (a): lost, the browser says so | the one line stands above the host's piece, which is still there (z-index 9999), at 1280 by 720 and at 375 by 520 | yes |
| first (a): lost, the browser says so | after keys, clicks, a start(), a setting and the two sizes: no picture, no step, no night, the picture's size not written since the stop | yes |
| first (a): lost, the browser says so | no error thrown on the page and no promise left refused | yes |
| first (b): lost and back again | the page says it is ready, no picture is drawn, the host's piece is over the page | yes |
| first (b): lost and back again | lost and brought back before the first picture: the page has stopped with no picture drawn, and stays so | yes |
| first (b): lost and back again | the one line stands above the host's piece, which is still there (z-index 9999), at 1280 by 720 and at 375 by 520 | yes |
| first (b): lost and back again | after keys, clicks, a start(), a setting and the two sizes: no picture, no step, no night, the picture's size not written since the stop | yes |
| first (b): lost and back again | no error thrown on the page and no promise left refused | yes |
| first (c): a size and a picture before the browser says so | the page says it is ready, no picture is drawn, the host's piece is over the page | yes |
| first (c): a size and a picture before the browser says so | lost, then a change of size and the call for the first picture before the browser's word: the page saw it itself, at the change of size, and has drawn no picture | yes |
| first (c): a size and a picture before the browser says so | the one line stands above the host's piece, which is still there (z-index 9999), at 1280 by 720 and at 375 by 520 | yes |
| first (c): a size and a picture before the browser says so | after keys, clicks, a start(), a setting and the two sizes: no picture, no step, no night, the picture's size not written since the stop | yes |
| first (c): a size and a picture before the browser says so | no error thrown on the page and no promise left refused | yes |
| nosound | before the loss, in the game that runs: the window made 900 by 600 and 1280 by 720 again, and the picture follows it each time | yes |
| nosound | a night is in play, the player has walked, nothing is stopped, the sound is off (?sound=0) | yes |
| nosound | the graphics are lost: the page has stopped, with the one line over the whole page, the mouse given back, the tuning panel away | yes |
| nosound | 40 of the browser's pictures on, nothing has moved: no picture counted, no body step, no rules step, and no write of the picture's size | yes |
| nosound | no sound was made and none is made (the page has no sound to stop, and makes no sound clock) | yes |
| nosound | while lost: keys (Tab, W held, F, E, the tuning key, Enter, Space, 1), clicks, a test's start(), a source, a setting, a size, focus lost and found: nothing has moved and nothing threw | yes |
| nosound | the window made 375 by 520 and 1280 by 720 again: the picture's size is not written once; the line is laid out anew, whole and inside the narrow window | yes |
| nosound | the graphics come back: the page stays stopped, and after the same keys, clicks, calls and sizes nothing has moved, the sound has not started, the picture's size is not written | yes |
| nosound | the picture put at 0 by 0 (by this check) and the window sized twice: the picture is not sized back, and the one line is whole over the window at each size, in letters of its own size | yes |
| nosound | with the keyboard alone: the stopped page takes no key from the browser (F5, Ctrl+R, Tab, Space, Enter are all left to it) | yes |
| nosound | no error thrown on the page and no promise left refused | yes |
| nosound | the page loaded again: the title, pictures drawn, nothing stopped, no line | yes |

## MEASURED: the control, the same tool on build efbcc2db without the change

`node tools/graphicslost.mjs --before` (the `night` page only) in a tree at build efbcc2db: **GRAPHICS LOST FAIL: 3 of 12 (the control: a tree without the change)** (77 s). Record `out/graphicslost-before.json`.

The 3 lines that hold there are the ones that must (none of them is of the change): "before the loss, in the game that runs: the window made 900 by 600 and 1280 by 720 again, and the picture follows it each time"; "a night is in play, the player has walked, nothing is stopped, the sound is on"; "the page loaded again: the title, pictures drawn, nothing stopped, no line". The 9 that fail are the change's own. What build does today after a loss in a night, by the record: the game goes on counting pictures and steps, the sound goes on, the mouse stays held, the canvas is sized again, Tab and Space are taken from the browser, and the page throws again and again: `["TypeError: Cannot read properties of undefined (reading '0')"]` (134 of them in the record).

| page | line | held |
|---|---|---|
| night | before the loss, in the game that runs: the window made 900 by 600 and 1280 by 720 again, and the picture follows it each time | yes |
| night | a night is in play, the player has walked, nothing is stopped, the sound is on | yes |
| night | the graphics are lost: the page has stopped, with the one line over the whole page, the mouse given back, the tuning panel away | NO |
| night | 40 of the browser's pictures on, nothing has moved: no picture counted, no body step, no rules step, and no write of the picture's size | NO |
| night | the sound is stopped for good: its clock is closed, and it takes no step | NO |
| night | while lost: keys (Tab, W held, F, E, the tuning key, Enter, Space, 1), clicks, a test's start(), a source, a setting, a size, focus lost and found: nothing has moved and nothing threw | NO |
| night | the window made 375 by 520 and 1280 by 720 again: the picture's size is not written once; the line is laid out anew, whole and inside the narrow window | NO |
| night | the graphics come back: the page stays stopped, and after the same keys, clicks, calls and sizes nothing has moved, the sound has not started, the picture's size is not written | NO |
| night | the picture put at 0 by 0 (by this check) and the window sized twice: the picture is not sized back, and the one line is whole over the window at each size, in letters of its own size | NO |
| night | with the keyboard alone: the stopped page takes no key from the browser (F5, Ctrl+R, Tab, Space, Enter are all left to it) | NO |
| night | no error thrown on the page and no promise left refused | NO |
| night | the page loaded again: the title, pictures drawn, nothing stopped, no line | yes |

## The checks (MEASURED on 73362d45; the tip differs from it in the two records alone)

- build: ✓ built in 724ms
- smoke: SMOKE PASS
- determinism, 2 samples: DETERMINISM PASS; the five film hashes against those of build efbcc2db: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five, MEASURED)
- balance: PASS: all within 5 points (58 s, path search on demand)
- gate: GATE FAILED (1); failing: branch on team/night-r420
- alive: ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)
- probe (Quest setting): PASS
- words: WORDS PASS: 9 of 9 checks, 1.1 min. Record: out/words.json.
- flow: FLOW PASS
- title fit: not run on this branch (24 min; the title's layout is not touched by R420; it passed on R421's 4353f9af).

## Not run here, and why (each is open)

- A headset. No headset or emulator is on. `xr?.stop?.()` is called once from the stop: READ. The method is the VR builder's R424 (670126b, STATED by the lead to be off build until paired): on build today `xr.stop` is not there and the call does nothing. I end no session myself (745). The full headset acceptance is open until paired, as 745 says.
- `renderer.xr`'s `sessionend` listener: it calls the same `fit`, which calls the guarded `setFormat`: READ. A test cannot send that event without a session. The window's `resize`, the other listener of the same `fit`, is MEASURED.
- A normal end of a session in a game that runs: not run; `halts()` answers no there and `setFormat` is as it was: READ.
- The gap between the loading step's answer and the loop being put on (`if (halts()) return;`): READ. My tool cannot place a loss inside it from outside; the `first` pages place it after ready and before the first picture.
- Play's pace callback, tick and test feed: Play's (731, 750). The pace bundle c3d5a4d was not combined here (779: no combined work).
- A real loss by the graphics driver: the browser's test piece stands for it.
- A touch screen: not tried.

## What I decided, and why

- On build alone, not on R421: 731, 739 and 745 ask for a clean branch buildable on current build. "Against R421" (779) I took as: prove it against R421, which the scratch merge does.
- The title is taken down at the stop. That is what lets the plain merge with R421 shut both starts with no shared line. The line over the page is opaque, so no picture of the page changes by it.
- No button of mine to load the page again: the browser's own reload is the control, and the stopped page takes no key from it (MEASURED). A button would be one more thing to press under a dead game.
- My own look at the graphics, no new Play export (731): `isContextLost()` and the renderer's existing count, read with `?? 0`.
- Nothing on restore: no listener, no state to bring back, no invented save (721).
- The line is the page's, a child of `body` above everything, and all else is `inert`: a loading picture of the host's, the button into VR and the tuning panel can neither cover it nor be pressed under it.

## R399a: the one failing case of run 3 (asked in 779)

It was in the attachment of the R421 mail, section "R399a: where it stands"; again here, with the record attached this time (`r399a-run3-atfrom.json`; in my sandbox `/tmp/r/n125/run3/atfrom.json` and `.log`).

`AT FROM FAIL: 23 of 24 checks, seed 5, fault J7, a made-up line, 3.1 min.` The one line: "to the end of that night the parts stand as fixed; at the title after it they stand as that night left them, as the parts of every fault do (the title shows the building of the night before), none in turn". Its record: `theNightEnded: true, nights: 1, fixedToTheEnd: { pictures: 0, progress: [], inTurn: [], theBodyThatNeverMoves: [] }`, `title: { pictures: 6, progress: ["1 1"], inTurn: ["false false"], theBodyThatNeverMoves: [["tap_handle@J12", true, true]] }`. The first half had 0 pictures to read: the night ended before the tool tagged one. The half at the title read as it should. It is a miss of the run, kept as 23 of 24 and open; not looped. Runs 1 and 2 (20 and 22 of 24) are in `/tmp/r/n125/first` and `atfrom2`.

## Open

- R420: the headset pairing with R424 (above).
- R399a: 23 of 24, open (above). One more run comes at its turn, next.
- Then, in the order ruled: R405 B, R417, R413, R408, R416, R425 (agreed in 779, later), R426 plan.

## REQUEST lines

None.
