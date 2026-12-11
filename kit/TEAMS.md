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

- Within the build team, each helper is given its own files in its brief (`kit/teams/`), so two helpers never edit one file.
- A helper that needs a change outside its own files does not make it. It writes a line starting `REQUEST:` in its message to the lead. The lead writes it into `kit/REQUESTS.md` and passes it to the owner (rule 48).
- What a player or the film sees in `?mode=capture` belongs to the quality team. The build team does not change how a capture frame is drawn; it asks.

## How work comes in

- A build helper works in its own sandbox on a clone of the public repo, on a branch of its own cut from `build`. It never pushes. At each finished step it merges the newest `origin/build` into its branch (merge, never rebase), runs its checks, and sends the lead a git bundle of its new commits with the check results. The lead fetches the bundle into the main clone, merges it into `build`, runs `npm run gate`, the balance checks, `npm run determinism -- --samples 2` and `npm run smoke`, then pushes.
- The quality helper works in the main clone on this machine, because the room builder, the scans, the large textures and Blender are here. It edits only its own files and never runs `git commit` or `git push`: it tells the lead which paths are ready and what it measured, and the lead commits them.
- Every helper's message labels its claims MEASURED, STATED or UNKNOWN, lists what it decided and why, and lists what is still open. The lead copies that into `kit/PROGRESS.md`. Helpers do not edit `kit/`.

## The one heavy slot on this machine

One heavy job at a time (`limits.renderProcesses`): a still, a clip, a bake, `npm run build`, the checks, or a merge that changes files under `src/`, `data/`, `config/` or `public/`. Whoever needs it takes it with `mkdir out/work/slot.lock` (it fails if another holds it), writes its name, the job and the expected minutes into `out/work/slot.lock/who.txt`, and removes the folder when done. A lock older than twice its expected minutes is asked about by the lead and then cleared. Build helpers in their own sandboxes do not need it.

## Limits and nevers

- At most `limits.agentsAtOnce` helpers at once (`config/showcase.json`).
- A helper never spends ElevenLabs or other paid credits, never publishes anything, never pushes, never writes to Brandon or to another chat, never edits `references/approved/`, never changes a kit rule, and never ships a stand-in as finished.
- Something a helper finds itself repeating gets `limits.repeatTries` tries, then goes to the lead as an open item, and the helper moves on.
- The quality clock runs while the quality team works (rule 7); the lead starts and stops it on the quality helper's word. Build work and fresh reviewers do not use it.
