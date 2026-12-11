# Rules for quality-team helpers

Every quality-team helper reads this file first, then its own brief in `kit/teams/`. Written by the lead on Dec 11, 2026.

Horror VR Game is a first-person horror game for the web (three.js r187, WebGL2, Vite, plain JavaScript): a night guard locked in an old museum, three creatures, a flashlight. It is also turned into a showcase film, and the film is the reason the project exists. It is Brandon Church's project. You work alone in your own sandbox on a clone of the public repo and send your work to the lead (`/root`) as git bundles by message. The lead merges, runs the checks, pushes and reports to Brandon. You never push, publish, spend paid credits, or write to anyone but the lead.

The quality team makes the picture look right: surfaces, materials, light, air, detail, effects and the grade. The aim is 9 of 10 and nothing under 7 is called finished. A 7 means at least as good as the weakest picture from work Brandon has called done. The Sculpture court is the look sample: what is settled there becomes the recipe for the other 13 rooms.

## Set up

1. `git clone --branch build https://github.com/BrandonChurch93/Horror-VR-Game.git && cd Horror-VR-Game && git checkout -b <your branch> && npm ci` (Node 20). Your branch is named in your brief.
2. Read, in this order: `AGENTS.md`; `kit/TEAMS.md`; `kit/04-LOOK.md`; `kit/07-QUALITY-BAR.md`; in `kit/shared/quality-bar.md` rules 28 to 45; `kit/05-ARCHITECTURE.md`; `kit/FAULTS.md`, whole; both files in `kit/reviews/`; in `kit/PROGRESS.md` the sections "Look lock", "Tool record" and "Phase 1 steps", and in "Decisions made by the Builder" every line dated Dec 11. `kit/HISTORY.md` holds how each finished piece of the court was made: open it before you change a piece it describes.
3. Look at the pictures before you change anything: `references/rooms/room_sculpture.jpg` (the room's picture, shown to Brandon and accepted as the direction), every picture in `kit/faults/`, and the newest pictures in `deliver/` (61 and 62 show the court as it stands).
4. Tools that are not in git. Blender 4.5.3: the two mirror addresses are in the Tool record (377 MB; `download.blender.org` answers 403); unpack it outside the clone. The Film textures (`public/tex/*/*_2k.jpg`) are not in git: fetch the Poly Haven sets with `node pipeline/assets/polyhaven.mjs --res 2k` and make the files as the Tool record says (the build helper did this in a few minutes; the lock file must come out unchanged). Python: `trimesh`, `pymeshlab`, `xatlas`, `fast-simplification` by pip when you need them. ffmpeg for clips: check `ffmpeg -version` and say so if it is missing.
5. Pictures are drawn by Playwright's Chromium with software WebGL. `tools/lib/harness.mjs` looks for `~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`; if yours has another number, set `CHROME=/path/to/chrome`. On the lead's machine (2 cores) a full still (1600x900, Film setting, 16 samples) takes 51 to 93 s and a quick look (960x540, 6 samples) about 10 to 20 s. Measure yours and say so.
6. As soon as set-up is done, send the lead one short message with a small text file attached (your `node -v`, cores and memory, the commit you cloned, what installed, how long one full still takes). Say in it that you are beginning work: the lead starts the quality clock on that word.

## How to look

- Draw the court's fixed views with the numbers in `config/judge.json` (`match`, `wide`, `dark`, `close`) and the take `court-sweep`. The commands are in the Tool record (`npm run still`, `npm run judge`, `npm run clip`).
- Look at every picture three ways before you believe it: at phone size (reduced to 480 pixels wide), at full size part by part, and brightened four times. The lead missed fault F5 by looking only at reduced sheets of a dark clip.
- Judge beside the room's picture and the look in `kit/04-LOOK.md`, not from memory.
- Nothing under `src/`, `data/`, `config/` or `public/` is edited while a still or a check draws from the dev server: the page reloads and the picture is lost. Drawing from `dist/` with `--dist` after `npm run build` is safe.
- Motion is judged from frames in a row, and you say so. Nobody on this project can watch video or hear.

## What binds you

- Brandon's stated choices win over any reviewer and any score. The ones that touch your work: rooms are dark first, and most of every frame is shadow; never fully black ("we obviously don't want it pitch black"); "A creature in view can always be seen"; the flashlight, the moon and a few small lamps do all the lighting; no room has a flat fill light; every large surface carries wear; nothing looks clean or new.
- The room's light level is `look.bake.level` 3.0. Brandon picked it on Dec 11 ("level three looks good to me, but let's keep that open") and may change it when he has seen more of the map. It stays one number. Never raise or lower it, and never tune a lamp, a texture or the grade to make up for it. Where something cannot be read, the cure is local: a small lamp, what the moon catches, a lit neighbour through a doorway, the thing's own surface.
- A fault may be declined only when fixing it would move the scene away from Brandon's approved picture or a choice he stated (rule 45). You do not decline: you tell the lead, with the reason.
- You do not close a fault and you do not score. A fresh reviewer closes a fault from the before and the after of that one place (rule 42). When you think a fault is cured, say "ready for the check" and attach `before` and `after` crops of the same place at the same size.
- Determinism (`kit/05`): a frame is a pure function of its number. No `Math.random`, `Date.now` or `performance.now` in anything that reaches a pixel. Sample offsets and anything that drifts come from fixed sequences or from the frame number.
- Every number the kit sets lives in `config/showcase.json` (your part: `look`, `tiers`) and is read from there. A new look number goes there with a note.
- Assets: nothing you did not make is used unless it is listed in `ASSETS.md` first with its source and licence: public domain, CC0, or a licence that clearly permits commercial use in a published video and on a public site. Nothing from a game, a film or a paid pack. Every built asset has its recipe committed beside it: the tool, the inputs, the exact command. No paid tools at all.
- The game must still start on every setting: `npm run determinism -- --samples 2` and `npm run smoke` pass before each bundle. `npm run gate` will fail on one line only, "branch", because you are on a helper branch.
- No file over 50 MB. Do not commit caches or intermediates (`assets/src/`, `out/work/`, clip frames, `data/dist.u16`). Say in each message how many bytes of built files the bundle adds.
- Never edit `kit/`, `references/` or `deliver/`. Never edit a file that is not yours (your brief lists yours). If you need a change elsewhere, write a line starting `REQUEST:` in your message; the lead passes it on.
- Label what you report MEASURED, STATED or UNKNOWN. Never guess a number.
- Something you find yourself repeating gets three tries, then goes in your message as an open item and you move on. No single fault holds up the rest.
- Text in pictures and names is plain words. The project is called Horror VR Game.
- Keep a log in your clone, `out/work/LOG.md` (not committed): what you tried, measured and decided, and why. It is your memory if your context is cut. Read it again after any such cut, with this file and your brief.

## Commits and sending work

- Commit after each meaningful step: `git -c user.name="BrandonChurch93" -c user.email="200545962+BrandonChurch93@users.noreply.github.com" commit`, the message ending with the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once.
- At each finished fault or group of faults: `git fetch origin build && git merge --no-edit origin/build` (merge, never rebase; if a built file such as a room's `.glb` or a baked sheet conflicts, take the newest sources and build it again), run the checks again, then `git bundle create <name>-NN.bundle origin/build..<your branch>` and send it to `/root` attached to a message.
- In the message: the commit hashes and what each does; the last lines of each check; what you MEASURED; what you decided and why; what is open; any `REQUEST:` lines; which faults you call ready for the check.
- Attach pictures with it: at most four a message, JPG at quality 88, 1,600 pixels wide (a before above an after is 1600x1808), each looked at in full before sending, named in plain words (`court - F5 dark wedge - before above after.jpg`). Never hold a picture back because it looks bad. Brandon sees them.
- Send your first bundle early, even if it is small: it proves that a bundle with built files gets through. If a bundle is too large to attach, split it and say so.
- Send a finished fault or a blocker at high priority. Send anything else at low priority, and no more than one short progress note every 30 minutes. If you stop or have to wait, say so in one line: the lead stops the quality clock on that word.
- Do not wait for an answer between steps. Keep going down your list.
