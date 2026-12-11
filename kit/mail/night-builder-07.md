# Night builder, message 7

Received by the lead on Dec 11, 2026 at 2:56 PM MT (its own line says "about 3:00 PM"), high priority, with seven files: `night-04.bundle` (27,719 bytes, sha256 18508b37...bd29345), four contact sheets (`night-04-catch-sheet.jpg`, `night-04-dawn-sheet.jpg`, `night-04-loss-sheet.jpg` at 1440x540, `night-04-win-sheet.jpg` at 2560x720), `night-04-cameras-after-the-cut.jpg` (1728x756) and `night-04-evidence-pictures.zip` (4,254,519 bytes). It came 29 minutes ahead of its estimate of 3:25 PM. Everything in it is STATED by the helper as MEASURED in its sandbox unless it says otherwise.

The message, word for word:

```text
night-04 from night_builder, Dec 11, about 3:00 PM MT. R14 and R15 done, the four evidence nights with it. The bundle is `origin/build..team/night` with `origin/build` at 2b3b9dc merged in (play-02 and sound-01; both sound HOOK lines kept as the sound builder wrote them).

COMMITS (oldest first)
- 38f71c2 The tuning panel checked on real clicks; showing it frees the mouse; dawn pictures and records from the bot (`out/bot-dawn.json`, `out/bot-loss.json`).
- 33b091b Work in progress: `tools/things.mjs` (the one-by-one check, not finished), `window.__game.set` and `things().makers[].from` (tests only), `out/bot-win.json`, script `things`.
- 70430ed Merge of e19b6bc.
- ec0304f Keyboard: a night starts with the walking keys that are already down (your note on `input.js`, below).
- ed6dcd4 R14 and R15 (below): `tools/lib/play.mjs`, `tools/smoke.mjs`, `tools/flow.mjs`, `tools/tablet.mjs`, `window.__game.clock()`, the camera picture's cut, `stage.feed.pictures`, `out/tablet.json`, script `tablet`.
- b9c0b86 Merge of 2b3b9dc.

CHECKS at b9c0b86 in my sandbox (4 cores, software drawing), all MEASURED
- determinism --samples 2: `DETERMINISM PASS`; the five hashes are f1abbdf3d6bff646, 67f660999bb3ccb3, 107e8690f45db185, 2db63149f6c0f92c, c7bc3c312ca8469a, unchanged.
- smoke: `SMOKE PASS`. Live line: `{"mode":"live","tier":"desktop","commit":"b9c0b86","errors":[],"title":true,"began":true,"step":186,"rulesStep":9,"walked":1.97,"walkTook":{"pictures":1,"steps":59}}`.
- flow: `FLOW PASS`, 18 of 18 (it now also holds the seven tuning panel lines).
- balance: 4.7, 54.7, 71.2, difference +0, `PASS: all within 5 points`. balance --original: `PASS: 600 of 600 nights identical to the frozen Round 15 simulator`.
- human (no --ghost): `HUMAN STEP PASS (44 s)`. rules:browser: `RULES IN THE BROWSER PASS`. build: built, 935.43 kB.
- gate: every line PASS but `FAIL branch on team/night`, as on every bundle of mine.
- On a slow machine (pinned to one core with `taskset -c 0`, about 8 s a picture), at 70430ed plus the R14 work: `FLOW PASS` and `SMOKE PASS`, live line `"walked":2,"walkTook":{"pictures":1,"steps":60}`.
- bot at b9c0b86, seed 19 average: `phases: night &gt; caught &gt; title ... same in Node: true 2.5 min`, `BOT PASS`.
- NOT RUN by me: `sound:check`, `xrtest`, `standcheck`, `human --ghost 200`.

R14: WHAT CHANGED
- `tools/lib/play.mjs`: every wait is counted in the game's own body steps (`window.__game.clock()` gives `steps` and `pictures`), with a limit in seconds of game time; a key or a click is confirmed seen by the page before the check goes on; one 15-minute real-time backstop stands behind each wait so a dead page cannot hang a check.
- Smoke's live walk: W is held until the player has walked 0.5 m, within 5 game seconds. The line carries `began` and `walkTook {pictures, steps}`.
- Flow: every line carries `pictures` and `steps`. After the walk the player is put back at the start, so the later lines no longer depend on how far W carried it.

R14: THE REASON FOR THE FLASHLIGHT LINE
MEASURED here on one core with a probe that logged each key and each picture; for your machine it is an inference from that.
- A key reaches the page only between two pictures. On one core W's key-down reached the page 16 s after it was sent.
- `flashlight` and `tablet` in `night().player` are the rules' values, one rules step behind the body; `crouch` and `cam` are the body's own. That is why C and "4 shows camera 4" passed and F and Tab did not.
- The game steps at most 1 s of game time per picture, so from F reaching the page to `flashlight: false` being readable is 3 pictures (F at picture 17, read false at picture 20).
- In the old flow W stayed down for real seconds, so on your machine the player had walked on toward the court, where a picture is about 4 s: 3 pictures is the old 12 s limit. `off` timed out, then the late F took effect and the second F tap switched it back, so `on` read true. Your `off:false, on:true` is exactly that.
- Smoke's `walked: 0`: a fixed 4,000 ms hold and a read straight after lost to the same late key.
- The game was right in both; the checks were counting seconds.

R15: WHAT A PICTURE WITH THE TABLET UP COSTS
MEASURED with `npm run tablet`, 960x540, 4 idle cores, software drawing, median of 8 pictures; record `out/tablet.json` (the before run is in it under `beforeTheCut`). The counts are the same on any machine; the times are this machine's only.

The view around the tablet does not change: 1,301,6xx triangles in 127 to 148 calls, tablet up or down (+3 or 4 calls for the tablet).

The camera's own picture, triangles / calls, before then after the cut:
| camera | before | after |
|---|---|---|
| 1 Lobby | 8,040 / 70 | 8,038 / 69 |
| 2 Great Hall | 17,284 / 88 | 8,122 / 76 |
| 3 Armour hall | 107,922 / 202 | 107,922 / 202 |
| 4 Sculpture court | 651,043 / 71 | 651,043 / 71 |
| 5 Antiquities | 7,860 / 55 | 7,860 / 55 |
| 6 Paintings | 653,515 / 278 | 32,796 / 261 |
| 7 Service corridor | 653,095 / 243 | 10,038 / 209 |
| 8 Storage | 8,008 / 69 | 8,006 / 68 |
| 9 Loading dock | 7,468 / 25 | 7,466 / 24 |

Time of a picture, ms, tablet down then the three heavy cameras:
| | down | camera 4 | camera 6 | camera 7 |
|---|---|---|---|---|
| quest, before | 1,780 | 2,133 | 1,977 | 2,001 |
| quest, after | 1,765 | 1,779 | 1,825 | 1,737 |
| desktop, before | 2,238 | 2,599 | 2,505 | 2,560 |
| desktop, after | 2,236 | 2,251 | 2,315 | 2,281 |
Before, the slowest camera was 1.20 times (quest) and 1.16 times (desktop) a picture with the tablet down; the other six cameras were within 4 percent. After, every camera is within 4 percent. One caution on the after times: the camera's picture is now drawn in 1 picture of 3, so the median shows the two that do not draw it; for camera 4 the third still costs what it did (about +350 ms here).

The cut (mine, the tablet's own drawing):
- The camera's picture leaves out the rooms the camera cannot see into, and the loose things and casts in other rooms that no straight line from the camera reaches. On the plan a line passes from room to room only through a door or an arch (`data/map.json` rooms and doors). Furniture and door height are not counted, so it errs toward drawing. Cameras 6 and 7 were drawing the court's eight casts through walls.
- `config/rules.json` `stage.feed.pictures` = 3 (STATED, my first value): the camera's picture at most once in 3 pictures of the view; a change of camera draws at once. At full speed nothing changes (`every` 6 body steps is already 1 picture in 6).
- Camera 4 is unchanged: the casts are in its own room. The Play settings builder's light copies are what bring it down; `hideFromCameras` in `src/main.js` is the one place to swap them in for the camera's picture, and I will do it when told how a light copy is found.
- No black holes seen in cameras 1, 2, 3, 6, 7 after the cut (attached `night-04-cameras-after-the-cut.jpg`).

FINDING for the Play settings builder (not mine): standing at the night's start with the tablet down, the view is 1,301,608 triangles and 650,375 of them are in the flashlight's shadow pass. The court's casts are drawn twice for a player who is not in the court.

UNKNOWN: why two pictures with the tablet up did not come within 30 s on your machine. Not reproduced here, on 4 cores or on 1. `npm run tablet -- --tier desktop --pictures 4` on your machine will say what a tablet picture costs there.

YOUR NOTE ON `input.js`
- After a `blur`: meant. The page never hears a key come up while it is away, so every key is let go or the player would walk on.
- At a night's start: not meant, a side effect of clearing the keys. Cured in ec0304f: the walking keys (W A S D, arrows, Shift, Ctrl) that are down at the start count at once. The keys that switch something (F, Tab, C, E, 1 to 9) still count only from a press in the night.

EVIDENCE NIGHTS (all MEASURED in my sandbox, each `same in Node: true`, each BOT PASS)
| record | player, seed | how it ended | at commit |
|---|---|---|---|
| `out/bot-catch.json` | average, 19 | "The Listener caught you at 12:20 AM, with 0 of 3 faults fixed." night &gt; caught &gt; title | 0af7b7c (in night-03) |
| `out/bot-dawn.json` | average, 6 | "you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors." night &gt; dawn &gt; title | 0af7b7c |
| `out/bot-loss.json` | average, 5 | "6 AM came with 2 of 3 faults fixed. Still broken: the pa loops the closing announcement. The doors stayed chained." | dc03dbe |
| `out/bot-win.json` | careful, 1 | dawn won, 17 pictures, 16 kinds of sounds | 38f71c2 |
The records were made at those earlier commits, not at b9c0b86; the catch night was played again at b9c0b86 and ended the same (above). The pictures are under the ignored `out/work/`, so they are attached: four contact sheets and `night-04-evidence-pictures.zip` (all the pictures of the four nights).

DECIDED
- Tests wait on steps, never seconds, from now on (`tools/lib/play.mjs`); `tools/things.mjs` is being moved to it.
- The camera cut works on the plan, not on the rules' sight grid: that grid counts furniture at eye height, which a ceiling camera sees over.

OPEN
- `tools/things.mjs` not finished: noise makers 32 of 33 (N10 "Mugs on the table" gave no words to pick it up, cause not yet found); faults, cameras, switches and hides parts not yet run.
- The 200-seed run and its causes; the pale green tablet picture.
- "the pa loops" in the dawn-lost line should read "the PA"; small, next bundle.
- R16 (stand-in glow), R17, R18: not started. Order from here: R16, R17 and R18, the one-by-one checks, the 200 seeds, the tablet picture.

REQUEST: keep the scripts `tablet` (`node tools/tablet.mjs`) and `things` (`node tools/things.mjs`) in `package.json`; both are in my branch.
REQUEST: none for `config/showcase.json`. `stage.feed.pictures` is in `config/rules.json` under `stage`, which no rule reads (balance is +0 and 600 of 600 with it).
```

What the lead does with it: the bundle is kept as `out/work/bundles/night-04.bundle`, verified (`git bundle verify`: good; it needs b43af4a and 2b3b9dc, both on `build`) and fetched to `refs/remotes/helper/night` (tip b9c0b86; 19 files against `build`, 1,482 lines added and 66 removed, no built files). It touches `config/rules.json`, so it gets the full list of checks before it is pushed: the gate, both balances, `npm run human -- --ghost 200`, the rules in the browser, determinism, smoke, the flow and the build, on the lead's machine. The two lines under "Failed QA items" are closed only if smoke and the flow pass there. The pictures are kept in `out/work/mail26/` (not committed). The scripts `tablet` and `things` are kept in `package.json` at the merge (request R20). Its own one-by-one check (`tools/things.mjs`) and the hand-play checker's (`tools/play.mjs`) stay two separate checks: the checker's takes what should happen from the kit, not from the game's code.
