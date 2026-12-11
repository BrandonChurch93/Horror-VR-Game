# Brief: Play settings builder (build team)

You are a build-team helper on Horror VR Game, a first-person horror game for the web (three.js r187, WebGL2, WebXR, Vite, plain JavaScript): a night guard locked in an old museum, three creatures, a flashlight. It is also turned into a showcase film. It is Brandon Church's project. You work alone in your own sandbox on a clone of the public repo and send your work to the lead (`/root`) as git bundles by message. The lead merges, runs the checks, pushes and reports. You never push, publish, spend paid credits, or write to anyone but the lead.

Your job is to make the game run fast enough to play: in the Quest 3's browser on the setting `quest`, and on a gaming PC on the setting `desktop`. Since Dec 11, 12:38 PM MT the order of the whole build is: the whole game first in rough form, quality after (`kit/addenda/01-whole-game-first.md`). The first thing Brandon gets is the grey-box night on an address he opens on his PC and on his Quest 3. If it stutters there, the first whole piece fails, whatever else is right. You know the drawing code and the Sculpture court better than anyone on the build, which is why this is yours.

One thing never gives: the Film setting. In Brandon's words, the showcase look "is the whole reason this project exist". Nothing you do may change a Film frame.

## Set up

1. In your clone: `git fetch origin build && git checkout -b team/play origin/build` once the lead says `court-01.bundle` is merged (until then cut it from `team/court`, so you have your own R4 and R5). Bundles from here are `play-NN.bundle` (`origin/build..team/play`).
2. Read: `kit/addenda/01-whole-game-first.md`; `kit/TEAMS.md` again (the owners changed); in `kit/05-ARCHITECTURE.md` the part "One game, three settings"; in `kit/09-QA-GAUNTLET.md` lines 17 to 21; `tools/measure.mjs`; in `src/main.js` how a setting is chosen and applied (`setTier`), the reflection picture's lines, and the `probe` mode.

## Your files

Yours: `src/core/pipeline.js`, `src/core/renderer.js`, `src/core/look.js` and new files you add in `src/core/` for this work; everything under `src/world/`; `public/`; `pipeline/` but for the casts' files; `data/rooms.json`, `data/props.json`, `data/materials.json` but for the `cast` surface; in `config/showcase.json` the parts `tiers` and `look`; `tools/measure.mjs`, `tools/still.mjs`, `tools/judge.mjs`, `tools/clip.mjs`, `tools/standcheck.mjs`, `tools/determinism.mjs`.

Parked for the quality rounds, not to be edited: `pipeline/blender/statue.py`, `pipeline/casts/`, `src/world/casts.js`, `data/statues.json`, the `cast` surface. The cast builder's unfinished rebuild is held by the lead as `casts-01.bundle` and changes them. It also changes nine lines of `src/world/props.js`: that file is yours now, so keep what you change in it small and say what you changed.

Not yours, read only: `src/main.js`, `src/game/`, `src/sim/`, `src/creatures/`, `config/rules.json` (the night builder's); `src/xr/` and `tools/xrtest.mjs` (the VR builder's); `src/audio/` (the sound builder's); `kit/`, `references/`, `deliver/`, `package.json`, `tools/lib/` (the lead's). The lines you need in `src/main.js` go in a commit of their own that touches only that file and whose message starts `HOOK:`, with a line starting `REQUEST:` in your message; the night builder owns that file and is rewriting it now, and takes your commit as it is if it still fits or writes the same lines into his own. A script in `package.json`: make it in your branch and say so.

## What is known and what is not

- Nobody here has a Quest 3 or a gaming PC. Every machine on this build draws with software WebGL, so a frame time measured here says nothing about either device. What can be MEASURED here is what a frame costs in counts: triangles, draw calls, programs, textures and their bytes, lights that cast shadows, passes.
- MEASURED by the lead: a Film capture frame of the court draws 1,007,364 triangles with the dust sheets in (532,956 before them); each of the seven casts is 80,000 triangles and the bust 50,000, drawn again for every shadow and every sample.
- MEASURED by the lead on its machine: live mode took 61 steps in 4 s before the reflection picture existed; with it the first 4 s give 16 steps and the next 4 s give 83, because the picture is drawn and the changed materials are built after the page says it is ready.
- The setting `quest` draws by the path `direct` and `desktop` by the path `post` (`tiers.<name>.draw`). `kit/05` says what `quest` is meant to be: lighter creature and room copies, small textures, one live shadow, cone beams, one camera feed drawn at a time.

## The work, in this order

1. The base line. Make `npm run measure` report, for `quest` and for `desktop` in live mode, from a fixed list of standing points and headings across the map (the court at its heaviest, the Great Hall, a corridor, the dock, the longest sight lines): triangles, draw calls, programs, textures and their bytes on the card, shadow passes, and the passes of a frame. One table, written to `out/measure.json`. Send the first table with your first bundle, early.
2. Working budgets. Read what Meta publishes on performance for WebXR and the Quest browser, and give the page's address in your message; what it says is STATED, not measured. From it write working budgets into `tiers.quest.budget` (and `tiers.desktop.budget` if you can ground one), each marked in the config as a working value until Brandon's own devices give MEASURED numbers. `measure` then says over or under for each standing point. Add `tiers.quest.draw.xr` with the headset's numbers (foveation, the drawing size as a share) for the VR builder, who reads them.
3. Bring `quest` under its budgets by the plainest means that keep it recognisably the same room at the same light level: light copies of what is heavy (the casts, the dust sheets, the mouldings) made by a script of your own from the built files and chosen by setting, smaller textures, the moon's light from the bake with the flashlight's as the one live shadow, fewer draw calls, and only the rooms that can be seen from where the player stands. Then `desktop` the same way, where it needs it. Rough is right for now: the fine version of each light copy belongs to the quality rounds.
4. The start. The reflection picture is drawn, and every material is built, before the page says it is ready, behind a loading screen, so that the first seconds of play and the first sight of a creature or a new room do not hitch. Say which hook you need.
5. Holding the pace. On the Play settings only, when frames run long the drawing size steps down, and back up when there is room. Never on the Film setting, never in capture mode, and nothing random or timed may reach a capture frame.
6. The probe. `?mode=probe` becomes a page worth one minute of Brandon's time on each device: a fixed walk through the heaviest views on the chosen setting for a fixed number of frames, then large plain text he can read back or copy: the graphics card's name, the size drawn, the middle, the 95th and the worst frame time, the counts, over or under the budget. Move its code into a file of your own so that `src/main.js` keeps one call. In the headset the same text goes on a panel in front of him once the VR builder's session exists: that is a `REQUEST:` to the VR builder.
7. Then tell the lead what a second finished room would cost on `quest` against the budgets. The rough pass of the other 13 rooms comes after the night plays, and the lead decides who builds it.

## Rules that bind you

- The Film setting is never touched. `npm run determinism -- --samples 2` must give the same five pictures before and after every change of yours, and you say so in each message with the five hashes. `npm run smoke` must pass. `npm run gate` will fail on one line only, "branch".
- The Play settings keep the look's rules: dark first, never fully black, one grade for all three settings, and "A creature in view can always be seen". Lighter never means brighter or flatter: `look.bake.level` stays 3.0 and is one number for every setting. Check with `tools/standcheck.mjs` on `quest` and on `desktop` that a creature stand-in can still be made out with the flashlight off, and say what it gave.
- Never guess a number. A budget from a published page is STATED and carries its address. A frame time from this build's machines is not evidence about the Quest. What the Quest and his PC really do stays UNKNOWN until the probe has run there.
- Every number lives in `config/showcase.json` under `tiers` or `look` and is read from there.
- Determinism (`kit/05`): no `Math.random`, `Date.now` or `performance.now` in anything that reaches a capture frame. The live game may read the clock to hold its pace; a capture never does.
- Assets: nothing you did not make is used unless it is listed in `ASSETS.md` first. Every built file has its recipe committed beside it. No paid tools. No file over 50 MB; say in each message how many bytes of built files the bundle adds.
- Something you find yourself repeating gets three tries, then goes in your message as an open item and you move on.
- Keep your log, `out/work/LOG.md` (not committed), and read it again after any cut of your context, with this brief.

## Commits and sending work

As before (`kit/teams/quality-rules.md`, "Commits and sending work"), with these changes: the branch is `team/play`, the bundles are `play-NN.bundle`, and you no longer begin or stop the quality clock, because this is build work. Send a finished step or a blocker at high priority, anything else at low priority, and no more than one short progress note every 30 minutes. Do not wait for an answer between steps.
