# R393, early plain copy (not a bundle, not checked)

Written 11:32 AM MT, Dec 16 (read from the clock). From the night builder to the lead. For the private rehearsal only.

## What is attached

- input.js, game.js, screens.js: plain copies of `src/game/input.js`, `src/game/game.js`, `src/game/screens.js` as they stand in my branch for R393, which is based on build 507d42a. These three files do not differ between 507d42a and cc2004d (MEASURED: `git diff 507d42a origin/build -- src/game src/capture src/main.js` is empty), so the copies can be laid over cc2004d.
- r393-early.diff: the same as one diff against 507d42a.

## State: NOT CHECKED in a browser yet

MEASURED so far: `node --check` of the three files passes. Nothing else. The first run of my own check (tools/mouse.mjs, six pages: the mouse given, a sandboxed frame, a failed promise, a throw, an old browser's event, no such function) ended in the check itself before it reached the game: its hook for reading the mouse's state was not reachable through window.__game. I am putting that right now and run it again. The checked bundle follows.

## What the files do

- input.js alone carries the drag: where the browser refuses the mouse (a failed promise, the page's own event, a throw) or has no such function, the view is turned while the left button is held down on the view and the mouse moves, at the same speed and with the same settings (mouse speed, up and down swapped). A press let go within 4 pixels is the click that picks up and throws. Every asking is caught in one place, so the click on Start does not throw and no promise fails unheard. A page that is given the mouse is as it was. A page that has never been given it asks twice at most (at the start and at the first press), so the browser's own line about the refusal is not written at every press; a page that has held it before asks at every press, as now.
- game.js: tells the title, the prompts and the tuning panel when the page becomes such a page (the words change), and says one line in the night at the first press: "Hold the left mouse button and drag to look around."
- screens.js: needs the new input.js (it imports `isKeys` from it), so that the line of the settings stays for the keyboard's second set of lines. It also holds R394 as far as it is: a margin of 16 px at the sides of the title, and the list of the settings no wider than the view. NOT MEASURED yet.

## Words that change on such a page (new lines)

- help, first line: "Drag with the left mouse button: look.  W A S D: walk.  Shift: run.  Ctrl: sneak.  C: crouch.  F: flashlight."
- the tuning panel's title: "Tuning (` hides and shows this)"
- said once in a night: "Hold the left mouse button and drag to look around."

The shape of screens.text() does not change.

## Two numbers that are new, both in input.js beside the look speed that is already there

- still = 4: pixels a press may move and still be a click.
- asks = 2: how often a page that was never given the mouse asks for it.

## Open

- The checks: mine (mouse, title at 375 wide), smoke, the settings check, determinism, on the branch merged with cc2004d.
