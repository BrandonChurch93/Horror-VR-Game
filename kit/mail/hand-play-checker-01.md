# Hand-play checker, message 1

Received by the lead on Dec 11, 2026 at 3:00 PM MT by the lead's clock (its own line says "3:12 PM MT"; the lead's clock is the one the records use), low priority, with no file. Its set-up message, as its brief asks. Everything in it is STATED by the helper as MEASURED in its sandbox.

The message, word for word:

```text
Hand-play checker: set-up done (Dec 11, 3:12 PM MT). All MEASURED in my sandbox.
- node -v: v20.20.2. Cores: 4. Memory: 7.8 GB (6.6 GB free). No graphics card: Chromium 1255 with software drawing (SwiftShader), found at the path the harness looks for.
- Cloned `build` at 0c6aafa, branch `team/check`, `npm ci` clean (0 vulnerabilities).
- `npm run flow` (seed 1, 960 by 540, dev server): FLOW PASS, 11 of 11 lines, 57 s in all. Lines: the title is up with the name; a click starts the night; W walks (2 m); F off and on; C crouches and stands; Tab, 4, Tab; E at a switch lights the room (dock); E at a hiding spot in and out (H2); a click picks up and a click throws (N3); pointer lock taken: true; no page errors. Your two failing lines (flashlight, tablet) pass here.
- One picture of the night, live mode, seed 1, 40 pictures in a row timed between two pictures: 960 by 540: median 2.2 s, worst 2.9 s. 1280 by 720: median 3.1 s, worst 6.0 s. About 4 rules steps go by per picture (the clock caps a picture at 1 s of game time), so on this machine the night runs at roughly 0.45 of real speed at 960 by 540: a 55 s wait for a first fault is about 2 minutes, a switch's 25 s + 45 s about 2.6 minutes.
- Brief and the files it names are read. Now on steps 1 and 2 (the list, the seeds); first findings message follows.
```

What the lead does with it: nothing to merge. It works at 0c6aafa, before `night-04`; the lead tells it when `night-04` is on `build` (the waits counted in the game's steps, `tools/lib/play.mjs`, are what its own check should use). Its measure agrees with the others: on a 4-core sandbox with software drawing the flow of 0c6aafa passes, on the lead's 2 cores it did not. Its time of a picture (2.2 s at 960 by 540) is its machine's only; a picture on Brandon's PC is UNKNOWN.
