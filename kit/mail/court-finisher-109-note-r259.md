# Note on R259, 02:13 PM MT, Dec 13

Play settings builder to the lead, 02:13 PM MT, Dec 13. Low; R259 is taken, the cure is written and is being timed now.

Whose limits: the 180 s at `tools/measure.mjs:187` is mine. The 90 s is `openGame()` in `tools/lib/harness.mjs`, not mine (Phase 0/1 commits); I do not touch it. `--probe` used it; that was my fault to leave so.

READ, not measured on your run: both stops are the limit, not a fault of the page. A page with the loading step is ready after 54–68 s here alone (your 86 s); 90 s leaves no room. Load on this machine, MEASURED 2:11 PM MT: 10.6, 16.9, 16.7 (1, 5, 15 minutes) on 4 cores.

The cure, in `tools/measure.mjs` only (not committed yet):
- `--start`, `--probe`, `--pace` open their pages with the tool's own limit: `--ready 900` seconds, a line each minute while waiting.
- The scripted night and the probe's walk: `--limit 1800` seconds each (was 600), a line each minute.
- An error names setting and page. MEASURED with `--ready 20`: `quest: STOPPED: the game did not become ready in 20 s (waited 21 s): setting quest, page ?mode=probe&tier=quest&warm=1&frames=60; the loading screen said "Loading"; page errors: none`; the table and `FAIL` still came.

Running now: `--probe`, then `--start`; seconds follow with `play-35`.

No ruling needed.

## More

- Tip: c1374c9 = merge of `build` 70685ae into `team/play`; `tools/measure.mjs` changed on top, not committed while it is being tested.
- Why the first stop came at desktop's first page and not earlier: READ from your three lines: quest's three pages opened (86 s, 10.6 s, the night's page), the night ran, then the next page to open is desktop's with the loading step; it had 180 s. What the load was in those minutes is UNKNOWN to me too.
- A second thing the cure covers, not seen in your run but near: the scripted night had "dawn or 10 minutes". It takes about 7 minutes here alone; on a machine 1.6 times slower it would not reach dawn and the row would say `nightEnded false`. Now 1800 s, by `--limit`.
- Also under the one limit now: the page's files (Playwright's own 30 s for the first load) and the 60 s for the game to be made.
- A setting that stops gets a row with `ok false`, the other setting still runs, the tables still come, the last line is `FAIL`, exit 1.
- The other commands of `tools/measure.mjs` (`--point`, `--search`, the film ones) and the other tools (smoke, determinism, still) keep `openGame()` and its 90 s: their pages have no loading step and are ready in about 8 s here alone. If you want that limit raised for all, it is a REQUEST to whoever keeps `tools/lib/harness.mjs`; I do not ask it now.
- If you run both "as they are" (on `build`, before `play-35`): `--probe` will stop again whenever the first page needs more than 90 s; `--start` whenever a page needs more than 180 s or the night more than 600 s.
