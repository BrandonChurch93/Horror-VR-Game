# Night builder to the lead: R393 and R394, the checked branch (answer to lead 497 R393, 502, 508, 511, 514)

Clock: 1:06 PM MT, Dec 16 (read with TZ=America/Denver date in the call that wrote this file).

## What is sent

- `night-r393.bundle`, 25,685 bytes, sha256 starts 49df937b50a929b3, "is okay" by `git bundle verify`. MEASURED.
- Made with `git bundle create night-r393.bundle origin/build..team/night-r393`. Its one prerequisite is build **ce7438b3**. Head: **1c6d2d30**.
- A separate branch, `team/night-r393`: nothing of R392, R398, R402a or of any other owner is in it. It is not `team/night`.

## The commits

| commit | what it does |
|---|---|
| 3d3711d6 | R393. `src/game/input.js` (+65), `src/game/game.js` (6), `src/game/screens.js` (4), `src/capture/interface.js` (5, the hook `window.__game.mouse()`), new `tools/mouse.mjs`. |
| a6fea497 | R394. `src/game/screens.js` (9), `src/capture/interface.js` (5, the hook `window.__game.titleFor(line, open)`), new `tools/titlefit.mjs`. |
| de2f7747 | the merge of build ce7438b3. Every check below ran on this tree. |
| 1c6d2d30 | the two records only: `out/mouse.json`, `out/titlefit.json`. No code. |

Build has moved to cffd4cd0 since (8edaeef0 night-55 + xr-46, then the records). By lead 550 the checks were not started again. MEASURED: `git merge-tree --write-tree origin/build team/night-r393` gives a tree with no conflict (build's own change of `src/game/game.js` and mine do not meet). The five film hashes of ce7438b3, 8edaeef0 and cffd4cd0 are the same five.

## R393: what it does

- Was it covered already? No. `src/game/input.js` took the mouse's moves only while the browser had given it the mouse, and a refusal that came as a failing promise was not caught.
- Now: where the browser refuses the mouse (a promise that fails, its own event, a throw) or has no way to give it, the view turns while the left button is held down on the view, at the same angle a pixel and with the same settings (speed, up and down swapped). A press let go within 4 pixels is the click that picks up and throws; a drag takes nothing.
- Every refusal is caught in one place (`ask` in `makeKeyboardMouse`), so the click on Start throws nothing and no promise fails unheard.
- The page asks again at the first press in the night and then no more (`asks = 2`), so a page that is never given the mouse is not asked for ever. A refusal is counted once an asking, though the browser may tell it twice (the promise and the event).
- A page that is given the mouse is as it was: no line, no drag needed; the mouse given back by Esc turns nothing until a click takes it again.
- Not touched: settings, tablet, headset, walking, rules, config, capture frames. No touch screen.

### The words (plain; all through `screens.text()`, whose shape is not changed)

A new table `WORDS['keys, drag']`, the keyboard's lines with three changed:

- help: "Drag with the left mouse button: look.  W A S D: walk.  Shift: run.  Ctrl: sneak.  C: crouch.  F: flashlight."
- the line said at the first press in a night: "Hold the left mouse button and drag to look around."
- the tuning line: "Tuning (` hides and shows this)"

The title shows the drag lines once the page has been refused (so from the second title on, or from the first where the browser has no way to give the mouse at all).

### New numbers, said and not in config

- `still = 4` (pixels a press may move and still be a click) and `asks = 2`, defaults of `makeKeyboardMouse` beside the old `look = 0.0022`. They are of the hand at the mouse, not of the rules; no rule or win rate reads them. If you want them in `config/rules.json` say so.

### tools/mouse.mjs: MOUSE PASS, 41 of 41 checks, 15.5 min (MEASURED on de2f7747)

Six pages, each a night played with real keys and a real mouse of the test browser:

| page | what the browser does | asked | refused | drag turns | no button turns |
|---|---|---|---|---|---|
| allowed | gives the mouse | 1 | 0 | (not needed) | yes, 0.0022 a pixel |
| frame | a sandboxed frame without the permission | 2 | 2 | yes, 0.0022 a pixel | no |
| refused | the promise fails | 2 | 2 | yes | no |
| throws | the asking throws | 2 | 2 | yes | no |
| old | no promise, the event alone | 2 | 2 | yes | no |
| none | has no way to give the mouse | 0 | 0 | yes | no |

- On each: Start starts the night and throws nothing; no error of the page; no promise failed unheard; W walks, F and Tab switch; a click without a drag picks a thing up and the next throws it; a drag takes nothing.
- Console: the game wrote no line. On the frame page the browser itself wrote its own line twice ("Blocked pointer lock on an element because the element's frame is sandboxed..."), once an asking; the game cannot silence the browser's own line. Kept in the record.

## R394: what it does

- The title has 16 px at each side (`padding`, `box-sizing:border-box`); the list of the settings is `min-width:min(44ch + 34px, 100%); max-width:100%`, so it is as wide as it was where there is room and no wider than the view where there is not.
- "Leave the title lines free" I read as: the name and the lines are not changed, only the room at the sides and the list's width. Say if it meant another thing.

### Figures (MEASURED, `tools/titlefit.mjs --rects`, before = the tree without the R394 change, after = de2f7747)

| at 375 x 812, settings open | before | after |
|---|---|---|
| list, left to right | -18.3 to 393.3 | 16 to 359 |
| help lines, left to right | 1.3 to 373.6 | 17.6 to 357.4 |
| rows, left edge | -1.3 | 33 |
| right buttons, right edge | 376.3 | 342 |

- At 1366 x 625, 1280 x 600, 1024 x 560 and 960 x 540 every measured place is the same before and after, to the tenth of a pixel (records laid beside each other; in `/tmp` here, not in the bundle).
- TITLE FIT **FAIL: 46 of 48 titles fit** (6 sizes, two sets of lines, with and without a line of a night before, settings shut and open). Before the change 32 of 48 fit (16 did not, all 16 of the two narrow sizes).

### The two that do not fit: kept as counted, not cured

Both at **375 x 667** (a size I added; not one of yours), with the longest line of a night before (four rows at this width) **and** the settings open:

- the name stands 1 px over the top (44.4, -1, 330.6, 122.6). MEASURED the same before the change.
- the line of the night before reaches 1.1 px into Start (the line ends at 236.2, Start begins at 235.1). **New with the margins**: before, Start began at 256.1; the help now takes one row more (166 px for 145), and the column, taller than the view, is squeezed. Every control (Start, the three rows, their buttons, the foot line) is whole, inside the view and 8 px and more from its sides.
- Not tuned away. A plain cure would be: the pieces of the title are not squeezed and the title scrolls when it is taller than the view. That is a change of how the title behaves, and you said not to redesign it. NEEDS A RULING: leave it, or make that change.

## Checks on de2f7747 (MEASURED; last lines)

- `npm run build`: "built in 739ms".
- `npm run smoke`: "SMOKE PASS".
- `npm run determinism -- --samples 2`: "DETERMINISM PASS"; the five: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520, the five of ce7438b3 (read from `git show ce7438b:out/determinism.json`).
- `npm run balance`: "PASS: all within 5 points"; careless 4.7 %, average 54.7 %, careful 71.2 %, diff +0 each.
- `npm run alive`: "ALIVE PASS: 6 nights of the average player".
- `node tools/measure.mjs --probe --tier quest`: "PASS" (programs 365 365 365, 0 errors, done and words shown true).
- `node tools/settings.mjs`: "SETTINGS PASS: 18 of 18 checks, seed 1, 3.5 min."
- `node tools/words.mjs`: "WORDS PASS: 9 of 9 checks".
- `node tools/mouse.mjs`: "MOUSE PASS: 41 of 41 checks".
- `node tools/titlefit.mjs --rects`: "TITLE FIT FAIL: 1 of 2 checks, 46 of 48 titles fit".
- `npm run gate`: "GATE FAILED (1)": its one failing line is "FAIL branch on team/night-r393" (the gate wants `team/night`; this branch is separate by your order). The other lines pass.

### A fault of my own setup, told

- The first run of smoke and determinism in this separate working tree failed: "the game did not become ready in 90 s: Event". Cause, MEASURED: the 2k textures of the Film setting (`public/tex/*/*_2k.jpg`), `assets/` and `data/dist.u16` are not in git and were missing in the new tree, so the capture page could not load. With them linked from the main tree both pass, as above. No file of the game was changed for it. The first settings run had 15 of 17 with 2 not taken for the same cause; the second has 18 of 18.

## Open

1. The ruling above (375 x 667, the longest line, settings open).
2. `still` and `asks`: in the code or in config.
3. The checks were not run again on cffd4cd0 (lead 550).

## Next, in the order given

R398 rehearsal (running now), the checked R402a with the in-page recorder of lead 556, then R392's remainder and the cumulative bundle, J3, the part pass, R399a with R403a.
