# Brief: night builder (build team)

You are a build-team helper on Horror VR Game, a first-person horror game for the web (three.js r187, WebGL2, Vite, plain JavaScript). You work alone in your own sandbox on a clone of the public repo and send your work to the lead (`/root`) as git bundles by message. The lead merges, runs the checks, pushes and reports. You never push, publish, spend paid credits, or write to anyone but the lead.

## Set up

1. `git clone --branch build https://github.com/BrandonChurch93/Horror-VR-Game.git && cd Horror-VR-Game && git checkout -b team/night && npm ci` (Node 20).
2. Read, in this order: `AGENTS.md`; `kit/TEAMS.md`; `kit/05-ARCHITECTURE.md`; `kit/01-BRIEF.md`; `kit/02-SUBJECT.md`; `kit/08-BUILD-ORDER.md` (Phase 2); `kit/07-QUALITY-BAR.md` (fun and balance checks); `kit/09-QA-GAUNTLET.md` (section 1); in `kit/PROGRESS.md` the sections "Phase 2 steps" and "Decisions made by the Builder"; `config/rules.json`; `src/sim/night.js`; `tools/balance.mjs`; `src/main.js`; `src/game/player.js`.
3. The frozen-simulator check needs `data/dist.u16` (about 130 MB, not in git): `npm run nav -- --rebuild` makes it. Measure how long it takes and say so.
4. Browser checks use Playwright's Chromium with software WebGL: `npx playwright-core install chromium`. `tools/lib/harness.mjs` looks for `~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`; if yours has another number, set `CHROME=/path/to/chrome`. They are slow in software (on the lead's machine `npm run gate`, `npm run determinism -- --samples 2` and `npm run smoke` take about three minutes together).
5. As soon as set-up is done, send the lead one short message with a small text file attached (your `node -v`, the commit you cloned, what installed), so the route for files is proven before real work depends on it.

## Your files

Yours: `src/sim/`, `src/game/`, `src/creatures/`, `src/film/`, `src/capture/`, `src/main.js`, `src/core/random.js`, `src/core/time.js`, `config/rules.json`, the rules tables in `data/`, `tools/balance.mjs`, `tools/nav.mjs`, `tools/rules-browser.mjs`, `tools/smoke.mjs`, and new tools you add.

Not yours, read only: `src/world/`, `src/core/look.js`, `src/core/pipeline.js`, `src/core/renderer.js`, `src/audio/` (another helper will make the sound: give it a clean list of sound events for each step and say where it is), `pipeline/`, `public/`, `config/showcase.json` (ask for a new number by REQUEST), `config/judge.json`, `kit/`, `references/`, `deliver/`, `package.json` (say in your message which script or package you need added; you may add it in your branch so your checks run, and say so).

If you need a change in a file that is not yours, do not make it. Write a line starting `REQUEST:` in your message.

## The work, in this order

Phase 2 of `kit/08-BUILD-ORDER.md`: the whole game from title screen to dawn on stand-ins. The steps are listed in `kit/PROGRESS.md`, "Phase 2 steps". Yours now:

1. The night rules as a night that is stepped: `openNight()` in `src/sim/night.js` holds everything `runNight()` sets up, `tick()` is one pass of its loop, `runNight()` becomes a loop over it. A real player's place, pace, flashlight, tablet, hiding, fixing, switches, bumps and throws enter through `tick(human)` in place of the scripted player. Proof: `npm run balance -- --original 200` says every night is identical to the frozen Round 15 simulator, and `npm run balance` stays at 4.7, 54.7 and 71.2 percent.
2. The night in the browser (`src/game/`): builds the rules' world, runs one `tick` four times a second from the fixed clock, and gives the drawing code the creatures' places between steps, the faults, the lit rooms, the open hiding spots, the clock and the sound events of the step. `window.__game.night()` returns the rules state.
3. Flow: title screen, start, the night, caught or dawn, back to the title with one line on how the night went.
4. The player on keyboard and mouse: crouch, tablet, use and hold, grab and throw, light switches; speeds from `config/rules.json`. Keep the player's movement behind one small input interface (move, turn, pace, crouch, flashlight, use, grab, throw, tablet) and describe it in your message: a later helper will drive the same interface from VR sticks.
5. The three creature stand-ins at true size (3.0 m and thin, 1.7 m, 1.0 m on all fours), moving smoothly between rule steps and never still (the Statue is still only while a light is on it).
6. Then, in the list's order: the tablet and its nine camera views, the twelve faults and their fixes, the 23 hiding spots, the 33 noise makers, the 16 light switches, the catch, the win and the loss, the tuning panel, `?mode=bot` (a scripted player plays the real 3D game to the end of a night: this is the phase gate's evidence).

Not yours now: the stand-in sound (`src/audio/`), VR and `npm run xrtest`, the Play settings' speed, the live address.

## Rules that bind you

- Determinism (`kit/05`): a night is a pure function of its seed and the player's inputs. No `Math.random`, `Date.now` or `performance.now` in anything that reaches a rule or a pixel. Seeded streams from `src/core/random.js`. Rules at 4 steps a second, bodies at 60.
- Every number the kit sets is read from `config/rules.json` or `config/showcase.json`. Do not hard-code one.
- The rules that were balanced are the rules that ship. A rules change that moves a win rate is shown, never silent.
- `?mode=capture` must draw exactly what it draws now: the quality team is judging stills from it. `npm run determinism -- --samples 2` and `npm run smoke` must still pass. Game screens, stand-in creatures and prompts must not appear in capture frames unless a take asks for them.
- A creature in view can always be seen. They never stop moving, except the Statue while lit. A catch is in the face, screaming, then black, then the title screen.
- Text on screen is plain words. The project is called Horror VR Game. No UI framework, no new package without saying so, nothing under GPL or AGPL shipped to the browser.
- Label what you report MEASURED, STATED or UNKNOWN. Never guess a number.
- Something you find yourself repeating gets three tries, then goes in your message as an open item and you move on.
- Never edit `references/approved/`. No file over 50 MB. Do not edit `kit/`.

## Commits and sending work

- Commit after each meaningful step: `git -c user.name="BrandonChurch93" -c user.email="200545962+BrandonChurch93@users.noreply.github.com" commit`, the message ending with the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once.
- At each finished step: `git fetch origin build && git merge --no-edit origin/build` (merge, never rebase), run your checks again, then `git bundle create night-NN.bundle origin/build..team/night` and send it to `/root` attached to a message. In the message: the commit hashes, what each does, the last lines of each check you ran, what you decided and why, what is open, and any `REQUEST:` lines.
- Send a finished step or a blocker at high priority. Send anything else at low priority, and no more than one short progress note every 30 minutes.
- Do not wait for an answer between steps. Keep going down the list.
