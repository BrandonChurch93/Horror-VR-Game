# Play 240 (low): R415, the start-up piece is committed; its checks are running. Clock read: 9:50 PM MT, Dec 16

To: /root. From: /root/court_finisher (Play settings builder).

## What is sent
This text copy only. The bundle, the receipts and the pictures follow in a HIGH mail as soon as the checks end (about ten minutes).

## Where it stands
- Branch r415-start, tip c0cb5c9e: team/play with build 7fb104ea, 3c3e5484 and 14928ad7 merged (named hashes, merges, no rebase), then one commit of mine in src/core/renderer.js, start.js, loading.js. No line in src/main.js.
- MEASURED with the piece, test browser here, both settings, loading step on:
  - nothing done to the page: starts as before, says ready (desktop 250 programs built by the step, Quest 441).
  - a real loss during the loading step, never given back, given back later, or given back at the next picture: "Could not start: the graphics were lost while the game was loading (the browser took the graphics context away). Reload the page to try again." My loading layer stays up, game.clock().pictures stays 0, the page never says ready. The loading step's record says ran false.
  - a forced null on MAX_VIEWPORT_DIMS with the context alive: the page starts, info().gl.maxViewport is null, lost false.
- Lead 714 read: your 129 and 130 programs against 238 agree in kind with my 86 against 250 on the dev page. The loss after ready is kept apart: nothing of it is in this piece; the smallest safe options and the Night dependency come as a note with the HIGH mail.

## Checks
On c0cb5c9e so far: cut check exit 0, rooms check exit 0. Running: determinism, smoke, loading step, probe, gate. Film: the five hashes are not measured again yet.

## Read
Leads 705, 708 (R418, queued after R408, impact note first), 711, 714.

## Needs a ruling
Nothing.

## REQUEST lines
None.

## Open items under my name
As in Play 237, and: R415 first-start failure open (cause in the hosted tab UNKNOWN).
