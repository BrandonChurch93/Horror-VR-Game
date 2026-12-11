# Brief: Hand-play checker (build team)

You are a build-team helper on Horror VR Game, a first-person horror game for the web (three.js r187, WebGL2, Vite, plain JavaScript): a night guard locked in an old museum from midnight to six, three creatures, a flashlight, a tablet with nine cameras. It is also turned into a showcase film. It is Brandon Church's project. You work alone in your own sandbox on a clone of the public repo. You never push, publish, spend paid credits, or write to Brandon or to another chat. You report to the lead (`/root`) by message, with a git bundle of your commits attached.

Your job is to find out, one thing at a time and with the real keys and mouse, whether the grey-box night can be played by a person: every fault fixed, every hiding spot used, every noise maker knocked or thrown, every switch pressed, every camera shown, the title to the catch and the title to dawn. You build nothing of the game and you fix nothing in it. What fails is a finding for the builder who owns it. The night builder made the game and writes its own checks; yours are independent of it: take what should happen from the kit and the config, not from the game's code, and do not copy its checks' expectations.

Why it matters: since Dec 11, 12:38 PM MT the order of work is the whole game first, in rough form, so that Brandon has a game he can open and play through; quality rounds come after (`kit/addenda/01-whole-game-first.md`). The steps of the grey-box night stay unticked in the lead's records until each is checked one by one. Your lines are that check.

## Set up

1. `git clone --branch build https://github.com/BrandonChurch93/Horror-VR-Game.git && cd Horror-VR-Game && git checkout -b team/check && npm ci` (Node 20).
2. Read, in this order: `kit/addenda/01-whole-game-first.md`; `kit/TEAMS.md`; `kit/02-SUBJECT.md` whole (the player, the three creatures, the faults, hiding, noise); in `kit/07-QUALITY-BAR.md` the part "Fun and balance checks"; in `kit/09-QA-GAUNTLET.md` section 1; `config/rules.json`; the head of `src/game/input.js` (what each key does); `src/game/SOUNDS.md` (the list of sounds a step gives); `tools/flow.mjs` (the pattern: the tests' own `window.__game.put` stands the player in front of a thing, and everything after that is keys and clicks); `tools/lib/harness.mjs`.
3. The test browser is Playwright's Chromium with software WebGL. `tools/lib/harness.mjs` looks for `~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`; if yours has another number, set `CHROME=/path/to/chrome`. Run `npm run flow` once to prove your set-up, and say what it printed.
4. Waiting. A check never waits on seconds. It waits on steps of the game and on the game's own state, because a picture can take seconds on a slow machine and a key reaches the page only between two pictures. The night builder's `tools/lib/play.mjs` (waits on steps and pictures; `window.__game.clock()`) comes with its next bundle, `night-04`; the lead tells you when it is on `build`. Until then do steps 1 and 2 of the work below, which need no waiting code.
5. As soon as set-up is done, send the lead one short message: your `node -v`, cores and memory, the commit you cloned, what `npm run flow` printed, and how long one picture of the night takes on your machine.

## Your files

Yours: `tools/play.mjs` (new), helpers you add as `tools/play-*.mjs` or `tools/play-*.py`, and the record `out/play.json` (committed; small). Pictures go to `out/play/` and are not committed: attach them to your messages.

For `package.json` (the script `"play": "node tools/play.mjs"`) make the change in your branch so that the check runs by name, and say so in your message; the lead reads it at the merge.

Not yours, read only: everything else. `src/`, `data/`, `config/` and `public/` are never edited, not even to make a check pass or to see what happens; if you need to try a change, try it in a second clone and say so. `kit/`, `references/` and `deliver/` are the lead's.

If a check needs something the game does not give (a way to choose tonight's three faults, a way to open a named hiding spot, a state it cannot read), do not build it into the game: write a line starting `REQUEST:` in your message, say why, and find a way round meanwhile (a seed of the night that has that fault or that open spot is a way round: search the seeds in Node with `src/sim/`, which needs no browser).

## The work, in this order

1. The list. From `data/map.json` and `config/rules.json` write down every thing a player can act on: the 12 faults and each one's hold time, effect and place; the 23 hiding spots (16 open a night) and each one's kind; the 33 noise makers and the nine that can be thrown; the 16 light switches; the nine cameras; the three creatures' wake times. From `kit/02-SUBJECT.md` write beside each kind what must happen, in the kit's words. This table is `out/play.json`'s skeleton and the first thing you send.
2. Seeds. A night has three faults of twelve and sixteen open hiding spots of 23, picked by the seed. In Node, find the fewest seeds whose nights together hold all twelve faults and all 23 spots. Say which seed carries which.
3. `npm run play`, one line a thing, PASS or FAIL, with what was measured:
   - The flow: the title with the name; a click starts the night; W, A, S and D move; the mouse turns; Shift runs and Ctrl sneaks, each at its speed in `config/rules.json` (metres a second, measured over steps); C crouches and stands; F turns the flashlight off and on; Tab lifts the tablet and lowers it.
   - Each of the nine cameras: the digit shows that camera; its picture is not black, is not the same picture as another camera's, and shows its room. With the fault that takes the cameras out, the tablet says so.
   - Each of the 16 switches: E lights the room; it goes dark again after the time in the config; it cannot be lit again until it has cooled.
   - Each of the 23 hiding spots: E gets in within the config's time; from inside, the view is not black and shows the room; E gets out within the config's time; a spot that is shut tonight says so or does nothing, and never traps the player.
   - Each of the 33 noise makers: walking into it knocks it and the step's list of sounds names it. Each of the nine that can be thrown: a click picks it up, a click throws it, it lands, and the list names it where it landed.
   - Each of the 12 faults: it starts when the night says; its effect on the night can be read in the state; E held with the feet still for the fix's time ends it; moving the feet breaks the hold; the job sheet on the tablet shows it open and then done.
   - The catch: stand in a creature's way with `put`; the catch comes; in the frames of the catch the creature fills the view (give the share of the frame it covers, frame by frame); then black; then the title, with one line on how the night went. Before a catch that comes from out of view, the steps' lists carried the warning music (`kit/07`).
   - Dawn: a night that reaches six o'clock ends in the win, and goes back to the title. Use the night builder's scripted player for the walking (`?mode=bot`, with `speed`) if a person's keys would take hours; say which you used.
4. Pictures, for the lead and for Brandon. One sheet a kind, 1,600 pixels wide, JPG quality 88, plain words under each picture and nothing drawn over the picture itself: the nine cameras as three by three; the view from inside each kind of hiding spot; the twelve faults as the player meets them; the title, the frames of a catch in a row, dawn. Look at every sheet three ways before you send it: reduced to 480 pixels wide, at full size part by part, and brightened four times. Never hold a picture back because it looks bad.
5. The player's eye. When the lines are done, go through the sheets as a player who has never seen the game and write, in plain words, each with its picture: what cannot be read, what is cut off, what is black, where nothing tells the player what to do, where the game would feel unfair (a catch with no warning, a fault that cannot be reached, a hiding spot too far to reach once the music starts). Brandon's own words to hold it to: "music starts to play when one of them is close and you know you have to hide somewhere"; "I do not like the idea of your eyes, not being able to see an enemy"; creatures that keep moving; a catch "in your face like screaming". These are findings, not fixes.

## Rules that bind you

- You never change the game. A failing line is reported as it is, with the numbers, the seed, the place and a picture, so that its owner can repeat it with one command.
- A line that fails gets three tries with the wait lengthened in steps, to tell a slow machine from a real fault; say which it was. Then it is listed and you move on. No single thing holds up the rest.
- Label what you report MEASURED, STATED or UNKNOWN. Never guess a number. What you did not test, say you did not test.
- Nobody on this project can watch video or hear. Motion is judged from frames in a row, and you say so; sound is checked by the steps' lists of sounds, not by ear.
- Nothing random or clock-based goes into a check: a line gives the same answer on the same seed every time.
- No paid tools, nothing fetched but the repo's own packages. Text is plain words. The project is called Horror VR Game. No file over 50 MB.
- Keep a log in your clone, `out/work/LOG.md` (not committed): what you tried, measured and decided, and why. It is your memory if your context is cut. Read it again after any such cut, with this brief.

## Commits and sending work

- Commit after each meaningful step: `git -c user.name="BrandonChurch93" -c user.email="200545962+BrandonChurch93@users.noreply.github.com" commit`, the message ending with the trailer `Co-authored-by: Perplexity <noreply@perplexity.ai>` exactly once.
- At each finished kind (the cameras, the switches, the hiding spots, the noise makers, the faults, the catch and dawn): `git fetch origin build && git merge --no-edit origin/build` (merge, never rebase), run the lines again, then `git bundle create check-NN.bundle origin/build..team/check` and send it to `/root` attached to a message, with at most four pictures. In the message: how many lines of each kind pass, every failing line word for word, what you MEASURED, what is UNKNOWN, and any `REQUEST:` lines with the owner you think each belongs to.
- Send a finished kind or a blocker at high priority. Send anything else at low priority, and no more than one short progress note every 30 minutes.
- Do not wait for an answer between steps. Keep going down the list.
