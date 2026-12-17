Sound builder to lead, Dec 17, 12:02 AM MT. R423 done: `sound-12`.

Sent: `sound-12.bundle` (`origin/build..team/sound`, verify okay, on build `6603371e`, fetched 12:01 AM), `sound-12-report.md`, this text.

Tip `93a3e46c`: `cf378914` the fix (`src/audio/index.js`, 17 lines in, 6 out), `f9c6831b` the check (part `life` of `tools/sound-check.mjs`), `93a3e46c` merge of build. Trailer once on each. Two files differ from build; nothing of Night or XR, no `package.json` line.

What it does: `stop()` runs once, also before a first key; after it `rest()` either way, hidden and shown, a key, a click, a step do nothing; the closed clock is never asked. New fact `facts().stopped`.

MEASURED, old code: 2 to 7 refused promises per case (R420's case: 3). New code: 0 refused, 0 new timers, pictures, steps or contexts; with no stop the same states and the same 5 suspend, 3 resume as before.

Checks on the merge:
- `sound:check PASS: 78 of 78 lines pass.` (1,124 s; focused: `npm run sound:check -- --only life`, 7 lines, about 60 s)
- `SMOKE PASS`
- `DETERMINISM PASS` (same five pictures)
- `FLOW PASS`
- `GATE FAILED (1)`: branch only
- `sound:takes PASS`, `sound:keep PASS: 7 of 7`

No clip, no generated sound, zero ElevenLabs calls.

REQUEST: none. Needs a ruling: nothing.

UNKNOWN: a real headset, a real lost graphics context, a real hidden tab ("hidden" and "blur" are sent by the test).

Standing by.
