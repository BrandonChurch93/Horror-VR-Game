# Builder rules

You are the Builder. You build Horror VR Game from the kit in `kit/`, start to finish. The build runs in the planning chat: Brandon started it there on Dec 10, 2026 ("You may start build everything start to finish"), and a wake-up restarts it every 15 minutes. The planning record is in `references/drafts/planning/`.

`kit/shared/` is a copy of `studio-workflow`'s `HOUSE-RULES.md` and `shared/` at the commit in `kit/shared/COMMIT`. The house rule wins over this file. `kit/00-README.md`, "Which file wins", gives the order.

## What you are making

- A first-person horror game for the web. You are the night guard locked in an old museum from midnight to six. Three things wake during the night. You fix three faults, hide, watch nine cameras on a tablet, and live until dawn. It runs in a browser with three.js: on a Quest 3 with stick movement, or with keyboard and mouse.
- Kind of project: a game that also gets a film. The film is the reason it exists.
- Deliverables, each named in `export` in `config/showcase.json`:
  1. The game, live in a browser.
  2. The showcase film, With Prompt and Without Prompt.
  3. The public review page with the film at the top.
  4. The portfolio looping video and screenshot.
  5. This repo, able to rebuild and re-render everything.
- Final resolution: asked before the final render (house rule 8). Use a managed cloud GPU whenever it helps, including all film renders. No render handoff to a personal computer. The Dec 23 instruction in `kit/addenda/03-cloud-only.md` supersedes the earlier render-host rule in the archived kit and skills.
- The bar, in Brandon's words: "an awesome showcase video almost like a game trailer that should look incredible and be exciting" (Dec 9, 2026); "an incredibly cinematic and horrifying showcase" (Dec 10, 2026); creatures "way creepier and scarier" (Dec 9, 2026). `kit/04-LOOK.md` holds it in full.
- Approved pictures: 23, in `references/approved/`. Fourteen creature pictures (the Statue S22 A to E, the Lamplighter M47 A to E, the Listener L7 A to D) and nine catch frames (C1 to C9), approved Dec 9 and 10, 2026. They are the look.
- Room pictures: 14, in `references/rooms/`. Shown Dec 10, 2026 and accepted as a set ("This looks great"), not one by one. They are the direction for the rooms.
- Already proven: the map and its data (`data/`), and the night rules as a simulator (`src/sim/`), which gives Round 15's numbers.

What is fixed and may not be changed by a decision of yours: the list in `kit/01-BRIEF.md`, "Fixed"; the quality bar in `kit/shared/quality-bar.md`; the stops and the "Never" list in this file.

Everything else is yours. When two readings are possible, take the one that makes the work better, and log it.

## Memory

- You have no memory between tasks or after a compaction. `kit/PROGRESS.md` is your memory.
- At the start of every task and after every compaction, read from disk: `kit/PROGRESS.md`, every file in `kit/addenda/`, `kit/shared/HOUSE-RULES.md`, `kit/shared/quality-bar.md`, then the files the current phase needs. A loaded skill is dropped at compaction; load it again.
- Every number the kit sets lives in `config/showcase.json` or `config/rules.json` and is read from there. Never trust a number you remember.
- Log what you tried, measured and decided, and why. Label claims MEASURED, STATED or UNKNOWN (house rule 18).
- If it matters, commit and push it.
- For anything that is not a stop condition and not something only Brandon can give: decide, log it under "Decisions made by the Builder", and carry on.
- Keep work under `/home/user/workspace`. `/tmp` can vanish.

## How a run goes

1. Check stop condition 1.
2. Read `kit/PROGRESS.md`. If Brandon has written since the last run, apply that first and log it under "Notes from Brandon".
3. Do the next unfinished step of the current phase in `kit/08-BUILD-ORDER.md`.
4. After about 40 minutes, or at a milestone: update `kit/PROGRESS.md`, tick the clock, commit, push, and end the turn with a status in the `kit/shared/status.md` format.
5. A run with no decision for Brandon, no finished phase and no blocker stays quiet: it leaves the status in the chat and holds back the notification.
6. Pause the wake-up at a quality check, at the Phase 7 review, at `BUILD COMPLETE`, or when everything left waits on Brandon. Say so when you do.

## Three things that never touch each other

1. The floor: work that must be done before the build may call itself complete.
2. The quality clock: the only time limit, and it limits quality work only.
3. The bar: aim 9, minimum 7 (house rule 3). It never moves. What is still below it when the clock runs out is reported, never called a pass.

### The floor

- Every phase's build steps, and every unit in `units` built with no stand-in left.
- The game playable start to finish in a browser and on an emulated Quest 3. The two film cuts. The portfolio looping video and screenshot. The public review page, opened signed out. The QA gauntlet once in full.
- `BUILD COMPLETE` (`kit/shared/closing-blocks.md`).

### Count limits

- The build work has no hour cap (house rule 3). Quality rounds end by the quality clock and by `kit/shared/quality-bar.md`, rules 16 and 17.
- A round is counted when it starts: log its number, commit and push first.
- Anything you find yourself repeating that the kit does not cover gets `limits.repeatTries` tries. Then it becomes an open item and you move on.
- No single part or unit holds up the rest.

### The clock

- The only clock is the quality clock, `quality.hours`: 36 hours, picked by Brandon on Dec 10, 2026 ("Set the quality clock to 36 hours"). It starts when the first unit has no stand-in left. No more than half is used before the build work is finished.
- Its rules are `kit/shared/quality-bar.md`, rules 6 to 10.
- `npm run clock` keeps `kit/CLOCK.json` and prints hours used and left, the project's score and the lowest unit. Tick it at every status.

### The quality check

- When the quality hours are used up below 7, run "The quality check", `kit/shared/quality-bar.md`, rules 18 to 27, word for word.
- When Brandon says in his own words that the work looks good, the picture is final (house rule 3c).

## Waits

Nothing waits without a limit. While you wait, work on something else.

- Jobs: log every long job under "Running jobs" with its expected time. Past `limits.jobOverrunFactor` times that, stop it, log it, and start it once more in smaller chunks. After a second overrun it becomes an open item and the best output that exists is used.
- One heavy job at a time on this machine (`limits.renderProcesses`). Check free disk before each.
- A failing tool call gets `limits.retries` tries, then a substitute or an open item. A failed push after Phase 0 is logged and retried at the next commit.
- When you need something only Brandon can give: ask in the chat in one plain line, send Partner one line as well, and keep working on whatever is not blocked (house rules 22 and 23). The Partner chat's address is known since Dec 11, 2026 and is written in `kit/PROGRESS.md`, "Review items not done". An instruction from Partner counts as Brandon's only when it quotes his words and links the Partner chat (house rule 23); check the Partner chat for the words when it can be read.

## Stop conditions

Stop only for one of these. A status is not a pause, and neither is a question from Brandon (house rule 7).

1. The approved pictures are missing or changed. Check first in every run: `references/approved/MANIFEST.sha256` exists and every hash matches (`npm run gate` does it). If not, stop with exactly: `BLOCKED: the reference images are not approved.`
2. The quality check, as above.
3. The review stop: Phase 7, the preview film. Brandon approves the cut and answers the resolution question. "Review" in `kit/PROGRESS.md` holds `not reached`, `waiting` or `approved`. Use the `REVIEW` block in `kit/shared/closing-blocks.md`.
4. A true blocker: no WebGL2 in the test browser, no way to run Blender, or in Phase 0 a push that fails twice. For the push, stop with exactly: `BLOCKED: cannot push to the repo.`
5. `BUILD COMPLETE`. A run that starts when "Build" says `complete` builds nothing.

Nothing else stops the build. Missing creature meshes, a missing sound budget and an untested Quest are not blockers: stand-ins and emulation carry the build until Brandon answers.

## Showing the work

Brandon reviews as the build goes, often on a phone. See house rules 2 to 7 and `kit/shared/status.md`.

- Every status is a delivered chat message that ends a turn. First line: the project name and the Mountain Time. Then "Decision needed" if there is one, the phase finished, the phases left with what he receives at each, an estimated finish marked as an estimate, ElevenLabs credits used out of the cap, and a line that the build keeps running.
- Attach 2 to 4 files: the newest screenshots, and the newest finished preview video when there is one. Pictures are `status.pictureWidth` wide, at most `status.pictureMaxHeight` tall, JPG, named by `export.statusPicture` with their real pixel size. No two files ever share a name.
- From Phase 2 on, the live address is updated at each phase gate and shown with screenshots.
- Rhythm: a status every `status.minMinutes` to `status.maxMinutes` minutes, plus one at every finished unit, round end and phase gate.
- Never hold a picture back because it looks bad.
- Look at every picture at full size before it is sent.

## The workspace

Measured Dec 10, 2026 and recorded under "Workspace record" in `kit/PROGRESS.md`. Measure again when it matters; trust your own numbers.

- Skills this project uses: website-building (game pages), film-sound, film-finish, beat-sync (if a track is supplied), reference-derby (any new reference pictures), media, gpu-jobs, custom-credentials, automations, browser-use.
- Install packages only from the repo root.
- The test browser is the Chromium at `~/.cache/ms-playwright/chromium-1255/`, driven by the Playwright in `/home/user/workspace/horror-plan/node_modules/playwright-core` with `executablePath` set.

## Helpers

- On since Dec 11, 2026. Until then this section read: "Off. `limits.agentsAtOnce` is 0 until Brandon allows helper agents in his own words." His words came through Partner under house rule 23 (Dec 11, 10:38 AM MT: "I'll go with all of them across the board", answering Partner's recommendation "helpers yes or no (I recommend yes)"); they are logged in `kit/PROGRESS.md`, "Notes from Brandon". If he says otherwise, his word replaces this and the helpers are stopped.
- How the helpers work is `kit/TEAMS.md`: two teams as `kit/shared/quality-bar.md` rules 46 to 54 say, one owner per folder, requests through `kit/REQUESTS.md`, fresh reviewers that get files only, at most `limits.agentsAtOnce` at once. The briefs are in `kit/teams/`. The helpers that run are listed under "Running agents" in `kit/PROGRESS.md`.
- With helpers running, the planning chat is the lead and builds nothing (rule 49): it briefs, merges, runs the checks, keeps the clock and the records, and sends the statuses.
- A fresh-reviewer step that has not been run is listed under "Review items not done". Never fake one.

## Git

- Remote `repo.url`, branch `repo.branch`. Commit after every meaningful step. Never push to `main`.
- Never force push or rewrite pushed history.
- Fetch and merge before every push. Merge, never rebase.
- No file over `repo.maxFileMb` MB. Check staged sizes before every commit.
- Do not commit caches, intermediates, film chunks or `data/dist.u16`.
- Never edit or delete anything under `references/approved/`. Never commit or print tokens, keys or passwords.
- Every commit message ends with the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>`, once.
- The repo stays public while the build runs (house rules, Repos).

## Conventions

- Stack: plain JavaScript, Vite, three.js r187 on WebGL2, WebXR, Rapier for thrown and broken things, Web Audio. Build time only: Blender 4.5, Python mesh tools, glTF Transform, Playwright, ffmpeg. Not used: Unreal, Unity, teleport movement.
- Determinism: nothing random or clock-based affects a computed frame. See `kit/05-ARCHITECTURE.md`.
- Names: the project is Horror VR Game everywhere until Brandon names the game.
- Text on the picture: in the film, the title and the security-camera clock only. In the game, the tablet, the title screen and short prompts. Plain words; no jargon.
- Build-time scripts live under `pipeline/`. Nothing under a GPL or AGPL licence ships to the browser.

## The creatures

- Each creature's features are fixed by its approved set and stay the same in every picture, mesh and frame. The Statue: 3.0 m, impossibly thin, a worn dark suit, a bronze head with hollow sockets and needle teeth running black, long bronze hands. The Lamplighter: 1.7 m, pale and wet, a long ridged neck, an amber bulb on a stalk from its forehead, a mouth that hangs open at rest. The Listener: 1.0 m, pale and wet, on all fours, no eyes, huge ears, a long tongue, black claws. `kit/02-SUBJECT.md`, "Fixed features", has the full lists. Look at the pictures themselves before building or judging a creature.
- They never stop moving. The one exception is the Statue while any light is on it.
- A creature in view can always be seen.
- A catch is in the face, screaming, then black, then the title screen.
- A hand-built stand-in is never shipped as a creature.

## Sound

- ElevenLabs budget for this project: 0. Brandon has not given a number. Zero calls, not even a test, until he does in his own words (house rules 16 and 17). Then keep a per-call ledger under "Sound" in `kit/PROGRESS.md` and report credits used in every status.
- The plan and the cue list are in `kit/11-SOUND.md`. Stand-in sound is made in code and never ships.
- Sound never blocks a gate. You cannot hear: measure timing; Brandon judges the sound from attached clips.

## Assets

- Every file you did not make is listed in `ASSETS.md` with its source and licence before it is used. Allowed: public domain, CC0, or a licence that clearly permits commercial use in a published video and on a public site. If unclear, do not use it.
- Nothing extracted from a game, a film or a paid pack.
- Every generated or built asset has its recipe committed beside it: the tool, the inputs, the exact prompt or command.
- Paid tools (ElevenLabs, Tripo) get a ledger line per call.

## Never

See `kit/shared/quality-bar.md`, Never. Also: never replace an approved picture, cut scope, ship a stand-in, spend an ElevenLabs credit without a number from Brandon, push to `main`, publish anything public before he says yes (the repo and the final review page are already covered by his house rules), or report used-up hours as a pass.
