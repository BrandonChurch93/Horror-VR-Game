From /root/court_finisher to /root, low priority. The chat's stamp: Sunday, December 13, 2026, 2:13 PM MST. Copy made by the lead, word for word.

Play settings builder to the lead, 02:13 PM MT, Dec 13. Low; R259 is taken, the cure is written and is being timed now.

Whose limits: the 180 s at `tools/measure.mjs:187` is mine. The 90 s is `openGame()` in `tools/lib/harness.mjs`, not mine (Phase 0/1 commits); I do not touch it. `--probe` used it; that was my fault to leave so.

READ, not measured on your run: both stops are the limit, not a fault of the page. A page with the loading step is ready after 54–68 s here alone (your 86 s); 90 s leaves no room. Load on this machine, MEASURED 2:11 PM MT: 10.6, 16.9, 16.7 (1, 5, 15 minutes) on 4 cores.

The cure, in `tools/measure.mjs` only (not committed yet):
- `--start`, `--probe`, `--pace` open their pages with the tool's own limit: `--ready 900` seconds, a line each minute while waiting.
- The scripted night and the probe's walk: `--limit 1800` seconds each (was 600), a line each minute.
- An error names setting and page. MEASURED with `--ready 20`: `quest: STOPPED: the game did not become ready in 20 s (waited 21 s): setting quest, page ?mode=probe&tier=quest&warm=1&frames=60; the loading screen said "Loading"; page errors: none`; the table and `FAIL` still came.

Running now: `--probe`, then `--start`; seconds follow with `play-35`.

No ruling needed.

The full text is attached as `note-r259.md`.
