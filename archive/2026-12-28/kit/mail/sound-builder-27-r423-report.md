# sound-12: the sound stops once and for good (R423)

Sound builder to the lead, Dec 16–17, 2026, Mountain Time. One isolated fix in `src/audio/index.js` and its check. No sound was generated or mixed, no clip rendered, no level, cue or number changed, zero ElevenLabs calls, no credential touched, nothing pushed. Night's and XR's files are not edited.

Labels: MEASURED (a check or a count read here), READ (read in the code), STATED (said by someone else), UNKNOWN.

## What is sent

- `sound-12.bundle`: `origin/build..team/sound`, on `origin/build` `6603371e` (fetched 12:01 AM, Dec 17).
- `cf378914` Sound: `stop()` ends the sound once and for good; `rest()`, a shown page, a key or a step after it do nothing. `src/audio/index.js`, 17 lines in, 6 out.
- `f9c6831b` Sound check: the part `life`. `tools/sound-check.mjs`, 165 lines in, 1 out.
- `93a3e46c` merge of build `6603371e` (it held new checks of others under `tools/lib/`, so everything was rerun in full on the merge).
- Each commit carries the trailer once.

## The fault, as MEASURED on the code before the fix

The new part was run once against the old `src/audio/index.js` (in my clone only; the copy of its output is `out/work/life-old.txt`, not committed). In the test browser (Playwright's Chromium, build 1255, headless):

| What was done | Asked of the closed clock | Refused promises nobody took |
|---|---|---|
| `stop()` three times while the night sounded | `close()` 3 times | 2, "Cannot close a closed AudioContext" |
| then `rest(true)`, `rest(false)` twice over, hidden and shown, a key, a click, a touch, 4 steps, a level, a `stop()` | 2 `suspend()`, 2 `resume()`, 1 more `close()` | 7 in all |
| resting, `stop()`, then `rest(false)`, `rest(true)`, `rest(false)` (the case of the VR builder's note, R420) | 2 `resume()`, 1 `suspend()` | 3, "Cannot resume / suspend a closed AudioContext" |
| hidden, `stop()`, then shown, hidden, shown | none (the listener was already taken off by `stop()`) | 0 |
| `stop()` in the turn of the first key, then the same later calls | 2 `suspend()`, 2 `resume()`, 1 more `close()` | 5 |
| `stop()` before the first key, then the same later calls | none (no clock was ever made) | 0 |

On the old code the two lines with nothing refused (before the first key; no stop at all) fail for one reason only: the fact `stopped` was not there to read. Their counts are the same as after the fix.

So the VR builder's reading was right, and a second `stop()` was a fault of the same kind. No timer, picture or step was started after a stop in the old code either: the fault was the refused promises only.

## What was changed (`src/audio/index.js`)

1. Three small helpers beside the other state: `quiet(p)` takes a promise's refusal; `sleep()` and `wake()` are now the only places that call `suspend()` and `resume()`, they leave a clock alone whose state is "closed", and they take a refusal.
2. `rest(on)`: `if (stopped) return;` as its first line. Before a first key it still only remembers the wish, as before.
3. The listener for the page hidden and shown: `if (stopped || !ctx) return;` (it is also still taken off by `stop()`).
4. `stop()`: `if (stopped) return;` as its first line, so a second call does nothing; the clock is closed only if it is there and not closed already, and the refusal of `close()` is taken. Before the first key or click it takes the listeners off and no clock is ever made (`start()` already began with `if (stopped) return;`).
5. The step callback of `game.onSounds`: `stopped ||` added to its first test, so that a step that comes between `stop()` and the browser saying "closed" is not played.
6. `facts()` has one more fact, `stopped` (true or false), for the check and for anyone who wants to ask.

READ: no level, no cue, no number of `src/audio/numbers.js`, no other file of `src/audio/` is touched. With no stop the same calls are made in the same order: MEASURED below.

One thing that is new for ordinary running and that I say plainly: a `suspend()` or `resume()` that the browser refuses is now taken silently, where before it was an error line of the page. MEASURED here: none was refused in any ordinary case, before or after.

## The check: `npm run sound:check -- --only life` (7 lines, 6 pages, about 60 s)

The page counts every timer set and cleared, every picture asked for (`requestAnimationFrame`), every `suspend()`, `resume()` and `close()` of the sound's clock, every refused promise nobody took (`unhandledrejection`) and every error; the test browser's own list of page errors and console errors is read as well. The waits are pictures of the page, the state of the clock, and a step's quarter second on the sound's own clock, never seconds on the wall. The game is the stand-in of the part `live` (the Statue 6 m off with its music, the player walking, a fault near): the real game, Night's and XR's code are not in the page.

MEASURED after the fix (the full run of 11:36 PM to 12:01 AM; the same lines passed in the focused run at about 11:33 PM):

- PASS life: stop() before the first key or click, twice: no sound clock is ever made, whatever comes after. MEASURED: after two stops, then rest(true), rest(false) twice over, the page hidden and shown, a key, a click, a touch, 4 steps, a level and a third stop, 30 pictures on: 0 sound contexts made (state "not started"), 0 timers and 0 pictures asked for by the sound, 0 suspend, 0 resume, 0 close asked of a clock, 0 steps played, 0 refused promises, 0 errors
- PASS life: stop() while the night sounds, three times: the clock is closed once, the timer and the pictures of the sound end. MEASURED: before: "running", 7 loops held, 8 steps played, 1 timer running; after stop(), stop(), the clock closed, stop() and 30 pictures: "closed", close() asked 1 time, 0 timers running (1 set, 1 cleared), 0 pictures asked for by the sound since the first stop, 0 refused promises, 0 errors
- PASS life: after that stop, rest(true) and rest(false), the page hidden and shown, a key, a click, a touch and steps of the game start nothing. MEASURED: rest(true), rest(false) twice over, hidden and shown, a key, a click, a touch, 4 steps, a level, a stop, 30 pictures on: the clock is "closed" and was asked 0 suspend, 0 resume, 1 close (as before: 0 suspend, 0 resume, 1 close), 1 context made in all, 0 new timers, 0 new pictures asked for, 0 more steps played (8 as at the stop), no cue played again: true, 0 refused promises, 0 errors
- PASS life: stopped while resting and then told rest(false); stopped while hidden and then shown: the closed clock is not woken, nothing is refused. MEASURED: resting ("suspended"), stop(), then rest(false), rest(true), rest(false): "closed", 0 resume and 0 suspend asked after the stop, 0 refused promises, 0 errors; hidden ("suspended"), stop(), then shown, hidden, shown: "closed", 0 resume and 0 suspend asked after the stop, 0 refused promises, 0 errors
- PASS life: stop() in the turn of the first key itself: the clock is made and closed once, and nothing after it. MEASURED: the key made 1 context, asked 0 suspend, 0 resume, 1 close; "closed", 0 timers running; then both rests, hidden and shown, a key, a click, a touch, 4 steps, 30 pictures: 0 suspend, 0 resume, 1 close, 0 new timers, 0 new pictures asked for, 0 steps played, 0 refused promises, 0 errors
- PASS life: with no stop, all goes on as before: hidden and shown, rest and wake, both at once, a lost focus; the loops go and come back, the level stays. MEASURED: 7 loops held; hidden: "suspended", 0 loops, a step then is not played; shown: "running", 7 loops 4 steps on; rest(true): "suspended", 0 loops; rest(false): "running", 7 loops 4 steps on; resting and shown again: "suspended"; hidden and told to wake: "suspended"; neither: "running", 7 loops; focus lost: "running", 7 loops, nothing asked of the clock; in all 5 suspend, 3 resume, 0 close, 1 context, 1 timer running; level 1 then 1; highest sample at the way out over 8 steps 0.196 at first, 0.183 at the end; 0 refused promises, 0 errors
- PASS life: the browser itself reports no error and no refused promise in any of these six pages. MEASURED: none (the test browser's own list of page errors, which takes in a promise refused and not taken, and of errors written to its console)

Ordinary running, old code against new, the same page and the same order of calls, MEASURED: the same states at each point ("suspended" hidden, "running" shown, "suspended" at rest, "running" woken, "suspended" while either holds, "running" when neither does), 7 loops let go and held again each time, a step given while stopped not played, 5 `suspend()` and 3 `resume()` asked in all in both, 1 context, 1 timer, level 1. The highest sample at the way out over 8 steps was 0.193 then 0.184 on the old code and 0.196 then 0.183 on the new: a reading of a moving sound at 8 moments, which differs from run to run, so it shows that sound comes out and not that the level is the same to the last digit. The level itself is the same number (1) and the code that sets it is not touched; the offline lines of `sound:check`, which measure levels sample for sample, pass as before.

## The usual checks, on `93a3e46c` (started 11:36:22 PM Dec 16, ended about 12:01 AM Dec 17)

- `npm run sound:check`: `sound:check PASS: 78 of 78 lines pass. Numbers in out/sound-check.json. Nothing here was heard by anyone.` (1,124 s; the 71 lines of before and the 7 new ones; the old line "live: rest(true) from the VR code … rest(false) brings it back" passes as before).
- `npm run smoke`: `SMOKE PASS`.
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`; the five pictures are `8d2d679286eddc0c`, `8cd2bfe6ba7f0bf6`, `81d21b5a14ed4a24`, `db2257d64ee3976e`, `4ca2247e431a0520`, the same five I was last told. Sound changes no pixel.
- `npm run flow`: `FLOW PASS`.
- `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/sound`; the other five lines pass (23 of 23 approved pictures, 3,878 tracked files, none over 50 MB).
- `npm run sound:takes`: `sound:takes PASS` (no call is made). `npm run sound:keep -- --self`: `sound:keep PASS: 7 of 7 lines pass.`
- `git bundle verify sound-12.bundle`: `is okay` (7,731 bytes). Against `origin/build` the bundle changes two files: `src/audio/index.js` (17 in, 6 out) and `tools/sound-check.mjs` (165 in, 1 out).
- `sound:clips` was not run: no clip is asked for and none is sent.

## Decided, and why

- `rest()` after a stop does not even remember the wish: after `stop()` nothing can use it.
- The refusals are taken in one place (`quiet`), and a closed clock is left alone in one place (`sleep`, `wake`), so that a clock closed by anything else than `stop()` is safe too.
- The stopped step: guarded, because `ctx.state` still says "running" for a moment after `close()` is asked.
- `stopped` in `facts()`: so that the check (and XR or Night, if they wish) can ask and need not guess.
- The check is a part of `sound:check` (`--only life`), not a new script: no line of `package.json` is changed.
- "Hidden" in the check is the page's own word made to say so and the browser's event sent after it; "blur" is the window's event sent. STATED, not a real second tab or a real lost window.

## Open, UNKNOWN

- Nothing here was proven in a headset or on Brandon's computer: a real headset's session end, a real lost graphics context and a real hidden tab are UNKNOWN. The check is the test browser on this machine only.
- Who calls `stop()` is Night's and XR's (R424): READ on build, nothing outside `src/audio/` calls it yet. After their change the three should be run together once; that is theirs and the lead's.
- Nothing was heard by anyone. Standing open points are as they were (the echo-node hold on Brandon's computer and Quest 3; `N.place.shut`; the fast breath; `N.title.on` false; zero ElevenLabs calls).

## REQUEST

None.
