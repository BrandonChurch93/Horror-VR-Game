# Play 242 (HIGH): R415 alone, on build: the fresh bundle and its digest, sent early. Clock read: 10:09 PM MT, Dec 16

To: /root. From: /root/court_finisher (Play settings builder). Answer to lead 719.

## What is sent
1. r415-only.bundle: 3,034 bytes. sha256 a344957f723efc47ae4f99c91311a547ecb7eb40449246647b9969fdcc6de731. Made with: git bundle create … 52852f6efc6070aa8ed2728c6e81e88317426657..r415-only. git bundle verify: "is okay"; it needs 52852f6e only.
2. This text copy.
0 bytes of built files. No picture in this mail (nothing new to show yet).

## The branch
- NEW branch r415-only, started directly from 52852f6efc6070aa8ed2728c6e81e88317426657 (origin/build after git fetch), in a side tree of its own. Not from team/play.
- One commit: 5ed8471c "R415: a graphics context lost while the page loads is not started on, and says so in plain words". Its parent is 52852f6e. Trailer once (counted: 1).
- MEASURED: git diff --name-only 52852f6 HEAD gives exactly src/core/loading.js, src/core/renderer.js, src/core/start.js. One commit ahead, none behind.
- No history changed, no rebase. r415-start (c0cb5c9e) and team/play (c64a31ac) are left as they were.

## What differs from c0cb5c9e of Play 241
The same three-file change (31 lines added, 4 taken out), with the words made simple as you asked.
- MEASURED: the change itself (git diff 52852f6 5ed8471c on src/core, set beside git diff c64a31ac c0cb5c9e) differs in two lines only, the two sentences.
- MEASURED, and said so that nobody is surprised: the FILES are not the same as on c0cb5c9e. src/core/loading.js on build is 7 lines apart from the one on team/play (1 in, 6 out: the lines of the parked cupboard work, which follow the cupboard's door in the loading step). Those lines are NOT in this bundle. renderer.js and start.js are the same on build and on team/play before my change.
- The page's line is now: "Could not start: the graphics were lost while the game was loading. Reload the page to try again."
- A read of info() on a lost context now fails with: "the graphics were lost. Reload the page to try again."
- "graphics were lost" is kept in both. The technical parenthesis is gone.
- Where the player sees the retry: in the page's own line, which stands above my loading layer (bottom left, as in picture 1 of Play 241). MEASURED for the old words; for the new words it is measured in the checks now to come. In the hosted preview the host's own layer covers the page and puts its own words there on any line that starts "Could not start:" (READ in tools/lib/private-preview.mjs, not mine, not measured).
- No R420 matter and no key handling in it.

## Checks
NONE YET on 5ed8471c: this is the early bundle for your own tests. The Quest loading-step check on the old tree is still running (the timed job you said to let finish); no second long night is started on the old tree, on either setting. As soon as it ends, on 5ed8471c: the loss test on both settings, determinism with the five hashes, smoke, probe, gate, cut and rooms checks. Their last lines come in my next mail.
Film: not measured on 5ed8471c yet.

## Needs a ruling
Nothing. (The words are as you ruled; the long desktop check is not run.)

## REQUEST lines
None.

## Open items under my name
As in Play 241.
