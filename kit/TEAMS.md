# Teams

How the helper agents work on Horror VR Game. Written by the lead on Dec 11, 2026, under `kit/shared/quality-bar.md` rules 30, 41, 42 and 46 to 54 and `AGENTS.md`, "Helpers". Helpers are on by Brandon's word (see `kit/PROGRESS.md`, "Notes from Brandon", Dec 11). The helpers that are running now are listed in `kit/PROGRESS.md`, "Running agents".

## Who does what

- The lead is the planning chat. It builds nothing (rule 49). It briefs the helpers, merges their work, runs the checks, keeps the quality clock and `kit/PROGRESS.md`, looks at every picture before it is sent, and sends the statuses. Only the lead writes to Brandon, commits to `build` and pushes.
- The build team makes the game: the rules, the night in the browser, the player, the tablet, jobs, hiding, the creatures' behaviour, sound, VR, the film's takes and cut.
- The quality team makes it look right: rooms, surfaces, materials, light, air, effects, the grade, and the creatures' surfaces.
- Fresh reviewers find faults (rule 41), check fixes (rule 42) and, once the comparison sets exist, make scores (rules 30 to 34). A fresh reviewer is a new agent in its own sandbox that gets files only: neutral file names, no word of what the project is, which files come from it, or what the builder thinks. Each works alone.

## One owner per folder

| Owner | Folders and files |
|---|---|
| Build team | `src/sim/`, `src/game/`, `src/creatures/` (behaviour, and the Phase 2 stand-in bodies), `src/audio/`, `src/film/`, `src/capture/`, `src/main.js`, `src/core/random.js`, `src/core/time.js`, `config/rules.json`, `data/map.json`, `data/nav.json` and the other rules tables, `tools/balance.mjs`, `tools/nav.mjs`, `tools/rules-browser.mjs`, `tools/smoke.mjs`, `tools/frozen/`, and the tools it adds |
| Quality team | `src/world/`, `src/core/look.js`, `src/core/pipeline.js`, `src/core/renderer.js`, `src/creatures/` (surfaces), `pipeline/`, `public/`, `data/materials.json`, `data/rooms.json`, `data/props.json`, `data/statues.json`, in `config/showcase.json` the parts `look` and `tiers`, `config/judge.json`, `tools/still.mjs`, `tools/judge.mjs`, `tools/clip.mjs`, `tools/clipsheet.py`, `tools/flicker.py`, `tools/measure.mjs`, `tools/determinism.mjs`, `ASSETS.md` |
| Lead | `kit/`, `AGENTS.md`, `README.md`, `deliver/`, `references/`, `package.json`, the rest of `config/showcase.json`, `tools/gate.cjs`, `tools/clock.cjs`, `tools/lib/` |

- Within a team, each helper is given its own files in its brief (`kit/teams/`), so two helpers never edit one file. Since Dec 11, 12:15 PM MT the quality team is two helpers: the court finisher (the room, its light, air, shaders, props and the judging tools) and the cast builder (the plaster casts: `pipeline/blender/statue.py`, `pipeline/assets/statues.json`, `pipeline/assets/commons.mjs`, `public/statues/`, `data/statues.json`, `src/world/props.js`, a new `src/world/casts.js`, and the `cast` surface in `data/materials.json`). Rules both follow: `kit/teams/quality-rules.md`.
- A helper that needs a change outside its own files does not make it. It writes a line starting `REQUEST:` in its message to the lead. The lead writes it into `kit/REQUESTS.md` and passes it to the owner (rule 48).
- What a player or the film sees in `?mode=capture` belongs to the quality team. The build team does not change how a capture frame is drawn; it asks.

## Since Dec 11, 12:46 PM MT: the whole game first

By Brandon's order (`kit/addenda/01-whole-game-first.md`) the quality team is empty until the whole night plays, and every helper is on the build team. The table above stays the rule for the two teams when the quality rounds start again. Until then the owners are:

| Owner | Folders and files |
|---|---|
| Night builder (`night_builder`, branch `team/night`) | `src/main.js`, `src/game/`, `src/sim/`, `src/creatures/`, `src/film/`, `src/capture/`, `src/core/random.js`, `src/core/time.js`, `config/rules.json`, the rules tables in `data/`, `tools/balance.mjs`, `tools/nav.mjs`, `tools/rules-browser.mjs`, `tools/smoke.mjs`, `tools/human.mjs`, and the tools it adds (`tools/bot.mjs`), with the records its own tools write: `out/hides-held.json` and `out/hides-held.md`, the held table of the 23 hiding spots (the lead's ruling of Dec 13, 4:05 PM MT) |
| Sound builder (`sound_builder`, branch `team/sound`) | `src/audio/`, and the sound tools it adds |
| VR builder (`cast_builder`, branch `team/xr`) | `src/xr/`, `tools/xrtest.mjs`, and the VR tools it adds |
| Play settings builder (`court_finisher`, branch `team/play`) | `src/core/pipeline.js`, `src/core/renderer.js`, `src/core/look.js` and what it adds in `src/core/`; `src/world/`; `public/`; `pipeline/` but for the casts' files; `data/rooms.json`, `data/props.json`, `data/materials.json` but for the `cast` surface; in `config/showcase.json` the parts `tiers` and `look`; `config/judge.json`; `tools/measure.mjs`, `tools/still.mjs`, `tools/judge.mjs`, `tools/clip.mjs`, `tools/clipsheet.py`, `tools/flicker.py`, `tools/standcheck.mjs`, `tools/standcheck.py`, `tools/determinism.mjs`; `ASSETS.md` |
| Hand-play checker (`hand_play_checker`, branch `team/check`; since Dec 11, 2:55 PM MT) | `tools/play.mjs`, the helpers it adds as `tools/play-*`, and the record `out/play.json`. It builds nothing of the game and edits no file of it: what fails goes to the file's owner through the lead (`kit/teams/hand-play-checker.md`) |
| Parked for the quality rounds, edited by nobody | The casts' files: `pipeline/blender/statue.py`, `pipeline/casts/`, `pipeline/assets/statues.json`, `src/world/casts.js`, `data/statues.json`, `public/statues/`, the `cast` surface in `data/materials.json`. The cast builder's unfinished rebuild is held as `casts-01.bundle` |
| Lead | As in the table above |

- The rooms in rough form (request R228). Room builders B and C have their rooms by their briefs (`kit/teams/room-builder-b.md`, `kit/teams/room-builder-c.md`); the fold of every room's record into `data/rooms.json` is the Play settings builder's. Since Dec 13, 7:03 AM MT (R228, the Play settings builder's yes) room builder B also has the pieces of the Armour hall, Antiquities and the Loading dock, which the Play settings builder first built in `play-09`, `play-10` and `play-08`.
- Hooks into `src/main.js`. It is the night builder's, and nobody else edits it for good. Since Dec 11, 1:28 PM MT it has one block marked `==== HOOKS ====` (request R6, in `night-03`). A helper that needs its one call there makes it in a commit of its own whose message starts `HOOK:` and that touches only that block and one import line at the top of the file; the lead merges it with the helper's bundle, after the checks, and tells the night builder, who may write it its own way afterwards. Anything a helper needs in that file outside the block is a `REQUEST:` line, passed to the night builder. Until 1:28 PM this line read: "A helper that needs a few lines there makes them in a commit of its own that touches only that file and whose message starts `HOOK:`, and asks with a `REQUEST:` line; the lead passes it to the night builder, who takes it in or writes it its own way (request R6: one marked place for such hooks)."
- Bundles: `night-NN.bundle`, `sound-NN.bundle`, `xr-NN.bundle`, `play-NN.bundle`, and the hand-play checker's `check-NN.bundle`. The lead tells the other three when a night bundle is on `build`, so that they merge it before their next bundle.
- The Film setting is not changed by build work: the five hashes of `npm run determinism -- --samples 2` stay the same from bundle to bundle, and a bundle that changes them says why.
- The quality clock does not run (rule 7: no quality helper is at work). The lead starts it again when the quality rounds start, and says so.

## How work comes in

- A build helper works in its own sandbox on a clone of the public repo, on a branch of its own cut from `build`. It never pushes. At each finished step it merges the newest `origin/build` into its branch (merge, never rebase), runs its checks, and sends the lead a git bundle of its new commits with the check results. The lead fetches the bundle into the main clone, merges it into `build`, runs `npm run gate`, the balance checks, `npm run determinism -- --samples 2` and `npm run smoke`, then pushes.
- A quality helper works the same way since Dec 11, 12:15 PM MT: in its own sandbox, on its own branch (`team/court`, `team/casts`), sending bundles (`court-NN.bundle`, `casts-NN.bundle`) with its check results and its before and after pictures. It fetches Blender, the Film textures and the scans it needs itself (`kit/teams/quality-rules.md`). The lead fetches the bundle, looks at the pictures and the file sizes, merges, runs `npm run gate`, `npm run determinism -- --samples 2` and `npm run smoke`, then pushes. Until then this line read: "The quality helper works in the main clone on this machine, because the room builder, the scans, the large textures and Blender are here. It edits only its own files and never runs `git commit` or `git push`: it tells the lead which paths are ready and what it measured, and the lead commits them." Changed before any quality helper was started, so that commits come in clean, the checks run on exactly what is pushed, two quality helpers can work at once, and this machine is kept for merging, the checks and the status pictures (see the decision of Dec 11, 12:15 PM in `kit/PROGRESS.md`).
- Checks the lead runs before a push. A build bundle that touches `src/sim/` or `config/rules.json`: `npm run gate`, both balance runs, `npm run human -- --ghost 200`, `npm run rules:browser`, `npm run determinism -- --samples 2`, `npm run smoke`. Any other bundle: gate, determinism and smoke. A quality bundle also has its built files' sizes read and its pictures looked at by the lead at phone size, at full size and brightened four times.
- Every helper's message labels its claims MEASURED, STATED or UNKNOWN, lists what it decided and why, and lists what is still open. The lead copies that into `kit/PROGRESS.md`. Helpers do not edit `kit/`.

## The one heavy slot on this machine

One heavy job at a time (`limits.renderProcesses`) on the lead's machine: a still, a clip, a bake, `npm run build`, the checks, or a merge that changes files under `src/`, `data/`, `config/` or `public/`. Since no helper works on this machine any more, only the lead takes it. Whoever needs it takes it with `mkdir out/work/slot.lock` (it fails if another holds it), writes its name, the job and the expected minutes into `out/work/slot.lock/who.txt`, and removes the folder when done. A lock older than twice its expected minutes is asked about by the lead and then cleared. Helpers in their own sandboxes do not need it; each keeps to one heavy job at a time in its own sandbox.

## Limits and nevers

- At most `limits.agentsAtOnce` helpers at once (`config/showcase.json`).
- A helper never spends ElevenLabs or other paid credits, never publishes anything, never pushes, never writes to Brandon or to another chat, never edits `references/approved/`, never changes a kit rule, and never ships a stand-in as finished.
- Something a helper finds itself repeating gets `limits.repeatTries` tries, then goes to the lead as an open item, and the helper moves on.
- The quality clock runs while the quality team works (rule 7); the lead starts it when the first quality helper says it is beginning work and stops it when the last one says it has stopped or is waiting. Two quality helpers working at once count as the quality team working: the clock counts the time once, not twice. Build work and fresh reviewers do not use it.
