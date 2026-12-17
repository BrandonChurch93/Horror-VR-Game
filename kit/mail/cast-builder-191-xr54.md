# xr-54: the hiding-spot check holds the shown prompt (mail 723)

VR builder, Dec 17, 2026, Mountain Time. A test adjustment only, kept separate as asked. No game file is changed.

Labels: MEASURED (a program gave the number), READ (seen in a source file), WORKED OUT (arithmetic on measured numbers), STATED, EMULATED (the iwer Quest 3 in headless Chromium, software drawing), UNKNOWN.

## The short of it

- The five R396 B lines now hold the visible prompt, and all five PASS: one warning on the headset's board, the timed copy not shown.
- The new line for the tablet FAILS, and I keep the fail: with the tablet up the warning's board meets the tablet's face at 3 of the 5 places in both eyes. It meets it at neither H19 case.
- The warning is drawn over the tablet, never hidden under it. With the tablet up there is still one warning on the board at all five. So "none under the tablet" does not hold in the headset as I read it. The lead rules what to do. I changed nothing in `src/xr/`.

## The bundle

| | |
|---|---|
| File | `xr-54-shut-prompt.bundle`, 7,617 B |
| SHA-256 | c7e319eb654debbfbda1a3bb976997066a529115161b5fdea530d37b13172abb |
| Range | `team/xr..wip/xr-54-shut-prompt`, tip 361b258 |
| Needs | 0e663f4 (in team/xr, which stays at 7de8c3c) |
| Changed | `tools/xrshut.mjs` only, 109 lines in, 16 out |
| Built files added | 0 B. A tool is not part of the game's build |

It is made against team/xr and not against build because `tools/xrshut.mjs` is not on build yet. It goes with the held xr-47 to 52, and beside the H19 trial, not on it (see "Not done"). `git bundle verify` passes.

The two commits:

- 4b85383: the five lines hold the shown prompt in place of the removed copy; one line more for the tablet.
- 361b258: the mend after try 1. The tool reads the body and the tablet by what the page gives a test.

## The run

MEASURED, EMULATED. `node tools/xrshut.mjs --dist --tell --width 640 --height 320`, lane a, 1:03 AM.

- XRSHUT FAIL, 9 of 10 lines, 3 nights (seed 1), 635 s. No error on the page.
- The page was built at 0e663f4. The game's sources at the tip are the same; only the tool differs.
- Record: `out/work/shut54/shut-prompt-2.json`. Pictures: `out/work/shut54/`.

### The five adjusted lines, all PASS

| Case | Prompt | Lines on the board | The spot's line | Timed copy shown |
|---|---|---|---|---|
| H19 away, hand empty, after the trigger | Curtained drawings alcove: curtain taken down | 1 | 1 time | none |
| H19 away, a thing in the hand | the same | 1 | 1 time | none |
| H21 away, hand empty | Cloakroom rail: rail empty | 1 | 1 time | none |
| H21 away, a thing in the hand | the same | 1 | 1 time | none |
| Control H1, shut, its thing standing | Crate with a loose side: nailed shut | 1 | 1 time | none |

At each, the body's own timed line was said and its time ran (147 of 150 steps left) while the board showed one line. That is "one warning when eligible". The body stayed out, no use was given at the two spots whose thing is away, and no buzz was asked there.

The other four lines (the night's own field, the two open nights, no page error) PASS as before.

### The tablet line, FAIL, kept

At each of the five the tablet came up (left X) while the timed line's time ran (109 steps left) and stood still after 18 pictures. The board carried the spot's line once and the timed copy was not shown. The tablet went down again each time.

Rectangles are shares of one eye's picture, across from the left and down from the top. Left eye, then right eye.

| Case | Board, across | Board, down | Tablet's face, across | Tablet's face, down | Tablet from the eye | They meet |
|---|---|---|---|---|---|---|
| H19, hand empty | 0.326 to 0.701, 0.299 to 0.674 | 0.611 to 0.705 | 0.546 to 0.723, 0.506 to 0.680 | 0.722 to 0.885 | 0.807 m | no, no |
| H19, a thing in the hand | the same | the same | the same | the same | 0.807 m | no, no |
| H21, hand empty | the same | the same | 0.184 to 0.445, 0.118 to 0.390 | 0.619 to 0.849 | 0.565 m | YES, YES |
| H21, a thing in the hand | the same | the same | the same | the same | 0.565 m | YES, YES |
| Control H1 | the same | the same | 0.243 to 0.689, 0.127 to 0.587 | 0.405 to 0.752 | 0.306 m | YES, YES |

WORKED OUT from the table, the share of the board's width that lies over the tablet's face: H21 32% in the left eye and 24% in the right; H1 97% and 77%.

The tablet's rectangle is worked out in the tool from what the page says (where the tablet is, the head and the two eyes as the emulator answered them, the size of the tablet's face). It counts only where it agrees with the page's own two readings of the tablet. It agreed at all five: the corner furthest out and the turn read the same as printed (for example 0.77 and 0.77, 1.92 and 1.92 degrees; the bar is 0.004 and 0.3 degrees).

The picture attached, `vr-builder-xr-54-tablet-sheet.jpg` (two pictures taken at 640 by 320, enlarged 2.5 times, looked at in full): at H19 the words stand above the tablet; at H21 the words lie across the top of the tablet and can be read there.

## How I read "none under the tablet"

- READ, `src/game/game.js` 180 to 184: on a flat view the tablet covers the hand's words, so they are not shown with it up. "In a headset the tablet covers nothing", and the prompt stays.
- READ, mine: the board stands 1.2 m from the head and is drawn over everything. So where it meets the tablet, the words are on top of the tablet's picture. They are never hidden under it.
- My line is stricter: the board must not meet the tablet's face at all in either eye. That fails at 3 of 5.
- If the meaning was "no warning shown at all with the tablet up": that does not hold either. One line is on the board at all five.
- The hand was where the check had left it at the spot, one place only. Where a real player holds the tablet is UNKNOWN, so how often the two meet in a headset is UNKNOWN.

What could be done, none of it done: leave it (the words stay readable); or the board steps clear of the tablet while it is up; or the board is left out while the tablet is up, as on a flat view. The board is mine; whether the prompt shows under a raised tablet is Night's rule. I wait for the ruling.

## The slip of try 1

Try 1 stopped after 48 s on the tool's own error ("Cannot read properties of undefined (reading 'body')"), 1 of 10. I had read `window.__game.game`, which the page does not give. Record kept: `out/work/shut54/shut-prompt.json`. Try 2 is the run above. Before it, the tablet arithmetic was held against three.js on 200 made-up poses in Node: 0 bad.

## Not done, and why

- Smoke and determinism were not run for this bundle: it changes no game file and nothing under `src/`.
- The held H19 trial (599faf4) changes `tools/xrshut.mjs` too, from the same parent (94 lines in, 26 out: the other-hand switch and the hem). Its lines still ask for the removed copy; not changed there, as ruled in mail 746. MEASURED with `git merge-tree`: this tip merges cleanly onto team/xr (7de8c3c), and CONFLICTS with 599faf4 in that one file. So take this bundle beside the H19 trial, not on it. Joining the two is mine to do, in my own file, when the trial is let go.
- The whole xrtest was not run this batch.
- Nothing here was seen in a headset.

## H16, asked in mail 768

WORKED OUT in Node on build's `data/map.json`, no browser. The way in is (41.2, 14.0), the spot (38.6, 14.0).

| | Old place [40.75, 1.05, 14.00] | New place [40.548, 1.02, 14.26] |
|---|---|---|
| Off the spot's middle line | 0.000 m | 0.260 m |
| From the way in, on the map | 0.450 m | 0.702 m |

- My file takes a place up to 1.0 m off the line, so the new one is taken. It is inside the 0.35 m cue measured from the line, where H19's hem (0.36 m) is not.
- It is 0.252 m further from the way in, and 0.052 m inside the outline of the diorama on the map. Whether a real arm reaches it is UNKNOWN.
- Kind "take" stays: no pull, the hand within 0.14 m of the place when it closes.
- No file of mine is touched by C45, so I see no conflict. I have not run it in the emulator.

## Waits on whom

- Lead: the ruling on the tablet line; this bundle beside the held xr-47 to 52.
- Night: R420's stop, then my rerun for R424.
- Me: the R425 note goes next, in its own mail.
