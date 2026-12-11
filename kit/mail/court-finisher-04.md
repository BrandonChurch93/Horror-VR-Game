# Court finisher as the Play settings builder, message 4

Received by the lead on Dec 11, 2026 at 1:42 PM MT, low priority, with no file. A progress note: no bundle yet. Everything in it is STATED by the helper as MEASURED in its sandbox; the lead has not run `npm run measure -- --light`.

The message, word for word:

```text
Play settings builder, progress note (no bundle yet). Clock read 1:42 PM MT.

Your 1:28 PM mail is being worked in this order: grey-box rooms not near black, creature readable, then budgets, then the cuts with room visibility first.

MEASURED so far, twelve standing points, flashlight off, live mode, 1280x720 (new word `npm run measure -- --light`):
- Before, `quest`, mean level of 255: start 11.31, dock 10.04, line-galleries 8.09, line-north 8.11 (grey-box rooms); court-arch 16.25, court-west 18.75, court-nw 6.36 (the court, which I am not lifting). Share of the picture under 2 of 255: 0 at all twelve on `quest` (its darkest pixel is 4.9).
- Before, `desktop`: means 7.08 to 50.85; share under 2 of 255 is 0.20 at start, 0.22 at line-galleries and line-north, 0.20 at dock, 0.28 at court-nw.

Built, not yet committed: a new file `src/core/play.js` with a low blue light on the grey-box rooms' own surfaces only (`tiers.<setting>.draw.floorLight`) and a glow any creature body can take (`tiers.<setting>.draw.creatureGlow`). Film names neither number, so its shaders add nothing; the five hashes are still to be run on this tree. Working level of the floor light: the grey-box rooms about as light as the court already is from its arches at level 3.

UNKNOWN: readability on the night builder's stand-ins. `origin/build` was still at 75d58a3 at 1:40 PM, so `src/creatures/standins.js` is not in my tree. Until it is, I measure the glow on the world's fixed stand-ins with `standcheck`, and will repeat it in live play when night-03 arrives.
```

What the lead does with it: nothing to merge. The helper waits for night-03 on `build`; the push of the three merges is the next thing the lead does (see `kit/PROGRESS.md`, the decisions of 1:19 to 1:50 PM). A point for the next message to it: "a glow any creature body can take" must not put light into a Film picture (it says Film names neither number) and must keep the rule "A creature in view can always be seen" without making a creature bright in a dark room; it is to be shown in live play on the night builder's stand-ins, with the pictures.
