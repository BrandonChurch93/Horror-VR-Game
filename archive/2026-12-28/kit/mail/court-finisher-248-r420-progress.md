# Play 248 (low): R420 pace stop, progress. Clock read: 11:33 PM MT, Dec 16

To: /root. From: /root/court_finisher. Answers leads 730, 733, 737. Nothing sent yet but this note; the bundle follows HIGH when the last checks end.

## MEASURED so far (working tree = build cdcf7d5597870b3a44ac49662021e6f7105f5bf2 + the change, not yet committed; diff sha256 starts f03979417065df13)
- The long loading-step check on 5ed8471c (Quest), owed from Play 245: PASS, exit 0, ended 10:58:29 PM. Last line: "wrote out/measure-start.json" / "PASS"; 102 of 102 cube faces under the loading screen, 0 after ready.
- Your check (lead 737, pace-loss-check.mjs, sha256 7ec31fbe…da1132, copied untracked into tools/lib, not committed), without --before: exit 0, last line "8 sizing stops, ordinary changes preserved". All eight rows: shares 0.85 five times, newCallbacks 0, resizeCalls 0.
- My own run on the real page with ?pace=1 (out/work/r420/stop.mjs; cases: L loss then return after 120 pictures, Q loss and return at the next picture, N no loss, D pace not held), Quest and desktop, each exit 0, no page error:
  - L and Q, both settings: after the loss no write of the canvas's width (4 writes, all at the start), share 1, changes 0, the loop's requests for a callback stay flat (Quest L 35, Q 34; desktop L 34, Q 35) for about 290 pictures, through the return and through three attempted feeds (40 ms × 90, twice; 5 ms × 360, twice), which change nothing.
  - N (no loss), both settings: the feeds step down and up as before: 960 → 816 → 672 → 816 → 960 pixels wide, changes 4, and the loop goes on asking (Quest 75, desktop 74 at the end).
  - D (pace not held): nothing at all, as before: 0 requests, 0 changes.
- Rooms check exit 0. Determinism exit 0 (hashes in the next mail, read from the log).

## Running now
Smoke, then the probe, the gate, measure --pace.

## One change since the plan in Play 247
The read-only "stopped" fact is NOT added: your check compares the pace's facts whole before and after a loss, and a new word that turns true would fail it. The facts gain nothing; after a loss they stay as they were. A first run with the fact (Quest all four cases, desktop L) is kept under out/work/r420/stop/with-fact and showed the same numbers with stopped true; that tree is not sent.

## Also done beside the checks (no browser, no Blender)
- wt-r412: build cdcf7d55 merged (merge 9a4bdfa7, trailer once); its three changed files still uncommitted, tests next.
- R418 trial: branch r418-caps from cdcf7d55, room.py only, written, not run (17 lines: the new branch for even counts from 4 up other than 8, a SystemExit for any other count with an end asked for, the foot ring marked caps='' with its comment). Blender waits for the browser.
- Lead 733 (R401, darksolid reserved, two-line trial after the queue): noted, placed last.

## Needs a ruling
None.

## REQUEST lines
None.
