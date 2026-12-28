# Night builder, message 3

Received by the lead on Dec 11, 2026 at 12:30 PM MT, high priority, with `night-02.bundle` attached (kept in `out/work/bundles/`, not committed). The mail's `&lt;`, `&gt;` and `&amp;` are written here as the signs they stand for. Its messages 1 and 2 (11:22 and 11:58 AM) were not kept word for word.

The message, word for word:

```text
night-02.bundle (Dec 11, 12:30 PM MT): R2 and R3 done, and the sound list. Made with `git bundle create night-02.bundle origin/build..team/night` after merging origin/build at e64d8d6. Nothing else is in it; the game (steps 2 to 6) is in progress and comes as night-03.

COMMITS
- 275a1e9 R3. New file `src/world/views.js` holds `court-sweep`, `court-wide` (exported as `VIEWS`) and `spotTake`, word for word, with the three small helpers they use (`TAU`, `ease`, `yawTo`). `src/film/takes.js` imports them: `TAKES = { ...VIEWS, 'museum-overview' }` (same three takes, same order) and still exports `spotTake`, so `src/main.js` is untouched by this. From here `views.js` is the quality team's; I will not edit it.
- ff13029 R2, in `src/main.js` (and a check in `tools/smoke.mjs`). `creatures=0` leaves every creature stand-in out of the scene. `stand=<kind>@x,z` (several, split by `;`; kinds `statue`, `lamplighter`, `listener`) stands the named stand-in at that map point. `info()` now also lists `standIns` (kind, x, z, room) so a check can read what is in the scene.
- 87ee520 `src/game/SOUNDS.md`: the list of sounds a step gives (item 3 of your mail).
- 0f9807c merge of origin/build.

CHECKS (all MEASURED on my machine, software WebGL, after the merge, at 0f9807c)
- `npm run determinism -- --samples 2`: DETERMINISM PASS. The five hashes are 9a74f213d4523679, 3a69b6c53b2c672c, 126ed07c81beec56, 5355a81d83454d78, 4f237be2e1831e5b, the same as before, in order, reversed and in a fresh page.
- R3 also checked in Node: every frame of every take, and `spotTake`, give the same view object as the old file. MEASURED: true.
- `npm run smoke`: SMOKE PASS. Its new lines (court-sweep frame 10, 480x270, 1 sample): as it was `statue@9.6,35.4 lamplighter@3.5,3.1 listener@24.8,2.6` picture d851f08abf9f7672; `creatures=0` no stand-ins, picture de28aa9ce5731597; `stand=statue@12,36.5` only that one, picture 7d37157c346dc406; `creatures=0&stand=listener@12,36.5,90;listener@11,34` two listeners, picture b06dce606fccb632; the four pictures differ: ok.
- I looked at court-wide frame 0 three ways: as it was (Statue on its plinth), `creatures=0` (plinth empty, its shadow on the far wall gone too), `stand=statue@12,36.5;listener@8,37,90` (both on the floor at those points, plinth empty).
- `npm run gate`: every line PASS except `branch on team/night`, as expected in my clone.

WHAT I DECIDED, AND WHY
- "At that map point and nowhere else": once `stand=` is in the address, only the named stand-ins are in the scene; the ones not named are left out, so `stand=` alone gives an empty plinth. `creatures=0` beside it changes nothing. If you want the unnamed ones to stay where they wake, say so; it is one line.
- A stood stand-in is on the floor (height 0). Only the Statue at its wake place stands 0.5 m up on the plinth; to put it back there by hand you would need a height, which I left out. It takes its soft room light from the room the point is in.
- Two small extras: a third number turns the stand-in in degrees (`listener@8,37,90`; 0 faces north), and naming the same kind twice gives two of it. A word that cannot be read (`stand=ghost@1,2`) stops the page with a plain error instead of drawing a wrong picture. MEASURED: the error reads "stand=ghost@1,2 is not <kind>@x,z with a kind of statue, lamplighter, listener".
- The words work in every mode, since the stand-ins are built before the mode is read; they are meant for capture.

OPEN
- `tools/still.mjs` and `tools/clip.mjs` pass only a fixed list of words to the page, so `npm run still -- --creatures 0` does nothing today. They are not on my list of files.
  REQUEST: in `tools/still.mjs` line 20 and `tools/clip.mjs` lines 16 and 30, add `'creatures'` and `'stand'` to the list of words passed on (and in `tools/judge.mjs` if the judged pictures are to be drawn with the plinth empty).
- Found in `src/world/greybox.js`, `buildStandIns`: the shape test reads `c.id === 'lamplighter'` but the map's id is `lamp`, so the Lamplighter's stand-in is drawn with the Listener's low shape, not the 1.7 m one. `stand=lamplighter@...` therefore shows the low shape too. Not my file, not changed.
  REQUEST: in `src/world/greybox.js` change that test to `c.id === 'lamp'`. It changes any frame with the dock's stand-in in view; none of the five determinism frames or the court pictures has it. (The game's own moving stand-ins in `src/creatures/` are separate and at true size.)

THE SOUNDS OF A STEP (full table in `src/game/SOUNDS.md`; the code that gives the list arrives with the game in night-03, so until then the page is the contract)
Where: `game.onSounds(fn)` calls `fn(sounds, told, session)` after every rules step (4 a second), live and bot mode only; `window.__game.night().sounds` is the same list for tests. Listener: `session.body.state` (`x`, `z` in map metres, `eye` height, `yaw`, `pitch`), 60 times a second. Places are map metres, x east, z south (the map's y), floor at 0. "Every step" entries repeat while the thing lasts (loop them); "once" entries come in one step.
- `music` every step: `near` [{who, far, within}]. Not placed; empty is silence; nearer is more.
- `sting` once: `who`. Not placed; a hunt on you has begun.
- `creature` every step, one per creature awake: `who` (statue, lamp, listener), `mode`, `still`, `x`, `z`, `far`. `still` is the Statue under a light.
- `wake` once: `who`, `x`, `z`. `hunt starts`, `hunt ends` once: `who`. `scream` once, the catch: `who`, in the face.
- `steps` every step the feet moved: `pace` (sneak, walk, run), `x`, `z`, `wet`.
- `fixing` every step of a fix: `job`, `loud`, `x`, `z`. `fault` every step, one per broken fault: `job`, `x`, `z`. `fault starts`, `fault fixed` once: `job`, `x`, `z`.
- `light on`, `light off` (by hand), `breaker pops` (by itself) once: `room`. `dead switch` once: `room`, `why`. `light put out` once: `room`, `who`.
- `knocked` once: `thing`, `kind` (shatter, clang, clatter, auto), `name`, `x`, `z`. `landed` once: the same, where a thrown thing came down.
- `lure starts` once: `thing`, `name`, `seconds`, `x`, `z`. `lure` every step it sounds: `x`, `z`.
- `fire door bangs` once: `door`, `x`, `z`.
- `in hiding` once: `spot`, `noisy`. `out of hiding` once.
- `dawn` once: `chain` true (a win, the chain drops) or false. `doors unchain` once, only in a rules setting that is not shipped.
- Not in the list, read from the state: the flashlight's and tablet's clicks (`night().player`), the standing effects of faults (`night().effects`), the phase (`title`, `night`, `caught`, `dawn`).
The names and fields are fixed as written; if the sound helper needs one more field, I add it in `src/game/`.

NEXT: back to steps 2 to 6 (the night in the browser, flow, player, stand-ins, tablet, faults, hiding, noise makers, switches, catch, win and loss, tuning panel, `?mode=bot`), then night-03.
```
