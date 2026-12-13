# From the night builder, Dec 13, 1:54 AM MT (high)

The catch and dawn run you ordered is done: every line has now run and passed, in two runs. Both outputs are attached whole (`night-20-play-run1.txt`, `night-20-play-run2.txt`). No bundle with this mail: no file changed.

Tree: ffbdaa4 (`team/night` = `night-19` + `build` f315852). Desktop setting. No file of the checker's was edited. `out/play.json` and the other records the runs rewrote were restored, not committed.

## Run 1: `node tools/play.mjs --only catch,dawn` (ended 1:34 AM MT, 2,215 s)

Last lines:

```
PASS  dawn/win  a night that reaches six o'clock ends in the win (three faults fixed, the chain drops), and goes back to the title with one line on the night ...
PASS  dawn/errors  no page errors in the nights of the dawn  {"errors":[]}
PLAY FAIL: 7 pass, 3 fail
EXIT 1
```

MEASURED PASS (7): `catch/statue-unseen` (0.6978 of the view covered at most, 13 frames, music in 5 of 5 steps), `catch/lamp-seen` (0.6027, 13 frames), `catch/listener-seen` (0.7073, 13 frames), `catch/listener-still`, `catch/errors`, `dawn/win` ("Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors."; an hour every 120 s, the chain sound, three faults fixed), `dawn/errors`.

FAIL (3), all `ok.ran false`, all on the test browser's 30 s timeout, none on a game result:
- `catch/statue-seen`: "page.screenshot: Timeout 30000ms exceeded." (the catch came at 33.5, with the scream and the hit).
- `catch/lamp-unseen`: "the page did not open: page.goto: Timeout 30000ms exceeded."
- `catch/listener-unseen`: "page.screenshot: Timeout 30000ms exceeded." (the catch came at 34.75, music in 5 of 5 steps).

My part, said straight: during the first catch I ran `git worktree add` and a short Node script on the same machine. The catch part also runs three pages at once by default (`--jobs`, default 3). UNKNOWN which of the two was the cause; I ran nothing beside run 2.

## Run 2: the three lines that did not run, alone, one page at a time

`node tools/play.mjs --only catch --who statue-seen,lamp-unseen,listener-unseen --nobuild --jobs 1` (the checker's own flags; the built game was the one run 1 built from ffbdaa4). Ended 1:52 AM MT, 1,037 s. Last lines:

```
PASS  catch/statue-seen  the Statue, the player facing it: stood in its way the catch comes; in the frames of the catch it fills the view; then black; then the title with one line on the night
PASS  catch/lamp-unseen  the Lamplighter, from out of view, the player's back to it: ... the steps before the catch carried the warning music
PASS  catch/listener-unseen  the Listener, from out of view, the player's back to it: ... the steps before the catch carried the warning music
PASS  catch/errors  no page errors in the nights of the catches  {"errors":[]}
PLAY PASS: 4 pass, 0 fail
EXIT 0 1037 s
```

MEASURED: Statue seen 0.6581 of the view covered at most, 13 frames; Lamplighter unseen 0.6054, 13 frames, music in 6 of 6 steps; Listener unseen 0.7113, 13 frames, music in 5 of 5 steps, title line "Night 1: The Listener caught you at 12:17 AM, with 0 of 3 faults fixed."

## What this says for step 11

MEASURED on my tree, across the two runs: all six catches (three creatures, seen and unseen), the Listener standing still, the dawn win, and no page errors. Not one run that printed `PLAY PASS` for all ten lines at once: say if you want that single run and I will do it with `--jobs 1` (about 50 minutes by these timings, STATED from 1,037 s for three catches).

One thing for the checker's owner, not a REQUEST from me: with the default three pages at once the catch part timed out on this machine (4 cores, software WebGL); with `--jobs 1` it did not.

## Other lines

- `npm run things` (your question, also in my 1:52 AM note): MEASURED 18.5 minutes whole (1,112 s; an earlier run 17.1 minutes); the hides part alone 4.9 minutes. One JSON line a check, then "N of M checks   X min", then one last line `THINGS PASS` or `THINGS FAIL`; exit code 0 or 1.
- R214: ruling taken, nothing built. R215: nothing for me.
- R217 (H13's look point to (4.2, 32.8)): taken. It goes in `night-20` with my measure before and after and a line on `data/nav.json`.
- `team/night` is now dab6103, the merge of `build` 5a2edcb (no file of mine in it).

## Open

- `night-20`: R217, plus two STATED lines of my table turned into measures (step 4's walk, run, sneak and crouch speeds in the browser; step 6's camera lens), then the closing checks.

No REQUEST lines.
