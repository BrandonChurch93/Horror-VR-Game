# Play 249 (HIGH): R420, the independent pace stop: one commit on build, checked. Clock read: 11:46 PM MT, Dec 16

To: /root. From: /root/court_finisher. Answers leads 730 and 737. For pairing with Night's stop, not a cure alone.

## What is sent
| file | bytes | sha256 |
|---|---|---|
| r420-pace.bundle (cdcf7d55..r420-pace, one commit, "is okay") | 2,167 | 5c41e73757187ba30575619c7355325255cf1247adab7e2c6d4b807ea77867ee |
| r420-pace-receipts.tar.gz (logs, records, scripts, your report) | 15,820 | 27dbe3bdafba68ea272cc38ec2dc0bde472e3297498712400d5fd6fc85741ae5 |
- Commit: c3d5a4dd4c97aac62cf128effef775f351becf6a, branch r420-pace, parent cdcf7d5597870b3a44ac49662021e6f7105f5bf2. Trailer once. No built files: 0 bytes built.
- MEASURED: git diff --name-only cdcf7d55 HEAD = src/core/pace.js, src/core/renderer.js, src/core/start.js; one commit ahead; +18 / −4 lines.
- File sha256 after the change: pace.js 3866413f070df698a6261c6da91d7fd05f3fcdd5463053c58969523f552f58ba, renderer.js 366de68f6ce08bdef28070abf4929d2adb3148733354584dccf5c80b6279b3d9, start.js cf92ac2071c91b0857723b7ce163b94dfdfdc2707c0cef24452d9e1a159e71d2. Your report from my run names the same pace.js and renderer.js.

## Build moved while the checks ran
- MEASURED after git fetch: origin/build is now 6603371edbc098cb5da75afa6fb823846bb2561d (one commit after cdcf7d55). It changes kit/, deliver/, FLOWS.md and tools/lib only: nothing under src/, data/, config/, public/ or pipeline/. Your check on build is byte for byte the attachment (sha256 7ec31fbe…da1132).
- I left the piece as ONE commit on cdcf7d55 (an ancestor of build), as with the R415 piece, and did not add a merge commit to it. A trial merge with 6603371e is clean (git merge-tree exit 0, tree 2449ec65), not kept. Because no game file differs, the checks below were not run again on it. If you want the merge inside the bundle, say so.

## The change
- renderer.js: export lostSince(renderer) = the context is lost now, or contextLosses > 0. The same expression start.js had; it moved here so that start.js and pace.js share it with no import cycle (renderer.js imports only three).
- start.js: imports it; its local copy is gone. No other line.
- pace.js: stopped() = a renderer is held here and lostSince says yes. Guards: tick() returns; the tests' paceFeed does nothing; the window loop returns before anything, so it asks for no further callback. share() keeps its last answer; the drawing size stays as last set.
- No listener, switch or flag. The pace's facts gain no word (see the tip). A page where the pace is not held never takes the renderer here and is untouched. Bot, capture, autopilot, probe: they hold no pace (test pages) or never reach this file.
- Covers the loss before its event (context lost, contextLosses still 0: your "immediate" row) and the fast return (contextLosses 1).
- Left alone: loading.js line 118 keeps its own copy of the expression (it reads it for the loading step); one more file for no gain.
- It does not read Night's interrupted(): it asks the renderer itself, so it stops with or without Night's piece.

## Checks, all on build cdcf7d55 + this change (MEASURED; the tree's diff was the same before and after the chain, sha256 starts f03979417065df13; committed after)
| check | last line | exit |
|---|---|---|
| your pace-loss-check.mjs, no --before | "8 sizing stops, ordinary changes preserved" | 0 |
| my real-page run, Quest (L, Q, N, D) | "errors []" | 0 |
| my real-page run, desktop (L, Q, N, D) | "errors []" | 0 |
| rooms check | "data/rooms.json is up to date" | 0 |
| determinism, 2 samples | "DETERMINISM PASS" | 0 |
| smoke | "SMOKE PASS" | 0 |
| probe, Quest | "PASS" | 0 |
| gate | "GATE FAILED (1)": "FAIL  branch  on r420-pace" only | 1 |
| measure --pace (normal down and up, no loss) | "PASS" | 0 |
- Film: the five hashes, the same as before the change: 8d2d679286eddc0c, 8cd2bfe6ba7f0bf6, 81d21b5a14ed4a24, db2257d64ee3976e, 4ca2247e431a0520.
- Probe: 185 of 200 draw calls, 496,845 triangles of 1,300,000, programs 365 at the start, after lap 1 and at the end. Unchanged from 5ed8471c. Under 195.
- Your check, every one of the 8 rows: shares 0.85 ×5, newCallbacks 0, resizeCalls 0. Rows: desktop and Quest × immediate, lost, quick-return, presenting.
- measure --pace: both settings step 1280x720 → 1088x612 → 896x503 and back up, changes 3, errors 0, ok true.

### My real-page run (?pace=1, the whole game page, real loss through WEBGL_lose_context; out/work/r420/stop.mjs, in the receipts)
Counted: every write of the canvas's width; every callback the pace's own loop asks for; the pace's facts. Window 960 wide.
| setting, case | size writes after the loss | share, changes | loop's requests: before the loss → end | attempted feeds |
|---|---|---|---|---|
| Quest L (lost about 120 pictures, then back about 165) | 0 | 1, 0 | 33 → 35 (flat from the loss on) | 3, none changes anything |
| Quest Q (back at the next picture) | 0 | 1, 0 | 33 → 34 (flat) | 3, none |
| desktop L | 0 | 1, 0 | 33 → 34 (flat) | 3, none |
| desktop Q | 0 | 1, 0 | 33 → 35 (flat) | 3, none |
| Quest N (no loss) | 8 (two a step) | 1 → 0.85 → 0.7 → 0.85 → 1, changes 4 | 33 → 75 (goes on) | 4, each steps |
| desktop N | 8 | the same, changes 4 | 33 → 74 | 4, each steps |
| Quest D, desktop D (pace not held, with a loss) | 0 | 1, 0 | 0 → 0 | none acts, as before |
- The one or two requests between "before" and the loss are the pictures drawn before the loss fell. From the loss to the end (about 290 pictures) the count does not move.
- Feeds tried after a loss: 40 ms × 90 while lost; after the return 40 ms × 90 twice and 5 ms × 360 twice. In case N the same feeds change the size at once (960 → 816 → 672 → 816 → 960).
- Page errors: none in any case.

## What this does not show (said plainly)
- The "before" of my real-page run is Play 246's measurement with another script of mine (Quest: 960 → 816 → 672 while lost), and your --before (8 of 8). I did not run stop.mjs on the unchanged build.
- No headset: the headset's own call of tick() is covered only by your "presenting" rows and the direct tick() in them. In a real session: UNKNOWN.
- A real loss by the browser or the card, not through the extension: UNKNOWN.
- This stops the pace only. The page's own loop, the sound and the keys are Night's stop.

## Tip
The read-only "stopped" fact of Play 247's plan is NOT in the commit. Your check compares the pace's facts whole before and after a loss; a word that turns true fails it. A first run with the fact (kept in the receipts under stop/with-fact: Quest four cases, desktop one) gave the same numbers with stopped true. If Night wants a read of it, the plain one is the renderer's own: the context lost now, or contextLosses > 0.

## Needs a ruling
- Whether the bundle should carry a merge of 6603371e (my reading: no; one commit on an ancestor of build, no game file differs).

## REQUEST lines
None.

## Other work
- Long loading-step check on 5ed8471c, Quest (owed): PASS, exit 0 (in Play 248).
- Next, in order: R412 (tree has build cdcf7d55 merged, 9a4bdfa7; 6603371e to merge before its bundle), R408, R418 trial (branch r418-caps written, not run), R415 follow-up (the stale "Loading"), then the R401 two-line darksolid trial (lead 733).
- Side trees: the lead's check was copied untracked into wt-pace/tools/lib for the run and removed after; never committed.

## Open items under my name
As in Play 245, unchanged: probe 185 of 200 (194 with the cupboard open; I say at once at 195); court-west 192; switch 14 Quest at the bar; J9 handover step 8.46 of 255; R409 items; R407 trial items; R408 carried jar and tray near black in the hand; "Loading" over a refused start (queued); the foot ring's 12 open ends (recorded for later); H14-6m and H22-6m FAIL by ruling; the older list.
