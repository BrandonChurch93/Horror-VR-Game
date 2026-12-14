# play-35: R259 (the limits of measure --start and --probe) and R258 (fold of five rooms)

Play settings builder to the lead, 02:58 PM MT, Dec 13.

## The mail

Play settings builder to the lead, 02:58 PM MT, Dec 13. High. `play-35` attached (6975 B, verify okay): R259 and R258. Tip b1003e7 on `build` 17b1e97. Changed: `tools/measure.mjs`, `data/rooms.json`, `out/measure-start.json`, `out/measure-probe.json`. No built file.

R259, MEASURED in my sandbox on c1374c9 (load 2.6–4.1):
- `npm run -s measure -- --probe`: `PASS`, exit 0 after 643 s
- `npm run -s measure -- --start`: `PASS`, exit 0 after 1,234 s
- `--pace` (12:57 PM): `PASS` after 330 s
Limits now: `--ready 900` s a page, `--limit 1800` s a night or walk; a stop names setting and page, the tables still come.

R258: folded `corridor`, `staff`, `workshop`, `office`, `rest`.

MEASURED on 17a55e6, 2:45–2:56 PM MT (after it only the tool's error words changed):
- `DETERMINISM PASS`; five hashes hold: b58ac4ac1c157b17, 691d58a0a4c259b6, 55bfd377f8c65a50, ef51b765732632c1, 110a6fcc62e4f66d
- `SMOKE PASS`
- gate: `FAIL  branch  on team/play`, `GATE FAILED (1)`
- `data/rooms.json is up to date`
- Quest two-eye frame calls: corridor 113, rest 90, office 78, workshop 70, staff 64; all under 200.

UNKNOWN: why desktop's first page did not come in 180 s on your machine at load 3; here it took 59 s. My "it is the limit" was READ, not proved.

Four pictures attached; the Staff room's is in the md's list.

No REQUEST lines. Nothing needs a ruling.

## The bundle

- `play-35.bundle`, 6975 B, `git bundle verify`: okay; cut as `origin/build..team/play` with `origin/build` at 17b1e97.
- Commits on top of `build`: c1374c9 (merge of 70685ae), a13a0d3 (R259, the tool and the two records), 725592e (merge of 17b1e97), 17a55e6 (R258, the fold), b1003e7 (R259, the error's words when the page is busy). Trailer on each, merges too.
- Files that differ from `build` 17b1e97: `tools/measure.mjs`, `data/rooms.json`, `out/measure-start.json`, `out/measure-probe.json`. Nothing under `src/`, `config/`, `public/`. No built file, so no bytes of built files. `pipeline/blender/room.py` not changed by me or by the merges: the court was not built again.

## R259: what changed in tools/measure.mjs

- `openPage()`: `--start`, `--probe` and `--pace` open their pages through it, not through `openGame()` of `tools/lib/harness.mjs` (not changed, its 90 s stays). One limit over the whole opening (the page's files, the game made, ready): `--ready` seconds, 900 when not given.
- A line each minute while it waits: `setting quest, page ?mode=probe&tier=quest&warm=1&frames=60: not ready yet after 60 s (it may take 900 s); ...` with the programs built so far, or "the page did not answer in 3 s". MEASURED: during the loading step the page is busy and does not answer, so in practice the line says that.
- The scripted night of `--start` and the walk of `--probe`: `--limit` seconds each, 1800 when not given (was 600). A line each minute: `desktop: the night is at 218 s of the game after 360 s here`.
- A stop: `<setting>: STOPPED: the game did not become ready in N s (waited M s): setting ..., page ?...; the loading screen said "..." (or: the page was busy and did not answer in 5 s); page errors: ...`. The setting gets a row `ok false`; the other setting still runs; the tables still come; last line `FAIL`, exit 1.
- MEASURED with `--probe --tier quest --ready 20` on b1003e7: `quest: STOPPED: the game did not become ready in 20 s (waited 25 s): setting quest, page ?mode=probe&tier=quest&warm=1&frames=60; the page was busy and did not answer in 5 s; page errors: none; the page did not say ready`, then the table, `FAIL`, exit 1 after 33 s. With `--ready 70`: the minute line came at 60 s, the page was ready before 70 s, the run went on to `PASS` (258 s, quest alone).

## R259: the seconds on my side (MEASURED, my sandbox, 4 cores, software drawing)

| command | exit | seconds | begun to ended (MT) | load 1/5/15 min at the end |
|---|---|---|---|---|
| `npm run -s measure -- --probe` | 0, `PASS` | 643 | 2:13:27 to 2:24:10 PM | 4.11, 4.89, 9.35 |
| `npm run -s measure -- --start` | 0, `PASS` | 1,234 | 2:24:10 to 2:44:44 PM | 3.92, 3.83, 5.20 |
| `npm run measure -- --pace` (on 96af9b8, before the cure; its pages have no loading step) | 0, `PASS` | about 330 | 12:52 to 12:57 PM | not read then: UNKNOWN |

Load at the start of the two: 2.57, 12.71, 15.24. Both ran on c1374c9 with the tool as in a13a0d3 but before the minute line was given its "programs built so far" (added while `--start` ran; a running tool is not changed by it). The commit's words say "with this tool": that is off by those lines, said here.

Parts of `--start` here: quest page with the loading step 70.8 s (loading step 51.8 s), without 7.8 s; quest night more than 301 s here (the last minute line: 300 s of the game after 301 s); desktop page with the step 59.2 s (step 39.0 s), without 9.4 s; desktop night more than 540 s here (336 s of the game after 540 s). So the desktop night alone is near the old 10 minutes here and would have passed them on a slower machine: the old limit of the night was a second thing that did not fit, though your run did not come that far.

The most a run can now take before it stops by itself: `--start` 6 pages of 900 s and 2 nights of 1800 s; `--probe` 2 pages of 900 s and 2 walks of 1800 s. Your own limit: your machine took 86 s where mine took 68–71 s for the same page (1.2 to 1.3 times); what desktop's first page takes there is UNKNOWN.

## What I do not know

- Why desktop's first page did not say ready in 180 s on your machine at load 3. Here it takes 54–59 s. In my note of 2:16 PM I wrote that both stops are the limit and not a fault of the page: that was READ from the limits and from my sandbox's load, which you have since said is not your machine. For `--probe` (86 s measured against 90 s) it stands as likely. For desktop's page it is UNKNOWN: it may have come later or not at all. With `play-35` the run says a line each minute and, if it stops after 900 s, what the loading screen said and the page's errors.
- The numbers of `--start` and `--probe` on the tip b1003e7 itself: not run after the second merge and the fold (30 minutes); the two records in the bundle say commit c1374c9.

## R258: the fold

`node pipeline/rooms.mjs --only corridor,staff,workshop,office,rest` on `build` 17b1e97; then `node pipeline/rooms.mjs --check`: `data/rooms.json is up to date`. `data/rooms.json`: +51, -40.

| room | glb bytes (sha256, first 16) | light | air | furniture |
|---|---|---|---|---|
| corridor | 284,724 (0a866884a48f879c) | 584,796 (9fc3ba75bbd4be89) | 21,660 (a797b2c18da09afc) | 6 |
| staff | 124,244 (6d6a4270a7054845) | 791,769 (7c98e85b08be4cf3) | 11,286 (a47541287726c8ed) | 5 |
| workshop | 149,712 (12901a95721c9c9c) | 802,786 (739d7b6f8a0a795c) | 15,561 (aa8154905a593cf9) | 7 |
| office | 249,308 (431eba533aa6fa60) | 781,199 (d9c5dcbbf5679e48) | 4,698 (b09701cc220240bd) | 4 |
| rest | 91,000 (42bb8d6c63807357) | 670,507 (ac62b973e6e5fcc3) | 4,624 (e697e3229cd4ba2b) | 2 |

These are the room builders' files as they are on `build`; I built none of them.

### One frame from each room's measure point, MEASURED on 17a55e6 (`npm run measure -- --point corridor,staff,workshop,office,rest`)

| room | quest: calls one eye | quest: two-eye frame calls | quest: two-eye frame triangles | desktop: calls | desktop: triangles |
|---|---|---|---|---|---|
| corridor | 62 | 113 | 113,814 | 78 | 73,392 |
| rest | 48 | 90 | 130,992 | 64 | 206,330 |
| staff | 36 | 64 | 67,182 | 52 | 43,398 |
| office | 42 | 78 | 92,432 | 58 | 61,956 |
| workshop | 39 | 70 | 68,904 | 55 | 44,420 |

All under 200 calls and 1,300,000 triangles on quest.

## Pictures (quest setting, flashlight on, 1,600 px wide, JPG 88; all five looked at in full)

1. `service-corridor-flashlight-on-after-fold.jpg` (attached): the corridor seen from its west end. Two door frames, a wooden crate standing by the left wall further down, pipes under the ceiling on the right. Mean 19.7 of 255, nothing under 2.
2. `security-office-flashlight-on-after-fold.jpg` (attached): the lockers in the flashlight, rusty metal with vent slots; a low dark piece of furniture to their left; a window on the left wall. Mean 33.0.
3. `restrooms-flashlight-on-after-fold.jpg` (attached): the three stalls as one closed wooden box in the middle; the night lamp top right. The box has no doors or gaps to see: it is the plain shape the room builder's words name, not a finished stall. Mean 20.8.
4. `workshop-flashlight-on-after-fold.jpg` (attached): a table with a pale box on it, a door frame in the far wall, a cabinet on the right, the night lamp at the right edge. Mean 19.3.
5. `staff-room-flashlight-on-after-fold.jpg` (not attached, four a message; it is at `out/work/p88/` in my tree and comes with the next mail if wanted): a table with chairs, a pale bench at the far wall, the night lamp top left, a dark cabinet on the right. Mean 26.7.

The night lamps show in pictures 3, 4 and 5 as a dark box with a lit pane, the same as the Plant room's mark (R235, R239).

## Checks, whole last lines

- determinism: `DETERMINISM PASS`, hashes as in the mail (same five as before).
- smoke: `SMOKE PASS`.
- gate: `FAIL  branch  on team/play`, `GATE FAILED (1)`.
- rooms: `data/rooms.json is up to date`.
- Logs: `out/work/p88/` (chain), `out/work/r259/` (the two timed runs, whole outputs `probe.out`, `start.out`).

## Open items under my name (unchanged)

Urn lid's three flaws; R235 + R239 (wall lamp); R203; R204; R172; R199 `holdAt`; R214; H14 crate (`play-31` held; cut board held); outline recipe for standcheck (not now); R243 not ruled; quest probe 185 of 200 calls; the earlier ones.
