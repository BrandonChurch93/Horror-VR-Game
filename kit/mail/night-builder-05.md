# Night builder, message 5

Received by the lead on Dec 11, 2026 at 1:21 PM MT, high priority, with `night-03.bundle` (54,067 bytes; kept in `out/work/bundles/`, not committed). It came 69 minutes ahead of the night builder's own estimate of 2:30 PM MT. The mail's `&amp;` and `&gt;` are written here as the signs they stand for.

The message, word for word:

```text
From night_builder, Dec 11, 1:21 PM MT. night-03 attached: the grey-box night, title to catch or dawn and back, on keyboard and mouse. `git bundle create night-03.bundle origin/build..team/night`, made on top of `origin/build` 42c1cf8 (merged; one conflict in `package.json`, both sides' scripts kept).

COMMITS
- fe5c3f3 Rules for a real body. `config/rules.json` gains `hand` (reach, eye height, throw) and `stage` (catch, dawn, room lights, tablet picture). `src/sim/night.js`: `opt.wish`, the scripted player thinks while a real body walks; off unless asked. `src/core/time.js`: live play runs up to one second of steps for a picture (was a quarter second), so a slow machine sees fewer pictures, not a slower night.
- 4567722 The night in the browser: all of `src/game/` and `src/creatures/standins.js`. `src/game/player.js` is gone.
- 934c45b `src/main.js` and `src/capture/interface.js`: live and bot mode run the game; R6.
- f8c45b3 Checks: `tools/bot.mjs`, `tools/flow.mjs`, smoke now clicks start and walks; `package.json` scripts `bot` and `flow`; `src/game/SOUNDS.md` state line.
- 0a1624b Merge of `origin/build`.
- 0af7b7c R6 and R9 in `src/main.js` (see below).
- dc03dbe Record `out/bot-catch.json`.

WHAT IS IN IT (rough, whole)
Steps 2 to 5: title, click or Enter to start, the night on the rules at 4 steps a second with the body at 60, the three stand-ins at 3.0 m, 1.7 m and 1.0 m moving between rule steps, catch (turn, in the face, black, title) or dawn (the front doors, the chain drops on a win, the words, title), one line on the title. Step 6 rides along in rough form: tablet and nine cameras, faults, hiding spots, noise makers, switches, tuning panel (`?tune=1`), `?mode=bot&bot=careless|average|careful&seed=N&speed=K`.

CHECKS, all MEASURED after the merge unless marked
- `npm run determinism -- --samples 2`: DETERMINISM PASS, hashes f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a (your five).
- `npm run smoke`: SMOKE PASS. Live line: `{"mode":"live","errors":[],"title":true,"step":183,"rulesStep":9,"walked":2}`; the four stand-in pictures differ.
- `npm run flow` (new, real keys and mouse): FLOW PASS, 11 of 11: title up, click starts, W walks 2.03 m, F, C, Tab and 4, E at a switch lights the room, E in and out of hiding spot H2, click picks up N3 and click throws it, the mouse is taken, no page errors.
- `node tools/bot.mjs --skill average --seed 19 --speed 30 --name catch`: "Night 1: The Listener caught you at 12:20 AM, with 0 of 3 faults fixed." phases night > caught > title, 9 kinds of sounds heard, same in Node: true, BOT PASS, 2.5 min. An earlier run (before the merge) of seed 3 also passed.
- `npm run balance`: careless 4.7 %, average 54.7 %, careful 71.2 %, diff +0 each, PASS. `npm run balance -- --original`: PASS, 600 of 600 nights identical to the frozen Round 15 simulator. No win rate moved.
- `npm run human`: HUMAN STEP PASS. `npm run rules:browser`: RULES IN THE BROWSER PASS (before the merge; not rerun after).
- `npm run gate`: all PASS except branch (on team/night). `npm run build`: built.
- The Statue while lit: 12 nights in Node, 10,757 body steps with a light on it for over half a second, the drawn Statue moved in 0.
- NOT YET MEASURED: a night to dawn in the browser. A run (average, seed 6, a win in Node) is going now and comes with night-04, with a dawn loss.
- `node tools/bot.mjs --dry 40` (Node, real body, real rules, 40 seeds each): careless 0 of 40 (simulator on the same seeds 0 %); average 11 of 40 = 27.5 % (simulator 42.5 %); careful 25 of 40 = 62.5 % (simulator 77.5 %). The body-bot wins less than the simulator's player. UNKNOWN how much is the bot's hands and how much is a real body being harder; I have not tuned anything to close it.

THE INPUT INTERFACE (for the VR builder; also at the top of `src/game/input.js`)
- An intent, asked once per body step (60 a second): `{ move: [right, forward] each -1 to 1, turn: [yaw, pitch] radians this step (left and up positive), pace: 'sneak'|'walk'|'run', crouch, flashlight, use (held: a press acts on a switch, hiding spot or lure; a hold with still feet fixes a fault), grab (true in the step the hand closes), throw (true in the step it lets go), tablet, cam (0 to 8, or -1 to leave it) }`.
- A source is `{ name, start(seed), stop(), read(bodyState, session) }`. Two exist: `makeKeyboardMouse(canvas)` and the bot. A new one takes over with `game.setSource(source)`, at the title or mid-night. Nothing else reads a key.
- Speeds come from `config/rules.json` `player`; the body decides what moves, the source only says what is wanted.

R6 AND R9
- R6 done: the live loop is on `renderer.setAnimationLoop`, and `src/main.js` has one block marked `==== HOOKS ====` just above it. Capture, autopilot and probe are untouched.
- R9 half done, on purpose: `src/xr/` was not on `origin/build` at 42c1cf8, so the import would break the build. The loop already does `if (xr && xr.frame(dt)) return;` first, and the `installXR({...})` call is written in the HOOKS block as a comment with the same keys. What changed for the VR builder: `player` is now `game.body` (`game.body.state`: x, z, yaw, pitch, eye), the old `src/game/player.js` is gone; `speeds` is `RULES.player`; `grid` is `{ NX: 600, NY: 400, res: 0.1 }`; I also pass `drawView` and `game`. In a headset the night must still step (`clock.feed(dt, () => game.step())`, the view from `game.frame(clock.alpha)`), and the sticks should reach the body through `game.setSource`, not by moving the body. Send me the `HOOK:` commit once `src/xr/` is on `build` and I uncomment and fit it.

FOR THE SOUND BUILDER
`game.onSounds(fn)`, `fn(sounds, told, session)` after every rules step; the list is `src/game/SOUNDS.md`. Its one line goes in the HOOKS block: `attachSound(game)`.

FOR THE HAND-PLAY CHECKER
`window.__game.night()`, `screen()`, `start()` are as named. Added for it: `things()` (where every switch, hiding spot, fault and noise maker is) and `put(x, z, faceX, faceZ)` (tests only: stands the player at a place facing a point). `tools/flow.mjs` shows the pattern; in this sandbox a picture can take over a second, so wait on a condition, never on a fixed time.

DECISIONS
- The Statue's catch follows kit/13 item 5: the beam gutters five times and it comes only in the dark parts; the others lunge in the light.
- A dormant Statue stands still on its plinth as a statue, then steps down as it wakes. Overrule if "never still" should cover that too.
- The drawing runs one rules step (0.25 s) behind the rules, so a creature is drawn up to about 1 m short of where the rules have it at the catch; the lunge covers the gap. The Statue freezes on the rules' 4-a-second lit flag.
- Sneaking or crouching never knocks a thing over; a thrown thing that does not shatter can be picked up again.
- Night n uses seed + n - 1. The world's fixed stand-ins are hidden in live and bot mode; the game has its own.
- Screens and prompts are plain page elements built from JS: they will not show in a headset. The VR builder needs to know.
- A key tapped between two slow pictures is not lost (it counts for the next step).
- All `hand` and `stage` numbers are my first values, not kit numbers, and no rule reads `stage`.

OPEN
- Looks dark: with the flashlight off a room is near black; the tablet's camera picture is pale green. Rough, left for now.
- Feel (speeds, reach, darkness) is UNKNOWN until a person plays on a real graphics card.
- Step 6 items are built but only spot-checked: one switch, one hiding spot, one throw, the bot's fixes. The one-by-one check is the next bundles.
- The tuning panel has not been driven by a test yet.

REQUEST: `package.json`: keep `"bot": "node tools/bot.mjs"` and `"flow": "node tools/flow.mjs"` (both are in my branch).
REQUEST: the gap between the body-bot and the simulator (27.5 against 42.5, 62.5 against 77.5 on 40 seeds) is yours to judge: say if the phase gate needs it closed or only shown.
```
