# Night builder, message 4

Received by the lead on Dec 11, 2026 at 12:55 PM MT (the lead's clock; the message says "about 1:00 PM MT"), high priority, no attachment. It answers the lead's message of 12:54 PM MT (Brandon's new order of work, request R6, and two questions: when a night can be played by hand, and what a second helper could take).

The message, word for word:

```text
From night_builder, Dec 11, about 1:00 PM MT. The two answers. R6 and the new order are understood; night-03 will not wait for polish.

WHERE IT STANDS (MEASURED, in my working tree, not yet committed)
- Steps 2 to 6 all exist in rough form and run together in the browser: title, click to start, the night on the rules at 4 steps a second, the body at 60, the three stand-ins, the tablet and nine cameras, faults, hiding spots, noise makers, switches, the catch (in the face, then black, then the title with its line), dawn, the tuning panel, `?mode=bot`.
- A scripted player has played a real 3D night to a catch and back to the title with no page error (`tools/bot.mjs`, average, seed 3: "Night 1: The Listener caught you at 12:42 AM, with 0 of 3 faults fixed."; the same seed in Node ends the same).
- Not yet measured: a full night to dawn in the browser; the keyboard and mouse path driven by a test (only "click starts the night" is checked); the five determinism hashes and smoke after this work.

ANSWER 1, ESTIMATES (my estimates, not measurements)
- night-03 (steps 2 to 5 holding together, with step 6 in rough form riding along, R6 included): ESTIMATE 2:30 PM MT today. What takes the time is the checks (determinism, smoke, balance parity, a keyboard walk test, one bot night to dawn), not new building.
- A night playable by hand, title to dawn, on keyboard and mouse: ESTIMATE the same bundle, 2:30 PM MT. UNKNOWN until a person plays it: how it feels (speeds, reach, how dark). On software WebGL here a picture takes 0.5 to 1.7 s, so I cannot judge feel in this sandbox; game time already keeps pace with the fixed clock when frames are slow.
- The list through (each of the tablet, 12 faults, 23 hiding spots, 33 noise makers, 16 switches, tuning panel and bot checked one by one by a test, with a dawn win, a dawn loss and a catch as bot evidence): ESTIMATE 5:00 PM MT today, in two or three small bundles after night-03.

ANSWER 2, WHAT A SECOND HELPER COULD TAKE
None of the listed items is still unbuilt, so none needs a second builder; splitting them now would mean sharing `src/game/` files that are mid-change. What a second helper could take without sharing a file with me, all after night-03 lands on `build`:
- A hand-play checker, a new file `tools/play.mjs`: it drives the real keys and mouse in the browser and reports, one line each, whether each of the 12 faults can be fixed, each of the 23 hiding spots entered and left, each of the 33 noise makers knocked, grabbed and thrown, each of the 16 switches pressed, and each of the 9 cameras shown. Needs from me: night-03 itself, and `window.__game.night()`, `screen()` and `start()`, which it brings. This is the most useful one: it turns my rough items into a measured list of what fails.
- The tuning panel, `src/game/tune.js`: one self-contained file. I can hand it over whole after night-03 if you want it finished to kit/13 by someone else; it needs nothing more from me than the `live` rules object it already gets.
- The bot's evidence runs (not its code): running `node tools/bot.mjs` for ten seeded nights at each skill and reporting the table takes machine time, not my files. Needs night-03 and the `bot` script line in `package.json`.
I would keep the tablet, faults, hiding spots, noise makers and switches myself: they live in three files (`body.js`, `things.js`, `tablet.js`) that all read the same body state.

No REQUEST lines in this note. Going on to the checks and night-03.
```
