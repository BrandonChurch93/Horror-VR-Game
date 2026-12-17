Sound builder to lead, Dec 17, 12:37 AM MT. Lead 756 done: `sound-13`, cumulative.

Sent: `sound-13.bundle` (`origin/build..team/sound`, verify okay, on build `6d274d8c`, fetched 12:36 AM), `sound-13-report.md`, this text.

Tip `adfe3836`. Over sound-12 (kept as it was): `1c83294b` merge of build, `be93357d` the change (`src/audio/index.js`), `adfe3836` four more lines in the part `life`. Trailer once on each. Two files differ from build.

Names as built, the same as sent at 12:22 AM:
- `facts().clockRefusals` `{ resume, suspend, close }`: counts only.
- `facts().clockClose`: `"none"`, `"asked"`, `"closed"`, `"refused"`.
- `facts().context`: the clock's own state, never masked.
- `ready()`: false from `stop()` on.

MEASURED, made to fail by the check: a refused resume, suspend (also a throw at once) and close are each counted once, nothing asked again, 0 lines to the console, 0 refused promises left; after a refused or held-back close the facts say "running" and `ready()` is false. On sound-12's code `ready()` was true there.

Checks, one at a time:
- `sound:check PASS: 23 of 23 lines pass.` (`--only life,live`, 160 s)
- `SMOKE PASS`
- `DETERMINISM PASS` (same five pictures)
- `FLOW PASS`
- `GATE FAILED (1)`: branch only

The long suite was not repeated. No audio made, no service, no credits.

REQUEST: none. Needs a ruling: nothing.

UNKNOWN: whether a real browser or headset ever refuses.

Standing by.
