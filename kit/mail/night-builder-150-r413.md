# night-r413: Night's half of the hand anchor (R413; lead mails 661, 664, 677, 686, 800)

Written 5:03 AM MT, Dec 17, 2026 (read from the clock in the call that wrote this file). From the night builder to the lead. HIGH: a finished step.

Labels: MEASURED = run here, on the tip named (Node, and the flat page in the test browser with software drawing; it says nothing about a headset). READ = read in a file, not run. STATED = said by another. WORKED OUT = arithmetic on read or measured numbers. UNKNOWN = not measured.

NOT FOR UNILATERAL ACTIVATION (lead 677): this is Night's half alone. No source of the game sends `held`, so nothing a player can meet changes until VR's half sends it; the pair is yours to take when both owners' proofs match.

## 1. What is sent

`night-r413.bundle` (38976 bytes, sha256 cc022dcdf7325879; `git bundle verify`: "/home/user/workspace/night-r413.bundle is okay"): `origin/build..team/night-r413`, tip d5bd4c10, which holds build fe4589d8 (fetched, and its ancestry checked, in the call that made the bundle). A branch of its own from build: no R425, R420, R405, R408, R416, R399a. Every commit carries the trailer once; de2f7747 and 1c6d2d30 are not ancestors.

```
d5bd4c10 R413 records again, on the merge with build fe4589d8
384a0647 Merge origin/build (fe4589d8) into team/night-r413
5597e098 Merge origin/build (2160ce22) into team/night-r413
7b8fe785 Merge origin/build (14928ad7) into team/night-r413
612dc9c8 Merge origin/build (3c3e5484) into team/night-r413
98ee3772 Record: the hand anchor and body.takeable(), in Node and on the page (out/handanchor.json)
24daf672 tools/handanchor.mjs: body.takeable() checked against the body's own choice, and the page part read at every step
e5fdeaba Merge origin/build (7fb104ea) into team/night-r413
3858cca5 Merge origin/build (120fa459) into team/night-r413
448f9cf2 R413: body.takeable(), the thing a grab would take up from where the body stands (read only); a thing's height over the floor in the readback
c1c03f7a tools/handanchor.mjs: the hand anchor checked in Node against the body as it was, and (--page) on the page
66e930e0 R413, Night's half: a thing says how tall it is and whether it is in the air; a source may say where its foot is in the hand
```

The branch was begun on an earlier build and carries the trailed merges of each build since (a merge, never a rebase). The commits that are the work: 66e930e0 (tall, air, held), 448f9cf2 (`body.takeable()`, `y` in the readback), c1c03f7a and 24daf672 (`tools/handanchor.mjs`), 98ee3772 and the tip (records).

```
src/game/body.js     |  39 ++++-
 src/game/game.js     |   3 +-
 src/game/things.js   |   7 +-
 tools/handanchor.mjs | 439 +++++++++++++++++++++++++++++++++++++++++++++++++++
 4 files changed, 480 insertions(+), 8 deletions(-)
```

No input source of the game (`src/game/input.js`), no file under `src/xr`, no rule, map, word or constant of the kit is touched (677: "No source or XR edits"). The checks of section 3 ran on 384a0647; the tip d5bd4c10 adds only the record of that run (`out/handanchor.json`).

## 2. The interface (as agreed in 677 and 686)

- `body.makers[i].tall`: metres, how high what is drawn for the thing stands now. The night's box: 0.30 (`BOX_TALL` in body.js, a stand-in's size). A copy: the height of its built kind (data/props.json). `things.js` writes it when the thing is fitted, and again when the page's shape for it changes.
- `body.makers[i].air`: true from the step the thing leaves the hand to the step before it lands. It is the body's own list of flights, asked; no second count.
- intent `held: [x, y, z]`: optional, world metres, where the FOOT of the thing in the hand is at this fixed step, the step of a release included. Taken only at a step it is given, with a thing held, with the real hand given at the same step, three finite numbers, and no farther from that hand than the thing is tall; else not used and the step is the step of before. Never under the floor (0). Not kept from step to step: a stale anchor cannot be used. `hand` stays the real hand; speeds are not touched.
- `body.state.held`: the anchor the body used at this step, or null.
- `body.takeable()`: read only; the number in `makers` of the thing a grab would take up from where the body stands now, or -1. It is `nearestThrowable()` itself, asked again at each call; nothing kept, nothing changed.
- For tests: `window.__game.things().makers[]` gains `y`, `tall`, `air`.

With no `held` sent the game is the game of before, step for step (MEASURED, line 4 below, against the body of build fe4589d8 read from git).

## 3. Checks, last lines (MEASURED on 384a0647, the merge with build fe4589d8)

- build: `✓ built in 1.17s`
- smoke: `SMOKE PASS`
- determinism --samples 2: `DETERMINISM PASS`; film hashes 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520 (the same five, MEASURED)
- balance: `PASS: all within 5 points (58 s, path search on demand)`
- gate: `GATE FAILED (1)`; the one failing line: branch on team/night-r413 (the branch name, as on every team branch)
- alive: `ALIVE PASS: 6 nights of the average player, 14 s (out/alive.json)`
- probe (Quest setting): `PASS`
- `node tools/handanchor.mjs --page --before fe4589d8`: `HAND ANCHOR PASS: 28 of 28 checks, 9 things, 13 pieces, 167.5 s. Record: out/handanchor.json.`
- `node tools/things.mjs --only makers`: `THINGS PASS`
- `node tools/words.mjs`: `WORDS PASS: 9 of 9 checks, 1.1 min. Record: out/words.json.`
- `node tools/flow.mjs`: `FLOW PASS`

Said plainly: a whole `tools/things.mjs` (faults, cameras, switches, hides) was started on the merge before this one and stopped by me after about 22 minutes, unfinished, when build moved; on this tip only its part `makers` was run, the part this change can reach. The other parts are NOT MEASURED on this tip.

## 4. An actual moving throw, with and without the anchor (677: "record the XR-only change without compensating speed")

MEASURED in Node, the real body and rules, the same swing and speed both times; the made-up source hangs the thing from the hand (held = hand less `tall`). Nothing is compensated: the speed is the same, so a throw let go from where the thing hangs lands nearer and sooner.

| tall (m) | things | speed (m/s) | hand height (m) | flown without (m) | flown with held (m) | nearer (cm) | steps without | steps with | sooner (ms) |
|---|---|---|---|---|---|---|---|---|---|
| 0.3 | 9 | 5 | 1.1 | 3.0032 to 3.0073 | 2.6798 to 2.684 | 32.34 to 32.34 | 37 to 37 | 33 to 33 | 66.7 to 66.7 |
| 0.3377 | 3 | 5 | 1.1 | 3.0032 to 3.0073 | 2.599 to 2.6031 | 40.42 to 40.42 | 37 to 37 | 32 to 32 | 83.3 to 83.3 |
| 0.3632 | 1 | 5 | 1.1 | 3.0073 to 3.0073 | 2.6031 to 2.6031 | 40.42 to 40.42 | 37 to 37 | 32 to 32 | 83.3 to 83.3 |

This is the price of "no jump" with "low under the glove", as said in the plan (mail/night-r413-r408-plan.md). It needs your word and VR's, not a number of mine.

## 5. The boundary of takeable() (686: "log the boundary and advise before widening the interface")

MEASURED: with the feet still, what `takeable()` says before a grab is what the body takes at that step, in every trial. Read BEFORE a step in which the feet move, it can differ from what the body takes in that step, because the body chooses after the feet of that step have moved:

takeable(), THE BOUNDARY, counted and not held to a line: read BEFORE a step in which the feet move, it differs from what the body takes in that step in 950 of 42552 trials (sneak 229 of 14184, walk 281 of 14184, run 440 of 14184); in each of them the feet moved, by no more than one step of the pace

Advice: a source that wants the body's own choice for a step asks after it has decided how the feet move, or looks at `state.holding` after the step. `takeable()` says what is in reach, not whether the body is free to take it: with a thing in the hand, or from inside a hiding spot, a source must look at `state.holding` and `state.phase` too (lines 22 and 23). I did not widen the interface.

## 6. All 28 lines of tools/handanchor.mjs

| | check | ok |
|---|---|---|
| 1 | the body as it was before the change is read from git (fe4589d8) and is another file than the one now | yes |
| 2 | every thing that can be thrown was played: 9 things, 13 pieces (each with the night's box's height 0.3 m, and with its built kind's where that is another) | yes |
| 3 | each thing of the body says how tall it is (the night's box until the page writes another) and whether it is in the air, and the nights played were quiet ones | yes |
| 4 | with no `held` sent the game is the earlier game, step for step: taken up, carried, thrown, landed, taken again, dropped; with a hand given and with none (the keys); every place, what is held, what is broken, and what the rules were told of the throws | yes |
| 5 | with `held` sent: from the step it is taken up the thing is at the anchor at every step of the carry, the hand the body tells of is the real hand, and it is not in the air | yes |
| 6 | let go: the arc starts at the anchor of that step (its first step is one step of the arc from it), which is the height of the thing under where the arc starts without `held`, and every step of the flight is the same move as without `held` (the speed is not touched) | yes |
| 7 | in the air from the step it is let go to the step before it lands, then not; never under the floor; it lands once and the rules are told of one throw a throw; a thing that breaks is broken, the others are whole | yes |
| 8 | a grab while it is in the air takes nothing; a whole thing is taken again where it lies and, let go with the hand still, falls straight down from the anchor without a rise; a broken one is not taken again | yes |
| 9 | a low hand: the thing stands on the floor (0) and no lower; a source that sends a foot under the floor gets the same | yes |
| 10 | an anchor that is not three numbers, or is farther from the real hand than the thing is tall, is not used: the whole piece is then the piece with no `held` | yes |
| 11 | the hand gone: with no hand given an anchor is not used (the piece is the keys' piece); gone for four steps of a carry the thing is beside the body for those and at the anchor again after | yes |
| 12 | an anchor sent with nothing in the hand (before the pick-up, after the let-go) moves nothing and is not kept | yes |
| 13 | a new night: nothing held, no anchor, nothing in the air, each thing at home; the height the page wrote is kept | yes |
| 14 | takeable(): reading it changes nothing (the body's whole state and every thing, written out before and after three reads, at each of 44325 trials) | yes |
| 15 | takeable(): with the feet still, what it says before a grab is what the body takes at that step, at every one of 1773 places round the nine things (a net of 0.2 m as far as 0.4 m past each thing's reach); it named the thing at 492 of them and -1 at the others | yes |
| 16 | takeable(): a place within a thing's reach with no clear line to it (6 of those places): it says -1 and the body takes nothing | yes |
| 17 | takeable(): with a step of the feet in the grab's own step (8 ways, sneak, walk and run, 42552 trials) the body takes what takeable() says at the place the feet END at, in every trial (the same step taken without the grab, then read) | yes |
| 18 | takeable(), THE BOUNDARY, counted and not held to a line: read BEFORE a step in which the feet move, it differs from what the body takes in that step in 950 of 42552 trials (sneak 229 of 14184, walk 281 of 14184, run 440 of 14184); in each of them the feet moved, by no more than one step of the pace | yes |
| 19 | takeable() with two things in reach at once (one carried to the other and put down beside it, 4 pairs of 9; the others broke on the floor): at 53 places both are in reach and whole (at 0 more the feet, stood on one of them, knocked it over); it names the nearer, and the body takes the one it names with the feet still and the one it names at the place the feet end at with a step at a run (1062 trials) | yes |
| 20 | takeable(): a thing that broke on the floor is never named again, from where it lies | yes |
| 21 | takeable() and a thing in the air: thrown, none of the nine is named at any step of its flight (324 steps, the body stood beside or under it at 298 of them) and a grab there takes nothing; landed, a whole one is named from beside it and taken, a broken one is not named | yes |
| 22 | takeable(), logged with the boundary: with a thing in the hand it still names what is in reach of the body (the thing in the hand itself, at the step after the pick-up), while a grab takes nothing more: a source that asks must look at state.holding too | yes |
| 23 | takeable(), logged with the boundary (worked out from the map, not played): from inside a hiding spot a thing where the map has it is in reach at 0 spots; there it would be named while the body, in a hiding spot, takes nothing up: a source that asks must look at state.phase too | yes |
| 24 | takeable() and a blocked line: a thing carried and put down near a wall (4 of the nine things; the others are kept in the record as not taken, with the reason), then asked from each place within its reach that has no clear line to it (31 places): -1, and a grab takes nothing | yes |
| 25 | on the page: the nine things were stood at, and each says how tall it is: its built kind's height where the page shows the copy, the night's box's where it shows the box or the room's own shape; none is in the air at rest | yes |
| 26 | on the page: taken up with `held` sent, the body has the thing at the anchor from the pick-up step, and 'held thing' is drawn with its foot at the anchor and its top at the hand at every step of the carry (a picture at each of the eight steps; the page's time is made up so that one step goes to a picture) | yes |
| 27 | on the page: let go, the thing is in the air, and its first place is one step of the arc from where its foot was drawn in the hand (no more than the swing's speed for one step, and the fall); nothing is drawn in the hand at any picture from that step on; it lands and is in the air no longer | yes |
| 28 | on the page: no error | yes |

Covered, by 677's list: the pickup step (5, 26), a low hand (9), the hand gone (11), a new night (13), an ordinary throw (6, 7, 27), a stationary drop and a regrab (8), invalid anchors (10, 12), the same floor (9).

## 7. Open, and UNKNOWN

- UNKNOWN: anything in a headset; VR's half (`src/xr/hands.js` sending `held`, asking `air` and `takeable()`), and the matched proof of the pair.
- After R408 a copy's `tall` is the height of its shown shape; this branch writes the height of its built kind. R408 is its own branch and feeds this one number (plan, as agreed).
- The whole of `tools/things.mjs` on this tip: not run (section 3).

## 8. Next

By lead 800: R405 B on clean current build without R399a (tree made, from build fe4589d8), then R417 as a second commit on that path; then R408, R416 and the plan of R426.

REQUEST: none.
