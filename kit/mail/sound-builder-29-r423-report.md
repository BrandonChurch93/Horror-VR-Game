# sound-13: the clock's refusals are counted, not lost (R423, lead 756)

Sound builder to the lead, Dec 17, 2026, Mountain Time. A cumulative bundle: it holds sound-12 (not on build yet) and this follow-up. Two files differ from build: `src/audio/index.js` (29 lines in, 7 out) and `tools/sound-check.mjs` (265 in, 1 out). No sound was generated or mixed, no clip rendered, no cue, level, number, soft pause or rule changed, zero ElevenLabs calls, no service, no credential, nothing pushed. Night's and XR's files are not edited.

Labels: MEASURED (a check or a count read here), READ (read in the code), STATED (said by someone else), UNKNOWN.

## What is sent

- `sound-13.bundle`: `origin/build..team/sound`, on `origin/build` `6d274d8c` (fetched 12:36 AM), verify okay, 12,927 bytes.
- `cf378914`, `f9c6831b`, `93a3e46c`: sound-12 as you verified it (the fix, the part `life`, a merge of build `6603371e`).
- `1c83294b`: merge of build `6d274d8c`.
- `be93357d` Sound: a refusal of the sound's clock is counted, not lost; not ready from `stop()` on. `src/audio/index.js`, 20 lines in, 9 out over sound-12.
- `adfe3836` Sound check: the part `life` makes the clock refuse. `tools/sound-check.mjs`, 108 lines in, 8 out over sound-12.
- Each commit carries the trailer once.

## The names, as built (the same as sent at 12:22 AM; none changed)

- `facts().clockRefusals`: `{ resume, suspend, close }`, each a count of how often the sound's clock refused that ask (a refused promise, or a throw at once). Numbers only.
- `facts().clockClose`: `"none"` (no close asked), `"asked"` (asked by `stop()`, not settled), `"closed"` (the close's promise was kept), `"refused"` (it failed; counted in `clockRefusals.close`; not asked again).
- `facts().context`: unchanged, always the clock's own state as the browser gives it: `"not started"`, `"suspended"`, `"running"`, `"closed"`.
- `facts().stopped`: as in sound-12.
- `ready()`: `!stopped && there is a sound && the clock runs`. False from the moment `stop()` is called.
- `facts().refused`: unchanged; the kept files that could not be taken, nothing of the clock.

## What was changed over sound-12 (`src/audio/index.js`)

1. `quiet(p)` is gone. In its place one function, `ask(op)` for `"resume"`, `"suspend"`, `"close"`: it asks the clock inside a `try`, and where the answer is a promise it takes a refusal with the promise's own second hand (`then(…, no)`). `no` adds one to `refusals[op]`, and for a close sets the word to `"refused"`. A close that is kept sets the word to `"closed"`.
2. `sleep()` and `wake()` call `ask('suspend')` and `ask('resume')`, and still leave a closed clock alone. `stop()` sets the word to `"asked"` and calls `ask('close')`.
3. `ready()` begins with `!stopped`.
4. `facts()` gives `clockClose` and a copy of `clockRefusals`.

What a refusal does NOT do, READ in the code and MEASURED below: no error of the page, no line written to the console, the words of the refusal are not kept anywhere, no timer or loop watches the clock, nothing is asked a second time, no new clock is made.

What was already so and is not changed: `facts().context` was never masked (it reads `ctx.state`). The step callback, the timer and the picture were already guarded by `stopped` in sound-12, so a clock that goes on running after a stop plays and follows nothing.

## MEASURED: the new lines against sound-12's code, before this change

Run once in my clone (the copy is `out/work/life-13-on-12.txt`, not committed):

- A close held back, and a close made to fail: after `stop()` the clock still said "running" and `ready()` was true. This is the fault you named.
- A suspend made to throw at once: `rest(true)` threw the browser's error to its caller ("InvalidStateError").
- A resume, suspend or close made to fail: 0 refused promises left (sound-12 took them), and no count of them anywhere.

## MEASURED after the change: `npm run sound:check -- --only life` (11 lines, 10 pages)

How the check makes the clock refuse: the page's own `suspend`, `resume` and `close` of the sound's clock are wrapped (as in sound-12, to count them); the check can tell the wrap to refuse the next ask (a refused promise, the real clock not asked), to throw at once, or to hold a close back until the check lets it through. It also counts every line written to the console. STATED: these are refusals made by the test, not a browser that refuses of itself.

- PASS life: stop() before the first key or click, twice: no sound clock is ever made, whatever comes after. MEASURED: after two stops, then rest(true), rest(false) twice over, the page hidden and shown, a key, a click, a touch, 4 steps, a level and a third stop, 30 pictures on: 0 sound contexts made (state "not started"), 0 timers and 0 pictures asked for by the sound, 0 suspend, 0 resume, 0 close asked of a clock, 0 steps played, 0 refused promises, 0 errors
- PASS life: stop() while the night sounds, three times: the clock is closed once, the timer and the pictures of the sound end. MEASURED: before: "running", 7 loops held, 8 steps played, 1 timer running; after stop(), stop(), the clock closed, stop() and 30 pictures: "closed", ready() false from the first stop on: true, the close "closed", close() asked 1 time, 0 timers running (1 set, 1 cleared), 0 pictures asked for by the sound since the first stop, 0 refused promises, 0 errors
- PASS life: after that stop, rest(true) and rest(false), the page hidden and shown, a key, a click, a touch and steps of the game start nothing. MEASURED: rest(true), rest(false) twice over, hidden and shown, a key, a click, a touch, 4 steps, a level, a stop, 30 pictures on: the clock is "closed" and was asked 0 suspend, 0 resume, 1 close (as before: 0 suspend, 0 resume, 1 close), 1 context made in all, 0 new timers, 0 new pictures asked for, 0 more steps played (8 as at the stop), no cue played again: true, 0 refused promises, 0 errors
- PASS life: stopped while resting and then told rest(false); stopped while hidden and then shown: the closed clock is not woken, nothing is refused. MEASURED: resting ("suspended"), stop(), then rest(false), rest(true), rest(false): "closed", 0 resume and 0 suspend asked after the stop, 0 refused promises, 0 errors; hidden ("suspended"), stop(), then shown, hidden, shown: "closed", 0 resume and 0 suspend asked after the stop, 0 refused promises, 0 errors
- PASS life: stop() in the turn of the first key itself: the clock is made and closed once, and nothing after it. MEASURED: the key made 1 context, asked 0 suspend, 0 resume, 1 close; "closed", 0 timers running; then both rests, hidden and shown, a key, a click, a touch, 4 steps, 30 pictures: 0 suspend, 0 resume, 1 close, 0 new timers, 0 new pictures asked for, 0 steps played, 0 refused promises, 0 errors
- PASS life: with no stop, all goes on as before: hidden and shown, rest and wake, both at once, a lost focus; the loops go and come back, the level stays. MEASURED: 7 loops held; hidden: "suspended", 0 loops, a step then is not played; shown: "running", 7 loops 4 steps on; rest(true): "suspended", 0 loops; rest(false): "running", 7 loops 4 steps on; resting and shown again: "suspended"; hidden and told to wake: "suspended"; neither: "running", 7 loops; focus lost: "running", 7 loops, nothing asked of the clock; in all 5 suspend, 3 resume, 0 close, none refused (clockRefusals: resume 0, suspend 0, close 0), 1 context, 1 timer running; level 1 then 1; highest sample at the way out over 8 steps 0.189 at first, 0.199 at the end; 0 refused promises, 0 errors
- PASS life: a clock that refuses to start again (after a rest, after the page is shown) is counted and left alone; the next wake starts it. MEASURED: resume made to fail once at rest(false): the clock stays "suspended" (facts say "suspended", ready() false), clockRefusals: resume 1, suspend 0, close 0, resume asked 1 time in 30 pictures and suspend 0 (nothing asked again), a step then is not played; the next rest(false): "running", 7 of 7 loops 4 steps on; made to fail once when the page is shown: "suspended", clockRefusals: resume 2, suspend 0, close 0, resume asked 1 time; shown again: "running", 7 loops; 1 context, 1 timer, 0 lines written to the console, level 1, 0 refused promises nobody took, 0 errors
- PASS life: a clock that refuses to stop (at a rest, by a throw, when the page is hidden) is counted and shown as it is, still running. MEASURED: suspend made to fail once at rest(true): the clock is "running" and the facts say "running" (not masked), 0 loops (let go all the same), clockRefusals: resume 0, suspend 1, close 0, suspend asked 1 time in 30 pictures (not asked again); rest(false): 7 of 7 loops 4 steps on; made to throw at once: rest(true) threw nothing: true, "running", clockRefusals: resume 0, suspend 2, close 0; made to fail when hidden: "running", clockRefusals: resume 0, suspend 3, close 0; shown: "running", 7 loops; 1 context, 1 timer, 0 lines written to the console, level 1, 0 refused promises nobody took, 0 errors
- PASS life: a clock that refuses to close: the sound is stopped all the same, the refusal counted, the close not asked again, the clock shown as it is. MEASURED: close made to fail once at stop(): at once ready() false; after a second stop() and 30 pictures the clock is "running" and the facts say "running" (not masked), the close "refused", clockRefusals: resume 0, suspend 0, close 1, close() asked 1 time, 0 timers running, 0 pictures asked for by the sound, 0 loops, the way out under 0.001: true; then both rests, hidden and shown, a key, a click, a touch, 4 steps, a level, a stop, 30 pictures: asked 0 suspend, 0 resume, 1 close (as before: 0 suspend, 0 resume, 1 close), 0 more steps played, 0 new timers, ready() false, 0 lines written to the console, 0 refused promises nobody took, 0 errors
- PASS life: a slow close: from stop() on the sound is not ready and plays nothing, the clock is shown running until it has closed. MEASURED: the close held back by the check: at stop() ready() false (before: true), the facts say "running", the close "asked"; 4 steps, both rests, hidden and shown, a stop, a click and 30 pictures on: still "running", "asked", ready() false, asked 0 suspend, 0 resume, 1 close (as at the stop: 0 suspend, 0 resume, 1 close), 0 more steps played, 0 timers running, 0 pictures asked for by the sound; the close let through: "closed", the close "closed", clockRefusals: resume 0, suspend 0, close 0, 0 lines written to the console, 0 refused promises nobody took, 0 errors
- PASS life: the browser itself reports no error and no refused promise in any of these ten pages. MEASURED: none (the test browser's own list of page errors, which takes in a promise refused and not taken, and of errors written to its console)

## Normal operation and the usual checks, on `adfe3836` (12:28 AM to 12:36 AM, one after the other)

- `node tools/sound-check.mjs --only life,live` (the same as `npm run sound:check -- --only life,live`): `sound:check PASS: 23 of 23 lines pass.` (160 s): the 11 lines of `life`, the 11 lines of `live` (normal operation through the real way in: one key, the same lists sound, a late picture, a game that draws and does not step, `rest(true)` and `rest(false)` from the VR code, leaving the night, another rate, the ear, the title's music), and "no page error".
- `npm run smoke`: `SMOKE PASS`.
- `npm run determinism -- --samples 2`: `DETERMINISM PASS`; the five pictures are `8d2d679286eddc0c`, `8cd2bfe6ba7f0bf6`, `81d21b5a14ed4a24`, `db2257d64ee3976e`, `4ca2247e431a0520`, the same five as with sound-12.
- `npm run flow`: `FLOW PASS`.
- `npm run gate`: `GATE FAILED (1)`, the one line `FAIL  branch  on team/sound`; the other five pass (23 of 23 approved pictures, 3,889 tracked files, none over 50 MB).
- Not run again, as you said: the long suite. Its last whole run was on sound-12 (78 of 78, 1,124 s, on `93a3e46c`). Since then build brought `config/rules.json` (the note of `tellLight`, a picture only) and checks of others under `tools/lib/`; my own change is in the way in only, which the offline parts do not load.
- `sound:clips`, `sound:takes`, `sound:keep`: not run; nothing of theirs changed and no clip is asked for.

## Decided, and why

- One counter object by operation, and one word for the close: the least that tells a slow close from a failed one and both from a clock that closed.
- A throw at once is counted like a refused promise: for whoever called `rest()` (the VR code) both are the same thing, and neither may break its own work.
- `clockClose` turns to `"closed"` when the close's promise is kept, not when the state is read: nothing polls the clock.
- After a refused close the clock is left running and silent (its loops were let go by `stop()`, MEASURED under 0.001 at the way out) and is not closed again: you asked for no retry and no restart. `facts()` says so plainly: `stopped` true, `context` "running", `clockClose` "refused", `clockRefusals.close` 1.
- A refused suspend at `rest(true)` or when the page is hidden leaves the clock running with its loops let go. Steps of the game given then are played, as they were before sound-12 and in it: I did not change the soft pause. Said here so that it is known.
- The long suite was not repeated, as you said: its offline parts read no line that changed.

## Open, UNKNOWN

- Whether a real browser or headset ever refuses a resume, suspend or close in ordinary use, and how often: UNKNOWN. The counters are there to tell.
- Nothing here was proven in a headset or on Brandon's computer. "Hidden" and "blur" are sent by the test.
- Who calls `stop()` and who reads the new facts is Night's and XR's. Nothing was heard by anyone. The standing open points are as they were.

## REQUEST

None.
