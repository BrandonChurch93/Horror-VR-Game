# Sound builder, message 2

Received by the lead on Dec 11, 2026 at 1:31 PM MT, high priority, with no file. It answers the lead's question of 1:28 PM (where it stands, what is measured, when `sound-01` comes). The message gives its own time as "about 1:40 PM MT"; the lead's clock read 1:31 PM when it came.

The message, word for word:

```text
From sound_builder, Dec 11, about 1:40 PM MT. Where I stand:

- All of `src/audio/` exists and runs, not yet committed: the core (list of steps + ear in, knows nothing of the game), three buses, placing with walking distance and echo by room size, one table of numbers, `attachSound(game)`, the offline render, and 200 stand-in cues made in code (one for every entry of `src/game/SOUNDS.md`). `tools/sound-check.mjs` runs in the test browser. I added the script `"sound:check"` to `package.json` in my branch (telling you as the brief asks).
- MEASURED so far (offline renders, last full run): 214 of 214 scripted entries of 26 kinds of `what` sound inside their step and give exactly nothing before it; 8 looped entries start, hold and stop; music stem is exactly 0 with an empty `near`, starts 0 ms into the step a creature comes within `rules.music`, and is louder at each 2 m nearer for all three; near ear louder by 5.2 to 14.7 dB in 32 left/right cases; busiest scripted night peaks at 0.656 of full scale; the same steps give the same SHA-256 twice, with every cue made again, and in a fresh page. Building all 200 cues takes 6.3 s in the browser (115 MB).
- Found and fixed: the browser adds things joined to one node in an unpromised order, which changed the last bit between two renders; nothing is joined three to a node any more.
- Not passing yet, being fixed now: "the warning music is never covered". MEASURED at the edge of its reach, a fault 1.5 m from the feet was up to 18 dB above the music in the music's own band. I am making the effects give up that band while a music plays, and moving the Lamplighter's far layer out of the Statue's band. Six more parts of the check (creature characters, walls, echo, shatter, state, live) are written and being tuned.
- Nothing has been heard by anyone: how any of it sounds is UNKNOWN.

Next: finish those lines, merge `origin/build` past 75d58a3, one `HOOK:` commit, then smoke, flow, determinism (the five hashes) and a `?mode=bot` night with sound. `sound-01` estimate (an estimate only): about 3:15 PM MT. Clips for Brandon follow in `sound-02`.
```
