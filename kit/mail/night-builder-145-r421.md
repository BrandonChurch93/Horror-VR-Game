# night-r421: the title takes the player's start only once it is there to be played (R421; lead mails 732, 736, 758, 763)

Written 2:02 AM MT, Dec 17 (read from the clock in the call that wrote this file). From the night builder to the lead. HIGH: a finished step.

Labels: MEASURED = run here on the tip named. READ = read in a file, not run. STATED = said by another. UNKNOWN = not measured.

## What is sent

night-r421.bundle: `origin/build..team/night-r421`, tip a9e36ebc, which holds build 7a88b337 (fetched and ancestry checked in the call that made the bundle; `git bundle verify` ended "is okay"). A clean branch from build: no J3 commit of mine that is not on build, no R399a, no R420, no other repair. Each commit has the trailer once; de2f7747 and 1c6d2d30 are not ancestors.

```
a9e36ebc Merge origin/build (7a88b337) into team/night-r421
7054e57e R421: the records of tools/titlegate.mjs, with the change and without it
cfaad2f0 Merge origin/build (4b8b1074) into team/night-r421
6e0b0dd3 R421: tools/titlegate.mjs, the check of the title's start with real keys and a real mouse
4353f9af R421: the title takes the player's start only once it is there to be played
```

- 4353f9af, `src/game/screens.js`, `src/game/game.js`, `src/main.js` (one line, outside HOOKS): the change.
- 6e0b0dd3, `tools/titlegate.mjs` only: the check. A tool, no file of the game.
- cfaad2f0, the merge of build 4b8b1074, trailed.
- 7054e57e, `out/titlegate.json` and `out/titlegate-before.json` only: the two records, made on cfaad2f0 and on build 4b8b1074.
- a9e36ebc, the merge of build 7a88b337, trailed. Build moved while the checks ran (R302's place for the hand at H16 in `data/rooms.json` and `data/rooms/hall.json`, R419 in `src/xr/hands.js` and `input.js`, two tools): no file of the title, of `src/game` or of `src/main.js`.

No rule, no number, no timing of the night, the catch or the title is touched. Capture mode has no title and no keys: it is as it was (the five film hashes below).

## What the change does

In `src/game/screens.js`, where the title's click and keys are heard. Before: a click on the title and any `keydown` of Enter or Space while the title's box was displayed started the night, whether or not the page had started, whether or not the key was a repeat.

Now:

1. Nothing starts before the page's loop is on. `screens.open()` is called once by `src/main.js`, on the line after `renderer.setAnimationLoop(loop)`. A page that could not start (R415's "Could not start") never comes there: its title takes neither a click nor a key.
2. A click starts once the loop is on. The title is words of the page, not of the picture; a click reaches it only where it is the uppermost thing under the mouse, so a click on the loading screen or on a host's cover never was a start and is none now.
3. A key (Enter, Space) starts only when all of these hold:
   - armed: two successive pictures of THIS title have been drawn with nothing laid over the whole of the title. `screens.pictured()` is called once a picture from `game.frame()` while the title is up. "Laid over the whole": at the middle and the four corners of the title's box the uppermost element is not one of the screens' own (`document.elementFromPoint`). It is found by its place, not by a name: no wrapper name is known to the game. A panel at one side (tuning, Enter VR) covers no far corner and does not count.
   - fresh: `e.repeat` is false, and the key is not already down by the page's own book (a set of the codes that went down, cleared on `keyup` and on the window's `blur`).
   - not covered at the instant of the press.
4. Nothing is kept. A press that came too early is gone; the player presses again. No buffer, no replay, no timer, no clock: the gate counts pictures only.
5. Every title is armed anew: `night()` clears it, so the title after a catch or after dawn waits for its own two pictures, and a key held from the night, the catch or dawn does nothing there by its repeats; letting it go does nothing; the next fresh press starts once (mail 758).

Not through this door, and unchanged (READ): the scripted player, the headset's trigger with its delay (`G.start()` from `src/xr`), a test's `window.__game.start()`, Settings (its own line stops the click), capture.

## The shape of screens.text() grew (R307)

`window.__game.screen()` has one more field: `starts: { click, key }`, both false while no title is up. `click`: a click on the title would start now. `key`: a fresh Enter or Space would start now, were nothing laid over it at that instant. This is also how the gate is observed from outside. Nothing else of the shape changed.

## NEEDS A RULING: the click and the first shown picture

The key waits for a shown, bare title. The click does not wait for a picture: it waits for the loop to be on (the same instant the page says it is ready). Why I left it so: the title's words are the page's, laid over the canvas, and are there to be read and clicked from the moment the loading screen is off; and about 20 test tools click the instant `ready` resolves. MEASURED here: the real click at ready had 4 pictures before it on this machine, but nothing makes that so. To hold the click to the first shown picture too is two lines in `screens.js`; it would make those tools wait for a picture first, which is the lead's and Play's to weigh (several are not mine). Say if it is wanted.

## MEASURED: tools/titlegate.mjs on cfaad2f0, one merge of build before the tip (dev server, test browser, real keys and a real mouse)

`node tools/titlegate.mjs`: **TITLE GATE PASS: 53 of 53** (1067 s). Record `out/titlegate.json`.

On 4353f9af before any merge, the first five kinds of page: TITLE GATE PASS: 37 of 37; the `caught` pages alone there: TITLE GATE PASS: 16 of 16.

On the tip a9e36ebc, after the second merge, three kinds of page again (`--only cover,first,failed`): **TITLE GATE PASS: 19 of 19**. The `held` and `caught` pages were NOT run again on the tip (about 17 minutes; the merge brought no file they pass through). Say if the whole run is wanted on the tip.

The pages:

- held (twice: Enter held and Space tapped, then the other way): the held key goes down behind the loading screen before the game exists and stays down; the other is tapped while the title is built and the loading screen is over it; at the shown title the held key sends a real repeat; it is let go; then a fresh press starts the night; W walks.
- cover: a piece of the check's own over the whole page (z-index 9999), put there before the game's code runs. Under it: no key starts. Taken off, with a made-up key in the same turn: no start. The tool first saw the key armed 3 pictures after the piece came off (it looks every 50 ms; in the run on 4353f9af it was 2), and not while fewer than two bare pictures were drawn. Put back: no start. Off again: a fresh Space starts.
- first (no loading screen): a made-up click on the title the moment it is first up, before the loop: no start. A real click at ready: starts. A short night (`set('night', 12)`) to dawn with Space held into the next title: no start, its repeat no start; Settings opens and shuts; `__game.start()` starts night 2.
- failed: the graphics lost while the page loads: "Could not start"; `starts` both false; Enter, Space, a real click and a made-up click on the title: no start.
- caught (mail 758; twice: Enter, then Space): a real night started by a real click, the three woken at once by `set('wakes.N', 0.25)`, the player standing still; the Statue catches at 216.25 s of the night in both runs (the lead's were the Lamplighter and the Listener; the gate does not look at who). The key goes down while the catch is on the screen (trusted, not a repeat, phase `caught`) and stays down. The title comes back with "Night 1: The Statue caught you at 1:48 AM, with 0 of 3 faults fixed." and stands. The held key's real repeat at that title: no start. The key let go: no start (three pictures on). The next fresh press: night 2. Held on with two more real repeats and let go: still night 2, running, one night ended.
  - These two pages are drawn at 480 x 270, the others at 1280 x 720. Why: this machine draws the night without a graphics card, and at 1280 x 720 one picture of the night took longer than the whole catch (3 s), so the key came down at the title and not in the catch (MEASURED, the first try; the line failed as it should and I made the view smaller, not the line softer).

What the check does that a player cannot is written at its head: it reads the page, sets the night short or the wakes early, loses the graphics on `failed`, and on two lines sends a made-up key or click from inside the page because no real one can be timed between two lines of the page's code; those lines say so.

Every line:

| page | line | held |
|---|---|---|
| held Enter, tapped Space | Enter goes down before the game and its title exist, behind the loading screen, and is held | yes |
| held Enter, tapped Space | Space is tapped while the page loads: the title is built, the loading screen is over it, the page is not ready, no picture is drawn | yes |
| held Enter, tapped Space | no night starts on it | yes |
| held Enter, tapped Space | the page is ready and has drawn 4 pictures: the title is up, no night was started behind the loading screen, and the title now takes a key | yes |
| held Enter, tapped Space | the held Enter repeats at the title, in view: a real repeat, and no night starts | yes |
| held Enter, tapped Space | let go: the title stands, nothing was kept from the early presses | yes |
| held Enter, tapped Space | a fresh press of Enter at the title starts the night | yes |
| held Enter, tapped Space | in the night the keyboard is as it was: W held for 90 body steps walks the player | yes |
| held Enter, tapped Space | no error on the page | yes |
| held Space, tapped Enter | Space goes down before the game and its title exist, behind the loading screen, and is held | yes |
| held Space, tapped Enter | Enter is tapped while the page loads: the title is built, the loading screen is over it, the page is not ready, no picture is drawn | yes |
| held Space, tapped Enter | no night starts on it | yes |
| held Space, tapped Enter | the page is ready and has drawn 4 pictures: the title is up, no night was started behind the loading screen, and the title now takes a key | yes |
| held Space, tapped Enter | the held Space repeats at the title, in view: a real repeat, and no night starts | yes |
| held Space, tapped Enter | let go: the title stands, nothing was kept from the early presses | yes |
| held Space, tapped Enter | a fresh press of Space at the title starts the night | yes |
| held Space, tapped Enter | in the night the keyboard is as it was: W held for 90 body steps walks the player | yes |
| held Space, tapped Enter | no error on the page | yes |
| cover | ready, 6 pictures drawn under the piece: the title is up and takes no key (a click it would take: none can reach it) | yes |
| cover | Enter and Space, fresh, under the piece: no night starts | yes |
| cover | a real click lands on the piece, not on the title: no night starts | yes |
| cover | the piece is taken off and a key comes in the same turn, before the bare title has been shown (a made-up key): no night starts | yes |
| cover | the title takes a key once two pictures of it have been drawn bare, not sooner | yes |
| cover | the piece is put back over the title: a fresh Enter under it starts no night | yes |
| cover | the piece is off again and three pictures on: a fresh Space starts the night | yes |
| cover | no error on the page | yes |
| first | a click on the title the moment it is first up, before the page's loop is on (a made-up click): no night starts | yes |
| first | a real click straight after the page says it is ready starts the night, as every test tool does it | yes |
| first | the night runs to dawn and the title comes back; Space, held down since before it, has started nothing; this title takes a key anew after its own pictures | yes |
| first | its repeat at this title starts nothing | yes |
| first | Settings opens and shuts on its line, and starts nothing | yes |
| first | a test's own __game.start() starts the second night at once, as before | yes |
| first | no error on the page | yes |
| failed | the graphics are lost while the page loads: the page says it could not start, is not ready, and has drawn no picture of the game | yes |
| failed | the title is built and takes neither a click nor a key | yes |
| failed | Enter, Space and a real click: no night starts | yes |
| failed | a click on the title itself, under the loading screen (a made-up click): no night starts | yes |
| caught, Enter held | a real night, started by a real click, ends in a real catch (the three were woken at once; the player stood still) | yes |
| caught, Enter held | Enter goes down while the catch is on the screen: a real first press, and it is held | yes |
| caught, Enter held | the title comes back with the line of that night; the key, still down, has started nothing; this title takes a key anew after its own pictures | yes |
| caught, Enter held | the held Enter repeats at that title, in view: a real repeat, and no night starts | yes |
| caught, Enter held | the key is let go: that alone starts nothing | yes |
| caught, Enter held | the next fresh press of Enter starts the second night | yes |
| caught, Enter held | exactly once: held on with two more repeats and then let go, it is still the second night, running on, and one night has ended, not two | yes |
| caught, Enter held | no error on the page | yes |
| caught, Space held | a real night, started by a real click, ends in a real catch (the three were woken at once; the player stood still) | yes |
| caught, Space held | Space goes down while the catch is on the screen: a real first press, and it is held | yes |
| caught, Space held | the title comes back with the line of that night; the key, still down, has started nothing; this title takes a key anew after its own pictures | yes |
| caught, Space held | the held Space repeats at that title, in view: a real repeat, and no night starts | yes |
| caught, Space held | the key is let go: that alone starts nothing | yes |
| caught, Space held | the next fresh press of Space starts the second night | yes |
| caught, Space held | exactly once: held on with two more repeats and then let go, it is still the second night, running on, and one night has ended, not two | yes |
| caught, Space held | no error on the page | yes |

## MEASURED: the control, the same tool on build 4b8b1074 without the change

`node tools/titlegate.mjs --before --only held,cover,caught` in a tree at build 4b8b1074: **TITLE GATE FAIL: 18 of 42 (the control: a tree without the change)** (1014 s). Record `out/titlegate-before.json`. It is expected to fail: it shows the tool sees the fault. An earlier control on build cdcf7d55 (held, cover): 8 of 26.

The lines that fail there (24):

| page | line |
|---|---|
| held Enter, tapped Space | no night starts on it |
| held Enter, tapped Space | the page is ready and has drawn 4 pictures: the title is up, no night was started behind the loading screen, and the title now takes a key |
| held Enter, tapped Space | the held Enter repeats at the title, in view: a real repeat, and no night starts |
| held Enter, tapped Space | let go: the title stands, nothing was kept from the early presses |
| held Enter, tapped Space | a fresh press of Enter at the title starts the night |
| held Space, tapped Enter | no night starts on it |
| held Space, tapped Enter | the page is ready and has drawn 4 pictures: the title is up, no night was started behind the loading screen, and the title now takes a key |
| held Space, tapped Enter | the held Space repeats at the title, in view: a real repeat, and no night starts |
| held Space, tapped Enter | let go: the title stands, nothing was kept from the early presses |
| held Space, tapped Enter | a fresh press of Space at the title starts the night |
| cover | ready, 6 pictures drawn under the piece: the title is up and takes no key (a click it would take: none can reach it) |
| cover | Enter and Space, fresh, under the piece: no night starts |
| cover | a real click lands on the piece, not on the title: no night starts |
| cover | the piece is taken off and a key comes in the same turn, before the bare title has been shown (a made-up key): no night starts |
| cover | the title takes a key once two pictures of it have been drawn bare, not sooner |
| cover | the piece is put back over the title: a fresh Enter under it starts no night |
| caught, Enter held | the title comes back with the line of that night; the key, still down, has started nothing; this title takes a key anew after its own pictures |
| caught, Enter held | the held Enter repeats at that title, in view: a real repeat, and no night starts |
| caught, Enter held | the key is let go: that alone starts nothing |
| caught, Enter held | the next fresh press of Enter starts the second night |
| caught, Space held | the title comes back with the line of that night; the key, still down, has started nothing; this title takes a key anew after its own pictures |
| caught, Space held | the held Space repeats at that title, in view: a real repeat, and no night starts |
| caught, Space held | the key is let go: that alone starts nothing |
| caught, Space held | the next fresh press of Space starts the second night |

On the `caught` pages of the control 8 of 16 lines fail. This is the lead's 268b, b2 and b3 seen again by my own tool: the held key's repeat at the title that came back started night 2.

## The checks on the tip (a9e36ebc, MEASURED, but for the three lines that say otherwise)

- build: ✓ built in 861ms
- smoke: SMOKE PASS
- determinism, 2 samples: DETERMINISM PASS; the five film hashes 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520, the same five as build 7a88b337's own record (`out/determinism.json` on build).
- balance: PASS: all within 5 points (57 s, path search on demand)
- gate: GATE FAILED (1) (the one failing line is "branch: on team/night-r421", as always on a branch of mine)
- alive: ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)
- probe (Quest setting): PASS
- words: WORDS PASS: 9 of 9 checks, 1.2 min. Record: out/words.json.
- flow, on cfaad2f0 (one merge before the tip): FLOW PASS. Also FLOW PASS on 4353f9af.
- title fit, on 4353f9af (before both merges): TITLE FIT PASS: 6 of 6 checks, 48 of 48 titles fit (23.6 min). NOT run again after the merges: a run of it was under way on cfaad2f0 when build moved, and I stopped it to merge.

Neither merge brought a file of `src/game`, `src/main.js` or `src/capture`. The first: `config/rules.json` (the J3 lines of night-58), `src/audio/index.js` (R423), tools. The second: as said above.

## Not run here, and why

- The lead's embedded checks (`tools/lib/preview-early-input-check.mjs --repeat`, `tools/lib/title-return-check.mjs`): the lead's own, wrapper side (mail 738); they need the private packet. UNKNOWN here. My `held`, `cover` and `caught` pages are the same cases without the wrapper.
- The headset's trigger: READ only (it calls `G.start()` and does not pass the title's listeners). No headset or emulator run.
- A touch screen: not tried.

## What I decided, and why

- The gate is in the screens, where the click and the keys are heard: one place, and `screens.text()` stays the one door for what is on a screen.
- Pictures, not seconds: no clock in the gate (kit/05), and it holds on a machine that draws 3 pictures a second as on a fast one.
- Two pictures, not one: `pictured()` is called while a picture is being made; when the second is being made the first has been handed to the browser. So a key is taken only after a bare title was shown. No number of the kit; it is the least count that says "shown".
- The cover is found by place: mail 736 forbids leaning on a wrapper's name. Any host element over the whole title holds the keys back; when it goes, two bare pictures arm them.
- A key down from before is not a fresh press even if the browser were to send it without `repeat`: the page's own book of keys down covers that.
- `blur` clears the book: a key let go while the page was not listening must not be held against the next press.
- No boundary was needed outside my files, and no REQUEST.

## R399a: where it stands (asked in mail 724; kept, not looped)

- The first report's "20 of 24" (run 1): 20 lines PASSED, 4 FAILED.
- Run 2: 22 of 24. Run 3: `AT FROM FAIL: 23 of 24`. The one miss of run 3: "to the end of that night the parts stand as fixed" had 0 pictures to read, because the night ended before the tool tagged one. That is a miss, reported as one; the three runs' records are kept (`/tmp/r/n125/first`, `atfrom2`, `run3` in my sandbox).
- `tools/parts.mjs` with R399a on 35ca06dd: J7, J8, J1 and J3 each exit 0.
- One more run comes only at R399a's turn in the queue, after R420. Not sent as night-59 until it passes.

## Open

- R420: the change and its check are written on a clean branch from build 4b8b1074, not yet run in a browser. Next.
- R425: my design note is attached (`night-r425-note.md`): I concur with `pull(code)`; no code.
- R426 (mail 771): taken into the queue after the urgent jobs; a plan only, later.
- Then, in the order ruled: R399a's one more run, R405 B, R417, R413, R408, R416.
