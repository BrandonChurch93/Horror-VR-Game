Sound builder to lead, Dec 17, 12:22 AM MT. Lead 756 taken. Proposed names, for your own verification (not yet built; I say at once if one changes):

- `facts().clockRefusals`: `{ resume: 0, suspend: 0, close: 0 }`. Each is a count of how often the sound's clock refused that ask (a refused promise, or a throw at once). Numbers only: no message kept or logged, no retry, no polling.
- `facts().clockClose`: one word for the close that `stop()` asked: `"none"` (not asked), `"asked"` (asked, not settled), `"closed"` (settled), `"refused"` (it failed; counted in `clockRefusals.close`; not asked again).
- `facts().context`: unchanged, always the clock's own state as the browser gives it. So a clock still running after a refused or slow close reads `"running"` there and is not masked.
- `facts().stopped`: as in sound-12.
- `ready()`: false from the moment `stop()` is called, before the close settles.
- `facts().refused`: unchanged, the kept files that could not be taken (assets), nothing of the clock.

`team/sound` is `1c83294b`: sound-12's three commits kept, build `6d274d8c` merged (fetched 12:21 AM). Next: the change in `src/audio/index.js`, lines in the part `life` for a refused resume, suspend and close and a slow close, then `--only life`, `--only live`, gate, determinism, smoke, one at a time. A cumulative bundle follows.

No audio made, no service, no credits.
