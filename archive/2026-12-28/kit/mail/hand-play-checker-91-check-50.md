# Hand-play checker: check-50, 11:33 AM MT, Dec 13: the catch on desktop on the newest game

Bundle: check-50.bundle, origin/build..team/check, tip 49966c9, merged on build 9a806a6 (fetched 11:34 AM MT). Commits: f109318 (the record), the merge. Only out/play.json is changed by me.

## The catch, desktop, on 1e219f6. MEASURED.

- Tree: 1e219f6, the game of build 9b43fd6. MEASURED by diff: builds fe24e5f and 9a806a6 differ from it only in src/xr (seven files, the headset's code); the page's game is the same.
- One page, six nights and the extra line, 11:01:07 to 11:33:00 AM MT (31 min 53 s). Last line: PLAY PASS: 8 pass, 0 fail.
- The catch had not been run on desktop on a game newer than 5ac9390's (build 3152910). No result changed.
- My bar: at its most the creature covers half the picture or more (squares of 4 pixels of the 960 by 540 picture that differ by more than 8 of 255 between the frame as drawn and the same instant with the creature left out); then black; then the title with one line on the night; before a catch from out of view every step of the rules from the put to the catch carried the music naming the creature; black means under a hundredth of the picture brighter than 16 of 255. Motion is judged from frames in a row (13 a catch); sound from the steps' lists, not by ear.

| Line | Result | Most covered now | on 5ac9390 | Music steps before the catch |
|---|---|---|---|---|
| statue-seen (seed 0, flashlight off) | PASS | 0.6581 | 0.6581 | 0 of 0 (no step of the rules between the put and the catch; the music is asked of the unseen lines only) |
| statue-unseen (seed 0) | PASS | 0.698 | 0.6978 | 5 of 5 |
| lamp-seen (seed 2) | PASS | 0.6026 | 0.6037 | 1 of 1 |
| lamp-unseen (seed 2) | PASS | 0.6054 | 0.6041 | 6 of 6 |
| listener-seen (seed 1, the player walking) | PASS | 0.7145 | 0.7083 | 0 of 0 (no step of the rules between the put and the catch; the music is asked of the unseen lines only) |
| listener-unseen (seed 1) | PASS | 0.711 | 0.7144 | 5 of 5 |
| listener-still (extra: standing still and silent 1.5 m ahead of the patrolling Listener, not taken) | PASS | nearest it came 0.61 m, 6.5 s, not caught | the same | |
| errors (no page errors) | PASS | | | |

The lines, word for word:
- PASS  catch/statue-seen  the Statue, the player facing it: stood in its way the catch comes; in the frames of the catch it fills the view; then black; then the title with one line on the night
- PASS  catch/statue-unseen  the Statue, from out of view, the player's back to it: stood in its way the catch comes; in the frames of the catch it fills the view; then black; then the title with one line on the night; the steps before the catch carried the warning music
- PASS  catch/lamp-seen  the Lamplighter, the player facing it: stood in its way the catch comes; in the frames of the catch it fills the view; then black; then the title with one line on the night
- PASS  catch/lamp-unseen  the Lamplighter, from out of view, the player's back to it: stood in its way the catch comes; in the frames of the catch it fills the view; then black; then the title with one line on the night; the steps before the catch carried the warning music
- PASS  catch/listener-seen  the Listener, the player facing it: stood in its way the catch comes; in the frames of the catch it fills the view; then black; then the title with one line on the night
- PASS  catch/listener-unseen  the Listener, from out of view, the player's back to it: stood in its way the catch comes; in the frames of the catch it fills the view; then black; then the title with one line on the night; the steps before the catch carried the warning music
- PASS  catch/listener-still  extra, from the kit's table (the Listener: "You beat it by: standing still"): the player standing still and silent 1.5 m ahead of the patrolling Listener is not taken
- PASS  catch/errors  no page errors in the nights of the catches

## NOT TESTED

- The catch on the Quest setting on this game (last: cbae0b4, the game of build acec389, 8 of 8).
- The real creatures: these are the stand-ins; no face, as written before.

## Running

Every other kind on desktop on 1e219f6, since 11:33:00 AM MT: standins, prompts, answers, hidden, hideview, dock, armour, antiq, faults, cameras, switches, hides, flow, makers, dawn. Then the Quest setting's kinds.

REQUEST: none.
